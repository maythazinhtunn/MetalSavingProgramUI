export interface FormData {
  id?: number;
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
}
  
export interface ErrorState {
  gsc_id?: string;
  name?: string;
  email?: string;
  phone_no?: string;
  whatsapp_no?: string;
  language?: string;
  currency?: string;
  unit?: string;
  metal_type?: string;
  [key: string]: string | undefined; 
}

export interface MorningCallSubscriptionFormProps {
  initialData?: FormData;
  isEdit?: boolean;
  onSuccess?: () => void;
  onClose?: () => void;
}

// Custom components props
export interface CustomCheckboxProps {
  name: string;
  label: string;
  checked: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export interface CustomSelectProps {
  name: string;
  label: string;
  value: string;
  options: Array<{ value: string; label: string }>;
  onChange: (e: import("@mui/material").SelectChangeEvent<string>) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
}
export interface CustomTextFieldProps {
  name: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
  type?: string;
  placeholder?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface CustomCheckboxGroupProps {
  name: string;
  label: string;
  options: SelectOption[];
  value: string[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
}

//MorningCallUserTable.tsx UserDetaiilsPage.tsx
export interface User {
  id: number;
  gsc_id: string;
  name: string;
  email: string;
  phone_no: string;
  whatsapp_no: string;
  currency: string[];
  unit: string[];
  metal_type: string[];
  status: string;
  whatsapp_registration: boolean;
  email_registration: boolean;
  language: string;
  timezone: string;
  error_count: number;
  error_message_sent: boolean;
  cooldown: string;
  query_count: number;
  plan_id: string | null;
  start_date: string | null;
  end_date: string | null;
}

export interface ApiResponse {
  totalTransaction: number;
  totalPages: number;
  currentPage: number;
  pageSize: number;
  transactions: User[];
}