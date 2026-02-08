import React from 'react';
import { Card } from '@/components/ui/card';
import { MessageSquare, Users, UserCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const items = [
  {
    title: 'Speak with Concierge',
    icon: MessageSquare,
    imageUrl: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=500&q=80',
    link: createPageUrl('Messages'),
  },
  {
    title: 'Browse Pros',
    icon: Users,
    imageUrl: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=500&q=80',
    link: createPageUrl('Professionals'),
  },
  {
    title: 'Suggest Pros For Me',
    icon: UserCheck,
    imageUrl: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=500&q=80',
    link: createPageUrl('ProjectForm'),
  },
];

export default function WhatYouCanDo() {
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">Here's what you can do on Suddeco</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {items.map((item) => (
          <Card
            key={item.title}
            className="group relative overflow-hidden rounded-lg cursor-pointer"
            onClick={() => navigate(item.link)}
          >
            <img src={item.imageUrl} alt={item.title} className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"/>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-0 left-0 p-6">
              <div className="flex items-center gap-3">
                <item.icon className="w-6 h-6 text-white" />
                <h3 className="text-xl font-semibold text-white">{item.title}</h3>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
