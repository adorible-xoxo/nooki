import { AvatarId, PlayerRecord } from '../types/nooki';

export interface CuteAvatarOption {
  id: AvatarId;
  label: string;
  bg: string;
}

export const CUTE_AVATARS: CuteAvatarOption[] = [
  { id: 'cat', label: 'Kitty', bg: '#D8D2F2' },
  { id: 'dino', label: 'Dino', bg: '#BEE3C6' },
  { id: 'mushroom', label: 'Shroom', bg: '#F0A899' },
  { id: 'spark', label: 'Spark', bg: '#FCE192' },
  { id: 'bear', label: 'Cubby', bg: '#F6C89F' },
  { id: 'cloud', label: 'Cloudy', bg: '#CCE3F8' },
  { id: 'bunny', label: 'Bunny', bg: '#F6D0DE' },
  { id: 'frog', label: 'Froggy', bg: '#D2E7B8' },
  { id: 'boba', label: 'Boba', bg: '#EFE0C9' },
  { id: 'ghost', label: 'Boo', bg: '#D9E2FA' },
];

export const AVATAR_MAP: Record<AvatarId, CuteAvatarOption> = CUTE_AVATARS.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<AvatarId, CuteAvatarOption>
);

export function getSavedAvatarId(): AvatarId {
  try {
    const raw = window.localStorage.getItem('nooki_avatar_id');
    if (raw && raw in AVATAR_MAP) {
      return raw as AvatarId;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'cat';
}

export function saveAvatarId(id: AvatarId): void {
  try {
    window.localStorage.setItem('nooki_avatar_id', id);
  } catch {
    // Ignore storage access errors
  }
}

export function resolvePlayerAvatar(
  player: Pick<PlayerRecord, 'avatar' | 'nickname' | 'color'>
): CuteAvatarOption {
  if (player.avatar && AVATAR_MAP[player.avatar]) {
    return AVATAR_MAP[player.avatar];
  }
  const seed = (player.nickname || 'N').split('').reduce((sum, ch) => sum + ch.charCodeAt(0), 0);
  return CUTE_AVATARS[seed % CUTE_AVATARS.length];
}
