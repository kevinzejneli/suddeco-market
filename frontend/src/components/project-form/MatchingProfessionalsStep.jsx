import React, { useState, useEffect } from "react";
import { Professional } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Phone, Globe, CheckCircle, Loader2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { getCategoryLabel } from "@/constants/professionalTypes";

export default function MatchingProfessionalsStep({ formData }) {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const findMatches = async () => {
      setLoading(true);
      try {
        const categoryMap = {
          extension: "house_extensions",
          renovation: "builders",
          new_build: "builders",
          bathroom: "bathroom_designers",
          kitchen: "kitchen_designers",
          garden: "garden_designers",
          interior_design: "interior_designers",
        };

        // Get categories for all selected project types
        const projectTypes = formData.project_types || [];
        const categories = projectTypes
          .map(type => categoryMap[type])
          .filter(Boolean);

        // Get the first category or default to builders
        const primaryCategory = categories[0] || "builders";

        const professionals = await Professional.filter({
          category: primaryCategory,
        }, '-rating', 10);
        
        setMatches(professionals);
      } catch (error) {
        console.error("Error finding matching professionals:", error);
      }
      setLoading(false);
    };

    findMatches();
  }, [formData]);

  // getCategoryLabel is now imported from constants

  return (
    <>
      <CardHeader className="text-center">
        <CheckCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
        <CardTitle className="text-2xl">Project Submitted Successfully!</CardTitle>
        <p className="text-gray-600 pt-2">We've found some top-rated professionals for your consideration. They will be in touch shortly.</p>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex justify-center items-center py-16">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            <p className="ml-4 text-lg">Finding your best matches...</p>
          </div>
        ) : (
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-center">Your Professional Matches</h3>
            {matches.length > 0 ? (
                matches.map((pro) => (
                <Card key={pro.id} className="hover:shadow-md transition-shadow">
                    <CardContent className="p-4 flex flex-col sm:flex-row gap-4">
                        <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center text-white font-bold text-3xl flex-shrink-0 mx-auto sm:mx-0">
                            {pro.name.charAt(0)}
                        </div>
                        <div className="flex-1 text-center sm:text-left">
                            <h4 className="font-semibold text-lg">{pro.name}</h4>
                            <Badge variant="secondary">{getCategoryLabel(pro.category)}</Badge>
                             <div className="flex items-center gap-2 text-sm text-gray-500 mt-2 justify-center sm:justify-start">
                                <MapPin className="w-4 h-4" />
                                {pro.location}
                            </div>
                            {pro.rating && (
                            <div className="flex items-center gap-2 text-sm mt-1 justify-center sm:justify-start">
                                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                <span className="font-medium">{pro.rating}</span>
                                <span className="text-gray-500">({pro.review_count} reviews)</span>
                            </div>
                            )}
                        </div>
                        <div className="flex flex-col gap-2 justify-center items-center flex-shrink-0">
                            <Button size="sm" className="w-32">
                                <Phone className="w-4 h-4 mr-2" /> Call
                            </Button>
                            <Button size="sm" variant="outline" className="w-32">
                                <Globe className="w-4 h-4 mr-2" /> Website
                            </Button>
                        </div>
                    </CardContent>
                </Card>
                ))
            ) : (
                <p className="text-center text-gray-600 py-8">No specific matches found at this time, but professionals in your area have been notified.</p>
            )}
          </div>
        )}

        <div className="text-center mt-8">
            <Button 
                onClick={() => navigate(createPageUrl("Home"))}
                size="lg"
                className="bg-orange-500 hover:bg-orange-600"
            >
                Back to Home
            </Button>
        </div>
      </CardContent>
    </>
  );
}