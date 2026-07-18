'use client';

import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';

export default function CertificationsList({ certifications, onRefresh }: { certifications: any[]; onRefresh: () => void }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setShowForm(!showForm)}
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        <Plus className="w-4 h-4" />
        Add Certification
      </button>

      <div className="grid grid-cols-3 gap-4">
        {certifications.map((cert) => (
          <div key={cert.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <img src={cert.image_url} alt={cert.title} className="w-full h-32 object-contain mb-2" />
            <h3 className="font-medium text-gray-900 text-sm">{cert.title}</h3>
            <div className="flex gap-2 mt-2">
              <button className="text-blue-600 hover:text-blue-700 text-xs">
                <Edit2 className="w-4 h-4" />
              </button>
              <button className="text-red-600 hover:text-red-700 text-xs">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
          <h3 className="font-medium text-gray-900">New Certification</h3>
          <input type="text" placeholder="Title" className="w-full px-3 py-2 border border-gray-300 rounded" />
          <input type="text" placeholder="Image URL" className="w-full px-3 py-2 border border-gray-300 rounded" />
          <input type="text" placeholder="Link (optional)" className="w-full px-3 py-2 border border-gray-300 rounded" />
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
