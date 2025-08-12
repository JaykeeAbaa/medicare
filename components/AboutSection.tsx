import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AboutSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="grid grid-cols-2 gap-4">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=250&h=200&fit=crop"
              alt="Medical consultation"
              className="w-full h-48 object-cover rounded-lg"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=250&h=200&fit=crop"
              alt="Medical equipment"
              className="w-full h-48 object-cover rounded-lg"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=250&h=200&fit=crop"
              alt="Pharmacy"
              className="w-full h-48 object-cover rounded-lg"
            />
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=250&h=200&fit=crop"
              alt="Medical research"
              className="w-full h-48 object-cover rounded-lg"
            />
          </div>
          
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              We are committed to provide quality healthcare services.
            </h2>
            <p className="text-gray-600 mb-6">
              We are always committed to provide quality healthcare services for everyone, 
              everywhere to patients and their families during these uncertain times. 
              Our commitment to our patients remains the same, and patients can depend on.
            </p>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod 
              tempor incididunt ut labore et dolore magna aliqua.
            </p>
            <button className="text-blue-500 font-semibold hover:text-blue-600">
              Learn more →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}