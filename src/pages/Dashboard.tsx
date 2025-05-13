import React, { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import { Container, Typography, Paper, Box } from "@mui/material";

// Register chart.js components
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

interface DataPoint {
  timestamp: string;
  BidOpen: number;
  BidHigh: number;
  BidLow: number;
  BidClose: number;
}

interface DataSet {
  type: string;
  metal: string;
  data: DataPoint[];
}

const Dashboard: React.FC = () => {
  const [goldChartData, setGoldChartData] = useState<any>(null);

  const goldData: DataSet[] = [
    {
      type: "Daily Data",
      metal: "Gold",
      data: [
        {
          "timestamp": "2025-05-02 00:00:00",
          "BidOpen": 3238.48,
          "BidHigh": 3244.21,
          "BidLow": 3227.36,
          "BidClose": 3231.07
        },
        {
          "timestamp": "2025-05-01 00:00:00",
          "BidOpen": 3271.23,
          "BidHigh": 3276.22,
          "BidLow": 3201.8,
          "BidClose": 3237.23
        },
        {
          "timestamp": "2025-04-30 00:00:00",
          "BidOpen": 3316.11,
          "BidHigh": 3327.89,
          "BidLow": 3267.1,
          "BidClose": 3272.76
        },
        {
          "timestamp": "2025-04-29 00:00:00",
          "BidOpen": 3336.56,
          "BidHigh": 3339.92,
          "BidLow": 3299.64,
          "BidClose": 3316.88
        },
        {
          "timestamp": "2025-04-28 00:00:00",
          "BidOpen": 3303.09,
          "BidHigh": 3352.87,
          "BidLow": 3267.88,
          "BidClose": 3337.36
        },
        {
          "timestamp": "2025-04-27 00:00:00",
          "BidOpen": 3323.34,
          "BidHigh": 3336.29,
          "BidLow": 3298.58,
          "BidClose": 3302.64
        },
        {
          "timestamp": "2025-04-25 00:00:00",
          "BidOpen": 3348.28,
          "BidHigh": 3362.94,
          "BidLow": 3264.99,
          "BidClose": 3318.43
        },
        {
          "timestamp": "2025-04-24 00:00:00",
          "BidOpen": 3315.61,
          "BidHigh": 3370.9,
          "BidLow": 3306.72,
          "BidClose": 3348.87
        },
        {
          "timestamp": "2025-04-23 00:00:00",
          "BidOpen": 3336.97,
          "BidHigh": 3386.55,
          "BidLow": 3260,
          "BidClose": 3316.31
        },
        {
          "timestamp": "2025-04-22 00:00:00",
          "BidOpen": 3433.58,
          "BidHigh": 3499.9,
          "BidLow": 3311.73,
          "BidClose": 3336.78
        },
        {
          "timestamp": "2025-04-21 00:00:00",
          "BidOpen": 3348.35,
          "BidHigh": 3444.34,
          "BidLow": 3347.73,
          "BidClose": 3434.23
        },
        {
          "timestamp": "2025-04-20 00:00:00",
          "BidOpen": 3334.11,
          "BidHigh": 3352.52,
          "BidLow": 3330.75,
          "BidClose": 3348.14
        },
        {
          "timestamp": "2025-04-17 00:00:00",
          "BidOpen": 3350.11,
          "BidHigh": 3356.2,
          "BidLow": 3283.88,
          "BidClose": 3326.07
        },
        {
          "timestamp": "2025-04-16 00:00:00",
          "BidOpen": 3253.96,
          "BidHigh": 3357.7,
          "BidLow": 3253.15,
          "BidClose": 3350.03
        },
        {
          "timestamp": "2025-04-15 00:00:00",
          "BidOpen": 3211.48,
          "BidHigh": 3251.64,
          "BidLow": 3209.86,
          "BidClose": 3251.62
        }
      ],
    },
    {
      type: "Weekly Data",
      metal: "Gold",
      data: [
        {
          "timestamp": "2025-05-02 00:00:00",
          "BidOpen": 3323.34,
          "BidHigh": 3352.87,
          "BidLow": 3201.8,
          "BidClose": 3231.07
        },
        {
          "timestamp": "2025-04-25 00:00:00",
          "BidOpen": 3334.11,
          "BidHigh": 3499.9,
          "BidLow": 3260,
          "BidClose": 3318.43
        },
        {
          "timestamp": "2025-04-18 00:00:00",
          "BidOpen": 3227.86,
          "BidHigh": 3357.7,
          "BidLow": 3193.49,
          "BidClose": 3326.07
        },
        {
          "timestamp": "2025-04-11 00:00:00",
          "BidOpen": 3007.23,
          "BidHigh": 3245.41,
          "BidLow": 2956.35,
          "BidClose": 3236.97
        },
        {
          "timestamp": "2025-04-04 00:00:00",
          "BidOpen": 3090.63,
          "BidHigh": 3167.59,
          "BidLow": 3015.87,
          "BidClose": 3036.92
        },
        {
          "timestamp": "2025-03-28 00:00:00",
          "BidOpen": 3020.14,
          "BidHigh": 3086.81,
          "BidLow": 3002.45,
          "BidClose": 3084.37
        },
        {
          "timestamp": "2025-03-21 00:00:00",
          "BidOpen": 2984.11,
          "BidHigh": 3056.06,
          "BidLow": 2982.2,
          "BidClose": 3022.91
        },
        {
          "timestamp": "2025-03-14 00:00:00",
          "BidOpen": 2910.82,
          "BidHigh": 3004.81,
          "BidLow": 2880.06,
          "BidClose": 2988.09
        },
        {
          "timestamp": "2025-03-07 00:00:00",
          "BidOpen": 2854.12,
          "BidHigh": 2930.3,
          "BidLow": 2853.96,
          "BidClose": 2912.2
        },
        {
          "timestamp": "2025-02-28 00:00:00",
          "BidOpen": 2934.67,
          "BidHigh": 2956.19,
          "BidLow": 2832.67,
          "BidClose": 2858.98
        },
        {
          "timestamp": "2025-02-21 00:00:00",
          "BidOpen": 2880.85,
          "BidHigh": 2954.89,
          "BidLow": 2878.71,
          "BidClose": 2935.57
        },
        {
          "timestamp": "2025-02-14 00:00:00",
          "BidOpen": 2856.91,
          "BidHigh": 2942.78,
          "BidLow": 2853.03,
          "BidClose": 2882.78
        },
        {
          "timestamp": "2025-02-07 00:00:00",
          "BidOpen": 2800.21,
          "BidHigh": 2886.75,
          "BidLow": 2772.02,
          "BidClose": 2861.14
        },
        {
          "timestamp": "2025-01-31 00:00:00",
          "BidOpen": 2766.34,
          "BidHigh": 2817.11,
          "BidLow": 2730.42,
          "BidClose": 2800.09
        },
        {
          "timestamp": "2025-01-24 00:00:00",
          "BidOpen": 2697.32,
          "BidHigh": 2785.92,
          "BidLow": 2689.27,
          "BidClose": 2771.5
        }
      ],
    },
  ];

  const [silverChartData, setSilverChartData] = useState<any>(null);

  const silverData: DataSet[] = [
    {
      type: "Daily Data",
      metal: "Silver",
      data: [
        {
          "timestamp": "2025-05-02 00:00:00",
          "BidOpen": 32.437,
          "BidHigh": 32.519,
          "BidLow": 32.409,
          "BidClose": 32.458
        },
        {
          "timestamp": "2025-05-01 00:00:00",
          "BidOpen": 32.595,
          "BidHigh": 32.668,
          "BidLow": 31.666,
          "BidClose": 32.434
        },
        {
          "timestamp": "2025-04-30 00:00:00",
          "BidOpen": 32.918,
          "BidHigh": 33.108,
          "BidLow": 32.179,
          "BidClose": 32.615
        },
        {
          "timestamp": "2025-04-29 00:00:00",
          "BidOpen": 33.099,
          "BidHigh": 33.529,
          "BidLow": 32.796,
          "BidClose": 32.926
        },
        {
          "timestamp": "2025-04-28 00:00:00",
          "BidOpen": 32.899,
          "BidHigh": 33.19,
          "BidLow": 32.649,
          "BidClose": 33.111
        },
        {
          "timestamp": "2025-04-27 00:00:00",
          "BidOpen": 33.067,
          "BidHigh": 33.136,
          "BidLow": 32.886,
          "BidClose": 32.893
        },
        {
          "timestamp": "2025-04-25 00:00:00",
          "BidOpen": 33.603,
          "BidHigh": 33.668,
          "BidLow": 32.771,
          "BidClose": 33.079
        },
        {
          "timestamp": "2025-04-24 00:00:00",
          "BidOpen": 33.604,
          "BidHigh": 33.686,
          "BidLow": 33.165,
          "BidClose": 33.607
        },
        {
          "timestamp": "2025-04-23 00:00:00",
          "BidOpen": 32.525,
          "BidHigh": 33.67,
          "BidLow": 32.501,
          "BidClose": 33.619
        },
        {
          "timestamp": "2025-04-22 00:00:00",
          "BidOpen": 32.725,
          "BidHigh": 33.141,
          "BidLow": 32.087,
          "BidClose": 32.492
        },
        {
          "timestamp": "2025-04-21 00:00:00",
          "BidOpen": 32.55,
          "BidHigh": 33.05,
          "BidLow": 32.48,
          "BidClose": 32.721
        },
        {
          "timestamp": "2025-04-20 00:00:00",
          "BidOpen": 32.455,
          "BidHigh": 32.564,
          "BidLow": 32.452,
          "BidClose": 32.559
        },
        {
          "timestamp": "2025-04-17 00:00:00",
          "BidOpen": 32.807,
          "BidHigh": 32.929,
          "BidLow": 32.077,
          "BidClose": 32.52
        },
        {
          "timestamp": "2025-04-16 00:00:00",
          "BidOpen": 32.392,
          "BidHigh": 33.112,
          "BidLow": 32.274,
          "BidClose": 32.819
        },
        {
          "timestamp": "2025-04-15 00:00:00",
          "BidOpen": 32.276,
          "BidHigh": 32.41,
          "BidLow": 32.087,
          "BidClose": 32.39
        }
      ]      
    },
    {
      type: "Weekly Data",
      metal: "Sliver",
      data: [
        {
          "timestamp": "2025-05-02 00:00:00",
          "BidOpen": 33.067,
          "BidHigh": 33.529,
          "BidLow": 31.666,
          "BidClose": 32.458
        },
        {
          "timestamp": "2025-04-25 00:00:00",
          "BidOpen": 32.455,
          "BidHigh": 33.686,
          "BidLow": 32.087,
          "BidClose": 33.079
        },
        {
          "timestamp": "2025-04-18 00:00:00",
          "BidOpen": 32.336,
          "BidHigh": 33.112,
          "BidLow": 31.73,
          "BidClose": 32.52
        },
        {
          "timestamp": "2025-04-11 00:00:00",
          "BidOpen": 28.835,
          "BidHigh": 32.287,
          "BidLow": 28.293,
          "BidClose": 32.272
        },
        {
          "timestamp": "2025-04-04 00:00:00",
          "BidOpen": 34.131,
          "BidHigh": 34.47,
          "BidLow": 29.18,
          "BidClose": 29.551
        },
        {
          "timestamp": "2025-03-28 00:00:00",
          "BidOpen": 32.921,
          "BidHigh": 34.575,
          "BidLow": 32.889,
          "BidClose": 34.108
        },
        {
          "timestamp": "2025-03-21 00:00:00",
          "BidOpen": 33.83,
          "BidHigh": 34.227,
          "BidLow": 32.659,
          "BidClose": 33
        },
        {
          "timestamp": "2025-03-14 00:00:00",
          "BidOpen": 32.498,
          "BidHigh": 34.082,
          "BidLow": 31.802,
          "BidClose": 33.753
        },
        {
          "timestamp": "2025-03-07 00:00:00",
          "BidOpen": 31.026,
          "BidHigh": 32.7595,
          "BidLow": 31.026,
          "BidClose": 32.525
        },
        {
          "timestamp": "2025-02-28 00:00:00",
          "BidOpen": 32.444,
          "BidHigh": 32.752,
          "BidLow": 30.811,
          "BidClose": 31.159
        },
        {
          "timestamp": "2025-02-21 00:00:00",
          "BidOpen": 32.147,
          "BidHigh": 33.201,
          "BidLow": 31.907,
          "BidClose": 32.469
        },
        {
          "timestamp": "2025-02-14 00:00:00",
          "BidOpen": 31.678,
          "BidHigh": 33.394,
          "BidLow": 31.245,
          "BidClose": 32.14
        },
        {
          "timestamp": "2025-02-07 00:00:00",
          "BidOpen": 31.408,
          "BidHigh": 32.639,
          "BidLow": 30.678,
          "BidClose": 31.796
        },
        {
          "timestamp": "2025-01-31 00:00:00",
          "BidOpen": 30.466,
          "BidHigh": 31.722,
          "BidLow": 29.691,
          "BidClose": 31.308
        },
        {
          "timestamp": "2025-01-24 00:00:00",
          "BidOpen": 30.293,
          "BidHigh": 31.017,
          "BidLow": 29.99,
          "BidClose": 30.612
        }
      ]      
    }
  ];

  useEffect(() => {
    const labels = goldData[0].data.map((item) => item.timestamp);
    const datasets = goldData.map((dataset) => ({
      label: `${dataset.metal} - ${dataset.type}`,
      data: dataset.data.map((item) => item.BidClose),
      fill: false,
      borderColor: "#B8860B",
      tension: 0.1,
    }));

    setGoldChartData({
      labels: labels,
      datasets: datasets,
    });
  }, []);

  useEffect(() => {
    const labels = silverData[0].data.map((item) => item.timestamp);
    const datasets = silverData.map((dataset) => ({
      label: `${dataset.metal} - ${dataset.type}`,
      data: dataset.data.map((item) => item.BidClose),
      fill: false,
      borderColor: "#C0C0C0",
      tension: 0.1,
    }));

    setSilverChartData({
      labels: labels,
      datasets: datasets,
    });
  }, []);

  return (
    <Container>
      <Paper sx={{ padding: 3 }}>
        <Typography variant="h4" gutterBottom>
          Metal Price Trends
        </Typography>
        {/* Gold Chart */}
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {goldChartData && (
            <Line
              data={goldChartData}
              options={{
                responsive: true,
                plugins: {
                  title: {
                    display: true,
                    text: "Metal Price Trends (Bid Close)",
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
          )}
        </Box>

        {/* Silver Chart */}
        <Box sx={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
          {silverChartData && (
            <Line
              data={silverChartData}
              options={{
                responsive: true,
                plugins: {
                  title: {
                    display: true,
                    text: "Metal Price Trends (Bid Close)",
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
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default Dashboard;
