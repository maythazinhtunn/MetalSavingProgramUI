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