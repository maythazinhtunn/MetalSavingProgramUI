export interface Transaction {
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
  totalTransaction: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  transactions: Transaction[];
}

export interface TransactionFilterApiResponse {
  success: boolean;
  data: Transaction[];
  pagination: {
    total: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
  };
}

export interface Wallet {
  wallet_id: string;
  gsc_id: string;
  wallet_name: string;
  unit: string;
  balance: string;
  update_admin_id: string | null;
  wallet_status: string;
  kyc_status: string;
  created_at: string;
  updated_at: string;
}

//TransactionDetails is used in TransactionDetailsPage.tsx
export interface TransactionDetails {
  transaction_id: string;
  trade_id: string;
  timestamp: string;
  gsc_id: string;
  wallet_id: string;
  dr_cr: string;
  amount: string;
  ref: string;
  created_at: string;
  updated_at: string;
}