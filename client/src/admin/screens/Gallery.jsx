import { useEffect, useMemo, useState } from "react";
import { api, clearApiCache } from "../../lib/api.js";
import { MediaPicker, UploadButton } from "../MediaPicker.jsx";
import { Card, Empty, PageTitle, Spinner, btn, inputCls, labelCls, useToast } from "../ui.jsx";

export default function GalleryAdmin() {
  const [items, setItems] = useState(null);
  const [album, setAlbum] = useState("");
  const [filter, setFilter] = useState("");
  const [picking, setPicking] = useState(false);
  const [orderDirty, setOrderDirty] = useState(false);
  const toast = useToast();

  const load = () => api("/admin/gallery").then(setItems).catch((e) => toast(e.message, "error"));
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const albums = useMemo(() => [...new Set((items || []).map((i) => i.album).filter(Boolean))], [items]);

  async function add(media) {
    try {
      await api("/admin/gallery", { method: "POST", body: { items: media.map((m) => ({ url: m.url, album })) } });
      clearApiCache();
      toast(`${media.length} photo${media.length > 1 ? "s" : ""} added to the gallery`);
      load();
    } catch (e) {
      toast(e.message, "error");
    }
  }
  async function update(item, patch) {
    setItems((list) => list.map((x) => (x._id === item._id ? { ...x, ...patch } : x)));
  }
  async function persist(item) {
    try {
      await api(`/admin/gallery/${item._id}`, { method: "PUT", body: { caption: item.caption, album: item.album } });
      clearApiCache();
    } catch (e) {
      toast(e.message, "error");
    }
  }
  async function del(item) {
    if (!window.confirm("Remove this photo from the gallery? (The file stays in the media library.)")) return;
    await api(`/admin/gallery/${item._id}`, { method: "DELETE" });
    clearApiCache();
    setItems((l) => l.filter((x) => x._id !== item._id));
  }
  function move(i, d) {
    const n = [...items];
    const j = i + d;
    if (j < 0 || j >= n.length) return;
    [n[i], n[j]] = [n[j], n[i]];
    setItems(n);
    setOrderDirty(true);
  }
  async function saveOrder() {
    await api("/admin/gallery/reorder", { method: "PUT", body: { ids: items.map((i) => i._id) } });
    clearApiCache();
    setOrderDirty(false);
    toast("Order saved");
  }

  if (!items) return <Spinner />;
  const shown = items.map((it, i) => ({ it, i })).filter(({ it }) => !filter || it.album === filter);

  return (
    <>
      <PageTitle sub="Photos on the Gallery page. Newest uploads appear first.">Gallery</PageTitle>
      <Card title="Add photos">
        <div className="flex flex-wrap items-end gap-3">
          <label className={`${labelCls} w-64`}>Album (optional)
            <input className={inputCls} list="albums" placeholder="e.g. Health camp, March 2026" value={album} onChange={(e) => setAlbum(e.target.value)} />
            <datalist id="albums">{albums.map((a) => <option key={a} value={a} />)}</datalist>
          </label>
          <UploadButton label="Upload photos" onUploaded={add} />
          <button type="button" className={btn.secondary} onClick={() => setPicking(true)}>Choose from media library</button>
        </div>
      </Card>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        <select className={`${inputCls} mt-0 w-auto`} value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All albums ({items.length})</option>
          {albums.map((a) => <option key={a} value={a}>{a}</option>)}
        </select>
        {orderDirty ? <button type="button" className={btn.primary} onClick={saveOrder}>Save new order</button> : null}
      </div>

      {shown.length === 0 ? <div className="mt-4"><Empty>No photos yet.</Empty></div> : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {shown.map(({ it, i }) => (
            <li key={it._id} className="overflow-hidden rounded-md border border-slate-200 bg-white">
              <img src={it.url} alt="" className="aspect-[4/3] w-full object-cover" loading="lazy" />
              <div className="space-y-2 p-2">
                <input className={`${inputCls} mt-0`} placeholder="Caption" value={it.caption || ""} onChange={(e) => update(it, { caption: e.target.value })} onBlur={() => persist(it)} />
                <input className={`${inputCls} mt-0`} placeholder="Album" list="albums" value={it.album || ""} onChange={(e) => update(it, { album: e.target.value })} onBlur={() => persist(it)} />
                <div className="flex gap-1">
                  <button type="button" className={btn.small} onClick={() => move(i, -1)} disabled={i === 0 || Boolean(filter)}>←</button>
                  <button type="button" className={btn.small} onClick={() => move(i, 1)} disabled={i === items.length - 1 || Boolean(filter)}>→</button>
                  <button type="button" className={`${btn.small} ml-auto text-red-700`} onClick={() => del(it)}>Remove</button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
      {picking ? <MediaPicker multiple onClose={() => setPicking(false)} onSelect={(m) => { add(m); setPicking(false); }} /> : null}
    </>
  );
}
