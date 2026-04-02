import { Outlet } from 'react-router-dom';
import { Suspense } from 'react';
import Navbar from './Navbar';

export default function Layout() {
  return (
    <div className="flex flex-column h-screen w-full overflow-hidden">
      <Navbar />
      <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 w-full relative">
        <Suspense fallback={
          <div className="flex justify-content-center align-items-center h-full" style={{ minHeight: '50vh' }}>
            <i className="pi pi-spin pi-spinner text-4xl text-primary"></i>
          </div>
        }>
          <Outlet />
        </Suspense>
      </div>
    </div>
  );
}
