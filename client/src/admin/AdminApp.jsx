import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router";
import "../styles.css";
import { api } from "../lib/api.js";
import { ToastProvider, Spinner, btn, inputCls, labelCls } from "./ui.jsx";
import Dashboard from "./screens/Dashboard.jsx";
import ContentEditor from "./screens/ContentEditor.jsx";
import PagesList from "./screens/PagesList.jsx";
import { EventsList, EventEdit } from "./screens/Events.jsx";
import { PostsList, PostEdit } from "./screens/Posts.jsx";
import CustomPageEdit from "./screens/CustomPageEdit.jsx";
import GalleryAdmin from "./screens/Gallery.jsx";
import MediaLibrary from "./screens/MediaLibrary.jsx";
import Inbox from "./screens/Inbox.jsx";
import Account from "./screens/Account.jsx";

function Login({ onLogin }) {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setPending(true);
    setError("");
    try {
      const body = Object.fromEntries(new FormData(e.currentTarget));
      onLogin(await api("/auth/login", { method: "POST", body }));
    } catch (err) {
      setError(err.message);
    } finally {
      setPending(false);
    }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4">
      <title>Admin login</title>
      <meta name="robots" content="noindex" />
      <form onSubmit={submit} className="w-full max-w-sm rounded-lg bg-white p-8 shadow">
        <img src="/images/brand/logo.png" alt="" className="mx-auto h-16 w-auto" />
        <h1 className="mt-4 text-center text-lg font-bold">Website admin</h1>
        <label className={`${labelCls} mt-6`}>Email<input name="email" type="email" autoComplete="username" required className={inputCls} /></label>
        <label className={`${labelCls} mt-4`}>Password<input name="password" type="password" autoComplete="current-password" required className={inputCls} /></label>
        {error ? <p className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700" role="alert">{error}</p> : null}
        <button className={`${btn.primary} mt-6 w-full`} disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
        <p className="mt-6 text-center text-xs text-slate-500"><a href="/" className="hover:underline">← Back to website</a></p>
      </form>
    </div>
  );
}

const nav = [
  ["", "Dashboard", "🏠"],
  ["events", "Events", "📅"],
  ["posts", "Blog / News", "📰"],
  ["gallery", "Gallery", "🖼️"],
  ["pages", "Pages", "📄"],
  ["media", "Media library", "📁"],
  ["inbox", "Inbox", "📥"],
  ["settings", "Site settings", "⚙️"],
  ["account", "Account", "👤"],
];

function Shell({ user, onLogout, children }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <title>Admin · Pallavi Social Health Care Society</title>
      <meta name="robots" content="noindex" />
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4">
        <div className="flex items-center gap-3">
          <button type="button" className="rounded p-1 lg:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">☰</button>
          <Link to="/admin" className="flex items-center gap-2 font-semibold">
            <img src="/images/brand/logo.png" alt="" className="h-9 w-auto" />
            <span className="hidden sm:inline">Website admin</span>
          </Link>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <a href="/" target="_blank" rel="noopener" className={btn.secondary}>View site ↗</a>
          <span className="hidden text-slate-500 md:inline">{user.email}</span>
          <button type="button" onClick={onLogout} className="text-slate-600 hover:underline">Log out</button>
        </div>
      </header>
      <div className="flex">
        <aside className={`${open ? "block" : "hidden"} fixed inset-y-14 left-0 z-30 w-60 overflow-y-auto border-r border-slate-200 bg-white lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)]`}>
          <nav className="p-3">
            {nav.map(([to, label, icon]) => (
              <NavLink key={to} to={`/admin${to ? `/${to}` : ""}`} end={!to} onClick={() => setOpen(false)} className={({ isActive }) => `mb-0.5 flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium ${isActive ? "bg-green-ink text-white" : "text-slate-700 hover:bg-slate-100"}`}>
                <span aria-hidden="true">{icon}</span>
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>
        <main className="min-w-0 flex-1 p-4 sm:p-8">{children}</main>
      </div>
    </div>
  );
}

export default function AdminApp() {
  const [user, setUser] = useState(undefined);
  const navigate = useNavigate();
  useEffect(() => {
    api("/auth/me").then(setUser).catch(() => setUser(null));
  }, []);
  const logout = useCallback(async () => {
    await api("/auth/logout", { method: "POST" }).catch(() => {});
    setUser(null);
    navigate("/admin");
  }, [navigate]);

  // Any 401 from an admin call (expired session) sends the user back to the login screen.
  useEffect(() => {
    const onUnauthorized = () => setUser(null);
    window.addEventListener("admin:unauthorized", onUnauthorized);
    return () => window.removeEventListener("admin:unauthorized", onUnauthorized);
  }, []);

  if (user === undefined) return <Spinner />;
  return (
    <ToastProvider>
      {!user ? (
        <Login onLogin={setUser} />
      ) : (
        <Shell user={user} onLogout={logout}>
          <Routes>
            <Route index element={<Dashboard />} />
            <Route path="events" element={<EventsList />} />
            <Route path="events/:id" element={<EventEdit />} />
            <Route path="posts" element={<PostsList />} />
            <Route path="posts/:id" element={<PostEdit />} />
            <Route path="gallery" element={<GalleryAdmin />} />
            <Route path="pages" element={<PagesList />} />
            <Route path="pages/:key" element={<ContentEditor kind="page" />} />
            <Route path="custom-pages/:id" element={<CustomPageEdit />} />
            <Route path="media" element={<MediaLibrary />} />
            <Route path="inbox" element={<Inbox />} />
            <Route path="settings" element={<ContentEditor kind="settings" />} />
            <Route path="account" element={<Account user={user} />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </Shell>
      )}
    </ToastProvider>
  );
}
