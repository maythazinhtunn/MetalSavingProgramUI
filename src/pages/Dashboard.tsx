import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import { Container, Typography, Paper, Box, Button, Skeleton } from "@mui/material";
import axiosInstance from "../api/axiosInstance";
import axios from "axios";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface RawDataPoint {
  Timestamp: string;
  "Bid Open": number;
  "Bid High": number;
  "Bid Low": number;
  "Bid Close": number;
}

interface DataPoint {
  timestamp: string;
  bidOpen: number;
  bidHigh: number;
  bidLow: number;
  bidClose: number;
}

interface RawMetalData {
  daily: RawDataPoint[];
  weekly: RawDataPoint[];
  monthly: RawDataPoint[];
  quarterly: RawDataPoint[];
}

interface MetalData {
  daily: DataPoint[];
  weekly: DataPoint[];
  monthly: DataPoint[];
  quarterly: DataPoint[];
}

interface RawApiResponse {
  gold: RawMetalData;
  silver: RawMetalData;
  platinum: RawMetalData;
  gold_silver_ratio: RawMetalData;
}

interface ApiResponse {
  gold: MetalData;
  silver: MetalData;
  platinum: MetalData;
  gold_silver_ratio: MetalData;
}

function transformDataPoint(raw: RawDataPoint): DataPoint {
  return {
    timestamp: raw.Timestamp,
    bidOpen: raw["Bid Open"],
    bidHigh: raw["Bid High"],
    bidLow: raw["Bid Low"],
    bidClose: raw["Bid Close"]
  };
}

function transformMetalData(raw: RawMetalData): MetalData {
  return {
    daily: raw.daily.map(transformDataPoint),
    weekly: raw.weekly.map(transformDataPoint),
    monthly: raw.monthly.map(transformDataPoint),
    quarterly: raw.quarterly.map(transformDataPoint)
  };
}

function transformApiResponse(raw: RawApiResponse): ApiResponse {
  return {
    gold: transformMetalData(raw.gold),
    silver: transformMetalData(raw.silver),
    platinum: transformMetalData(raw.platinum),
    gold_silver_ratio: transformMetalData(raw.gold_silver_ratio),
  };
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  
  if (isNaN(date.getTime())) {
    return "Invalid Date";
  }
  
  return date.toISOString().split('T')[0];
};

