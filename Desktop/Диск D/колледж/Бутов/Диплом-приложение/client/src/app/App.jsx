import { RouterProvider } from "react-router-dom";
import { AppProvider } from "../store/AppContext.jsx";
import { router } from "../router/index.jsx";

export default function App() {
  return (
    <AppProvider>
      <RouterProvider router={router} />
    </AppProvider>
  );
}
