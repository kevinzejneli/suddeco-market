
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Image as ImageIcon, Heart, Share2, Eye } from "lucide-react";

export default function PhotoGrid({ images, loading, viewMode }) {
  const formatLabel = (text) => {
    return text.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <div className={viewMode === 'grid' ? 
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" :
        "space-y-4"
      }>
        {Array(12).fill(0).map((_, index) => (
          <Card key={index} className="overflow-hidden">
            <Skeleton className="aspect-square w-full" />
            <CardContent className="p-4">
              <Skeleton className="h-4 w-3/4 mb-2" />
              <Skeleton className="h-3 w-1/2" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (images.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <ImageIcon className="w-12 h-12 text-gray-400" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">No photos found</h3>
        <p className="text-gray-600 max-w-md mx-auto">
          Try adjusting your filters to see more results, or browse all photos to find inspiration for your project.
        </p>
      </div>
    );
  }

  if (viewMode === 'list') {
    return (
      <div className="space-y-4">
        {images.map((image) => (
          <Link key={image.id} to={createPageUrl(`PhotoDetail?id=${image.id}`)}>
            <Card className="overflow-hidden hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row">
                <div className="md:w-80 aspect-square md:aspect-video">
                  <img
                    src={image.image_url}
                    alt={image.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-full bg-gradient-to-br from-orange-100 to-amber-100 items-center justify-center">
                    <ImageIcon className="w-16 h-16 text-orange-400" />
                  </div>
                </div>
                <CardContent className="flex-1 p-6">
                  <div className="flex flex-wrap gap-2 mb-3">
                    <Badge variant="secondary">{formatLabel(image.category)}</Badge>
                    <Badge variant="outline">{formatLabel(image.style)}</Badge>
                    <Badge variant="outline">{image.budget_range}</Badge>
                    <Badge variant="outline">{formatLabel(image.size)}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{image.title}</h3>
                  {image.description && (
                    <p className="text-gray-600 mb-4 line-clamp-2">{image.description}</p>
                  )}
                  <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
                      <Heart className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                    <Button variant="ghost" size="sm" onClick={(e) => e.preventDefault()}>
                      <Share2 className="w-4 h-4 mr-1" />
                      Share
                    </Button>
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={createPageUrl(`PhotoDetail?id=${image.id}`)}>
                        <Eye className="w-4 h-4 mr-1" />
                        View
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {images.map((image) => (
        <Link key={image.id} to={createPageUrl(`PhotoDetail?id=${image.id}`)}>
          <Card className="group overflow-hidden hover:shadow-lg transition-all cursor-pointer h-full flex flex-col">
            <div className="relative aspect-square">
              <img
                src={image.image_url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="hidden w-full h-full bg-gradient-to-br from-orange-100 to-amber-100 items-center justify-center">
                <ImageIcon className="w-16 h-16 text-orange-400" />
              </div>
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <div className="flex gap-2">
                  <Button variant="secondary" size="sm" onClick={(e) => e.preventDefault()}>
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button variant="secondary" size="sm" onClick={(e) => e.preventDefault()}>
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
              
              {/* Tags Overlay */}
              <div className="absolute bottom-3 left-3 right-3">
                <div className="flex flex-wrap gap-1">
                  <Badge variant="secondary" className="bg-white/90 text-gray-800 text-xs">
                    {formatLabel(image.style)}
                  </Badge>
                  <Badge variant="outline" className="bg-white/90 border-white/90 text-gray-800 text-xs">
                    {image.budget_range}
                  </Badge>
                </div>
              </div>
            </div>
            
            <CardContent className="p-4 flex-grow flex flex-col">
              <h3 className="font-semibold text-gray-900 mb-1 line-clamp-1">{image.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{formatLabel(image.category)}</p>
              {image.description && (
                <p className="text-xs text-gray-500 line-clamp-2 mt-auto">{image.description}</p>
              )}
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
