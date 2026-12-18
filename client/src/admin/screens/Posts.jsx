import { useEffect, useState } from "react";
import { Link } from "react-router";
import { api } from "../../lib/api.js";
import { formatDate } from "../../lib/format.js";
import { useDoc, toDateInput } from "../useDoc.js";
import { ImageField } from "../MediaPicker.jsx";
import { RichEditor } from "../RichEditor.jsx";
import { Card, Empty, PageTitle, Spinner, Toggle, btn, inputCls, labelCls } from "../ui.jsx";
import { SaveBar } from "./Events.jsx";

export function PostsList() {
  const [list, setList] = useState(null);
  useEffect(() => {
    api("/admin/posts").then(setList).catch(() => setList([]));
  }, []);
  return (
    <>
      <PageTitle sub="Shown on the News page and the home page." actions={<Link to="/admin/posts/new" className={btn.primary}>+ New post</Link>}>Blog / News</PageTitle>
      {list === null ? <Spinner /> : list.length === 0 ? <Empty>No posts yet.</Empty> : (
        <ul className="space-y-2">
          {list.map((p) => (
            <li key={p._id}>
              <Link to={`/admin/posts/${p._id}`} className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-3 shadow-sm hover:border-green-ink">
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded bg-slate-100">{p.coverImage ? <img src={p.coverImage} alt="" className="h-full w-full object-cover" loading="lazy" /> : null}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{p.title}</p>
                  <p className="text-xs text-slate-500">{formatDate(p.publishedAt)} · /post/{p.slug}</p>
                </div>
                {!p.published ? <span className="rounded bg-amber-100 px-2 py-0.5 text-xs text-amber-800">Draft</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function PostEdit() {
  const { doc, set, save, remove, dirty, saving, isNew } = useDoc("posts", () => ({
    title: "", slug: "", excerpt: "", body: "", coverImage: "", author: "Pallavi Social Health Care Society",
    publishedAt: new Date().toISOString().slice(0, 10), published: true, seoTitle: "", seoDescription: "",
  }));
  if (!doc) return <Spinner />;
  return (
    <>
      <PageTitle actions={<><Link to="/admin/posts" className={btn.secondary}>← All posts</Link>{!isNew && doc.published ? <a href={`/post/${doc.slug}`} target="_blank" rel="noopener" className={btn.secondary}>View ↗</a> : null}</>}>
        {isNew ? "New post" : doc.title || "Post"}
      </PageTitle>
      <div className="grid gap-6 pb-24 xl:grid-cols-[2fr_1fr]">
        <Card title="Content">
          <div className="space-y-4">
            <label className={labelCls}>Title *<input className={inputCls} value={doc.title} onChange={(e) => set({ title: e.target.value })} /></label>
            <label className={labelCls}>Short summary (shown on cards)<textarea rows={2} className={inputCls} value={doc.excerpt || ""} onChange={(e) => set({ excerpt: e.target.value })} /></label>
            <div><span className={labelCls}>Article</span><RichEditor value={doc.body} onChange={(body) => set({ body })} minHeight={400} /></div>
          </div>
        </Card>
        <div className="space-y-6">
          <Card title="Publish">
            <Toggle checked={doc.published} onChange={(published) => set({ published })} label={doc.published ? "Published" : "Draft"} />
            <label className={`${labelCls} mt-4`}>Date<input type="date" className={inputCls} value={toDateInput(doc.publishedAt)} onChange={(e) => set({ publishedAt: e.target.value })} /></label>
            <label className={`${labelCls} mt-4`}>Author<input className={inputCls} value={doc.author || ""} onChange={(e) => set({ author: e.target.value })} /></label>
            <label className={`${labelCls} mt-4`}>Page address<div className="mt-1 flex items-center text-sm text-slate-500">/post/<input className={`${inputCls} mt-0`} placeholder="auto from title" value={doc.slug || ""} onChange={(e) => set({ slug: e.target.value })} /></div></label>
          </Card>
          <Card title="Cover image"><ImageField value={doc.coverImage} onChange={(coverImage) => set({ coverImage })} /></Card>
          <Card title="Search & sharing (optional)">
            <label className={labelCls}>Browser title<input className={inputCls} value={doc.seoTitle || ""} onChange={(e) => set({ seoTitle: e.target.value })} /></label>
            <label className={`${labelCls} mt-4`}>Search description<textarea rows={3} className={inputCls} value={doc.seoDescription || ""} onChange={(e) => set({ seoDescription: e.target.value })} /></label>
          </Card>
          {!isNew ? <button type="button" className={btn.danger} onClick={() => remove(`the post “${doc.title}”`)}>Delete post</button> : null}
        </div>
      </div>
      <SaveBar dirty={dirty} saving={saving} onSave={() => save()} />
    </>
  );
}
