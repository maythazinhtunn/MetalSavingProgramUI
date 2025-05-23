import { useEffect, useState, useMemo } from "react";
import axiosInstance from "../api/axiosInstance";

const baseURL = process.env.REACT_APP_AUTOSAVE_API_BASE_URL;

interface UserDetails {
  gsc_id: string;
  username: string;
}

export const useUserDetails = (gscIds: string[]) => {
  const [users, setUsers] = useState<Record<string, UserDetails>>({});

  const gscIdsKey = useMemo(() => {
    const uniqueIds = Array.from(new Set(gscIds.filter(id => id)));
    uniqueIds.sort();
    return JSON.stringify(uniqueIds);
  }, [gscIds]);

  useEffect(() => {
    const fetchUsers = async () => {
      const uniqueIds = JSON.parse(gscIdsKey) as string[];
      
      try {
        const responses = await Promise.all(
          uniqueIds.map(async (id) => {
            try {
              const response = await axiosInstance.get<UserDetails>(
                `${baseURL}/api/user/${id}`
              );
              return { id, user: response.data };
            } catch (error) {
              console.error(`Error fetching user ${id}:`, error);
              return { id, user: null };
            }
          })
        );
        
        const usersMap = responses.reduce((acc, { id, user }) => {
          if (user) {
            acc[id] = user;
          }
          return acc;
        }, {} as Record<string, UserDetails>);
        
        setUsers(usersMap);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    const uniqueIds = JSON.parse(gscIdsKey) as string[];
    if (uniqueIds.length > 0) fetchUsers();
  }, [gscIdsKey]);

  return users;
};