import React, { useState, useEffect, useRef } from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { X, MapPin } from "lucide-react";

const commonKeywords = [
  "modern", "contemporary", "traditional", "luxury", "budget-friendly",
  "eco-friendly", "sustainable", "open plan", "minimal", "family-friendly",
  "energy-efficient", "smart home", "period property", "listed building",
  "urban", "rural", "compact", "spacious", "bright", "natural light"
];

const BUILDING_CATEGORIES = [
  { id: 1, name: "Residential Building" },
  { id: 2, name: "Commercial Building" },
  { id: 3, name: "Industrial Building" },
  { id: 4, name: "Mixed Use" },
];

const PROPERTY_TYPES = [
  { id: 1, name: "Detached House" },
  { id: 2, name: "Semi-Detached House" },
  { id: 3, name: "Terraced House" },
  { id: 4, name: "Flat/Apartment" },
  { id: 5, name: "Bungalow" },
  { id: 6, name: "Maisonette" },
  { id: 7, name: "Studio" },
  { id: 8, name: "Other" },
];

export default function ProjectDetailsStep({ formData, updateFormData, onNext, onBack }) {
  const [keywordInput, setKeywordInput] = useState("");
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  const canContinue = formData.title && formData.description && formData.postcode;

  const addKeyword = (keyword) => {
    const keywords = formData.keywords || [];
    if (!keywords.includes(keyword)) {
      updateFormData({ keywords: [...keywords, keyword] });
    }
    setKeywordInput("");
  };

  const removeKeyword = (keywordToRemove) => {
    const keywords = formData.keywords || [];
    updateFormData({ keywords: keywords.filter(k => k !== keywordToRemove) });
  };

  const handleKeywordInputKeyPress = (e) => {
    if (e.key === 'Enter' && keywordInput.trim()) {
      e.preventDefault();
      addKeyword(keywordInput.trim());
    }
  };

  // Initialize Google Maps
  useEffect(() => {
    if (mapRef.current && window.google && !mapInstanceRef.current) {
      const lat = formData.lat || 51.5074;
      const lng = formData.lng || -0.1278;

      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
        center: { lat, lng },
        zoom: 14,
      });

      if (formData.lat && formData.lng) {
        markerRef.current = new window.google.maps.Marker({
          position: { lat: formData.lat, lng: formData.lng },
          map: mapInstanceRef.current,
        });
      }
    }
  }, []);

  // Update map when coordinates change
  useEffect(() => {
    if (mapInstanceRef.current && formData.lat && formData.lng) {
      const position = { lat: formData.lat, lng: formData.lng };
      mapInstanceRef.current.setCenter(position);

      if (markerRef.current) {
        markerRef.current.setPosition(position);
      } else {
        markerRef.current = new window.google.maps.Marker({
          position,
          map: mapInstanceRef.current,
        });
      }
    }
  }, [formData.lat, formData.lng]);

  const handleLocationSearch = async () => {
    if (!formData.location || !window.google) return;

    const geocoder = new window.google.maps.Geocoder();
    geocoder.geocode({ address: formData.location }, (results, status) => {
      if (status === "OK" && results[0]) {
        const location = results[0].geometry.location;
        const addressComponents = results[0].address_components;

        let city = "";
        let region = "";
        let zipCode = "";
        let address = results[0].formatted_address;

        addressComponents.forEach(component => {
          if (component.types.includes("locality")) {
            city = component.long_name;
          }
          if (component.types.includes("administrative_area_level_1")) {
            region = component.long_name;
          }
          if (component.types.includes("postal_code")) {
            zipCode = component.long_name;
          }
        });

        updateFormData({
          lat: location.lat(),
          lng: location.lng(),
          home_address: address,
          city: city || formData.city,
          region: region || formData.region,
          postcode: zipCode || formData.postcode,
        });
      }
    });
  };

  return (
    <>
      <CardHeader>
        <CardTitle className="text-xl">Project Details</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Project Title & Description */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="title">Project Name *</Label>
              <Input
                id="title"
                type="text"
                placeholder="e.g., Kitchen renovation"
                value={formData.title}
                onChange={(e) => updateFormData({ title: e.target.value })}
                className="mt-2"
              />
            </div>
            <div>
              <Label htmlFor="buildingCategory">Building Category *</Label>
              <Select
                value={formData.buildingCategory?.toString() || ""}
                onValueChange={(value) => updateFormData({ buildingCategory: parseInt(value) })}
              >
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {BUILDING_CATEGORIES.map((cat) => (
                    <SelectItem key={cat.id} value={String(cat.id)}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="propertyType">Property Type *</Label>
            <Select
              value={formData.propertyType?.toString() || ""}
              onValueChange={(value) => updateFormData({ propertyType: parseInt(value) })}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select type" />
              </SelectTrigger>
              <SelectContent>
                {PROPERTY_TYPES.map((type) => (
                  <SelectItem key={type.id} value={String(type.id)}>
                    {type.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="description">Description *</Label>
            <Textarea
              id="description"
              placeholder="Please describe your project in detail..."
              value={formData.description}
              onChange={(e) => updateFormData({ description: e.target.value })}
              rows={4}
              className="mt-2"
            />
          </div>

          {/* Location Section */}
          <div className="border-t pt-6">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-orange-500" />
              <h3 className="text-lg font-medium">Project Location</h3>
            </div>

            <div>
              <Label htmlFor="location">Location Search</Label>
              <Input
                id="location"
                type="text"
                placeholder="Search for the project location..."
                value={formData.location || ""}
                onChange={(e) => updateFormData({ location: e.target.value })}
                onBlur={handleLocationSearch}
                className="mt-2"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <Label htmlFor="home_address">Address *</Label>
                <Input
                  id="home_address"
                  type="text"
                  placeholder="Street address"
                  value={formData.home_address}
                  onChange={(e) => updateFormData({ home_address: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="postcode">Postcode *</Label>
                <Input
                  id="postcode"
                  type="text"
                  placeholder="e.g., SW1A 1AA"
                  value={formData.postcode}
                  onChange={(e) => updateFormData({ postcode: e.target.value.toUpperCase() })}
                  className="mt-2"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              <div>
                <Label htmlFor="city">City</Label>
                <Input
                  id="city"
                  type="text"
                  placeholder="City"
                  value={formData.city || ""}
                  onChange={(e) => updateFormData({ city: e.target.value })}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="region">Region</Label>
                <Input
                  id="region"
                  type="text"
                  placeholder="Region"
                  value={formData.region || ""}
                  onChange={(e) => updateFormData({ region: e.target.value })}
                  className="mt-2"
                />
              </div>
            </div>

            {/* Google Map */}
            <div
              ref={mapRef}
              className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden mt-4"
              style={{ minHeight: "180px" }}
            >
              {!window.google && (
                <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                  Map loading...
                </div>
              )}
            </div>
          </div>

          {/* Keywords Section */}
          <div className="border-t pt-6">
            <Label>Project Keywords (Optional)</Label>
            <p className="text-sm text-gray-500 mb-3">Add keywords to help us find the perfect professionals for your project</p>

            <div className="mb-3">
              <Input
                placeholder="Add a keyword and press Enter"
                value={keywordInput}
                onChange={(e) => setKeywordInput(e.target.value)}
                onKeyPress={handleKeywordInputKeyPress}
                className="mb-2"
              />

              {/* Common keywords */}
              <div className="flex flex-wrap gap-2">
                {commonKeywords.slice(0, 10).map(keyword => (
                  <button
                    key={keyword}
                    onClick={() => addKeyword(keyword)}
                    className="text-xs px-2 py-1 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                    type="button"
                  >
                    {keyword}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected keywords */}
            {formData.keywords && formData.keywords.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.keywords.map(keyword => (
                  <Badge key={keyword} variant="secondary" className="flex items-center gap-1">
                    {keyword}
                    <X
                      className="w-3 h-3 cursor-pointer hover:text-red-500"
                      onClick={() => removeKeyword(keyword)}
                    />
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button
            onClick={onNext}
            className="bg-orange-500 hover:bg-orange-600"
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </>
  );
}
