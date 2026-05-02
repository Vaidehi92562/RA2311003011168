import { useState } from "react";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import NotificationCard from "../components/NotificationCard";
import StatsCard from "../components/StatsCard";
import TokenSetup from "../components/TokenSetup";
import { useNotifications } from "../hooks/useNotifications";

export default function Dashboard() {
  const [activePage, setActivePage] = useState("priority");

  const {
    notifications,
    priorityNotifications,
    notificationType,
    setNotificationType,
    limit,
    setLimit,
    page,
    setPage,
    topN,
    setTopN,
    viewedIds,
    markAsViewed,
    loading,
    error,
    stats,
    refresh,
  } = useNotifications();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top left, #dbeafe 0, transparent 35%), linear-gradient(135deg, #f8fafc, #eef2ff)",
        py: 5,
      }}
    >
      <Container maxWidth="xl">
        <Stack spacing={4}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 6,
              border: "1px solid",
              borderColor: "divider",
              background: "rgba(255,255,255,0.78)",
              backdropFilter: "blur(18px)",
            }}
          >
            <Stack
              direction={{ xs: "column", md: "row" }}
              justifyContent="space-between"
              alignItems={{ xs: "flex-start", md: "center" }}
              gap={3}
            >
              <Box>
                <Typography variant="overline" fontWeight={900} color="primary">
                  Campus Notification Intelligence
                </Typography>
                <Typography variant="h3" fontWeight={950} letterSpacing={-1}>
                  Smart Notification Dashboard
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mt: 1, maxWidth: 760 }}>
                  Priority-based notification center using Placement &gt; Result &gt; Event ranking,
                  viewed-state tracking, API filtering, pagination, and reusable logging middleware.
                </Typography>
              </Box>

              <Button
                variant="contained"
                size="large"
                startIcon={<RefreshIcon />}
                onClick={refresh}
                disabled={loading}
                sx={{ borderRadius: 999, px: 3 }}
              >
                Refresh
              </Button>
            </Stack>
          </Paper>

          <TokenSetup onTokenSaved={refresh} />

          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatsCard label="Total" value={stats.total} helper="Fetched notifications" />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatsCard label="Unread" value={stats.unread} helper="Not marked viewed" />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatsCard label="Placement" value={stats.placement} helper="Highest priority" />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatsCard label="Result" value={stats.result} helper="Medium priority" />
            </Grid>
            <Grid item xs={12} sm={6} md={2.4}>
              <StatsCard label="Event" value={stats.event} helper="Standard priority" />
            </Grid>
          </Grid>

          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 5,
              border: "1px solid",
              borderColor: "divider",
              background: "rgba(255,255,255,0.86)",
            }}
          >
            <Grid container spacing={2}>
              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Notification Type</InputLabel>
                  <Select
                    label="Notification Type"
                    value={notificationType}
                    onChange={(event) => setNotificationType(event.target.value)}
                  >
                    <MenuItem value="">All</MenuItem>
                    <MenuItem value="Placement">Placement</MenuItem>
                    <MenuItem value="Result">Result</MenuItem>
                    <MenuItem value="Event">Event</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Fetch Limit</InputLabel>
                  <Select
                    label="Fetch Limit"
                    value={limit}
                    onChange={(event) => setLimit(Number(event.target.value))}
                  >
                    {[5, 10, 15, 20, 25].map((value) => (
                      <MenuItem key={value} value={value}>
                        {value}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Page</InputLabel>
                  <Select
                    label="Page"
                    value={page}
                    onChange={(event) => setPage(Number(event.target.value))}
                  >
                    {[1, 2, 3, 4, 5].map((value) => (
                      <MenuItem key={value} value={value}>
                        Page {value}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={3}>
                <FormControl fullWidth size="small">
                  <InputLabel>Top N Priority</InputLabel>
                  <Select
                    label="Top N Priority"
                    value={topN}
                    onChange={(event) => setTopN(Number(event.target.value))}
                  >
                    {[3, 5, 10, 15].map((value) => (
                      <MenuItem key={value} value={value}>
                        Top {value}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Paper>

          {error ? <Alert severity="error">{error}</Alert> : null}

          <Paper
            elevation={0}
            sx={{
              borderRadius: 5,
              border: "1px solid",
              borderColor: "divider",
              background: "rgba(255,255,255,0.9)",
            }}
          >
            <Tabs
              value={activePage}
              onChange={(_, value) => setActivePage(value)}
              variant="fullWidth"
              textColor="primary"
              indicatorColor="primary"
            >
              <Tab value="priority" label="Page 1: Priority Notifications" />
              <Tab value="all" label="Page 2: All Notifications" />
            </Tabs>
          </Paper>

          {loading ? (
            <Stack alignItems="center" py={8}>
              <CircularProgress />
              <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
                Loading notifications...
              </Typography>
            </Stack>
          ) : activePage === "priority" ? (
            <Stack spacing={2}>
              <Typography variant="h5" fontWeight={900}>
                Stage 1: Priority Notifications
              </Typography>
              <Grid container spacing={3}>
                {priorityNotifications.map((notification, index) => (
                  <Grid item xs={12} md={6} key={notification.ID}>
                    <NotificationCard
                      notification={notification}
                      priorityRank={index + 1}
                      isViewed={viewedIds.includes(notification.ID)}
                      onView={markAsViewed}
                    />
                  </Grid>
                ))}
              </Grid>
            </Stack>
          ) : (
            <Stack spacing={2}>
              <Typography variant="h5" fontWeight={900}>
                Stage 2: All Notifications
              </Typography>
              <Grid container spacing={3}>
                {notifications.map((notification) => (
                  <Grid item xs={12} md={6} key={notification.ID}>
                    <NotificationCard
                      notification={notification}
                      isViewed={viewedIds.includes(notification.ID)}
                      onView={markAsViewed}
                    />
                  </Grid>
                ))}
              </Grid>
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  );
}
