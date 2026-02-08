

import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { User } from "@/api/entities";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  Home,
  Users,
  Image,
  MapPin,
  Lightbulb,
  MessageCircle,
  Menu,
  X,
  Briefcase,
  ChevronDown,
  LogIn,
  LogOut,
  UserCircle,
  Search,
  Sparkles,
} from "lucide-react";

const navigationItems = [
  {
    title: "Find Professionals",
    icon: Search,
    subItems: [
      {
        title: "Browse All Professionals",
        url: createPageUrl("Professionals"),
        icon: Users,
      },
      {
        title: "Find Local Pros",
        url: createPageUrl("LocalProfessionals"),
        icon: MapPin,
      },
    ],
  },
  {
    title: "Inspiration",
    icon: Sparkles,
    subItems: [
      {
        title: "Photo Gallery",
        url: createPageUrl("Gallery"),
        icon: Image,
      },
      {
        title: "Design Ideas",
        url: createPageUrl("Ideas"),
        icon: Lightbulb,
      },
    ],
  },
  {
    title: "Messages",
    url: createPageUrl("Messages"),
    icon: MessageCircle,
    requiresAuth: true,
  },
];

const NavLink = ({ item, location, onClick }) => {
  const commonClasses = `flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md transition-colors`;
  const activeClasses = 'text-orange-600 bg-orange-50';
  const inactiveClasses = 'text-gray-600 hover:text-orange-600 hover:bg-gray-50';

  if (item.external) {
    return (
      <a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${commonClasses} ${inactiveClasses}`}
        onClick={onClick}
      >
        <item.icon className="w-4 h-4" />
        {item.title}
      </a>
    );
  }

  return (
    <Link
      to={item.url}
      className={`${commonClasses} ${
        location.pathname === item.url ? activeClasses : inactiveClasses
      }`}
      onClick={onClick}
    >
      <item.icon className="w-4 h-4" />
      {item.title}
    </Link>
  );
};


export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const user = await User.me();
      setCurrentUser(user);
    } catch (error) {
      setCurrentUser(null);
    }
    setAuthLoading(false);
  };

  const handleLogout = () => {
    User.logout();
    setCurrentUser(null);
    navigate(createPageUrl("Home"));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Desktop Navigation */}
      <nav className="hidden lg:flex bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to={createPageUrl("Home")} className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <Home className="w-6 h-6 text-white" />
                </div>
                <span className="ml-3 text-2xl font-bold text-gray-900">Suddeco</span>
              </Link>
            </div>

            <div className="flex items-center space-x-2">
              {navigationItems.map((item) => {
                // Hide items that require auth if not logged in
                if (item.requiresAuth && !currentUser) return null;

                if (item.subItems) {
                  return (
                    <DropdownMenu key={item.title}>
                      <DropdownMenuTrigger asChild>
                        <button className="flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50 transition-colors data-[state=open]:bg-gray-50">
                          <item.icon className="w-4 h-4" />
                          <span>{item.title}</span>
                          <ChevronDown className="w-3 h-3" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="start">
                        {item.subItems.map((subItem) => (
                          <DropdownMenuItem key={subItem.title} asChild>
                            {subItem.external ? (
                              <a
                                href={subItem.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="cursor-pointer flex items-center gap-2"
                              >
                                {subItem.icon && <subItem.icon className="w-4 h-4" />}
                                {subItem.title}
                              </a>
                            ) : (
                              <Link
                                to={subItem.url}
                                className="cursor-pointer flex items-center gap-2"
                              >
                                {subItem.icon && <subItem.icon className="w-4 h-4" />}
                                {subItem.title}
                              </Link>
                            )}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  );
                }

                return <NavLink key={item.title} item={item} location={location} />;
              })}

              {/* Auth buttons */}
              {!authLoading && (
                currentUser ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" className="flex items-center gap-2">
                        <UserCircle className="w-5 h-5" />
                        <span className="max-w-24 truncate">{currentUser.firstName || currentUser.email}</span>
                        <ChevronDown className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem className="text-gray-500 text-xs" disabled>
                        {currentUser.email}
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      {currentUser.role === "user" ? (
                        <DropdownMenuItem asChild className="cursor-pointer">
                          <Link to={createPageUrl("Profile")}>
                            <UserCircle className="w-4 h-4 mr-2" />
                            My Profile
                          </Link>
                        </DropdownMenuItem>
                      ) : (
                        <DropdownMenuItem asChild className="cursor-pointer">
                          <Link to={createPageUrl("ProfessionalDashboard")}>
                            <Briefcase className="w-4 h-4 mr-2" />
                            Dashboard
                          </Link>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem asChild className="cursor-pointer">
                        <Link to={createPageUrl("Messages")}>
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Messages
                        </Link>
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                        <LogOut className="w-4 h-4 mr-2" />
                        Logout
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Button
                    onClick={() => navigate(createPageUrl("Login"))}
                    className="bg-orange-500 hover:bg-orange-600"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login
                  </Button>
                )
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}
      <nav className="lg:hidden bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="px-4">
          <div className="flex justify-between items-center h-16">
            <Link to={createPageUrl("Home")} className="flex items-center">
              <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                <Home className="w-5 h-5 text-white" />
              </div>
              <span className="ml-2 text-xl font-bold text-gray-900">Suddeco</span>
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-200 bg-white">
            <div className="px-4 py-2 space-y-1">
              {navigationItems.map((item) => {
                // Hide items that require auth if not logged in
                if (item.requiresAuth && !currentUser) return null;

                if (item.subItems) {
                  return (
                    <div key={item.title}>
                      <div className="flex items-center gap-2 px-3 py-2 text-sm font-semibold text-gray-800 border-b border-gray-100 mt-2">
                        <item.icon className="w-4 h-4 text-orange-500" />
                        {item.title}
                      </div>
                      <div className="pl-4 space-y-1 mt-1">
                        {item.subItems.map((subItem) => (
                          subItem.external ? (
                            <a
                              key={subItem.title}
                              href={subItem.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {subItem.icon && <subItem.icon className="w-4 h-4" />}
                              {subItem.title}
                            </a>
                          ) : (
                            <Link
                              key={subItem.title}
                              to={subItem.url}
                              className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50"
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {subItem.icon && <subItem.icon className="w-4 h-4" />}
                              {subItem.title}
                            </Link>
                          )
                        ))}
                      </div>
                    </div>
                  );
                }
                return (
                  <NavLink
                    key={item.title}
                    item={item}
                    location={location}
                    onClick={() => setMobileMenuOpen(false)}
                  />
                );
              })}

              {/* Mobile Auth buttons */}
              <div className="pt-4 border-t border-gray-200 mt-4">
                {!authLoading && (
                  currentUser ? (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 px-3 py-2 text-sm text-gray-600">
                        <UserCircle className="w-4 h-4" />
                        <span className="truncate">{currentUser.email}</span>
                      </div>
                      {currentUser.role === "user" ? (
                        <Link
                          to={createPageUrl("Profile")}
                          className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50 w-full"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <UserCircle className="w-4 h-4" />
                          My Profile
                        </Link>
                      ) : (
                        <Link
                          to={createPageUrl("ProfessionalDashboard")}
                          className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50 w-full"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          <Briefcase className="w-4 h-4" />
                          Dashboard
                        </Link>
                      )}
                      <Link
                        to={createPageUrl("Messages")}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md text-gray-600 hover:text-orange-600 hover:bg-gray-50 w-full"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <MessageCircle className="w-4 h-4" />
                        Messages
                      </Link>
                      <button
                        onClick={() => {
                          handleLogout();
                          setMobileMenuOpen(false);
                        }}
                        className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md text-red-600 hover:bg-red-50 w-full"
                      >
                        <LogOut className="w-4 h-4" />
                        Logout
                      </button>
                    </div>
                  ) : (
                    <Link
                      to={createPageUrl("Login")}
                      className="flex items-center gap-2 px-3 py-2 text-sm font-medium rounded-md bg-orange-500 text-white hover:bg-orange-600"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      <LogIn className="w-4 h-4" />
                      Login
                    </Link>
                  )
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="min-h-screen">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg flex items-center justify-center">
                  <Home className="w-5 h-5 text-white" />
                </div>
                <span className="ml-2 text-xl font-bold">Suddeco</span>
              </div>
              <p className="text-gray-400">
                Connecting homeowners with trusted professionals for all your construction and design needs.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Services</h3>
              <div className="space-y-2">
                <Link to={createPageUrl("ProjectForm?project_type=extension")} className="block text-gray-400 hover:text-orange-400 transition-colors">Home Extensions</Link>
                <Link to={createPageUrl("ProjectForm?project_type=renovation")} className="block text-gray-400 hover:text-orange-400 transition-colors">Renovations</Link>
                <Link to={createPageUrl("Ideas")} className="block text-gray-400 hover:text-orange-400 transition-colors">Kitchen Design</Link>
                <Link to={createPageUrl("Ideas")} className="block text-gray-400 hover:text-orange-400 transition-colors">Bathroom Design</Link>
                <Link to={createPageUrl("Ideas")} className="block text-gray-400 hover:text-orange-400 transition-colors">Garden Design</Link>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Professionals</h3>
              <div className="space-y-2">
                <Link to={`${createPageUrl("Professionals")}?category=architects`} className="block text-gray-400 hover:text-orange-400 transition-colors">Architects</Link>
                <Link to={`${createPageUrl("Professionals")}?category=interior_designers`} className="block text-gray-400 hover:text-orange-400 transition-colors">Interior Designers</Link>
                <Link to={`${createPageUrl("Professionals")}?category=electricians`} className="block text-gray-400 hover:text-orange-400 transition-colors">Electricians</Link>
                <Link to={`${createPageUrl("Professionals")}?category=plumbers`} className="block text-gray-400 hover:text-orange-400 transition-colors">Plumbers</Link>
                <Link to={createPageUrl("Professionals")} className="block text-gray-400 hover:text-orange-400 transition-colors">View All</Link>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <div className="space-y-2">
                <Link to={createPageUrl("Contact")} className="block text-gray-400 hover:text-orange-400 transition-colors">Contact Us</Link>
                <Link to={createPageUrl("Help")} className="block text-gray-400 hover:text-orange-400 transition-colors">Help Center</Link>
                <Link to={createPageUrl("Privacy")} className="block text-gray-400 hover:text-orange-400 transition-colors">Privacy Policy</Link>
                <Link to={createPageUrl("Terms")} className="block text-gray-400 hover:text-orange-400 transition-colors">Terms of Service</Link>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Suddeco. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

