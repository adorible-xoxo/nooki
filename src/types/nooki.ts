export type NookiGameMode = 'this_or_that' | 'same_brain' | 'most_likely' | 'who_said_that';

export type RoomStatus =
  | 'lobby'
  | 'answering'
  | 'guessing'
  | 'quote_reveal'
  | 'reveal'
  | 'finished';

export type PackId = 'food' | 'lifestyle' | 'personality' | 'entertainment' | 'travel' | 'random';

export type AvatarId =
  | 'cat'
  | 'dino'
  | 'mushroom'
  | 'spark'
  | 'bear'
  | 'cloud'
  | 'bunny'
  | 'frog'
  | 'boba'
  | 'ghost';

export interface PlayerRecord {
  id: string;
  nickname: string;
  color: string;
  avatar?: AvatarId;
  isBot: boolean;
  joinedAt: number;
  score: number;
  lastRoundDelta: number;
  lastStreakBonus: number;
  streak: number;
  correctGuesses: number;
  totalGuesses: number;
  unpredictableCount?: number;
  timesGuessedRightAsSubject: number;
}

export interface DeckQuestion {
  packId: PackId;
  packLabel: string;
  packColor: string;
  prompt: string;
  options: string[];
  botSamples?: string[];
}

export interface ShuffledQuote {
  quoteId: string;
  authorId: string;
  text: string;
}

export interface QuoteResult {
  authorId: string;
  text: string;
  correctGuesserIds: string[];
  unpredictableBonus: number;
}

export interface PairMatchStat {
  matched: number;
  together: number;
}

export interface ReactionBubble {
  id: string;
  type: 'heart' | 'sparkles' | 'laugh' | 'shock';
  sender: string;
  x: number;
}

export interface RoomData {
  code: string;
  hostId: string;
  status: RoomStatus;
  gameMode: NookiGameMode;
  maxPlayers: number;
  mostLikelyTotalRounds: number;
  selectedPacks: PackId[];
  players: Record<string, PlayerRecord>;
  turnOrder: string[];
  totalRounds: number;
  questionsPerRound: number;
  questionDeck: DeckQuestion[];
  currentRoundIndex: number;
  currentQuestionIndex: number;
  currentQuoteIndex: number;
  currentQuestion: DeckQuestion | null;
  answers: Record<string, number | string>;
  shuffledQuotes: ShuffledQuote[];
  guesses: Record<string, string>;
  lastQuoteResult: QuoteResult | null;
  lastOptionCounts: Record<number, number>;
  pairMatches: Record<string, PairMatchStat>;
  lastVoteWinnerIds: string[];
  lastVoteCounts: Record<string, number>;
  lastTotalVotes: number;
  reactions: ReactionBubble[];
  updatedAt?: number;
}
