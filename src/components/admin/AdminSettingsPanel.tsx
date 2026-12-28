import { useEffect, useState } from 'react';
import { Upload } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { saveWebsiteSettings, uploadBrandingImageFile } from '../../lib/firestoreService';
import { parseFriendlyError } from '../../lib/firebase';
import { WebsiteSettings } from '../../types/platform';

export function AdminSettingsPanel({
  onNotify,
}: {
  onNotify: (msg: string, isError?: boolean) => void;
}) {
  const { settings, refreshSettings } = useAuth();
  const [form, setForm] = useState<WebsiteSettings>(settings);
  const [saving, setSaving] = useState(false);
  const [uploadingSlot, setUploadingSlot] = useState<string | null>(null);

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleImageUpload = async (
    slot: 'logoUrl' | 'heroPhotoUrl' | 'aboutPhotoUrl',
    file: File | undefined
  ) => {
    if (!file) return;
    setUploadingSlot(slot);
    try {
      const url = await uploadBrandingImageFile(file, slot);
      setForm((prev) => ({ ...prev, [slot]: url }));
      onNotify('Image uploaded. Click "Save Website Settings" to publish changes.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setUploadingSlot(null);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await saveWebsiteSettings(form);
      await refreshSettings();
      onNotify('Website settings saved and published live.');
    } catch (err) {
      onNotify(parseFriendlyError(err), true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form
      onSubmit={(e) => void handleSave(e)}
      className="edu-card rounded-2xl p-6 space-y-6"
    >
      <div>
        <h2 className="text-lg font-bold text-[#183153]">Website Settings &amp; Branding</h2>
        <p className="text-xs text-[#64748B]">
          Update teacher profile text, photographs, logo, WhatsApp number, and social media URLs without editing source code.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Website Name</label>
          <input
            type="text"
            value={form.siteName}
            onChange={(e) => setForm({ ...form, siteName: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Tagline</label>
          <input
            type="text"
            value={form.tagline}
            onChange={(e) => setForm({ ...form, tagline: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Teacher Name</label>
          <input
            type="text"
            value={form.teacherName}
            onChange={(e) => setForm({ ...form, teacherName: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Qualifications</label>
          <input
            type="text"
            value={form.qualifications}
            onChange={(e) => setForm({ ...form, qualifications: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">University</label>
          <input
            type="text"
            value={form.university}
            onChange={(e) => setForm({ ...form, university: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Official WhatsApp</label>
          <input
            type="text"
            value={form.whatsappNumber}
            onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm tabular-nums focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Facebook Profile URL</label>
          <input
            type="url"
            placeholder="https://facebook.com/..."
            value={form.facebookUrl}
            onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">TikTok Profile URL</label>
          <input
            type="url"
            placeholder="https://tiktok.com/@..."
            value={form.tiktokUrl}
            onChange={(e) => setForm({ ...form, tiktokUrl: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Sinhala Introduction</label>
          <textarea
            rows={4}
            value={form.aboutSinhala}
            onChange={(e) => setForm({ ...form, aboutSinhala: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm font-sinhala focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">English Introduction</label>
          <textarea
            rows={3}
            value={form.aboutEnglish}
            onChange={(e) => setForm({ ...form, aboutEnglish: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#183153] mb-1">Online Classes Overview</label>
          <textarea
            rows={2}
            value={form.onlineOverview}
            onChange={(e) => setForm({ ...form, onlineOverview: e.target.value })}
            className="w-full px-3 py-2 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-sm focus:border-[#2196D2] focus:outline-none"
          />
        </div>
      </div>

      {/* Student Login System Toggle */}
      <div className="p-4 rounded-xl bg-[#F0F9FF] border border-[#DDF2FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-[#183153]">Student Login System</p>
          <p className="text-xs text-[#64748B] mt-0.5">
            Currently <strong>{form.studentLoginEnabled ? 'ON' : 'OFF'}</strong>. When turned off, Student Login and the Student Portal are hidden across the public website while Admin login remains available.
          </p>
        </div>
        <label className="inline-flex items-center gap-2.5 cursor-pointer shrink-0 select-none">
          <input
            type="checkbox"
            checked={Boolean(form.studentLoginEnabled)}
            onChange={(e) => setForm({ ...form, studentLoginEnabled: e.target.checked })}
            className="w-4 h-4 accent-[#2196D2]"
          />
          <span className="text-xs font-semibold text-[#183153]">
            {form.studentLoginEnabled ? 'Enabled' : 'Disabled'}
          </span>
        </label>
      </div>

      {/* Branding Uploads */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t border-[#DDF2FF]">
        {(
          [
            { key: 'logoUrl', label: 'Official Logo' },
            { key: 'heroPhotoUrl', label: 'Hero Portrait (Photo 2)' },
            { key: 'aboutPhotoUrl', label: 'About Portrait (Photo 1)' },
          ] as const
        ).map(({ key, label }) => (
          <div key={key} className="space-y-2">
            <p className="text-xs font-semibold text-[#183153]">{label}</p>
            <input
              type="text"
              value={form[key]}
              onChange={(e) => setForm({ ...form, [key]: e.target.value })}
              className="w-full px-2.5 py-1.5 rounded-lg border border-[#DDF2FF] bg-[#F0F9FF]/40 focus:bg-white text-[#183153] text-xs font-mono focus:border-[#2196D2] focus:outline-none"
            />
            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#DDF2FF] bg-[#F0F9FF] text-xs font-semibold text-[#183153] cursor-pointer hover:bg-[#DDF2FF]/70 transition-colors">
              <Upload className="w-3.5 h-3.5 text-[#2196D2]" />
              {uploadingSlot === key ? 'Uploading...' : 'Replace Image'}
              <input
                type="file"
                accept="image/*"
                onChange={(e) => void handleImageUpload(key, e.target.files?.[0])}
                className="sr-only"
              />
            </label>
          </div>
        ))}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="px-6 py-2.5 rounded-xl btn-blue-gradient disabled:opacity-60 text-sm font-bold"
      >
        {saving ? 'Saving...' : 'Save Website Settings'}
      </button>
    </form>
  );
}
