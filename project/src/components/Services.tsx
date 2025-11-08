import { Droplet, Wind, Shield, Paintbrush, Sparkles, Wrench } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Droplet,
      title: 'Exterior Wash & Wax',
      description: 'Hand wash, clay bar treatment, and premium wax application for a mirror-like shine.',
    },
    {
      icon: Wind,
      title: 'Interior Deep Clean',
      description: 'Vacuum, steam clean, leather conditioning, and odor elimination for a fresh cabin.',
    },
    {
      icon: Shield,
      title: 'Paint Correction',
      description: 'Remove swirls, scratches, and oxidation to restore your paint to factory brilliance.',
    },
    {
      icon: Paintbrush,
      title: 'Ceramic Coating',
      description: 'Long-lasting protection with hydrophobic properties and UV resistance.',
    },
    {
      icon: Sparkles,
      title: 'Headlight Restoration',
      description: 'Crystal-clear headlights that improve visibility and appearance.',
    },
    {
      icon: Wrench,
      title: 'Engine Bay Detailing',
      description: 'Thorough cleaning and dressing of your engine compartment.',
    },
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            Our Services
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Comprehensive detailing solutions tailored to your vehicle's needs
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-card-bg rounded-xl p-8 border border-gray-100 hover:border-orange-300 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
            >
              <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon size={32} className="text-navy" />
              </div>
              <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
              <p className="text-muted leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
