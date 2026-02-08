import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  CheckCircle,
  Clock,
  Shield,
  Zap,
  ArrowRight,
  Loader2,
  Lock,
} from "lucide-react";

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
const PAYMENT_AMOUNT = 49.99;

export default function PaymentModal({
  open,
  onOpenChange,
  project,
  onPaymentSuccess
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayNow = async () => {
    if (!project?.id) {
      setError("Project information missing");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const response = await fetch(`${API_BASE}/payments/create-checkout-session`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projectId: project.id,
          amount: PAYMENT_AMOUNT,
          projectName: project.name || 'Project',
          returnUrl: window.location.href,
        }),
      });

      const data = await response.json();

      if (data.url) {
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
              <Lock className="w-8 h-8 text-orange-500" />
            </div>
          </div>
          <DialogTitle className="text-xl">Unlock Full Project Access</DialogTitle>
          <p className="text-gray-600 text-sm mt-2">
            Pay to unlock detailed scope of works, cost breakdowns, and full project management features.
          </p>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Project Info */}
          {project && (
            <Card className="bg-gray-50">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Project</h3>
                <p className="text-sm text-gray-600">{project.name || 'Unnamed Project'}</p>
                {project.city && (
                  <p className="text-xs text-gray-500 mt-1">{project.city}</p>
                )}
              </CardContent>
            </Card>
          )}

          {/* Payment Card */}
          <Card className="border-2 border-orange-500">
            <CardContent className="p-6">
              <div className="text-center mb-4">
                <Badge className="bg-orange-500 mb-2">Full Access</Badge>
                <div className="text-3xl font-bold text-orange-500">
                  £{PAYMENT_AMOUNT}
                </div>
                <p className="text-sm text-gray-500">One-time payment</p>
              </div>

              <ul className="space-y-2 mb-6">
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>Full scope of works breakdown</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>Detailed cost analysis</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>Material orders management</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>Evaluations & invoices</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Zap className="w-4 h-4 text-orange-500 flex-shrink-0" />
                  <span>Priority professional matching</span>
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
                    <CreditCard className="w-4 h-4 mr-2" />
                    Pay £{PAYMENT_AMOUNT}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg text-center text-sm">
              {error}
            </div>
          )}

          {/* Security Notice */}
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <Shield className="w-3 h-3" />
            <span>Secure payment powered by Stripe</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
