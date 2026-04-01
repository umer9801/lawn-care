'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import FAQAccordion from '@/components/faq-accordion';
import { Phone, MapPin, Clock, Mail } from 'lucide-react';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const faqItems = [
    {
      question: 'How quickly can you get started with my lawn?',
      answer: 'We typically can schedule new clients within 1-2 weeks. For emergency services like snow removal, we prioritize appointments and often can accommodate same-day requests. Contact us to check availability.'
    },
    {
      question: 'Do you offer free quotes?',
      answer: 'Absolutely! We provide free, no-obligation quotes for all of our services. We&apos;ll assess your property, discuss your needs, and provide a detailed estimate.'
    },
    {
      question: 'What areas do you service?',
      answer: 'We primarily serve Barrie and the surrounding areas. This includes communities within a reasonable driving distance. Contact us to confirm service availability for your specific location.'
    },
    {
      question: 'Do you use eco-friendly products?',
      answer: 'Yes, we are committed to sustainable and eco-friendly practices. We use environmentally safe products and methods whenever possible to protect your family, pets, and the environment.'
    },
    {
      question: 'Can I schedule weekly service?',
      answer: 'Yes! Weekly service is our most popular option for lawn maintenance. We also offer bi-weekly, monthly, and seasonal packages to fit your needs and budget.'
    },
    {
      question: 'What if I&apos;m not satisfied with the service?',
      answer: 'Your satisfaction is our top priority. If you&apos;re not completely satisfied, contact us immediately and we&apos;ll make it right. We stand behind our work 100%.'
    },
    {
      question: 'Do you offer seasonal contracts?',
      answer: 'Yes, we offer flexible seasonal contracts for snow removal, spring cleanups, and other seasonal services. These can be customized to your specific needs.'
    },
    {
      question: 'How do I pay for services?',
      answer: 'We accept multiple payment methods including cash, cheque, credit card, and e-transfer. Monthly billing is available for regular service customers.'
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
              Get in Touch
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Have questions or ready to get started? We&apos;d love to hear from you. Contact us today for a free quote.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Phone</h3>
              <p className="text-primary font-semibold text-lg mb-2">416-627-7569</p>
              <p className="text-sm text-muted-foreground">Call us for immediate assistance</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Location</h3>
              <p className="text-foreground font-semibold text-lg mb-2">Barrie & Surrounding Areas</p>
              <p className="text-sm text-muted-foreground">Serving the local community</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Hours</h3>
              <p className="text-foreground font-semibold text-lg mb-2">Monday - Sunday</p>
              <p className="text-sm text-muted-foreground">Available year-round</p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">Email</h3>
              <p className="text-primary font-semibold text-base mb-2">info@bryanslawncare.com</p>
              <p className="text-sm text-muted-foreground">We&apos;ll respond quickly</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-10 shadow-lg">
              <h2 className="text-3xl font-bold text-foreground mb-8">Send us a Message</h2>

              {submitted ? (
                <div className="bg-primary/10 border border-primary rounded-lg p-8 text-center">
                  <div className="text-4xl text-primary mb-3">✓</div>
                  <h3 className="text-xl font-bold text-foreground mb-2">Message Sent!</h3>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. We&apos;ll be in touch shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-foreground mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                      placeholder="John Doe"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">
                        Phone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                        placeholder="416-627-7569"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-foreground mb-2">
                      Service Interested In
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    >
                      <option value="">Select a service</option>
                      <option value="lawn-care">Lawn Care & Cutting</option>
                      <option value="garbage-disposal">Garbage Disposal</option>
                      <option value="deweeding">Deweeding</option>
                      <option value="snow-removal">Snow Removal</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-foreground mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="w-full px-4 py-3 rounded-lg border border-border bg-white text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                      placeholder="Tell us about your lawn care needs..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-bold transition-all hover:shadow-lg"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact Details */}
            <div className="flex flex-col justify-between">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-8">Contact Information</h2>

                <div className="space-y-6 mb-12">
                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Phone className="w-6 h-6 text-primary mt-1" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Phone</h3>
                      <a href="tel:416-627-7569" className="text-primary hover:text-accent transition-colors">
                        416-627-7569
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">Available Monday - Sunday</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <Mail className="w-6 h-6 text-primary mt-1" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Email</h3>
                      <a href="mailto:info@bryanslawncare.com" className="text-primary hover:text-accent transition-colors">
                        info@bryanslawncare.com
                      </a>
                      <p className="text-sm text-muted-foreground mt-1">We respond within 24 hours</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-shrink-0">
                      <MapPin className="w-6 h-6 text-primary mt-1" />
                    </div>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">Service Area</h3>
                      <p className="text-foreground">Barrie and Surrounding Areas</p>
                      <p className="text-sm text-muted-foreground mt-1">Expanding to nearby communities</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-4 border-primary">
                <p className="text-sm text-muted-foreground mb-3">Quick Tip:</p>
                <p className="font-semibold text-foreground">
                  For fastest response, call us directly at 416-627-7569. Our team answers calls within 1-2 hours during business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about our services and process.
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-24 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Don&apos;t Wait to Transform Your Lawn
          </h2>
          <p className="text-xl text-white/90 mb-8 text-pretty">
            Contact us today for a free quote. No obligation, no hidden fees.
          </p>
          <a href="tel:416-627-7569" className="inline-block bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-xl">
            Call Now: 416-627-7569
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
