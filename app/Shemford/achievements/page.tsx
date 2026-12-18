"use client";
import { useState, useEffect } from "react";
import { Edit2, Trash2, X, Check } from "lucide-react";
import { ImageUploader, MultiImageUploader } from "@/components/admin/ImageUploader";

/* ── Color themes ── */
export const SCHEMES = [
  { label: "Ocean Blue",  css: "linear-gradient(135deg,#2563eb,#4338ca)", hex: "#2563eb" },
  { label: "Purple Rose", css: "linear-gradient(135deg,#9333ea,#db2777)", hex: "#9333ea" },
  { label: "Sunset",      css: "linear-gradient(135deg,#f59e0b,#ea580c)", hex: "#f59e0b" },
  { label: "Emerald",     css: "linear-gradient(135deg,#10b981,#0d9488)", hex: "#10b981" },
  { label: "Rose",        css: "linear-gradient(135deg,#f43f5e,#ec4899)", hex: "#f43f5e" },
  { label: "Cyan",        css: "linear-gradient(135deg,#06b6d4,#2563eb)", hex: "#06b6d4" },
];

function SchemePicker({ value, onChange }: { value: string; onChange: (css: string) => void }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Color Theme</label>
      <div className="flex gap-3 flex-wrap">
        {SCHEMES.map((s) => (
          <button
            key={s.label}
            type="button"
            title={s.label}
            onClick={() => onChange(s.css)}
            className={`w-10 h-10 rounded-full border-4 transition-transform hover:scale-110 ${value === s.css ? 'border-gray-900 dark:border-white scale-110' : 'border-transparent'}`}
            style={{ background: s.css }}
          />
        ))}
      </div>
    </div>
  );
}

/* ── Types ── */
type Achievement = {
  _id: string;
  title: string;
  description: string;
  details: string;
  image: string;
  images: string[];
  icon: string;
  gradient: string;
  color: string;
};

type FormData = Omit<Achievement, "_id">;
const emptyForm: FormData = { title: "", description: "", details: "", image: "", images: [], icon: "", gradient: SCHEMES[0].css, color: SCHEMES[0].hex };

