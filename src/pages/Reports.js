import { useEffect, useState } from "react";
import { Container, Typography } from "@mui/material";
import { Bar } from "react-chartjs-2";
import API from "../api";


/* ✅ IMPORTANT — register chart.js components */
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function Reports() {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/insurance").then((res) => setData(res.data));
  }, []);

  const chartData = {
    labels: data.map((i) => i.title),
    datasets: [
      {
        label: "Insurance Price",
        data: data.map((i) => i.price),
        backgroundColor: "rgba(25,118,210,0.7)",
      },
    ],
  };

  return (
    <>
      
      <Container sx={{ mt: 4 }}>
        <Typography variant="h5" gutterBottom>
          Reports & Analytics
        </Typography>

        <Bar data={chartData} />
      </Container>
    </>
  );
}
