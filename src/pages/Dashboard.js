
import API from "../api";
import { useNavigate } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";


import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
} from "@mui/material";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar, Doughnut } from "react-chartjs-2";

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

export default function Dashboard() {
  const [insurances, setInsurances] = useState([]);
  const [search, setSearch] = useState("");

  // ✅ STEP 4 — pagination state
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const navigate = useNavigate();

  // ✅ STEP 5 — fetch with pagination
  const fetchData = useCallback(async () => {
  const res = await API.get(`/insurance?page=${page}&limit=5`);

  setInsurances(res.data.data || []);
  setTotalPages(res.data.totalPages || 1);
  }, [page]);


  useEffect(() => {
  fetchData();
  }, [fetchData]);
 

  // ---------- Stats ----------
  const total = insurances.length;
  const totalValue = insurances.reduce((sum, i) => sum + Number(i.price || 0), 0);

  // ---------- Filter ----------
  const filtered = insurances.filter((i) =>
    i.title.toLowerCase().includes(search.toLowerCase())
  );

  // ---------- Chart Data ----------
  const barData = {
    labels: filtered.map((i) => i.title),
    datasets: [
      {
        label: "Insurance Price",
        data: filtered.map((i) => i.price),
      },
    ],
  };

  const doughnutData = {
    labels: ["Total Policies", "Remaining"],
    datasets: [
      {
        data: [total, Math.max(5 - total, 0)],
      },
    ],
  };

  return (
    <Box p={3}>
      <Typography variant="h4" mb={3}>
        Insurance Dashboard
      </Typography>

      {/* ---------- Stats Cards ---------- */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total Policies</Typography>
              <Typography variant="h4">{total}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Total Value</Typography>
              <Typography variant="h4">₹ {totalValue}</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ---------- Charts ---------- */}
      <Grid container spacing={2} mb={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Price Distribution</Typography>
              <Bar data={barData} />
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6">Policy Overview</Typography>
              <Doughnut data={doughnutData} />
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* ---------- Search + Add ---------- */}
      <Box display="flex" gap={2} mb={2}>
        <TextField
          label="Search by title"
          fullWidth
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button variant="contained" onClick={() => navigate("/add")}>
          + Add
        </Button>
      </Box>

      {/* ---------- Insurance List ---------- */}
      <Grid container spacing={2}>
        {filtered.map((i) => (
          <Grid item xs={12} md={6} key={i._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{i.title}</Typography>
                <Typography color="text.secondary">{i.description}</Typography>
                <Typography mt={1}>₹ {i.price}</Typography>

                <Box mt={2} display="flex" gap={1}>
                  <Button
                    variant="outlined"
                    onClick={() => navigate(`/edit/${i._id}`)}
                  >
                    Edit
                  </Button>

                  <Button
                    color="error"
                    variant="contained"
                    onClick={async () => {
                      await API.delete(`/insurance/${i._id}`);
                      fetchData();
                    }}
                  >
                    Delete
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* ✅ STEP 6 — Pagination UI */}
      <Box mt={4} display="flex" justifyContent="center" gap={2}>
        <Button
          variant="outlined"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </Button>

        <Typography mt={1}>
          Page {page} of {totalPages}
        </Typography>

        <Button
          variant="outlined"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </Button>
      </Box>
    </Box>
  );
}
