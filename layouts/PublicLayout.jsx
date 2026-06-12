import { Outlet, Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import ThemeToggler from '../components/ui/ThemeToggler';
import Logo from '../components/ui/Logo';

const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-transparent font-sans text-slate-900 dark:text-slate-100 transition-colors duration-700">
      <header className="sticky top-0 z-50 w-full border-b border-slate-200/20 bg-white/40 backdrop-blur-md dark:border-slate-800/30 dark:bg-slate-950/40">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Logo />
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">How it works</a>
            <a href="#testimonials" className="text-sm font-medium hover:text-blue-600 dark:hover:text-blue-400 transition-colors">Testimonials</a>
          </nav>
          <div className="flex items-center gap-4">
            <ThemeToggler />
            <Link to="/login">
              <Button variant="ghost" className="hidden sm:inline-flex">Sign in</Button>
            </Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        <Outlet />
      </main>
      
      <footer className="border-t border-slate-200/20 bg-white/30 py-12 dark:border-slate-800/30 dark:bg-slate-950/30 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-500 dark:text-slate-400">
          <p>© 2026 Automated Software Cost Estimation System. All rights reserved.</p>
          <p className="mt-2 text-sm">Final Year Project</p>
        </div>
      </footer>
    </div>
  );
};

export default PublicLayout;
