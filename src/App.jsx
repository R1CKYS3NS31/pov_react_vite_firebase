import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import ThemeToggleFab from "./ui/components/fab/ThemeToggleFab";
import { useUiSettings } from "./hooks/useUiSettings";

const App = () => {

  const { activeTheme } = useUiSettings();

  return (
    <ThemeProvider theme={activeTheme}>
      <CssBaseline />
      <ThemeToggleFab />
    </ThemeProvider>
  );
};

export default App;
