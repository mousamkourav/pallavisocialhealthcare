import { useState } from "react";
import { ImageField } from "./MediaPicker.jsx";
import { RichEditor } from "./RichEditor.jsx";
import { btn, inputCls, labelCls } from "./ui.jsx";

const move = (arr, i, d) => {
  const next = [...arr];
  const j = i + d;
  if (j < 0 || j >= next.length) return arr;
  [next[i], next[j]] = [next[j], next[i]];
  return next;
};

function emptyItem(fields) {
  return Object.fromEntries(fields.map((f) => [f.name, f.type === "list" || f.type === "strings" ? [] : f.type === "select" ? f.options[0] : ""]));
}

function StringsField({ value = [], onChange }) {
  return (
    <div className="mt-1 space-y-2">
      {value.map((s, i) => (
        <div key={i} className="flex gap-2">
          <input className={`${inputCls} mt-0`} value={s} onChange={(e) => onChange(value.map((x, j) => (j === i ? e.target.value : x)))} />
          <button type="button" className={btn.small} onClick={() => onChange(move(value, i, -1))} disabled={i === 0} aria-label="Move up">↑</button>
          <button type="button" className={btn.small} onClick={() => onChange(move(value, i, 1))} disabled={i === value.length - 1} aria-label="Move down">↓</button>
          <button type="button" className={btn.small} onClick={() => onChange(value.filter((_, j) => j !== i))} aria-label="Remove">✕</button>
        </div>
      ))}
      <button type="button" className={btn.small} onClick={() => onChange([...value, ""])}>+ Add line</button>
    </div>
  );
}

function ListField({ field, value = [], onChange }) {
  const [open, setOpen] = useState(() => (value.length <= 1 ? 0 : -1));
  return (
    <div className="mt-2 space-y-2">
      {value.map((item, i) => {
        const title = (field.itemLabel && item[field.itemLabel]) || `Item ${i + 1}`;
        const isOpen = open === i;
        return (
          <div key={i} className="rounded-md border border-slate-200 bg-slate-50/60">
            <div className="flex items-center gap-2 px-3 py-2">
              <button type="button" className="flex-1 truncate text-left text-sm font-medium text-slate-800" onClick={() => setOpen(isOpen ? -1 : i)} aria-expanded={isOpen}>
                <span className="mr-2 inline-block w-3 text-slate-400">{isOpen ? "▾" : "▸"}</span>
                {title}
              </button>
              <button type="button" className={btn.small} onClick={() => { onChange(move(value, i, -1)); setOpen(i - 1); }} disabled={i === 0} aria-label="Move up">↑</button>
              <button type="button" className={btn.small} onClick={() => { onChange(move(value, i, 1)); setOpen(i + 1); }} disabled={i === value.length - 1} aria-label="Move down">↓</button>
              <button type="button" className={btn.small} onClick={() => window.confirm(`Remove “${title}”?`) && onChange(value.filter((_, j) => j !== i))} aria-label="Remove">✕</button>
            </div>
            {isOpen ? (
              <div className="space-y-4 border-t border-slate-200 bg-white px-4 py-4">
                <FieldGroup fields={field.fields} value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
              </div>
            ) : null}
          </div>
        );
      })}
      <button type="button" className={btn.small} onClick={() => { onChange([...value, emptyItem(field.fields)]); setOpen(value.length); }}>
        + Add {field.label.toLowerCase().replace(/s$/, "")}
      </button>
    </div>
  );
}

export function FieldInput({ field, value, onChange }) {
  switch (field.type) {
    case "textarea":
      return <textarea className={inputCls} rows={Math.min(10, Math.max(3, Math.ceil(String(value || "").length / 90)))} value={value || ""} onChange={(e) => onChange(e.target.value)} />;
    case "richtext":
      return <RichEditor value={value} onChange={onChange} />;
    case "image":
    case "video":
      return <ImageField value={value} onChange={onChange} type={field.type} />;
    case "select":
      return (
        <select className={inputCls} value={value || field.options[0]} onChange={(e) => onChange(e.target.value)}>
          {field.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    case "strings":
      return <StringsField value={value} onChange={onChange} />;
    case "list":
      return <ListField field={field} value={value} onChange={onChange} />;
    default:
      return <input className={inputCls} type={field.type === "url" ? "text" : "text"} value={value || ""} onChange={(e) => onChange(e.target.value)} placeholder={field.type === "url" ? "/page or https://…" : undefined} />;
  }
}

/** Renders a group of schema fields (see shared/content.js). */
export function FieldGroup({ fields, value = {}, onChange }) {
  return fields.map((f) => (
    <div key={f.name}>
      <label className={labelCls}>{f.label}</label>
      {f.help ? <p className="mt-0.5 text-xs text-slate-500">{f.help}</p> : null}
      <FieldInput field={f} value={value[f.name]} onChange={(v) => onChange({ ...value, [f.name]: v })} />
    </div>
  ));
}
