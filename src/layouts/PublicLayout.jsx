import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { FiMenu, FiX } from 'react-icons/fi';

export default function PublicLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 bg-white backdrop-blur-sm border-b border-[#E2E8F0] shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="font-bold text-xl text-[#16A34A] hover:text-[#15803d] transition-colors">CareLink</Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link to="/" className="text-[#64748B] hover:text-[#16A34A] font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#16A34A] after:transition-all hover:after:w-full">Home</Link>
              <Link to="/about" className="text-[#64748B] hover:text-[#16A34A] font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#16A34A] after:transition-all hover:after:w-full">About</Link>
              <Link to="/doctors" className="text-[#64748B] hover:text-[#16A34A] font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#16A34A] after:transition-all hover:after:w-full">Doctors</Link>

              <Link to="/login" className="text-[#64748B] hover:text-[#16A34A] font-medium transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-[#16A34A] after:transition-all hover:after:w-full">Login</Link>
              <Link to="/register" className="bg-[#16A34A] text-white px-5 py-2 rounded-full font-medium hover:bg-gradient-to-r hover:from-[#16A34A] hover:to-[#14B8A6] transition-all duration-500 shadow-sm hover:shadow-md">Get Started</Link>
            </nav>
            <button type="button" onClick={() => setMobileOpen((o) => !o)} className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100" aria-label="Menu">
              {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
            </button>
          </div>
          {mobileOpen && (
            <div className="md:hidden py-4 border-t border-[#E2E8F0] flex flex-col gap-2">
              <Link to="/" className="py-2 text-[#64748B] hover:text-[#16A34A] font-medium transition-colors" onClick={() => setMobileOpen(false)}>Home</Link>
              <Link to="/about" className="py-2 text-[#64748B] hover:text-[#16A34A] font-medium transition-colors" onClick={() => setMobileOpen(false)}>About</Link>
              <Link to="/doctors" className="py-2 text-[#64748B] hover:text-[#16A34A] font-medium transition-colors" onClick={() => setMobileOpen(false)}>Doctors</Link>

              <Link to="/login" className="py-2 text-[#64748B] hover:text-[#16A34A] font-medium transition-colors" onClick={() => setMobileOpen(false)}>Login</Link>
              <Link to="/register" className="py-2 text-[#16A34A] font-semibold" onClick={() => setMobileOpen(false)}>Get Started</Link>
            </div>
          )}
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm">
          <p>© {new Date().getFullYear()} CareLink. Virtual Healthcare System – Academic Project.</p>
        </div>
      </footer>
    </div>
  );
}
