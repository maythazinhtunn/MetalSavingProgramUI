import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from "@mui/material";
import { CustomSelectProps } from "../../types/formTypes";

export const CustomSelect = ({ 
  name, 
  label, 
  value, 
  options, 
  onChange, 
  error, 
  helperText, 
  required 
}: CustomSelectProps) => (
  <FormControl fullWidth margin="none" size="small" error={error}>
    <InputLabel>{label}</InputLabel>
    <Select
      name={name}
      value={value}
      label={label}
      onChange={onChange}
      required={required}
    >
      {options.map((option) => (
        <MenuItem key={option.value} value={option.value}>
          {option.label}
        </MenuItem>
      ))}
    </Select>
    {helperText && <FormHelperText>{helperText}</FormHelperText>}
  </FormControl>
);