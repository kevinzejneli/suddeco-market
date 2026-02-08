import React from 'react';
import CarouselBase from './CarouselBase';
import { createPageUrl } from '@/utils';

const professionals = [
  { title: 'Interior Designers', imageUrl: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=500&q=80', link: createPageUrl('Professionals', { category: 'interior_designers' }) },
  { title: 'Architects & Architectural Designers', imageUrl: 'https://images.unsplash.com/photo-1582233033529-f6a90a3c9a5b?w=500&q=80', link: createPageUrl('Professionals', { category: 'architects_building_designers' }) },
  { title: 'Kitchen Designers', imageUrl: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&q=80', link: createPageUrl('Professionals', { category: 'kitchen_designers' }) },
  { title: 'Design & Build', imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&q=80', link: createPageUrl('Professionals', { category: 'design_build_companies' }) },
  { title: 'Bathroom Designers', imageUrl: 'https://images.unsplash.com/photo-1586798094356-640b3c6339a5?w=500&q=80', link: createPageUrl('Professionals', { category: 'bathroom_designers' }) },
  { title: 'Home Builders', imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7185743?w=500&q=80', link: createPageUrl('Professionals', { category: 'builders' }) },
];

export default function BrowseProfessionalsNearYou() {
  return (
    <CarouselBase
      title="Browse Professionals Near You"
      items={professionals}
      viewAllLink={createPageUrl('Professionals')}
    />
  );
}