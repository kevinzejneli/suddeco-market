import React, { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 2,
  }).format(amount || 0);
};

// Dummy data for locked state
const dummyAreaCosts = [
  { id: 'dummy-1', name: 'Living Room', cost: 4500, selected: true },
  { id: 'dummy-2', name: 'Kitchen', cost: 8750, selected: true },
  { id: 'dummy-3', name: 'Bathroom', cost: 6200, selected: true },
  { id: 'dummy-4', name: 'Bedroom 1', cost: 3200, selected: true },
  { id: 'dummy-5', name: 'Hallway', cost: 1850, selected: true },
];

const dummyResourceBreakdown = {
  materials: 12500,
  labours: 9750,
  profit: 0,
  total: 22250,
};

const dummyTimelineData = [
  { name: 'Preliminaries', duration: '5h', start: 0, length: 5 },
  { name: 'Plastering', duration: '12h', start: 3, length: 8 },
  { name: 'Electrical First Fix', duration: '8h', start: 8, length: 6 },
  { name: 'Plumbing', duration: '10h', start: 12, length: 7 },
  { name: 'Painting', duration: '15h', start: 18, length: 10 },
  { name: 'Final Fix', duration: '6h', start: 26, length: 5 },
];

export default function ProjectDashboardTab({ project, rooms, elements, summary, onNext, onPrevious, isLocked = false, onUnlock }) {
  const [selectedAreas, setSelectedAreas] = useState({});
  const [workforce, setWorkforce] = useState(project?.averageWorkers || 1);

  // Calculate area costs from elements
  const areaCosts = useMemo(() => {
    if (!rooms || !elements) return [];

    return rooms.map(room => {
      const roomElements = elements.filter(el => el.roomId === room.id);
      const totalCost = roomElements.reduce((sum, el) => {
        const qty = parseFloat(el.qty) || 0;
        const materialCost = parseFloat(el.materialCost) || 0;
        const labourCost = parseFloat(el.labourCost) || 0;
        return sum + (materialCost + labourCost) * qty;
      }, 0);

      return {
        id: room.id,
        name: room.name || 'Unnamed Area',
        cost: totalCost,
        selected: selectedAreas[room.id] !== false,
      };
    });
  }, [rooms, elements, selectedAreas]);

  // Initialize selected areas
  React.useEffect(() => {
    if (rooms && Object.keys(selectedAreas).length === 0) {
      setSelectedAreas(rooms.reduce((acc, room) => ({ ...acc, [room.id]: true }), {}));
    }
  }, [rooms]);

  // Calculate totals from summary or elements
  const totalArea = useMemo(() => {
    if (summary?.totalArea) return parseFloat(summary.totalArea);
    if (!rooms) return 0;
    return rooms.reduce((sum, room) => {
      const width = parseFloat(room.width) || 0;
      const depth = parseFloat(room.deepth) || 0;
      return sum + (width * depth);
    }, 0);
  }, [summary, rooms]);

  const totalTasks = summary?.totalTasks || elements?.length || 0;
  const totalEvaluations = 0; // Would come from invoices/valuations
  const totalInvoices = 0; // Would come from invoices

  const totalCost = useMemo(() => {
    return areaCosts.reduce((sum, area) => sum + (area.selected ? area.cost : 0), 0);
  }, [areaCosts]);

  const resourceBreakdown = useMemo(() => {
    const materials = summary?.totalMaterialCost || 0;
    const labours = summary?.totalLabourCost || 0;
    const total = materials + labours;
    const profitMargin = project?.labourMargin || 0.25;
    const profit = total * profitMargin;

    return {
      materials,
      labours,
      profit,
      total: total + profit,
    };
  }, [summary, project]);

  // Generate timeline data from stages
  const timelineData = useMemo(() => {
    if (!summary?.stageCosts) return [];

    return summary.stageCosts.map((stage, index) => ({
      name: stage.name,
      duration: `${stage.taskCount}h`,
      start: index * 5,
      length: Math.max(3, stage.taskCount),
    }));
  }, [summary]);

  const toggleArea = (id) => {
    setSelectedAreas(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSelectAll = () => {
    const allSelected = Object.values(selectedAreas).every(v => v);
    const newValue = !allSelected;
    setSelectedAreas(
      areaCosts.reduce((acc, area) => ({ ...acc, [area.id]: newValue }), {})
    );
  };

  // Simple donut chart component
  const DonutChart = ({ children }) => (
    <div className="relative w-48 h-48 mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="#e5e7eb"
          strokeWidth="12"
        />
        <circle
          cx="50"
          cy="50"
          r="40"
          fill="none"
          stroke="#3b82f6"
          strokeWidth="12"
          strokeDasharray={`${75 * 2.51} ${100 * 2.51}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        {children}
      </div>
    </div>
  );

  // Use dummy data when locked
  const displayAreaCosts = isLocked ? dummyAreaCosts : areaCosts;
  const displayResourceBreakdown = isLocked ? dummyResourceBreakdown : resourceBreakdown;
  const displayTimelineData = isLocked ? dummyTimelineData : timelineData;
  const displayTotalArea = isLocked ? 145.5 : totalArea;
  const displayTotalTasks = isLocked ? 42 : totalTasks;
  const displayTotalCost = isLocked ? 24500 : totalCost;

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
                Unlock Project Dashboard
              </h3>
              <p className="text-gray-600 mb-6">
                Pay once to unlock the complete dashboard for this project, including cost breakdowns, timeline, and resource planning.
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

      <h2 className="text-xl font-semibold">Dashboard</h2>

      {/* Stats Cards */}
      <div className={`grid grid-cols-1 md:grid-cols-4 gap-4 ${isLocked ? "pointer-events-none select-none" : ""}`}>
        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Area: ✓</span>
            </div>
            <p className="text-4xl font-bold text-blue-600 mt-2">{displayTotalArea.toFixed(2)}</p>
            <p className="text-sm text-blue-500">Total</p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Tasks</span>
            </div>
            <p className="text-4xl font-bold text-blue-600 mt-2">{displayTotalTasks}</p>
            <p className="text-sm text-blue-500">Total</p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Evaluations</span>
            </div>
            <p className="text-4xl font-bold text-orange-500 mt-2">{totalEvaluations}</p>
            <p className="text-sm text-orange-400">Total</p>
          </CardContent>
        </Card>

        <Card className="bg-blue-50 border-blue-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Invoices</span>
            </div>
            <p className="text-4xl font-bold text-orange-500 mt-2">{totalInvoices}</p>
            <p className="text-sm text-orange-400">Total</p>
          </CardContent>
        </Card>
      </div>

      {/* Cost Breakdown Charts */}
      <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${isLocked ? "pointer-events-none select-none" : ""}`}>
        {/* Project Cost Breakdown */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Project Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart>
              <div className="text-center">
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </DonutChart>

            <div className="mt-6 space-y-2">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={displayAreaCosts.length > 0 && (isLocked || Object.values(selectedAreas).every(v => v))}
                  onCheckedChange={toggleSelectAll}
                  disabled={isLocked}
                />
                <span className="text-sm font-medium">Select All</span>
              </div>
              {displayAreaCosts.map((area) => (
                <div key={area.id} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={isLocked ? area.selected : selectedAreas[area.id]}
                      onCheckedChange={() => toggleArea(area.id)}
                      disabled={isLocked}
                    />
                    <span className="text-sm truncate max-w-[200px]">{area.name}</span>
                  </div>
                  <span className="text-sm font-medium">{formatCurrency(area.cost)}</span>
                </div>
              ))}
              {displayAreaCosts.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">No areas defined</p>
              )}
              <div className="flex items-center justify-between pt-2 border-t mt-4">
                <span className="text-sm font-semibold text-blue-600">Total</span>
                <span className="text-sm font-bold text-blue-600">{formatCurrency(displayTotalCost)}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resource Cost Breakdown */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg">Resource Cost Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart>
              <div className="text-center">
                <div className="text-xs text-gray-500">Total</div>
              </div>
            </DonutChart>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm">Materials</span>
                <span className="text-sm font-medium">{formatCurrency(displayResourceBreakdown.materials)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Labours</span>
                <span className="text-sm font-medium">{formatCurrency(displayResourceBreakdown.labours)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm">Profit</span>
                <span className="text-sm font-medium">{formatCurrency(displayResourceBreakdown.profit)}</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t">
                <span className="text-sm font-semibold text-blue-600">Total</span>
                <span className="text-sm font-bold text-blue-600">{formatCurrency(displayResourceBreakdown.total)}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Timeline */}
      <Card className={isLocked ? "pointer-events-none select-none" : ""}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Project Timeline</CardTitle>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Work Force</span>
              <Input
                type="number"
                value={workforce}
                onChange={(e) => setWorkforce(parseInt(e.target.value) || 1)}
                className="w-16 h-8 text-sm"
                min={1}
                disabled={isLocked}
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            {/* Timeline header with months */}
            <div className="flex items-center mb-4 pl-40">
              <div className="flex gap-0">
                {["Feb '26", "Mar '26", "Apr '26", "May '26", "Jun '26", "Jul '26"].map((month) => (
                  <div key={month} className="w-24 text-xs text-gray-500 text-center">
                    {month}
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline bars */}
            <div className="space-y-2">
              {displayTimelineData.length > 0 ? (
                displayTimelineData.map((task, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-40 text-xs text-gray-600 truncate pr-2">
                      {task.name} {task.duration && `(${task.duration})`}
                    </div>
                    <div className="flex-1 h-6 relative bg-gray-50 rounded">
                      <div
                        className="absolute h-5 bg-blue-500 rounded top-0.5"
                        style={{
                          left: `${task.start * 2}%`,
                          width: `${Math.min(task.length * 2, 100 - task.start * 2)}%`,
                          minWidth: '8px',
                        }}
                      />
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center py-8">
                  No timeline data available. Add tasks to see the project timeline.
                </p>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button
          onClick={onPrevious}
          variant="outline"
          className="px-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Previous
        </Button>
        <Button
          onClick={onNext}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6"
        >
          Next
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  );
}
