import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

const Navbar = () => {
  return (
    <AppBar
      position="sticky"
      elevation={2}
      sx={{
        background: "#3f51b5",
        py: 1,
      }}
    >
      <Toolbar sx={{ maxWidth: "1200px", width: "100%", mx: "auto" }}>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
          Soumyadip Bhowmick
        </Typography>

        <Box>
          <Button color="inherit" href="#about" sx={{ mx: 1 }}>About</Button>
          <Button color="inherit" href="#skills" sx={{ mx: 1 }}>Skills</Button>
          <Button color="inherit" href="#projects" sx={{ mx: 1 }}>Projects</Button>
          <Button color="inherit" href="#contact" sx={{ mx: 1 }}>Contact</Button>

        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
