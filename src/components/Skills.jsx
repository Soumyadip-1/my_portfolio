import { Box, Typography, Chip, Stack, Paper } from "@mui/material";

const Skills = () => {
  return (
    <Box id="skills" sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" mb={3} textAlign="center">
        Skills
      </Typography>

      <Paper
        sx={{
          p: 3,
          mx: "auto",
          maxWidth: "900px",
          borderRadius: 3,
          boxShadow: "0px 5px 20px rgba(0,0,0,0.08)",
        }}
      >
        <Typography fontWeight="bold" mb={1}>
          Frontend:
        </Typography>
        <Stack direction="row" gap={1} flexWrap="wrap" mb={2}>
          <Chip label="React.js" color="primary" />
          <Chip label="Next.js" color="primary" />
        </Stack>

        <Typography fontWeight="bold" mb={1}>
          Programming:
        </Typography>
        <Stack direction="row" gap={1} flexWrap="wrap" mb={2}>
          <Chip label="C" />
          <Chip label="C++" />
          <Chip label="Python" />
          <Chip label="Java" />
          <Chip label="SQL" />
          <Chip label="HTML" />
        </Stack>

        <Typography fontWeight="bold" mb={1}>
          Database & Tools:
        </Typography>
        <Stack direction="row" gap={1} flexWrap="wrap">
          <Chip label="MongoDB" color="success" />
        </Stack>
      </Paper>
    </Box>
  );
};

export default Skills;
