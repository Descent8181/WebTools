import { Link, useLocation } from "react-router-dom";

export default function Layout({ children }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <header className="bg-white/80 backdrop-blur-md shadow-sm py-5 sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-6">
          <Link 
            className="text-3xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200" 
            to="/"
          >
            WebTools
          </Link>

<nav className="flex gap-8 text-gray-700 font-medium">
  <Link 
    to="/" 
    className={`hover:text-indigo-600 transition-colors duration-200 ${
      isActive('/') ? 'text-indigo-600 font-semibold' : ''
    }`}
  >
    홈
  </Link>
  <Link 
    to="/base64" 
    className={`hover:text-indigo-600 transition-colors duration-200 ${
      isActive('/base64') ? 'text-indigo-600 font-semibold' : ''
    }`}
  >
    Base64
  </Link>
  <Link 
    to="/json" 
    className={`hover:text-indigo-600 transition-colors duration-200 ${
      isActive('/json') ? 'text-indigo-600 font-semibold' : ''
    }`}
  >
    JSON
  </Link>
</nav>
        </div>
      </header>

      <main>{children}</main>

      <footer className="bg-white border-t border-gray-100 py-8 mt-20">
        <div className="max-w-6xl mx-auto px-6 text-center text-gray-600">
          <p className="mb-2">© 2024 WebTools. All rights reserved.</p>
          <p className="text-sm text-gray-500">개발자를 위한 무료 웹 유틸리티</p>
        </div>
      </footer>
    </div>
  );
}