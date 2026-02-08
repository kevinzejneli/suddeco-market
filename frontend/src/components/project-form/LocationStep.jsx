import React from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin } from "lucide-react";

const radiusOptions = [
  { value: 10, label: "10 miles" },
  { value: 25, label: "25 miles" },
  { value: 50, label: "50 miles" },
  { value: 100, label: "100 miles" },
];

export default function LocationStep({ formData, updateFormData, onNext, onBack }) {
  const canContinue = formData.postcode;

  return (
    <>
      <CardHeader>
        <CardTitle className="text-xl">Where is your project located?</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-8 h-8 text-orange-600" />
            </div>
            <p className="text-gray-600">
              We'll use this to connect you with professionals in your area
            </p>
          </div>

          <div>
            <Label htmlFor="postcode">Postcode *</Label>
            <Input
              id="postcode"
              type="text"
              placeholder="e.g., SW1A 1AA"
              value={formData.postcode}
              onChange={(e) => updateFormData({ postcode: e.target.value.toUpperCase() })}
              className="mt-2 text-center text-lg"
            />
          </div>

          <div>
            <Label htmlFor="radius">Search radius</Label>
            <Select 
              value={formData.radius_miles?.toString() || "25"} 
              onValueChange={(value) => updateFormData({ radius_miles: parseInt(value) })}
            >
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select search radius" />
              </SelectTrigger>
              <SelectContent>
                {radiusOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value.toString()}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-sm text-gray-500 mt-1">
              We'll find professionals within this distance from your postcode
            </p>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button
            onClick={onNext}
            disabled={!canContinue}
            className="bg-orange-500 hover:bg-orange-600"
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </>
  );
}