import { Box, Typography, Button, Avatar, Container, Stack } from "@mui/material";

const Hero = () => {
  return (
    <Box
      sx={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #eef2ff, #ffffff)",
        px: 2,
        py: 6
      }}
    >
      <Container maxWidth="md">

        {/* Profile Image */}
        <Avatar
          src="/src/img/img1.jpeg"
          alt="Profile Photo"
          sx={{
            width: 170,
            height: 170,
            mx: "auto",
            mb: 3,
            boxShadow: "0px 8px 35px rgba(0,0,0,0.2)",
            border: "4px solid white",
            borderRadius: "50%"
          }}
        />

        {/* Name */}
        <Typography variant="h3" fontWeight="800" textAlign="center">
          Soumyadip <span style={{ color: "#3f51b5" }}>Bhowmick</span>
        </Typography>

        {/* Subtitle */}
        <Typography
          variant="h6"
          mt={1}
          textAlign="center"
          color="gray"
          fontWeight="500"
        >
          CSE – AIML Student · Machine Learning Enthusiast
        </Typography>

        {/* Description */}
        <Typography
          variant="body1"
          mt={3}
          color="#555"
          maxWidth="680px"
          mx="auto"
          textAlign="center"
        >
          Passionate about Machine Learning, Artificial Intelligence, Data Science, and
          building practical, real-world intelligent applications through programming
          and problem solving.
        </Typography>

        {/* Buttons */}
        <Stack direction="row" justifyContent="center" spacing={2} mt={4}>
          <Button
            variant="contained"
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              background: "#3f51b5",
              fontWeight: "bold",
              "&:hover": { background: "#2c3ba0" }
            }}
            href="/Soumyadip_Resume.pdf"
            download
          >
            Download Resume
          </Button>

          <Button
            variant="outlined"
            size="large"
            sx={{
              px: 4,
              py: 1.5,
              borderRadius: 3,
              borderWidth: "2px",
              fontWeight: "bold"
            }}
            href="#contact"
          >
            Contact Me
          </Button>
        </Stack>

      </Container>
    </Box>
  );
};

export default Hero;
