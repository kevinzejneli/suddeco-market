
import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { DesignImage } from '@/api/entities';
import { Professional } from '@/api/entities';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Tag, Palette, Home, Landmark, User, MessageSquare, MapPin } from 'lucide-react';

export default function PhotoDetailPage() {
  const location = useLocation();
  const [image, setImage] = useState(null);
  const [professional, setProfessional] = useState(null);
  const [relatedImages, setRelatedImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadImageData = async () => {
      setLoading(true);
      const params = new URLSearchParams(location.search);
      const imageId = params.get('id');

      if (!imageId) {
        setLoading(false);
        return;
      }

      try {
        const imageData = await DesignImage.get(imageId);
        setImage(imageData);

        if (imageData.professional_email) {
          const profResults = await Professional.filter({ email: imageData.professional_email });
          if (profResults.length > 0) {
            const profData = profResults[0];
            setProfessional(profData);
            
            // Fetch other images by the same professional, excluding the current one
            const related = await DesignImage.filter({ professional_email: imageData.professional_email });
            setRelatedImages(related.filter(img => img.id !== imageId).slice(0, 4));
          }
        }
      } catch (error) {
        console.error("Error loading image details:", error);
      }
      setLoading(false);
    };

    loadImageData();
  }, [location.search]);

  const formatLabel = (text) => {
    if (!text) return '';
    return text.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const getContrastColor = (hexcolor) => {
    if (!hexcolor) return '#000000';
    hexcolor = hexcolor.replace("#", "");
    const r = parseInt(hexcolor.substr(0, 2), 16);
    const g = parseInt(hexcolor.substr(2, 2), 16);
    const b = parseInt(hexcolor.substr(4, 2), 16);
    const yiq = ((r * 299) + (g * 587) + (b * 114)) / 1000;
    return (yiq >= 128) ? '#000000' : '#FFFFFF';
  };
  
  const colorNameToHex = (colorName) => {
    const colors = {
      "red": "#FF0000", "green": "#008000", "blue": "#0000FF", "pink": "#FFC0CB", 
      "grey": "#808080", "beige": "#F5F5DC", "orange": "#FFA500", "yellow": "#FFFF00",
      "turquoise": "#40E0D0", "violet": "#EE82EE", "black": "#000000", "white": "#FFFFFF",
      "brown": "#A52A2A"
    };
    return colors[colorName?.toLowerCase()] || '#718096'; // default to gray
  };

  const colorHex = colorNameToHex(image?.primary_color);
  const textColor = getContrastColor(colorHex);

  if (loading) {
    return <div className="text-center p-12">Loading image details...</div>;
  }

  if (!image) {
    return <div className="text-center p-12">Image not found.</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Link to={createPageUrl('Gallery')} className="inline-flex items-center gap-2 text-orange-500 hover:text-orange-700 mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </Link>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <Card className="overflow-hidden shadow-lg">
              <img src={image.image_url} alt={image.title} className="w-full h-auto object-cover" />
            </Card>
          </div>
          
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">{image.title}</CardTitle>
                <p className="text-gray-600">{image.description}</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2">
                  <Home className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Room:</span>
                  <Badge variant="secondary">{formatLabel(image.category)}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Style:</span>
                  <Badge variant="outline">{formatLabel(image.style)}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Color:</span>
                  <Badge style={{ backgroundColor: colorHex, color: textColor }}>{formatLabel(image.primary_color)}</Badge>
                </div>
                <div className="flex items-center gap-2">
                  <Landmark className="w-5 h-5 text-gray-500" />
                  <span className="font-medium">Budget:</span>
                  <Badge variant="outline">{image.budget_range}</Badge>
                </div>
                {image.location && (
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-gray-500" />
                    <span className="font-medium">Location:</span>
                    <Badge variant="outline">{image.location}</Badge>
                  </div>
                )}
                {professional && (
                  <div className="border-t pt-4">
                    <div className="flex items-center gap-2 mb-3">
                      <User className="w-5 h-5 text-gray-500" />
                      <span className="font-medium">Professional:</span>
                    </div>
                    <Link 
                      to={createPageUrl(`ProfessionalProfile?id=${professional.id}`)} 
                      className="block group hover:bg-gray-50 rounded-lg p-3 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {professional.name.charAt(0)}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900 group-hover:text-orange-500 transition-colors">
                            {professional.name}
                          </h4>
                          <p className="text-sm text-gray-500">{formatLabel(professional.category)}</p>
                          {professional.location && (
                            <div className="flex items-center gap-1 mt-1">
                              <MapPin className="w-3 h-3 text-gray-400" />
                              <span className="text-xs text-gray-400">{professional.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </Link>
                  </div>
                )}
              </CardContent>
            </Card>

            {professional && relatedImages.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>More from {professional.name}</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 gap-2">
                  {relatedImages.map(relImg => (
                    <Link key={relImg.id} to={createPageUrl(`PhotoDetail?id=${relImg.id}`)}>
                      <img 
                        src={relImg.image_url} 
                        alt={relImg.title} 
                        className="rounded-md aspect-square object-cover hover:opacity-80 transition-opacity" 
                      />
                    </Link>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
