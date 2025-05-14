export interface StorageCacheItem {
  exchange_rate_id: number;
  exchange_rate_price: number;
  storage_fee: string;
  date: string;
}

export interface StorageFee {
  wallet_id: string;
  source_wallet_id: string;
  fees_collected_at: string | null;
  total_fees_due: string;
  rate: string;
  storage_cache: StorageCacheItem[];
  created_at: string;
  updated_at: string;
}