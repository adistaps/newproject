'use client';

import { useState, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

const contentKeys = [
  { key: 'visi', label: 'Visi Perusahaan' },
  { key: 'misi', label: 'Misi Perusahaan' },
  { key: 'profil_perusahaan', label: 'Profil Perusahaan' },
];

export default function SiteContentEditor({ onRefresh }: { onRefresh: () => void }) {
  const [content, setContent] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadContent() {
      try {
        // Initialize empty content for all keys
        const initialContent: Record<string, string> = {};
        contentKeys.forEach(({ key }) => {
          initialContent[key] = '';
        });
        setContent(initialContent);
      } catch (error) {
        console.error('Error loading content:', error);
      } finally {
        setLoading(false);
      }
    }

    loadContent();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      // Save logic will be implemented
      console.log('Saving content:', content);
    } catch (error) {
      console.error('Error saving:', error);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loader2 className="w-8 h-8 animate-spin" />;
  }

  return (
    <div className="space-y-6">
      {contentKeys.map(({ key, label }) => (
        <div key={key} className="bg-white border border-gray-200 rounded-lg p-6">
          <label htmlFor={key} className="block text-sm font-medium text-gray-700 mb-2">
            {label}
          </label>
          <textarea
            id={key}
            value={content[key] || ''}
            onChange={(e) => setContent({ ...content, [key]: e.target.value })}
            rows={6}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      ))}

      <button
        onClick={handleSave}
        disabled={saving}
        className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50 transition"
      >
        {saving ? 'Saving...' : 'Save All'}
      </button>
    </div>
  );
}
