import React, { useState, useMemo } from "react";
import { Elements } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  ChevronDown,
  ChevronUp,
  Search,
  Download,
  Plus,
  Trash2,
  Copy,
  ArrowLeft,
  Lock,
} from "lucide-react";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
  }).format(amount || 0);
};

// Dummy data for locked state
const dummyAreas = [
  {
    id: 'dummy-1',
    name: 'Living Room',
    cost: 4500,
    stages: [
      {
        id: 'dummy-stage-1',
        name: 'Plastering',
        priority: 1,
        cost: 2500,
        tasks: [
          { id: 'd1', name: 'Skim coat walls', qty: 45, unit: 'm²', labourCostHour: 25, totalLabourCost: 1125, materialCostUnit: 8, totalMaterialCost: 360, elementTotalCost: 1485 },
          { id: 'd2', name: 'Plaster ceiling', qty: 20, unit: 'm²', labourCostHour: 30, totalLabourCost: 600, materialCostUnit: 10, totalMaterialCost: 200, elementTotalCost: 800 },
        ]
      },
      {
        id: 'dummy-stage-2',
        name: 'Painting',
        priority: 2,
        cost: 2000,
        tasks: [
          { id: 'd3', name: 'Prime walls', qty: 45, unit: 'm²', labourCostHour: 15, totalLabourCost: 675, materialCostUnit: 5, totalMaterialCost: 225, elementTotalCost: 900 },
          { id: 'd4', name: 'Two coats emulsion', qty: 45, unit: 'm²', labourCostHour: 20, totalLabourCost: 900, materialCostUnit: 6, totalMaterialCost: 270, elementTotalCost: 1170 },
        ]
      }
    ]
  },
  {
    id: 'dummy-2',
    name: 'Kitchen',
    cost: 8750,
    stages: [
      {
        id: 'dummy-stage-3',
        name: 'Electrical',
        priority: 3,
        cost: 3500,
        tasks: [
          { id: 'd5', name: 'Install sockets', qty: 8, unit: 'nr', labourCostHour: 45, totalLabourCost: 360, materialCostUnit: 25, totalMaterialCost: 200, elementTotalCost: 560 },
          { id: 'd6', name: 'Install lighting', qty: 6, unit: 'nr', labourCostHour: 50, totalLabourCost: 300, materialCostUnit: 75, totalMaterialCost: 450, elementTotalCost: 750 },
        ]
      }
    ]
  },
  {
    id: 'dummy-3',
    name: 'Bathroom',
    cost: 6200,
    stages: [
      {
        id: 'dummy-stage-4',
        name: 'Plumbing',
        priority: 4,
        cost: 4200,
        tasks: [
          { id: 'd7', name: 'Install basin', qty: 1, unit: 'nr', labourCostHour: 120, totalLabourCost: 120, materialCostUnit: 350, totalMaterialCost: 350, elementTotalCost: 470 },
          { id: 'd8', name: 'Install shower', qty: 1, unit: 'nr', labourCostHour: 200, totalLabourCost: 200, materialCostUnit: 800, totalMaterialCost: 800, elementTotalCost: 1000 },
        ]
      }
    ]
  }
];

const dummyTotals = {
  totalCost: 19450,
  totalMaterialCost: 8250,
  totalLabourCost: 11200,
  evaluations: 0,
  invoices: 0,
};

