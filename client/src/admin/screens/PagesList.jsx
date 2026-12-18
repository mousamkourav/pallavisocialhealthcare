import { useEffect, useState } from "react";
import { Link } from "react-router";
import { pageSchemas } from "../../../../shared/content.js";
import { api } from "../../lib/api.js";
import { Card, PageTitle, btn } from "../ui.jsx";

export default function PagesList() {
  const [custom, setCustom] = useState(null);
  useEffect(() => {
    api("/admin/custom-pages").then(setCustom).catch(() => setCustom([]));
  }, []);
  return (
    <>
      <PageTitle sub="Edit the text and images of every page.">Pages</PageTitle>
      <Card title="Main pages">
        <ul className="divide-y divide-slate-100">
          {Object.entries(pageSchemas).map(([key, s]) => (
            <li key={key} className="flex items-center justify-between py-3">
              <div>
                <p className="font-medium">{s.label}</p>
                <p className="text-xs text-slate-500">{s.path}</p>
              </div>
              <Link to={`/admin/pages/${key}`} className={btn.secondary}>Edit</Link>
            </li>
          ))}
        </ul>
      </Card>
      <Card className="mt-6" title="Custom pages (policies and any extra page)" actions={<Link to="/admin/custom-pages/new" className={btn.primary}>+ New page</Link>}>
        {custom === null ? null : custom.length === 0 ? (
          <p className="text-sm text-slate-500">No custom pages yet.</p>
        ) : (
          <ul className="divide-y divide-slate-100">
            {custom.map((p) => (
              <li key={p._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{p.title} {!p.published ? <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-xs text-amber-800">Draft</span> : null}</p>
                  <p className="text-xs text-slate-500">/{p.slug}</p>
                </div>
                <Link to={`/admin/custom-pages/${p._id}`} className={btn.secondary}>Edit</Link>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </>
  );
}
