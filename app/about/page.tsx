'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import Statistics from '@/components/statistics';
import { Award, Users, Target, Leaf, Shield, Zap, Heart, CheckCircle, MapPin, Phone } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      {/* Breadcrumb */}
      <div className="bg-primary/5 px-6 sm:px-12 lg:px-24 py-4 mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground transition-colors">Home</Link>
            <span>/</span>
            <span className="text-foreground font-medium">About Us</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              About Bryan&apos;s Lawncare
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Your trusted partner for professional lawn care and property maintenance in Barrie and surrounding areas.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                Bryan&apos;s Lawncare and Maintenance was founded with a simple vision: to help homeowners and property managers maintain beautiful, healthy outdoor spaces without the stress and hassle of doing it themselves. What started as a one-person operation driven by passion has grown into a trusted team of professionals serving hundreds of satisfied customers throughout Barrie and surrounding communities.
              </p>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                With over 15 years of industry experience, our team has perfected the art of comprehensive lawn care. We&apos;ve worked on properties of all sizes and complexities, from residential yards to commercial properties, always maintaining the same unwavering commitment to excellence and customer satisfaction.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Today, we&apos;re proud to be one of the most trusted and recommended lawn care providers in the Barrie region. Our success is built on the foundation of satisfied customers, professional expertise, cutting-edge equipment, and a genuine passion for transforming outdoor spaces into beautiful, well-maintained properties.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  href="/services"
                  className="inline-block bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg font-bold transition-all hover:shadow-lg"
                >
                  Explore Services
                </Link>
                <Link
                  href="/contact"
                  className="inline-block border-2 border-primary text-primary hover:bg-primary/5 px-6 py-3 rounded-lg font-bold transition-all"
                >
                  Get Free Quote
                </Link>
              </div>
            </div>
            <div className="relative h-96 bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/headquarters.jpg"
                alt="Bryan's Lawncare Headquarters"
                width={500}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Values */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Our Mission & Core Values
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Principles that guide our commitment to excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Our Mission</h3>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional lawn care and property maintenance services that exceed customer expectations while maintaining affordability, reliability, and professional excellence.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Quality First</h3>
              <p className="text-muted-foreground leading-relaxed">
                We never compromise on quality. Every service is performed to the highest standards using professional equipment and proven techniques.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Reliability</h3>
              <p className="text-muted-foreground leading-relaxed">
                You can count on us to show up on time, every time. Our dependable team treats your property with utmost respect and care.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Leaf className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Sustainability</h3>
              <p className="text-muted-foreground leading-relaxed">
                We&apos;re committed to eco-friendly practices and sustainable landscaping methods that protect the environment and your property.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-primary/10 rounded-xl flex items-center justify-center mb-6">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Customer Care</h3>
              <p className="text-muted-foreground leading-relaxed">
                Your satisfaction is our priority. We listen, provide expert advice, and deliver solutions tailored to your specific needs and budget.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center mb-6">
                <Zap className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Innovation</h3>
              <p className="text-muted-foreground leading-relaxed">
                We continuously invest in the latest equipment and training to bring you modern lawn care solutions and techniques.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <Statistics />
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Serving Your Community</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Proudly serving Barrie and the surrounding areas with premium lawn care services
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {['Barrie', 'Innisfil', 'Angus', 'New Tecumseth', 'Springwater', 'Essa'].map((area) => (
              <div
                key={area}
                className="bg-white rounded-xl p-6 text-center shadow-md hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <MapPin className="w-6 h-6 text-primary mx-auto mb-3" />
                <p className="text-lg font-bold text-foreground">{area}</p>
                <p className="text-muted-foreground text-sm mt-1">Premium lawn care services</p>
              </div>
            ))}
          </div>

          <div className="bg-primary/10 border-l-4 border-primary rounded-2xl p-8 text-center">
            <p className="text-lg font-semibold text-foreground mb-2">Service Area Expanding</p>
            <p className="text-muted-foreground mb-6">
              We&apos;re constantly expanding to serve more customers in the region. If your area isn&apos;t listed, contact us to request service!
            </p>
            <Link
              href="/contact"
              className="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-bold transition-all hover:shadow-lg"
            >
              Request Service in Your Area
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Why Choose Bryan&apos;s Lawncare?
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              What sets us apart from the competition
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                <span className="inline-block w-8 h-8 bg-primary/20 rounded-lg text-primary font-bold text-center">1</span>
                Professional Team
              </h3>
              <p className="text-muted-foreground">
                Experienced, certified professionals trained in the latest lawn care techniques and equipped with state-of-the-art equipment.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                <span className="inline-block w-8 h-8 bg-primary/20 rounded-lg text-primary font-bold text-center">2</span>
                Personalized Service
              </h3>
              <p className="text-muted-foreground">
                We work closely with each client to understand unique needs and create customized lawn care plans tailored to your property.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                <span className="inline-block w-8 h-8 bg-primary/20 rounded-lg text-primary font-bold text-center">3</span>
                Affordable & Transparent
              </h3>
              <p className="text-muted-foreground">
                Competitive pricing with no hidden fees. Premium quality doesn&apos;t break the bank with our flexible payment options.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                <span className="inline-block w-8 h-8 bg-primary/20 rounded-lg text-primary font-bold text-center">4</span>
                Reliable & Consistent
              </h3>
              <p className="text-muted-foreground">
                You can count on us week after week. We&apos;re committed to consistent, dependable service you can trust completely.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                <span className="inline-block w-8 h-8 bg-primary/20 rounded-lg text-primary font-bold text-center">5</span>
                Local Expertise
              </h3>
              <p className="text-muted-foreground">
                Deep knowledge of the Barrie area, its unique climate, soil conditions, and specific landscaping challenges.
              </p>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-md hover:shadow-lg transition-all hover:-translate-y-1">
              <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-3">
                <span className="inline-block w-8 h-8 bg-primary/20 rounded-lg text-primary font-bold text-center">6</span>
                24/7 Support
              </h3>
              <p className="text-muted-foreground">
                Always available to answer questions and address concerns. Our friendly team is here to help anytime you need us.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/team.jpg"
                alt="Bryan's Lawncare Professional Team"
                width={500}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Meet Our Professional Team</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                Our team consists of experienced, dedicated professionals who are passionate about lawn care and customer service. Each team member brings years of expertise and a genuine commitment to excellence.
              </p>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                We invest continuously in training and development to ensure our team stays current with the latest techniques, equipment, and best practices in the industry. This dedication directly benefits you through superior service quality and innovation.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Experienced Professionals</h3>
                    <p className="text-muted-foreground text-sm">Average 10+ years in lawn care and landscaping</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                      <Award className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Certified & Trained</h3>
                    <p className="text-muted-foreground text-sm">All team members hold relevant industry certifications</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10">
                      <Heart className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground">Passionate & Dedicated</h3>
                    <p className="text-muted-foreground text-sm">We genuinely care about your property and satisfaction</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Equipment & Fleet Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Professional Equipment & Fleet</h2>
              <p className="text-lg text-muted-foreground mb-4 leading-relaxed">
                We invest in top-quality, professional-grade equipment to ensure efficient and effective service delivery. Our fleet is regularly maintained and updated with the latest technology in lawn care equipment.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                From commercial-grade mowers to specialized landscaping tools, we have everything needed to tackle any lawn care challenge. This equipment investment translates to faster service times and superior results for your property.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-semibold">Commercial-grade lawn mowers</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-semibold">Professional landscaping & trimming equipment</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-semibold">Snow removal machinery</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-semibold">Waste disposal vehicles</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-semibold">Specialized deweeding tools</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-foreground font-semibold">Safety & protective equipment</span>
                </div>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="/service-vehicle.jpg"
                alt="Bryan's Lawncare Service Vehicle"
                width={500}
                height={400}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-accent">
        <div className="max-w-4xl mx-auto px-6 sm:px-12 lg:px-24 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Experience the Bryan&apos;s Difference?
          </h2>
          <p className="text-xl text-white/90 mb-8 text-pretty">
            Join hundreds of satisfied customers who trust us with their lawn care and property maintenance. Get your free consultation today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block bg-white text-primary hover:bg-gray-100 px-8 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-xl"
            >
              Get Free Quote
            </Link>
            <a
              href="tel:416-627-7569"
              className="inline-block border-2 border-white text-white hover:bg-white/10 px-8 py-4 rounded-lg font-bold text-lg transition-all"
            >
              <Phone className="w-5 h-5 inline mr-2" />
              Call: 416-627-7569
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
