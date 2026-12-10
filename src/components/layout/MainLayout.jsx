import { Outlet } from 'react-router-dom';
import ToastContainer from '../ui/ToastContainer';
import Footer from './Footer';
import Navbar from './Navbar';

export default function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-ink">
      <Navbar />
      <main className="animate-fade-in flex-1">
        <Outlet />
      </main>
      <Footer />
      <ToastContainer />
    </div>
  );
}
