
import React, { useState, useEffect, useCallback } from "react";
import { Professional } from "@/api/entities";
import { User } from "@/api/entities";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import MultiSelect from "../components/shared/MultiSelect";
import { Search, MapPin, Star, Phone, Globe, Filter, Users, Mail, MessageSquare } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import ComposeMessage from '../components/messages/ComposeMessage';
import ProjectCTA from '../components/shared/ProjectCTA';
import { professionalCategories, getCategoryLabel } from "@/constants/professionalTypes";

const categories = professionalCategories;

export default function ProfessionalsPage() {
  const navigate = useNavigate();
  const [professionals, setProfessionals] = useState([]);
  const [filteredProfessionals, setFilteredProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [locationFilter, setLocationFilter] = useState("");
  const [showCompose, setShowCompose] = useState(false);
  const [composeRecipient, setComposeRecipient] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
      User.me().then(setCurrentUser).catch(() => setCurrentUser(null));
  }, []);

  const handleMessageClick = (e, professional) => {
    e.preventDefault(); // Prevent Link navigation
    e.stopPropagation(); // Prevent Link navigation
    setComposeRecipient(professional);
    setShowCompose(true);
  };
  
  const handleSendMessage = async (content, recipientEmail, subject = '') => {
      if (!currentUser) {
        console.warn("User not logged in. Cannot send message.");
        // In a real app, you might prompt login or show an error
        return;
      }
      // This is where you would integrate with your Message entity or API
      console.log(`Sending message from ${currentUser.email} to ${recipientEmail} with subject "${subject}": ${content}`);
      // Example API call:
      // await Message.create({ senderId: currentUser.id, recipientId: composeRecipient.id, content, subject });
      alert("Message sent successfully (simulated)!"); // Provide user feedback
      setShowCompose(false);
      setComposeRecipient(null); // Clear recipient after sending
  };


  const parseJsonField = (field) => {
    if (!field) return [];
    if (Array.isArray(field)) return field;
    if (typeof field === 'string') {
      try { return JSON.parse(field); } catch (e) { return []; }
    }
    return [];
  };

  const filterProfessionals = useCallback(() => {
    let filtered = professionals;

    if (searchTerm) {
      filtered = filtered.filter(pro => {
        const keywords = parseJsonField(pro.keywords);
        return pro.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (pro.description && pro.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
          (keywords.length > 0 && keywords.some(keyword => keyword.toLowerCase().includes(searchTerm.toLowerCase())));
      });
    }

    if (selectedCategories.length > 0) { 
      filtered = filtered.filter(pro => pro.category && selectedCategories.includes(pro.category));
    }

    if (locationFilter) {
      filtered = filtered.filter(pro => 
        (pro.location && pro.location.toLowerCase().includes(locationFilter.toLowerCase())) ||
        (pro.postcode && pro.postcode.toLowerCase().includes(locationFilter.toLowerCase()))
      );
    }

    setFilteredProfessionals(filtered);
  }, [professionals, searchTerm, selectedCategories, locationFilter]);

  useEffect(() => {
    loadProfessionals();
  }, []);

  useEffect(() => {
    // Parse URL parameters
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get('category');
    const location = params.get('location');
    const query = params.get('query');
    
    if (categoryParam) setSelectedCategories(categoryParam.split(','));
    if (location) setLocationFilter(location);
    if (query) setSearchTerm(query);
  }, []);

  useEffect(() => {
    filterProfessionals();
  }, [filterProfessionals]);

  const loadProfessionals = async () => {
    try {
      const data = await Professional.list('-rating');
      setProfessionals(data);
    } catch (error) {
      console.error('Error loading professionals:', error);
    }
    setLoading(false);
  };

  // getCategoryLabel is now imported from constants

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-orange-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Find Trusted Professionals</h1>
          <p className="text-xl opacity-90">Connect with vetted experts for your construction and design projects</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <ProjectCTA />
        
        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Search professionals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <MultiSelect
                options={categories.filter(c => c.value !== 'all')} // Exclude 'All Professionals' from multi-select options
                selected={selectedCategories}
                onChange={setSelectedCategories}
                placeholder="All Professionals"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  type="text"
                  placeholder="Enter postcode or area"
                  value={locationFilter}
                  onChange={(e) => setLocationFilter(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="flex items-end">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategories([]); // Reset multi-select categories
                  setLocationFilter("");
                }}
              >
                <Filter className="w-4 h-4 mr-2" />
                Clear Filters
              </Button>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing {filteredProfessionals.length} of {professionals.length} professionals
          </p>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Users className="w-4 h-4" />
            <span>Sorted by rating</span>
          </div>
        </div>

        {/* Professionals Grid */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array(9).fill(0).map((_, index) => (
              <Card key={index} className="animate-pulse">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-gray-200 rounded-full"></div>
                    <div className="flex-1">
                      <div className="h-5 bg-gray-200 rounded mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-20"></div>
                    </div>
                  </div>
                  <div className="h-16 bg-gray-200 rounded mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded"></div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProfessionals.map((professional) => {
              // Parse specialties if it's a string
              const specialties = typeof professional.specialties === 'string'
                ? JSON.parse(professional.specialties || '[]')
                : (professional.specialties || []);

              return (
                <Card
                  key={professional.id}
                  className="hover:shadow-lg transition-shadow h-full flex flex-col cursor-pointer"
                  onClick={() => navigate(createPageUrl(`ProfessionalProfile?id=${professional.id}`))}
                >
                  <CardContent className="p-6 flex-grow">
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                        {professional.name.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900">{professional.name}</h3>
                        <Badge variant="secondary" className="text-xs">
                          {getCategoryLabel(professional.category)}
                        </Badge>
                      </div>
                    </div>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-3 flex-grow">
                      {professional.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <MapPin className="w-4 h-4" />
                        {professional.location}
                      </div>
                      {professional.rating && (
                        <div className="flex items-center gap-2 text-sm">
                          <Star className="w-4 h-4 text-yellow-500 fill-current" />
                          <span className="font-medium">{professional.rating.toFixed(1)}</span>
                          <span className="text-gray-500">({professional.review_count} reviews)</span>
                        </div>
                      )}
                      {professional.years_experience && (
                        <p className="text-sm text-gray-600">
                          {professional.years_experience} years experience
                        </p>
                      )}
                    </div>

                    {specialties.length > 0 && (
                      <div className="mb-4">
                        <div className="flex flex-wrap gap-1">
                          {specialties.slice(0, 3).map((specialty, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                          {specialties.length > 3 && (
                            <Badge variant="outline" className="text-xs">
                              +{specialties.length - 3} more
                            </Badge>
                          )}
                        </div>
                      </div>
                    )}
                  </CardContent>
                  <div className="p-6 pt-0 border-t mt-auto">
                    <div className="flex gap-2">
                      <Button 
                        onClick={(e) => handleMessageClick(e, professional)}
                        variant="default"
                        size="sm"
                        className="flex-1 bg-orange-500 hover:bg-orange-600"
                      >
                        <MessageSquare className="w-4 h-4 mr-1" />
                        Message
                      </Button>
                      {professional.phone && (
                        <Button asChild size="sm" variant="outline" className="flex-1" onClick={(e) => e.stopPropagation()}>
                          <a href={`tel:${professional.phone}`}><Phone className="w-4 h-4 mr-1" /> Call</a>
                        </Button>
                      )}
                      {professional.website && (
                        <Button asChild size="sm" variant="outline" className="flex-1" onClick={(e) => e.stopPropagation()}>
                           <a href={professional.website} target="_blank" rel="noopener noreferrer"><Globe className="w-4 h-4 mr-1" /> Website</a>
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        )}

        {!loading && filteredProfessionals.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No professionals found</h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your search criteria or browse all professionals to find the right match for your project.
            </p>
          </div>
        )}
      </div>

      {showCompose && composeRecipient && (
        <ComposeMessage
          onClose={() => {
            setShowCompose(false);
            setComposeRecipient(null); // Clear recipient when closing
          }}
          onSend={handleSendMessage}
          currentUser={currentUser}
          recipientEmail={composeRecipient.email} // Assuming professional has an email property
          recipientName={composeRecipient.name} // Assuming professional has a name property
        />
      )}
    </div>
  );
}
