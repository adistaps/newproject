'use client';

import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';

export default function ArtikelPage() {
  const [articles, setArticles] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);

  return (
    <AdminLayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Artikel</h1>
          <p className="text-gray-600 mt-2">Manage blog articles and news</p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          <Plus className="w-4 h-4" />
          New Article
        </button>

        {showForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <h2 className="font-bold text-gray-900">Add New Article</h2>
            <input type="text" placeholder="Title" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Slug" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <textarea placeholder="Excerpt" rows={3} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <textarea placeholder="Content (HTML/Rich Text)" rows={8} className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Cover Image URL" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Select Category</option>
            </select>
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Draft</option>
              <option>Published</option>
            </select>
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
              <button onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded">Cancel</button>
            </div>
          </div>
        )}

        {articles.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-500">No articles yet. Create your first article!</p>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Title</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Category</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Status</th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y" />
            </table>
          </div>
        )}
      </div>
    </AdminLayoutWrapper>
  );
}
