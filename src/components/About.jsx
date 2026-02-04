import { Box, Typography, Paper } from "@mui/material";

const About = () => {
  return (
    <Box id="about" sx={{ p: 4, background: "#f8f9ff" }}>
      <Typography variant="h4" fontWeight="bold" mb={3} textAlign="center">
        About Me
      </Typography>

      <Paper
        sx={{
          p: 4,
          maxWidth: "900px",
          mx: "auto",
          borderRadius: 3,
          boxShadow: "0px 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Typography>
          I am a passionate CSE-AIML student aspiring to become a Machine Learning Engineer.
          I enjoy working on AI, data analysis, feature engineering, and building intelligent applications.
        </Typography>

        <Typography mt={3} fontWeight="bold" fontSize="18px">
          🎓 Education:
        </Typography>

        <ul style={{ marginTop: "10px" }}>
          <li>Chandigarh University — CSE AIML (2023–2027)</li>
          <li>KNCS, West Bengal (2021–2023)</li>
          <li>SRKMHS, West Bengal (2016–2021)</li>
        </ul>

        <Typography mt={3} fontWeight="bold" fontSize="18px">
          📞 Contact:
        </Typography>

        <Typography>Email: soumyadipbhowmick3005@gmail.com</Typography>
        <Typography>Phone: +91 7001534743</Typography>
        <Typography>GitHub: github.com/Soumyadip-1</Typography>
      </Paper>
    </Box>
  );
};

export default About;
