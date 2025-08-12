import { Button } from "./ui/button";

export function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mr-2">
              <span className="text-white font-bold">M</span>
            </div>
            <span className="text-xl font-semibold text-gray-900">Medi</span>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <a href="#" className="text-gray-900 hover:text-blue-600">Home</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">About Us</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Services</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Doctors</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">News</a>
            <a href="#" className="text-gray-600 hover:text-blue-600">Contact</a>
          </nav>
          
          <div className="flex items-center space-x-4">
            <Button variant="outline" className="hidden sm:inline-flex">
              Appointment
            </Button>
            <Button className="bg-blue-500 hover:bg-blue-600">
              Urgent care
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}