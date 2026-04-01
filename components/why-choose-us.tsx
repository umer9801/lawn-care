import { CheckCircle2 } from 'lucide-react';

const reasons = [
  {
    title: 'Affordable',
    description:
      'Having a nice property shouldn&apos;t break the bank. Which is why our services are fair and affordable.',
  },
  {
    title: 'Personalized Treatment Plans',
    description:
      'Tailored services and quotes designed to meet your unique needs.',
  },
  {
    title: 'Compassionate Care',
    description:
      'We focus on your satisfaction and are dedicated to providing above and beyond results.',
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-6 sm:px-12 lg:px-24 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-12">
          {reasons.map((reason, index) => (
            <div key={index} className="flex flex-col items-start group">
              <div className="mb-4 p-3 bg-primary/10 rounded-full group-hover:bg-primary/20 transition-colors duration-300">
                <CheckCircle2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {reason.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
