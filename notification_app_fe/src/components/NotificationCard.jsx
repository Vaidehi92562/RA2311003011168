import {
  Card,
  CardContent,
  Chip,
  Stack,
  Typography,
  Button,
  Box,
} from "@mui/material";
import MarkEmailReadIcon from "@mui/icons-material/MarkEmailRead";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import { formatDateTime, getTypeColor } from "../utils/notificationUtils";

export default function NotificationCard({ notification, isViewed, onView, priorityRank }) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: isViewed ? "divider" : "primary.light",
        borderRadius: 4,
        background: isViewed
          ? "rgba(255,255,255,0.88)"
          : "linear-gradient(135deg, rgba(232,244,255,0.96), rgba(255,255,255,0.98))",
      }}
    >
      <CardContent>
        <Stack spacing={2}>
          <Stack direction="row" justifyContent="space-between" alignItems="flex-start" gap={2}>
            <Stack direction="row" spacing={1} flexWrap="wrap">
              <Chip
                size="small"
                label={notification.Type}
                color={getTypeColor(notification.Type)}
                icon={<NotificationsActiveIcon />}
              />
              {priorityRank ? (
                <Chip size="small" label={`Priority #${priorityRank}`} color="secondary" />
              ) : null}
              <Chip
                size="small"
                label={isViewed ? "Viewed" : "New"}
                variant={isViewed ? "outlined" : "filled"}
              />
            </Stack>

            <Typography variant="caption" color="text.secondary" textAlign="right">
              {formatDateTime(notification.Timestamp)}
            </Typography>
          </Stack>

          <Box>
            <Typography variant="h6" fontWeight={800}>
              {notification.Message}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5, wordBreak: "break-all" }}>
              ID: {notification.ID}
            </Typography>
          </Box>

          <Button
            variant={isViewed ? "outlined" : "contained"}
            size="small"
            startIcon={<MarkEmailReadIcon />}
            onClick={() => onView(notification.ID)}
            sx={{ alignSelf: "flex-start", borderRadius: 999 }}
          >
            {isViewed ? "Already viewed" : "Mark as viewed"}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
