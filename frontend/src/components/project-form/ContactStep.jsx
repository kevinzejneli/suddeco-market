import React from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Mail, Phone, MapPin } from "lucide-react";

export default function ContactStep({ formData, updateFormData, onSubmit, onBack, isSubmitting, isProfessional = false }) {
  const canSubmit = formData.contact_name && formData.contact_email && formData.home_address;

  return (
    <>
      <CardHeader>
        <CardTitle className="text-xl">
          {isProfessional ? "Client Contact Information" : "How can professionals contact you?"}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-orange-600" />
            </div>
            <p className="text-gray-600">
              {isProfessional
                ? "Enter your client's contact information for this project."
                : "We'll share your details with matched professionals so they can contact you about your project."
              }
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <Label htmlFor="contact_name">
                {isProfessional ? "Client Full Name *" : "Full Name *"}
              </Label>
              <div className="relative mt-2">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="contact_name"
                  type="text"
                  placeholder={isProfessional ? "Client's full name" : "Your full name"}
                  value={formData.contact_name}
                  onChange={(e) => updateFormData({ contact_name: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contact_email">
                {isProfessional ? "Client Email Address *" : "Email Address *"}
              </Label>
              <div className="relative mt-2">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="contact_email"
                  type="email"
                  placeholder={isProfessional ? "client.email@example.com" : "your.email@example.com"}
                  value={formData.contact_email}
                  onChange={(e) => updateFormData({ contact_email: e.target.value })}
                  className="pl-10"
                />
              </div>
            </div>

            <div>
              <Label htmlFor="contact_phone">
                {isProfessional ? "Client Phone Number (Optional)" : "Phone Number (Optional)"}
              </Label>
              <div className="relative mt-2">
                <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="contact_phone"
                  type="tel"
                  placeholder="07123 456789"
                  value={formData.contact_phone}
                  onChange={(e) => updateFormData({ contact_phone: e.target.value })}
                  className="pl-10"
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {isProfessional
                  ? "Adding a phone number allows you to contact the client more easily."
                  : "Adding a phone number allows professionals to contact you more quickly."
                }
              </p>
            </div>

            <div>
              <Label htmlFor="home_address">
                {isProfessional ? "Project Address *" : "Home Address *"}
              </Label>
              <div className="relative mt-2">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  id="home_address"
                  type="text"
                  placeholder="123 Main Street, City, Postcode"
                  value={formData.home_address}
                  onChange={(e) => updateFormData({ home_address: e.target.value })}
                  className="pl-10"
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">
                {isProfessional
                  ? "The address where this project will take place."
                  : "This helps professionals provide accurate quotes and understand travel requirements."
                }
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <Button variant="outline" onClick={onBack} disabled={isSubmitting}>
            Back
          </Button>
          <Button
            onClick={onSubmit}
            disabled={isSubmitting}
            className="bg-orange-500 hover:bg-orange-600"
          >
            {isSubmitting ? "Submitting..." : "Submit Project"}
          </Button>
        </div>
      </CardContent>
    </>
  );
}