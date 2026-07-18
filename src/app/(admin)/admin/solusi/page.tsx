'use client';

import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { getSolutionStructure } from '@/lib/queries/adminSolusi';
import { useEffect, useState } from 'react';
import { Loader2, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function SolusiPage() {
  const [structure, setStructure] = useState<{ categories: any[]; products: any[] }>({ categories: [], products: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getSolutionStructure();
        setStructure(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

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
          <h1 className="text-3xl font-bold text-gray-900">Solusi Management</h1>
          <p className="text-gray-600 mt-2">Manage product solutions and page sections</p>
        </div>

        {structure.categories.map((category) => {
          const categoryProducts = structure.products.filter(p => p.category_id === category.id);
          return (
            <div key={category.id}>
              <h2 className="text-xl font-bold text-gray-900 mb-4">{category.name}</h2>
              <div className="space-y-2">
                {categoryProducts.map((product) => (
                  <Link
                    key={product.id}
                    href={`/admin/solusi/${product.slug}/sections`}
                    className="flex items-center justify-between bg-white border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition"
                  >
                    <div>
                      <h3 className="font-medium text-gray-900">{product.name}</h3>
                      <p className="text-sm text-gray-600">Slug: {product.slug}</p>
                      {product.has_industry_pages && (
                        <p className="text-sm text-blue-600">Has industry pages</p>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400" />
                  </Link>
                ))}
              </div>
            </div>
          );
        })}

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <p className="text-blue-900 text-sm">
            <strong>Note:</strong> Product categories and products are managed by developers. To add new sections to a product, click on the product above.
          </p>
        </div>
      </div>
    </AdminLayoutWrapper>
  );
}
