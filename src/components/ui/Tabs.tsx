'use client';

import { ReactNode, useState } from 'react';

interface TabsProps {
  children: ReactNode;
}

interface TabsListProps {
  children: ReactNode;
}

interface TabsTriggerProps {
  value: string;
  children: ReactNode;
  onClick?: () => void;
}

interface TabsContentProps {
  value: string;
  children: ReactNode;
}

interface TabsContextType {
  activeTab: string;
  setActiveTab: (value: string) => void;
}

import { createContext, useContext } from 'react';

const TabsContext = createContext<TabsContextType | undefined>(undefined);

export function Tabs({ children }: TabsProps) {
  const [activeTab, setActiveTab] = useState('');

  return (
    <TabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children }: TabsListProps) {
  return (
    <div className="flex flex-wrap gap-2 border-b border-gray-200 mb-6">
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, onClick }: TabsTriggerProps) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsTrigger must be used within Tabs');

  const { activeTab, setActiveTab } = context;
  const isActive = activeTab === value;

  return (
    <button
      onClick={() => {
        setActiveTab(value);
        onClick?.();
      }}
      className={`px-4 py-2 font-semibold transition-all ${
        isActive
          ? 'text-prolink-blue border-b-2 border-prolink-blue'
          : 'text-gray-700 border-b-2 border-transparent hover:text-prolink-blue'
      }`}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children }: TabsContentProps) {
  const context = useContext(TabsContext);
  if (!context) throw new Error('TabsContent must be used within Tabs');

  const { activeTab } = context;

  if (activeTab !== value) return null;

  return <div>{children}</div>;
}
