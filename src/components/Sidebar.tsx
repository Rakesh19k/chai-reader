

import React from 'react';
import { 
  Compass, 
  Heart, 
  Star, 
  History, 
  FlaskConical, 
  Baby,
  Library,
  Menu,
  X
} from 'lucide-react';
import appLogo from '../assets/logo.png';
import homeIcon from '../assets/home-icon.png';
import fav from "../assets/favorite.png"
import star from '../assets/star-icon.png'
import history from '../assets/hourglass-icn.png'
import sciFi from '../assets/science-icn.png'
import kids from '../assets/child_care-icn.png'

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  activeId: string;
  setActiveId: (id: string) => void;
}

const NAV_ITEMS = [
  { id: 'browse', label: 'Browse', icon: homeIcon },
  { id: 'saved', label: 'Saved', icon: fav },
  { id: 'popular', label: 'Popular', icon: star },
  { id: 'history', label: 'History', icon: history },
  { id: 'scifi', label: 'Science Fiction', icon: sciFi },
  { id: 'kids', label: 'Kids', icon: kids },
];

export default function Sidebar({ isOpen, onClose, activeId, setActiveId }: SidebarProps) {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-[#FFF9EB] border-r border-gray-100
        transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full py-8 px-6">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-12">
            <div className="flex items-center justify-center">
              <img src={appLogo} alt="Chai-Reader" className="w-8 h-8 text-[#000000]" />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-tight text-[#0D5FD6] flex items-center gap-1">
                Chai<span className="text-[#0D5FD6]  font-medium">Reader</span>
              </span>
            </div>
          </div>

          {/* Nav Items */}
          <nav className="flex-1 space-y-2">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeId === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveId(item.id);
                    if (window.innerWidth < 1024) onClose();
                  }}
                  className={`
                    w-full flex items-center gap-4 px-4 py-3 rounded-2xl text-sm font-medium transition-all duration-200
                    ${isActive 
                      ? 'bg-white text-black shadow-sm' 
                      : 'text-gray-500 hover:text-black hover:bg-white/50'}
                  `}
                >
                 <img src={item.icon} alt={item.label} className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}
