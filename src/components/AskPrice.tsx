import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  TextField,
  Box,
  Button,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

// Define types for metal data, including the lastUpdated timestamp
interface MetalData {
  id: number;
  metal: string;
  USD: string;
  SGD: string;
  MYR: string;
  lastUpdated: string;  // Added lastUpdated field
}

const MetalTable = () => {
  // Sample metal data with lastUpdated field
  const [metals, setMetals] = useState<MetalData[]>([
    { id: 1, metal: "Gold", USD: "1800", SGD: "2400", MYR: "7500", lastUpdated: "2025-03-07 10:00:00" },
    { id: 2, metal: "Silver", USD: "25", SGD: "33", MYR: "110", lastUpdated: "2025-03-07 10:00:00" },
    { id: 3, metal: "Platinum", USD: "1000", SGD: "1300", MYR: "4300", lastUpdated: "2025-03-07 10:00:00" },
  ]);

  // Manage state for the form input values
  const [formData, setFormData] = useState({
    metalId: 0,
    USD: "",
    SGD: "",
    MYR: "",
  });

  // Handle form input change
  const handleFormInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof typeof formData
  ) => {
    setFormData({
      ...formData,
      [field]: e.target.value,
    });
  };

  // Handle form submit and update the prices for the specific metal
  const handleSubmit = () => {
    const { metalId, USD, SGD, MYR } = formData;
    if (metalId === 0) return; // No metal selected

    // Get the current date and time for lastUpdated
    const currentTimestamp = new Date().toLocaleString();

    setMetals((prevMetals) =>
      prevMetals.map((metal) =>
        metal.id === metalId
          ? { ...metal, USD, SGD, MYR, lastUpdated: currentTimestamp }  // Update the lastUpdated timestamp
          : metal
      )
    );

    // Clear the form
    setFormData({
      metalId: 0,
      USD: "",
      SGD: "",
      MYR: "",
    });
  };

  // Handle delete action
  const handleDelete = (metalId: number) => {
    setMetals((prevMetals) =>
      prevMetals.filter((metal) => metal.id !== metalId)
    );
  };

  return (
    <Box>
      {/* Form to update prices */}
      <Box sx={{ padding: 2 }}>
        <TextField
          select
          label="Select Metal"
          value={formData.metalId}
          onChange={(e) =>
            setFormData({ ...formData, metalId: parseInt(e.target.value) })
          }
          SelectProps={{ native: true }}
        >
          <option value={0}>Select Metal</option>
          {metals.map((metal) => (
            <option key={metal.id} value={metal.id}>
              {metal.metal}
            </option>
          ))}
        </TextField>
        <TextField
          label="USD Price"
          type="number"
          value={formData.USD}
          onChange={(e) => handleFormInputChange(e, "USD")}
          sx={{ marginLeft: 2 }}
        />
        <TextField
          label="SGD Price"
          type="number"
          value={formData.SGD}
          onChange={(e) => handleFormInputChange(e, "SGD")}
          sx={{ marginLeft: 2 }}
        />
        <TextField
          label="MYR Price"
          type="number"
          value={formData.MYR}
          onChange={(e) => handleFormInputChange(e, "MYR")}
          sx={{ marginLeft: 2 }}
        />
        <Button
          variant="contained"
          onClick={handleSubmit}
          sx={{ marginLeft: 2 }}
        >
          Update Price
        </Button>
      </Box>

      {/* Table displaying metal prices */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Metal</TableCell>
              <TableCell>USD</TableCell>
              <TableCell>SGD</TableCell>
              <TableCell>MYR</TableCell>
              <TableCell>Last Updated</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {metals.map((metal) => (
              <TableRow key={metal.id}>
                <TableCell>{metal.metal}</TableCell>
                <TableCell>{metal.USD}</TableCell>
                <TableCell>{metal.SGD}</TableCell>
                <TableCell>{metal.MYR}</TableCell>
                <TableCell>{metal.lastUpdated}</TableCell> {/* Display the lastUpdated timestamp */}
                <TableCell>
                  <IconButton
                    color="secondary"
                    onClick={() => handleDelete(metal.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default MetalTable;
