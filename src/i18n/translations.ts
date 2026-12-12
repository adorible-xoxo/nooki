import { AvatarId, NookiGameMode, PackId, ReactionBubble } from '../types/nooki';

export type AppLang = 'en' | 'id';

export interface TranslationBundle {
  heroQuestion: string;
  heroSub: string;
  langLabel: string;
  avatarLabel: string;
  changeLabel: string;
  nicknamePlaceholder: string;
  chooseModeTitle: string;
  chooseModeSub: string;
  playersShort: string;
  maxShort: string;
  selectedBadge: string;
  startModeRoom: (modeTitle: string) => string;
  gotRoomCode: string;
  codePlaceholder: string;
  joinRoom: string;
  pickAvatarTitle: string;
  pickAvatarSub: string;
  pickAvatarSubSync: string;
  done: string;
  exit: string;
  roomCodePrefix: string;
  inviteLink: string;
  copyCodeAria: (code: string) => string;
  activeMode: string;
  promptsCount: (n: number) => string;
  qsPerPlayer: (n: number) => string;
  promptsLabel: string;
  maxPlayersLabel: string;
  playersHeading: string;
  youTag: string;
  botTag: string;
  hostTag: string;
  playerTag: string;
  addBot: string;
  waitingFor: string;
  playersCount: (cur: number, max: number) => string;
  questionPacks: string;
  pickOneOnly: string;
  selectAll6: string;
  waitingAtLeast2: string;
  pickAtLeast1Pack: string;
  startRoundMostLikely: (n: number) => string;
  startRoundSameBrain: (n: number) => string;
  startRoundWhoSaidThat: (n: number) => string;
  startRoundThisOrThat: (rounds: number, qpr: number) => string;
  waitingHostStart: string;
  // Toasts
  enterNicknameFirst: string;
  enterValidCode: string;
  roomNotFound: (code: string) => string;
  gameAlreadyStarted: string;
  roomFull: string;
  roomCreated: (code: string) => string;
  roomJoined: (code: string) => string;
  roomAtMax: string;
  writeAnswerFirst: string;
  copiedCode: (code: string) => string;
  copiedLink: string;
  copyFailed: string;
  // Modes
  modes: Record<
    NookiGameMode,
    {
      title: string;
      subtitle: string;
      tag: string;
      detail: string;
    }
  >;
  // Packs & Avatars
  packs: Record<PackId, string>;
  avatars: Record<AvatarId, string>;
  // Reactions
  reactions: Record<ReactionBubble['type'], string>;
  // Answering Screen
  whoSaidThatProgress: (cur: number, total: number) => string;
  step1WritePrivately: string;
  whoSaidThatHint: string;
  privateAnswerLocked: string;
  hiddenFromOthers: string;
  yourAnswerMax140: string;
  quotePlaceholder: string;
  lockInAnswer: string;
  liveWritingStatus: string;
  submittedCount: (done: number, total: number) => string;
  shuffleNow: string;
  submitted: string;
  writing: string;
  sameBrainProgress: (cur: number, total: number) => string;
  thinkAlikeSub: string;
  sameBrainScoringShort: string;
  optionTags: [string, string, string];
  locked: string;
  liveLockInStatus: string;
  lockedInCount: (done: number, total: number) => string;
  forceReveal: string;
  lockedIn: string;
  thinking: string;
  voteProgress: (cur: number, total: number) => string;
  secretBallotSub: string;
  whosMostLikelyTo: string;
  voteYourself: string;
  tapToVote: string;
  voted: string;
  pick: string;
  liveBallotStatus: string;
  votedCount: (done: number, total: number) => string;
  voting: string;
  roundProgress: (cur: number, total: number) => string;
  yourSpotlightTurn: string;
  inTheSpotlight: string;
  pickThisOrThatSubject: string;
  whichWouldPick: (name: string) => string;
  thisLabel: string;
  thatLabel: string;
  orLabel: string;
  liveRoomStatus: string;
  ready: string;
  // Guessing & Reveal Screens
  promptProgress: (cur: number, total: number) => string;
  answerProgress: (cur: number, total: number) => string;
  guessesHiddenNote: string;
  anonymousAnswerNum: (n: number) => string;
  promptPrefix: string;
  shhYouWroteThis: string;
  pokerFaceHint: string;
  whoWroteThisPrompt: string;
  yourSecretGuess: string;
  tapToPickAuthor: string;
  guessBtn: string;
  liveGuessLockIn: string;
  guessersLockedIn: (done: number, total: number) => string;
  revealAuthor: string;
  authorTag: string;
  guessing: string;
  answerRevealTag: (pCur: number, pTotal: number, aCur: number, aTotal: number) => string;
  writtenBy: string;
  youParen: string;
  unpredictableBonusBadge: string;
  caughtThem: (n: number) => string;
  howEveryoneGuessed: string;
  guessedPrefix: string;
  noGuess: string;
  seeFinalResults: string;
  nextAnswer: (n: number, total: number) => string;
  nextPrompt: (n: number, total: number) => string;
  nextRound: (n: number, total: number) => string;
  nextQuestion: (n: number, total: number) => string;
  waitingHostAdvance: (target: string) => string;
  finalResultsTarget: string;
  answerTarget: (n: number, total: number) => string;
  promptTarget: (n: number, total: number) => string;
  roundTarget: (n: number, total: number) => string;
  questionTarget: (n: number, total: number) => string;
  liveScoreboard: string;
  standings: string;
  unpredictableCountLabel: (n: number) => string;
  whoSaidThatScoringTitle: string;
  whoSaidThatRule1: string;
  whoSaidThatRule2: string;
  whoSaidThatRule3: string;
  sameBrainUnlockedTag: (cur: number, total: number) => string;
  groupMatchResult: string;
  overallGroupSync: (pct: number) => string;
  ofGroupMatched: (matched: number, total: number) => string;
  noTwoBrainsMatched: string;
  playersMatchedOn: (count: number, opt: string, pts: number) => string;
  pctOfGroup: (pct: number) => string;
  matchedPtsEach: (count: number, pts: number) => string;
  onePickZeroPts: string;
  zeroPicks: string;
  nobodyPickedOption: string;
  perPlayerMatch: string;
  matchPctPts: string;
  pctMatchedRatio: (pct: number, m: number, t: number) => string;
  sameBrainScoringTitle: string;
  sameBrainRule1: string;
  sameBrainRule2: string;
  sameBrainRule3: string;
  groupVerdictTag: (cur: number, total: number) => string;
  theGroupHasVoted: string;
  verdictTied: (pct: number, names: string, prompt: string) => string;
  verdictSingle: (pct: number, target: string, isMe: boolean, prompt: string) => string;
  fullBallotBreakdown: string;
  topPick: string;
  votesRatio: (pct: number, count: number) => string;
  votedByPrefix: string;
  roomReadStreak: (n: number) => string;
  votingScoringTitle: string;
  votingRule1: string;
  votingRule2: string;
  roundRevealTag: (rCur: number, rTotal: number, qCur: number, qTotal: number) => string;
  sPick: (name: string) => string;
  chosenTag: string;
  friendsGuesses: string;
  pickedPrefix: string;
  streakLabel: (n: number) => string;
  thisOrThatScoringTitle: string;
  thisOrThatRule1: string;
  thisOrThatRule2: string;
  // Finished Screen
  sameBrainGroupResultTag: (code: string) => string;
  groupBrainMatchRate: string;
  verdictTelepathic: string;
  verdictInSync: string;
  verdictHalfway: string;
  verdictChaotic: string;
  sameBrainSummary: (pct: number, prompts: number) => string;
  whoMatchedWithWho: string;
  pairwiseMatchPct: string;
  brainSyncWithEach: string;
  matchedPctWith: (pct: number, name: string) => string;
  playAgainLobby: string;
  waitingHostNewGame: string;
  exitRoom: string;
  finalPodiumTag: (code: string) => string;
  championMostLikely: (name: string) => string;
  championWhoSaidThat: (name: string) => string;
  championThisOrThat: (name: string) => string;
  pointsLabel: (n: number) => string;
  finalStandings: string;
  standingMostLikely: (right: number, total: number, acc: number, votes: number) => string;
  standingWhoSaidThat: (right: number, total: number, acc: number, unpred: number) => string;
  standingThisOrThat: (right: number, total: number, acc: number, asSubj: number) => string;
  ptsUnit: string;
}

