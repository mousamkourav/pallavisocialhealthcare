import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../../lib/api.js";
import { formatRange } from "../../lib/format.js";
import { useDoc, toDateInput } from "../useDoc.js";
import { ImageField, MediaPicker, UploadButton } from "../MediaPicker.jsx";
import { RichEditor } from "../RichEditor.jsx";
import { FieldInput } from "../Fields.jsx";
import { Card, Empty, PageTitle, Spinner, Toggle, btn, inputCls, labelCls, useToast } from "../ui.jsx";

export function EventsList() {
  const [list, setList] = useState(null);
  const [q, setQ] = useState("");
  useEffect(() => {
    api("/admin/events").then(setList).catch(() => setList([]));
  }, []);
  const today = new Date().toISOString().slice(0, 10);
  const shown = (list || []).filter((e) => !q || e.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageTitle sub="Add new events, and upload photos and details after each event." actions={<Link to="/admin/events/new" className={btn.primary}>+ Add event</Link>}>Events</PageTitle>
      <input className={`${inputCls} mb-4 max-w-sm`} placeholder="Search events" value={q} onChange={(e) => setQ(e.target.value)} />
      {list === null ? <Spinner /> : shown.length === 0 ? <Empty>No events yet.</Empty> : (
        <ul className="space-y-2">
          {shown.map((e) => (
            <li key={e._id}>
              <Link to={`/admin/events/${e._id}`} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:border-green-ink">
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded bg-slate-100">
                  {e.coverImage || e.images?.[0]?.url ? <img src={e.coverImage || e.images[0].url} alt="" className="h-full w-full object-cover" loading="lazy" /> : null}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{e.title}</p>
                  <p className="text-xs text-slate-500">{formatRange(e.startDate, e.endDate)} {e.location ? `· ${e.location}` : ""} · {e.images?.length || 0} photos</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  {(e.endDate || e.startDate).slice(0, 10) >= today ? <span className="rounded bg-green-100 px-2 py-0.5 text-xs text-green-800">Upcoming</span> : <span className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-600">Past</span>}
                  {!e.published ? <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Hidden</span> : null}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

/** Photo manager shared by events: bulk upload, captions, reorder, cover. */
export function PhotosEditor({ images, onChange, cover, onCover }) {
  const [picking, setPicking] = useState(false);
  const add = (media) => onChange([...images, ...media.map((m) => ({ url: m.url, caption: "" }))]);
  const move = (i, d) => {
    const n = [...images];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
  };
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <UploadButton label="Upload photos" onUploaded={add} />
        <button type="button" className={btn.secondary} onClick={() => setPicking(true)}>Choose from media library</button>
      </div>
      <p className="mt-2 text-xs text-slate-500">You can select many photos at once. Large phone photos are resized automatically.</p>
      {images.length ? (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((img, i) => (
            <li key={img.url + i} className="overflow-hidden rounded-md border border-slate-200 bg-white">
              <div className="relative aspect-[4/3] bg-slate-100">
                <img src={img.url} alt="" className="h-full w-full object-cover" loading="lazy" />
                {cover === img.url ? <span className="absolute left-2 top-2 rounded bg-green-ink px-2 py-0.5 text-xs font-semibold text-white">Cover</span> : null}
              </div>
              <div className="space-y-2 p-2">
                <input className={`${inputCls} mt-0`} placeholder="Caption (optional)" value={img.caption || ""} onChange={(e) => onChange(images.map((x, j) => (j === i ? { ...x, caption: e.target.value } : x)))} />
                <div className="flex flex-wrap gap-1">
                  <button type="button" className={btn.small} onClick={() => move(i, -1)} disabled={i === 0}>←</button>
                  <button type="button" className={btn.small} onClick={() => move(i, 1)} disabled={i === images.length - 1}>→</button>
                  {onCover && cover !== img.url ? <button type="button" className={btn.small} onClick={() => onCover(img.url)}>Make cover</button> : null}
                  <button type="button" className={`${btn.small} ml-auto text-red-700`} onClick={() => onChange(images.filter((_, j) => j !== i))}>Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      ) : null}
      {picking ? <MediaPicker multiple onClose={() => setPicking(false)} onSelect={(m) => { add(m); setPicking(false); }} /> : null}
    </div>
  );
}

export function EventEdit() {
  const { doc, set, save, remove, dirty, saving, isNew } = useDoc("events", () => ({
    title: "", slug: "", startDate: new Date().toISOString().slice(0, 10), endDate: "", time: "", location: "", summary: "",
    highlights: [], body: "", coverImage: "", images: [], published: true,
  }));
  const [toGallery, setToGallery] = useState(false);
  const [initialUrls, setInitialUrls] = useState(null);
  const toast = useToast();

  useEffect(() => {
    if (doc && initialUrls === null && (doc._id || isNew)) setInitialUrls(new Set((doc.images || []).map((i) => i.url)));
  }, [doc, initialUrls, isNew]);

  if (!doc) return <Spinner />;

  async function onSave() {
    const newPhotos = doc.images.filter((i) => !initialUrls?.has(i.url));
    await save(async (saved) => {
      if (toGallery && newPhotos.length) {
        await api("/admin/gallery", { method: "POST", body: { items: newPhotos.map((p) => ({ url: p.url, caption: p.caption, album: saved.title })) } });
        toast(`${newPhotos.length} photos added to the Gallery`);
      }
      setInitialUrls(new Set(saved.images.map((i) => i.url)));
      setToGallery(false);
    });
  }

  return (
    <>
      <PageTitle
        actions={
          <>
            <Link to="/admin/events" className={btn.secondary}>← All events</Link>
            {!isNew && doc.published ? <a href={`/latest-events/${doc.slug}`} target="_blank" rel="noopener" className={btn.secondary}>View ↗</a> : null}
          </>
        }
      >
        {isNew ? "New event" : doc.title || "Event"}
      </PageTitle>
      <div className="grid gap-6 pb-24 xl:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <Card title="Details">
            <div className="space-y-4">
              <label className={labelCls}>Event name *<input className={inputCls} value={doc.title} onChange={(e) => set({ title: e.target.value })} /></label>
              <div className="grid gap-4 sm:grid-cols-3">
                <label className={labelCls}>Start date *<input type="date" className={inputCls} value={toDateInput(doc.startDate)} onChange={(e) => set({ startDate: e.target.value })} /></label>
                <label className={labelCls}>End date (if more than one day)<input type="date" className={inputCls} value={toDateInput(doc.endDate)} onChange={(e) => set({ endDate: e.target.value })} /></label>
                <label className={labelCls}>Time<input className={inputCls} placeholder="e.g. 10 am – 4 pm" value={doc.time || ""} onChange={(e) => set({ time: e.target.value })} /></label>
              </div>
              <label className={labelCls}>Location<input className={inputCls} value={doc.location || ""} onChange={(e) => set({ location: e.target.value })} /></label>
              <label className={labelCls}>Short summary (shown on the event card)<textarea rows={3} className={inputCls} value={doc.summary || ""} onChange={(e) => set({ summary: e.target.value })} /></label>
              <div>
                <span className={labelCls}>Key initiatives / highlights (bullet points)</span>
                <FieldInput field={{ type: "strings" }} value={doc.highlights} onChange={(v) => set({ highlights: v })} />
              </div>
              <div>
                <span className={labelCls}>Full write-up (optional)</span>
                <RichEditor value={doc.body} onChange={(v) => set({ body: v })} />
              </div>
            </div>
          </Card>
          <Card title={`Photos (${doc.images.length})`}>
            <PhotosEditor images={doc.images} onChange={(images) => set({ images })} cover={doc.coverImage || doc.images[0]?.url} onCover={(coverImage) => set({ coverImage })} />
            <label className="mt-4 flex items-center gap-2 text-sm">
              <input type="checkbox" checked={toGallery} onChange={(e) => setToGallery(e.target.checked)} className="h-4 w-4" />
              Also add new photos to the Gallery page (album: “{doc.title || "event name"}”)
            </label>
          </Card>
        </div>
        <div className="space-y-6">
          <Card title="Publish">
            <Toggle checked={doc.published} onChange={(published) => set({ published })} label={doc.published ? "Visible on website" : "Hidden"} />
            <label className={`${labelCls} mt-4`}>Page address
              <div className="mt-1 flex items-center text-sm text-slate-500">/latest-events/<input className={`${inputCls} mt-0`} placeholder="auto from name" value={doc.slug || ""} onChange={(e) => set({ slug: e.target.value })} /></div>
            </label>
          </Card>
          <Card title="Cover image">
            <ImageField value={doc.coverImage} onChange={(coverImage) => set({ coverImage })} />
            <p className="mt-2 text-xs text-slate-500">If empty, the first photo is used.</p>
          </Card>
          {!isNew ? <button type="button" className={btn.danger} onClick={() => remove(`the event “${doc.title}”`)}>Delete event</button> : null}
        </div>
      </div>
      <SaveBar dirty={dirty || toGallery} saving={saving} onSave={onSave} />
    </>
  );
}

export function SaveBar({ dirty, saving, onSave }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:left-60">
      <div className="flex items-center justify-end gap-3">
        {dirty ? <span className="text-sm text-amber-700">Unsaved changes</span> : <span className="text-sm text-slate-500">All changes saved</span>}
        <button type="button" className={btn.primary} onClick={onSave} disabled={saving}>{saving ? "Saving…" : "Save"}</button>
      </div>
    </div>
  );
}
