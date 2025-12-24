import RouteProvider from "./routes";
import { ThemeProvider } from "../context/ThemeContext";

const App = () => {
  return (
    <ThemeProvider>
      <RouteProvider />
    </ThemeProvider>
  );
};

export default App;
