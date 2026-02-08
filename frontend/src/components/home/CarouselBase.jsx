import React, { useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function CarouselBase({ title, items, viewAllLink }) {
  const scrollContainerRef = useRef(null);
  const navigate = useNavigate();

  const scroll = (direction) => {
    if (scrollContainerRef.current) {
      const { current } = scrollContainerRef;
      const scrollAmount = current.offsetWidth * 0.8;
      current.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
    }
  };

  const handleItemClick = (link) => {
    if (link) {
      navigate(link);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
        <div className="flex items-center gap-2">
           {viewAllLink && (
            <Button variant="link" onClick={() => navigate(viewAllLink)} className="hidden sm:block text-orange-500">
              See All
            </Button>
          )}
          <Button variant="outline" size="icon" onClick={() => scroll(-1)} className="rounded-full h-8 w-8">
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" onClick={() => scroll(1)} className="rounded-full h-8 w-8">
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
      <div className="relative">
        <div ref={scrollContainerRef} className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
          {items.map((item, index) => (
            <div key={index} className="flex-shrink-0 w-72" onClick={() => handleItemClick(item.link)}>
              <Card className="group overflow-hidden cursor-pointer">
                <div className="h-48 bg-gray-200">
                  <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800">{item.title}</h3>
                  {item.subtitle && <p className="text-sm text-gray-500">{item.subtitle}</p>}
                </div>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}