/* ── Page ── */
export default function AchievementsAdminPage() {
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [form, setForm] = useState<FormData>(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Achievement | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => { fetchAchievements(); }, []);

  async function fetchAchievements() {
    try { const res = await fetch("/api/achievements"); setAchievements(await res.json()); }
    catch (e) { console.error(e); }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault(); setLoading(true);
    try {
      const res = await fetch("/api/achievements", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      if (!res.ok) throw new Error("Failed");
      alert("Achievement added!"); setForm(emptyForm); await fetchAchievements();
    } catch (err) { alert("Error: " + err); } finally { setLoading(false); }
  }

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault(); if (!editForm) return; setLoading(true);
    try {
      const res = await fetch(`/api/achievements/${editForm._id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(editForm) });
      if (!res.ok) throw new Error("Failed");
      alert("Updated!"); setEditingId(null); setEditForm(null); await fetchAchievements();
    } catch (err) { alert("Error: " + err); } finally { setLoading(false); }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this achievement?")) return; setLoading(true);
    try {
      const res = await fetch(`/api/achievements/${id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      alert("Deleted!"); await fetchAchievements();
    } catch (err) { alert("Error: " + err); } finally { setLoading(false); }
  }

  const inputCls = "border border-gray-300 dark:border-gray-600 p-3 rounded-sm w-full focus:outline-hidden focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white";
  const labelCls = "block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">🏆 Achievements Management</h1>

        {/* ── Add Form ── */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Add New Achievement</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Title <span className="text-red-500">*</span></label>
                <input type="text" placeholder="e.g. Best Teacher's Award 2024" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className={inputCls} required />
              </div>
              <div>
                <label className={labelCls}>Icon</label>
                <select value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className={inputCls}>
                  <option value="">Select icon…</option>
                  <option value="Trophy">🏆 Trophy</option>
                  <option value="Award">🥇 Award</option>
                  <option value="Star">⭐ Star</option>
                  <option value="Sparkles">✨ Sparkles</option>
                  <option value="Medal">🏅 Medal</option>
                </select>
              </div>
            </div>

            <div>
              <label className={labelCls}>Short Description <span className="text-red-500">*</span></label>
              <textarea placeholder="One-line summary shown on the card" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={inputCls} rows={2} required />
            </div>

            <div>
              <label className={labelCls}>Full Details <span className="text-red-500">*</span></label>
              <textarea placeholder="Detailed description shown in the popup" value={form.details} onChange={(e) => setForm({ ...form, details: e.target.value })} className={inputCls} rows={4} required />
            </div>

            <div>
              <label className={labelCls}>Cover Image <span className="text-red-500">*</span></label>
              <ImageUploader value={form.image} onChange={(url) => setForm({ ...form, image: url })} />
            </div>

            <div>
              <label className={labelCls}>Additional Photos</label>
              <MultiImageUploader values={form.images} onChange={(urls) => setForm({ ...form, images: urls })} />
            </div>

            <SchemePicker
              value={form.gradient}
              onChange={(css) => { const s = SCHEMES.find(s => s.css === css)!; setForm({ ...form, gradient: css, color: s.hex }); }}
            />

            <button type="submit" disabled={loading || !form.image}
              className="w-full bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold px-6 py-3 rounded transition">
              {loading ? "Adding..." : "✚ Add Achievement"}
            </button>
          </form>
        </div>

        {/* ── List ── */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">All Achievements ({achievements.length})</h2>
          {achievements.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No achievements yet. Add one above!</p>
          ) : (
            <div className="space-y-4">
              {achievements.map((ach) => {
                const allPhotos = [ach.image, ...(ach.images || [])].filter(Boolean);
                return (
                  <div key={ach._id} className="border border-gray-300 dark:border-gray-600 p-4 rounded-lg hover:shadow-md transition dark:bg-gray-700">
                    <div className="flex justify-between items-start gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {ach.gradient && <span className="inline-block w-4 h-4 rounded-full shrink-0" style={{ background: ach.gradient }} />}
                          <h3 className="font-bold text-lg text-gray-900 dark:text-white truncate">{ach.title}</h3>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{ach.description}</p>
                        {allPhotos.length > 0 && (
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {allPhotos.map((url, i) => (
                              <img key={i} src={url} alt="" className="w-14 h-10 rounded object-cover border border-gray-200 dark:border-gray-600" />
                            ))}
                          </div>
                        )}
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <button onClick={() => { setEditingId(ach._id); setEditForm({ ...ach, images: ach.images || [] }); }} className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded transition" title="Edit"><Edit2 className="w-4 h-4" /></button>
                        <button onClick={() => handleDelete(ach._id)} disabled={loading} className="bg-red-500 hover:bg-red-600 disabled:bg-red-300 text-white p-2 rounded transition" title="Delete"><Trash2 className="w-4 h-4" /></button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* ── Edit Modal ── */}
        {editingId && editForm && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white dark:bg-gray-800 p-6 border-b border-gray-300 dark:border-gray-600 flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Achievement</h2>
                <button onClick={() => { setEditingId(null); setEditForm(null); }} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded transition">
                  <X className="w-6 h-6 text-gray-600 dark:text-gray-400" />
                </button>
              </div>
              <form onSubmit={handleUpdate} className="p-6 space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><label className={labelCls}>Title</label><input type="text" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} className={inputCls} required /></div>
                  <div>
                    <label className={labelCls}>Icon</label>
                    <select value={editForm.icon} onChange={(e) => setEditForm({ ...editForm, icon: e.target.value })} className={inputCls}>
                      <option value="">Select icon…</option>
                      <option value="Trophy">🏆 Trophy</option>
                      <option value="Award">🥇 Award</option>
                      <option value="Star">⭐ Star</option>
                      <option value="Sparkles">✨ Sparkles</option>
                      <option value="Medal">🏅 Medal</option>
                    </select>
                  </div>
                </div>
                <div><label className={labelCls}>Short Description</label><textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className={inputCls} rows={2} required /></div>
                <div><label className={labelCls}>Full Details</label><textarea value={editForm.details} onChange={(e) => setEditForm({ ...editForm, details: e.target.value })} className={inputCls} rows={4} required /></div>
                <div><label className={labelCls}>Cover Image</label><ImageUploader value={editForm.image} onChange={(url) => setEditForm({ ...editForm, image: url })} /></div>
                <div><label className={labelCls}>Additional Photos</label><MultiImageUploader values={editForm.images || []} onChange={(urls) => setEditForm({ ...editForm, images: urls })} /></div>
                <SchemePicker
                  value={editForm.gradient}
                  onChange={(css) => { const s = SCHEMES.find(s => s.css === css)!; setEditForm({ ...editForm, gradient: css, color: s.hex }); }}
                />
                <div className="flex gap-4 pt-2">
                  <button type="submit" disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold px-6 py-3 rounded transition flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" />{loading ? "Saving..." : "Save Changes"}
                  </button>
                  <button type="button" onClick={() => { setEditingId(null); setEditForm(null); }} className="flex-1 bg-gray-400 hover:bg-gray-500 text-white font-bold px-6 py-3 rounded transition">Cancel</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
