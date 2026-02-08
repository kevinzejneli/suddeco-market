
import React, { useState, useEffect, useCallback } from "react";
import { DesignImage } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Image as ImageIcon,
  Filter,
  Grid3X3,
  List,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import GalleryFilters from "../components/gallery/GalleryFilters";
import PhotoGrid from "../components/gallery/PhotoGrid";

export default function GalleryPage() {
  const [images, setImages] = useState([]);
  const [filteredImages, setFilteredImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    styles: [],
    budgets: [],
    sizes: [],
    colors: [],
    categories: []
  });
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [showFilters, setShowFilters] = useState(true);

  // Memoize applyFilters to prevent unnecessary re-creations and fix useEffect dependency warning
  const applyFilters = useCallback(() => {
    let filtered = images;

    // Apply style filters
    if (filters.styles.length > 0) {
      filtered = filtered.filter(img => filters.styles.includes(img.style));
    }

    // Apply budget filters
    if (filters.budgets.length > 0) {
      filtered = filtered.filter(img => filters.budgets.includes(img.budget_range));
    }

    // Apply size filters
    if (filters.sizes.length > 0) {
      filtered = filtered.filter(img => filters.sizes.includes(img.size));
    }

    // Apply color filters
    if (filters.colors.length > 0) {
      filtered = filtered.filter(img => filters.colors.includes(img.primary_color));
    }

    // Apply category filters
    if (filters.categories.length > 0) {
      filtered = filtered.filter(img => filters.categories.includes(img.category));
    }

    setFilteredImages(filtered);
  }, [images, filters]); // Dependencies for useCallback

  useEffect(() => {
    loadImages();
  }, []);

  // Use the memoized applyFilters as a dependency
  useEffect(() => {
    applyFilters();
  }, [applyFilters]); // Now depends on the memoized function

  const loadImages = async () => {
    try {
      const data = await DesignImage.list('-created_date');
      setImages(data);
    } catch (error) {
      console.error('Error loading images:', error);
    }
    setLoading(false);
  };

  const updateFilters = (filterType, value, checked) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: checked
        ? [...prev[filterType], value]
        : prev[filterType].filter(item => item !== value)
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      styles: [],
      budgets: [],
      sizes: [],
      colors: [],
      categories: []
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Design Ideas & Photos</h1>
          <p className="text-xl opacity-90">Browse millions of beautiful home design photos for inspiration</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:w-80 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold">Filters</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={clearAllFilters}
                  className="text-orange-500 hover:text-orange-600"
                >
                  Clear All
                </Button>
              </div>

              <GalleryFilters
                filters={filters}
                updateFilters={updateFilters}
                images={images}
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Controls Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <p className="text-gray-600">
                  {filteredImages.length.toLocaleString()} of {images.length.toLocaleString()} photos
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={viewMode === 'grid' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                >
                  <Grid3X3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                >
                  <List className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Active Filters */}
            {(filters.styles.length > 0 || filters.budgets.length > 0 ||
              filters.sizes.length > 0 || filters.colors.length > 0 ||
              filters.categories.length > 0) && (
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {filters.styles.map(style => (
                    <Badge key={style} variant="secondary" className="cursor-pointer" onClick={() => updateFilters('styles', style, false)}>
                      {style} ×
                    </Badge>
                  ))}
                  {filters.budgets.map(budget => (
                    <Badge key={budget} variant="secondary" className="cursor-pointer" onClick={() => updateFilters('budgets', budget, false)}>
                      {budget} ×
                    </Badge>
                  ))}
                  {filters.sizes.map(size => (
                    <Badge key={size} variant="secondary" className="cursor-pointer" onClick={() => updateFilters('sizes', size, false)}>
                      {size} ×
                    </Badge>
                  ))}
                  {filters.colors.map(color => (
                    <Badge key={color} variant="secondary" className="cursor-pointer" onClick={() => updateFilters('colors', color, false)}>
                      {color} ×
                    </Badge>
                  ))}
                  {filters.categories.map(category => (
                    <Badge key={category} variant="secondary" className="cursor-pointer" onClick={() => updateFilters('categories', category, false)}>
                      {category.replace(/_/g, ' ')} ×
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Photo Grid */}
            <PhotoGrid
              images={filteredImages}
              loading={loading}
              viewMode={viewMode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
