'use client';

import React from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  const navigate = useSmartNavigation();

  const footerData = {
    company: {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    legal: {
      title: 'Legal',
      links: [
        { label: 'Privacy Policy', href: '/privacy' },
        { label: 'Terms of Service', href: '/terms' },
      ],
    },
    brandName: 'SaaS Dashboard',
    tagline: 'Building the future of data analytics',
    copyright: '© 2024 SaaS Dashboard. All rights reserved.',
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Brand Section */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  <span data-editable="brandName">{footerData.brandName}</span>
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-md">
                  <span data-editable="tagline">{footerData.tagline}</span>
                </p>
              </div>

              {/* Back to Top Button */}
              <button
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 group"
                aria-label="Back to top"
              >
                <svg
                  className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 10l7-7m0 0l7 7m-7-7v18"
                  />
                </svg>
                Back to top
              </button>
            </div>

            {/* Company Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                <span data-editable="companyTitle">{footerData.company.title}</span>
              </h4>
              <ul className="space-y-3">
                {footerData.company.links.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => navigate(link.href)}
                      data-editable-href={`company.links.${index}.href`}
                      data-href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block text-left"
                    >
                      <span data-editable={`company.links.${index}.label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-4 uppercase tracking-wider">
                <span data-editable="legalTitle">{footerData.legal.title}</span>
              </h4>
              <ul className="space-y-3">
                {footerData.legal.links.map((link, index) => (
                  <li key={index}>
                    <button
                      onClick={() => navigate(link.href)}
                      data-editable-href={`legal.links.${index}.href`}
                      data-href={link.href}
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 block text-left"
                    >
                      <span data-editable={`legal.links.${index}.label`}>{link.label}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <Separator className="mb-6" />
        <div className="pb-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-xs text-muted-foreground">
              <span data-editable="copyright">{footerData.copyright}</span>
            </p>

            {/* Social/Additional Links could go here */}
            <div className="flex items-center gap-4">
              <div className="text-xs text-muted-foreground">Made with ❤️ for modern SaaS</div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
