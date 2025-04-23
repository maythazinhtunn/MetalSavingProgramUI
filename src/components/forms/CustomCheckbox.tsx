import { FormControlLabel, Checkbox } from "@mui/material";
import { CustomCheckboxProps } from "../../types/formTypes";

export const CustomCheckbox = ({ name, label, checked, onChange }: CustomCheckboxProps) => (
  <FormControlLabel
    control={
      <Checkbox
        name={name}
        checked={checked}
        onChange={onChange}
      />
    }
    label={label}
  />
);
