import { useState } from "react";
import { Container, TextField, Button, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import API from "../api";

export default function AddInsurance() {
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
  });

  const navigate = useNavigate();

  // ✅ single submit function with validation
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Title is required");
      return;
    }

    if (!form.price || Number(form.price) < 0) {
      alert("Valid positive price required");
      return;
    }

    try {
      await API.post("/insurance", form);
      navigate("/dashboard");
    } catch (err) {
      alert("Error adding insurance");
    }
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h5" mb={2}>
        Add Insurance
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          fullWidth
          label="Title"
          margin="normal"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <TextField
          fullWidth
          label="Description"
          margin="normal"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <TextField
          fullWidth
          label="Price"
          type="number"
          margin="normal"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
        />

        <Button type="submit" variant="contained" sx={{ mt: 2 }}>
          Save
        </Button>
      </form>
    </Container>
  );
}
