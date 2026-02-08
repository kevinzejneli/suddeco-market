import React from 'react';
import CarouselBase from './CarouselBase';
import { createPageUrl } from '@/utils';

const items = [
  { title: 'Home Renovation', imageUrl: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=500&q=80', link: createPageUrl('ProjectForm', { project_type: 'renovation' }) },
  { title: 'Interior Design', imageUrl: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=500&q=80', link: createPageUrl('ProjectForm', { project_type: 'interior_design' }) },
  { title: 'House Extensions', imageUrl: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=500&q=80', link: createPageUrl('ProjectForm', { project_type: 'extension' }) },
  { title: 'Kitchen Design', imageUrl: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=500&q=80', link: createPageUrl('ProjectForm', { project_type: 'kitchen' }) },
  { title: 'Garden Design', imageUrl: 'https://images.unsplash.com/photo-1574844367989-216a0a9525b7?w=500&q=80', link: createPageUrl('ProjectForm', { project_type: 'garden' }) },
  { title: 'New Home Build', imageUrl: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=500&q=80', link: createPageUrl('ProjectForm', { project_type: 'new_build' }) },
];

export default function ContactLocalProfessional() {
  return (
    <CarouselBase
      title="Contact a Local Professional"
      items={items}
      viewAllLink={createPageUrl('ProjectForm')}
    />
  );
}