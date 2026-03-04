'use client';

import { useState } from 'react';

interface TabItem {
    id: string;
    label: string;
    content: React.ReactNode;
    icon?: React.ReactNode;
}

interface TabsProps {
    items: TabItem[];
    defaultTab?: string;
}

export function Tabs({ items, defaultTab }: TabsProps) {
    const [activeTab, setActiveTab] = useState(defaultTab || items[0]?.id);

    return (
        <div className="bg-white rounded-lg shadow-lg">
            {/* Tab Headers */}
            <div className="border-b flex gap-0">
                {items.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`flex items-center gap-2 px-6 py-4 font-semibold border-b-2 transition ${activeTab === item.id
                                ? 'border-primary text-primary'
                                : 'border-transparent text-gray-600 hover:text-primary'
                            }`}
                    >
                        {item.icon}
                        {item.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <div className="p-6">
                {items.find((item) => item.id === activeTab)?.content}
            </div>
        </div>
    );
}