import React from 'react';
import CarouselBase from './CarouselBase';
import { createPageUrl } from '@/utils';

const rooms = [
  { title: 'Kitchen', imageUrl: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80', link: createPageUrl('Gallery', { category: 'kitchen' }) },
  { title: 'Bathroom', imageUrl: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&q=80', link: createPageUrl('Gallery', { category: 'bathroom' }) },
  { title: 'Bedroom', imageUrl: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=500&q=80', link: createPageUrl('Gallery', { category: 'bedroom' }) },
  { title: 'Living Room', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80', link: createPageUrl('Gallery', { category: 'living_room' }) },
  { title: 'Dining Room', imageUrl: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=500&q=80', link: createPageUrl('Gallery', { category: 'dining_room' }) },
  { title: 'Garden', imageUrl: 'https://images.unsplash.com/photo-1558904541-efa843a96f01?w=500&q=80', link: createPageUrl('Gallery', { category: 'garden' }) },
  { title: 'Home Office', imageUrl: 'https://images.unsplash.com/photo-1593062637248-1a5a0445a639?w=500&q=80', link: createPageUrl('Gallery', { category: 'home_office' }) },
];

export default function BrowseIdeasByRoom() {
  return (
    <CarouselBase
      title="Browse Ideas by Room"
      items={rooms}
      viewAllLink={createPageUrl('Gallery')}
    />
  );
}
