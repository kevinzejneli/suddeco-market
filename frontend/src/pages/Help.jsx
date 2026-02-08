import React from 'react';
import { HelpCircle, Search, Users, MessageCircle, FileText, Shield } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

const helpTopics = [
  {
    icon: Users,
    title: 'Finding Professionals',
    description: 'Learn how to search and connect with trusted professionals in your area.',
  },
  {
    icon: MessageCircle,
    title: 'Messaging',
    description: 'How to send messages, request quotes, and communicate with professionals.',
  },
  {
    icon: FileText,
    title: 'Projects',
    description: 'Creating projects, getting quotes, and managing your renovations.',
  },
  {
    icon: Shield,
    title: 'Account & Security',
    description: 'Managing your account settings, password, and privacy preferences.',
  },
];

export default function Help() {
  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <HelpCircle className="w-8 h-8 text-orange-600" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-lg text-gray-600 mb-8">Find answers to your questions</p>

          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input placeholder="Search for help..." className="pl-10" />
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {helpTopics.map((topic, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow cursor-pointer">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <topic.icon className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{topic.title}</h3>
                    <p className="text-gray-600 text-sm">{topic.description}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600">Still need help?</p>
          <p className="text-gray-900 font-medium">Contact us at support@suddeco.com</p>
        </div>
      </div>
    </div>
  );
}