const Dashboard: React.FC = () => {
  const [dataList, setDataList] = useState<ApiResponse>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get<RawApiResponse>(
          "https://gpcintegral.southeastasia.cloudapp.azure.com/livechart/data/archived_data"
        );

        const rawData = response.data;
        const transformedData = transformApiResponse(rawData);

        setDataList(transformedData);

        setLoading(false);

        return transformedData;
      } catch (error) {
        console.error("Failed to fetch metal data:", error);
        return null;
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const [goldChartData, setGoldChartData] = useState<any>(null);
  const [silverChartData, setSilverChartData] = useState<any>(null);
  const [platinumChart, setPlatinumChart] = useState<any>(null);
  const [goldSilverRatioChart, setGoldSilverRatioChart] = useState<any>(null);

  useEffect(() => {
    if (dataList) {
      const data = dataList.gold;

      const labels = data.daily.reverse().map((item) => formatDate(item.timestamp));

      const datasets = [
        {
          type: "Daily Data",
          data: data.daily.reverse(),
          color: "#FF4C4C",
        },
        {
          type: "Weekly Data",
          data: data.weekly.reverse(),
          color: "#FFD700",
        },
        {
          type: "Monthly Data",
          data: data.monthly.reverse(),
          color: "#4CAF50",
        },
        {
          type: "Quarterly Data",
          data: data.quarterly.reverse(),
          color: "#2196F3",
        },
      ].map((group) => ({
        label: `Gold - ${group.type}`,
        data: group.data.map((item) => item.bidClose),
        fill: false,
        borderColor: group.color,
        tension: 0.1,
      }));

      setGoldChartData({
        labels: labels,
        datasets: datasets,
      });
    }
  }, [dataList]);

  useEffect(() => {
    if (dataList) {
      const data = dataList.silver;

      const labels = data.daily.reverse().map((item) => formatDate(item.timestamp));

      const datasets = [
        {
          type: "Daily Data",
          data: data.daily.reverse(),
          color: "#FF4C4C",
        },
        {
          type: "Weekly Data",
          data: data.weekly.reverse(),
          color: "#FFD700",
        },
        {
          type: "Monthly Data",
          data: data.monthly.reverse(),
          color: "#4CAF50",
        },
        {
          type: "Quarterly Data",
          data: data.quarterly.reverse(),
          color: "#2196F3",
        },
      ].map((group) => ({
        label: `Silver - ${group.type}`,
        data: group.data.map((item) => item.bidClose),
        fill: false,
        borderColor: group.color,
        tension: 0.1,
      }));

      setSilverChartData({
        labels: labels,
        datasets: datasets,
      });
    }
  }, [dataList]);

  useEffect(() => {
    if (dataList) {
      const data = dataList.platinum;

      const labels = data.daily.reverse().map((item) => formatDate(item.timestamp));

      const datasets = [
        {
          type: "Daily Data",
          data: data.daily.reverse(),
          color: "#FF4C4C",
        },
        {
          type: "Weekly Data",
          data: data.weekly.reverse(),
          color: "#FFD700",
        },
        {
          type: "Monthly Data",
          data: data.monthly.reverse(),
          color: "#4CAF50",
        },
        {
          type: "Quarterly Data",
          data: data.quarterly.reverse(),
          color: "#2196F3",
        },
      ].map((group) => ({
        label: `Platinum - ${group.type}`,
        data: group.data.map((item) => item.bidClose),
        fill: false,
        borderColor: group.color,
        tension: 0.1,
      }));

      setPlatinumChart({
        labels: labels,
        datasets: datasets,
      });
    }
  }, [dataList]);

  useEffect(() => {
    if (dataList) {
      const data = dataList.gold_silver_ratio;

      const labels = data.daily.reverse().map((item) => formatDate(item.timestamp));

      const datasets = [
        {
          type: "Daily Data",
          data: data.daily.reverse(),
          color: "#FF4C4C",
        },
        {
          type: "Weekly Data",
          data: data.weekly.reverse(),
          color: "#FFD700",
        },
        {
          type: "Monthly Data",
          data: data.monthly.reverse(),
          color: "#4CAF50",
        },
        {
          type: "Quarterly Data",
          data: data.quarterly.reverse(),
          color: "#2196F3",
        },
      ].map((group) => ({
        label: `Gold Silver Ratio - ${group.type}`,
        data: group.data.map((item) => item.bidClose),
        fill: false,
        borderColor: group.color,
        tension: 0.1,
      }));

      setGoldSilverRatioChart({
        labels: labels,
        datasets: datasets,
      });
    }
  }, [dataList]);

  const downloadExcelFile = () => {
    try {
      if (!dataList) {
        console.warn("No data to export.");
        return;
      }

      const data = dataList;
      const rows: any[] = [];

      const processMetal = (metalName: string, timeframes: any) => {
        Object.entries(timeframes).forEach(([timeframe, values]: [string, any]) => {
          // values.forEach((entry: any) => {
          //   rows.push({
          //     Metal: metalName,
          //   });
          // });
        });
      };

      Object.entries(data).forEach(([metal, timeframes]) => {
        processMetal(metal, timeframes);
      });

      const worksheet = XLSX.utils.json_to_sheet(rows);

      // Add title
      XLSX.utils.sheet_add_aoa(worksheet, [["Daily Data - Gold"]], { origin: "A1" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Weekly Data - Gold"]], { origin: "A21" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Monthly Data - Gold"]], { origin: "A41" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Quarterly Data - Gold"]], { origin: "A61" });

      XLSX.utils.sheet_add_aoa(worksheet, [["Daily Data - Silver"]], { origin: "H1" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Weekly Data - Silver"]], { origin: "H21" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Monthly Data - Silver"]], { origin: "H41" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Quarterly Data - Silver"]], { origin: "H61" });

      XLSX.utils.sheet_add_aoa(worksheet, [["Daily Data - Gold Silver Ratio"]], { origin: "O1" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Weekly Data - Gold Silver Ratio"]], { origin: "O21" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Monthly Data - Gold Silver Ratio"]], { origin: "O41" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Quarterly Data - Gold Silver Ratio"]], { origin: "O61" });

      XLSX.utils.sheet_add_aoa(worksheet, [["Daily Data - Platinum"]], { origin: "V1" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Weekly Data - Platinum"]], { origin: "V21" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Monthly Data - Platinum"]], { origin: "V41" });
      XLSX.utils.sheet_add_aoa(worksheet, [["Quarterly Data - Platinum"]], { origin: "V61" });

      // Add column headers (Timestamp, Bid Open, Bid High, Bid Low, Bid Close) from A2 to E2
      const headers = [["Timestamp", "Bid Open", "Bid High", "Bid Low", "Bid Close"]];
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "A2" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "A22" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "A42" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "A62" });

      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "H2" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "H22" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "H42" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "H62" });

      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "O2" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "O22" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "O42" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "O62" });

      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "V2" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "V22" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "V42" });
      XLSX.utils.sheet_add_aoa(worksheet, headers, { origin: "V62" });

      // Apply bold and border to header row
      const range = ["A2", "B2", "C2", "D2", "E2"];
      range.forEach(cell => {
        if (!worksheet[cell]) worksheet[cell] = {};
        worksheet[cell].s = {
          font: { bold: true },
          border: {
            top: { style: "thin", color: { rgb: "000000" } },
            left: { style: "thin", color: { rgb: "000000" } },
            bottom: { style: "thin", color: { rgb: "000000" } },
            right: { style: "thin", color: { rgb: "000000" } },
          },
        };
      });

      // Add gold data rows
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold.daily.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "A3" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold.weekly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "A23" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold.monthly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "A43" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold.quarterly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "A63" }
      );

      // Add silver data rows
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.silver.daily.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "H3" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.silver.weekly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "H23" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.silver.monthly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "H43" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.silver.quarterly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "H63" }
      );

      // Add gold silver ratio data rows
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold_silver_ratio.daily.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "O3" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold_silver_ratio.weekly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "O23" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold_silver_ratio.monthly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "O43" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.gold_silver_ratio.quarterly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "O63" }
      );

      // Add platinum data rows
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.platinum.daily.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "V3" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.platinum.weekly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "V23" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.platinum.monthly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "V43" }
      );
      XLSX.utils.sheet_add_aoa(
        worksheet,
        data.platinum.quarterly.map((row) => [
          row.timestamp,
          row.bidOpen,
          row.bidHigh,
          row.bidLow,
          row.bidClose,
        ]),
        { origin: "V63" }
      );

      // Create and save the workbook
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "Price Data");

      const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
      const fileData = new Blob([excelBuffer], { type: "application/octet-stream" });
      saveAs(fileData, "gold_silver_price_data.xlsx");

    } catch (error) {
      console.error("Failed to download:", error);
    }
  };

  return (
    <Container>
      <Paper sx={{ padding: 3 }}>
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h4" gutterBottom>
            Metal Price Trends
          </Typography>
          <Button
            sx={{
              backgroundColor: "#B8860B",
              color: "white",
            }}
            onClick={() => downloadExcelFile()}
          >Download Excel File</Button>
        </Box>
        {/* Gold Chart */}
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {loading ? (
            <ChartSkeleton />
          ) : (
            goldChartData && (
              <Line
                data={goldChartData}
                options={{
                  responsive: true,
                  plugins: {
                    title: {
                      display: true,
                      text: "Gold Price Trends (Bid Close)",
                    },
                    tooltip: {
                      mode: "index",
                      intersect: false,
                    },
                  },
                  scales: {
                    x: {
                      title: {
                        display: true,
                        text: "Timestamp",
                      },
                      ticks: {
                        maxRotation: 90,
                        minRotation: 90,
                      },
                    },
                    y: {
                      title: {
                        display: true,
                        text: "Bid Close Price",
                      },
                      beginAtZero: false,
                    },
                  },
                }}
              />
            )
          )}
        </Box>

        {/* Silver Chart */}
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {loading ? (
            <ChartSkeleton />
          ) : (
            silverChartData && (
              <Line
                data={silverChartData}
                options={{
                  responsive: true,
                  plugins: {
                    title: {
                      display: true,
                      text: "Silver Price Trends (Bid Close)",
                    },
                    tooltip: {
                      mode: "index",
                      intersect: false,
                    },
                  },
                  scales: {
                    x: {
                      title: {
                        display: true,
                        text: "Timestamp",
                      },
                      ticks: {
                        maxRotation: 90,
                        minRotation: 90,
                      },
                    },
                    y: {
                      title: {
                        display: true,
                        text: "Bid Close Price",
                      },
                      beginAtZero: false,
                    },
                  },
                }}
              />
            )
          )}
        </Box>

        {/* Gold Silver Ratio Chart */}
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {loading ? (
            <ChartSkeleton />
          ) : (
            goldSilverRatioChart && (
              <Line
                data={goldSilverRatioChart}
                options={{
                  responsive: true,
                  plugins: {
                    title: {
                      display: true,
                      text: "Gold Silver Ratio Trends (Bid Close)",
                    },
                    tooltip: {
                      mode: "index",
                      intersect: false,
                    },
                  },
                  scales: {
                    x: {
                      title: {
                        display: true,
                        text: "Timestamp",
                      },
                      ticks: {
                        maxRotation: 90,
                        minRotation: 90,
                      },
                    },
                    y: {
                      title: {
                        display: true,
                        text: "Bid Close Price",
                      },
                      beginAtZero: false,
                    },
                  },
                }}
              />
            )
          )}
        </Box>

        {/* Gold Chart */}
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {loading ? (
            <ChartSkeleton />
          ) : (
            platinumChart && (
              <Line
                data={platinumChart}
                options={{
                  responsive: true,
                  plugins: {
                    title: {
                      display: true,
                      text: "Platinum Price Trends (Bid Close)",
                    },
                    tooltip: {
                      mode: "index",
                      intersect: false,
                    },
                  },
                  scales: {
                    x: {
                      title: {
                        display: true,
                        text: "Timestamp",
                      },
                      ticks: {
                        maxRotation: 90,
                        minRotation: 90,
                      },
                    },
                    y: {
                      title: {
                        display: true,
                        text: "Bid Close Price",
                      },
                      beginAtZero: false,
                    },
                  },
                }}
              />
            )
          )}
        </Box>
      </Paper>
    </Container >
  );
};

const ChartSkeleton = () => (
  <Paper
    elevation={2}
    sx={{
      height: 400,
      padding: 3,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 2,
    }}
  >
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 600 300"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="shimmer" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#eeeeee" />
          <stop offset="50%" stopColor="#dddddd" />
          <stop offset="100%" stopColor="#eeeeee" />
        </linearGradient>
      </defs>
      <path
        d="M 0 200 Q 100 150 200 180 T 400 120 T 600 170"
        stroke="url(#shimmer)"
        strokeWidth="3"
        fill="none"
      >
        <animate
          attributeName="stroke-dashoffset"
          from="1000"
          to="0"
          dur="1.5s"
          repeatCount="indefinite"
        />
      </path>
    </svg>
  </Paper>
);

export default Dashboard;
