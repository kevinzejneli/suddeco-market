import React, { useState } from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  CheckCircle,
  Clock,
  Shield,
  Zap,
  ArrowRight,
  Loader2,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

const PAYMENT_AMOUNT = 49.99; // Fixed payment amount in GBP

export default function PaymentStep({ formData, projectId, onSkip, onPaymentComplete }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayNow = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/payments/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId,
          amount: PAYMENT_AMOUNT,
          projectName: formData.title || `Project by ${formData.contact_name}`,
        }),
      });

      const data = await response.json();

      if (data.url) {
        // Redirect to Stripe checkout
        window.location.href = data.url;
      } else {
        throw new Error(data.error || 'Failed to create checkout session');
      }
    } catch (err) {
      console.error('Payment error:', err);
      setError(err.message || 'Failed to initiate payment');
    }

    setLoading(false);
  };

  const handleSkipPayment = () => {
    onSkip();
  };

  return (
    <>
      <CardHeader className="text-center">
        <CreditCard className="w-16 h-16 text-orange-500 mx-auto mb-4" />
        <CardTitle className="text-2xl">Complete Your Project Listing</CardTitle>
        <p className="text-gray-600 pt-2">
          Pay now to get priority matching with top professionals
        </p>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Project Summary */}
          <Card className="bg-gray-50">
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-2">Project Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Project:</span>
                  <span className="font-medium">{formData.title || 'Your Project'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Location:</span>
                  <span className="font-medium">{formData.postcode || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Budget:</span>
                  <span className="font-medium">
                    {formData.budget_min && formData.budget_max
                      ? `£${formData.budget_min} - £${formData.budget_max}`
                      : 'Not specified'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Options */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Paid Option */}
            <Card className="border-2 border-orange-500 relative">
              <div className="absolute -top-3 left-4">
                <Badge className="bg-orange-500">Recommended</Badge>
              </div>
              <CardContent className="p-6 pt-8">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Priority Listing</h3>
                  <div className="text-3xl font-bold text-orange-500 mt-2">
                    £{PAYMENT_AMOUNT}
                  </div>
                  <p className="text-sm text-gray-500">One-time payment</p>
                </div>

                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm">
                    <Zap className="w-4 h-4 text-orange-500" />
                    <span>Priority matching with professionals</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <CheckCircle className="w-4 h-4 text-orange-500" />
                    <span>Featured in professional searches</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span>Faster response times</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm">
                    <Shield className="w-4 h-4 text-orange-500" />
                    <span>Verified project badge</span>
                  </li>
                </ul>

                <Button
                  onClick={handlePayNow}
                  disabled={loading}
                  className="w-full bg-orange-500 hover:bg-orange-600"
                  size="lg"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Pay Now
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>

            {/* Free Option */}
            <Card className="border-2 border-gray-200">
              <CardContent className="p-6 pt-8">
                <div className="text-center mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Basic Listing</h3>
                  <div className="text-3xl font-bold text-gray-500 mt-2">
                    Free
                  </div>
                  <p className="text-sm text-gray-500">Limited features</p>
                </div>

                <ul className="space-y-3 mb-6">
                  <li className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>Standard matching queue</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle className="w-4 h-4" />
                    <span>Basic visibility</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-400 line-through">
                    <Zap className="w-4 h-4" />
                    <span>Priority matching</span>
                  </li>
                  <li className="flex items-center gap-2 text-sm text-gray-400 line-through">
                    <Shield className="w-4 h-4" />
                    <span>Verified badge</span>
                  </li>
                </ul>

                <Button
                  onClick={handleSkipPayment}
                  variant="outline"
                  className="w-full"
                  size="lg"
                >
                  Continue Free
                </Button>
              </CardContent>
            </Card>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 p-4 rounded-lg text-center">
              {error}
            </div>
          )}

          {/* Security Notice */}
          <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
            <Shield className="w-4 h-4" />
            <span>Secure payment powered by Stripe</span>
          </div>
        </div>
      </CardContent>
    </>
  );
}
