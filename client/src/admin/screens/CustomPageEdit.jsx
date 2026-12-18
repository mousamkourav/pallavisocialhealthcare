import { Link } from "react-router";
import { useDoc } from "../useDoc.js";
import { ImageField } from "../MediaPicker.jsx";
import { RichEditor } from "../RichEditor.jsx";
import { Card, PageTitle, Spinner, Toggle, btn, inputCls, labelCls } from "../ui.jsx";
import { SaveBar } from "./Events.jsx";

export default function CustomPageEdit() {
  const { doc, set, save, remove, dirty, saving, isNew } = useDoc("custom-pages", () => ({ title: "", slug: "", heroImage: "", body: "", published: false, seoDescription: "" }));
  if (!doc) return <Spinner />;
  return (
    <>
      <PageTitle actions={<><Link to="/admin/pages" className={btn.secondary}>← All pages</Link>{!isNew && doc.published ? <a href={`/${doc.slug}`} target="_blank" rel="noopener" className={btn.secondary}>View ↗</a> : null}</>}>
        {isNew ? "New page" : doc.title}
      </PageTitle>
      <div className="grid gap-6 pb-24 xl:grid-cols-[2fr_1fr]">
        <Card title="Content">
          <label className={labelCls}>Title *<input className={inputCls} value={doc.title} onChange={(e) => set({ title: e.target.value })} /></label>
          <div className="mt-4"><span className={labelCls}>Text</span><RichEditor value={doc.body} onChange={(body) => set({ body })} minHeight={400} /></div>
        </Card>
        <div className="space-y-6">
          <Card title="Publish">
            <Toggle checked={doc.published} onChange={(published) => set({ published })} label={doc.published ? "Published" : "Draft"} />
            <label className={`${labelCls} mt-4`}>Page address<div className="mt-1 flex items-center text-sm text-slate-500">/<input className={`${inputCls} mt-0`} placeholder="auto from title" value={doc.slug || ""} onChange={(e) => set({ slug: e.target.value })} /></div></label>
            <p className="mt-2 text-xs text-slate-500">Link to it from the menu or footer in Site settings.</p>
          </Card>
          <Card title="Banner image (optional)"><ImageField value={doc.heroImage} onChange={(heroImage) => set({ heroImage })} /></Card>
          <Card title="Search description (optional)"><textarea rows={3} className={inputCls} value={doc.seoDescription || ""} onChange={(e) => set({ seoDescription: e.target.value })} /></Card>
          {!isNew ? <button type="button" className={btn.danger} onClick={() => remove(`the page “${doc.title}”`)}>Delete page</button> : null}
        </div>
      </div>
      <SaveBar dirty={dirty} saving={saving} onSave={() => save()} />
    </>
  );
}
