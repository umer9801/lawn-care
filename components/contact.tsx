import { MapPin, Phone, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 px-6 sm:px-12 lg:px-24 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-center">
          Contact Bryan Today to Get a Free Quote
        </h2>
        <p className="text-lg text-primary-foreground/90 text-center mb-16">
          Reach out for professional lawn care and maintenance services
        </p>

        <div className="grid md:grid-cols-2 gap-12 mb-12">
          {/* Contact Info */}
          <div className="flex flex-col gap-8">
            <div className="flex items-start gap-4">
              <MapPin className="w-8 h-8 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Service Area</h3>
                <p className="text-primary-foreground/90">
                  Barrie and Surrounding Areas
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="w-8 h-8 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Phone</h3>
                <a
                  href="tel:416-627-7569"
                  className="text-primary-foreground/90 hover:text-white transition-colors duration-300 text-lg"
                >
                  416-627-7569
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="w-8 h-8 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-xl font-bold mb-2">Email</h3>
                <a
                  href="mailto:info@bryanslawncare.com"
                  className="text-primary-foreground/90 hover:text-white transition-colors duration-300"
                >
                  info@bryanslawncare.com
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Your Name"
              className="bg-primary-foreground/20 border border-primary-foreground/30 rounded-lg px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50 transition-all duration-300"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="bg-primary-foreground/20 border border-primary-foreground/30 rounded-lg px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50 transition-all duration-300"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="bg-primary-foreground/20 border border-primary-foreground/30 rounded-lg px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50 transition-all duration-300"
            />
            <textarea
              placeholder="Tell us about your project"
              rows={4}
              className="bg-primary-foreground/20 border border-primary-foreground/30 rounded-lg px-4 py-3 text-primary-foreground placeholder:text-primary-foreground/60 focus:outline-none focus:ring-2 focus:ring-primary-foreground/50 transition-all duration-300 resize-none"
            />
            <button
              type="submit"
              className="bg-primary-foreground text-primary font-bold py-3 rounded-lg hover:bg-primary-foreground/90 transition-all duration-300 hover:shadow-lg"
            >
              Get Your Free Quote
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
