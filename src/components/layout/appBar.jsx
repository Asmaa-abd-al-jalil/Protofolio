import * as React from "react";
import { AppBar, Box, CssBaseline, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemText, Toolbar, Typography, Button, useTheme } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import Brightness4Icon from "@mui/icons-material/Brightness4";
import Brightness7Icon from "@mui/icons-material/Brightness7";
import PublicIcon from "@mui/icons-material/Public";
import CallIcon from '@mui/icons-material/Call';
import BusinessCenterIcon from '@mui/icons-material/BusinessCenter';
import PlaylistAddIcon from '@mui/icons-material/PlaylistAdd';

const drawerWidth = 240;
const navItems = ["Public", "Skills", "Projects", "Connect"];

export default function DrawerAppBar(props) {
  const { toggleMode, mode } = props;
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const theme = useTheme();
  const location = useLocation();

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  const iconsMap = {
    Public: <PublicIcon fontSize="small" />,
    Skills: <PlaylistAddIcon fontSize="small" />,
    Projects: <BusinessCenterIcon fontSize="small" />,
    Connect: <CallIcon fontSize="small" />,
  };

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: "center", bgcolor: "background.default", height: "100%" }}>
      <IconButton onClick={toggleMode} sx={{ my: 2 }}>
        {mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}
      </IconButton>
      <Divider />
      <List>
        {navItems.map((item) => {
          const href = `/${item.toLowerCase()}`;
          return (
            <ListItem key={item} disablePadding>
              <ListItemButton component={Link} to={href}>
                <ListItemText primary={item} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" elevation={0} sx={{ bgcolor: "background.default", backgroundImage: "none" }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <IconButton edge="start" onClick={handleDrawerToggle} sx={{ mr: 1, display: { sm: "none" } }}><MenuIcon /></IconButton>
            <Typography variant="h6" sx={{ fontWeight: 800, color: "primary.main" }}>Portfolio</Typography>
          </Box>
          <Box sx={{ display: { xs: "none", sm: "flex" }, gap: 2 }}>
            {navItems.map((item) => (
              <Button component={Link} to={`/${item.toLowerCase()}`} key={item} sx={{ color: "text.primary" }}>
                {item}
              </Button>
            ))}
          </Box>
          <IconButton onClick={toggleMode}>{mode === "light" ? <Brightness4Icon /> : <Brightness7Icon />}</IconButton>
        </Toolbar>
      </AppBar>
      <Drawer variant="temporary" open={mobileOpen} onClose={handleDrawerToggle} sx={{ "& .MuiDrawer-paper": { width: drawerWidth } }}>
        {drawer}
      </Drawer>
      <Box component="main" sx={{ p: 3, flexGrow: 1 }} />
    </Box>
  );
}