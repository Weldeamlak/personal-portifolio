import { Routes, Route } from "react-router-dom";
import { ROUTES } from "../constants/routes";

import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/HomePage";
import AboutPage from "../pages/about/AboutPage";
import ContactPage from "../pages/contacts/ContactPage";
import ProjectPage from "../pages/projects/ProjectPage";
import ServicePage from "../pages/service/ServicePage";
import SkillPage from "../pages/skills/SkillPage";
import DashboardPage from "../pages/dashboard/DashboardPage";

const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.PROJECT} element={<ProjectPage />} />
        <Route path={ROUTES.SERVICE} element={<ServicePage />} />
        <Route path={ROUTES.SKILL} element={<SkillPage />} />
        <Route path={ROUTES.DASHBOARD} element={<DashboardPage />} />
      </Route>
    </Routes>
  );
};

export default AppRouter;
