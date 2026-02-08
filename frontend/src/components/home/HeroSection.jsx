
import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import MultiSelect from "../shared/MultiSelect";
import { Search, MapPin, BookOpen, Image, Users, MessageSquare } from "lucide-react";
import { professionalCategories } from "@/constants/professionalTypes";

// Filter out "all" option for the dropdown
const serviceCategories = professionalCategories.filter(c => c.value !== 'all');

const searchSuggestions = {
  "builder": [
    { type: "Find a Pro", icon: Users, items: ["Builders", "Main Contractors", "House Extensions", "Construction Companies"] },
    { type: "Photos", icon: Image, items: ["Building Projects", "Construction Photos", "New Build Ideas", "Extension Photos"] },
    { type: "Stories", icon: BookOpen, items: ["Building Tips", "Construction Guide", "Builder Reviews", "Project Stories"] }
  ],
  "interior designer": [
    { type: "Find a Pro", icon: Users, items: ["Interior Designers", "Interior Designers and Decorators", "Design Consultants"] },
    { type: "Photos", icon: Image, items: ["Interior Design Ideas", "Room Designs", "Interior Design Inspiration"] },
    { type: "Stories", icon: BookOpen, items: ["Interior Design Tips", "Designer Interviews", "Design Trends"] }
  ],
  "kitchen": [
    { type: "Find a Pro", icon: Users, items: ["Kitchen Designers", "Kitchen Fitters", "Kitchen Suppliers", "Kitchen Specialists"] },
    { type: "Photos", icon: Image, items: ["Kitchen Design Ideas", "Modern Kitchens", "Kitchen Islands", "Small Kitchen Ideas"] },
    { type: "Stories", icon: BookOpen, items: ["Kitchen Planning Guide", "Kitchen Trends", "Kitchen Renovation Tips"] }
  ],
  "bathroom": [
    { type: "Find a Pro", icon: Users, items: ["Bathroom Designers", "Bathroom Fitters", "Plumbers", "Tile Specialists"] },
    { type: "Photos", icon: Image, items: ["Bathroom Design Ideas", "Modern Bathrooms", "Small Bathroom Solutions", "Luxury Bathrooms"] },
    { type: "Stories", icon: BookOpen, items: ["Bathroom Renovation Guide", "Bathroom Trends", "Bathroom Planning Tips"] }
  ],
  "extension": [
    { type: "Find a Pro", icon: Users, items: ["House Extensions", "Extension Specialists", "Architects", "Builders"] },
    { type: "Photos", icon: Image, items: ["Extension Ideas", "House Extension Photos", "Single Storey Extensions", "Loft Extensions"] },
    { type: "Stories", icon: BookOpen, items: ["Extension Planning Guide", "Extension Costs", "Planning Permission Tips"] }
  ],
  "garden": [
    { type: "Find a Pro", icon: Users, items: ["Garden Designers", "Landscaping", "Garden Builders", "Tree Surgeons"] },
    { type: "Photos", icon: Image, items: ["Garden Design Ideas", "Landscaping Ideas", "Small Garden Designs", "Garden Inspiration"] },
    { type: "Stories", icon: BookOpen, items: ["Garden Planning Tips", "Landscaping Guide", "Garden Design Trends"] }
  ],
  "architect": [
    { type: "Find a Pro", icon: Users, items: ["Architects", "Architectural Designers", "Building Designers", "Planning Consultants"] },
    { type: "Photos", icon: Image, items: ["Architectural Design", "Building Design Ideas", "Modern Architecture", "House Designs"] },
    { type: "Stories", icon: BookOpen, items: ["Architecture Trends", "Design Process", "Planning Permission Guide"] }
  ],
  "plumber": [
    { type: "Find a Pro", icon: Users, items: ["Plumbers", "Heating Engineers", "Bathroom Specialists", "Emergency Plumbers"] },
    { type: "Photos", icon: Image, items: ["Plumbing Installation", "Bathroom Plumbing", "Heating Systems", "Boiler Installation"] },
    { type: "Stories", icon: BookOpen, items: ["Plumbing Maintenance", "Heating Tips", "Boiler Guide", "Plumbing Problems"] }
  ],
  "electrician": [
    { type: "Find a Pro", icon: Users, items: ["Electricians", "Electrical Contractors", "Smart Home Specialists", "Lighting Specialists"] },
    { type: "Photos", icon: Image, items: ["Electrical Installation", "Lighting Design", "Smart Home Setup", "Electrical Projects"] },
    { type: "Stories", icon: BookOpen, items: ["Electrical Safety", "Smart Home Guide", "Lighting Tips", "Electrical Maintenance"] }
  ],
  "renovation": [
    { type: "Find a Pro", icon: Users, items: ["Renovation Specialists", "Main Contractors", "Interior Designers", "Project Managers"] },
    { type: "Photos", icon: Image, items: ["Renovation Ideas", "Before and After", "Home Makeovers", "Renovation Inspiration"] },
    { type: "Stories", icon: BookOpen, items: ["Renovation Planning", "Renovation Costs", "Renovation Timeline", "Renovation Tips"] }
  ]
};

