import { BrowserRouter } from "react-router-dom";
import AppRouter from "../router/AppRouter";

const RouteProvider = () => {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
};

export default RouteProvider;
