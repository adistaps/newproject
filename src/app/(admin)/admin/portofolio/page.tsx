'use client';

import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export default function PortofolioPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminLayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Portofolio Global</h1>
          <p className="text-gray-600 mt-2">Manage global portfolio items used in About Us page</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          Add Portfolio Item
        </button>

        {showForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <h2 className="font-bold text-gray-900">Add Portfolio Item</h2>
            <input type="text" placeholder="Title" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Image URL" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Select Category</option>
              <option>Data Center</option>
              <option>Renewable Energy</option>
              <option>EV Charger</option>
            </select>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
              <button onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded">Cancel</button>
            </div>
          </div>
        )}

        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No portfolio items added yet</p>
        </div>
      </div>
    </AdminLayoutWrapper>
  );
}