export default function HeroSection() {
  const navigate = useNavigate();
  const [selectedServices, setSelectedServices] = useState([]); // Changed to an array for multi-select
  const [location, setLocation] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const searchRef = useRef(null);

  useEffect(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    if (searchQuery.length > 1) {
      const matchingSuggestions = [];
      
      Object.keys(searchSuggestions).forEach(key => {
        if (lowerCaseQuery.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerCaseQuery)) {
          matchingSuggestions.push(...searchSuggestions[key]);
        }
      });
      
      // Also check if query matches any service category
      serviceCategories.forEach(category => {
        if (category.label.toLowerCase().includes(lowerCaseQuery)) {
          matchingSuggestions.push({
            type: "Find a Pro",
            icon: Users,
            items: [category.label, `${category.label} Near Me`, `Local ${category.label}`]
          });
        }
      });
      
      setSuggestions(matchingSuggestions);
      setShowSuggestions(matchingSuggestions.length > 0);
    } else {
      setShowSuggestions(false);
    }
  }, [searchQuery]);
  
  useEffect(() => {
    function handleClickOutside(event) {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [searchRef]);

  const handleSearch = () => {
    const params = new URLSearchParams();
    // Join selected services with a comma for URL parameter
    if (selectedServices.length > 0) params.append('category', selectedServices.join(','));
    if (location) params.append('location', location);
    if (searchQuery) params.append('query', searchQuery);

    // Always navigate to the Professionals page with the constructed parameters
    navigate(`${createPageUrl('Professionals')}?${params.toString()}`);
  };

  const handleBrowseProfessionals = () => {
    const params = new URLSearchParams();
    if (location) params.append('location', location);
    navigate(`${createPageUrl('Professionals')}?${params.toString()}`);
  };

  return (
    <div className="relative bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      <div className="absolute inset-0 bg-gradient-to-r from-orange-600/10 to-amber-600/10"></div>
      <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="text-gray-900">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">The Best Place to Find Professionals</h1>
            <p className="text-lg md:text-xl text-gray-700">For all your home renovation and design needs</p>
          </div>

          <div className="bg-white rounded-lg shadow-2xl p-6" ref={searchRef}>
            <div className="relative mb-4">
              <Input
                type="text"
                placeholder="Search professionals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => searchQuery.length > 1 && setShowSuggestions(true)}
                className="h-12 pr-10 border-2 border-gray-300 focus:border-orange-500"
              />
              <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
               {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-lg mt-1 z-50 max-h-80 overflow-y-auto">
                    {suggestions.map((group, groupIndex) => (
                      <div key={groupIndex} className="p-3 border-b border-gray-100 last:border-0">
                        <div className="flex items-center gap-2 mb-2">
                          <group.icon className="w-4 h-4 text-gray-500" />
                          <h4 className="text-xs font-semibold text-gray-500 uppercase">{group.type}</h4>
                        </div>
                        {group.items.map((item, itemIndex) => (
                          <button
                            key={itemIndex}
                            className="block w-full text-left px-2 py-1.5 text-sm hover:bg-orange-50 rounded"
                            onClick={() => {
                              setSearchQuery(item);
                              setShowSuggestions(false);
                            }}
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
            </div>

            <div className="flex gap-4 mb-4">
              <div className="flex-1">
                <MultiSelect
                  options={serviceCategories}
                  selected={selectedServices}
                  onChange={setSelectedServices}
                  placeholder="I'm looking for..."
                />
              </div>
              <div className="flex-1">
                 <Input
                    type="text"
                    placeholder="Postcode"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-12"
                  />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-3">
              <Button 
                onClick={handleSearch}
                className="h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold"
              >
                Find Professionals
              </Button>
              <Button 
                onClick={handleBrowseProfessionals}
                variant="outline"
                className="h-12 font-semibold"
              >
                Browse Professionals
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
