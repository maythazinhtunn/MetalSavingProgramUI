import * as React from "react";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs, { Dayjs } from "dayjs";

interface CustomDatePickerProps {
  label: string;
  value: Dayjs | null;
  onChange: (newValue: Dayjs | null) => void;
}

const CustomDatePicker: React.FC<CustomDatePickerProps> = ({ label, value, onChange }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        label={label}
        value={value}
        onChange={onChange}
        // shouldDisableDate={(date) => {
        //   const day = dayjs(date).day();
        //   return day === 0 || day === 6;
        // }}
        slotProps={{
          textField: {
            fullWidth: true,
            size: "small",
            sx: {
              '& label.Mui-focused': {
                color: '#B8860B',
              },
              '& .MuiOutlinedInput-root': {
                '&.Mui-focused fieldset': {
                  borderColor: '#B8860B',
                },
              },
            },
          },
        }}
        sx={{ width: "100%" }}
      />
    </LocalizationProvider>
  );
};

export default CustomDatePicker;
