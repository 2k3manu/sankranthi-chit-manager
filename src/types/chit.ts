export interface Member {
  slNo: number;
  name: string;
  monthlyContribution: number;
  totalPaid: number;
  hasTakenChit: boolean;
  chitNumber?: number; // Cumulative chit # (1 to 21)
  chitRound?: number; // Month/Column index (1 to 20)
  chitDate?: string;
  chitType?: 'primary' | 'second';
  prizeAmount?: number;
}

export interface ChitRound {
  roundNumber: number; // 1 to 20 (strictly mapped to Col C–V)
  columnLetter: string; // 'C' to 'V'
  date: string; // e.g. "10-01-2026"
  monthlyPool: number; // ₹50,000
  primaryChitNumber: number | null; // Cumulative chit # for Row 24 winner
  primaryWinner: string | null; // Name or null
  primaryAmount: number | null; // Prize value received
  primaryRemaining: number | null; // Row 26
  secondChitNumber: number | null; // Cumulative chit # for Row 27 winner
  secondWinner: string | null; // Name or null (Row 27)
  secondAmount: number | null; // Prize value (Row 28)
  finalRemaining: number | null; // Row 29 if second chit exists, otherwise Row 26
  status: 'completed' | 'current' | 'upcoming';
  isSecondChitEligible: boolean;
}

export interface ChitFundData {
  spreadsheetName: string;
  sheetName: string;
  spreadsheetId: string | null;
  spreadsheetUrl: string | null;
  lastSyncedAt: string;
  isLiveSynced?: boolean;
  publicAutoSyncAvailable?: boolean;
  syncSource?: 'google_sheets_oauth' | 'google_sheets_public' | 'cached' | 'initial';
  syncError?: string | null;
  totalRounds: number; // 20 monthly collection columns (Col C–V)
  totalChits: number; // 21 total chits (20 paying members + 1 Agent chit)
  monthlyPoolPerRound: number; // 50000
  monthsElapsed: number; // Count of completed monthly columns out of 20
  monthsLeft: number; // Count of unused columns out of 20
  totalChitsCompleted: number; // Cumulative primary + second chits disbursed
  chitsLeft: number; // Math.max(0, totalChits - totalChitsCompleted)
  nextChitNumber: number | null; // Next cumulative chit # (1..21) or null if all 21 completed
  currentRemainingBalance: number; // Row 29 if second chit exists, otherwise Row 26
  totalCollected: number;
  totalDisbursed: number;
  currentRoundNumber: number; // First open month/column index (1..20)
  members: Member[];
  rounds: ChitRound[];
  availableMembers: string[];
  pastWinners: {
    name: string;
    roundNumber: number;
    columnLetter: string;
    chitNumber: number;
    chitType: 'primary' | 'second';
    amount: number;
    date: string;
  }[];
  secondChitAlert: {
    eligible: boolean;
    roundNumber: number;
    columnLetter: string;
    date: string;
    nextChitNumber: number;
    reason: string;
    potentialPool: number;
  } | null;
}

export interface DrawSubmission {
  roundNumber: number;
  chitType: 'primary' | 'second';
  winnerName: string;
  amountReceived: number;
}

export interface UserAuth {
  user: {
    uid: string;
    email: string | null;
    displayName: string | null;
    photoURL: string | null;
  } | null;
  role: 'viewer' | 'admin';
  accessToken: string | null;
}
