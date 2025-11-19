'use client';

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowRight, Play, Star, Users, Zap, Shield } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

interface HeroConfig {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  stats: Array<{
    value: string;
    label: string;
    icon: string;
  }>;
  features: Array<{
    text: string;
    icon: string;
  }>;
}

const defaultConfig: HeroConfig = {
  badge: '🚀 New Dashboard Features Available',
  title: 'Transform Your Data Into Actionable Insights',
  subtitle: 'The Complete SaaS Platform for Modern Teams',
  description:
    'Streamline your workflow with our powerful dashboard and data analytics. Get real-time insights, manage your team, and scale your business with confidence.',
  primaryCta: 'Start Free Trial',
  primaryCtaHref: '/signup',
  secondaryCta: 'Watch Demo',
  secondaryCtaHref: '/demo',
  stats: [
    { value: '50K+', label: 'Active Users', icon: 'users' },
    { value: '99.9%', label: 'Uptime', icon: 'shield' },
    { value: '4.9/5', label: 'Rating', icon: 'star' },
  ],
  features: [
    { text: 'Real-time Analytics', icon: 'zap' },
    { text: 'Advanced Data Tables', icon: 'shield' },
    { text: 'Team Collaboration', icon: 'users' },
  ],
};

const iconMap = {
  users: Users,
  shield: Shield,
  star: Star,
  zap: Zap,
};

export default function Hero({ config = defaultConfig }: { config?: HeroConfig }) {
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getIcon = (iconName: string) => {
    const IconComponent = iconMap[iconName as keyof typeof iconMap] || Zap;
    return IconComponent;
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-accent/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-accent/10 rounded-full blur-2xl animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-secondary/10 rounded-full blur-lg animate-pulse delay-500" />

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div
            className={`transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <Badge
              variant="secondary"
              className="mb-6 px-4 py-2 text-sm font-medium bg-accent/20 text-accent-foreground border-accent/30 hover:bg-accent/30 transition-colors duration-300"
            >
              <span data-editable="badge">{config.badge}</span>
            </Badge>
          </div>

          {/* Main Title */}
          <div
            className={`transform transition-all duration-1000 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              <span
                data-editable="title"
                className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent animate-gradient-x"
              >
                {config.title}
              </span>
            </h1>
          </div>

          {/* Subtitle */}
          <div
            className={`transform transition-all duration-1000 delay-300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <h2 className="text-xl md:text-2xl font-semibold text-primary mb-4">
              <span data-editable="subtitle">{config.subtitle}</span>
            </h2>
          </div>

          {/* Description */}
          <div
            className={`transform transition-all duration-1000 delay-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>

          {/* CTA Buttons */}
          <div
            className={`transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-4 text-lg font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 group"
                onClick={() => navigate(config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
              >
                <span data-editable="primaryCta">{config.primaryCta}</span>
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-300" />
              </Button>

              <Button
                variant="outline"
                size="lg"
                className="border-2 border-border hover:bg-accent hover:text-accent-foreground px-8 py-4 text-lg font-semibold rounded-lg transition-all duration-300 group"
                onClick={() => navigate(config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
              >
                <Play className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform duration-300" />
                <span data-editable="secondaryCta">{config.secondaryCta}</span>
              </Button>
            </div>
          </div>

          {/* Features */}
          <div
            className={`transform transition-all duration-1000 delay-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              {config.features.map((feature, index) => {
                const IconComponent = getIcon(feature.icon);
                return (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors duration-300"
                  >
                    <IconComponent className="h-5 w-5 text-primary" />
                    <span data-editable={`features.${index}.text`} className="font-medium">
                      {feature.text}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Stats */}
          <div
            className={`transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
              {config.stats.map((stat, index) => {
                const IconComponent = getIcon(stat.icon);
                return (
                  <div
                    key={index}
                    className="text-center p-6 rounded-lg bg-card/50 backdrop-blur-sm border border-border/50 hover:bg-card/80 hover:border-border transition-all duration-300 hover:scale-105"
                  >
                    <div className="flex justify-center mb-3">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <div className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                      <span data-editable={`stats.${index}.value`}>{stat.value}</span>
                    </div>
                    <div className="text-sm text-muted-foreground font-medium">
                      <span data-editable={`stats.${index}.label`}>{stat.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
