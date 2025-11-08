import { Calendar, MapPin, Sparkles } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: Calendar,
      title: 'Book Online',
      description: 'Choose your service and pick a time that works for you—24/7 booking available.',
    },
    {
      icon: MapPin,
      title: 'We Come to You',
      description: 'Our team arrives at your home, office, or any location in Seattle with all the equipment.',
    },
    {
      icon: Sparkles,
      title: 'Enjoy the Results',
      description: 'Relax while we transform your vehicle. You get a showroom-quality finish without leaving.',
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-navy mb-4">
            How It Works
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Professional detailing made simple and convenient
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex flex-col items-center text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-6 shadow-lg">
                  <step.icon size={36} className="text-navy" />
                </div>
                <div className="absolute top-10 -right-8 text-8xl font-bold text-gray-100 -z-10 hidden lg:block">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-navy mb-3">{step.title}</h3>
                <p className="text-muted text-lg leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-6 w-12 h-0.5 bg-gradient-to-r from-yellow-400 to-orange-500 lg:-right-10 lg:w-20"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
