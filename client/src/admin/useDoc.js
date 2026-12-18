import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { api, clearApiCache } from "../lib/api.js";
import { confirmDelete, useToast, useUnsavedWarning } from "./ui.jsx";

/** Load / edit / save / delete one document of an admin collection. */
export function useDoc(collection, blank) {
  const { id } = useParams();
  const isNew = id === "new";
  const [doc, setDoc] = useState(isNew ? blank() : null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const toast = useToast();
  const navigate = useNavigate();
  useUnsavedWarning(dirty);

  useEffect(() => {
    if (isNew) {
      setDoc(blank());
      return;
    }
    api(`/admin/${collection}/${id}`).then(setDoc).catch((e) => toast(e.message, "error"));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [collection, id]);

  const set = useCallback((patch) => {
    setDoc((d) => ({ ...d, ...patch }));
    setDirty(true);
  }, []);

  async function save(extra) {
    setSaving(true);
    try {
      const saved = await api(isNew ? `/admin/${collection}` : `/admin/${collection}/${id}`, { method: isNew ? "POST" : "PUT", body: doc });
      setDoc(saved);
      setDirty(false);
      clearApiCache();
      await extra?.(saved);
      toast("Saved. The website is updated.");
      if (isNew) navigate(`/admin/${collection}/${saved._id}`, { replace: true });
      return saved;
    } catch (e) {
      toast(e.message, "error");
    } finally {
      setSaving(false);
    }
  }

  async function remove(label) {
    if (!confirmDelete(label)) return;
    try {
      await api(`/admin/${collection}/${id}`, { method: "DELETE" });
      clearApiCache();
      setDirty(false);
      toast("Deleted");
      navigate(`/admin/${collection === "custom-pages" ? "pages" : collection}`);
    } catch (e) {
      toast(e.message, "error");
    }
  }

  return { doc, set, save, remove, dirty, saving, isNew };
}

export const toDateInput = (d) => (d ? new Date(d).toISOString().slice(0, 10) : "");
