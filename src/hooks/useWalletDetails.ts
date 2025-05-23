import { useEffect, useState, useMemo } from "react";
import axiosInstance from "../api/axiosInstance";
import { Wallet } from "../types/wallet";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

export const useWalletDetails = (walletIds: string[]) => {
  const [details, setDetails] = useState<Record<string, Wallet>>({});

  const walletIdsKey = useMemo(() => {
    const uniqueIds = Array.from(new Set(walletIds));
    uniqueIds.sort();
    return JSON.stringify(uniqueIds);
  }, [walletIds]);

  useEffect(() => {
    const fetchDetails = async () => {
      const uniqueIds = Array.from(new Set(walletIds));
      try {
        const responses = await Promise.all(
          uniqueIds.map(async (id) => {
            try {
              const response = await axiosInstance.get<Wallet>(
                `${baseURL}/api/wallets/wallets/${id}`
              );
              return { id, wallet: response.data };
            } catch (error) {
              console.error(`Error fetching wallet ${id}:`, error);
              return { id, wallet: null };
            }
          })
        );
        
        const detailsMap = responses.reduce((acc, { id, wallet }) => {
          if (wallet) {
            acc[id] = wallet;
          }
          return acc;
        }, {} as Record<string, Wallet>);
        
        setDetails(detailsMap);
      } catch (error) {
        console.error("Error fetching wallet details:", error);
      }
    };

    if (walletIds.length > 0) fetchDetails();
  }, [walletIdsKey]);

  return details;
};

export default useWalletDetails;