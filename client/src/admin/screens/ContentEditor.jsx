import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { pageSchemas, settingsSchema } from "../../../../shared/content.js";
import { api, clearApiCache } from "../../lib/api.js";
import { FieldGroup } from "../Fields.jsx";
import { PageTitle, Spinner, btn, useToast, useUnsavedWarning } from "../ui.jsx";

/** Edits site settings or one of the fixed pages, with forms generated from shared/content.js. */
export default function ContentEditor({ kind }) {
  const { key } = useParams();
  const schema = kind === "settings" ? { label: "Site settings", sections: settingsSchema } : pageSchemas[key];
  const endpoint = kind === "settings" ? "/admin/settings" : `/admin/pages/${key}`;
  const [data, setData] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [open, setOpen] = useState(() => new Set([schema?.sections[0]?.key]));
  const toast = useToast();
  useUnsavedWarning(dirty);

  useEffect(() => {
    setData(null);
    setDirty(false);
    api(endpoint).then(setData).catch((e) => toast(e.message, "error"));
  }, [endpoint, toast]);

  if (!schema) return <p>Unknown page.</p>;
  if (!data) return <Spinner />;

  async function save() {
    setSaving(true);
    try {
      setData(await api(endpoint, { method: "PUT", body: data }));
      setDirty(false);
      clearApiCache();
      toast("Saved. The website is updated.");
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setSaving(false);
    }
  }

  const toggle = (k) => setOpen((s) => { const n = new Set(s); n.has(k) ? n.delete(k) : n.add(k); return n; });

  return (
    <>
      <PageTitle
        sub={schema.path ? <>Page address: <a className="text-blue-ink underline" href={schema.path} target="_blank" rel="noopener">{schema.path}</a></> : "Logo, menu, contact details, footer and other parts shown on every page."}
        actions={kind === "page" ? <Link to="/admin/pages" className={btn.secondary}>← All pages</Link> : null}
      >
        {schema.label}
      </PageTitle>

      <div className="space-y-3 pb-24">
        {schema.sections.map((s) => (
          <section key={s.key} className="rounded-lg border border-slate-200 bg-white shadow-sm">
            <button type="button" onClick={() => toggle(s.key)} aria-expanded={open.has(s.key)} className="flex w-full items-center justify-between px-5 py-3 text-left">
              <span className="font-semibold">{s.label}</span>
              <span className="text-slate-400">{open.has(s.key) ? "▾" : "▸"}</span>
            </button>
            {open.has(s.key) ? (
              <div className="space-y-5 border-t border-slate-200 px-5 py-5">
                <FieldGroup fields={s.fields} value={data[s.key]} onChange={(v) => { setData({ ...data, [s.key]: v }); setDirty(true); }} />
              </div>
            ) : null}
          </section>
        ))}
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 px-4 py-3 backdrop-blur lg:left-60">
        <div className="flex items-center justify-end gap-3">
          {dirty ? <span className="text-sm text-amber-700">Unsaved changes</span> : <span className="text-sm text-slate-500">All changes saved</span>}
          <button type="button" className={btn.primary} onClick={save} disabled={saving || !dirty}>{saving ? "Saving…" : "Save changes"}</button>
        </div>
      </div>
    </>
  );
}
