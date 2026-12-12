import { RoomData } from '../types/nooki';

const memoryRooms = new Map<string, RoomData>();
const localListeners = new Map<string, Set<(room: RoomData) => void>>();

let broadcastChannel: BroadcastChannel | null = null;
try {
  if (typeof BroadcastChannel !== 'undefined') {
    broadcastChannel = new BroadcastChannel('nooki_rooms_sync');
  }
} catch {
  broadcastChannel = null;
}

export function getOrCreateSessionUserId(): string {
  try {
    const key = 'nooki_session_uid';
    const existing = sessionStorage.getItem(key);
    if (existing) return existing;
    const fresh = 'player_' + Math.random().toString(36).slice(2, 10);
    sessionStorage.setItem(key, fresh);
    return fresh;
  } catch {
    return 'player_' + Math.random().toString(36).slice(2, 10);
  }
}

export function applyPatch<T extends object>(target: T, patch: Record<string, unknown>): T {
  const clone = JSON.parse(JSON.stringify(target)) as Record<string, unknown>;
  for (const [key, val] of Object.entries(patch)) {
    if (key.includes('.')) {
      const parts = key.split('.');
      let curr: Record<string, unknown> = clone;
      for (let i = 0; i < parts.length - 1; i++) {
        const segment = parts[i];
        if (!curr[segment] || typeof curr[segment] !== 'object') {
          curr[segment] = {};
        }
        curr = curr[segment] as Record<string, unknown>;
      }
      const last = parts[parts.length - 1];
      if (val === undefined) {
        delete curr[last];
      } else {
        curr[last] = val;
      }
    } else {
      clone[key] = val;
    }
  }
  return clone as T;
}

function notifyLocalListeners(code: string, room: RoomData) {
  memoryRooms.set(code, room);
  const subs = localListeners.get(code);
  if (subs) {
    for (const cb of subs) {
      cb(room);
    }
  }
}

if (broadcastChannel) {
  broadcastChannel.onmessage = (event) => {
    const data = event.data as { code?: string; room?: RoomData } | null;
    if (data?.code && data.room) {
      notifyLocalListeners(data.code, data.room);
    }
  };
}

export async function readRoom(code: string): Promise<RoomData | null> {
  const cleanCode = code.trim().toUpperCase();
  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}`);
    if (res.ok) {
      const room = (await res.json()) as RoomData;
      memoryRooms.set(cleanCode, room);
      return room;
    }
  } catch {
    // Fall back to in-memory room store
  }
  return memoryRooms.get(cleanCode) || null;
}

export async function writeRoom(code: string, roomObj: RoomData): Promise<void> {
  const cleanCode = code.trim().toUpperCase();
  const cloned = JSON.parse(JSON.stringify(roomObj)) as RoomData;
  notifyLocalListeners(cleanCode, cloned);
  broadcastChannel?.postMessage({ code: cleanCode, room: cloned });

  try {
    await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cloned),
    });
  } catch {
    // Continue gracefully with local memory + BroadcastChannel
  }
}

export async function patchRoom(code: string, patchObj: Record<string, unknown>): Promise<void> {
  const cleanCode = code.trim().toUpperCase();
  const existing = memoryRooms.get(cleanCode);
  if (existing) {
    const updated = applyPatch(existing, patchObj);
    notifyLocalListeners(cleanCode, updated);
    broadcastChannel?.postMessage({ code: cleanCode, room: updated });
  }

  try {
    const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(patchObj),
    });
    if (res.ok) {
      const serverRoom = (await res.json()) as RoomData;
      notifyLocalListeners(cleanCode, serverRoom);
    }
  } catch {
    // Continue gracefully with local memory + BroadcastChannel
  }
}

export function subscribeToRoom(
  code: string,
  onUpdate: (room: RoomData) => void
): () => void {
  const cleanCode = code.trim().toUpperCase();
  let subs = localListeners.get(cleanCode);
  if (!subs) {
    subs = new Set();
    localListeners.set(cleanCode, subs);
  }
  subs.add(onUpdate);

  const cached = memoryRooms.get(cleanCode);
  if (cached) {
    onUpdate(cached);
  }

  let eventSource: EventSource | null = null;
  try {
    eventSource = new EventSource(`/api/rooms/${encodeURIComponent(cleanCode)}/stream`);
    eventSource.onmessage = (evt) => {
      try {
        const room = JSON.parse(evt.data) as RoomData;
        notifyLocalListeners(cleanCode, room);
      } catch {
        // Ignore malformed SSE packets
      }
    };
  } catch {
    eventSource = null;
  }

  // Gentle fallback poll in case SSE is buffered by a proxy
  const pollTimer = setInterval(async () => {
    try {
      const res = await fetch(`/api/rooms/${encodeURIComponent(cleanCode)}`);
      if (res.ok) {
        const room = (await res.json()) as RoomData;
        const current = memoryRooms.get(cleanCode);
        if (!current || (room.updatedAt ?? 0) > (current.updatedAt ?? 0)) {
          notifyLocalListeners(cleanCode, room);
        }
      }
    } catch {
      // Ignore transient network errors
    }
  }, 2000);

  return () => {
    subs?.delete(onUpdate);
    eventSource?.close();
    clearInterval(pollTimer);
  };
}
