'use client';

import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { Plus } from 'lucide-react';
import { useState } from 'react';

export default function TestimoniPage() {
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminLayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Testimonial</h1>
          <p className="text-gray-600 mt-2">Manage customer testimonials</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          New Testimonial
        </button>

        {showForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <h2 className="font-bold text-gray-900">Add New Testimonial</h2>
            <input type="text" placeholder="Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Role/Company" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <textarea placeholder="Quote" rows={4} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Photo URL" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option value="all">All Pages</option>
              <option value="homepage">Homepage</option>
              <option value="kontak">Kontak</option>
            </select>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
              <button onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded">Cancel</button>
            </div>
          </div>
        )}

        <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
          <p className="text-gray-500">No testimonials yet</p>
        </div>
      </div>
    </AdminLayoutWrapper>
  );
}
