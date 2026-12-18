import { useEffect, useRef, useState } from "react";
import { api } from "../lib/api.js";
import { uploadMany } from "./upload.js";
import { Modal, btn, inputCls, useToast } from "./ui.jsx";

/** Upload button that accepts several files at once. */
export function UploadButton({ accept = "image/*", multiple = true, onUploaded, label = "Upload", className = btn.primary }) {
  const ref = useRef(null);
  const [status, setStatus] = useState("");
  const toast = useToast();
  async function onChange(e) {
    const files = [...e.target.files];
    e.target.value = "";
    if (!files.length) return;
    try {
      const media = await uploadMany(files, (done, total) => setStatus(done < total ? `Uploading ${done + 1}/${total}…` : ""));
      onUploaded(media);
      toast(media.length > 1 ? `${media.length} files uploaded` : "Uploaded");
    } catch (err) {
      setStatus("");
      toast(`Upload failed: ${err.message}`, "error");
    }
  }
  return (
    <>
      <button type="button" className={className} disabled={Boolean(status)} onClick={() => ref.current?.click()}>
        {status || label}
      </button>
      <input ref={ref} type="file" accept={accept} multiple={multiple} hidden onChange={onChange} />
    </>
  );
}

/** Pick one (or several) files from the media library, upload new ones, or paste a URL. */
export function MediaPicker({ type = "image", multiple = false, onSelect, onClose }) {
  const [items, setItems] = useState(null);
  const [selected, setSelected] = useState([]);
  const [url, setUrl] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    api(`/admin/media?type=${type}`).then(setItems).catch(() => setItems([]));
  }, [type]);

  const toggle = (m) => {
    if (!multiple) return onSelect([m]);
    setSelected((s) => (s.some((x) => x._id === m._id) ? s.filter((x) => x._id !== m._id) : [...s, m]));
  };
  const shown = (items || []).filter((m) => !q || (m.filename || "").toLowerCase().includes(q.toLowerCase()));

  return (
    <Modal title={multiple ? "Choose files" : `Choose ${type === "video" ? "a video" : "an image"}`} onClose={onClose} wide>
      <div className="flex flex-wrap items-center gap-3">
        <UploadButton
          accept={type === "video" ? "video/mp4,video/webm,video/quicktime" : "image/*"}
          multiple={multiple}
          label={multiple ? "Upload new files" : "Upload new file"}
          onUploaded={(media) => {
            if (!multiple) onSelect(media.slice(0, 1));
            else {
              setItems((it) => [...media, ...(it || [])]);
              setSelected((s) => [...media, ...s]);
            }
          }}
        />
        <input className={`${inputCls} mt-0 max-w-xs`} placeholder="Search by file name" value={q} onChange={(e) => setQ(e.target.value)} />
      </div>

      <div className="mt-4 max-h-[55vh] overflow-y-auto">
        {items === null ? (
          <p className="py-8 text-center text-sm text-slate-500">Loading…</p>
        ) : shown.length === 0 ? (
          <p className="py-8 text-center text-sm text-slate-500">No files yet. Upload one above.</p>
        ) : (
          <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-6">
            {shown.map((m) => {
              const isSel = selected.some((x) => x._id === m._id);
              return (
                <li key={m._id}>
                  <button type="button" onClick={() => toggle(m)} className={`relative block aspect-square w-full overflow-hidden rounded border-2 ${isSel ? "border-green-ink ring-2 ring-green-ink/30" : "border-transparent hover:border-slate-300"}`} title={m.filename}>
                    {m.contentType?.startsWith("video/") ? (
                      <video src={m.url} className="h-full w-full bg-black object-cover" muted preload="metadata" />
                    ) : (
                      <img src={m.url} alt={m.filename || ""} loading="lazy" className="h-full w-full object-cover" />
                    )}
                    {isSel ? <span className="absolute right-1 top-1 rounded-full bg-green-ink px-1.5 text-xs font-bold text-white">✓</span> : null}
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-slate-200 pt-4">
        {!multiple ? (
          <form className="flex flex-1 items-end gap-2" onSubmit={(e) => { e.preventDefault(); if (url.trim()) onSelect([{ url: url.trim() }]); }}>
            <label className="flex-1 text-xs text-slate-600">
              …or paste a link{type === "video" ? " (YouTube or MP4)" : ""}
              <input className={inputCls} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://… or /images/…" />
            </label>
            <button className={btn.secondary} type="submit">Use link</button>
          </form>
        ) : <span />}
        {multiple ? (
          <button type="button" className={btn.primary} disabled={!selected.length} onClick={() => onSelect(selected)}>
            Add {selected.length || ""} selected
          </button>
        ) : null}
      </div>
    </Modal>
  );
}

export function ImageField({ value, onChange, type = "image" }) {
  const [open, setOpen] = useState(false);
  const isVideo = type === "video";
  const isEmbed = /youtu|vimeo/.test(value || "");
  return (
    <div className="mt-1 flex flex-wrap items-center gap-3">
      <div className="flex h-24 w-36 items-center justify-center overflow-hidden rounded border border-slate-200 bg-slate-50">
        {!value ? (
          <span className="text-xs text-slate-400">None</span>
        ) : isVideo ? (
          isEmbed ? <span className="px-2 text-center text-xs text-slate-600">Video link</span> : <video src={value} className="h-full w-full object-cover" muted preload="metadata" />
        ) : (
          <img src={value} alt="" className="h-full w-full object-cover" />
        )}
      </div>
      <div className="flex flex-col gap-2">
        <button type="button" className={btn.secondary} onClick={() => setOpen(true)}>{value ? "Change" : "Choose"} {isVideo ? "video" : "image"}</button>
        {value ? <button type="button" className="text-left text-xs font-medium text-red-700 hover:underline" onClick={() => onChange("")}>Remove</button> : null}
      </div>
      {value ? <p className="w-full truncate text-xs text-slate-400" title={value}>{value}</p> : null}
      {open ? <MediaPicker type={type} onClose={() => setOpen(false)} onSelect={([m]) => { onChange(m.url); setOpen(false); }} /> : null}
    </div>
  );
}
