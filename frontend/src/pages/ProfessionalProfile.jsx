
import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Professional, Project, Review, User, ShowcaseProject } from '@/api/entities';
import { createPageUrl } from '@/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import {
  MapPin, Star, Phone, Globe, Mail, Building, CheckCircle, MessageSquare,
  Calendar, Clock, Award, ArrowRight, ChevronRight, ExternalLink,
  PoundSterling, Home, Briefcase, Users, Hammer
} from 'lucide-react';
import ReviewStars from '../components/professionals/ReviewStars';
import AddReview from '../components/professionals/AddReview';
import ComposeMessage from '../components/messages/ComposeMessage';
import { format } from 'date-fns';

export default function ProfessionalProfilePage() {
  const location = useLocation();
  const [professional, setProfessional] = useState(null);
  const [showcaseProjects, setShowcaseProjects] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const getProfessionalId = useCallback(() => {
    const params = new URLSearchParams(location.search);
    return params.get('id');
  }, [location.search]);

  const loadData = useCallback(async () => {
    setLoading(true);
    const professionalId = getProfessionalId();
    if (!professionalId) {
      setLoading(false);
      return;
    }

    try {
      const [profData, reviewData, userData] = await Promise.all([
        Professional.get(professionalId),
        Review.filter({ professional_id: professionalId }, '-createdAt').catch(() => []),
        User.me().catch(() => null)
      ]);

      // Parse JSON fields if they're strings
      if (profData.specialties && typeof profData.specialties === 'string') {
        try { profData.specialties = JSON.parse(profData.specialties); } catch (e) { profData.specialties = []; }
      }
      if (profData.keywords && typeof profData.keywords === 'string') {
        try { profData.keywords = JSON.parse(profData.keywords); } catch (e) { profData.keywords = []; }
      }

      setProfessional(profData);
      setCurrentUser(userData);
      setReviews(reviewData);

      // Load showcase projects from the showcase_projects table
      if (profData.email) {
        try {
          const showcase = await ShowcaseProject.getByEmail(profData.email);
          setShowcaseProjects(showcase);
          if (showcase.length > 0) {
            setSelectedProject(showcase[0]);
          }
        } catch (err) {
          console.error("Error loading showcase projects:", err);
          setShowcaseProjects([]);
        }
      }

    } catch (error) {
      console.error("Failed to load professional profile:", error);
    }
    setLoading(false);
  }, [getProfessionalId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleReviewSubmitted = useCallback(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-pulse text-gray-500">Loading profile...</div>
      </div>
    );
  }

  if (!professional) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Professional not found</h2>
          <p className="text-gray-600 mb-4">The profile you're looking for doesn't exist.</p>
          <Link to={createPageUrl("Professionals")}>
            <Button className="bg-orange-500 hover:bg-orange-600">
              Browse Professionals
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const getCategoryLabel = (category) => {
    return category?.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase()) || '';
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'architect': Building,
      'contractor': Hammer,
      'interior_designer': Home,
      'structural_engineer': Briefcase,
      'landscaper': Home,
    };
    return icons[category] || Briefcase;
  };

  const CategoryIcon = getCategoryIcon(professional.category);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left: Info */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Badge className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-1">
                  <CategoryIcon className="w-4 h-4 mr-2" />
                  {getCategoryLabel(professional.category)}
                </Badge>
                {professional.rating > 0 && (
                  <Badge variant="outline" className="border-yellow-500 text-yellow-500 px-3 py-1">
                    <Star className="w-4 h-4 mr-1 fill-current" />
                    {professional.rating.toFixed(1)}
                  </Badge>
                )}
              </div>

              <h1 className="text-4xl lg:text-5xl font-bold mb-4">{professional.name}</h1>

              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                {professional.description || `Professional ${getCategoryLabel(professional.category)} providing quality services.`}
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                {professional.location && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <MapPin className="w-5 h-5 text-orange-500" />
                    <span>{professional.location}</span>
                  </div>
                )}
                {professional.years_experience && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Award className="w-5 h-5 text-orange-500" />
                    <span>{professional.years_experience}+ Years Experience</span>
                  </div>
                )}
                {professional.review_count > 0 && (
                  <div className="flex items-center gap-2 text-gray-300">
                    <Users className="w-5 h-5 text-orange-500" />
                    <span>{professional.review_count} Happy Clients</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-4">
                <Button
                  onClick={() => setShowCompose(true)}
                  size="lg"
                  className="bg-orange-500 hover:bg-orange-600 text-white font-semibold shadow-lg"
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                  Request Quote
                </Button>
                {professional.phone && (
                  <Button
                    size="lg"
                    className="bg-white text-gray-900 hover:bg-gray-100 font-semibold shadow-lg"
                    onClick={() => window.location.href = `tel:${professional.phone}`}
                  >
                    <Phone className="w-5 h-5 mr-2" />
                    Call Now
                  </Button>
                )}
                {professional.website && (
                  <Button
                    size="lg"
                    className="bg-white/20 text-white hover:bg-white/30 border-2 border-white font-semibold"
                    onClick={() => window.open(professional.website, '_blank')}
                  >
                    <Globe className="w-5 h-5 mr-2" />
                    Website
                  </Button>
                )}
              </div>
            </div>

            {/* Right: Image/Avatar */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {professional.image_url ? (
                  <img
                    src={professional.image_url}
                    alt={professional.name}
                    className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl object-cover shadow-2xl border-4 border-white/20"
                  />
                ) : (
                  <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-2xl bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center shadow-2xl">
                    <span className="text-8xl lg:text-9xl font-bold text-white/90">
                      {professional.name?.charAt(0)}
                    </span>
                  </div>
                )}
                {professional.rating > 0 && (
                  <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-2">
                    <Star className="w-6 h-6 text-yellow-500 fill-current" />
                    <span className="text-2xl font-bold text-gray-900">{professional.rating.toFixed(1)}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Specialties Bar */}
      {Array.isArray(professional.specialties) && professional.specialties.length > 0 && (
        <div className="bg-white border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">Specialties:</span>
              {professional.specialties.map((spec, i) => (
                <Badge key={i} variant="secondary" className="px-4 py-2 text-sm">
                  <CheckCircle className="w-4 h-4 mr-2 text-green-500" />
                  {spec}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Showcase Projects Section */}
      {showcaseProjects.length > 0 && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Projects</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Browse our portfolio of completed projects and see the quality of our work
              </p>
            </div>

            {/* Featured Project Display */}
            {selectedProject && (
              <div className="mb-12">
                <Card className="overflow-hidden shadow-xl">
                  <div className="grid grid-cols-1 lg:grid-cols-2">
                    {/* Project Image */}
                    <div className="relative h-64 lg:h-auto lg:min-h-[400px] bg-gradient-to-br from-gray-200 to-gray-300">
                      {selectedProject.images && selectedProject.images.length > 0 ? (
                        <img
                          src={selectedProject.images[0]}
                          alt={selectedProject.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <Home className="w-24 h-24 text-gray-400" />
                        </div>
                      )}
                      {selectedProject.isPaid === 1 && (
                        <Badge className="absolute top-4 left-4 bg-green-500">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Verified Project
                        </Badge>
                      )}
                    </div>

                    {/* Project Details */}
                    <div className="p-8 lg:p-12">
                      <Badge variant="outline" className="mb-4">
                        {selectedProject.projectType || 'Home Improvement'}
                      </Badge>
                      <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
                        {selectedProject.name}
                      </h3>
                      <p className="text-gray-600 mb-6 leading-relaxed">
                        {selectedProject.description}
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        {selectedProject.city && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <MapPin className="w-5 h-5 text-orange-500" />
                            <span>{selectedProject.city}, {selectedProject.region}</span>
                          </div>
                        )}
                        {selectedProject.totalCost && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <PoundSterling className="w-5 h-5 text-orange-500" />
                            <span>Budget: {selectedProject.totalCost}</span>
                          </div>
                        )}
                        {selectedProject.createdAt && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <Calendar className="w-5 h-5 text-orange-500" />
                            <span>{format(new Date(selectedProject.createdAt), 'MMM yyyy')}</span>
                          </div>
                        )}
                        {selectedProject.status && (
                          <div className="flex items-center gap-2 text-gray-600">
                            <CheckCircle className="w-5 h-5 text-green-500" />
                            <span className="capitalize">{selectedProject.status}</span>
                          </div>
                        )}
                      </div>

                      {selectedProject.additionalDetails && (
                        <div className="bg-gray-50 rounded-lg p-4 mb-6">
                          <h4 className="font-semibold text-gray-900 mb-2">Project Details</h4>
                          <p className="text-gray-600 text-sm">{selectedProject.additionalDetails}</p>
                        </div>
                      )}

                      <Button
                        onClick={() => setShowCompose(true)}
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        Request Similar Project
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {/* Project Grid */}
            {showcaseProjects.length > 1 && (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {showcaseProjects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    className={`relative rounded-xl overflow-hidden aspect-square transition-all ${
                      selectedProject?.id === project.id
                        ? 'ring-4 ring-orange-500 ring-offset-2'
                        : 'hover:opacity-90'
                    }`}
                  >
                    {project.images && project.images.length > 0 ? (
                      <img
                        src={project.images[0]}
                        alt={project.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center">
                        <Home className="w-12 h-12 text-gray-400" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <h4 className="text-white font-semibold text-sm truncate">{project.name}</h4>
                      {project.projectType && (
                        <span className="text-white/80 text-xs">{project.projectType}</span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Reviews List */}
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900">Client Reviews</h2>
                  {reviews.length > 0 && (
                    <p className="text-gray-600 mt-1">
                      {reviews.length} reviews from verified clients
                    </p>
                  )}
                </div>
                {professional.rating > 0 && (
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      <span className="text-4xl font-bold text-gray-900">{professional.rating.toFixed(1)}</span>
                      <Star className="w-8 h-8 text-yellow-500 fill-current" />
                    </div>
                    <p className="text-sm text-gray-500">{professional.review_count} total reviews</p>
                  </div>
                )}
              </div>

              {reviews.length > 0 ? (
                <div className="space-y-6">
                  {reviews.map(review => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-4">
                            <Avatar className="w-12 h-12">
                              <AvatarFallback className="bg-orange-100 text-orange-600 font-semibold">
                                {review.reviewer_name?.charAt(0) || 'A'}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-semibold text-gray-900">{review.reviewer_name || 'Anonymous'}</h4>
                              <div className="flex items-center gap-2">
                                <ReviewStars rating={review.rating} />
                                <span className="text-sm text-gray-500">
                                  {review.createdAt && format(new Date(review.createdAt), 'MMM d, yyyy')}
                                </span>
                              </div>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-green-600 border-green-200">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Verified
                          </Badge>
                        </div>
                        {review.title && (
                          <h5 className="font-semibold text-gray-900 mb-2">{review.title}</h5>
                        )}
                        <p className="text-gray-600 leading-relaxed">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ) : (
                <Card>
                  <CardContent className="p-12 text-center">
                    <Star className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No reviews yet</h3>
                    <p className="text-gray-600 mb-6">Be the first to share your experience</p>
                  </CardContent>
                </Card>
              )}

              {/* Add Review */}
              <div className="mt-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Leave a Review</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <AddReview professionalId={professional.id} onReviewSubmitted={handleReviewSubmitted} />
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Sidebar */}
            <div className="space-y-6">
              <Card className="sticky top-24">
                <CardHeader className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-t-lg">
                  <CardTitle className="text-white">Contact {professional.name}</CardTitle>
                </CardHeader>
                <CardContent className="p-6 space-y-4">
                  <Button
                    onClick={() => setShowCompose(true)}
                    className="w-full bg-orange-500 hover:bg-orange-600"
                    size="lg"
                  >
                    <MessageSquare className="w-5 h-5 mr-2" />
                    Send Message
                  </Button>

                  <Separator />

                  <div className="space-y-4">
                    {professional.email && (
                      <a
                        href={`mailto:${professional.email}`}
                        className="flex items-center gap-3 text-gray-600 hover:text-orange-500 transition-colors"
                      >
                        <Mail className="w-5 h-5" />
                        <span className="text-sm">{professional.email}</span>
                      </a>
                    )}
                    {professional.phone && (
                      <a
                        href={`tel:${professional.phone}`}
                        className="flex items-center gap-3 text-gray-600 hover:text-orange-500 transition-colors"
                      >
                        <Phone className="w-5 h-5" />
                        <span className="text-sm">{professional.phone}</span>
                      </a>
                    )}
                    {professional.website && (
                      <a
                        href={professional.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-gray-600 hover:text-orange-500 transition-colors"
                      >
                        <Globe className="w-5 h-5" />
                        <span className="text-sm">Visit Website</span>
                        <ExternalLink className="w-4 h-4 ml-auto" />
                      </a>
                    )}
                    {professional.location && (
                      <div className="flex items-center gap-3 text-gray-600">
                        <MapPin className="w-5 h-5" />
                        <span className="text-sm">{professional.location}</span>
                      </div>
                    )}
                  </div>

                  <Separator />

                  {/* Keywords */}
                  {Array.isArray(professional.keywords) && professional.keywords.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Services</h4>
                      <div className="flex flex-wrap gap-2">
                        {professional.keywords.map((keyword, i) => (
                          <Badge key={i} variant="outline" className="text-xs">
                            {keyword}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-orange-500 to-amber-500 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Get in touch with {professional.name} today and bring your vision to life
          </p>
          <Button
            onClick={() => setShowCompose(true)}
            size="lg"
            className="bg-white text-orange-600 hover:bg-gray-100 font-semibold shadow-lg"
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Request a Quote
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {showCompose && (
        <ComposeMessage
          onClose={() => setShowCompose(false)}
          currentUser={currentUser}
          recipientEmail={professional.email}
        />
      )}
    </div>
  );
}
