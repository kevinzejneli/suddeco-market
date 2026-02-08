import { useState, useEffect, useRef } from "react";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Check, ChevronRight, Ruler, Home, Layers, Edit3, X, Hammer, PoundSterling, Info, ChevronDown, Upload, FileImage, Sparkles, Trash2, Loader2, Wand2 } from "lucide-react";

const projectTypes = [
  {
    id: 1,
    value: "new_build",
    label: "New Build",
    description: "Constructing a brand-new structure and completing the interior fit-out."
  },
  {
    id: 2,
    value: "home_extension",
    label: "Home Extension",
    description: "Expanding an existing structure and completing the interior fit-out."
  },
  {
    id: 3,
    value: "loft_conversion",
    label: "Loft Conversion",
    description: "Adding living space in the attic."
  },
  {
    id: 4,
    value: "basement_conversion",
    label: "Basement Conversion",
    description: "Transforming cellar space."
  },
  {
    id: 5,
    value: "garage_conversion",
    label: "Garage Conversion",
    description: "Converting garage to habitable room."
  },
  {
    id: 6,
    value: "renovation",
    label: "Renovation",
    description: "Updating finishes and fittings while maintaining the existing layout."
  },
  {
    id: 7,
    value: "redesign",
    label: "Redesign",
    description: "Altering the layout of a structure or room with updated fittings and finishes."
  }
];

