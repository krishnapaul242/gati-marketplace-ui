import React, { useState } from 'react';
import { cn } from '@gati/utils';

export interface Tab {
  id: string;
  label: string;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  onChange?: (tabId: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({ tabs, defaultTab, onChange, className }) => {
  const [activeTab, setActiveTab] = useState(defaultTab || tabs[0]?.id);
  
  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    onChange?.(tabId);
  };
  
  const activeTabContent = tabs.find(tab => tab.id === activeTab)?.content;
  
  return (
    <div className={cn('w-full', className)}>
      <div className="border-b border-line">
        <div className="flex gap-24">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={cn(
                'px-16 py-12 text-body-sm font-medium transition-all duration-200 border-b-2',
                activeTab === tab.id
                  ? 'border-gati-primary text-gati-primary'
                  : 'border-transparent text-neutral-600 hover:text-neutral-900 hover:border-neutral-300'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="py-24">
        {activeTabContent}
      </div>
    </div>
  );
};
