import { User } from "./formTypes";
export interface MorningCallUser {
    gsc_id: string;
    name: string;
    email: string;
    phone_no: string;
    whatsapp_no: string;
    language: string;
    timezone: string;
    currency: string[];
    unit: string[];
    metal_type: string[];
    whatsapp_registration: boolean;
    email_registration: boolean;
    id: number;
    error_count: number;
    error_message_sent: boolean;
    cooldown: string;
    query_count: number;
    plan_id: string;
    start_date: string;
    end_date: string;
    status: string;
  }
  
  export interface MorningCallApiResponse {
    totalUsers: number;
    totalPages: number;
    currentPage: number;
    pageSize: number;
    users: User[];
  }