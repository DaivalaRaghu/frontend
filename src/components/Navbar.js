import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Insurance App
        </Typography>

        <Button color="inherit" onClick={() => navigate("/dashboard")}>
          Dashboard
        </Button>

        <Button color="inherit" onClick={() => navigate("/admin")}>
          Admin
        </Button>

        <Button color="inherit" onClick={() => navigate("/reports")}>
          Reports
        </Button>

        <Button color="error" variant="contained" onClick={logout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