export default function ScopeOfWorksTab({
  project,
  rooms,
  elements,
  stages,
  tasks,
  materials,
  onUpdate,
  onPrevious,
  isLocked = false,
  onUnlock
}) {
  const [activeView, setActiveView] = useState("areas");
  const [searchTask, setSearchTask] = useState("");
  const [expandedAreas, setExpandedAreas] = useState({});
  const [expandedStages, setExpandedStages] = useState({});

  // Helper function to find stage by stageId
  const findStage = (stageId) => {
    return stages?.find(s => s.stageId === stageId) || null;
  };

  // Helper function to find task by taskId
  const findTask = (taskId) => {
    return tasks?.find(t => t.id === taskId || t.taskId === taskId) || null;
  };

  // Group elements by room and then by stage (for Areas view)
  const scopeData = useMemo(() => {
    if (!rooms || !elements) return { areas: [], totals: {} };

    let totalMaterialCost = 0;
    let totalLabourCost = 0;

    const areas = rooms.map(room => {
      const roomElements = elements.filter(el => el.roomId === room.id);

      // Group by stage
      const stageGroups = {};
      roomElements.forEach(el => {
        const stageId = el.stageId || 'unassigned';
        const stageObj = findStage(stageId);
        const stageName = stageObj?.stage || 'Unassigned';
        const stagePriority = stageObj?.priority || 999;

        if (!stageGroups[stageId]) {
          stageGroups[stageId] = {
            id: stageId,
            name: stageName,
            priority: stagePriority,
            cost: 0,
            tasks: [],
          };
        }

        const taskObj = findTask(el.taskId);
        const qty = parseFloat(el.qty) || 0;
        const materialCost = parseFloat(el.materialCost) || 0;
        const labourCost = parseFloat(el.labourCost) || 0;
        const totalTaskMaterial = materialCost * qty;
        const totalTaskLabour = labourCost * qty;
        const elementTotalCost = totalTaskMaterial + totalTaskLabour;

        totalMaterialCost += totalTaskMaterial;
        totalLabourCost += totalTaskLabour;
        stageGroups[stageId].cost += elementTotalCost;

        stageGroups[stageId].tasks.push({
          id: el.id,
          name: taskObj?.task || taskObj?.displayName || 'Unknown Task',
          taskId: el.taskId,
          material: el.material || null,
          materialId: el.materialId,
          qty: qty,
          unit: taskObj?.unit || 'nr',
          labourCostHour: labourCost,
          totalLabourCost: totalTaskLabour,
          materialCostUnit: materialCost,
          totalMaterialCost: totalTaskMaterial,
          elementTotalCost: elementTotalCost,
        });
      });

      const roomCost = Object.values(stageGroups).reduce((sum, stage) => sum + stage.cost, 0);

      return {
        id: room.id,
        name: room.name || 'Unnamed Area',
        cost: roomCost,
        stages: Object.values(stageGroups).sort((a, b) => {
          // Sort by stage priority
          return (a.priority || 999) - (b.priority || 999);
        }),
      };
    });

    const totalCost = totalMaterialCost + totalLabourCost;

    return {
      areas,
      totals: {
        totalCost,
        totalMaterialCost,
        totalLabourCost,
        evaluations: 0,
        invoices: 0,
      },
    };
  }, [rooms, elements, stages, tasks]);

  // Group elements by stage first, then by area (for Stages view)
  const stagesViewData = useMemo(() => {
    if (!elements) return [];

    const stageGroups = {};

    elements.forEach(el => {
      const stageId = el.stageId || 'unassigned';
      const stageObj = findStage(stageId);
      const stageName = stageObj?.stage || 'Unassigned';
      const stagePriority = stageObj?.priority || 999;

      if (!stageGroups[stageId]) {
        stageGroups[stageId] = {
          id: stageId,
          name: stageName,
          priority: stagePriority,
          cost: 0,
          areas: {},
        };
      }

      // Group by area within the stage
      const roomId = el.roomId || 'unassigned';
      const room = rooms?.find(r => r.id === roomId);
      const roomName = room?.name || 'Unassigned Area';

      if (!stageGroups[stageId].areas[roomId]) {
        stageGroups[stageId].areas[roomId] = {
          id: roomId,
          name: roomName,
          cost: 0,
          tasks: [],
        };
      }

      const taskObj = findTask(el.taskId);
      const qty = parseFloat(el.qty) || 0;
      const materialCost = parseFloat(el.materialCost) || 0;
      const labourCost = parseFloat(el.labourCost) || 0;
      const totalTaskMaterial = materialCost * qty;
      const totalTaskLabour = labourCost * qty;
      const elementTotalCost = totalTaskMaterial + totalTaskLabour;

      stageGroups[stageId].cost += elementTotalCost;
      stageGroups[stageId].areas[roomId].cost += elementTotalCost;

      stageGroups[stageId].areas[roomId].tasks.push({
        id: el.id,
        name: taskObj?.task || taskObj?.displayName || 'Unknown Task',
        taskId: el.taskId,
        material: el.material || null,
        materialId: el.materialId,
        qty: qty,
        unit: taskObj?.unit || 'nr',
        labourCostHour: labourCost,
        totalLabourCost: totalTaskLabour,
        materialCostUnit: materialCost,
        totalMaterialCost: totalTaskMaterial,
        elementTotalCost: elementTotalCost,
        roomId: roomId,
      });
    });

    // Convert to array and sort by priority
    return Object.values(stageGroups)
      .map(stage => ({
        ...stage,
        areas: Object.values(stage.areas),
      }))
      .sort((a, b) => a.priority - b.priority);
  }, [elements, rooms, stages, tasks]);

  const toggleArea = (areaId) => {
    setExpandedAreas(prev => ({ ...prev, [areaId]: !prev[areaId] }));
  };

  const toggleStage = (stageId) => {
    setExpandedStages(prev => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  const handleUpdateElement = async (elementId, field, value) => {
    try {
      await Elements.update(elementId, { [field]: value });
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error updating element:", error);
    }
  };

  const handleDeleteElement = async (elementId) => {
    try {
      await Elements.delete(elementId);
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error deleting element:", error);
    }
  };

  const handleCreateElement = async (roomId, stageId) => {
    try {
      await Elements.create({
        projectId: project.id,
        roomId: roomId,
        stageId: stageId,
        qty: 1,
        materialCost: 0,
        labourCost: 0,
      });
      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error creating element:", error);
    }
  };

  const TaskRow = ({ task, onUpdate, onDelete }) => (
    <div className="grid grid-cols-12 gap-2 items-center py-2 border-b text-sm hover:bg-gray-50">
      <div className="col-span-2">
        <Select
          value={String(task.taskId || '')}
          onValueChange={(value) => onUpdate(task.id, 'taskId', parseInt(value))}
        >
          <SelectTrigger className="h-8 text-xs">
            <SelectValue>{task.name}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {(tasks || []).map(t => (
              <SelectItem key={t.id} value={String(t.id)}>{t.task}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="col-span-2">
        <Select
          value={String(task.materialId || 'none')}
          onValueChange={(value) => onUpdate(task.id, 'materialId', value === 'none' ? null : parseInt(value))}
        >
          <SelectTrigger className="h-8 text-xs">
            <SelectValue>{task.material || "Select Material"}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Select Material</SelectItem>
            {(materials || []).map(m => (
              <SelectItem key={m.id} value={String(m.id)}>{m.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="col-span-1">
        <Input
          type="number"
          defaultValue={task.qty}
          onBlur={(e) => onUpdate(task.id, 'qty', parseFloat(e.target.value) || 0)}
          className="h-8 text-xs text-center"
        />
      </div>
      <div className="col-span-1 text-center text-xs text-gray-600">{task.unit}</div>
      <div className="col-span-1">
        <div className="flex items-center gap-1">
          <span className="text-xs">£</span>
          <Input
            type="number"
            defaultValue={task.labourCostHour}
            onBlur={(e) => onUpdate(task.id, 'labourCost', parseFloat(e.target.value) || 0)}
            className="h-8 text-xs w-12"
          />
        </div>
      </div>
      <div className="col-span-1 text-xs text-right">{formatCurrency(task.totalLabourCost)}</div>
      <div className="col-span-1">
        <div className="flex items-center gap-1">
          <span className="text-xs">£</span>
          <Input
            type="number"
            defaultValue={task.materialCostUnit}
            onBlur={(e) => onUpdate(task.id, 'materialCost', parseFloat(e.target.value) || 0)}
            className="h-8 text-xs w-12"
          />
        </div>
      </div>
      <div className="col-span-1 text-xs text-right text-blue-600 font-medium">
        {formatCurrency(task.totalMaterialCost)}
      </div>
      <div className="col-span-1 text-xs text-right font-medium">
        {formatCurrency(task.elementTotalCost)}
      </div>
      <div className="col-span-1 flex justify-end gap-1">
        <Button variant="ghost" size="icon" className="h-6 w-6">
          <Copy className="w-3 h-3 text-gray-400" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="h-6 w-6 text-red-500"
          onClick={() => onDelete(task.id)}
        >
          <Trash2 className="w-3 h-3" />
        </Button>
      </div>
    </div>
  );

  const StageSection = ({ stage, roomId }) => (
    <Collapsible
      open={expandedStages[`${roomId}-${stage.id}`]}
      onOpenChange={() => toggleStage(`${roomId}-${stage.id}`)}
    >
      <CollapsibleTrigger className="w-full">
        <div className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 border-b">
          <div className="flex items-center gap-2">
            <span className="font-medium text-blue-600">{stage.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-semibold">{formatCurrency(stage.cost)}</span>
            <Button
              variant="ghost"
              size="icon"
              className="h-6 w-6 text-red-500"
              onClick={(e) => {
                e.stopPropagation();
                // Delete all elements in this stage for this room
              }}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
            {expandedStages[`${roomId}-${stage.id}`] ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </div>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        {stage.tasks && stage.tasks.length > 0 && (
          <div className="bg-white p-4">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-2 items-center py-2 border-b text-xs font-medium text-gray-500">
              <div className="col-span-2">Tasks</div>
              <div className="col-span-2">Material</div>
              <div className="col-span-1">Quantity</div>
              <div className="col-span-1">Unit</div>
              <div className="col-span-1">Labour Cost / Hour</div>
              <div className="col-span-1 text-right">Total Labour Cost</div>
              <div className="col-span-1">Material Cost / Unit</div>
              <div className="col-span-1 text-right">Total Material Cost</div>
              <div className="col-span-1 text-right">Element Total Cost</div>
              <div className="col-span-1 text-right">Action</div>
            </div>
            {/* Task rows */}
            {stage.tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onUpdate={handleUpdateElement}
                onDelete={handleDeleteElement}
              />
            ))}
          </div>
        )}
        {/* Add new task */}
        <div className="p-2 border-t">
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => handleCreateElement(roomId, stage.id)}
          >
            <Plus className="w-3 h-3 mr-1" />
            Add Task
          </Button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );

  const AreaSection = ({ area }) => (
    <Collapsible
      open={expandedAreas[area.id]}
      onOpenChange={() => toggleArea(area.id)}
    >
      <CollapsibleTrigger className="w-full">
        <div className="flex items-center justify-between p-4 bg-white hover:bg-gray-50 border-b">
          <span className="font-semibold">{area.name}</span>
          <div className="flex items-center gap-4">
            <span className="font-bold">{formatCurrency(area.cost)}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Copy className="w-4 h-4 text-gray-400" />
            </Button>
            {expandedAreas[area.id] ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="border-l-4 border-blue-200 ml-4">
          {area.stages && area.stages.length > 0 ? (
            <>
              {area.stages.map((stage) => (
                <StageSection key={stage.id} stage={stage} roomId={area.id} />
              ))}
              {/* Create Stage */}
              <div className="p-3 border-b">
                <Select onValueChange={(value) => handleCreateElement(area.id, parseInt(value))}>
                  <SelectTrigger className="w-48 h-8 text-sm">
                    <SelectValue placeholder="Create Stage" />
                  </SelectTrigger>
                  <SelectContent>
                    {(stages || []).map(s => (
                      <SelectItem key={s.id} value={String(s.id)}>{s.stage}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </>
          ) : (
            <div className="p-4 text-gray-500 text-sm">
              No stages defined for this area.
              <div className="mt-2">
                <Select onValueChange={(value) => handleCreateElement(area.id, parseInt(value))}>
                  <SelectTrigger className="w-48 h-8 text-sm">
                    <SelectValue placeholder="Add Stage" />
                  </SelectTrigger>
                  <SelectContent>
                    {(stages || []).map(s => (
                      <SelectItem key={s.id} value={String(s.id)}>{s.stage}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );

  // Component for areas nested inside a stage (for Stages view)
  const AreaInStageSection = ({ area, stageId }) => (
    <Collapsible
      open={expandedAreas[`stage-${stageId}-${area.id}`]}
      onOpenChange={() => toggleArea(`stage-${stageId}-${area.id}`)}
    >
      <CollapsibleTrigger className="w-full">
        <div className="flex items-center justify-between p-3 bg-gray-50 hover:bg-gray-100 border-b">
          <div className="flex items-center gap-2">
            <span className="font-medium text-gray-700">{area.name}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="font-semibold">{formatCurrency(area.cost)}</span>
            {expandedAreas[`stage-${stageId}-${area.id}`] ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </div>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        {area.tasks && area.tasks.length > 0 && (
          <div className="bg-white p-4">
            {/* Table header */}
            <div className="grid grid-cols-12 gap-2 items-center py-2 border-b text-xs font-medium text-gray-500">
              <div className="col-span-2">Tasks</div>
              <div className="col-span-2">Material</div>
              <div className="col-span-1">Quantity</div>
              <div className="col-span-1">Unit</div>
              <div className="col-span-1">Labour Cost / Hour</div>
              <div className="col-span-1 text-right">Total Labour Cost</div>
              <div className="col-span-1">Material Cost / Unit</div>
              <div className="col-span-1 text-right">Total Material Cost</div>
              <div className="col-span-1 text-right">Element Total Cost</div>
              <div className="col-span-1 text-right">Action</div>
            </div>
            {/* Task rows */}
            {area.tasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                onUpdate={handleUpdateElement}
                onDelete={handleDeleteElement}
              />
            ))}
          </div>
        )}
        {/* Add new task */}
        <div className="p-2 border-t">
          <Button
            variant="outline"
            size="sm"
            className="text-xs"
            onClick={() => handleCreateElement(area.id, stageId)}
          >
            <Plus className="w-3 h-3 mr-1" />
            Add Task
          </Button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );

  // Component for top-level stage in Stages view
  const StageViewSection = ({ stage }) => (
    <Collapsible
      open={expandedStages[`view-${stage.id}`]}
      onOpenChange={() => toggleStage(`view-${stage.id}`)}
    >
      <CollapsibleTrigger className="w-full">
        <div className="flex items-center justify-between p-4 bg-white hover:bg-gray-50 border-b">
          <span className="font-semibold text-blue-600">{stage.name}</span>
          <div className="flex items-center gap-4">
            <span className="font-bold">{formatCurrency(stage.cost)}</span>
            <Button variant="ghost" size="icon" className="h-8 w-8">
              <Copy className="w-4 h-4 text-gray-400" />
            </Button>
            {expandedStages[`view-${stage.id}`] ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </div>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="border-l-4 border-blue-200 ml-4">
          {stage.areas && stage.areas.length > 0 ? (
            stage.areas.map((area) => (
              <AreaInStageSection key={area.id} area={area} stageId={stage.id} />
            ))
          ) : (
            <div className="p-4 text-gray-500 text-sm">
              No tasks in this stage yet.
            </div>
          )}
        </div>
      </CollapsibleContent>
    </Collapsible>
  );

  // Use dummy data when locked
  const displayAreas = isLocked ? dummyAreas : scopeData.areas;
  const displayTotals = isLocked ? dummyTotals : scopeData.totals;

  return (
    <div className="space-y-6 relative">
      {/* Locked Overlay */}
      {isLocked && (
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm rounded-lg">
          <Card className="w-full max-w-md mx-4 shadow-xl border-2 border-orange-200">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lock className="w-8 h-8 text-orange-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Unlock Full Scope of Works
              </h3>
              <p className="text-gray-600 mb-6">
                Pay once to unlock the complete scope of works for this project, including detailed cost breakdowns, task lists, and material specifications.
              </p>
              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="text-3xl font-bold text-gray-900">£49.99</div>
                <div className="text-sm text-gray-500">One-time payment</div>
              </div>
              <Button
                onClick={onUnlock}
                className="w-full bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white py-3"
              >
                <Lock className="w-4 h-4 mr-2" />
                Unlock Now
              </Button>
              <p className="text-xs text-gray-400 mt-4">
                Includes full access to dashboard, scope of works, and export features.
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Header */}
      <Card className={isLocked ? "pointer-events-none select-none" : ""}>
        <CardContent className="p-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-semibold">Scope of Works</h2>
              <span className="text-gray-500">{project?.name}</span>
            </div>

            <div className="flex items-center gap-4 flex-wrap">
              {/* View tabs */}
              <div className="flex border rounded-lg overflow-hidden">
                {["Areas", "Stages"].map((view) => (
                  <Button
                    key={view}
                    variant={activeView === view.toLowerCase() ? "default" : "ghost"}
                    size="sm"
                    className={`rounded-none text-xs ${
                      activeView === view.toLowerCase()
                        ? "bg-blue-600 text-white"
                        : "hover:bg-gray-100"
                    }`}
                    onClick={() => setActiveView(view.toLowerCase())}
                  >
                    {view}
                  </Button>
                ))}
              </div>

              {/* Search field */}
              <div className="relative">
                <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search by task"
                  value={searchTask}
                  onChange={(e) => setSearchTask(e.target.value)}
                  className="pl-8 h-8 w-40 text-sm"
                />
              </div>

              {/* Export button */}
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Summary Section */}
      <Card className={isLocked ? "pointer-events-none select-none" : ""}>
        <Collapsible defaultOpen>
          <CollapsibleTrigger className="w-full">
            <CardHeader className="flex flex-row items-center justify-between py-3">
              <div className="flex items-center gap-4">
                <CardTitle className="text-base">Scope of work</CardTitle>
                <span className="text-sm text-gray-500">
                  {activeView === "stages" ? "Grouped by stages" : "Grouped by project areas"}
                </span>
              </div>
              <ChevronUp className="w-5 h-5 text-gray-400" />
            </CardHeader>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <CardContent className="pt-0">
              {/* Summary row */}
              <div className="grid grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Scope of work</span>
                  <p className="text-xs text-gray-400">
                    {activeView === "stages" ? "Grouped by stages" : "Grouped by project areas"}
                  </p>
                </div>
                <div>
                  <span className="text-gray-500">Total Cost</span>
                  <p className="font-semibold">{formatCurrency(displayTotals.totalCost)}</p>
                </div>
                <div>
                  <span className="text-gray-500">Total Labour Cost</span>
                  <p className="font-semibold">{formatCurrency(displayTotals.totalLabourCost)}</p>
                </div>
                <div>
                  <span className="text-gray-500">Total Material Cost</span>
                  <p className="font-semibold">{formatCurrency(displayTotals.totalMaterialCost)}</p>
                </div>
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>

      {/* Areas List (for Areas view) */}
      {activeView === "areas" && (
        <Card className={isLocked ? "pointer-events-none select-none" : ""}>
          <CardContent className="p-0">
            {displayAreas.length > 0 ? (
              displayAreas.map((area) => (
                <AreaSection key={area.id} area={area} />
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                No areas defined. Add areas in the Areas tab first.
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Stages List (for Stages view) */}
      {activeView === "stages" && (
        <Card className={isLocked ? "pointer-events-none select-none" : ""}>
          <CardContent className="p-0">
            {stagesViewData.length > 0 ? (
              stagesViewData.map((stage) => (
                <StageViewSection key={stage.id} stage={stage} />
              ))
            ) : (
              <div className="p-8 text-center text-gray-500">
                No elements defined. Add tasks to areas first.
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {/* Navigation Button */}
      <div className="flex justify-start pt-4">
        <Button
          onClick={onPrevious}
          variant="outline"
          className="px-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
      </div>
    </div>
  );
}
