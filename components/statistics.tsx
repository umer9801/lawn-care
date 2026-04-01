'use client';

interface StatisticProps {
  number: string;
  label: string;
  description?: string;
}

function StatisticItem({ number, label, description }: StatisticProps) {
  return (
    <div className="text-center">
      <div className="mb-2 text-5xl font-bold text-primary">{number}</div>
      <h4 className="mb-1 text-lg font-semibold text-foreground">{label}</h4>
      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </div>
  );
}

export default function Statistics() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatisticItem
            number="500+"
            label="Happy Clients"
            description="Satisfied customers"
          />
          <StatisticItem
            number="10+"
            label="Years"
            description="Industry experience"
          />
          <StatisticItem
            number="1000+"
            label="Projects"
            description="Completed successfully"
          />
          <StatisticItem
            number="24/7"
            label="Support"
            description="Always here for you"
          />
        </div>
      </div>
    </section>
  );
}
