import { Link } from "react-router";
import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { Card, PageTitle, btn } from "../ui.jsx";

export default function Dashboard() {
  const [s, setS] = useState(null);
  useEffect(() => {
    api("/admin/stats").then(setS).catch(() => {});
  }, []);
  const tiles = s
    ? [
        ["Events", s.events, "/admin/events"],
        ["Blog posts", s.posts, "/admin/posts"],
        ["Gallery photos", s.gallery, "/admin/gallery"],
        ["Unread enquiries", s.unread, "/admin/inbox"],
        ["Newsletter subscribers", s.subscribers, "/admin/inbox"],
        ["Uploaded files", s.media, "/admin/media"],
      ]
    : [];
  return (
    <>
      <PageTitle sub="Update events, blogs, photos and every text and image on the website.">Welcome</PageTitle>
      <div className="mb-8 flex flex-wrap gap-3">
        <Link to="/admin/events/new" className={btn.primary}>+ Add an event</Link>
        <Link to="/admin/gallery" className={btn.secondary}>Upload gallery photos</Link>
        <Link to="/admin/posts/new" className={btn.secondary}>Write a blog post</Link>
        <Link to="/admin/pages/home" className={btn.secondary}>Edit home page</Link>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {tiles.map(([label, n, to]) => (
          <Link key={label} to={to} className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm hover:border-green-ink">
            <p className="text-3xl font-bold text-green-ink">{n}</p>
            <p className="mt-1 text-sm text-slate-600">{label}</p>
          </Link>
        ))}
      </div>
      {s?.storage === "local" ? (
        <Card className="mt-8" title="Note">
          <p className="text-sm text-slate-600">Uploads are being saved on this computer (development mode). On Vercel, connect a Blob store so uploads are stored permanently.</p>
        </Card>
      ) : null}
      <Card className="mt-8" title="How to publish photos after an event">
        <ol className="list-decimal space-y-1 pl-5 text-sm text-slate-700">
          <li>Go to <Link className="text-blue-ink underline" to="/admin/events">Events</Link> and open the event (or add a new one).</li>
          <li>Fill in the details and use <b>Upload photos</b> to add all the pictures at once.</li>
          <li>Tick <b>Also add new photos to the Gallery</b> if they should appear on the Gallery page too.</li>
          <li>Press <b>Save</b>. The website updates within a few seconds.</li>
        </ol>
      </Card>
    </>
  );
}
