import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

const STORAGE = "budget-tracker-notes-v1";

export default function Notes() {
  const [text, setText] = useState<string>("");
  const [savedAt, setSavedAt] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) setText(raw);
    } catch {}
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE, text);
        setSavedAt(new Date().toISOString());
      } catch {}
    }, 700);
    return () => clearTimeout(t);
  }, [text]);

  function clearNotes() {
    if (!confirm("Clear all notes?")) return;
    setText("");
    try {
      localStorage.removeItem(STORAGE);
      setSavedAt(null);
    } catch {}
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="rounded-2xl border bg-white p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Notepad</h2>
          <div className="text-sm text-foreground/60">{savedAt ? `Saved ${new Date(savedAt).toLocaleString()}` : "Not saved yet"}</div>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write your notes here..."
          className="w-full min-h-[320px] border rounded-md p-4 text-sm resize-vertical focus:outline-none"
        />

        <div className="flex items-center justify-between">
          <div className="text-sm text-foreground/60">{text.length} characters</div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={clearNotes} className="rounded-xl">
              Clear
            </Button>
            <Button onClick={() => { try { localStorage.setItem(STORAGE, text); setSavedAt(new Date().toISOString()); } catch {} }} className="rounded-xl bg-brand-blue text-white">
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
