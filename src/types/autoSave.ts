export interface AutoSaveItem {
  plan_id: string;
  plan_name: string;
  source_wallet_id: string;
  destination_wallet_id: string;
  start_date: string;
  end_date: string;
  frequency: number;
  remaining_frequency: number;
  total_collect: string;
  status: string;
  gsc_id: string;
  created_at: string;
  updated_at: string;
  type: 'goal' | 'plan';
  source_amount?: string;
  target_amount?: string;
}

export interface User {
  gsc_id: string;
  username: string;
  email: string;
  phone_number: string;
  first_name: string;
  last_name: string;
  profile_picture: string | null;
  role: string;
  status: string;
  wallets: Wallet[];
}

export interface Wallet {
  wallet_id: string;
  gsc_id: string;
  wallet_name: string;
  unit: string;
  balance: string;
  update_admin_id?: string;
  wallet_status: string;
  kyc_status: string;
  created_at: string;
  updated_at: string;
}