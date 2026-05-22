import { Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import pagesData from "./data/pages.json";
import type { PageData, PagesMap } from "./types";

import HomePage from "./pages/HomePage";
import ServicePage from "./pages/ServicePage";
import CityServicePage from "./pages/CityServicePage";
import ContactPage from "./pages/ContactPage";
import LegalPage from "./pages/LegalPage";
import JobPage from "./pages/JobPage";
import DepartmentPage from "./pages/DepartmentPage";
import AllCitiesPage from "./pages/AllCitiesPage";
import NotFoundPage from "./pages/NotFoundPage";

const pages = pagesData as unknown as PagesMap;

function renderPage(page: PageData) {
  switch (page.category) {
    case "home":
      return <HomePage page={page} pages={pages} />;
    case "service-wc":
    case "service-evier":
    case "service-canalisation-dept":
    case "service-wc-dept":
    case "service-evier-dept":
      return <ServicePage page={page} pages={pages} />;
    case "city-canalisation":
    case "city-wc":
    case "city-evier":
      return <CityServicePage page={page} pages={pages} />;
    case "contact":
      return <ContactPage page={page} />;
    case "legal":
      return <LegalPage page={page} />;
    case "job":
      return <JobPage page={page} />;
    case "department":
      return <DepartmentPage page={page} pages={pages} />;
    default:
      return <ServicePage page={page} pages={pages} />;
  }
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

export default function App() {
  const allPages = Object.values(pages);
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          {allPages.map((p) => (
            <Route key={p.slug} path={p.route} element={renderPage(p)} />
          ))}
          <Route path="/toutes-nos-villes/" element={<AllCitiesPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
