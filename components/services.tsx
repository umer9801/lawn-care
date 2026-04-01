import { Leaf, Trash2, Sprout, Snowflake } from 'lucide-react';

const services = [
  {
    title: 'Lawn Care',
    description: 'Cut and Trim',
    icon: Leaf,
    bgColor: 'bg-secondary/20',
  },
  {
    title: 'Garbage Disposal',
    description: 'Pickup and Removal',
    icon: Trash2,
    bgColor: 'bg-secondary/20',
  },
  {
    title: 'Deweeding',
    description: 'Residential',
    icon: Sprout,
    bgColor: 'bg-secondary/20',
  },
  {
    title: 'Snow Removal',
    description: 'Residential',
    icon: Snowflake,
    bgColor: 'bg-secondary/20',
  },
];

export default function Services() {
  return (
    <section className="py-20 px-6 sm:px-12 lg:px-24 bg-background">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl sm:text-5xl font-bold text-foreground mb-16 text-center">
          Services We Offer
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group hover:shadow-lg transition-all duration-300"
              >
                <div className={`${service.bgColor} rounded-2xl p-8 text-center h-full flex flex-col items-center justify-center`}>
                  <Icon className="w-16 h-16 text-primary mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {service.title}
                  </h3>
                  <p className="text-foreground/70 text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
