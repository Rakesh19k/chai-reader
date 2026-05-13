/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import BookDetail from './components/BookDetail';
import { MOCK_BOOK, SIMILAR_BOOKS } from './mockData';

export default function App() {
  const [isSidebarOpen, setSidebarOpen] = useState(false);
  const [activeSidebarId, setActiveSidebarId] = useState('browse');

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans">
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setSidebarOpen(false)} 
        activeId={activeSidebarId}
        setActiveId={setActiveSidebarId}
      />

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar onMenuOpen={() => setSidebarOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <BookDetail book={MOCK_BOOK} similarBooks={SIMILAR_BOOKS} />
        </main>
      </div>
    </div>
  );
}


