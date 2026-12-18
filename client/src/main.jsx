import { StrictMode, Suspense, lazy } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./styles.css";
import { SiteProvider } from "./lib/site.jsx";
import { Layout } from "./components/Layout.jsx";
import { NotFound } from "./components/States.jsx";
import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Events from "./pages/Events.jsx";
import EventDetail from "./pages/EventDetail.jsx";
import Gallery from "./pages/Gallery.jsx";
import Blogs from "./pages/Blogs.jsx";
import Post from "./pages/Post.jsx";
import Contact from "./pages/Contact.jsx";
import CustomPage from "./pages/CustomPage.jsx";

// The CMS is a separate bundle, so visitors never download it.
const AdminApp = lazy(() => import("./admin/AdminApp.jsx"));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
          path="/admin/*"
          element={
            <Suspense fallback={<div className="p-10 text-sm text-muted">Loading admin…</div>}>
              <AdminApp />
            </Suspense>
          }
        />
        <Route
          element={
            <SiteProvider>
              <Layout />
            </SiteProvider>
          }
        >
          <Route index element={<Home />} />
          <Route path="about-us" element={<About />} />
          <Route path="latest-events" element={<Events />} />
          <Route path="latest-events/:slug" element={<EventDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="blogs" element={<Blogs />} />
          <Route path="post/:slug" element={<Post />} />
          <Route path="contact-us" element={<Contact />} />
          <Route path=":slug" element={<CustomPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>
);

