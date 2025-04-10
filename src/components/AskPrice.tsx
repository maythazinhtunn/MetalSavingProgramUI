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
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

interface MetalPair {
  id: number;
  pair: string;
  key: string;
  price: string;
  lastUpdated: string;
}

const MetalTable = () => {
  const [metalPairs, setMetalPairs] = useState<MetalPair[]>([]);
  
  // State for Add Price form
  const [addFormData, setAddFormData] = useState({
    pairId: 0,
    bidPrice: "",
    askPrice: "",
  });

  // State for Edit Price dialog
  const [editFormData, setEditFormData] = useState({
    pairId: 0,
    bidPrice: "",
    askPrice: "",
  });

  const [openDialog, setOpenDialog] = useState(false);

  useEffect(() => {
    fetchMetalPrices();
  }, []);

  const fetchMetalPrices = async () => {
    try {
      const response = await axios.get("https://uat-api.goldpluscapital.com/api/exchange-rates/10am-price");
      const data = response.data;
      const transformedData: MetalPair[] = Object.keys(data).map((pairKey) => {
        const item = data[pairKey];
        const pair = pairKey;
        const priceString = item.metal_unit
          ? `${item.bid_price}/${item.ask_price} [${item.metal_unit}]`
          : `${item.bid_price}/${item.ask_price}`;

        return {
          id: item.exchange_rate_id,
          pair: pair,
          key: pair,
          price: priceString,
          lastUpdated: item.updated_at,
        };
      });

      setMetalPairs(transformedData);
    } catch (error) {
      console.error("Error fetching metal prices:", error);
    }
  };

  const handleAddFormPairChange = (event: React.ChangeEvent<{ value: unknown }>) => {
    const pairId = event.target.value as number;
    setAddFormData((prev) => ({
      ...prev,
      pairId,
    }));

    const selectedPair = metalPairs.find((pair) => pair.id === pairId);
    if (selectedPair && selectedPair.price !== "-") {
      const priceParts = selectedPair.price.split("/");
      const bidPrice = priceParts[0];
      const askPrice = priceParts[1].split(" ")[0];
      setAddFormData({
        pairId: selectedPair.id,
        bidPrice,
        askPrice,
      });
    } else {
      setAddFormData({
        pairId: selectedPair?.id || 0,
        bidPrice: "",
        askPrice: "",
      });
    }
  };

  const handleAddFormInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof typeof addFormData
  ) => {
    setAddFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  const handleAddPrice = async () => {
    const { pairId, bidPrice, askPrice } = addFormData;
    if (pairId === 0) return;

    const selectedPair = metalPairs.find((pair) => pair.id === pairId);
    if (!selectedPair) return;

    const [asset_from, asset_to] = selectedPair.key.split("/");

    const requestBody = {
      asset_from,
      asset_to,
      bid_price: parseFloat(bidPrice) || 0,
      ask_price: parseFloat(askPrice) || 0,
      metal_unit: selectedPair.key.includes("XAU") ||
                selectedPair.key.includes("XAG") ||
                selectedPair.key.includes("XPT")
                ? "oz" : null,
      admin_id: "IND_00000000001",
    };

    try {
      const response = await axios.post(
        "https://uat-api.goldpluscapital.com/api/exchange-rates",
        requestBody
      );
      console.log("Price added successfully:", response.data);

      setMetalPairs((prevPairs) => [
        ...prevPairs,
        {
          id: response.data.exchange_rate_id,
          pair: selectedPair.pair,
          key: selectedPair.key,
          price: `${bidPrice}/${askPrice}`,
          lastUpdated: new Date().toISOString(),
        },
      ]);

      setAddFormData({ pairId: 0, bidPrice: "", askPrice: "" });
      fetchMetalPrices();
    } catch (error) {
      console.error("Error adding price:", error);
    }
  };

  const handleUpdatePrice = async () => {
    const { pairId, bidPrice, askPrice } = editFormData;
    if (pairId === 0) return;

    const selectedPair = metalPairs.find((pair) => pair.id === pairId);
    if (!selectedPair) return;

    const requestBody = {
      bid_price: parseFloat(bidPrice) || 0,
      ask_price: parseFloat(askPrice) || 0,
    };

    try {
      const response = await axios.patch(
        `https://uat-api.goldpluscapital.com/api/exchange-rates/${pairId}`,
        requestBody
      );
      console.log("Price updated successfully:", response.data);

      setMetalPairs((prevPairs) =>
        prevPairs.map((pair) =>
          pair.id === pairId
            ? {
                ...pair,
                price: `${bidPrice}/${askPrice}`,
                lastUpdated: new Date().toISOString(),
              }
            : pair
        )
      );

      setEditFormData({ pairId: 0, bidPrice: "", askPrice: "" });
      setOpenDialog(false);
      fetchMetalPrices();
    } catch (error) {
      console.error("Error updating price:", error);
    }
  };

  const handleDelete = async (pairId: number) => {
    const pairToDelete = metalPairs.find(pair => pair.id === pairId);
    if (!pairToDelete) return;

    try {
      await axios.delete(`https://uat-api.goldpluscapital.com/api/exchange-rates/${pairId}`);
      setMetalPairs((prevPairs) => prevPairs.filter((pair) => pair.id !== pairId));
      console.log("Pair deleted successfully");
    } catch (error) {
      console.error("Error deleting pair:", error);
    }
  };

  const handleEdit = (pairId: number) => {
    const selectedPair = metalPairs.find((pair) => pair.id === pairId);
    if (!selectedPair) return;

    const priceParts = selectedPair.price.split("/");
    const bidPrice = priceParts[0];
    const askPrice = priceParts[1].split(" ")[0];

    setEditFormData({
      pairId: selectedPair.id,
      bidPrice,
      askPrice,
    });
    setOpenDialog(true);
  };

  const handleEditFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    field: keyof typeof editFormData
  ) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));
  };

  return (
    <Box sx={{ padding: 2 }}>
      {/* Add Price Form */}
      <Box sx={{ display: "flex", gap: 2, marginBottom: 2 }}>
        <TextField
          select
          label="Select Pair"
          value={addFormData.pairId}
          onChange={handleAddFormPairChange}
          fullWidth
        >
          <MenuItem value={0}>Select Pair</MenuItem>
          {metalPairs.map((pair) => (
            <MenuItem key={pair.id} value={pair.id}>
              {pair.pair}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label="Bid Price"
          type="number"
          value={addFormData.bidPrice}
          onChange={(e) => handleAddFormInputChange(e, "bidPrice")}
          fullWidth
        />
        <TextField
          label="Ask Price"
          type="number"
          value={addFormData.askPrice}
          onChange={(e) => handleAddFormInputChange(e, "askPrice")}
          fullWidth
        />
        <Button variant="contained" onClick={handleAddPrice}>
          Add Price
        </Button>
      </Box>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Pair</TableCell>
              <TableCell>Price (Bid/Ask)</TableCell>
              <TableCell>Last Updated</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {metalPairs.map((pair) => (
              <TableRow key={pair.id}>
                <TableCell>{pair.pair}</TableCell>
                <TableCell>{pair.price}</TableCell>
                <TableCell>{pair.lastUpdated}</TableCell>
                <TableCell>
                  <IconButton color="primary" onClick={() => handleEdit(pair.id)}>
                    <EditIcon />
                  </IconButton>
                  <IconButton color="secondary" onClick={() => handleDelete(pair.id)}>
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Edit Price Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
        <DialogTitle>Edit Price</DialogTitle>
        <DialogContent>
          <TextField
            label="Pair"
            value={editFormData.pairId ? metalPairs.find((pair) => pair.id === editFormData.pairId)?.pair : ''}
            fullWidth
            disabled
            margin="normal"
          />
          <TextField
            label="Bid Price"
            type="number"
            value={editFormData.bidPrice}
            onChange={(e) => handleEditFormChange(e, "bidPrice")}
            fullWidth
            margin="normal"
          />
          <TextField
            label="Ask Price"
            type="number"
            value={editFormData.askPrice}
            onChange={(e) => handleEditFormChange(e, "askPrice")}
            fullWidth
            margin="normal"
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleUpdatePrice} color="primary">
            Save
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MetalTable;
