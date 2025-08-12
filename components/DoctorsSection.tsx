import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Button } from "./ui/button";
import { Star } from "lucide-react";

export function DoctorsSection() {
  const doctors = [
    {
      name: "Dr. John Smith",
      specialty: "Cardiologist",
      experience: "10+ years",
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=200&fit=crop&crop=face"
    },
    {
      name: "Dr. Sarah Johnson",
      specialty: "Pediatrician", 
      experience: "8+ years",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1594824475280-dbc4b9a5d1c2?w=200&h=200&fit=crop&crop=face"
    },
    {
      name: "Dr. Michael Brown",
      specialty: "Orthopedic",
      experience: "12+ years", 
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=200&fit=crop&crop=face"
    },
    {
      name: "Dr. Emily Davis",
      specialty: "Dermatologist",
      experience: "7+ years",
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=200&h=200&fit=crop&crop=face"
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Meet our expert doctors
          </h2>
          <p className="text-gray-600">
            Our team of qualified and experienced doctors are here to provide you with the best care
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doctor, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm p-6 text-center hover:shadow-md transition-shadow">
              <ImageWithFallback
                src={doctor.image}
                alt={doctor.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-gray-900 mb-1">{doctor.name}</h3>
              <p className="text-blue-500 mb-2">{doctor.specialty}</p>
              <p className="text-gray-600 text-sm mb-3">{doctor.experience}</p>
              <div className="flex items-center justify-center mb-4">
                <Star className="w-4 h-4 text-yellow-400 fill-current" />
                <span className="ml-1 text-sm text-gray-600">{doctor.rating}</span>
              </div>
              <Button variant="outline" size="sm" className="w-full">
                Book Appointment
              </Button>
            </div>
          ))}
        </div>
        
        <div className="text-center mt-8">
          <Button className="bg-blue-500 hover:bg-blue-600">
            View All Doctors
          </Button>
        </div>
      </div>
    </section>
  );
}