import { Box, Button, Typography } from "@mui/material";

interface PaginationControlsProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

const PaginationControls = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationControlsProps) => {
  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 2, gap: 2 }}>
      <Button
        variant="outlined"
        disabled={currentPage === 1}
        onClick={() => onPageChange(Math.max(1, currentPage - 1))}
      >
        Previous
      </Button>
      
      <Typography sx={{ mx: 2 }}>
        Page {currentPage} of {totalPages}
      </Typography>
      
      <Button
        variant="outlined"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
      >
        Next
      </Button>
    </Box>
  );
};

export default PaginationControls;