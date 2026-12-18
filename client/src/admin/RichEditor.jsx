import { useEffect, useState } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { MediaPicker } from "./MediaPicker.jsx";

function ToolButton({ active, onClick, children, label }) {
  return (
    <button type="button" title={label} aria-label={label} aria-pressed={active} onMouseDown={(e) => e.preventDefault()} onClick={onClick} className={`min-w-8 rounded px-2 py-1 text-sm ${active ? "bg-slate-800 text-white" : "text-slate-700 hover:bg-slate-200"}`}>
      {children}
    </button>
  );
}

/** Word-processor style editor. Stores HTML (sanitised again on the server). */
export function RichEditor({ value, onChange, minHeight = 220 }) {
  const [picker, setPicker] = useState(false);
  const editor = useEditor({
    extensions: [StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false, autolink: true } }), Image],
    content: value || "",
    onUpdate: ({ editor: ed }) => onChange(ed.isEmpty ? "" : ed.getHTML()),
    editorProps: { attributes: { class: "rich focus:outline-none px-4 py-3", style: `min-height:${minHeight}px` } },
  });

  // Load new content when switching documents (but not while typing).
  useEffect(() => {
    if (editor && !editor.isFocused && (value || "") !== editor.getHTML() && !(editor.isEmpty && !value)) {
      editor.commands.setContent(value || "", { emitUpdate: false });
    }
  }, [value, editor]);

  const s = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      e
        ? {
            bold: e.isActive("bold"), italic: e.isActive("italic"), h2: e.isActive("heading", { level: 2 }), h3: e.isActive("heading", { level: 3 }),
            ul: e.isActive("bulletList"), ol: e.isActive("orderedList"), quote: e.isActive("blockquote"), link: e.isActive("link"),
          }
        : {},
  });
  if (!editor) return null;
  const c = () => editor.chain().focus();

  function setLink() {
    const prev = editor.getAttributes("link").href || "";
    const url = window.prompt("Link address (leave empty to remove):", prev);
    if (url === null) return;
    if (!url) return c().unsetLink().run();
    c().extendMarkRange("link").setLink({ href: url, target: /^https?:/.test(url) ? "_blank" : null }).run();
  }

  return (
    <div className="mt-1 overflow-hidden rounded-md border border-slate-300 bg-white">
      <div className="flex flex-wrap gap-0.5 border-b border-slate-200 bg-slate-50 p-1">
        <ToolButton label="Bold" active={s.bold} onClick={() => c().toggleBold().run()}><b>B</b></ToolButton>
        <ToolButton label="Italic" active={s.italic} onClick={() => c().toggleItalic().run()}><i>I</i></ToolButton>
        <ToolButton label="Heading" active={s.h2} onClick={() => c().toggleHeading({ level: 2 }).run()}>H2</ToolButton>
        <ToolButton label="Sub-heading" active={s.h3} onClick={() => c().toggleHeading({ level: 3 }).run()}>H3</ToolButton>
        <ToolButton label="Bullet list" active={s.ul} onClick={() => c().toggleBulletList().run()}>• List</ToolButton>
        <ToolButton label="Numbered list" active={s.ol} onClick={() => c().toggleOrderedList().run()}>1. List</ToolButton>
        <ToolButton label="Quote" active={s.quote} onClick={() => c().toggleBlockquote().run()}>❝</ToolButton>
        <ToolButton label="Link" active={s.link} onClick={setLink}>🔗 Link</ToolButton>
        <ToolButton label="Insert image" onClick={() => setPicker(true)}>🖼 Image</ToolButton>
        <ToolButton label="Divider" onClick={() => c().setHorizontalRule().run()}>―</ToolButton>
        <ToolButton label="Undo" onClick={() => c().undo().run()}>↶</ToolButton>
        <ToolButton label="Redo" onClick={() => c().redo().run()}>↷</ToolButton>
      </div>
      <EditorContent editor={editor} />
      {picker ? (
        <MediaPicker onClose={() => setPicker(false)} onSelect={([m]) => { c().setImage({ src: m.url }).run(); setPicker(false); }} />
      ) : null}
    </div>
  );
}
