import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { createPageUrl } from '@/utils';
import {
  ArrowRight,
  Scan,
  DraftingCompass,
  Users,
  Construction,
  Home,
  CheckCircle
} from 'lucide-react';
import ProjectCTA from '../components/shared/ProjectCTA';

const steps = [
  {
    icon: Scan,
    title: '1. Free Consultation',
    description: 'Get expert advice and a clear quote for your project with a free consultation call.',
  },
  {
    icon: DraftingCompass,
    title: '2. Design & Planning',
    description: 'Work with our talented designers to create your dream space and get planning permission approved.',
  },
  {
    icon: Users,
    title: '3. Find Professionals',
    description: 'We introduce you to vetted contractors and specialists in your area for competitive quotes.',
  },
  {
    icon: Construction,
    title: '4. Build & Manage',
    description: 'Bring your vision to life with trusted professionals, with support from our team at every stage.',
  },
];

const services = [
  { name: 'House Extensions', image: 'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=600&q=80', type: 'extension' },
  { name: 'Full Renovations', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=600&q=80', type: 'renovation' },
  { name: 'Kitchens', image: 'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?w=600&q=80', type: 'kitchen' },
  { name: 'New Builds', image: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80', type: 'new_build' },
];

function HeroSection() {
  const navigate = useNavigate();

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80')] bg-cover bg-center opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-gray-900/70" />

      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 text-orange-400 mb-4">
            <Home className="w-5 h-5" />
            <span className="text-sm font-semibold uppercase tracking-wide">Your Project Partner</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Transform Your Home <span className="text-orange-400">With Confidence</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 mb-8 leading-relaxed">
            From planning to completion, we help you create the perfect project scope
            and connect you with trusted professionals to bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <Button
              onClick={() => navigate(createPageUrl("ProjectForm"))}
              size="lg"
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              onClick={() => navigate(createPageUrl("Professionals"))}
              size="lg"
              className="bg-white text-gray-900 hover:bg-gray-100 font-semibold px-8 py-3"
            >
              Find Professionals
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 text-sm text-gray-300">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-orange-400" />
              <span>Free to start</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-orange-400" />
              <span>Detailed scope of works</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-orange-400" />
              <span>Vetted professionals</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HowItWorks() {
  return (
    <div className="bg-white py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center">
          <h2 className="text-base font-semibold text-orange-500 tracking-wide uppercase">How It Works</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            A simple path to your dream home
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="flex items-center justify-center h-16 w-16 rounded-full bg-orange-100 mx-auto">
                <step.icon className="h-8 w-8 text-orange-500" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-gray-900">{step.title}</h3>
              <p className="mt-2 text-base text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Services() {
  return (
    <div className="bg-gray-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Services for every home
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Whatever your ambition, we provide the expertise to make it happen.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => (
            <Link
              key={service.name}
              to={createPageUrl(`ProjectForm?project_type=${service.type}`)}
              className="group relative block"
            >
              <div className="w-full aspect-w-4 aspect-h-3 rounded-lg overflow-hidden">
                <img src={service.image} alt={service.name} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">{service.name}</h3>
                <ArrowRight className="w-5 h-5 text-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <HeroSection />
      <HowItWorks />
      <Services />
      <div className="max-w-7xl mx-auto px-4">
        <ProjectCTA />
      </div>
    </div>
  );
}
