import { useEffect, useState } from "react";
import { api } from "../../lib/api.js";
import { Card, PageTitle, btn, confirmDelete, inputCls, labelCls, useToast } from "../ui.jsx";

export default function Account({ user }) {
  const toast = useToast();
  const [users, setUsers] = useState([]);
  useEffect(() => {
    api("/admin/users").then(setUsers).catch(() => {});
  }, []);

  async function changePassword(e) {
    e.preventDefault();
    const f = e.currentTarget;
    const body = Object.fromEntries(new FormData(f));
    if (body.next !== body.confirm) return toast("The new passwords don’t match.", "error");
    try {
      await api("/admin/account/password", { method: "POST", body });
      f.reset();
      toast("Password changed");
    } catch (err) {
      toast(err.message, "error");
    }
  }

  async function addUser(e) {
    e.preventDefault();
    const f = e.currentTarget;
    try {
      const u = await api("/admin/users", { method: "POST", body: Object.fromEntries(new FormData(f)) });
      setUsers((l) => [...l, u]);
      f.reset();
      toast("Admin added");
    } catch (err) {
      toast(err.message, "error");
    }
  }

  return (
    <>
      <PageTitle>Account</PageTitle>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card title={`Change password (${user.email})`}>
          <form onSubmit={changePassword} className="space-y-4">
            <label className={labelCls}>Current password<input name="current" type="password" autoComplete="current-password" required className={inputCls} /></label>
            <label className={labelCls}>New password (8+ characters)<input name="next" type="password" autoComplete="new-password" minLength={8} required className={inputCls} /></label>
            <label className={labelCls}>Repeat new password<input name="confirm" type="password" autoComplete="new-password" minLength={8} required className={inputCls} /></label>
            <button className={btn.primary}>Change password</button>
          </form>
        </Card>
        <Card title="Admins">
          <ul className="divide-y divide-slate-100">
            {users.map((u) => (
              <li key={u._id} className="flex items-center justify-between py-2 text-sm">
                <span>{u.email}</span>
                {u.email !== user.email ? (
                  <button type="button" className="text-xs text-red-700 hover:underline" onClick={async () => { if (confirmDelete(`the admin ${u.email}`)) { await api(`/admin/users/${u._id}`, { method: "DELETE" }); setUsers((l) => l.filter((x) => x._id !== u._id)); } }}>Remove</button>
                ) : <span className="text-xs text-slate-400">you</span>}
              </li>
            ))}
          </ul>
          <form onSubmit={addUser} className="mt-4 space-y-3 border-t border-slate-200 pt-4">
            <p className="text-sm font-medium">Add another admin</p>
            <input name="email" type="email" placeholder="Email" required className={inputCls} />
            <input name="password" type="password" placeholder="Temporary password (8+ characters)" minLength={8} required autoComplete="new-password" className={inputCls} />
            <button className={btn.secondary}>Add admin</button>
          </form>
        </Card>
      </div>
    </>
  );
}
