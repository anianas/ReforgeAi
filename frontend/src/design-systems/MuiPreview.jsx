import React from 'react';
import {
  ThemeProvider, createTheme, Box, AppBar, Toolbar, List, ListItemButton,
  ListItemText, Typography, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Button, Avatar, Grid,
} from '@mui/material';

const theme = createTheme({
  palette: { primary: { main: '#1565C0' }, mode: 'light' },
  typography: { fontSize: 12 },
  shape: { borderRadius: 6 },
});

const NAV_ITEMS = ['Overview', 'Contacts', 'Pipeline', 'Reports', 'Settings'];

const TABLE_DATA = [
  { name: 'Acme Corp', status: 'Active', value: '$124K', owner: 'J. Davis' },
  { name: 'Globex Inc', status: 'Lead', value: '$89K', owner: 'S. Mills' },
  { name: 'Initech', status: 'Closed', value: '$210K', owner: 'B. Scott' },
  { name: 'Umbrella Ltd', status: 'Active', value: '$54K', owner: 'A. Kim' },
];

const statusColor = (s) => ({ Active: 'success', Lead: 'primary', Closed: 'default' }[s] || 'default');

const MuiPreview = () => (
  <ThemeProvider theme={theme}>
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'background.default' }}>
      <AppBar position="static" elevation={1} sx={{ height: 48 }}>
        <Toolbar variant="dense" sx={{ minHeight: 48 }}>
          <Box sx={{ width: 20, height: 20, bgcolor: 'rgba(255,255,255,0.9)', borderRadius: 1, mr: 1 }} />
          <Typography variant="subtitle2" sx={{ flexGrow: 1, fontSize: 13, fontWeight: 700 }}>
            DesignForge CRM
          </Typography>
          <Button color="inherit" size="small" variant="outlined" sx={{ mr: 1, fontSize: 11, py: 0.2, textTransform: 'none' }}>
            + New Deal
          </Button>
          <Avatar sx={{ width: 26, height: 26, bgcolor: 'primary.dark', fontSize: 10 }}>JD</Avatar>
        </Toolbar>
      </AppBar>

      <Box sx={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* Sidebar */}
        <Box sx={{ width: 148, flexShrink: 0, bgcolor: 'grey.50', borderRight: '1px solid', borderColor: 'divider', overflow: 'auto' }}>
          <List dense disablePadding>
            {NAV_ITEMS.map((item, i) => (
              <ListItemButton key={item} selected={i === 0} sx={{ py: 0.8, px: 1.5 }}>
                <ListItemText primary={item} primaryTypographyProps={{ fontSize: 12 }} />
              </ListItemButton>
            ))}
          </List>
        </Box>

        {/* Main */}
        <Box sx={{ flex: 1, p: 1.5, overflow: 'auto', bgcolor: 'grey.100' }}>
          <Grid container spacing={1.5} sx={{ mb: 1.5 }}>
            {[
              { label: 'Total Revenue', val: '$847K' },
              { label: 'Active Deals', val: '142' },
              { label: 'Closed', val: '28' },
            ].map((s) => (
              <Grid item xs={4} key={s.label}>
                <Paper elevation={1} sx={{ p: 1.5 }}>
                  <Typography variant="caption" color="text.secondary" display="block">{s.label}</Typography>
                  <Typography variant="h6" sx={{ fontSize: 20, fontWeight: 700, color: 'primary.main' }}>{s.val}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <TableContainer component={Paper} elevation={1}>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ '& th': { fontWeight: 700, fontSize: 11, bgcolor: 'grey.100' } }}>
                  <TableCell>Company</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Value</TableCell>
                  <TableCell>Owner</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {TABLE_DATA.map((row) => (
                  <TableRow key={row.name} hover sx={{ '& td': { fontSize: 11 } }}>
                    <TableCell sx={{ fontWeight: 600 }}>{row.name}</TableCell>
                    <TableCell>
                      <Chip label={row.status} color={statusColor(row.status)} size="small" sx={{ fontSize: 10, height: 20 }} />
                    </TableCell>
                    <TableCell>{row.value}</TableCell>
                    <TableCell sx={{ color: 'text.secondary' }}>{row.owner}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      </Box>
    </Box>
  </ThemeProvider>
);

export default MuiPreview;
