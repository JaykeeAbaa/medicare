import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";

export function PlansSection() {
  const plans = [
    {
      image: "https://images.unsplash.com/photo-1651008376811-b98baee60c1f?w=400&h=300&fit=crop",
      title: "Cardiology",
      description: "Comprehensive heart care with advanced diagnostic and treatment options."
    },
    {
      image: "https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=400&h=300&fit=crop",
      title: "Pediatrics",
      description: "Specialized care for children from infants to adolescents with experienced pediatricians."
    },
    {
      image: "https://images.unsplash.com/photo-1584362917165-526a968579e8?w=400&h=300&fit=crop",
      title: "Orthopedics",
      description: "Expert treatment for bone, joint, and muscle conditions using latest techniques."
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Custom Plans</h2>
          <p className="text-gray-600">Choose from our specialized healthcare plans designed for your needs</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <ImageWithFallback
                src={plan.image}
                alt={plan.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">{plan.title}</h3>
                <p className="text-gray-600 mb-4">{plan.description}</p>
                <Button variant="outline" className="w-full">
                  Learn More
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}