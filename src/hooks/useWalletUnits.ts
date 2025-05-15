import { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { Wallet } from "../types/wallet";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

export const useWalletUnits = (walletIds: string[]) => {
  const [units, setUnits] = useState<Record<string, string>>({});

  useEffect(() => {
    const fetchUnits = async () => {
      const uniqueIds = Array.from(new Set(walletIds));
      try {
        const responses = await Promise.all(
          uniqueIds.map(async (id) => {
            try {
              const response = await axiosInstance.get<Wallet>(
                `${baseURL}/api/wallets/wallets/${id}`
              );
              return { id, unit: response.data.unit };
            } catch (error) {
              console.error(`Error fetching wallet ${id}:`, error);
              return { id, unit: 'N/A' };
            }
          })
        );
        
        const unitsMap = responses.reduce((acc, { id, unit }) => {
          acc[id] = unit;
          return acc;
        }, {} as Record<string, string>);
        
        setUnits(unitsMap);
      } catch (error) {
        console.error("Error fetching wallet units:", error);
      }
    };

    if (walletIds.length > 0) fetchUnits();
  }, [walletIds]);

  return units;
};