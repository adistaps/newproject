import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { getSupabaseClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/utils';
import { BarChart3, FileText, Mail, Package } from 'lucide-react';

async function getDashboardStats() {
  if (!isSupabaseConfigured()) {
    return {
      totalLeads: 0,
      newLeads: 0,
      publishedArticles: 0,
      productCards: 0,
    };
  }

  const supabase = await getSupabaseClient();

  const [leadsResult, articlesResult, productsResult] = await Promise.all([
    supabase.from('form_submissions').select('id, status'),
    supabase.from('articles').select('id, status').eq('status', 'published'),
    supabase.from('product_cards').select('id'),
  ]);

  const newLeads = leadsResult.data?.filter(l => l.status === 'new').length || 0;
  const totalLeads = leadsResult.data?.length || 0;
  const publishedArticles = articlesResult.data?.length || 0;
  const productCards = productsResult.data?.length || 0;

  return {
    totalLeads,
    newLeads,
    publishedArticles,
    productCards,
  };
}

export default async function DashboardPage() {
  const stats = await getDashboardStats();

  const statCards = [
    {
      label: 'New Leads',
      value: stats.newLeads.toString(),
      icon: Mail,
      color: 'bg-red-50 text-red-600',
    },
    {
      label: 'Total Leads',
      value: stats.totalLeads.toString(),
      icon: BarChart3,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      label: 'Published Articles',
      value: stats.publishedArticles.toString(),
      icon: FileText,
      color: 'bg-green-50 text-green-600',
    },
    {
      label: 'Product Cards',
      value: stats.productCards.toString(),
      icon: Package,
      color: 'bg-purple-50 text-purple-600',
    },
  ];

  return (
    <AdminLayoutWrapper>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to Prolink Admin Panel</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {statCards.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-white rounded-lg shadow p-6">
                <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <p className="text-blue-900">
            <strong>Quick Note:</strong> To get started, begin with managing homepage content, then product cards, and finally page sections for specific products.
          </p>
        </div>
      </div>
    </AdminLayoutWrapper>
  );
}
