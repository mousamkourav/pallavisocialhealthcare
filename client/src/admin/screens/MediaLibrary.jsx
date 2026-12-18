import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { UploadButton } from "../MediaPicker.jsx";
import { Empty, PageTitle, Spinner, btn, confirmDelete, useToast } from "../ui.jsx";

const kb = (n) => (n > 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.round((n || 0) / 1024)} KB`);

export default function MediaLibrary() {
  const [items, setItems] = useState(null);
  const toast = useToast();
  useEffect(() => {
    api("/admin/media").then(setItems).catch(() => setItems([]));
  }, []);
  async function del(m) {
    if (!confirmDelete(`“${m.filename}”. If it is used somewhere on the site, it will stop showing there`)) return;
    try {
      await api(`/admin/media/${m._id}`, { method: "DELETE" });
      setItems((l) => l.filter((x) => x._id !== m._id));
    } catch (e) {
      toast(e.message, "error");
    }
  }
  return (
    <>
      <PageTitle sub="Every uploaded image, video and PDF." actions={<UploadButton accept="image/*,video/mp4,video/webm,application/pdf" label="Upload files" onUploaded={(m) => setItems((l) => [...m, ...(l || [])])} />}>Media library</PageTitle>
      {items === null ? <Spinner /> : items.length === 0 ? <Empty>No uploads yet.</Empty> : (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {items.map((m) => (
            <li key={m._id} className="overflow-hidden rounded-md border border-slate-200 bg-white">
              <div className="aspect-square bg-slate-100">
                {m.contentType?.startsWith("image/") ? <img src={m.url} alt="" className="h-full w-full object-cover" loading="lazy" /> : m.contentType?.startsWith("video/") ? <video src={m.url} className="h-full w-full object-cover" muted preload="metadata" /> : <div className="flex h-full items-center justify-center text-3xl">📄</div>}
              </div>
              <div className="p-2">
                <p className="truncate text-xs font-medium" title={m.filename}>{m.filename}</p>
                <p className="text-xs text-slate-500">{kb(m.size)}</p>
                <div className="mt-2 flex gap-1">
                  <button type="button" className={btn.small} onClick={() => { navigator.clipboard?.writeText(new URL(m.url, location.origin).href); toast("Link copied"); }}>Copy link</button>
                  <button type="button" className={`${btn.small} ml-auto text-red-700`} onClick={() => del(m)}>Delete</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
