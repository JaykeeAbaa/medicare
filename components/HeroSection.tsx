import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function HeroSection() {
  return (
    <section className="bg-gradient-to-b from-blue-50 to-white py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
              We help patients live a healthy, longer life.
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Healthcare for the way you live, love, and play. Use the link below to 
              learn more about our advanced technology and how it can benefit your health.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-blue-500 hover:bg-blue-600 px-8 py-3">
                Book Appointment
              </Button>
              <Button variant="outline" className="px-8 py-3">
                Watch Video
              </Button>
            </div>
          </div>
          
          <div className="relative">
            <div className="flex justify-center items-end space-x-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&h=300&fit=crop&crop=face"
                alt="Medical professional"
                className="w-32 h-48 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&h=350&fit=crop&crop=face"
                alt="Doctor with stethoscope"
                className="w-40 h-60 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1594824475280-dbc4b9a5d1c2?w=200&h=300&fit=crop&crop=face"
                alt="Medical professional"
                className="w-32 h-48 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}