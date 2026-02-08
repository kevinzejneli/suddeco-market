import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Home, Users } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function ProjectCTA() {
  const navigate = useNavigate();

  return (
    <Card className="bg-gradient-to-r from-orange-500 to-amber-500 text-white border-0 shadow-xl my-12">
      <CardContent className="p-8 text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Home className="w-8 h-8" />
          <Users className="w-8 h-8" />
        </div>
        <h3 className="text-2xl md:text-3xl font-bold mb-4">Tell us about your project</h3>
        <p className="text-lg text-orange-100 mb-6 max-w-2xl mx-auto">
          Get matched with trusted professionals for your home renovation, extension, or design project.
          It's free and takes just a few minutes.
        </p>
        <Button
          onClick={() => navigate(createPageUrl("ProjectForm"))}
          size="lg"
          className="bg-white text-orange-600 hover:bg-gray-100 font-semibold px-8 py-3"
        >
          Start Your Project
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
      </CardContent>
    </Card>
  );
}