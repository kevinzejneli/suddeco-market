import React from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { professionalTypesForForm } from "@/constants/professionalTypes";
import { CheckSquare, Square, ChevronRight } from "lucide-react";

export default function ProfessionalSelectionStep({ formData, updateFormData, onNext, onBack }) {
  const selectedTypes = formData.professional_types || [];
  const allSelected = selectedTypes.length === professionalTypesForForm.length;

  const handleTypeToggle = (type) => {
    const currentTypes = formData.professional_types || [];
    const updatedTypes = currentTypes.includes(type)
      ? currentTypes.filter(t => t !== type)
      : [...currentTypes, type];

    updateFormData({ professional_types: updatedTypes });
  };

  const handleSelectAll = () => {
    if (allSelected) {
      // Deselect all
      updateFormData({ professional_types: [] });
    } else {
      // Select all
      updateFormData({ professional_types: professionalTypesForForm.map(t => t.value) });
    }
  };

  return (
    <>
      <CardHeader>
        <CardTitle className="text-xl">What types of professionals do you need?</CardTitle>
        <p className="text-gray-600">Select all that apply (optional) - we'll connect you with the right experts</p>
      </CardHeader>
      <CardContent>
        {/* Select All Button */}
        <div className="flex justify-end mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handleSelectAll}
            className="flex items-center gap-2"
          >
            {allSelected ? (
              <>
                <Square className="w-4 h-4" />
                Deselect All
              </>
            ) : (
              <>
                <CheckSquare className="w-4 h-4" />
                Select All
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
          {professionalTypesForForm.map((type) => (
            <div
              key={type.value}
              className={`flex items-center space-x-3 p-4 rounded-lg border-2 cursor-pointer transition-all hover:shadow-md ${
                selectedTypes.includes(type.value)
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
              onClick={() => handleTypeToggle(type.value)}
            >
              <Checkbox
                checked={selectedTypes.includes(type.value)}
                onChange={() => handleTypeToggle(type.value)}
              />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{type.label}</h3>
                <p className="text-sm text-gray-600">{type.description}</p>
              </div>
            </div>
          ))}
        </div>

        {selectedTypes.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Selected professionals:</h4>
            <div className="flex flex-wrap gap-2">
              {selectedTypes.map(type => {
                const professional = professionalTypesForForm.find(p => p.value === type);
                return (
                  <Badge key={type} variant="secondary">
                    {professional?.label || type}
                  </Badge>
                );
              })}
            </div>
          </div>
        )}

        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button
            onClick={onNext}
            className="bg-orange-500 hover:bg-orange-600"
          >
            {selectedTypes.length > 0
              ? `Continue (${selectedTypes.length} selected)`
              : "Skip for now"}
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </>
  );
}
