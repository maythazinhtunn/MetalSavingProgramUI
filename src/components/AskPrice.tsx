import React, { useEffect, useState } from "react";
import axios from "axios";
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
  MenuItem,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

interface MetalData {
  id: number;
  metal: string;
  key: string;
  USD: string;
  SGD: string;
  MYR: string;
  lastUpdated: string;
}

const MetalTable = () => {
  const [metals, setMetals] = useState<MetalData[]>([
    { id: 1, metal: "Gold", key: "XAU", USD: "-", SGD: "-", MYR: "-", lastUpdated: "-" },
    { id: 2, metal: "Silver", key: "XAG", USD: "-", SGD: "-", MYR: "-", lastUpdated: "-" },
    { id: 3, metal: "Platinum", key: "XPT", USD: "-", SGD: "-", MYR: "-", lastUpdated: "-" },
  ]);

  const [formData, setFormData] = useState({
    metalId: 0,
    USD: "",
    SGD: "",
    MYR: "",
  });

  useEffect(() => {
    fetchMetalPrices();
  }, []);

  const fetchMetalPrices = async () => {
    try {
      const response = await axios.get("https://uat-api.goldpluscapital.com/api/askprice");
      const data = response.data;
      const currentTimestamp = new Date().toLocaleString();

      setMetals((prevMetals) =>
        prevMetals.map((metal) => {
          const metalData = data[metal.key]; // Fetch metal prices from API response
          return metalData
            ? {
                ...metal,
                USD: metalData.usd || "-",
                SGD: metalData.sgd || "-",
                MYR: "-",
                lastUpdated: currentTimestamp,
              }
            : {
                ...metal,
                USD: "-",
                SGD: "-",
                MYR: "-",
                lastUpdated: currentTimestamp,
              };
        })
      );
    } catch (error) {
      console.error("Error fetching metal prices:", error);
    }
  };

  const handleMetalChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const metalId = event.target.value as number;
    setFormData((prev) => ({
      ...prev,
      metalId,
    }));

    const selectedMetal = metals.find((metal) => metal.id === metalId);
    if (selectedMetal) {
      setFormData({
        metalId: selectedMetal.id,
        USD: selectedMetal.USD,
        SGD: selectedMetal.SGD,
        MYR: selectedMetal.MYR,
      });
    }
  };

  const handleFormInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof typeof formData
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    const { metalId, USD, SGD, MYR } = formData;
    if (metalId === 0) return;

    const selectedMetal = metals.find((metal) => metal.id === metalId);
    if (!selectedMetal) return;

    const requestBody = {
      unit: selectedMetal.key,
      usd: parseFloat(USD) || 0,
      sgd: parseFloat(SGD) || 0,
      admin_id: "IND_00000000001",
    };

    try {
      await axios.post(`https://uat-api.goldpluscapital.com/api/askprice/${selectedMetal.key.toLowerCase()}`, requestBody);
      console.log("Price updated successfully.");

      const currentTimestamp = new Date().toLocaleString();

      setMetals((prevMetals) =>
        prevMetals.map((metal) =>
          metal.id === metalId
            ? { ...metal, USD, SGD, MYR, lastUpdated: currentTimestamp }
            : metal
        )
      );

      setFormData({ metalId: 0, USD: "", SGD: "", MYR: "" });
    } catch (error) {
      console.error("Error updating price:", error);
    }
  };

  const handleDelete = (metalId: number) => {
    setMetals((prevMetals) => prevMetals.filter((metal) => metal.id !== metalId));
  };

  return (
    <Box sx={{ padding: 2 }}>
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
        <TextField
          select
          label="Select Metal"
          value={formData.metalId}
          onChange={handleMetalChange}
          fullWidth
        >
          <MenuItem value={0}>Select Metal</MenuItem>
          {metals.map((metal) => (
            <MenuItem key={metal.id} value={metal.id}>
              {metal.metal}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="USD Price"
          type="number"
          value={formData.USD}
          onChange={(e) => handleFormInputChange(e, "USD")}
          fullWidth
        />
        <TextField
          label="SGD Price"
          type="number"
          value={formData.SGD}
          onChange={(e) => handleFormInputChange(e, "SGD")}
          fullWidth
        />
        <TextField
          label="MYR Price"
          type="number"
          value={formData.MYR}
          onChange={(e) => handleFormInputChange(e, "MYR")}
          fullWidth
        />
        <Button variant="contained" onClick={handleSubmit}>
          Update Price
        </Button>
      </Box>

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
                <TableCell>{metal.lastUpdated}</TableCell>
                <TableCell>
                  <IconButton color="secondary" onClick={() => handleDelete(metal.id)}>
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
