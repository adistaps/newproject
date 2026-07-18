'use client';

import { Plus, Trash2, Edit2 } from 'lucide-react';
import { useState } from 'react';

export default function StatCountersList({ counters, onRefresh }: { counters: any[]; onRefresh: () => void }) {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="space-y-4">
      <button
        onClick={() => setShowForm(!showForm)}
        className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        <Plus className="w-4 h-4" />
        Add Stat Counter
      </button>

      <div className="space-y-3">
        {counters.map((counter) => (
          <div key={counter.id} className="bg-white border border-gray-200 rounded-lg p-4 flex justify-between items-center">
            <div>
              <h3 className="font-medium text-gray-900">{counter.label}</h3>
              <p className="text-sm text-gray-600 text-xl font-bold">{counter.value}</p>
            </div>
            <div className="flex gap-2">
              <button className="text-blue-600 hover:text-blue-700">
                <Edit2 className="w-4 h-4" />
              </button>
              <button className="text-red-600 hover:text-red-700">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-4">
          <h3 className="font-medium text-gray-900">New Stat Counter</h3>
          <input type="text" placeholder="Label" className="w-full px-3 py-2 border border-gray-300 rounded" />
          <input type="text" placeholder="Value" className="w-full px-3 py-2 border border-gray-300 rounded" />
          <div className="flex gap-2">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">Save</button>
            <button onClick={() => setShowForm(false)} className="bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
