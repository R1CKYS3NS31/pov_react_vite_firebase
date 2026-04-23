import React from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  alpha,
  useTheme,
  Divider,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../../../hooks/useAuth";
import LoginIcon from "@mui/icons-material/LoginRounded";
import GoogleIcon from "@mui/icons-material/Google";
import GitHubIcon from "@mui/icons-material/GitHub";

const SignIn = () => {
  const theme = useTheme();
  const { handleSignIn } = useAuth();

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "calc(100vh - 100px)",
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, md: 4 },
          borderRadius: 4,
          maxWidth: 420,
          width: "100%",
          bgcolor: alpha(theme.palette.background.paper, 0.7),
          backdropFilter: "blur(20px)",
          border: `1px solid ${alpha(theme.palette.divider, 0.5)}`,
          boxShadow: theme.shadows[3],
        }}
      >
        <Stack spacing={3.5}>
          <Box sx={{ textAlign: "center" }}>
            <Box
              sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                bgcolor: "primary.main",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "primary.contrastText",
                mx: "auto",
                mb: 2,
                boxShadow: `0 8px 24px -4px ${alpha(theme.palette.primary.main, 0.5)}`,
              }}
            >
              <LoginIcon />
            </Box>
            <Typography variant="h5" fontWeight={850} gutterBottom>
              Welcome Back
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Sign in to continue to your POV
            </Typography>
          </Box>

          <Stack spacing={2}>
            <Button
              variant="outlined"
              startIcon={<GoogleIcon />}
              onClick={() => handleSignIn("google")}
              sx={{
                py: 1.5,
                borderRadius: 2.5,
                fontWeight: 700,
                borderColor: alpha(theme.palette.divider, 0.5),
                color: "text.primary",
                transition: "all 0.2s",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: alpha(theme.palette.primary.main, 0.05),
                  transform: "translateY(-1px)",
                },
              }}
            >
              Continue with Google
            </Button>

            <Button
              variant="outlined"
              startIcon={<GitHubIcon />}
              onClick={() => handleSignIn("github")}
              sx={{
                py: 1.5,
                borderRadius: 2.5,
                fontWeight: 700,
                borderColor: alpha(theme.palette.divider, 0.5),
                color: "text.primary",
                transition: "all 0.2s",
                "&:hover": {
                  borderColor: "primary.main",
                  bgcolor: alpha(theme.palette.primary.main, 0.05),
                  transform: "translateY(-1px)",
                },
              }}
            >
              Continue with GitHub
            </Button>
            
            <Divider sx={{ my: 1 }}>
              <Typography variant="caption" color="text.secondary" fontWeight={700} sx={{ letterSpacing: 1 }}>
                OR DEFAULT
              </Typography>
            </Divider>

            <Button
              variant="contained"
              onClick={() => handleSignIn()}
              sx={{
                py: 1.5,
                borderRadius: 2.5,
                fontWeight: 800,
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary?.main || theme.palette.primary.light} 100%)`,
                boxShadow: `0 6px 20px -4px ${alpha(theme.palette.primary.main, 0.5)}`,
              }}
            >
              Continue with Gateway
            </Button>
          </Stack>

          <Divider sx={{ my: 0.5 }} />

          <Typography variant="body2" align="center" color="text.secondary">
            Don't have an account?{" "}
            <Button
              component={Link}
              to="/signup"
              variant="text"
              sx={{ fontWeight: 800, p: 0, minWidth: "auto", verticalAlign: "baseline", color: "primary.main" }}
            >
              Sign Up
            </Button>
          </Typography>
        </Stack>
      </Paper>
    </Box>
  );
};

export default SignIn;
