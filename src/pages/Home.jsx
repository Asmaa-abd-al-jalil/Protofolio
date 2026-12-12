import { Container, Typography, Grid, Box } from '@mui/material';
import ProjectCard from '../../components/ProjectCard';

export default function Home() {
  return (
    <Container maxWidth="lg" sx={{ mt: 8 }}>
      <Box sx={{ textAlign: 'center', mb: 8 }}>
        <Typography variant="h3" gutterBottom>Asmaa Abd Al-Jalil</Typography>
        <Typography variant="h5" color="text.secondary">
          Backend Software Engineer | Laravel & Odoo Specialist
        </Typography>
      </Box>

      <Typography variant="h4" sx={{ mb: 4 }}>Featured Projects</Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <ProjectCard 
            title="Smart Hospital ERP" 
            description="نظام متكامل لإدارة المستشفيات باستخدام Odoo 19، يركز على أتمتة تدفقات العمل الطبية."
            tags={['Odoo', 'Python', 'XML', 'ACL']}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <ProjectCard 
            title="School Management System" 
            description="نظام متعدد المستأجرين (Multi-tenant) لإدارة المدارس مع هيكلية Modular Monolith."
            tags={['Laravel', 'MySQL', 'Architecture']}
          />
        </Grid>
      </Grid>
    </Container>
  );
}