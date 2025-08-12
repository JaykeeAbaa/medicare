import { Heart, Users, Shield, Clock, Stethoscope, Phone, Activity, UserCheck } from "lucide-react";

export function ServicesSection() {
  const services = [
    { icon: Heart, title: "Free Checkups", description: "Free checkups for all patients" },
    { icon: Users, title: "Expert Doctors", description: "Qualified and experienced doctors" },
    { icon: Shield, title: "Medical Research", description: "Advanced medical research" },
    { icon: Clock, title: "24/7 Service", description: "Round the clock medical service" },
    { icon: Stethoscope, title: "Health Care", description: "Complete healthcare solutions" },
    { icon: Phone, title: "Emergency Help", description: "24/7 emergency medical help" },
    { icon: Activity, title: "Medical Treatment", description: "Advanced medical treatments" },
    { icon: UserCheck, title: "Qualified Doctors", description: "Board certified physicians" }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            We Offer Different Services To Improve Your Health
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive healthcare services with modern facilities and 
            experienced medical professionals to ensure the best care for you and your family.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <service.icon className="w-6 h-6 text-blue-500" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">{service.title}</h3>
              <p className="text-gray-600 text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}