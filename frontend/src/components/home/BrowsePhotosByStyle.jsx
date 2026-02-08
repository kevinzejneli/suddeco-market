import React from 'react';
import CarouselBase from './CarouselBase';
import { createPageUrl } from '@/utils';

const styles = [
  { title: 'Contemporary', imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80', link: createPageUrl('Gallery', { style: 'contemporary' }) },
  { title: 'Modern', imageUrl: 'https://images.unsplash.com/photo-1554995207-c18c203602cb?w=500&q=80', link: createPageUrl('Gallery', { style: 'modern' }) },
  { title: 'Eclectic', imageUrl: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&q=80', link: createPageUrl('Gallery', { style: 'eclectic' }) },
  { title: 'Rustic', imageUrl: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=500&q=80', link: createPageUrl('Gallery', { style: 'rustic' }) },
  { title: 'Scandinavian', imageUrl: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?w=500&q=80', link: createPageUrl('Gallery', { style: 'scandinavian' }) },
  { title: 'Industrial', imageUrl: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&q=80', link: createPageUrl('Gallery', { style: 'industrial' }) },
];

export default function BrowsePhotosByStyle() {
  return (
    <CarouselBase
      title="Browse Photos by Style"
      items={styles}
      viewAllLink={createPageUrl('Gallery')}
    />
  );
}