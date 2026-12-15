import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_LINKS, PageRoute } from '../data/p5Data';
import { ALL_SERVICES } from '../data/services';

interface NavbarProps {
  currentPath: PageRoute;
  onNavigate: (path: PageRoute) => void;
  onOpenTrialModal: () => void;
}

export function Navbar({ currentPath, onNavigate, onOpenTrialModal }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [mobileServicesExpanded, setMobileServicesExpanded] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const handleLinkClick = (path: PageRoute) => {
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0B0B0D]/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Logo + Single-line Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="inline-flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69214]"
        >
          <span className="h-10 w-10 rounded-lg bg-white p-1 flex items-center justify-center shrink-0 border border-[#C69214]/40">
            <img
              src="/assets/aistudio/Glossy_P5_Fitness_Logo_c9dcc662.png"
              alt="P5 Fitness Logo"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-display text-2xl font-bold tracking-wide text-white">
            P5 <span className="text-[#C69214]">FITNESS</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.path === '/services'
                ? currentPath.startsWith('/services')
                : currentPath === item.path;

            if (item.path === '/services') {
              return (
                <div
                  key={item.path}
                  ref={dropdownRef}
                  className="relative py-2"
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                >
                  <div className="inline-flex items-center gap-1">
                    <a
                      href="/services"
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick('/services');
                      }}
                      className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69214] ${
                        isActive ? 'text-[#C69214]' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      {item.label}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#C69214]"
                        />
                      )}
                    </a>
                    <button
                      type="button"
                      aria-label="Toggle services dropdown"
                      aria-expanded={servicesDropdownOpen}
                      aria-haspopup="menu"
                      onClick={() => setServicesDropdownOpen((prev) => !prev)}
                      className={`p-0.5 rounded transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C69214] ${
                        isActive ? 'text-[#C69214]' : 'text-zinc-300 hover:text-white'
                      }`}
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-150 ${
                          servicesDropdownOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {servicesDropdownOpen && (
                    <div
                      role="menu"
                      aria-label="P5 Fitness Services"
                      className="absolute left-0 top-full pt-1 w-72 z-50"
                    >
                      <div className="bg-[#141419] border border-white/15 rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.65)] py-2">
                        <a
                          href="/services"
                          role="menuitem"
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick('/services');
                          }}
                          className={`block px-4 py-2.5 text-sm font-semibold border-b border-white/10 transition-colors ${
                            currentPath === '/services'
                              ? 'text-[#C69214] bg-[#1A1A1F]'
                              : 'text-white hover:bg-[#1A1A1F] hover:text-[#C69214]'
                          }`}
                        >
                          All Services Overview
                        </a>
                        <div className="py-1 max-h-[70vh] overflow-y-auto">
                          {ALL_SERVICES.map((service) => {
                            const servicePath: PageRoute = `/services/${service.slug}`;
                            const serviceActive = currentPath === servicePath;
                            return (
                              <a
                                key={service.slug}
                                href={servicePath}
                                role="menuitem"
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleLinkClick(servicePath);
                                }}
                                className={`flex items-center justify-between px-4 py-2 text-sm transition-colors ${
                                  serviceActive
                                    ? 'text-[#C69214] bg-[#1A1A1F] font-semibold'
                                    : 'text-zinc-300 hover:bg-[#1A1A1F] hover:text-white'
                                }`}
                              >
                                <span>{service.title}</span>
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.path);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C69214] ${
                  isActive ? 'text-[#C69214]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#C69214]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenTrialModal}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-[#0B0B0D] bg-[#C69214] rounded-lg shadow-[0_0_24px_rgba(198,146,20,0.28)] hover:bg-[#D8A428] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Book Free Trial
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-white/15 text-white hover:bg-[#1A1A1F] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0B0B0D] px-4 py-4 space-y-2 max-h-[85vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.path === '/services'
                  ? currentPath.startsWith('/services')
                  : currentPath === item.path;

              if (item.path === '/services') {
                return (
                  <div key={item.path} className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <a
                        href="/services"
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick('/services');
                        }}
                        className={`flex-1 px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#1A1A1F] text-[#C69214]'
                            : 'text-zinc-200 hover:bg-[#1A1A1F] hover:text-white'
                        }`}
                      >
                        {item.label}
                      </a>
                      <button
                        type="button"
                        aria-label="Toggle mobile services list"
                        aria-expanded={mobileServicesExpanded}
                        onClick={() => setMobileServicesExpanded((prev) => !prev)}
                        className="p-3 rounded-lg border border-white/10 text-zinc-200 hover:bg-[#1A1A1F] hover:text-white cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            mobileServicesExpanded ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {mobileServicesExpanded && (
                      <div className="pl-4 space-y-1 border-l border-white/10 ml-3">
                        <a
                          href="/services"
                          onClick={(e) => {
                            e.preventDefault();
                            handleLinkClick('/services');
                          }}
                          className={`block px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                            currentPath === '/services'
                              ? 'text-[#C69214] bg-[#1A1A1F]'
                              : 'text-zinc-200 hover:bg-[#1A1A1F] hover:text-white'
                          }`}
                        >
                          All Services Overview
                        </a>
                        {ALL_SERVICES.map((service) => {
                          const servicePath: PageRoute = `/services/${service.slug}`;
                          return (
                            <a
                              key={service.slug}
                              href={servicePath}
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick(servicePath);
                              }}
                              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                                currentPath === servicePath
                                  ? 'text-[#C69214] bg-[#1A1A1F] font-semibold'
                                  : 'text-zinc-300 hover:bg-[#1A1A1F] hover:text-white'
                              }`}
                            >
                              {service.title}
                            </a>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.path);
                  }}
                  className={`px-3 py-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#1A1A1F] text-[#C69214]'
                      : 'text-zinc-200 hover:bg-[#1A1A1F] hover:text-white'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTrialModal();
              }}
              className="w-full py-3 px-4 text-sm font-semibold text-[#0B0B0D] bg-[#C69214] rounded-lg hover:bg-[#D8A428] transition-colors cursor-pointer"
            >
              Book Free Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
