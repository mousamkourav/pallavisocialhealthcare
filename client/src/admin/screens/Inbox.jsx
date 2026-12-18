import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { Card, Empty, PageTitle, Spinner, btn, confirmDelete } from "../ui.jsx";

const when = (d) => new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });

export default function Inbox() {
  const [enq, setEnq] = useState(null);
  const [subs, setSubs] = useState(null);
  const [tab, setTab] = useState("enquiries");
  useEffect(() => {
    api("/admin/enquiries").then(setEnq).catch(() => setEnq([]));
    api("/admin/subscribers").then(setSubs).catch(() => setSubs([]));
  }, []);

  async function markRead(e, read = true) {
    await api(`/admin/enquiries/${e._id}`, { method: "PUT", body: { read } });
    setEnq((l) => l.map((x) => (x._id === e._id ? { ...x, read } : x)));
  }

  return (
    <>
      <PageTitle sub="Messages from the Contact form and newsletter sign-ups.">Inbox</PageTitle>
      <div className="mb-4 flex gap-2">
        <button type="button" className={tab === "enquiries" ? btn.primary : btn.secondary} onClick={() => setTab("enquiries")}>Enquiries {enq ? `(${enq.filter((e) => !e.read).length} new)` : ""}</button>
        <button type="button" className={tab === "subs" ? btn.primary : btn.secondary} onClick={() => setTab("subs")}>Subscribers {subs ? `(${subs.length})` : ""}</button>
      </div>
      {tab === "enquiries" ? (
        enq === null ? <Spinner /> : enq.length === 0 ? <Empty>No enquiries yet.</Empty> : (
          <ul className="space-y-3">
            {enq.map((e) => (
              <li key={e._id} className={`rounded-lg border bg-white p-4 shadow-sm ${e.read ? "border-slate-200" : "border-green-ink"}`}>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold">{e.name} {!e.read ? <span className="ml-1 rounded bg-green-100 px-1.5 text-xs text-green-800">New</span> : null}</p>
                    <p className="text-sm text-slate-600"><a className="text-blue-ink underline" href={`mailto:${e.email}`}>{e.email}</a>{e.phone ? <> · <a className="text-blue-ink underline" href={`tel:${e.phone}`}>{e.phone}</a></> : null}</p>
                  </div>
                  <p className="text-xs text-slate-500">{when(e.createdAt)}</p>
                </div>
                {e.message ? <p className="mt-3 whitespace-pre-wrap text-sm">{e.message}</p> : null}
                <div className="mt-3 flex gap-2">
                  <button type="button" className={btn.small} onClick={() => markRead(e, !e.read)}>{e.read ? "Mark as new" : "Mark as read"}</button>
                  <button type="button" className={`${btn.small} text-red-700`} onClick={async () => { if (confirmDelete("this enquiry")) { await api(`/admin/enquiries/${e._id}`, { method: "DELETE" }); setEnq((l) => l.filter((x) => x._id !== e._id)); } }}>Delete</button>
                </div>
              </li>
            ))}
          </ul>
        )
      ) : (
        <Card title="Newsletter subscribers" actions={<a href="/api/admin/subscribers.csv" className={btn.secondary}>Download CSV</a>}>
          {subs === null ? <Spinner /> : subs.length === 0 ? <p className="text-sm text-slate-500">No subscribers yet.</p> : (
            <ul className="divide-y divide-slate-100">
              {subs.map((s) => (
                <li key={s._id} className="flex items-center justify-between py-2 text-sm">
                  <span>{s.email}</span>
                  <span className="flex items-center gap-3 text-xs text-slate-500">{when(s.createdAt)}
                    <button type="button" className="text-red-700 hover:underline" onClick={async () => { if (confirmDelete(s.email)) { await api(`/admin/subscribers/${s._id}`, { method: "DELETE" }); setSubs((l) => l.filter((x) => x._id !== s._id)); } }}>Remove</button>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}
    </>
  );
}
