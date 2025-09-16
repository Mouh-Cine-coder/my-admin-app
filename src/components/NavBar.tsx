import Logo from "../assets/tython.jpeg";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-screen-xl  flex items-center justify-between px-6 py-3">
        
        
        <a href="#" className="flex items-center space-x-2">
          <img
             src={Logo} 
            className="h-8 w-auto"
            alt="Logo"
          />
          <span className="text-xl font-bold text-gray-800">My Dashboard</span>
        </a>

        
        <ul className="hidden md:flex space-x-8 font-medium text-gray-600">
          <li>
            <a
              href="#"
              className="hover:text-blue-600 transition-colors"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className="hover:text-blue-600 transition-colors"
            >
              Profile
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
