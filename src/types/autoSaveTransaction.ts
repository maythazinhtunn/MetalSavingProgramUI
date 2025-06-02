export interface AutoSaveTransaction {
  transaction_id: string;
  trade_id: string;
  timestamp: string;
  gsc_id: string;
  wallet_id: string;
  dr_cr: "DR" | "CR";
  amount: string;
  ref: string;
  created_at: string;
  updated_at: string;
}

export interface ApiResponse {
  success: boolean;
  data: AutoSaveTransaction[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}