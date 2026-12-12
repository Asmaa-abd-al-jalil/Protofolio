import { Card, CardContent, Typography, Box, Chip, useTheme } from '@mui/material';

export default function ProjectCard({ title, description, tags }) {
  const theme = useTheme();

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 4,
        border: `1px solid ${theme.palette.divider}`,
        boxShadow: '0px 4px 12px rgba(0,0,0,0.05)',
        transition: 'all 0.3s ease',
        '&:hover': {
          boxShadow: '0px 8px 24px rgba(0,0,0,0.12)',
          borderColor: theme.palette.primary.main,
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography variant="h5" fontWeight={800} gutterBottom sx={{ color: theme.palette.text.primary }}>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3, lineHeight: 1.7 }}>
          {description}
        </Typography>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          {tags.map((tag) => (
            <Chip
              key={tag}
              label={tag}
              size="small"
              sx={{
                bgcolor: theme.palette.primary.main + '15',
                color: theme.palette.primary.main,
                fontWeight: 600,
                borderRadius: '8px',
                border: 'none',
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}