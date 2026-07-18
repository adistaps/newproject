'use client';

import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { getSolutionProduct, getProductIndustryPages, getPageClientLogos, getPagePortfolioItems, getPageDownloads, getProductCardPlacements } from '@/lib/queries/adminSolusi';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Loader2, ExternalLink, Plus, Trash2 } from 'lucide-react';

export default function SolutiSectionsPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;

  const [product, setProduct] = useState<any>(null);
  const [industryPages, setIndustryPages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'logos' | 'portfolio' | 'downloads' | 'cards'>('logos');
  const [selectedPage, setSelectedPage] = useState<{ type: 'product' | 'industry'; id: string; name: string } | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const prod = await getSolutionProduct(slug);
        if (!prod) {
          router.push('/admin/solusi');
          return;
        }

        setProduct(prod);
        setSelectedPage({ type: 'product', id: prod.id, name: prod.name });

        if (prod.has_industry_pages) {
          const pages = await getProductIndustryPages(prod.id);
          setIndustryPages(pages);
        }
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, [slug, router]);

  if (loading) {
    return (
      <AdminLayoutWrapper>
        <div className="flex items-center justify-center py-12">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
        </div>
      </AdminLayoutWrapper>
    );
  }

  if (!product) {
    return (
      <AdminLayoutWrapper>
        <div className="text-center py-12">
          <p className="text-gray-500">Product not found</p>
        </div>
      </AdminLayoutWrapper>
    );
  }

  const tabs = [
    { id: 'logos' as const, label: 'Logo Klien' },
    { id: 'portfolio' as const, label: 'Portofolio' },
    { id: 'downloads' as const, label: 'Downloads' },
    { id: 'cards' as const, label: 'Product Cards' },
  ];

  const allPages = [
    { type: 'product' as const, id: product.id, name: product.name },
    ...industryPages.map(p => ({ type: 'industry_page' as const, id: p.id, name: p.name })),
  ];

  return (
    <AdminLayoutWrapper>
      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{product.name} - Sections</h1>
              <p className="text-gray-600 mt-2">Manage page sections and content</p>
            </div>
            <a
              href={`/${product.category_id}/${product.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <ExternalLink className="w-4 h-4" />
              View on Site
            </a>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">Select Page to Edit</label>
          <select
            value={selectedPage?.id || ''}
            onChange={(e) => {
              const page = allPages.find(p => p.id === e.target.value);
              if (page) setSelectedPage(page);
            }}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {allPages.map((page) => (
              <option key={page.id} value={page.id}>
                {page.name}
              </option>
            ))}
          </select>
        </div>

        <div className="border-b border-gray-200">
          <div className="flex gap-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 font-medium border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-blue-600 text-blue-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {selectedPage && (
          <div className="space-y-4">
            <button
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              <Plus className="w-4 h-4" />
              Add {tabs.find(t => t.id === activeTab)?.label}
            </button>

            <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
              <p className="text-gray-500">No items added yet for this section</p>
            </div>
          </div>
        )}
      </div>
    </AdminLayoutWrapper>
  );
}
