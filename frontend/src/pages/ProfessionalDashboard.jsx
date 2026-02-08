import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { User, Professional, Project, Review, ShowcaseProject } from "@/api/entities";
import { createPageUrl } from "@/utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Switch } from "@/components/ui/switch";
import {
  User as UserIcon,
  Building2,
  Globe,
  Phone,
  Mail,
  MapPin,
  Star,
  Briefcase,
  Image,
  FileText,
  Save,
  Loader2,
  Plus,
  X,
  Check,
  Eye,
  Edit2,
  Trash2,
  Calendar,
  PoundSterling,
} from "lucide-react";
import { format } from "date-fns";

export default function ProfessionalDashboard() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState(null);
  const [professional, setProfessional] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [activeTab, setActiveTab] = useState("profile");

  // Editable profile data
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    website: "",
    location: "",
    postcode: "",
    description: "",
    years_experience: "",
    image_url: "",
  });

  // Specialties and keywords
  const [specialties, setSpecialties] = useState([]);
  const [keywords, setKeywords] = useState([]);
  const [newSpecialty, setNewSpecialty] = useState("");
  const [newKeyword, setNewKeyword] = useState("");

  // Portfolio projects
  const [allProjects, setAllProjects] = useState([]);
  const [showcaseProjects, setShowcaseProjects] = useState([]);
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const user = await User.me();
      setCurrentUser(user);

      // Check if user is not a regular user (i.e., professional/admin)
      if (user.role === "user") {
        navigate(createPageUrl("Profile"));
        return;
      }

      // Try to find professional profile by email
      const professionals = await Professional.list();
      const prof = professionals.find((p) => p.email === user.email);

      if (prof) {
        setProfessional(prof);
        setProfileData({
          name: prof.name || "",
          email: prof.email || "",
          phone: prof.phone || "",
          website: prof.website || "",
          location: prof.location || "",
          postcode: prof.postcode || "",
          description: prof.description || "",
          years_experience: prof.years_experience || "",
          image_url: prof.image_url || "",
        });
        // Parse JSON fields if they're strings
        const parseJsonField = (field) => {
          if (typeof field === 'string') {
            try { return JSON.parse(field); } catch (e) { return []; }
          }
          return field || [];
        };

        setSpecialties(parseJsonField(prof.specialties));
        setKeywords(parseJsonField(prof.keywords));

        // Load showcase project IDs
        try {
          const showcaseIds = await ShowcaseProject.getIdsByEmail(user.email);
          setShowcaseProjects(showcaseIds || []);
        } catch (err) {
          console.error("Error loading showcase projects:", err);
          setShowcaseProjects([]);
        }

        // Load reviews for this professional
        const allReviews = await Review.list();
        const profReviews = allReviews.filter((r) => r.professional_id === prof.id);
        setReviews(profReviews);
      }

      // Load all projects for portfolio selection
      const projects = await Project.list();
      setAllProjects(projects);
    } catch (err) {
      console.error("Error loading data:", err);
      if (err.message?.includes("Not authenticated")) {
        navigate(createPageUrl("Login"));
      }
    }
    setLoading(false);
  };

  const handleSaveProfile = async () => {
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      if (professional) {
        await Professional.update(professional.id, {
          ...profileData,
          years_experience: parseInt(profileData.years_experience) || null,
          specialties,
          keywords,
        });
        setSuccess("Profile updated successfully!");
      }
    } catch (err) {
      setError(err.message || "Failed to save profile");
    }
    setSaving(false);
  };

  const addSpecialty = () => {
    if (newSpecialty.trim() && !specialties.includes(newSpecialty.trim())) {
      setSpecialties([...specialties, newSpecialty.trim()]);
      setNewSpecialty("");
    }
  };

  const removeSpecialty = (specialty) => {
    setSpecialties(specialties.filter((s) => s !== specialty));
  };

  const addKeyword = () => {
    if (newKeyword.trim() && !keywords.includes(newKeyword.trim())) {
      setKeywords([...keywords, newKeyword.trim()]);
      setNewKeyword("");
    }
  };

  const removeKeyword = (keyword) => {
    setKeywords(keywords.filter((k) => k !== keyword));
  };

  const toggleShowcaseProject = async (projectId) => {
    if (!currentUser?.email) return;

    const isInShowcase = showcaseProjects.includes(projectId);

    try {
      if (isInShowcase) {
        // Remove from showcase
        await ShowcaseProject.remove(currentUser.email, projectId);
        setShowcaseProjects(showcaseProjects.filter((id) => id !== projectId));
      } else {
        // Add to showcase
        await ShowcaseProject.add(currentUser.email, projectId);
        setShowcaseProjects([...showcaseProjects, projectId]);
      }
    } catch (err) {
      console.error("Failed to update showcase:", err);
      setError("Failed to update showcase. Please try again.");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
      </div>
    );
  }

  if (!currentUser || currentUser.role === "user") {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-8">
      <div className="max-w-5xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Professional Dashboard</h1>
          <p className="text-gray-600 mt-2">Manage your professional profile and showcase your work</p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        {success && (
          <Alert className="mb-6 border-green-200 bg-green-50">
            <Check className="w-4 h-4 text-green-600" />
            <AlertDescription className="text-green-800">{success}</AlertDescription>
          </Alert>
        )}

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="profile" className="flex items-center gap-2">
              <UserIcon className="w-4 h-4" />
              Profile
            </TabsTrigger>
            <TabsTrigger value="portfolio" className="flex items-center gap-2">
              <Image className="w-4 h-4" />
              Portfolio
            </TabsTrigger>
            <TabsTrigger value="specialties" className="flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Specialties
            </TabsTrigger>
            <TabsTrigger value="reviews" className="flex items-center gap-2">
              <Star className="w-4 h-4" />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
                <CardDescription>
                  Update your professional profile visible to potential clients
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Profile Image */}
                <div className="flex items-center gap-6">
                  <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center overflow-hidden">
                    {profileData.image_url ? (
                      <img
                        src={profileData.image_url}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <UserIcon className="w-12 h-12 text-gray-400" />
                    )}
                  </div>
                  <div className="flex-1">
                    <Label htmlFor="image_url">Profile Image URL</Label>
                    <Input
                      id="image_url"
                      value={profileData.image_url}
                      onChange={(e) =>
                        setProfileData({ ...profileData, image_url: e.target.value })
                      }
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                </div>

                {/* Basic Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Business Name</Label>
                    <div className="relative">
                      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="name"
                        value={profileData.name}
                        onChange={(e) =>
                          setProfileData({ ...profileData, name: e.target.value })
                        }
                        className="pl-10"
                        placeholder="Your Business Name"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="email"
                        type="email"
                        value={profileData.email}
                        onChange={(e) =>
                          setProfileData({ ...profileData, email: e.target.value })
                        }
                        className="pl-10"
                        placeholder="email@example.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="phone"
                        value={profileData.phone}
                        onChange={(e) =>
                          setProfileData({ ...profileData, phone: e.target.value })
                        }
                        className="pl-10"
                        placeholder="07123 456789"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="website">Website</Label>
                    <div className="relative">
                      <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="website"
                        value={profileData.website}
                        onChange={(e) =>
                          setProfileData({ ...profileData, website: e.target.value })
                        }
                        className="pl-10"
                        placeholder="https://yourwebsite.com"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <Input
                        id="location"
                        value={profileData.location}
                        onChange={(e) =>
                          setProfileData({ ...profileData, location: e.target.value })
                        }
                        className="pl-10"
                        placeholder="London, UK"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="postcode">Postcode</Label>
                    <Input
                      id="postcode"
                      value={profileData.postcode}
                      onChange={(e) =>
                        setProfileData({ ...profileData, postcode: e.target.value })
                      }
                      placeholder="SW1A 1AA"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="years_experience">Years of Experience</Label>
                    <Input
                      id="years_experience"
                      type="number"
                      value={profileData.years_experience}
                      onChange={(e) =>
                        setProfileData({ ...profileData, years_experience: e.target.value })
                      }
                      placeholder="10"
                    />
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <Label htmlFor="description">About Your Business</Label>
                  <Textarea
                    id="description"
                    value={profileData.description}
                    onChange={(e) =>
                      setProfileData({ ...profileData, description: e.target.value })
                    }
                    placeholder="Tell potential clients about your business, experience, and what makes you unique..."
                    rows={5}
                  />
                </div>

                <Button
                  onClick={handleSaveProfile}
                  disabled={saving}
                  className="bg-orange-500 hover:bg-orange-600"
                >
                  {saving ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4 mr-2" />
                      Save Profile
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Portfolio Tab */}
          <TabsContent value="portfolio">
            <Card>
              <CardHeader>
                <CardTitle>Portfolio Projects</CardTitle>
                <CardDescription>
                  Select projects to showcase on your professional profile
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Showcase Projects */}
                {showcaseProjects.length > 0 && (
                  <div className="mb-8">
                    <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                      <Star className="w-5 h-5 text-orange-500" />
                      Featured Projects ({showcaseProjects.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {allProjects
                        .filter((p) => showcaseProjects.includes(p.id))
                        .map((project) => (
                          <Card key={project.id} className="border-orange-200 bg-orange-50">
                            <CardContent className="p-4">
                              <div className="flex justify-between items-start">
                                <div className="flex-1">
                                  <h4 className="font-semibold text-gray-900">{project.name}</h4>
                                  <p className="text-sm text-gray-600 line-clamp-2 mt-1">
                                    {project.description}
                                  </p>
                                  <div className="flex flex-wrap gap-2 mt-2">
                                    {project.projectType && (
                                      <Badge variant="secondary" className="text-xs">
                                        {project.projectType}
                                      </Badge>
                                    )}
                                    {project.city && (
                                      <Badge variant="outline" className="text-xs">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {project.city}
                                      </Badge>
                                    )}
                                  </div>
                                </div>
                                <div className="flex items-center gap-1">
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => navigate(createPageUrl("ProjectDetail") + `?id=${project.id}`)}
                                    className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                  >
                                    <Edit2 className="w-4 h-4" />
                                  </Button>
                                  <Button
                                    variant="ghost"
                                    size="icon"
                                    onClick={() => toggleShowcaseProject(project.id)}
                                    className="text-orange-600"
                                  >
                                    <X className="w-4 h-4" />
                                  </Button>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </div>
                )}

                {/* All Projects */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-4">Available Projects</h3>
                  {allProjects.length === 0 ? (
                    <p className="text-gray-500 text-center py-8">
                      No projects available to showcase
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {allProjects
                        .filter((p) => !showcaseProjects.includes(p.id))
                        .map((project) => (
                          <div
                            key={project.id}
                            className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                          >
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{project.name}</h4>
                              <div className="flex flex-wrap gap-2 mt-1">
                                {project.projectType && (
                                  <Badge variant="secondary" className="text-xs">
                                    {project.projectType}
                                  </Badge>
                                )}
                                {project.totalCost && (
                                  <Badge variant="outline" className="text-xs">
                                    <PoundSterling className="w-3 h-3 mr-1" />
                                    {project.totalCost}
                                  </Badge>
                                )}
                                {project.city && (
                                  <span className="text-xs text-gray-500">
                                    <MapPin className="w-3 h-3 inline mr-1" />
                                    {project.city}
                                  </span>
                                )}
                              </div>
                            </div>
                            <div className="flex items-center gap-2 ml-4">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => navigate(createPageUrl("ProjectDetail") + `?id=${project.id}`)}
                              >
                                <Edit2 className="w-4 h-4 mr-1" />
                                Edit
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => toggleShowcaseProject(project.id)}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Add to Showcase
                              </Button>
                            </div>
                          </div>
                        ))}
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Specialties Tab */}
          <TabsContent value="specialties">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Specialties */}
              <Card>
                <CardHeader>
                  <CardTitle>Specialties</CardTitle>
                  <CardDescription>
                    Add your areas of expertise
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-4">
                    <Input
                      value={newSpecialty}
                      onChange={(e) => setNewSpecialty(e.target.value)}
                      placeholder="e.g., Kitchen Renovations"
                      onKeyPress={(e) => e.key === "Enter" && addSpecialty()}
                    />
                    <Button onClick={addSpecialty} className="bg-orange-500 hover:bg-orange-600">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {specialties.map((specialty, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="px-3 py-1 flex items-center gap-2"
                      >
                        {specialty}
                        <button
                          onClick={() => removeSpecialty(specialty)}
                          className="hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                    {specialties.length === 0 && (
                      <p className="text-gray-500 text-sm">No specialties added yet</p>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Keywords */}
              <Card>
                <CardHeader>
                  <CardTitle>Keywords</CardTitle>
                  <CardDescription>
                    Add keywords to help clients find you
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-4">
                    <Input
                      value={newKeyword}
                      onChange={(e) => setNewKeyword(e.target.value)}
                      placeholder="e.g., plumbing, heating"
                      onKeyPress={(e) => e.key === "Enter" && addKeyword()}
                    />
                    <Button onClick={addKeyword} className="bg-orange-500 hover:bg-orange-600">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {keywords.map((keyword, index) => (
                      <Badge
                        key={index}
                        variant="outline"
                        className="px-3 py-1 flex items-center gap-2"
                      >
                        {keyword}
                        <button
                          onClick={() => removeKeyword(keyword)}
                          className="hover:text-red-500"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                    {keywords.length === 0 && (
                      <p className="text-gray-500 text-sm">No keywords added yet</p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="mt-6">
              <Button
                onClick={handleSaveProfile}
                disabled={saving}
                className="bg-orange-500 hover:bg-orange-600"
              >
                {saving ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </>
                )}
              </Button>
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Reviews
                  {professional && (
                    <Badge className="bg-orange-500">
                      <Star className="w-3 h-3 mr-1 fill-white" />
                      {professional.rating?.toFixed(1) || "0.0"} ({professional.review_count || 0})
                    </Badge>
                  )}
                </CardTitle>
                <CardDescription>
                  View feedback from your clients
                </CardDescription>
              </CardHeader>
              <CardContent>
                {reviews.length === 0 ? (
                  <div className="text-center py-12 text-gray-500">
                    <Star className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No reviews yet</p>
                    <p className="text-sm mt-1">Reviews from clients will appear here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <div key={review.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-medium">
                                {review.reviewer_name || "Anonymous"}
                              </span>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <Star
                                    key={i}
                                    className={`w-4 h-4 ${
                                      i < review.rating
                                        ? "text-orange-500 fill-orange-500"
                                        : "text-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            {review.title && (
                              <h4 className="font-medium text-gray-900 mt-1">{review.title}</h4>
                            )}
                            {review.comment && (
                              <p className="text-gray-600 text-sm mt-2">{review.comment}</p>
                            )}
                          </div>
                          {review.createdAt && (
                            <span className="text-xs text-gray-400">
                              {format(new Date(review.createdAt), "MMM d, yyyy")}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Preview Button */}
        {professional && (
          <div className="mt-8 text-center">
            <Button
              variant="outline"
              onClick={() =>
                navigate(createPageUrl("ProfessionalProfile") + `?id=${professional.id}`)
              }
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview Public Profile
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
