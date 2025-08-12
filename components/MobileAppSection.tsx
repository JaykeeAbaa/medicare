import { ImageWithFallback } from "./figma/ImageWithFallback";

export function MobileAppSection() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">
              Our user friendly app can help you find the right doctor.
            </h2>
            <p className="text-gray-600 mb-8">
              Download our mobile app to easily book appointments, access your medical records, 
              get consultation reminders, and connect with healthcare professionals anytime, anywhere.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-gray-800">
                <div className="text-sm">
                  <div>Download on the</div>
                  <div className="font-semibold">App Store</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-black text-white px-6 py-3 rounded-lg cursor-pointer hover:bg-gray-800">
                <div className="text-sm">
                  <div>Get it on</div>
                  <div className="font-semibold">Google Play</div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-blue-100 rounded-full w-80 h-80 mx-auto flex items-center justify-center">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=200&h=400&fit=crop"
                alt="Mobile app mockup"
                className="w-48 h-80 object-cover rounded-3xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}