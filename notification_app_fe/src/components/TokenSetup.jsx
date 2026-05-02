import { useState } from "react";
import { Alert, Button, Paper, Stack, TextField, Typography } from "@mui/material";
import KeyIcon from "@mui/icons-material/Key";
import { Log } from "logging_middleware";

export default function TokenSetup({ onTokenSaved }) {
  const [token, setToken] = useState(localStorage.getItem("access_token") || "");
  const [saved, setSaved] = useState(false);

  const saveToken = async () => {
    const cleanToken = token.trim();

    if (!cleanToken) return;

    localStorage.setItem("access_token", cleanToken);
    setSaved(true);

    await Log("frontend", "info", "auth", "Access token saved successfully in browser storage");

    if (onTokenSaved) onTokenSaved();
  };

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 5,
        border: "1px solid",
        borderColor: "divider",
        background: "rgba(255,255,255,0.9)",
      }}
    >
      <Stack spacing={2}>
        <Stack direction="row" spacing={1} alignItems="center">
          <KeyIcon color="primary" />
          <Typography variant="h6" fontWeight={900}>
            Test Server Access Token
          </Typography>
        </Stack>

        <Typography variant="body2" color="text.secondary">
          Paste the Bearer access token generated from the pre-test authentication API.
          It is stored only in your browser localStorage for this local app.
        </Typography>

        <TextField
          label="Access Token"
          value={token}
          onChange={(event) => {
            setToken(event.target.value);
            setSaved(false);
          }}
          multiline
          minRows={2}
          fullWidth
          size="small"
        />

        <Button
          variant="contained"
          onClick={saveToken}
          disabled={!token.trim()}
          sx={{ alignSelf: "flex-start", borderRadius: 999 }}
        >
          Save Token & Refresh
        </Button>

        {saved ? <Alert severity="success">Token saved. Notifications can now be fetched.</Alert> : null}
      </Stack>
    </Paper>
  );
}
