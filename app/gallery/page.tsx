'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import GalleryCard from '@/components/gallery-card';
import { useState } from 'react';

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const projects = [
    {
      title: 'Backyard Transformation',
      category: 'Landscaping',
      image: '/portfolio-1.jpg',
      description: 'Complete backyard redesign with new lawn and garden beds'
    },
    {
      title: 'Professional Patio Installation',
      category: 'Hardscaping',
      image: '/portfolio-2.jpg',
      description: 'Stone patio with integrated landscaping design'
    },
    {
      title: 'Hedge Maintenance Excellence',
      category: 'Maintenance',
      image: '/portfolio-3.jpg',
      description: 'Precision hedge trimming and seasonal care'
    },
    {
      title: 'Garden Bed Restoration',
      category: 'Deweeding',
      image: '/portfolio-4.jpg',
      description: 'Complete garden bed cleanup and weed removal'
    },
    {
      title: 'Winter Property Care',
      category: 'Snow Removal',
      image: '/portfolio-5.jpg',
      description: 'Professional snow removal and winter maintenance'
    },
    {
      title: 'Spring Lawn Refresh',
      category: 'Lawn Care',
      image: '/portfolio-6.jpg',
      description: 'Fresh lawn cutting and seasonal preparation'
    }
  ];

  const categories = ['all', 'Landscaping', 'Hardscaping', 'Maintenance', 'Deweeding', 'Snow Removal', 'Lawn Care'];

  const filteredProjects = selectedCategory === 'all'
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="mt-20 py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Our Work Speaks for Itself
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Explore our portfolio of completed projects showcasing our commitment to quality and excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-foreground hover:bg-gray-200'
                }`}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <GalleryCard key={index} {...project} />
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">500+</div>
              <p className="text-lg text-foreground">Happy Clients</p>
              <p className="text-sm text-muted-foreground">Satisfied with our work</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">1000+</div>
              <p className="text-lg text-foreground">Projects Completed</p>
              <p className="text-sm text-muted-foreground">From small to large scale</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">10+</div>
              <p className="text-lg text-foreground">Years Experience</p>
              <p className="text-sm text-muted-foreground">In the industry</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold text-primary mb-2">24/7</div>
              <p className="text-lg text-foreground">Support Available</p>
              <p className="text-sm text-muted-foreground">For our valued clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real feedback from our satisfied customers across the Barrie area.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'John Smith',
                role: 'Homeowner, Barrie',
                content: 'Bryan\'s team transformed our lawn! Professional, reliable, and affordable. Highly recommend!',
                rating: 5
              },
              {
                name: 'Sarah Johnson',
                role: 'Property Manager',
                content: 'Consistent quality service every week. They truly care about their work and it shows.',
                rating: 5
              },
              {
                name: 'Mike Davis',
                role: 'Homeowner, Barrie',
                content: 'Best lawn care service we\'ve ever used. Great communication and exceptional results.',
                rating: 5
              }
            ].map((testimonial, index) => (
              <div key={index} className="rounded-2xl bg-white p-8 shadow-lg hover:shadow-xl transition-all">
                <div className="mb-4 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-amber-400 text-xl">★</span>
                  ))}
                </div>
                <p className="mb-6 text-base text-foreground leading-relaxed italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-bold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-24 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to See Your Project Come to Life?
          </h2>
          <p className="text-xl text-white/90 mb-8 text-pretty">
            Contact us today for a free consultation and custom quote.
          </p>
          <button className="bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-xl">
            Start Your Project Today
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
