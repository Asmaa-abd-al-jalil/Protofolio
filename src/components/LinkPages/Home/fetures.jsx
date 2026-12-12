import React from "react";
import { Box, Grid, Typography, IconButton, Chip, Stack } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { Link } from "react-router-dom";
import { projectsData } from "../../projectsData";
import GitHubIcon from "@mui/icons-material/GitHub";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const ProjectCard = ({ project }) => {
  const theme = useTheme();

  return (
    <Box
      sx={{
        p: 3,
        height: "100%",
        border: `1px solid ${theme.palette.divider}`,
        borderRadius: 4,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        "&:hover": {
          borderColor: theme.palette.primary.main,
          bgcolor: theme.palette.mode === 'light' ? '#fcfcfc' : '#1a1a1a',
          transform: "translateY(-8px)",
        },
      }}
    >
      <Box>
        <Typography variant="h5" fontWeight={800} sx={{ mb: 2 }}>
          {project.title}
        </Typography>
        
        {/* إضافة التقنيات المستخدمة */}
        <Stack direction="row" spacing={1} sx={{ mb: 2, flexWrap: 'wrap', gap: 1 }}>
          {project.techStack && project.techStack.map((tech) => (
            <Chip 
              key={tech} 
              label={tech} 
              size="small" 
              sx={{ 
                bgcolor: theme.palette.primary.main + '15', // شفافية
                color: theme.palette.primary.main,
                fontWeight: 600,
                borderRadius: '8px'
              }} 
            />
          ))}
        </Stack>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
          {project.description}
        </Typography>
      </Box>

      <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mt: 2 }}>
        <Typography 
          component={Link} 
          to={`/projects/${project.id}`} 
          sx={{ display: 'flex', alignItems: 'center', fontWeight: 600, color: 'primary.main', textDecoration: 'none' }}
        >
          View Details <ArrowOutwardIcon sx={{ ml: 1, fontSize: 16 }} />
        </Typography>

        <IconButton component="a" href={project.github} target="_blank" sx={{ color: 'text.secondary' }}>
          <GitHubIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default function CardPage() {
  return (
    <Box sx={{ py: 10, px: { xs: 2, md: 8 } }}>
      <Typography variant="h3" fontWeight={900} sx={{ mb: 8, textAlign: 'center' }}>
        Selected Projects
      </Typography>
      <Grid container spacing={4}>
        {projectsData.map((project) => (
          <Grid item key={project.id} xs={12} sm={6} md={4}>
            <ProjectCard project={project} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}