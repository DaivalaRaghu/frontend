import { useState } from "react";
import { TextField, Button, Paper, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await API.post("/auth/login", form);

      // save token
      localStorage.setItem("token", res.data.token);

      // go to dashboard
      navigate("/dashboard");
    } catch (err) {
      alert("Invalid login");
      console.log(err);
    }
  };

  return (
    <Box
      sx={{
        height: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f5f5f5",
      }}
    >
      <Paper sx={{ p: 4, width: 350 }}>
        <Typography variant="h5" align="center" gutterBottom>
          Insurance Login
        </Typography>

        {/* IMPORTANT: form onSubmit */}
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
          />

          {/* IMPORTANT: type="submit" */}
          <Button fullWidth variant="contained" sx={{ mt: 2 }} type="submit">
            Login
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
