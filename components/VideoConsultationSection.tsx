import { ImageWithFallback } from "./figma/ImageWithFallback";

export function VideoConsultationSection() {
  return (
    <section className="py-16 bg-blue-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">
              Easy video calling consultation.
            </h2>
            <p className="text-blue-100 mb-8">
              Get expert medical advice from the comfort of your home with our secure 
              video consultation platform. Connect with qualified doctors instantly.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">10</div>
                <div className="text-blue-100">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">150+</div>
                <div className="text-blue-100">Qualified Doctors</div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=500&h=400&fit=crop"
              alt="Video consultation"
              className="w-full max-w-md mx-auto rounded-lg shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}