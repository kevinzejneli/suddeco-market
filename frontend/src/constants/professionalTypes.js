// Professional types for project form selection (with icons and descriptions)
export const professionalTypesForForm = [
  { value: "architect", label: "Architect", description: "Design and planning" },
  { value: "structural_engineer", label: "Structural Engineer", description: "Structural calculations and design" },
  { value: "interior_designer", label: "Interior Designer", description: "Interior design and styling" },
  { value: "surveyor", label: "Surveyor", description: "Property surveys and assessments" },
  { value: "building_control", label: "Building Control", description: "Building regulations compliance" },
  { value: "project_manager", label: "Project Manager", description: "Overall project coordination" },
];

// Categories for filtering professionals (includes "All" option)
export const professionalCategories = [
  { value: "all", label: "All Professionals" },
  { value: "architect", label: "Architect" },
  { value: "structural_engineer", label: "Structural Engineer" },
  { value: "interior_designer", label: "Interior Designer" },
  { value: "surveyor", label: "Surveyor" },
  { value: "building_control", label: "Building Control" },
  { value: "project_manager", label: "Project Manager" },
];

// Helper function to get label from value
export const getCategoryLabel = (value) => {
  const category = professionalCategories.find(c => c.value === value);
  return category ? category.label : value;
};
