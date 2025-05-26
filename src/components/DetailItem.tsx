import { Box, Typography } from "@mui/material";
import { ReactNode } from "react";

interface DetailItemProps {
  label: string;
  value: ReactNode; 
}

const DetailItem = ({ label, value }: DetailItemProps) => (
  <Box>
    <Typography variant="subtitle2" color="textSecondary">
      {label}
    </Typography>
    <Typography variant="body1" component="div">
      {value || 'N/A'}
    </Typography>
  </Box>
);

export default DetailItem;