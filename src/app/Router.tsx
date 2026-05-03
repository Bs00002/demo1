import { BrowserRouter, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { HomePage } from "./pages/HomePage";
import { ServicesPage } from "./pages/ServicesPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { AdminServices } from "./pages/admin/AdminServices";
import { usePageTitle } from "../config/pageTitles";

function PageTitleHandler() {
  const location = useLocation();
  
  useEffect(() => {
    let pageKey = "home";
    if (location.pathname === "/services") pageKey = "services";
    else if (location.pathname === "/about") pageKey = "home";
    else if (location.pathname === "/case-studies") pageKey = "caseStudies";
    else if (location.pathname === "/contact") pageKey = "home";
    else if (location.pathname.startsWith("/admin")) pageKey = "admin";
    
    usePageTitle(pageKey);
  }, [location.pathname]);
  
  return null;
}

function PublicLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased flex flex-col">
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function AdminLayout() {
  return <div className="min-h-screen bg-slate-950 text-white antialiased"><Outlet /></div>;
}

export default function Router() {
  return (
    <BrowserRouter>
      <PageTitleHandler />
      <Routes>
        <Route element={<PublicLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/contact" element={<ContactPage />} />
        </Route>

        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminServices />} />
          <Route path="/admin/services" element={<AdminServices />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
