'use client';

import { useEffect, useState } from 'react';
import { AdminLayoutWrapper } from '@/app/(admin)/_components/AdminLayoutWrapper';
import { getHeroSlides, getCertifications, getStatCounters, getSiteContent } from '@/lib/queries/adminHomepage';
import { Loader2, Plus } from 'lucide-react';
import HeroSlidesList from './_components/HeroSlidesList';
import CertificationsList from './_components/CertificationsList';
import StatCountersList from './_components/StatCountersList';
import SiteContentEditor from './_components/SiteContentEditor';

export default function HomepagePage() {
  const [heroSlides, setHeroSlides] = useState<any[]>([]);
  const [certifications, setCertifications] = useState<any[]>([]);
  const [statCounters, setStatCounters] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'hero' | 'stats' | 'cert' | 'content'>('hero');

  useEffect(() => {
    async function loadData() {
      try {
        const [slides, certs, stats] = await Promise.all([
          getHeroSlides(),
          getCertifications(),
          getStatCounters('homepage'),
        ]);
        setHeroSlides(slides);
        setCertifications(certs);
        setStatCounters(stats);
      } catch (error) {
        console.error('Error loading data:', error);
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

  const tabs = [
    { id: 'hero' as const, label: 'Hero Slider' },
    { id: 'stats' as const, label: 'Stat Counters' },
    { id: 'cert' as const, label: 'Certifications' },
    { id: 'content' as const, label: 'Site Content' },
  ];

  return (
    <AdminLayoutWrapper>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Homepage Management</h1>
          <p className="text-gray-600 mt-2">Manage all homepage content sections</p>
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

        {activeTab === 'hero' && <HeroSlidesList slides={heroSlides} onRefresh={() => {}} />}
        {activeTab === 'stats' && <StatCountersList counters={statCounters} onRefresh={() => {}} />}
        {activeTab === 'cert' && <CertificationsList certifications={certifications} onRefresh={() => {}} />}
        {activeTab === 'content' && <SiteContentEditor onRefresh={() => {}} />}
      </div>
    </AdminLayoutWrapper>
  );
}