export default function ProjectTypeStep({ formData, updateFormData, onNext }) {
  const [activeTab, setActiveTab] = useState("templates");
  const [selectedType, setSelectedType] = useState(formData.project_types?.[0] || null);
  const [templateProjects, setTemplateProjects] = useState([]);
  const [selectedTemplates, setSelectedTemplates] = useState(formData.templates || []);
  const [templateDimensions, setTemplateDimensions] = useState({});
  const [loading, setLoading] = useState(false);
  const [viewDetailsTemplate, setViewDetailsTemplate] = useState(null);

  // AI Drawing upload state
  const [aiDrawings, setAiDrawings] = useState(formData.ai_drawings || []);
  const [aiProcessing, setAiProcessing] = useState(false);
  const [aiError, setAiError] = useState(null);
  const [aiResults, setAiResults] = useState(formData.ai_results || []);
  const [selectedAiTemplates, setSelectedAiTemplates] = useState(formData.ai_selected_templates || []);
  const fileInputRef = useRef(null);

  // Fetch template projects when a type is selected
  useEffect(() => {
    if (selectedType) {
      const typeObj = projectTypes.find(t => t.value === selectedType);
      if (typeObj) {
        fetchTemplateProjects(typeObj.id);
      }
    } else {
      setTemplateProjects([]);
    }
  }, [selectedType]);

  const fetchTemplateProjects = async (typeId) => {
    setLoading(true);
    try {
      const response = await fetch(`https://api.suddeco.com/template/public?projectTypeIds=${typeId}`);
      const result = await response.json();
      if (result.success && result.data) {
        setTemplateProjects(result.data);
      } else {
        setTemplateProjects([]);
      }
    } catch (error) {
      console.error("Error fetching template projects:", error);
      setTemplateProjects([]);
    }
    setLoading(false);
  };

  const handleTypeSelect = (typeValue) => {
    setSelectedType(typeValue);
    setSelectedTemplates([]);
    setTemplateDimensions({});
    updateFormData({ project_types: [typeValue], templates: [] });
  };

  const handleTemplateSelect = (template) => {
    const isAlreadySelected = selectedTemplates.some(t => t.id === template.id);

    let newSelectedTemplates;
    let newDimensions = { ...templateDimensions };

    if (isAlreadySelected) {
      // Remove from selection
      newSelectedTemplates = selectedTemplates.filter(t => t.id !== template.id);
      delete newDimensions[template.id];
    } else {
      // Add to selection with initial dimensions from template
      newSelectedTemplates = [...selectedTemplates, template];
      newDimensions[template.id] = {
        width: template.width || "",
        height: template.height || "",
        depth: template.deepth || ""
      };
    }

    setSelectedTemplates(newSelectedTemplates);
    setTemplateDimensions(newDimensions);

    // Update form data with selected templates and their dimensions
    updateFormData({
      project_types: [selectedType],
      templates: newSelectedTemplates.map(t => ({
        id: t.id,
        name: t.name,
        roomId: t.roomId,
        roomName: t.Room?.name || "",
        width: newDimensions[t.id]?.width || t.width,
        height: newDimensions[t.id]?.height || t.height,
        depth: newDimensions[t.id]?.depth || t.deepth
      }))
    });
  };

  const handleDimensionChange = (templateId, field, value) => {
    const newDimensions = {
      ...templateDimensions,
      [templateId]: {
        ...templateDimensions[templateId],
        [field]: value
      }
    };
    setTemplateDimensions(newDimensions);

    // Update form data with new dimensions
    updateFormData({
      project_types: [selectedType],
      templates: selectedTemplates.map(t => ({
        id: t.id,
        name: t.name,
        roomId: t.roomId,
        roomName: t.Room?.name || "",
        width: parseFloat(newDimensions[t.id]?.width) || t.width || 0,
        height: parseFloat(newDimensions[t.id]?.height) || t.height || 0,
        depth: parseFloat(newDimensions[t.id]?.depth) || t.deepth || 0
      }))
    });
  };

  const removeTemplate = (template) => {
    const newSelectedTemplates = selectedTemplates.filter(t => t.id !== template.id);
    const newDimensions = { ...templateDimensions };
    delete newDimensions[template.id];

    setSelectedTemplates(newSelectedTemplates);
    setTemplateDimensions(newDimensions);

    updateFormData({
      project_types: [selectedType],
      templates: newSelectedTemplates.map(t => ({
        id: t.id,
        name: t.name,
        roomId: t.roomId,
        roomName: t.Room?.name || "",
        width: newDimensions[t.id]?.width || t.width,
        height: newDimensions[t.id]?.height || t.height,
        depth: newDimensions[t.id]?.depth || t.deepth
      }))
    });
  };

  const handleContinue = () => {
    if (canContinue) {
      onNext();
    }
  };

  // AI Drawing upload handlers
  const handleDrawingUpload = (e) => {
    const files = Array.from(e.target.files);
    if (files.length === 0) return;

    const newDrawings = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      preview: URL.createObjectURL(file),
      status: 'pending'
    }));

    const updatedDrawings = [...aiDrawings, ...newDrawings];
    setAiDrawings(updatedDrawings);
    updateFormData({ ai_drawings: updatedDrawings });

    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeDrawing = (drawingId) => {
    const updatedDrawings = aiDrawings.filter(d => d.id !== drawingId);
    setAiDrawings(updatedDrawings);
    updateFormData({ ai_drawings: updatedDrawings });
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();

    const files = Array.from(e.dataTransfer.files).filter(file =>
      file.type.startsWith('image/') || file.type === 'application/pdf'
    );

    if (files.length === 0) return;

    const newDrawings = files.map(file => ({
      id: Date.now() + Math.random(),
      file,
      name: file.name,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      status: 'pending'
    }));

    const updatedDrawings = [...aiDrawings, ...newDrawings];
    setAiDrawings(updatedDrawings);
    updateFormData({ ai_drawings: updatedDrawings });
  };

  // Send drawings to AI for analysis
  const handleAnalyzeWithAI = async () => {
    if (aiDrawings.length === 0) return;

    setAiProcessing(true);
    setAiError(null);

    try {
      const formDataToSend = new FormData();

      // Append each file to FormData
      aiDrawings.forEach((drawing, index) => {
        if (drawing.file) {
          formDataToSend.append('files', drawing.file);
        }
      });

      const response = await fetch('https://api.suddeco.com/ai/analyze-drawings', {
        method: 'POST',
        body: formDataToSend,
      });

      if (!response.ok) {
        throw new Error('Failed to analyze drawings');
      }

      const result = await response.json();

      if (result.success && result.data) {
        setAiResults(result.data);
        updateFormData({ ai_results: result.data });
      } else {
        throw new Error(result.message || 'Analysis failed');
      }
    } catch (error) {
      console.error('AI analysis error:', error);
      setAiError(error.message || 'Failed to analyze drawings. Please try again.');
    } finally {
      setAiProcessing(false);
    }
  };

  // Handle AI template selection
  const handleAiTemplateSelect = (template) => {
    const isAlreadySelected = selectedAiTemplates.some(t => t.id === template.id);

    let newSelectedTemplates;
    if (isAlreadySelected) {
      newSelectedTemplates = selectedAiTemplates.filter(t => t.id !== template.id);
    } else {
      newSelectedTemplates = [...selectedAiTemplates, template];
    }

    setSelectedAiTemplates(newSelectedTemplates);
    updateFormData({ ai_selected_templates: newSelectedTemplates });
  };

  // Can continue if templates tab has a type selected OR if AI tab has drawings
  const canContinue = activeTab === "templates"
    ? selectedType !== null
    : aiDrawings.length > 0;

  // Format dimensions
  const formatDimensions = (width, height, depth) => {
    if (!width && !height && !depth) return null;
    return `${width || 0}m × ${depth || 0}m × ${height || 0}m`;
  };

  // Count structures
  const countStructures = (template) => {
    let count = 0;
    if (template.floorStructures?.length) count += template.floorStructures.length;
    if (template.wallStructures?.length) count += template.wallStructures.length;
    if (template.roofStructures?.length) count += template.roofStructures.length;
    if (template.roofLights?.length) count += template.roofLights.length;
    return count;
  };

  // Calculate total cost from Elements
  const calculateTotalCost = (template) => {
    if (!template.Elements || template.Elements.length === 0) return null;

    let totalCost = 0;
    template.Elements.forEach(element => {
      const materialCost = parseFloat(element.materialCost) || 0;
      const labourCost = parseFloat(element.labourCost) || 0;
      const qty = parseFloat(element.qty) || 0;
      totalCost += (materialCost + labourCost) * qty;
    });

    return totalCost;
  };

  // Get unique stages from Elements
  const getStages = (template) => {
    if (!template.Elements || template.Elements.length === 0) return [];

    const stagesMap = new Map();
    template.Elements.forEach(element => {
      if (element.Stage) {
        stagesMap.set(element.Stage.id, element.Stage.stage);
      }
    });

    return Array.from(stagesMap.values()).slice(0, 3); // Return first 3 stages
  };

  // Count total elements/items
  const countElements = (template) => {
    return template.Elements?.length || 0;
  };

  // Organize elements by stages
  const organizeElementsByStages = (template) => {
    if (!template.Elements || template.Elements.length === 0) return [];

    const stagesMap = new Map();

    template.Elements.forEach(element => {
      if (element.Stage) {
        const stageId = element.Stage.id;
        const stageName = element.Stage.stage;

        if (!stagesMap.has(stageId)) {
          stagesMap.set(stageId, {
            id: stageId,
            name: stageName,
            priority: element.Stage.priority,
            elements: []
          });
        }

        stagesMap.get(stageId).elements.push(element);
      }
    });

    // Convert to array and sort by priority
    const stages = Array.from(stagesMap.values());
    stages.sort((a, b) => (a.priority || 999) - (b.priority || 999));

    return stages;
  };

  // Calculate cost for a single task/element
  const calculateElementCost = (element) => {
    const materialCost = parseFloat(element.materialCost) || 0;
    const labourCost = parseFloat(element.labourCost) || 0;
    const qty = parseFloat(element.qty) || 0;
    return (materialCost + labourCost) * qty;
  };

  // Calculate total cost for a stage
  const calculateStageCost = (stage) => {
    return stage.elements.reduce((total, element) => {
      return total + calculateElementCost(element);
    }, 0);
  };

  return (
    <>
      <CardHeader className="px-4 sm:px-6">
        <CardTitle className="text-lg sm:text-xl">What type of project do you need help with?</CardTitle>
        <p className="text-gray-600 text-sm mt-1">Choose from templates or upload drawings for AI analysis</p>
      </CardHeader>
      <CardContent className="px-4 sm:px-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="templates" className="flex items-center gap-2">
              <Layers className="w-4 h-4" />
              Select from Templates
            </TabsTrigger>
            <TabsTrigger value="ai-upload" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              Upload Drawings to AI
            </TabsTrigger>
          </TabsList>

          {/* Templates Tab */}
          <TabsContent value="templates" className="mt-0">
            {/* Project Type Cards - First Row */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-4 sm:mb-6">
          {projectTypes.slice(0, 5).map((type) => {
            const isSelected = selectedType === type.value;
            return (
              <div
                key={type.value}
                onClick={() => handleTypeSelect(type.value)}
                className={`cursor-pointer border-2 rounded-xl p-3 sm:p-4 text-center transition-all hover:shadow-lg active:scale-[0.98] relative bg-white ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50 shadow-md'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
                <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">{type.label}</h3>
                <p className="text-xs text-gray-500 leading-relaxed hidden sm:block">{type.description}</p>
              </div>
            );
          })}
        </div>

        {/* Second row of project types */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8 max-w-md mx-auto">
          {projectTypes.slice(5).map((type) => {
            const isSelected = selectedType === type.value;
            return (
              <div
                key={type.value}
                onClick={() => handleTypeSelect(type.value)}
                className={`cursor-pointer border-2 rounded-xl p-3 sm:p-4 text-center transition-all hover:shadow-lg active:scale-[0.98] relative bg-white ${
                  isSelected
                    ? 'border-orange-500 bg-orange-50 shadow-md'
                    : 'border-gray-100 hover:border-gray-200'
                }`}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                    <Check className="w-3 h-3 text-white" />
                  </div>
                )}
                <h3 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">{type.label}</h3>
                <p className="text-xs text-gray-500 leading-relaxed hidden sm:block">{type.description}</p>
              </div>
            );
          })}
        </div>

        {/* Template Projects Section */}
        {selectedType && (
          <div className="border-t pt-6">
            <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-4">
              Choose from Template Projects
              <span className="text-sm font-normal text-gray-500 ml-2">(Optional - Select multiple)</span>
            </h3>

            {loading ? (
              <div className="flex justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
              </div>
            ) : templateProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                {templateProjects.map((template) => {
                  const isTemplateSelected = selectedTemplates.some(t => t.id === template.id);
                  const dimensions = formatDimensions(template.width, template.height, template.deepth);
                  const structureCount = countStructures(template);
                  const totalCost = calculateTotalCost(template);
                  const elementCount = countElements(template);
                  const stages = getStages(template);

                  return (
                    <div
                      key={template.id}
                      onClick={() => handleTemplateSelect(template)}
                      className={`cursor-pointer border-2 rounded-xl p-4 transition-all hover:shadow-lg active:scale-[0.98] relative ${
                        isTemplateSelected
                          ? 'border-orange-500 bg-orange-50'
                          : 'border-gray-200 hover:border-gray-300 bg-white'
                      }`}
                    >
                      {isTemplateSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}

                      {/* Room Type Badge */}
                      {template.Room && (
                        <Badge variant="secondary" className="mb-2 text-xs">
                          {template.Room.type || 'Room'}
                        </Badge>
                      )}

                      {/* Template Name */}
                      <h4 className="font-semibold text-gray-900 text-sm sm:text-base pr-6">{template.name}</h4>

                      {/* Room Name */}
                      {template.Room?.name && (
                        <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                          <Home className="w-3 h-3" />
                          {template.Room.name}
                        </p>
                      )}

                      {/* Description */}
                      {(template.description || template.Room?.description) && (
                        <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                          {template.description || template.Room?.description}
                        </p>
                      )}

                      {/* Dimensions */}
                      {dimensions && (
                        <div className="flex items-center gap-1 mt-3 text-xs text-gray-600">
                          <Ruler className="w-3 h-3" />
                          <span>{dimensions}</span>
                        </div>
                      )}

                      {/* Structures Info */}
                      {structureCount > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                          <Layers className="w-3 h-3" />
                          <span>{structureCount} structure{structureCount > 1 ? 's' : ''} included</span>
                        </div>
                      )}

                      {/* Elements Count */}
                      {elementCount > 0 && (
                        <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                          <Hammer className="w-3 h-3" />
                          <span>{elementCount} item{elementCount > 1 ? 's' : ''}</span>
                        </div>
                      )}

                      {/* Estimated Cost */}
                      {totalCost !== null && totalCost > 0 && (
                        <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-orange-600">
                          <PoundSterling className="w-3 h-3" />
                          <span>Est. £{totalCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}</span>
                        </div>
                      )}

                      {/* Stages Included */}
                      {stages.length > 0 && (
                        <div className="mt-3">
                          <p className="text-xs font-medium text-gray-700 mb-1">Includes:</p>
                          <div className="flex flex-wrap gap-1">
                            {stages.map((stage, idx) => (
                              <Badge key={idx} variant="outline" className="text-xs py-0 bg-gray-50">
                                {stage}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* View Details Button */}
                      {elementCount > 0 && (
                        <div onClick={(e) => e.stopPropagation()}>
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="w-full mt-3 text-xs h-8"
                              >
                                <Info className="w-3 h-3 mr-1" />
                                View Details
                              </Button>
                            </DialogTrigger>
                          <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                            <DialogHeader>
                              <DialogTitle>{template.name} - Project Details</DialogTitle>
                            </DialogHeader>

                            {/* Total Cost Summary */}
                            {totalCost !== null && totalCost > 0 && (
                              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-700">Estimated Total Cost</span>
                                  <span className="text-xl font-bold text-orange-600">
                                    £{totalCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                                  </span>
                                </div>
                              </div>
                            )}

                            {/* Stages and Tasks */}
                            <div className="space-y-3">
                              {organizeElementsByStages(template).map((stage, index) => {
                                const stageCost = calculateStageCost(stage);
                                return (
                                  <Collapsible key={stage.id} defaultOpen={index === 0}>
                                    <div className="border rounded-lg overflow-hidden">
                                      {/* Stage Header */}
                                      <CollapsibleTrigger className="w-full bg-gray-100 px-4 py-3 border-b hover:bg-gray-150 transition-colors">
                                        <div className="flex items-center justify-between">
                                          <div className="flex items-center gap-2">
                                            <ChevronDown className="w-4 h-4 transition-transform duration-200 data-[state=closed]:-rotate-90" />
                                            <h3 className="font-semibold text-gray-900 text-left">{stage.name}</h3>
                                          </div>
                                          <span className="text-sm font-medium text-orange-600">
                                            £{stageCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                                          </span>
                                        </div>
                                      </CollapsibleTrigger>

                                      {/* Tasks Table */}
                                      <CollapsibleContent>
                                        <div className="overflow-x-auto">
                                          <table className="w-full text-sm">
                                            <thead className="bg-gray-50 text-xs">
                                              <tr>
                                                <th className="px-4 py-2 text-left font-medium text-gray-700">Task</th>
                                                <th className="px-4 py-2 text-center font-medium text-gray-700">Quantity</th>
                                                <th className="px-4 py-2 text-center font-medium text-gray-700">Unit</th>
                                                <th className="px-4 py-2 text-right font-medium text-gray-700">Total Cost</th>
                                              </tr>
                                            </thead>
                                            <tbody className="divide-y divide-gray-200">
                                              {stage.elements.map((element) => {
                                                const elementCost = calculateElementCost(element);
                                                return (
                                                  <tr key={element.id} className="hover:bg-gray-50">
                                                    <td className="px-4 py-3 text-gray-900">
                                                      {element.Task?.displayName || element.Task?.task || element.element || 'N/A'}
                                                    </td>
                                                    <td className="px-4 py-3 text-center text-gray-700">
                                                      {element.qty ? parseFloat(element.qty).toFixed(2) : '0.00'}
                                                    </td>
                                                    <td className="px-4 py-3 text-center text-gray-700">
                                                      {element.Task?.unit || 'N/A'}
                                                    </td>
                                                    <td className="px-4 py-3 text-right text-gray-900 font-medium">
                                                      £{elementCost.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    </td>
                                                  </tr>
                                                );
                                              })}
                                            </tbody>
                                          </table>
                                        </div>
                                      </CollapsibleContent>
                                    </div>
                                  </Collapsible>
                                );
                              })}
                            </div>

                            {/* No Elements Message */}
                            {organizeElementsByStages(template).length === 0 && (
                              <div className="text-center py-8 text-gray-500">
                                <p>No detailed information available for this template.</p>
                              </div>
                            )}
                          </DialogContent>
                        </Dialog>
                        </div>
                      )}

                      {/* Structure Tags */}
                      {(template.floorStructures?.length > 0 || template.wallStructures?.length > 0 || template.roofStructures?.length > 0) && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {template.floorStructures?.slice(0, 2).map((s) => (
                            <Badge key={`floor-${s.id}`} variant="outline" className="text-xs py-0">
                              {s.name}
                            </Badge>
                          ))}
                          {template.wallStructures?.slice(0, 1).map((s) => (
                            <Badge key={`wall-${s.id}`} variant="outline" className="text-xs py-0">
                              {s.name}
                            </Badge>
                          ))}
                          {template.roofStructures?.slice(0, 1).map((s) => (
                            <Badge key={`roof-${s.id}`} variant="outline" className="text-xs py-0">
                              {s.name}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 bg-gray-50 rounded-xl">
                <p className="text-gray-500">No template projects available for this type.</p>
                <p className="text-sm text-gray-400 mt-1">You can still continue with a custom project.</p>
              </div>
            )}
          </div>
        )}

        {/* Selected Templates with Dimension Editors */}
        {selectedTemplates.length > 0 && (
          <div className="border-t mt-6 pt-6">
            <div className="flex items-center gap-2 mb-4">
              <Edit3 className="w-5 h-5 text-orange-600" />
              <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                Customize Selected Templates ({selectedTemplates.length})
              </h3>
            </div>
            <p className="text-sm text-gray-500 mb-4">
              Adjust the dimensions for each template to match your space.
            </p>

            <div className="space-y-4">
              {selectedTemplates.map((template) => {
                const dims = templateDimensions[template.id] || {
                  width: template.width || "",
                  height: template.height || "",
                  depth: template.deepth || ""
                };
                const floorArea = dims.width && dims.depth
                  ? (parseFloat(dims.width) * parseFloat(dims.depth)).toFixed(2)
                  : null;

                return (
                  <div
                    key={template.id}
                    className="bg-orange-50 border border-orange-200 rounded-xl p-4"
                  >
                    {/* Template Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="font-semibold text-gray-900">{template.name}</h4>
                        {template.Room?.name && (
                          <p className="text-sm text-gray-600 flex items-center gap-1 mt-1">
                            <Home className="w-3 h-3" />
                            {template.Room.name}
                          </p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeTemplate(template)}
                        className="p-1 hover:bg-orange-200 rounded-full transition-colors"
                      >
                        <X className="w-4 h-4 text-orange-600" />
                      </button>
                    </div>

                    {/* Dimension Inputs */}
                    <div className="grid grid-cols-3 gap-3">
                      <div className="space-y-1">
                        <Label htmlFor={`width-${template.id}`} className="text-xs font-medium text-gray-700">
                          Width (m)
                        </Label>
                        <Input
                          id={`width-${template.id}`}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          value={dims.width}
                          onChange={(e) => handleDimensionChange(template.id, 'width', e.target.value)}
                          className="text-center h-9 text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor={`depth-${template.id}`} className="text-xs font-medium text-gray-700">
                          Depth (m)
                        </Label>
                        <Input
                          id={`depth-${template.id}`}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          value={dims.depth}
                          onChange={(e) => handleDimensionChange(template.id, 'depth', e.target.value)}
                          className="text-center h-9 text-sm"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label htmlFor={`height-${template.id}`} className="text-xs font-medium text-gray-700">
                          Height (m)
                        </Label>
                        <Input
                          id={`height-${template.id}`}
                          type="number"
                          step="0.01"
                          min="0"
                          placeholder="0.00"
                          value={dims.height}
                          onChange={(e) => handleDimensionChange(template.id, 'height', e.target.value)}
                          className="text-center h-9 text-sm"
                        />
                      </div>
                    </div>

                    {/* Calculated Area */}
                    {floorArea && (
                      <div className="mt-3 text-sm text-gray-700">
                        <span className="font-medium">Floor Area:</span> {floorArea} m²
                        {dims.height && (
                          <span className="ml-3">
                            <span className="font-medium">Volume:</span>{' '}
                            {(parseFloat(dims.width) * parseFloat(dims.depth) * parseFloat(dims.height)).toFixed(2)} m³
                          </span>
                        )}
                      </div>
                    )}

                    {/* View Details Button */}
                    {countElements(template) > 0 && (
                      <div onClick={(e) => e.stopPropagation()}>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="w-full mt-3 text-xs h-8"
                            >
                              <Info className="w-3 h-3 mr-1" />
                              View Details
                            </Button>
                          </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{template.name} - Project Details</DialogTitle>
                          </DialogHeader>

                          {/* Total Cost Summary */}
                          {(() => {
                            const totalCost = calculateTotalCost(template);
                            return totalCost !== null && totalCost > 0 && (
                              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-4">
                                <div className="flex items-center justify-between">
                                  <span className="text-sm font-medium text-gray-700">Estimated Total Cost</span>
                                  <span className="text-xl font-bold text-orange-600">
                                    £{totalCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                                  </span>
                                </div>
                              </div>
                            );
                          })()}

                          {/* Stages and Tasks */}
                          <div className="space-y-3">
                            {organizeElementsByStages(template).map((stage, index) => {
                              const stageCost = calculateStageCost(stage);
                              return (
                                <Collapsible key={stage.id} defaultOpen={index === 0}>
                                  <div className="border rounded-lg overflow-hidden">
                                    {/* Stage Header */}
                                    <CollapsibleTrigger className="w-full bg-gray-100 px-4 py-3 border-b hover:bg-gray-150 transition-colors">
                                      <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                          <ChevronDown className="w-4 h-4 transition-transform duration-200 data-[state=closed]:-rotate-90" />
                                          <h3 className="font-semibold text-gray-900 text-left">{stage.name}</h3>
                                        </div>
                                        <span className="text-sm font-medium text-orange-600">
                                          £{stageCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                                        </span>
                                      </div>
                                    </CollapsibleTrigger>

                                    {/* Tasks Table */}
                                    <CollapsibleContent>
                                      <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                          <thead className="bg-gray-50 text-xs">
                                            <tr>
                                              <th className="px-4 py-2 text-left font-medium text-gray-700">Task</th>
                                              <th className="px-4 py-2 text-center font-medium text-gray-700">Quantity</th>
                                              <th className="px-4 py-2 text-center font-medium text-gray-700">Unit</th>
                                              <th className="px-4 py-2 text-right font-medium text-gray-700">Total Cost</th>
                                            </tr>
                                          </thead>
                                          <tbody className="divide-y divide-gray-200">
                                            {stage.elements.map((element) => {
                                              const elementCost = calculateElementCost(element);
                                              return (
                                                <tr key={element.id} className="hover:bg-gray-50">
                                                  <td className="px-4 py-3 text-gray-900">
                                                    {element.Task?.displayName || element.Task?.task || element.element || 'N/A'}
                                                  </td>
                                                  <td className="px-4 py-3 text-center text-gray-700">
                                                    {element.qty ? parseFloat(element.qty).toFixed(2) : '0.00'}
                                                  </td>
                                                  <td className="px-4 py-3 text-center text-gray-700">
                                                    {element.Task?.unit || 'N/A'}
                                                  </td>
                                                  <td className="px-4 py-3 text-right text-gray-900 font-medium">
                                                    £{elementCost.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                  </td>
                                                </tr>
                                              );
                                            })}
                                          </tbody>
                                        </table>
                                      </div>
                                    </CollapsibleContent>
                                  </div>
                                </Collapsible>
                              );
                            })}
                          </div>

                          {/* No Elements Message */}
                          {organizeElementsByStages(template).length === 0 && (
                            <div className="text-center py-8 text-gray-500">
                              <p>No detailed information available for this template.</p>
                            </div>
                          )}
                        </DialogContent>
                      </Dialog>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
          </TabsContent>

          {/* AI Upload Tab */}
          <TabsContent value="ai-upload" className="mt-0">
            <div className="space-y-6">
              {/* Upload Area */}
              <div
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-orange-400 transition-colors cursor-pointer"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="image/*,.pdf"
                  onChange={handleDrawingUpload}
                  className="hidden"
                />
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center">
                    <Upload className="w-8 h-8 text-orange-500" />
                  </div>
                  <div>
                    <p className="text-lg font-medium text-gray-900">Upload your drawings</p>
                    <p className="text-sm text-gray-500 mt-1">
                      Drag & drop floor plans, blueprints, or sketches here
                    </p>
                    <p className="text-xs text-gray-400 mt-2">
                      Supports: JPG, PNG, PDF
                    </p>
                  </div>
                  <Button variant="outline" className="mt-2">
                    <FileImage className="w-4 h-4 mr-2" />
                    Browse Files
                  </Button>
                </div>
              </div>

              {/* AI Info Box */}
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">AI-Powered Analysis</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Our AI will analyze your drawings to automatically identify rooms, dimensions,
                      and suggest appropriate scope of works for your project. This typically takes
                      1-2 minutes after submission.
                    </p>
                  </div>
                </div>
              </div>

              {/* Uploaded Drawings */}
              {aiDrawings.length > 0 && (
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-base font-semibold text-gray-900">
                      Uploaded Drawings ({aiDrawings.length})
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                    {aiDrawings.map((drawing) => (
                      <div
                        key={drawing.id}
                        className="relative group border rounded-lg overflow-hidden bg-gray-50"
                      >
                        {drawing.preview ? (
                          <img
                            src={drawing.preview}
                            alt={drawing.name}
                            className="w-full h-24 object-cover"
                          />
                        ) : (
                          <div className="w-full h-24 flex items-center justify-center bg-gray-100">
                            <FileImage className="w-8 h-8 text-gray-400" />
                          </div>
                        )}
                        <div className="p-2">
                          <p className="text-xs text-gray-700 truncate">{drawing.name}</p>
                        </div>
                        <button
                          onClick={(e) => { e.stopPropagation(); removeDrawing(drawing.id); }}
                          className="absolute top-1 right-1 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Analyze with AI Button - Prominent */}
                  <Button
                    onClick={handleAnalyzeWithAI}
                    disabled={aiProcessing}
                    size="lg"
                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-3"
                  >
                    {aiProcessing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing drawings...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-5 h-5 mr-2" />
                        Send to AI for Analysis
                      </>
                    )}
                  </Button>
                </div>
              )}

              {/* Error Message */}
              {aiError && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                  {aiError}
                </div>
              )}

              {/* AI Analysis Results */}
              {aiResults.length > 0 && (
                <div className="border-t pt-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-purple-600" />
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900">
                      AI-Generated Templates
                    </h3>
                    <span className="text-sm font-normal text-gray-500">(Select the ones you want)</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                    {aiResults.map((template) => {
                      const isTemplateSelected = selectedAiTemplates.some(t => t.id === template.id);
                      const dimensions = formatDimensions(template.width, template.height, template.deepth);
                      const totalCost = calculateTotalCost(template);
                      const elementCount = countElements(template);
                      const stages = getStages(template);

                      return (
                        <div
                          key={template.id}
                          onClick={() => handleAiTemplateSelect(template)}
                          className={`cursor-pointer border-2 rounded-xl p-4 transition-all hover:shadow-lg active:scale-[0.98] relative ${
                            isTemplateSelected
                              ? 'border-purple-500 bg-purple-50'
                              : 'border-gray-200 hover:border-gray-300 bg-white'
                          }`}
                        >
                          {isTemplateSelected && (
                            <div className="absolute top-2 right-2 w-5 h-5 bg-purple-500 rounded-full flex items-center justify-center">
                              <Check className="w-3 h-3 text-white" />
                            </div>
                          )}

                          {/* AI Badge */}
                          <Badge variant="secondary" className="mb-2 text-xs bg-purple-100 text-purple-700">
                            <Sparkles className="w-3 h-3 mr-1" />
                            AI Generated
                          </Badge>

                          {/* Template Name */}
                          <h4 className="font-semibold text-gray-900 text-sm sm:text-base pr-6">{template.name}</h4>

                          {/* Room Name */}
                          {template.Room?.name && (
                            <p className="text-sm text-gray-600 mt-1 flex items-center gap-1">
                              <Home className="w-3 h-3" />
                              {template.Room.name}
                            </p>
                          )}

                          {/* Description */}
                          {template.description && (
                            <p className="text-xs text-gray-500 mt-2 line-clamp-2">
                              {template.description}
                            </p>
                          )}

                          {/* Dimensions */}
                          {dimensions && (
                            <div className="flex items-center gap-1 mt-3 text-xs text-gray-600">
                              <Ruler className="w-3 h-3" />
                              <span>{dimensions}</span>
                            </div>
                          )}

                          {/* Elements Count */}
                          {elementCount > 0 && (
                            <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                              <Hammer className="w-3 h-3" />
                              <span>{elementCount} item{elementCount > 1 ? 's' : ''}</span>
                            </div>
                          )}

                          {/* Estimated Cost */}
                          {totalCost !== null && totalCost > 0 && (
                            <div className="flex items-center gap-1 mt-2 text-xs font-semibold text-purple-600">
                              <PoundSterling className="w-3 h-3" />
                              <span>Est. £{totalCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}</span>
                            </div>
                          )}

                          {/* Stages Included */}
                          {stages.length > 0 && (
                            <div className="mt-3">
                              <p className="text-xs font-medium text-gray-700 mb-1">Includes:</p>
                              <div className="flex flex-wrap gap-1">
                                {stages.map((stage, idx) => (
                                  <Badge key={idx} variant="outline" className="text-xs py-0 bg-gray-50">
                                    {stage}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* View Details Button */}
                          {elementCount > 0 && (
                            <div onClick={(e) => e.stopPropagation()}>
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="w-full mt-3 text-xs h-8"
                                  >
                                    <Info className="w-3 h-3 mr-1" />
                                    View Details
                                  </Button>
                                </DialogTrigger>
                                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                                  <DialogHeader>
                                    <DialogTitle>{template.name} - Project Details</DialogTitle>
                                  </DialogHeader>

                                  {/* Total Cost Summary */}
                                  {totalCost !== null && totalCost > 0 && (
                                    <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-4">
                                      <div className="flex items-center justify-between">
                                        <span className="text-sm font-medium text-gray-700">Estimated Total Cost</span>
                                        <span className="text-xl font-bold text-purple-600">
                                          £{totalCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                                        </span>
                                      </div>
                                    </div>
                                  )}

                                  {/* Stages and Tasks */}
                                  <div className="space-y-3">
                                    {organizeElementsByStages(template).map((stage, index) => {
                                      const stageCost = calculateStageCost(stage);
                                      return (
                                        <Collapsible key={stage.id} defaultOpen={index === 0}>
                                          <div className="border rounded-lg overflow-hidden">
                                            <CollapsibleTrigger className="w-full bg-gray-100 px-4 py-3 border-b hover:bg-gray-150 transition-colors">
                                              <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-2">
                                                  <ChevronDown className="w-4 h-4 transition-transform duration-200 data-[state=closed]:-rotate-90" />
                                                  <h3 className="font-semibold text-gray-900 text-left">{stage.name}</h3>
                                                </div>
                                                <span className="text-sm font-medium text-purple-600">
                                                  £{stageCost.toLocaleString('en-GB', { maximumFractionDigits: 0 })}
                                                </span>
                                              </div>
                                            </CollapsibleTrigger>
                                            <CollapsibleContent>
                                              <div className="overflow-x-auto">
                                                <table className="w-full text-sm">
                                                  <thead className="bg-gray-50 text-xs">
                                                    <tr>
                                                      <th className="px-4 py-2 text-left font-medium text-gray-700">Task</th>
                                                      <th className="px-4 py-2 text-center font-medium text-gray-700">Quantity</th>
                                                      <th className="px-4 py-2 text-center font-medium text-gray-700">Unit</th>
                                                      <th className="px-4 py-2 text-right font-medium text-gray-700">Total Cost</th>
                                                    </tr>
                                                  </thead>
                                                  <tbody className="divide-y divide-gray-200">
                                                    {stage.elements.map((element) => {
                                                      const elementCost = calculateElementCost(element);
                                                      return (
                                                        <tr key={element.id} className="hover:bg-gray-50">
                                                          <td className="px-4 py-3 text-gray-900">
                                                            {element.Task?.displayName || element.Task?.task || element.element || 'N/A'}
                                                          </td>
                                                          <td className="px-4 py-3 text-center text-gray-700">
                                                            {element.qty ? parseFloat(element.qty).toFixed(2) : '0.00'}
                                                          </td>
                                                          <td className="px-4 py-3 text-center text-gray-700">
                                                            {element.Task?.unit || 'N/A'}
                                                          </td>
                                                          <td className="px-4 py-3 text-right text-gray-900 font-medium">
                                                            £{elementCost.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                          </td>
                                                        </tr>
                                                      );
                                                    })}
                                                  </tbody>
                                                </table>
                                              </div>
                                            </CollapsibleContent>
                                          </div>
                                        </Collapsible>
                                      );
                                    })}
                                  </div>
                                </DialogContent>
                              </Dialog>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Selected count */}
                  {selectedAiTemplates.length > 0 && (
                    <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-sm text-purple-700">
                        <span className="font-semibold">{selectedAiTemplates.length}</span> template{selectedAiTemplates.length > 1 ? 's' : ''} selected
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>

        {/* Navigation buttons */}
        <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-6">
          <div></div>
          <Button
            onClick={onNext}
            className="w-full sm:w-auto bg-orange-500 hover:bg-orange-600"
          >
            Continue
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </CardContent>
    </>
  );
}
