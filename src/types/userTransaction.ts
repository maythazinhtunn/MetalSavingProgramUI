export interface Transaction {
  id: string;
  date: string;
  name: string;
  phone: string;
  status: string;
  timestamp: string;
  user_message: string;
  error_message: string;
  detail_message: string;
  message_type: string;
}

export interface TransactionsResponse {
  totalTransaction: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  transactions: Transaction[];
}
