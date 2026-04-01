'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import ServiceCard from '@/components/service-card';
import { Scissors, Trash2, Sprout, Snowflake } from 'lucide-react';

export default function ServicesPage() {
  const services = [
    {
      title: 'Lawn Care & Cutting',
      description: 'Professional lawn maintenance with precision cutting and seasonal care.',
      icon: <Scissors className="w-8 h-8" />,
      features: [
        'Weekly or bi-weekly cutting schedules',
        'Professional grass trimming and edging',
        'Lawn aeration and dethatching',
        'Seasonal lawn treatments',
        'Mulch and soil management'
      ],
      href: '/services/lawn-care',
      image: '/hero-1.jpg'
    },
    {
      title: 'Garbage Disposal & Cleanup',
      description: 'Complete property cleanup and waste removal services.',
      icon: <Trash2 className="w-8 h-8" />,
      features: [
        'Yard waste removal and hauling',
        'Debris cleanup and disposal',
        'Spring and fall cleanups',
        'Junk removal services',
        'Property maintenance'
      ],
      href: '/services/garbage-disposal',
      image: '/hero-2.jpg'
    },
    {
      title: 'Deweeding Services',
      description: 'Comprehensive weed control for gardens and landscaped areas.',
      icon: <Sprout className="w-8 h-8" />,
      features: [
        'Manual and chemical weed removal',
        'Garden bed weeding',
        'Driveway and walkway clearing',
        'Preventative weed control',
        'Residential and commercial services'
      ],
      href: '/services/deweeding',
      image: '/hero-3.jpg'
    },
    {
      title: 'Snow Removal',
      description: 'Year-round snow removal and winter property maintenance.',
      icon: <Snowflake className="w-8 h-8" />,
      features: [
        'Snow plowing services',
        'Driveway and walkway clearing',
        'Ice management and salting',
        'Emergency snow removal',
        'Seasonal contracts available'
      ],
      href: '/services/snow-removal',
      image: '/portfolio-5.jpg'
    }
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="mt-20 py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Our Premium Services
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Comprehensive lawn care and property maintenance solutions tailored to meet your unique needs and exceed your expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={index} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Our Services?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We go beyond basic lawn maintenance to provide comprehensive property care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Professional Team</h3>
              <p className="text-muted-foreground">
                Our experienced professionals are trained in the latest lawn care techniques and equipment.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Quality Equipment</h3>
              <p className="text-muted-foreground">
                We use state-of-the-art equipment and eco-friendly products for optimal results.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Reliable Service</h3>
              <p className="text-muted-foreground">
                Consistent, dependable service you can count on week after week, season after season.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Affordable Pricing</h3>
              <p className="text-muted-foreground">
                Competitive rates with flexible payment plans to fit your budget and needs.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Customer Satisfaction</h3>
              <p className="text-muted-foreground">
                Your satisfaction is our priority. We work closely with you to ensure exceptional results.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4">
                <span className="text-2xl">✓</span>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">Local Expertise</h3>
              <p className="text-muted-foreground">
                Serving Barrie and surrounding areas with deep knowledge of local climate and conditions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Flexible Service Plans
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose the package that works best for your lawn and budget.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-foreground mb-2">Starter</h3>
                <p className="text-muted-foreground">Perfect for small properties</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">$49</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Bi-weekly lawn cutting</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Basic edging and trimming</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Clipping removal</span>
                </li>
              </ul>
              <button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg py-3 font-semibold transition-all">
                Get Started
              </button>
            </div>

            {/* Professional Plan */}
            <div className="relative bg-gradient-to-br from-primary to-accent rounded-2xl p-8 shadow-2xl border-2 border-primary/20 hover:shadow-3xl hover:-translate-y-2 transition-all">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-white px-4 py-1 rounded-full text-sm font-bold">
                Most Popular
              </div>
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-white mb-2">Professional</h3>
                <p className="text-white/80">Ideal for most residential properties</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-white">$79</span>
                <span className="text-white/80">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-white font-bold">✓</span>
                  <span className="text-white">Weekly lawn cutting</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white font-bold">✓</span>
                  <span className="text-white">Professional edging and trimming</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white font-bold">✓</span>
                  <span className="text-white">Clipping removal</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-white font-bold">✓</span>
                  <span className="text-white">Monthly aeration</span>
                </li>
              </ul>
              <button className="w-full bg-white text-primary hover:bg-primary/10 rounded-lg py-3 font-semibold transition-all">
                Choose Plan
              </button>
            </div>

            {/* Premium Plan */}
            <div className="relative bg-white rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl hover:-translate-y-1 transition-all">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-foreground mb-2">Premium</h3>
                <p className="text-muted-foreground">Complete property care</p>
              </div>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">$129</span>
                <span className="text-muted-foreground">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Weekly lawn cutting</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Premium landscaping services</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Monthly aeration & dethatching</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-accent font-bold">✓</span>
                  <span className="text-foreground">Seasonal cleanup & deweeding</span>
                </li>
              </ul>
              <button className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-white rounded-lg py-3 font-semibold transition-all">
                Get Premium
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-24 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Transform Your Lawn?
          </h2>
          <p className="text-xl text-white/90 mb-8 text-pretty">
            Get a free custom quote tailored to your specific needs. No obligation, no pressure.
          </p>
          <button className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-xl">
            Get Free Quote Today
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
