import React from 'react';
import BrowseIdeasByRoom from "../components/home/BrowseIdeasByRoom";
import BrowsePhotosByStyle from "../components/home/BrowsePhotosByStyle";
import ContactLocalProfessional from "../components/home/ContactLocalProfessional";
import ProjectCTA from "../components/shared/ProjectCTA";
import { Lightbulb } from 'lucide-react';

export default function IdeasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-4">
            <Lightbulb className="w-10 h-10" />
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Inspiration & Ideas</h1>
              <p className="text-xl opacity-90">Get inspired for your next home project</p>
            </div>
          </div>
        </div>
      </div>

      <div className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <ProjectCTA />
        </div>
        <BrowseIdeasByRoom />
        <BrowsePhotosByStyle />
        <ContactLocalProfessional />
      </div>
    </div>
  );
}