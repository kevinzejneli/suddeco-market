import React, { useState, useEffect, useRef } from "react";
import { Project, Lead } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Plus, Settings, ArrowRight } from "lucide-react";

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

export default function ProjectInfoTab({ project, onUpdate, onNext }) {
  const [formData, setFormData] = useState({
    name: "",
    buildingCategory: "",
    propertyType: "",
    description: "",
    location: "",
    address: "",
    zipCode: "",
    city: "",
    region: "",
    lat: null,
    lng: null,
    createdFor: "",
  });
  const [saving, setSaving] = useState(false);
  const [clients, setClients] = useState([]);
  const [loadingClients, setLoadingClients] = useState(false);
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);

  // Load project data
  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name || "",
        buildingCategory: project.buildingCategory ? String(project.buildingCategory) : "",
        propertyType: project.propertyType ? String(project.propertyType) : "",
        description: project.description || "",
        location: project.location || "",
        address: project.address || "",
        zipCode: project.zipCode || "",
        city: project.city || "",
        region: project.region || "",
        lat: project.lat || null,
        lng: project.lng || null,
        createdFor: project.createdFor || "",
      });
    }
  }, [project]);

  // Load clients
  useEffect(() => {
    const loadClients = async () => {
      setLoadingClients(true);
      try {
        const leadsData = await Lead.list().catch(() => []);
        setClients(leadsData || []);
      } catch (error) {
        console.error("Error loading clients:", error);
        setClients([]);
      }
      setLoadingClients(false);
    };
    loadClients();
  }, []);

  // Initialize Google Maps
  useEffect(() => {
    if (mapRef.current && window.google) {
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

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      await Project.update(project.id, {
        name: formData.name,
        buildingCategory: formData.buildingCategory ? parseInt(formData.buildingCategory) : null,
        propertyType: formData.propertyType ? parseInt(formData.propertyType) : null,
        description: formData.description,
        location: formData.location,
        address: formData.address,
        zipCode: formData.zipCode,
        city: formData.city,
        region: formData.region,
        lat: formData.lat,
        lng: formData.lng,
        createdFor: formData.createdFor,
      });
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error saving project:", error);
    }
    setSaving(false);
  };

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

        setFormData(prev => ({
          ...prev,
          lat: location.lat(),
          lng: location.lng(),
          address: address,
          city: city || prev.city,
          region: region || prev.region,
          zipCode: zipCode || prev.zipCode,
        }));
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Header with Save button */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-gray-900">Project Info</h1>
        <Button
          onClick={handleSave}
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
          Save
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Project Details Card */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Project Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Name */}
            <div>
              <label className="text-sm text-gray-500">Name</label>
              <Input
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="mt-1"
              />
            </div>

            {/* Building Category & Property Type */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Building Category*</label>
                <Select
                  value={formData.buildingCategory}
                  onValueChange={(value) => handleChange("buildingCategory", value)}
                >
                  <SelectTrigger className="mt-1">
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
              <div>
                <label className="text-sm text-gray-500">Property Type*</label>
                <Select
                  value={formData.propertyType}
                  onValueChange={(value) => handleChange("propertyType", value)}
                >
                  <SelectTrigger className="mt-1">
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
            </div>

            {/* Description */}
            <div>
              <label className="text-sm text-gray-500">Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => handleChange("description", e.target.value)}
                className="mt-1 min-h-[80px]"
              />
            </div>
          </CardContent>
        </Card>

        {/* Project Location Card */}
        <Card>
          <CardHeader className="pb-4">
            <CardTitle className="text-lg">Project Location</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Location Search */}
            <div>
              <label className="text-sm text-gray-500">Location</label>
              <Input
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                onBlur={handleLocationSearch}
                placeholder="Search for the project location."
                className="mt-1"
              />
            </div>

            {/* Address & ZipCode */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">Address*</label>
                <Input
                  value={formData.address}
                  onChange={(e) => handleChange("address", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-gray-500">ZipCode*</label>
                <Input
                  value={formData.zipCode}
                  onChange={(e) => handleChange("zipCode", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            {/* City & Region */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-sm text-gray-500">City*</label>
                <Input
                  value={formData.city}
                  onChange={(e) => handleChange("city", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <label className="text-sm text-gray-500">Region*</label>
                <Input
                  value={formData.region}
                  onChange={(e) => handleChange("region", e.target.value)}
                  className="mt-1"
                />
              </div>
            </div>

            {/* Google Map */}
            <div
              ref={mapRef}
              className="w-full h-48 bg-gray-200 rounded-lg overflow-hidden"
              style={{ minHeight: "200px" }}
            >
              {!window.google && (
                <div className="flex items-center justify-center h-full text-gray-500 text-sm">
                  Map loading...
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Client Card */}
      <Card>
        <CardHeader className="pb-4">
          <CardTitle className="text-lg">Project Client</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="max-w-md">
            <Select
              value={formData.createdFor}
              onValueChange={(value) => handleChange("createdFor", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a client" />
              </SelectTrigger>
              <SelectContent>
                {loadingClients ? (
                  <div className="p-2 text-center text-gray-500">Loading...</div>
                ) : clients.length > 0 ? (
                  clients.map((client) => (
                    <SelectItem key={client.email} value={client.email}>
                      {client.email}
                    </SelectItem>
                  ))
                ) : (
                  <div className="p-2 text-center text-gray-500">No clients found</div>
                )}
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center gap-4">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white">
              <Plus className="w-4 h-4 mr-2" />
              Create new client
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Client Permissions
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Next Button */}
      {onNext && (
        <div className="flex justify-end pt-4">
          <Button
            onClick={onNext}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6"
          >
            Next
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
}
