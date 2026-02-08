import React, { useState, useEffect } from "react";
import { ProjectRoom } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Trash2,
  Copy,
  Settings,
  Loader2,
  Check,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const SCOPE_OPTIONS = [
  "Home Extension",
  "New Build",
  "Loft Conversion",
  "Basement",
  "Garage",
  "Renovation",
  "Redesign",
];

// Calculate area values from dimensions
const calculateAreas = (item) => {
  const width = parseFloat(item.width) || 0;
  const length = parseFloat(item.length) || 0;
  const height = parseFloat(item.height) || 0;

  const floorArea = width * length;
  const ceilingArea = width * length;
  const wallArea = 2 * (width + length) * height;
  const perimeter = 2 * (width + length);

  return {
    wallArea: wallArea.toFixed(2),
    floorArea: floorArea.toFixed(2),
    ceilingArea: ceilingArea.toFixed(2),
    perimeter: perimeter.toFixed(2),
  };
};

export default function AreasTab({ project, rooms: initialRooms, onUpdate, onNext, onPrevious }) {
  const [viewMode, setViewMode] = useState("dimensions");
  const [shells, setShells] = useState([]);
  const [roomsList, setRoomsList] = useState([]);
  const [saving, setSaving] = useState(false);

  // Separate rooms into shells and regular rooms based on isTemplate field
  useEffect(() => {
    if (initialRooms && Array.isArray(initialRooms) && initialRooms.length > 0) {
      // Shells are items with isTemplate = true
      const shellItems = initialRooms.filter(r => r.isTemplate === true).map(r => ({
        ...r,
        width: r.width || 0,
        length: r.deepth || 0,
        height: r.height || 3,
        scope: "Home Extension",
        selected: true,
      }));

      // Rooms are items with isTemplate = false or undefined
      const roomItems = initialRooms.filter(r => r.isTemplate !== true).map(r => ({
        ...r,
        width: r.width || 0,
        length: r.deepth || 0,
        height: r.height || 2.6,
        scope: "New Build",
        selected: true,
      }));

      setShells(shellItems);
      setRoomsList(roomItems);
    }
  }, [initialRooms]);

  const handleShellChange = (id, field, value) => {
    setShells(shells.map(shell =>
      shell.id === id ? { ...shell, [field]: value } : shell
    ));
  };

  const handleRoomChange = (id, field, value) => {
    setRoomsList(roomsList.map(room =>
      room.id === id ? { ...room, [field]: value } : room
    ));
  };

  const addShell = () => {
    const tempId = `temp_${Date.now()}`;
    setShells([...shells, {
      id: tempId,
      projectId: project.id,
      name: "",
      description: "",
      width: 0,
      length: 0,
      height: 3,
      scope: "Home Extension",
      selected: true,
      isNew: true,
    }]);
  };

  const addRoom = () => {
    const tempId = `temp_${Date.now()}`;
    setRoomsList([...roomsList, {
      id: tempId,
      projectId: project.id,
      name: "",
      description: "",
      width: 0,
      length: 0,
      height: 2.6,
      scope: "New Build",
      selected: true,
      isNew: true,
    }]);
  };

  const deleteShell = async (id) => {
    if (String(id).startsWith('temp_')) {
      setShells(shells.filter(shell => shell.id !== id));
    } else {
      try {
        await ProjectRoom.delete(id);
        setShells(shells.filter(shell => shell.id !== id));
        if (onUpdate) onUpdate();
      } catch (error) {
        console.error("Error deleting shell:", error);
      }
    }
  };

  const deleteRoom = async (id) => {
    if (String(id).startsWith('temp_')) {
      setRoomsList(roomsList.filter(room => room.id !== id));
    } else {
      try {
        await ProjectRoom.delete(id);
        setRoomsList(roomsList.filter(room => room.id !== id));
        if (onUpdate) onUpdate();
      } catch (error) {
        console.error("Error deleting room:", error);
      }
    }
  };

  const toggleAllShells = (checked) => {
    setShells(shells.map(s => ({ ...s, selected: checked })));
  };

  const toggleAllRooms = (checked) => {
    setRoomsList(roomsList.map(r => ({ ...r, selected: checked })));
  };

  const handleSaveAll = async () => {
    setSaving(true);
    try {
      // Save shells with isTemplate = true
      for (const item of shells) {
        const data = {
          projectId: project.id,
          name: item.name || "",
          description: item.description || "",
          width: parseFloat(item.width) || 0,
          height: parseFloat(item.height) || 0,
          deepth: parseFloat(item.length) || 0,
          isTemplate: true,
          isDefault: item.isDefault || false,
        };

        if (item.isNew || String(item.id).startsWith('temp_')) {
          await ProjectRoom.create(data);
        } else {
          await ProjectRoom.update(item.id, data);
        }
      }

      // Save rooms with isTemplate = false
      for (const item of roomsList) {
        const data = {
          projectId: project.id,
          name: item.name || "",
          description: item.description || "",
          width: parseFloat(item.width) || 0,
          height: parseFloat(item.height) || 0,
          deepth: parseFloat(item.length) || 0,
          isTemplate: false,
          isDefault: item.isDefault || false,
        };

        if (item.isNew || String(item.id).startsWith('temp_')) {
          await ProjectRoom.create(data);
        } else {
          await ProjectRoom.update(item.id, data);
        }
      }

      if (onUpdate) onUpdate();
    } catch (error) {
      console.error("Error saving areas:", error);
    }
    setSaving(false);
  };

  // Dimensions View Header
  const DimensionsTableHeader = ({ allSelected, onToggleAll }) => (
    <div className="grid grid-cols-[40px_1fr_1fr_120px_120px_120px_160px_120px] gap-3 items-center py-3 text-sm font-medium text-gray-500 border-b">
      <div className="flex justify-center">
        <Checkbox
          checked={allSelected}
          onCheckedChange={onToggleAll}
          className="border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
        />
      </div>
      <div>Areas</div>
      <div>Description</div>
      <div>Width</div>
      <div>Length</div>
      <div>Height</div>
      <div>Scope</div>
      <div className="text-right">Action</div>
    </div>
  );

  // Perimeter View Header
  const PerimeterTableHeader = ({ allSelected, onToggleAll }) => (
    <div className="grid grid-cols-[40px_1fr_1fr_120px_120px_120px_120px_120px] gap-3 items-center py-3 text-sm font-medium text-gray-500 border-b">
      <div className="flex justify-center">
        <Checkbox
          checked={allSelected}
          onCheckedChange={onToggleAll}
          className="border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
        />
      </div>
      <div>Areas</div>
      <div>Description</div>
      <div>Wall Area</div>
      <div>Floor Area</div>
      <div>Ceiling Area</div>
      <div>Perimeter</div>
      <div className="text-right">Action</div>
    </div>
  );

  // Dimensions View Row
  const DimensionsAreaRow = ({ item, onChange, onDelete, isFirst, isShell }) => (
    <div className="grid grid-cols-[40px_1fr_1fr_120px_120px_120px_160px_120px] gap-3 items-center py-3 border-b border-gray-100">
      <div className="flex justify-center">
        <Checkbox
          checked={item.selected}
          onCheckedChange={(checked) => onChange(item.id, "selected", checked)}
          className="border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
        />
      </div>
      <div>
        <Input
          value={item.name || ""}
          onChange={(e) => onChange(item.id, "name", e.target.value)}
          className="h-10 border-gray-200 bg-white"
        />
      </div>
      <div>
        <Input
          value={item.description || ""}
          onChange={(e) => onChange(item.id, "description", e.target.value)}
          className="h-10 border-gray-200 bg-white"
        />
      </div>
      <div className="flex items-center gap-1">
        <Input
          type="number"
          value={item.width || ""}
          onChange={(e) => onChange(item.id, "width", e.target.value)}
          className="h-10 border-gray-200 bg-white text-center"
          step="0.01"
        />
        <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-2 py-1 rounded">m</span>
      </div>
      <div className="flex items-center gap-1">
        <Input
          type="number"
          value={item.length || ""}
          onChange={(e) => onChange(item.id, "length", e.target.value)}
          className="h-10 border-gray-200 bg-white text-center"
          step="0.01"
        />
        <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-2 py-1 rounded">m</span>
      </div>
      <div className="flex items-center gap-1">
        <Input
          type="number"
          value={item.height || ""}
          onChange={(e) => onChange(item.id, "height", e.target.value)}
          className="h-10 border-gray-200 bg-white text-center"
          step="0.01"
        />
        <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-2 py-1 rounded">m</span>
      </div>
      <div>
        <Select
          value={item.scope || (isShell ? "Home Extension" : "New Build")}
          onValueChange={(value) => onChange(item.id, "scope", value)}
        >
          <SelectTrigger className="h-10 border-gray-200 bg-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {SCOPE_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex justify-end items-center gap-1">
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-600">
          <ChevronDown className="w-4 h-4" />
        </Button>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-600">
          <Copy className="w-4 h-4" />
        </Button>
        {isFirst && isShell ? (
          <Button size="icon" className="h-8 w-8 bg-red-500 hover:bg-red-600 text-white">
            <Settings className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
            onClick={() => onDelete(item.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        )}
      </div>
    </div>
  );

  // Perimeter View Row
  const PerimeterAreaRow = ({ item, onChange, onDelete, isFirst, isShell }) => {
    const areas = calculateAreas(item);

    return (
      <div className="grid grid-cols-[40px_1fr_1fr_120px_120px_120px_120px_120px] gap-3 items-center py-3 border-b border-gray-100">
        <div className="flex justify-center">
          <Checkbox
            checked={item.selected}
            onCheckedChange={(checked) => onChange(item.id, "selected", checked)}
            className="border-blue-400 data-[state=checked]:bg-blue-500 data-[state=checked]:border-blue-500"
          />
        </div>
        <div>
          <Input
            value={item.name || ""}
            onChange={(e) => onChange(item.id, "name", e.target.value)}
            className="h-10 border-gray-200 bg-white"
          />
        </div>
        <div>
          <Input
            value={item.description || ""}
            onChange={(e) => onChange(item.id, "description", e.target.value)}
            className="h-10 border-gray-200 bg-white"
          />
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={areas.wallArea}
            readOnly
            className="h-10 border-gray-200 bg-gray-50 text-center"
          />
          <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-1.5 py-1 rounded">m²</span>
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={areas.floorArea}
            readOnly
            className="h-10 border-gray-200 bg-gray-50 text-center"
          />
          <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-1.5 py-1 rounded">m²</span>
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={areas.ceilingArea}
            readOnly
            className="h-10 border-gray-200 bg-gray-50 text-center"
          />
          <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-1.5 py-1 rounded">m²</span>
        </div>
        <div className="flex items-center gap-1">
          <Input
            type="number"
            value={areas.perimeter}
            readOnly
            className="h-10 border-gray-200 bg-gray-50 text-center"
          />
          <span className="flex-shrink-0 bg-blue-500 text-white text-xs px-1.5 py-1 rounded">m²</span>
        </div>
        <div className="flex justify-end items-center gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-600">
            <ChevronDown className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-gray-600">
            <Copy className="w-4 h-4" />
          </Button>
          {isFirst && isShell ? (
            <Button size="icon" className="h-8 w-8 bg-red-500 hover:bg-red-600 text-white">
              <Settings className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-red-500 hover:text-red-700 hover:bg-red-50"
              onClick={() => onDelete(item.id)}
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    );
  };

  // Select the appropriate components based on view mode
  const TableHeader = viewMode === "dimensions" ? DimensionsTableHeader : PerimeterTableHeader;
  const AreaRow = viewMode === "dimensions" ? DimensionsAreaRow : PerimeterAreaRow;

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="flex items-center justify-between py-4 px-6 border-b">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Area</h1>
          <p className="text-sm text-gray-500">{project?.name}</p>
        </div>

        <div className="flex items-center gap-3">
          {/* View toggle */}
          <div className="flex border border-gray-200 rounded-full overflow-hidden">
            <button
              onClick={() => setViewMode("dimensions")}
              className={`flex items-center gap-2 px-4 py-2 text-sm transition-colors ${
                viewMode === "dimensions"
                  ? "bg-white text-gray-900"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              {viewMode === "dimensions" && <Check className="w-4 h-4" />}
              W / D / H / Scope
            </button>
            <button
              onClick={() => setViewMode("perimeter")}
              className={`flex items-center gap-2 px-4 py-2 text-sm border-l transition-colors ${
                viewMode === "perimeter"
                  ? "bg-white text-gray-900"
                  : "bg-gray-50 text-gray-500 hover:bg-gray-100"
              }`}
            >
              {viewMode === "perimeter" && <Check className="w-4 h-4" />}
              Area / Perimeter
            </button>
          </div>

          <Button onClick={addShell} className="bg-blue-600 hover:bg-blue-700 text-white rounded-md">
            Create New Areas
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-md">
            Add from Templates
          </Button>
          <Button
            onClick={handleSaveAll}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 text-white rounded-md"
          >
            {saving && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
            Save All
          </Button>
        </div>
      </div>

      {/* Shells Section */}
      <div className="px-6 pt-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Shells</h2>
        <div className="bg-white">
          <TableHeader
            allSelected={shells.length > 0 && shells.every(s => s.selected)}
            onToggleAll={toggleAllShells}
          />
          {shells.length > 0 ? (
            shells.map((shell, index) => (
              <AreaRow
                key={shell.id}
                item={shell}
                onChange={handleShellChange}
                onDelete={deleteShell}
                isFirst={index === 0}
                isShell={true}
              />
            ))
          ) : (
            <div className="py-8 text-center text-gray-500">
              No shells added yet. Click "Create New Areas" to add shells.
            </div>
          )}
        </div>
      </div>

      {/* Rooms Section */}
      <div className="px-6 pt-8 pb-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Rooms</h2>
        <div className="bg-white">
          <TableHeader
            allSelected={roomsList.length > 0 && roomsList.every(r => r.selected)}
            onToggleAll={toggleAllRooms}
          />
          {roomsList.length > 0 ? (
            roomsList.map((room, index) => (
              <AreaRow
                key={room.id}
                item={room}
                onChange={handleRoomChange}
                onDelete={deleteRoom}
                isFirst={false}
                isShell={false}
              />
            ))
          ) : (
            <div className="py-8 text-center text-gray-500">
              No rooms added yet.
            </div>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="px-6 pb-8 flex justify-between">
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
