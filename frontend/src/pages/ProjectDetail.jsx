import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Project, ProjectRoom, Elements } from "@/api/entities";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Loader2,
  ArrowLeft,
  LayoutGrid,
  BarChart3,
  FileText,
  ChevronUp,
  ChevronDown,
  Info,
  Lock,
} from "lucide-react";
import ProjectInfoTab from "@/components/project-detail/ProjectInfoTab";
import AreasTab from "@/components/project-detail/AreasTab";
import ProjectDashboardTab from "@/components/project-detail/ProjectDashboardTab";
import ScopeOfWorksTab from "@/components/project-detail/ScopeOfWorksTab";
import PaymentModal from "@/components/PaymentModal";

export default function ProjectDetail() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const projectId = searchParams.get("id");

  const [project, setProject] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [elements, setElements] = useState([]);
  const [summary, setSummary] = useState(null);
  const [stages, setStages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("info");
  const [headerExpanded, setHeaderExpanded] = useState(true);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  // Check if project is paid - lock dashboard and scope tabs if not
  const isPaid = project?.isPaid === 1 || project?.isPaid === true;

  useEffect(() => {
    if (projectId) {
      loadAllData();
    }
  }, [projectId]);

  const loadAllData = async () => {
    setLoading(true);
    setError("");
    try {
      // Load project first (required) to check payment status
      const projectData = await Project.get(projectId);
      setProject(projectData);

      const projectIsPaid = projectData?.isPaid === 1 || projectData?.isPaid === true;

      // Always load rooms (needed for Areas tab which is not locked)
      const roomsData = await ProjectRoom.getByProject(projectId).catch((e) => {
        console.log("ProjectRoom API not available yet");
        return [];
      });
      setRooms(roomsData || []);

      // Only load elements, summary, stages, tasks, materials if project is paid
      if (projectIsPaid) {
        const [elementsData, summaryData, stagesData, tasksData, materialsData] = await Promise.all([
          Elements.getByProject(projectId).catch((e) => { console.log("Elements API not available yet"); return []; }),
          Elements.getSummary(projectId).catch((e) => { console.log("Summary API not available yet"); return null; }),
          Elements.getStages().catch((e) => { console.log("Stages API not available yet"); return []; }),
          Elements.getTasks().catch((e) => { console.log("Tasks API not available yet"); return []; }),
          Elements.getMaterials().catch((e) => { console.log("Materials API not available yet"); return []; }),
        ]);

        setElements(elementsData || []);
        setSummary(summaryData);
        setStages(stagesData || []);
        setTasks(tasksData || []);
        setMaterials(materialsData || []);
      } else {
        // Reset to empty arrays for unpaid projects
        setElements([]);
        setSummary(null);
        setStages([]);
        setTasks([]);
        setMaterials([]);
      }
    } catch (err) {
      console.error("Error loading project:", err);
      setError("Failed to load project. Please try again.");
    }
    setLoading(false);
  };

  const loadRooms = async () => {
    try {
      const roomsData = await ProjectRoom.getByProject(projectId);
      setRooms(roomsData);
    } catch (err) {
      console.error("Error loading rooms:", err);
    }
  };

  const loadElements = async () => {
    // Only load elements if project is paid
    if (!isPaid) return;

    try {
      const [elementsData, summaryData] = await Promise.all([
        Elements.getByProject(projectId),
        Elements.getSummary(projectId),
      ]);
      setElements(elementsData);
      setSummary(summaryData);
    } catch (err) {
      console.error("Error loading elements:", err);
    }
  };

  // Tab order for navigation
  const tabOrder = ["info", "areas", "dashboard", "scope"];

  // Locked tabs that require payment
  const lockedTabs = ["dashboard", "scope"];

  // Handle tab change - show payment modal if trying to access locked tab
  const handleTabChange = (tab) => {
    if (lockedTabs.includes(tab) && !isPaid) {
      setShowPaymentModal(true);
      return;
    }
    setActiveTab(tab);
  };

  // Handle successful payment
  const handlePaymentSuccess = async () => {
    setShowPaymentModal(false);
    // Reload all data to get updated payment status and load elements
    await loadAllData();
  };

  const loadProject = async () => {
    try {
      const projectData = await Project.get(projectId);
      setProject(projectData);
    } catch (err) {
      console.error("Error loading project:", err);
    }
  };

  const goToNextTab = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex < tabOrder.length - 1) {
      setActiveTab(tabOrder[currentIndex + 1]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToPreviousTab = () => {
    const currentIndex = tabOrder.indexOf(activeTab);
    if (currentIndex > 0) {
      setActiveTab(tabOrder[currentIndex - 1]);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-gray-50 p-6">
        <Alert>
          <AlertDescription>Project not found</AlertDescription>
        </Alert>
        <Button variant="outline" className="mt-4" onClick={() => navigate(-1)}>
          <ArrowLeft className="w-4 h-4 mr-2" />
          Go Back
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Project Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div
            className="flex items-center justify-between cursor-pointer"
            onClick={() => setHeaderExpanded(!headerExpanded)}
          >
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(-1);
                }}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-bold text-gray-900">{project.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <Badge variant="secondary">{project.projectType}</Badge>
                  <Badge
                    variant={project.status === 'completed' ? 'default' : 'outline'}
                    className={project.status === 'completed' ? 'bg-green-500' : ''}
                  >
                    {project.status}
                  </Badge>
                </div>
              </div>
            </div>
            <Button variant="ghost" size="icon">
              {headerExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </Button>
          </div>

          {headerExpanded && (
            <div className="mt-4 pl-14 grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
              {project.address && (
                <div>
                  <span className="text-gray-500">Address:</span>
                  <p className="font-medium">{project.address}</p>
                </div>
              )}
              {project.zipCode && (
                <div>
                  <span className="text-gray-500">Postcode:</span>
                  <p className="font-medium">{project.zipCode}</p>
                </div>
              )}
              {project.totalCost && project.totalCost !== '0' && (
                <div>
                  <span className="text-gray-500">Budget:</span>
                  <p className="font-medium">{project.totalCost}</p>
                </div>
              )}
              {project.startDate && (
                <div>
                  <span className="text-gray-500">Start Date:</span>
                  <p className="font-medium">{new Date(project.startDate).toLocaleDateString()}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={handleTabChange}>
          <TabsList className="grid w-full max-w-xl grid-cols-4 mb-6">
            <TabsTrigger value="info" className="flex items-center gap-2">
              <Info className="w-4 h-4" />
              Info
            </TabsTrigger>
            <TabsTrigger value="areas" className="flex items-center gap-2">
              <LayoutGrid className="w-4 h-4" />
              Areas
            </TabsTrigger>
            <TabsTrigger value="dashboard" className="flex items-center gap-2">
              {!isPaid && <Lock className="w-3 h-3" />}
              <BarChart3 className="w-4 h-4" />
              Dashboard
            </TabsTrigger>
            <TabsTrigger value="scope" className="flex items-center gap-2">
              {!isPaid && <Lock className="w-3 h-3" />}
              <FileText className="w-4 h-4" />
              Scope of Works
            </TabsTrigger>
          </TabsList>

          <TabsContent value="info">
            <ProjectInfoTab
              project={project}
              onUpdate={loadProject}
              onNext={goToNextTab}
            />
          </TabsContent>

          <TabsContent value="areas">
            <AreasTab
              project={project}
              rooms={rooms}
              onUpdate={loadRooms}
              onNext={goToNextTab}
              onPrevious={goToPreviousTab}
            />
          </TabsContent>

          <TabsContent value="dashboard">
            <ProjectDashboardTab
              project={project}
              rooms={rooms}
              elements={elements}
              summary={summary}
              onNext={goToNextTab}
              onPrevious={goToPreviousTab}
              isLocked={!isPaid}
              onUnlock={() => setShowPaymentModal(true)}
            />
          </TabsContent>

          <TabsContent value="scope">
            <ScopeOfWorksTab
              project={project}
              rooms={rooms}
              elements={elements}
              stages={stages}
              tasks={tasks}
              materials={materials}
              onUpdate={loadElements}
              onPrevious={goToPreviousTab}
              isLocked={!isPaid}
              onUnlock={() => setShowPaymentModal(true)}
            />
          </TabsContent>
        </Tabs>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        open={showPaymentModal}
        onOpenChange={setShowPaymentModal}
        project={project}
        onPaymentSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
