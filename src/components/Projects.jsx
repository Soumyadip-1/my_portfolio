import { Box, Typography, Card, CardContent, Button, Stack } from "@mui/material";
import GitHubIcon from "@mui/icons-material/GitHub";
import { useEffect, useState } from "react";

const Projects = () => {
  const [dateTime, setDateTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setDateTime(new Date().toLocaleString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const ProjectCard = ({ title, desc, link }) => (
    <Card
      sx={{
        mb: 3,
        borderRadius: 4,
        boxShadow: "0px 8px 25px rgba(0,0,0,0.1)",
        transition: "0.3s",
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: "0px 12px 35px rgba(0,0,0,0.18)"
        }
      }}
    >
      <CardContent>
        <Typography variant="h5" fontWeight="bold" mb={1}>
          {title}
        </Typography>

        <Typography color="gray" mb={2}>
          {desc}
        </Typography>

        <Typography fontSize="14px" color="green" mb={2}>
          📅 Last Updated: {dateTime}
        </Typography>

        <Button
          variant="contained"
          startIcon={<GitHubIcon />}
          href={link}
          target="_blank"
          sx={{
            background: "#24292e",
            "&:hover": { background: "#000" }
          }}
        >
          GitHub Repository
        </Button>
      </CardContent>
    </Card>
  );

  return (
    <Box id="projects" sx={{ p: 4 }}>
      <Typography variant="h4" fontWeight="bold" textAlign="center" mb={4}>
        Projects
      </Typography>

      <Stack maxWidth="900px" mx="auto">
        <ProjectCard
          title="Contact Book"
          desc="Console app using file handling, CRUD operations & persistent storage."
          link="https://github.com/Soumyadip-1"
        />

        <ProjectCard
          title="Quiz Application"
          desc="A modern quiz app with MCQs, scoring & responsive UI."
          link="https://github.com/Soumyadip-1"
        />
      </Stack>
    </Box>
  );
};

export default Projects;
