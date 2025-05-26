import { Box, FormControlLabel, Checkbox, Typography, FormControl, FormHelperText } from "@mui/material";
import { SelectOption } from "../../types/formTypes";

interface CustomCheckboxGroupProps {
  name: string;
  label: string;
  options: SelectOption[];
  value: string[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: boolean;
  helperText?: string;
  required?: boolean;
}

export const CustomCheckboxGroup = ({
  name,
  label,
  options,
  value,
  onChange,
  error,
  helperText,
  required
}: CustomCheckboxGroupProps) => (
  <FormControl component="fieldset" error={error} fullWidth margin="normal">
    <Typography variant="subtitle1" sx={{ fontWeight: 'bold' }}>{label}{required && ' *'}</Typography>
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      {options.map((option) => (
        <FormControlLabel
          key={option.value}
          control={
            <Checkbox
              name={name}
              value={option.value}
              checked={value.includes(option.value)}
              onChange={onChange}
            />
          }
          label={option.label}
        />
      ))}
    </Box>
    {helperText && <FormHelperText>{helperText}</FormHelperText>}
  </FormControl>
);