'use client';

import { useEffect, useState } from 'react';
import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { getProductCards } from '@/lib/queries/adminProductCards';
import { Loader2, Plus, Trash2, Edit2 } from 'lucide-react';

export default function ProductCardsPage() {
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    async function loadCards() {
      try {
        const data = await getProductCards();
        setCards(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }

    loadCards();
  }, []);

  const filteredCards = cards.filter(card =>
    card.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return (
      <AdminLayoutWrapper>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      </AdminLayoutWrapper>
    );
  }

  return (
    <AdminLayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Product Cards</h1>
          <p className="text-gray-600 mt-2">Manage reusable product specification cards</p>
        </div>

        <div className="flex gap-4">
          <input
            type="text"
            placeholder="Search product cards..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus className="w-4 h-4" />
            New Card
          </button>
        </div>

        {showForm && (
          <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
            <h2 className="font-bold text-gray-900">Add Product Card</h2>
            <input type="text" placeholder="Product Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Series Name" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg">
              <option>Form Factor</option>
              <option value="tower">Tower</option>
              <option value="rack">Rack</option>
              <option value="tower-rack">Tower-Rack</option>
            </select>
            <input type="text" placeholder="Capacity Range" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="number" placeholder="Capacity VA" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Image URL" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <input type="text" placeholder="Datasheet URL (optional)" className="w-full px-4 py-2 border border-gray-300 rounded-lg" />
            <div className="flex gap-2">
              <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
              <button onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded">Cancel</button>
            </div>
          </div>
        )}

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Product Name</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Series</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Capacity</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-700">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredCards.map((card) => (
                <tr key={card.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm text-gray-900">{card.name}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{card.series_name || '-'}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{card.capacity_range || '-'}</td>
                  <td className="px-6 py-3 text-sm flex gap-2">
                    <button className="text-blue-600 hover:text-blue-700">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="text-red-600 hover:text-red-700">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayoutWrapper>
  );
}
