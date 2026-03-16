import { createBrowserRouter } from "react-router-dom";
import PublicLayout from "../components/layout/PublicLayout.jsx";
import AdminLayout from "../components/layout/AdminLayout.jsx";
import HomePage from "../pages/Home/HomePage.jsx";
import StylesPage from "../pages/Styles/StylesPage.jsx";
import SchedulePage from "../pages/Schedule/SchedulePage.jsx";
import StudentDashboardPage from "../pages/StudentDashboard/StudentDashboardPage.jsx";
import AdminPanelPage from "../pages/AdminPanel/AdminPanelPage.jsx";

export const router = createBrowserRouter([
  {
    element: <PublicLayout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/styles", element: <StylesPage /> },
      { path: "/schedule", element: <SchedulePage /> },
      { path: "/student", element: <StudentDashboardPage /> }
    ]
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [{ index: true, element: <AdminPanelPage /> }]
  }
]);
