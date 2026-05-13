import { Menu, Search, User } from 'lucide-react';

interface NavbarProps {
  onMenuOpen: () => void;
}

export default function Navbar({ onMenuOpen }: NavbarProps) {
  return (
    <nav className="sticky top-0 z-30 grid h-20 w-full grid-cols-[auto_1fr] items-center border-b border-gray-100 bg-white px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-12">
      <div className="flex items-center justify-self-start">
        <button type="button" onClick={onMenuOpen} className="p-2 hover:bg-gray-100 rounded-lg lg:hidden">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      <div className="hidden items-center justify-center gap-8 xl:gap-12 lg:flex">
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">Home</a>
        <a href="#" className="text-sm font-bold text-black border-b-2 border-black pb-1 hover:text-black transition-colors">Categories</a>
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">About Us</a>
        <a href="#" className="text-sm font-medium text-gray-500 hover:text-black transition-colors">Contact</a>
      </div>

      <div className="flex items-center justify-end gap-4 justify-self-end lg:col-start-3">
        <button className="p-2 text-gray-500 hover:text-black transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="hidden sm:block px-6 py-2 border border-gray-200 rounded-full text-sm font-medium hover:bg-gray-50 transition-all active:scale-95">
          Get started
        </button>
        <div className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full bg-gray-100 border border-gray-200">
           <User className="w-5 h-5 text-gray-600" />
        </div>
      </div>
    </nav>
  );
}
