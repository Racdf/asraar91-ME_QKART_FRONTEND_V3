import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { Avatar, Button, Stack, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import React from "react";
import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
import "./Header.css";

const Header = ({ hasHiddenAuthButtons }) => {
  const history = useHistory();
  const username = localStorage.getItem("username");

  const handleLogout = () => {
    localStorage.clear();
    history.push("/login");
  };

  return (
    <Box className="header" display="flex" justifyContent="space-between" alignItems="center">
      <Box className="header-title" onClick={() => history.push("/")}>
        <img src="logo_light.svg" alt="QKart-icon" style={{ cursor: "pointer" }} />
      </Box>

      {hasHiddenAuthButtons ? (
        <Button
          className="explore-button"
          startIcon={<ArrowBackIcon />}
          variant="text"
          onClick={() => history.push("/")}
        >
          Back to explore
        </Button>
      ) : username ? (
        <Stack direction="row" spacing={2} alignItems="center">
          <Avatar src="avatar.png" alt={username} />
          <Typography>{username}</Typography>
          <Button variant="contained" className="button" onClick={handleLogout}>
            Logout
          </Button>
        </Stack>
      ) : (
        <Stack direction="row" spacing={2}>
          <Button onClick={() => history.push("/login")}>Login</Button>
          <Button variant="contained" className="button" onClick={() => history.push("/register")}>
            Register
          </Button>
        </Stack>
      )}
    </Box>
  );
};

export default Header;