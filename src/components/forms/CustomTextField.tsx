import { TextField } from "@mui/material";
import { CustomTextFieldProps } from "../../types/formTypes";

export const CustomTextField = ({ name, label, value, onChange, error, helperText, required, type = "text", placeholder }: CustomTextFieldProps) => (
  <TextField
    fullWidth
    margin="none"
    label={label}
    name={name}
    type={type}
    value={value}
    onChange={onChange}
    error={error}
    helperText={helperText}
    required={required}
    placeholder={placeholder}
    size="small"
  />
);