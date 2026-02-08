import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, UserPlus, ArrowRight, Clock, Zap, Shield, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function SuccessStep({ formData, projectId, isPaid }) {
  const navigate = useNavigate();

  return (
    <>
      <CardHeader className="text-center">
        <CheckCircle className="w-16 h-16 text-orange-500 mx-auto mb-4" />
        <CardTitle className="text-2xl">Project Submitted Successfully!</CardTitle>
        <p className="text-gray-600 pt-2">
          Thank you for submitting your project. We're now finding the best professionals for you.
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Payment Status Badge */}
          <div className="flex justify-center">
            {isPaid ? (
              <Badge className="bg-orange-500 text-white px-4 py-2 text-sm flex items-center gap-2">
                <Shield className="w-4 h-4" />
                Priority Listing - Paid
              </Badge>
            ) : (
              <Badge variant="secondary" className="px-4 py-2 text-sm flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Basic Listing - Unpaid
              </Badge>
            )}
          </div>

          {/* Status-specific info */}
          {isPaid ? (
            <div className="bg-orange-50 rounded-lg p-6 text-center border border-orange-200">
              <Zap className="w-8 h-8 text-orange-500 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-orange-800 mb-2">Priority Matching Active!</h3>
              <div className="space-y-3 text-sm text-orange-700">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                  <span>Your project is featured to top professionals</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                  <span>Expect responses within 12-24 hours</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-orange-200 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                  <span>Your project has a verified badge</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-50 rounded-lg p-6 text-center border border-gray-200">
              <Clock className="w-8 h-8 text-gray-500 mx-auto mb-3" />
              <h3 className="text-lg font-semibold text-gray-800 mb-2">What happens next?</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                  <span>We review your project requirements</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                  <span>We match you with available professionals</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                  <span>Professionals will contact you within 48-72 hours</span>
                </div>
              </div>

              {/* Upgrade prompt for unpaid */}
              <div className="mt-6 pt-4 border-t border-gray-200">
                <div className="flex items-start gap-3 text-left">
                  <AlertCircle className="w-5 h-5 text-orange-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-700 font-medium">Want faster responses?</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Upgrade to Priority Listing for faster matching and featured visibility.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Project Reference */}
          {projectId && (
            <div className="bg-gray-100 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600">
                Project Reference: <span className="font-mono font-semibold">#{projectId}</span>
              </p>
            </div>
          )}

          {/* Sign up suggestion */}
          <Card className="border-2 border-orange-200 bg-orange-50">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                  <UserPlus className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-orange-900 mb-2">Create Your Account</h3>
                  <p className="text-orange-800 text-sm mb-4">
                    Sign up to track your project progress, save favorite professionals, and manage all your home improvement projects in one place.
                  </p>
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className="bg-orange-500 hover:bg-orange-600"
                      onClick={() => navigate(createPageUrl("Register"))}
                    >
                      Sign Up Free
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => navigate(createPageUrl("Home"))}
                    >
                      Maybe Later
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="text-center">
            <p className="text-gray-600 mb-4">
              We'll send updates about your project to: <strong>{formData.contact_email}</strong>
            </p>
            <Button
              onClick={() => navigate(createPageUrl("Home"))}
              size="lg"
              className="bg-orange-500 hover:bg-orange-600"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </CardContent>
    </>
  );
}
