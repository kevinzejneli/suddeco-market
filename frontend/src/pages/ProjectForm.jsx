import { useState, useEffect } from "react";
import { Project, auth, getAuthToken } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";

import ProjectTypeStep from "../components/project-form/ProjectTypeStep";
import ProfessionalSelectionStep from "../components/project-form/ProfessionalSelectionStep";
import ProjectDetailsStep from "../components/project-form/ProjectDetailsStep";
import TimingBudgetStep from "../components/project-form/TimingBudgetStep";
import ContactStep from "../components/project-form/ContactStep";
import SuccessStep from "../components/project-form/SuccessStep";

const steps = [
  { id: 1, title: "Project Info", component: ProjectDetailsStep },
  { id: 2, title: "Project Type", component: ProjectTypeStep },
  { id: 3, title: "Professionals Needed", component: ProfessionalSelectionStep },
  { id: 4, title: "Timing & Budget", component: TimingBudgetStep },
  { id: 5, title: "Contact Info", component: ContactStep },
  { id: 6, title: "Success", component: SuccessStep }
];

export default function ProjectFormPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    project_types: [],
    professional_types: [],
    radius_miles: 25,
    title: "",
    description: "",
    keywords: [],
    image_urls: [],
    drawing_urls: [],
    ai_drawings: [],
    ai_results: [],
    ai_selected_templates: [],
    postcode: "",
    home_address: "",
    city: "",
    region: "",
    location: "",
    lat: null,
    lng: null,
    buildingCategory: null,
    propertyType: null,
    start_date: "",
    budget_min: "",
    budget_max: "",
    contact_name: "",
    contact_email: "",
    contact_phone: "",
    urgency: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [projectId, setProjectId] = useState(null);
  const [isPaid, setIsPaid] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);

  // Check if user is logged in on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = getAuthToken();
      if (token) {
        try {
          const userData = await auth.me();
          setUser(userData);
          setIsLoggedIn(true);
          // Pre-fill form data with user information
          setFormData(prev => ({
            ...prev,
            contact_name: `${userData.firstName || ''} ${userData.lastName || ''}`.trim(),
            contact_email: userData.email || '',
            contact_phone: userData.phone || '',
          }));
        } catch (error) {
          console.error('Failed to fetch user data:', error);
          setIsLoggedIn(false);
        }
      }
    };
    checkAuth();
  }, []);

  // Handle URL params for project type and payment return
  useEffect(() => {
    const projectType = searchParams.get('project_type');
    if (projectType) {
      setFormData(prev => ({
        ...prev,
        project_types: [projectType]
      }));
    }

    // Handle return from external payment (if user paid from project detail)
    const success = searchParams.get('success');
    const returnedProjectId = searchParams.get('project_id');

    if (success === 'true' && returnedProjectId) {
      setProjectId(returnedProjectId);
      setIsPaid(true);
      setCurrentStep(6); // Go to success step
      // Clean up URL params
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const handleNext = () => {
    if (currentStep < steps.length) {
      // Skip contact step (step 5) if user is logged in as a client (role: 'user')
      // Professionals need step 5 to enter client information
      if (currentStep === 4 && isLoggedIn && user?.role === 'user') {
        // Go directly from step 4 to success, triggering the submit
        handleSubmit();
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else {
      navigate(createPageUrl("Home"));
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      // Map form data to database schema
      let createdFrom, createdFor;

      if (isLoggedIn) {
        if (user.role === 'user') {
          // Client creating project for themselves
          createdFrom = user.email;
          createdFor = user.email;
        } else {
          // Professional creating project for a client
          createdFrom = user.email;
          createdFor = formData.contact_email || '';
        }
      } else {
        // Guest user
        createdFrom = "marketplace";
        createdFor = formData.contact_email || '';
      }

      const projectData = {
        name: formData.title,
        description: formData.description,
        projectType: (formData.project_types || []).join(', '),
        address: formData.home_address || '',
        zipCode: formData.postcode,
        city: formData.city || '',
        region: formData.region || '',
        location: formData.location || '',
        lat: formData.lat,
        lng: formData.lng,
        buildingCategory: formData.buildingCategory,
        propertyType: formData.propertyType,
        startDate: formData.start_date ? new Date(formData.start_date) : null,
        totalCost: formData.budget_max ? `£${formData.budget_min || 0} - £${formData.budget_max}` : '0',
        status: 'new',
        state: 'United Kingdom',
        specification: formData.urgency || 'standard',
        createdFrom: createdFrom,
        createdFor: createdFor,
        isPaid: 0, // Initially unpaid
      };

      const newProject = await Project.create(projectData);
      setProjectId(newProject.id);

      // Go directly to success step
      setCurrentStep(6);
    } catch (error) {
      console.error("Error submitting project:", error);
    }
    setIsSubmitting(false);
  };

  const updateFormData = (updates) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const CurrentStepComponent = steps[currentStep - 1].component;
  const isSuccessStep = currentStep === steps.length;
  const isContactStep = currentStep === steps.length - 1;

  // Don't show header/progress for success step
  const showHeader = !isSuccessStep;
  // Exclude success from progress, also exclude contact if logged in as client (role: 'user')
  const isClient = isLoggedIn && user?.role === 'user';
  const totalFormSteps = isClient ? steps.length - 2 : steps.length - 1;

  // Calculate display step number (adjust if logged in as client and past step 4)
  const displayStepNumber = isClient && currentStep > 4 ? currentStep - 1 : currentStep;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8">
      <div className="max-w-3xl mx-auto px-4">
        {showHeader && (
          <>
            <div className="flex items-center mb-8">
              <Button
                variant="outline"
                size="icon"
                onClick={handleBack}
                className="mr-4 rounded-full"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Tell us about your project</h1>
                <p className="text-gray-600 mt-1">We'll connect you with the right professionals</p>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-600">
                  Step {displayStepNumber} of {totalFormSteps}
                </span>
                <span className="text-sm text-gray-500">
                  {Math.round((displayStepNumber / totalFormSteps) * 100)}% Complete
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-orange-500 to-amber-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(displayStepNumber / totalFormSteps) * 100}%` }}
                ></div>
              </div>
            </div>
          </>
        )}

        <Card className="shadow-xl border-0">
          {isSuccessStep ? (
            <SuccessStep
              formData={formData}
              projectId={projectId}
              isPaid={isPaid}
            />
          ) : (
            <CurrentStepComponent
              formData={formData}
              updateFormData={updateFormData}
              onNext={handleNext}
              onBack={handleBack}
              onSubmit={handleSubmit}
              isSubmitting={isSubmitting}
              isLastStep={isContactStep}
              isProfessional={isLoggedIn && user?.role === 'professional'}
            />
          )}
        </Card>
      </div>
    </div>
  );
}
