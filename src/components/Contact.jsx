import { Box, Typography, TextField, Button, Paper, Stack } from "@mui/material";

const Contact = () => {
  return (
    <Box id="contact" sx={{ p: 4, background: "#eef0ff" }}>
      <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
        Contact Me
      </Typography>

      <Paper
        sx={{
          p: 4,
          maxWidth: "800px",
          mx: "auto",
          borderRadius: 4,
          boxShadow: "0px 10px 40px rgba(0,0,0,0.1)"
        }}
      >
        <Typography mb={3} textAlign="center" color="gray">
          Let's connect! Feel free to reach out for collaborations, projects, or opportunities.
        </Typography>

        <Stack spacing={2}>
          <TextField fullWidth label="Your Name" />
          <TextField fullWidth label="Your Email" />
          <TextField fullWidth label="Message" multiline rows={4} />

          <Button
            variant="contained"
            size="large"
            sx={{
              background: "#3f51b5",
              py: 1.4,
              borderRadius: 3,
              fontWeight: "bold",
              "&:hover": { background: "#2c3ba0" }
            }}
          >
            Send Message
          </Button>
        </Stack>
      </Paper>
    </Box>
  );
};

export default Contact;