export const TRANSLATIONS: Record<AppLang, TranslationBundle> = {
  en: {
    heroQuestion: 'How much do we know each other?',
    heroSub: "You know them... but HOW well? Time to find out who's actually been listening! 👀",
    langLabel: 'Language',
    avatarLabel: 'Avatar',
    changeLabel: 'Change',
    nicknamePlaceholder: 'Enter your nickname (e.g. Luna, Kai...)',
    chooseModeTitle: 'Choose Your Game Mode',
    chooseModeSub: '4 ways to play · 2–8 players',
    playersShort: 'Players',
    maxShort: 'max',
    selectedBadge: 'SELECTED',
    startModeRoom: (modeTitle) => `Start ${modeTitle} Room`,
    gotRoomCode: "Got a friend's room code?",
    codePlaceholder: 'CODE',
    joinRoom: 'Join Room',
    pickAvatarTitle: 'Pick Your Cute Avatar',
    pickAvatarSub: 'Choose a character for your player badge',
    pickAvatarSubSync: 'Syncs live with everyone in the room',
    done: 'Done',
    exit: 'Exit',
    roomCodePrefix: 'ROOM CODE:',
    inviteLink: 'Invite Link',
    copyCodeAria: (code) => `Copy room code ${code}`,
    activeMode: 'Active Mode',
    promptsCount: (n) => `${n} Prompts`,
    qsPerPlayer: (n) => `${n} Qs per Player`,
    promptsLabel: 'Prompts',
    maxPlayersLabel: 'Max Players',
    playersHeading: 'Players',
    youTag: 'You',
    botTag: 'Bot',
    hostTag: 'Host',
    playerTag: 'Player',
    addBot: 'Add Bot',
    waitingFor: 'WAITING FOR',
    playersCount: (cur, max) => `PLAYERS (${cur}/${max})`,
    questionPacks: 'Question Packs',
    pickOneOnly: 'Pick 1 Only',
    selectAll6: 'Select All 6',
    waitingAtLeast2: 'Waiting for at least 2 players...',
    pickAtLeast1Pack: 'Pick at least 1 Question Pack',
    startRoundMostLikely: (n) => `Start Round · Most Likely (${n})`,
    startRoundSameBrain: (n) => `Start Round · Same Brain (${n})`,
    startRoundWhoSaidThat: (n) => `Start Round · Who Said That? (${n})`,
    startRoundThisOrThat: (rounds, qpr) => `Start Round (${rounds} × ${qpr} Qs)`,
    waitingHostStart: 'Waiting for the host to start the round...',
    enterNicknameFirst: 'Enter a nickname first!',
    enterValidCode: 'Enter a valid room code!',
    roomNotFound: (code) => `No room found with code "${code}".`,
    gameAlreadyStarted: 'That game has already started!',
    roomFull: 'That room is already full!',
    roomCreated: (code) => `Room ${code} created!`,
    roomJoined: (code) => `Joined room ${code}!`,
    roomAtMax: 'Room is already at max capacity!',
    writeAnswerFirst: 'Write a quick answer first!',
    copiedCode: (code) => `Copied room code ${code}!`,
    copiedLink: 'Copied invite link!',
    copyFailed: 'Could not copy automatically.',
    modes: {
      this_or_that: {
        title: 'This or That',
        subtitle: '2 options · 5 Qs',
        tag: '2 OPTS',
        detail: 'Take turns in the spotlight choosing THIS or THAT while friends guess your pick.',
      },
      same_brain: {
        title: 'Same Brain',
        subtitle: '3 options · match',
        tag: '3 OPTS',
        detail: 'Pick from 3 options secretly — match minds with the group to score points together.',
      },
      most_likely: {
        title: 'Most Likely To',
        subtitle: 'Group vote verdict',
        tag: 'VOTE',
        detail: 'Vote secretly on who in the room fits the prompt best and see the group verdict.',
      },
      who_said_that: {
        title: 'Who Said That?',
        subtitle: 'Write & guess author',
        tag: 'QUOTE',
        detail: 'Write anonymous answers to fun prompts and guess which friend wrote each quote.',
      },
    },
    packs: {
      food: 'Food',
      lifestyle: 'Lifestyle',
      personality: 'Personality',
      entertainment: 'Entertainment',
      travel: 'Travel',
      random: 'Random Little Things',
    },
    avatars: {
      cat: 'Kitty',
      dino: 'Dino',
      mushroom: 'Shroom',
      spark: 'Spark',
      bear: 'Cubby',
      cloud: 'Cloudy',
      bunny: 'Bunny',
      frog: 'Froggy',
      boba: 'Boba',
      ghost: 'Boo',
    },
    reactions: {
      heart: 'Love',
      sparkles: 'Iconic',
      laugh: 'Haha',
      shock: 'Whoa',
    },
    whoSaidThatProgress: (cur, total) => `Who Said That? · Prompt ${cur} of ${total}`,
    step1WritePrivately: 'Step 1 · Write Your Answer Privately',
    whoSaidThatHint:
      'Your answer will be shuffled anonymously—try to sound genuine or throw everyone off!',
    privateAnswerLocked: 'Your Private Answer Locked In',
    hiddenFromOthers: 'Hidden from others',
    yourAnswerMax140: 'Your Answer (Max 140 Characters)',
    quotePlaceholder: 'Type something only you (or nobody!) would expect...',
    lockInAnswer: 'Lock In Answer',
    liveWritingStatus: 'Live Writing Status',
    submittedCount: (done, total) => `${done} / ${total} Submitted`,
    shuffleNow: 'Shuffle Now',
    submitted: 'Submitted',
    writing: 'Writing...',
    sameBrainProgress: (cur, total) => `Same Brain · Prompt ${cur} of ${total}`,
    thinkAlikeSub: 'Think Alike · Answers Hidden Until All Lock In',
    sameBrainScoringShort: 'Match with friends to score:',
    optionTags: ['OPTION A', 'OPTION B', 'OPTION C'],
    locked: 'LOCKED',
    liveLockInStatus: 'Live Lock-In Status',
    lockedInCount: (done, total) => `${done} / ${total} Locked In`,
    forceReveal: 'Force Reveal',
    lockedIn: 'Locked In',
    thinking: 'Thinking...',
    voteProgress: (cur, total) => `Vote ${cur} of ${total}`,
    secretBallotSub: 'Secret Group Ballot · Cast Your Vote',
    whosMostLikelyTo: 'Who’s most likely to...',
    voteYourself: 'Vote for yourself',
    tapToVote: 'Tap to vote',
    voted: 'VOTED',
    pick: 'PICK',
    liveBallotStatus: 'Live Ballot Status',
    votedCount: (done, total) => `${done} / ${total} Voted`,
    voting: 'Voting...',
    roundProgress: (cur, total) => `Round ${cur} of ${total}`,
    yourSpotlightTurn: 'Your Spotlight Turn!',
    inTheSpotlight: 'In the Spotlight',
    pickThisOrThatSubject: 'Pick THIS or THAT honestly — friends are guessing!',
    whichWouldPick: (name) => `Which would ${name} pick?`,
    thisLabel: 'THIS',
    thatLabel: 'THAT',
    orLabel: 'OR',
    liveRoomStatus: 'Live Room Status',
    ready: 'Ready',
    promptProgress: (cur, total) => `Prompt ${cur}/${total}`,
    answerProgress: (cur, total) => `Answer ${cur} of ${total}`,
    guessesHiddenNote: 'Guesses Hidden Until All Lock In',
    anonymousAnswerNum: (n) => `Anonymous Answer #${n}`,
    promptPrefix: 'Prompt:',
    shhYouWroteThis: 'Shh... You wrote this one!',
    pokerFaceHint:
      'Keep a poker face while your friends guess. If nobody picks you, you earn a +1 pt Unpredictable Bonus!',
    whoWroteThisPrompt: 'Who wrote this answer? (Guesses stay secret until everyone locks in)',
    yourSecretGuess: 'Your secret guess',
    tapToPickAuthor: 'Tap to pick author',
    guessBtn: 'GUESS',
    liveGuessLockIn: 'Live Guess Lock-In',
    guessersLockedIn: (done, total) => `${done} / ${total} Guessers Locked In`,
    revealAuthor: 'Reveal Author',
    authorTag: 'Author',
    guessing: 'Guessing...',
    answerRevealTag: (pCur, pTotal, aCur, aTotal) =>
      `Prompt ${pCur} of ${pTotal} · Answer ${aCur}/${aTotal} Reveal`,
    writtenBy: 'Written By',
    youParen: '(You!)',
    unpredictableBonusBadge: 'Unpredictable Bonus +1 pt!',
    caughtThem: (n) => `${n} caught them`,
    howEveryoneGuessed: 'How Everyone Guessed',
    guessedPrefix: 'Guessed:',
    noGuess: 'No guess',
    seeFinalResults: 'See Final Results',
    nextAnswer: (n, total) => `Next Answer (${n} of ${total})`,
    nextPrompt: (n, total) => `Next Prompt (${n} of ${total})`,
    nextRound: (n, total) => `Next Round (${n} of ${total})`,
    nextQuestion: (n, total) => `Next Question (${n} of ${total})`,
    waitingHostAdvance: (target) => `Waiting for host to advance to ${target}...`,
    finalResultsTarget: 'final results',
    answerTarget: (n, total) => `answer ${n} of ${total}`,
    promptTarget: (n, total) => `prompt ${n} of ${total}`,
    roundTarget: (n, total) => `round ${n} of ${total}`,
    questionTarget: (n, total) => `question ${n} of ${total}`,
    liveScoreboard: 'Live Scoreboard',
    standings: 'Standings',
    unpredictableCountLabel: (n) => `${n}x unpredictable`,
    whoSaidThatScoringTitle: 'Who Said That? scoring:',
    whoSaidThatRule1: '• Correct author guess: +1 point',
    whoSaidThatRule2: '• Incorrect guess: 0 points',
    whoSaidThatRule3: '• Unpredictable bonus (nobody guesses your answer): +1 point',
    sameBrainUnlockedTag: (cur, total) => `Same Brain · Prompt ${cur} of ${total} · Unlocked`,
    groupMatchResult: 'Group Match Result',
    overallGroupSync: (pct) => `Overall Group Sync: ${pct}%`,
    ofGroupMatched: (matched, total) => `of the group matched (${matched}/${total} players)`,
    noTwoBrainsMatched: 'No two brains matched this round — 0 points awarded!',
    playersMatchedOn: (count, opt, pts) =>
      `${count} players matched on "${opt}" (+${pts} ${pts === 1 ? 'pt' : 'pts'} each)!`,
    pctOfGroup: (pct) => `${pct}% of group`,
    matchedPtsEach: (count, pts) =>
      `${count} Matched · +${pts} ${pts === 1 ? 'pt' : 'pts'} each`,
    onePickZeroPts: '1 Pick · 0 pts',
    zeroPicks: '0 Picks',
    nobodyPickedOption: 'Nobody picked this option',
    perPlayerMatch: 'Per-Player Match',
    matchPctPts: 'Match % · Pts',
    pctMatchedRatio: (pct, m, t) => `${pct}% matched (${m}/${t})`,
    sameBrainScoringTitle: 'Same Brain scoring:',
    sameBrainRule1: '• 2 players match: 1 point each',
    sameBrainRule2: '• 3 players match: 2 points each',
    sameBrainRule3: '• 4+ players match: 3 points each',
    groupVerdictTag: (cur, total) => `Vote ${cur} of ${total} · Group Verdict`,
    theGroupHasVoted: 'The group has voted...',
    verdictTied: (pct, names, prompt) => `${pct}% each think ${names} are the most likely to ${prompt}`,
    verdictSingle: (pct, target, isMe, prompt) =>
      `${pct}% think ${isMe ? "you're" : `${target} is`} the most likely to ${prompt}`,
    fullBallotBreakdown: 'Full Ballot Breakdown',
    topPick: 'TOP PICK',
    votesRatio: (pct, count) => `${pct}% (${count} ${count === 1 ? 'vote' : 'votes'})`,
    votedByPrefix: 'Voted by:',
    roomReadStreak: (n) => `${n}x Room Read`,
    votingScoringTitle: 'Voting scoring:',
    votingRule1: '• Voted with majority: +100 pts (+25 streak)',
    votingRule2: '• Top-voted spotlight: +50 pts',
    roundRevealTag: (rCur, rTotal, qCur, qTotal) =>
      `Round ${rCur} of ${rTotal} · Q${qCur}/${qTotal} Reveal`,
    sPick: (name) => `${name}’s Pick`,
    chosenTag: 'CHOSEN',
    friendsGuesses: 'Friends’ Guesses',
    pickedPrefix: 'Picked:',
    streakLabel: (n) => `${n}x Streak`,
    thisOrThatScoringTitle: 'This or That scoring:',
    thisOrThatRule1: '• Guessed Subject right: +100 pts (+25 streak)',
    thisOrThatRule2: '• Subject bonus: +50 pts per friend who knew you',
    sameBrainGroupResultTag: (code) => `Same Brain · Group Result · Room ${code}`,
    groupBrainMatchRate: 'Group Brain Match Rate',
    verdictTelepathic: 'Telepathic Squad!',
    verdictInSync: 'Seriously In Sync!',
    verdictHalfway: 'Halfway Mind-Readers!',
    verdictChaotic: 'Chaotic & Unpredictable!',
    sameBrainSummary: (pct, prompts) =>
      `As a group, you matched answers ${pct}% of the time across ${prompts} prompts!`,
    whoMatchedWithWho: 'Who Matched With Who',
    pairwiseMatchPct: 'Pairwise Match %',
    brainSyncWithEach: 'Brain sync with each player',
    matchedPctWith: (pct, name) => `Matched ${pct}% with ${name}`,
    playAgainLobby: 'Play Again (Back to Lobby)',
    waitingHostNewGame: 'Waiting for host to start a new game...',
    exitRoom: 'Exit Room',
    finalPodiumTag: (code) => `Final Podium · Room ${code}`,
    championMostLikely: (name) => `${name} read the room best!`,
    championWhoSaidThat: (name) => `${name} is the ultimate mind-reader!`,
    championThisOrThat: (name) => `${name} knows the table best!`,
    pointsLabel: (n) => `${n} ${n === 1 ? 'Point' : 'Points'}`,
    finalStandings: 'Final Standings',
    standingMostLikely: (right, total, acc, votes) =>
      `Matched group verdict ${right}/${total} times (${acc}%) · Received ${votes} total votes`,
    standingWhoSaidThat: (right, total, acc, unpred) =>
      `Guessed ${right}/${total} authors (${acc}%) · ${unpred}x Unpredictable Bonus`,
    standingThisOrThat: (right, total, acc, asSubj) =>
      `Guessed ${right}/${total} right (${acc}%) · Matched ${asSubj}x as Subject`,
    ptsUnit: 'pts',
  },
  id: {
    heroQuestion: 'Seberapa kenal kita satu sama lain?',
    heroSub: 'Kamu kenal mereka... tapi SEJAUH mana? Saatnya cari tahu siapa yang beneran nyimak! 👀',
    langLabel: 'Bahasa',
    avatarLabel: 'Avatar',
    changeLabel: 'Ganti',
    nicknamePlaceholder: 'Masukkan nama panggilan (mis. Luna, Kai...)',
    chooseModeTitle: 'Pilih Mode Permainan',
    chooseModeSub: '4 cara main · 2–8 pemain',
    playersShort: 'Pemain',
    maxShort: 'maks',
    selectedBadge: 'DIPILIH',
    startModeRoom: (modeTitle) => `Mulai Room ${modeTitle}`,
    gotRoomCode: 'Punya kode room teman?',
    codePlaceholder: 'KODE',
    joinRoom: 'Gabung',
    pickAvatarTitle: 'Pilih Avatar Lucumu',
    pickAvatarSub: 'Pilih karakter untuk lencana pemainmu',
    pickAvatarSubSync: 'Langsung sinkron dengan semua di room',
    done: 'Selesai',
    exit: 'Keluar',
    roomCodePrefix: 'KODE ROOM:',
    inviteLink: 'Salin Tautan',
    copyCodeAria: (code) => `Salin kode room ${code}`,
    activeMode: 'Mode Aktif',
    promptsCount: (n) => `${n} Prompt`,
    qsPerPlayer: (n) => `${n} Soal per Pemain`,
    promptsLabel: 'Prompt',
    maxPlayersLabel: 'Maks Pemain',
    playersHeading: 'Pemain',
    youTag: 'Kamu',
    botTag: 'Bot',
    hostTag: 'Host',
    playerTag: 'Pemain',
    addBot: 'Tambah Bot',
    waitingFor: 'MENUNGGU',
    playersCount: (cur, max) => `PEMAIN (${cur}/${max})`,
    questionPacks: 'Paket Pertanyaan',
    pickOneOnly: 'Pilih 1 Saja',
    selectAll6: 'Pilih Semua 6',
    waitingAtLeast2: 'Menunggu minimal 2 pemain...',
    pickAtLeast1Pack: 'Pilih minimal 1 Paket Pertanyaan',
    startRoundMostLikely: (n) => `Mulai Ronde · Paling Mungkin (${n})`,
    startRoundSameBrain: (n) => `Mulai Ronde · Satu Pikiran (${n})`,
    startRoundWhoSaidThat: (n) => `Mulai Ronde · Siapa Bilang? (${n})`,
    startRoundThisOrThat: (rounds, qpr) => `Mulai Ronde (${rounds} × ${qpr} Soal)`,
    waitingHostStart: 'Menunggu host memulai ronde...',
    enterNicknameFirst: 'Masukkan nama panggilan dulu!',
    enterValidCode: 'Masukkan kode room yang valid!',
    roomNotFound: (code) => `Room dengan kode "${code}" tidak ditemukan.`,
    gameAlreadyStarted: 'Permainan itu sudah dimulai!',
    roomFull: 'Room itu sudah penuh!',
    roomCreated: (code) => `Room ${code} berhasil dibuat!`,
    roomJoined: (code) => `Berhasil gabung room ${code}!`,
    roomAtMax: 'Kapasitas room sudah penuh!',
    writeAnswerFirst: 'Tulis jawaban singkat dulu!',
    copiedCode: (code) => `Kode room ${code} tersalin!`,
    copiedLink: 'Tautan undangan tersalin!',
    copyFailed: 'Tidak dapat menyalin otomatis.',
    modes: {
      this_or_that: {
        title: 'Ini atau Itu',
        subtitle: '2 pilihan · 5 soal',
        tag: '2 OPSI',
        detail: 'Bergantian jadi sorotan memilih INI atau ITU sementara teman menebak pilihanmu.',
      },
      same_brain: {
        title: 'Satu Pikiran',
        subtitle: '3 pilihan · cocok',
        tag: '3 OPSI',
        detail: 'Pilih dari 3 opsi secara rahasia — samakan pikiran dengan grup untuk dapat poin.',
      },
      most_likely: {
        title: 'Paling Mungkin',
        subtitle: 'Voting grup',
        tag: 'VOTE',
        detail: 'Vote diam-diam siapa di ruangan yang paling cocok dengan prompt lalu lihat hasilnya.',
      },
      who_said_that: {
        title: 'Siapa Bilang?',
        subtitle: 'Tulis & tebak penulis',
        tag: 'KUTIPAN',
        detail: 'Tulis jawaban anonim untuk prompt seru dan tebak teman mana yang menulisnya.',
      },
    },
    packs: {
      food: 'Makanan',
      lifestyle: 'Gaya Hidup',
      personality: 'Kepribadian',
      entertainment: 'Hiburan',
      travel: 'Travel',
      random: 'Hal Random',
    },
    avatars: {
      cat: 'Mpus',
      dino: 'Dino',
      mushroom: 'Jamur',
      spark: 'Kilat',
      bear: 'Beruang',
      cloud: 'Awan',
      bunny: 'Kelinci',
      frog: 'Kodok',
      boba: 'Boba',
      ghost: 'Hantu',
    },
    reactions: {
      heart: 'Suka',
      sparkles: 'Keren',
      laugh: 'Wkwk',
      shock: 'Wah',
    },
    whoSaidThatProgress: (cur, total) => `Siapa Bilang? · Prompt ${cur} dari ${total}`,
    step1WritePrivately: 'Langkah 1 · Tulis Jawabanmu Secara Rahasia',
    whoSaidThatHint:
      'Jawabanmu akan diacak anonim—buat seunik mungkin atau kecoh teman-temanmu!',
    privateAnswerLocked: 'Jawaban Rahasiamu Terkunci',
    hiddenFromOthers: 'Disembunyikan dari pemain lain',
    yourAnswerMax140: 'Jawabanmu (Maks 140 Karakter)',
    quotePlaceholder: 'Tulis sesuatu yang cuma kamu (atau tak seorang pun!) duga...',
    lockInAnswer: 'Kunci Jawaban',
    liveWritingStatus: 'Status Menulis Langsung',
    submittedCount: (done, total) => `${done} / ${total} Terkirim`,
    shuffleNow: 'Acak Sekarang',
    submitted: 'Terkirim',
    writing: 'Menulis...',
    sameBrainProgress: (cur, total) => `Satu Pikiran · Prompt ${cur} dari ${total}`,
    thinkAlikeSub: 'Samakan Pikiran · Jawaban Rahasia Hingga Semua Kunci',
    sameBrainScoringShort: 'Cocok dengan teman untuk poin:',
    optionTags: ['OPSI A', 'OPSI B', 'OPSI C'],
    locked: 'TERKUNCI',
    liveLockInStatus: 'Status Kunci Jawaban',
    lockedInCount: (done, total) => `${done} / ${total} Terkunci`,
    forceReveal: 'Buka Paksa',
    lockedIn: 'Terkunci',
    thinking: 'Berpikir...',
    voteProgress: (cur, total) => `Vote ${cur} dari ${total}`,
    secretBallotSub: 'Voting Rahasia Grup · Pilih Satu Teman',
    whosMostLikelyTo: 'Siapa yang paling mungkin...',
    voteYourself: 'Vote dirimu sendiri',
    tapToVote: 'Ketuk untuk vote',
    voted: 'DIVOTE',
    pick: 'PILIH',
    liveBallotStatus: 'Status Voting Langsung',
    votedCount: (done, total) => `${done} / ${total} Sudah Vote`,
    voting: 'Memilih...',
    roundProgress: (cur, total) => `Ronde ${cur} dari ${total}`,
    yourSpotlightTurn: 'Giliran Sorotanmu!',
    inTheSpotlight: 'Sedang Disorot',
    pickThisOrThatSubject: 'Pilih INI atau ITU dengan jujur — teman-teman sedang menebak!',
    whichWouldPick: (name) => `Mana yang bakal dipilih ${name}?`,
    thisLabel: 'INI',
    thatLabel: 'ITU',
    orLabel: 'ATAU',
    liveRoomStatus: 'Status Room Langsung',
    ready: 'Siap',
    promptProgress: (cur, total) => `Prompt ${cur}/${total}`,
    answerProgress: (cur, total) => `Jawaban ${cur} dari ${total}`,
    guessesHiddenNote: 'Tebakan Disembunyikan Hingga Semua Kunci',
    anonymousAnswerNum: (n) => `Jawaban Anonim #${n}`,
    promptPrefix: 'Prompt:',
    shhYouWroteThis: 'Sst... Kamu yang menulis ini!',
    pokerFaceHint:
      'Pasang muka datar selagi teman menebak. Kalau tak ada yang menebakmu, kamu dapat Bonus Tak Terduga +1 poin!',
    whoWroteThisPrompt: 'Siapa penulis jawaban ini? (Tebakan rahasia sampai semua terkunci)',
    yourSecretGuess: 'Tebakan rahasiamu',
    tapToPickAuthor: 'Ketuk untuk tebak penulis',
    guessBtn: 'TEBAK',
    liveGuessLockIn: 'Status Kunci Tebakan',
    guessersLockedIn: (done, total) => `${done} / ${total} Penebak Terkunci`,
    revealAuthor: 'Buka Penulis',
    authorTag: 'Penulis',
    guessing: 'Menebak...',
    answerRevealTag: (pCur, pTotal, aCur, aTotal) =>
      `Prompt ${pCur} dari ${pTotal} · Hasil Jawaban ${aCur}/${aTotal}`,
    writtenBy: 'Ditulis Oleh',
    youParen: '(Kamu!)',
    unpredictableBonusBadge: 'Bonus Tak Terduga +1 poin!',
    caughtThem: (n) => `${n} menebak benar`,
    howEveryoneGuessed: 'Tebakan Semua Pemain',
    guessedPrefix: 'Menebak:',
    noGuess: 'Tidak menebak',
    seeFinalResults: 'Lihat Hasil Akhir',
    nextAnswer: (n, total) => `Jawaban Berikutnya (${n} dari ${total})`,
    nextPrompt: (n, total) => `Prompt Berikutnya (${n} dari ${total})`,
    nextRound: (n, total) => `Ronde Berikutnya (${n} dari ${total})`,
    nextQuestion: (n, total) => `Soal Berikutnya (${n} dari ${total})`,
    waitingHostAdvance: (target) => `Menunggu host lanjut ke ${target}...`,
    finalResultsTarget: 'hasil akhir',
    answerTarget: (n, total) => `jawaban ${n} dari ${total}`,
    promptTarget: (n, total) => `prompt ${n} dari ${total}`,
    roundTarget: (n, total) => `ronde ${n} dari ${total}`,
    questionTarget: (n, total) => `soal ${n} dari ${total}`,
    liveScoreboard: 'Papan Skor',
    standings: 'Klasemen',
    unpredictableCountLabel: (n) => `${n}x tak terduga`,
    whoSaidThatScoringTitle: 'Skor Siapa Bilang?:',
    whoSaidThatRule1: '• Tebak penulis benar: +1 poin',
    whoSaidThatRule2: '• Tebakan salah: 0 poin',
    whoSaidThatRule3: '• Bonus tak terduga (tak ada yang menebakmu): +1 poin',
    sameBrainUnlockedTag: (cur, total) => `Satu Pikiran · Prompt ${cur} dari ${total} · Terbuka`,
    groupMatchResult: 'Hasil Kecocokan Grup',
    overallGroupSync: (pct) => `Sinkronisasi Grup: ${pct}%`,
    ofGroupMatched: (matched, total) => `dari grup cocok (${matched}/${total} pemain)`,
    noTwoBrainsMatched: 'Belum ada pikiran yang cocok ronde ini — 0 poin!',
    playersMatchedOn: (count, opt, pts) =>
      `${count} pemain kompak pilih "${opt}" (+${pts} poin masing-masing)!`,
    pctOfGroup: (pct) => `${pct}% dari grup`,
    matchedPtsEach: (count, pts) => `${count} Kompak · +${pts} poin`,
    onePickZeroPts: '1 Pilihan · 0 poin',
    zeroPicks: '0 Pilihan',
    nobodyPickedOption: 'Belum ada yang memilih opsi ini',
    perPlayerMatch: 'Kecocokan Per Pemain',
    matchPctPts: '% Cocok · Poin',
    pctMatchedRatio: (pct, m, t) => `${pct}% cocok (${m}/${t})`,
    sameBrainScoringTitle: 'Skor Satu Pikiran:',
    sameBrainRule1: '• 2 pemain cocok: 1 poin masing-masing',
    sameBrainRule2: '• 3 pemain cocok: 2 poin masing-masing',
    sameBrainRule3: '• 4+ pemain cocok: 3 poin masing-masing',
    groupVerdictTag: (cur, total) => `Vote ${cur} dari ${total} · Keputusan Grup`,
    theGroupHasVoted: 'Grup telah memilih...',
    verdictTied: (pct, names, prompt) =>
      `${pct}% sama-sama merasa ${names} paling mungkin ${prompt}`,
    verdictSingle: (pct, target, isMe, prompt) =>
      `${pct}% menganggap ${isMe ? 'kamu' : target} paling mungkin ${prompt}`,
    fullBallotBreakdown: 'Rincian Semua Suara',
    topPick: 'TERBANYAK',
    votesRatio: (pct, count) => `${pct}% (${count} suara)`,
    votedByPrefix: 'Dipilih oleh:',
    roomReadStreak: (n) => `${n}x Baca Suasana`,
    votingScoringTitle: 'Skor Voting:',
    votingRule1: '• Ikut suara mayoritas: +100 poin (+25 beruntun)',
    votingRule2: '• Sorotan suara terbanyak: +50 poin',
    roundRevealTag: (rCur, rTotal, qCur, qTotal) =>
      `Ronde ${rCur} dari ${rTotal} · Hasil Soal ${qCur}/${qTotal}`,
    sPick: (name) => `Pilihan ${name}`,
    chosenTag: 'DIPILIH',
    friendsGuesses: 'Tebakan Teman',
    pickedPrefix: 'Memilih:',
    streakLabel: (n) => `${n}x Beruntun`,
    thisOrThatScoringTitle: 'Skor Ini atau Itu:',
    thisOrThatRule1: '• Tebak pilihan Subjek benar: +100 poin (+25 beruntun)',
    thisOrThatRule2: '• Bonus Subjek: +50 poin per teman yang benar',
    sameBrainGroupResultTag: (code) => `Satu Pikiran · Hasil Grup · Room ${code}`,
    groupBrainMatchRate: 'Tingkat Kecocokan Pikiran Grup',
    verdictTelepathic: 'Geng Telepati!',
    verdictInSync: 'Kompak Banget!',
    verdictHalfway: 'Lumayan Sehati!',
    verdictChaotic: 'Penuh Kejutan & Unik!',
    sameBrainSummary: (pct, prompts) =>
      `Sebagai grup, kalian kompak menjawab sama sebesar ${pct}% di ${prompts} prompt!`,
    whoMatchedWithWho: 'Siapa Cocok Dengan Siapa',
    pairwiseMatchPct: '% Cocok Berpasangan',
    brainSyncWithEach: 'Kecocokan pikiran dengan tiap pemain',
    matchedPctWith: (pct, name) => `Cocok ${pct}% dengan ${name}`,
    playAgainLobby: 'Main Lagi (Kembali ke Lobi)',
    waitingHostNewGame: 'Menunggu host memulai permainan baru...',
    exitRoom: 'Keluar Room',
    finalPodiumTag: (code) => `Podium Akhir · Room ${code}`,
    championMostLikely: (name) => `${name} paling jago membaca suasana!`,
    championWhoSaidThat: (name) => `${name} adalah pembaca pikiran terbaik!`,
    championThisOrThat: (name) => `${name} paling mengenal semua teman!`,
    pointsLabel: (n) => `${n} Poin`,
    finalStandings: 'Klasemen Akhir',
    standingMostLikely: (right, total, acc, votes) =>
      `Cocok dengan grup ${right}/${total} kali (${acc}%) · Menerima ${votes} total suara`,
    standingWhoSaidThat: (right, total, acc, unpred) =>
      `Menebak ${right}/${total} penulis (${acc}%) · ${unpred}x Bonus Tak Terduga`,
    standingThisOrThat: (right, total, acc, asSubj) =>
      `Menebak ${right}/${total} benar (${acc}%) · Ditebak benar ${asSubj}x sebagai Subjek`,
    ptsUnit: 'poin',
  },
};
