import React from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Clock, Zap, Calendar, CalendarClock, Sparkles } from "lucide-react";

const urgencyOptions = [
  { value: "asap", label: "ASAP", description: "Need to start immediately", icon: Zap, color: "text-red-500" },
  { value: "within_month", label: "Within a month", description: "Ready to start soon", icon: Calendar, color: "text-orange-500" },
  { value: "within_3_months", label: "Within 3 months", description: "Planning ahead", icon: CalendarClock, color: "text-blue-500" },
  { value: "flexible", label: "Flexible", description: "No rush, take your time", icon: Sparkles, color: "text-green-500" },
];

export default function TimingBudgetStep({ formData, updateFormData, onNext, onBack }) {
  const canContinue = formData.urgency;

  return (
    <>
      <CardHeader className="px-4 sm:px-6">
        <div className="flex items-center gap-2 mb-1">
          <Clock className="w-5 h-5 text-orange-600" />
          <CardTitle className="text-lg sm:text-xl">How urgent is your project?</CardTitle>
        </div>
        <p className="text-sm text-gray-500">This helps us prioritize and match you with available professionals</p>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        {/* Mobile-friendly card selection */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
          {urgencyOptions.map((option) => {
            const isSelected = formData.urgency === option.value;
            const Icon = option.icon;
            return (
              <div
                key={option.value}
                onClick={() => updateFormData({ urgency: option.value })}
                className={`cursor-pointer border-2 rounded-xl p-4 transition-all active:scale-[0.98] ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50 shadow-md'
                    : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${isSelected ? 'bg-orange-100' : 'bg-gray-100'}`}>
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-orange-600' : option.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{option.label}</h4>
                    <p className="text-xs sm:text-sm text-gray-500 truncate">{option.description}</p>
                  </div>
                  {isSelected && (
                    <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation buttons - stack on mobile */}
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-6">
          <Button
            variant="outline"
            onClick={onBack}
            className="w-full sm:w-auto"
          >
            Back
          </Button>
          <Button
            onClick={onNext}
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600"
          >
            Continue
          </Button>
        </div>
      </CardContent>
    </>
  );
}
