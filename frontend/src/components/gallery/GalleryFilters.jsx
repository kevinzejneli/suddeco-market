import React, { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { ChevronDown, ChevronUp } from "lucide-react";

const filterOptions = {
  styles: [
    "contemporary", "traditional", "rustic", "mediterranean", "scandinavian", 
    "industrial", "modern", "eclectic", "victorian", "midcentury", "country", 
    "coastal", "minimalist"
  ],
  budgets: ["£", "££", "£££", "££££"],
  sizes: ["compact", "medium", "large", "expansive"],
  colors: [
    "red", "green", "blue", "pink", "grey", "beige", "orange", 
    "yellow", "turquoise", "violet", "black", "white", "brown"
  ],
  categories: [
    "kitchen", "dining_room", "living_room", "games_room", "bedroom", 
    "kids_bedroom", "nursery", "small_kitchen", "small_bathroom", "small_garden",
    "bathroom", "cloakroom", "ensuite", "garden", "balcony", "patio", 
    "hallway", "staircase", "utility_room", "home_office", "entrance_hall", 
    "pantry", "house_exterior", "walk_in_wardrobe"
  ]
};

export default function GalleryFilters({ filters, updateFilters, images }) {
  const [expandedSections, setExpandedSections] = useState({
    styles: true,
    budgets: true,
    sizes: true,
    colors: false,
    categories: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getItemCount = (filterType, value) => {
    return images.filter(img => img[filterType === 'categories' ? 'category' : filterType === 'budgets' ? 'budget_range' : filterType === 'colors' ? 'primary_color' : filterType.slice(0, -1)] === value).length;
  };

  const formatLabel = (text) => {
    return text.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const FilterSection = ({ title, filterType, options }) => (
    <div className="mb-6">
      <button 
        onClick={() => toggleSection(filterType)}
        className="flex items-center justify-between w-full text-left font-medium text-gray-900 mb-3"
      >
        {title}
        {expandedSections[filterType] ? 
          <ChevronUp className="w-4 h-4" /> : 
          <ChevronDown className="w-4 h-4" />
        }
      </button>
      
      {expandedSections[filterType] && (
        <div className="space-y-2 max-h-48 overflow-y-auto">
          {options.map((option) => {
            const count = getItemCount(filterType, option);
            const isChecked = filters[filterType].includes(option);
            
            return (
              <div key={option} className="flex items-center space-x-2">
                <Checkbox
                  id={`${filterType}-${option}`}
                  checked={isChecked}
                  onCheckedChange={(checked) => updateFilters(filterType, option, checked)}
                />
                <label 
                  htmlFor={`${filterType}-${option}`}
                  className="text-sm text-gray-600 cursor-pointer flex-1 flex justify-between"
                >
                  <span>{formatLabel(option)}</span>
                  <span className="text-gray-400">({count})</span>
                </label>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <div>
      <FilterSection 
        title="Style" 
        filterType="styles" 
        options={filterOptions.styles} 
      />
      
      <FilterSection 
        title="Budget" 
        filterType="budgets" 
        options={filterOptions.budgets} 
      />
      
      <FilterSection 
        title="Size" 
        filterType="sizes" 
        options={filterOptions.sizes} 
      />
      
      <FilterSection 
        title="Color" 
        filterType="colors" 
        options={filterOptions.colors} 
      />
      
      <FilterSection 
        title="Room" 
        filterType="categories" 
        options={filterOptions.categories} 
      />
    </div>
  );
}