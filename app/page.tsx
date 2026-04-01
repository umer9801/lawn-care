import Header from '@/components/header';
import Hero from '@/components/hero';
import Services from '@/components/services';
import WhyChooseUs from '@/components/why-choose-us';
import Footer from '@/components/footer';
import Statistics from '@/components/statistics';
import TestimonialCard from '@/components/testimonial-card';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      <div id="services">
        <Services />
      </div>

      <div id="why">
        <WhyChooseUs />
      </div>

      {/* Statistics Section */}
      <section className="py-20 px-6 sm:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <Statistics />
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-6 sm:px-12 lg:px-24 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              What Our Customers Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Trusted by hundreds of satisfied customers throughout Barrie.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              name="Sarah Mitchell"
              role="Homeowner, Barrie"
              content="Bryan's team has been maintaining our lawn for 2 years. Professional, reliable, and always friendly. Couldn't ask for better service!"
              rating={5}
            />
            <TestimonialCard
              name="James Thompson"
              role="Property Manager"
              content="Excellent work quality and consistent service. They always show up on time and the results speak for themselves. Highly recommended!"
              rating={5}
            />
            <TestimonialCard
              name="Emma Rodriguez"
              role="Homeowner, Barrie"
              content="Great communication, affordable pricing, and fantastic results. They truly care about their work. Best lawn care company in Barrie!"
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-20 px-6 sm:px-12 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">
              Comprehensive Lawn Care Solutions
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              From basic lawn maintenance to specialized services, we&apos;ve got you covered.
            </p>
            <Link
              href="/services"
              className="inline-block bg-primary hover:bg-primary/90 text-white px-8 py-3 rounded-lg font-bold transition-all hover:shadow-lg"
            >
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Before Footer */}
      <section className="py-20 px-6 sm:px-12 lg:px-24 bg-gradient-to-br from-primary/10 to-accent/10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="text-4xl font-bold text-primary mb-2">Free</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Consultation</h3>
              <p className="text-muted-foreground">
                Get expert advice tailored to your specific lawn care needs.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="text-4xl font-bold text-primary mb-2">No</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Hidden Fees</h3>
              <p className="text-muted-foreground">
                Transparent pricing with no surprises or extra charges.
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all hover:-translate-y-1">
              <div className="text-4xl font-bold text-primary mb-2">24/7</div>
              <h3 className="text-xl font-bold text-foreground mb-2">Support</h3>
              <p className="text-muted-foreground">
                Our team is always here to answer your questions.
              </p>
            </div>
          </div>

          <div className="flex justify-center mt-16">
            <Link
              href="/contact"
              className="inline-block bg-primary hover:bg-primary/90 text-white px-10 py-4 rounded-lg font-bold text-lg transition-all hover:shadow-lg"
            >
              Get Your Free Quote Today
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
