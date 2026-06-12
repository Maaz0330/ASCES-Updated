import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

const NotFound = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-slate-50 text-center dark:bg-slate-950 px-4">
      <h1 className="text-9xl font-extrabold tracking-tight text-slate-200 dark:text-slate-800">404</h1>
      <p className="mt-4 text-2xl font-bold text-slate-900 dark:text-slate-100">Page not found</p>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Sorry, we couldn't find the page you're looking for.</p>
      <div className="mt-8">
        <Link to="/">
          <Button size="lg">Go back home</Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
