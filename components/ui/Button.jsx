import { forwardRef } from 'react';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

const Button = forwardRef(({ className, variant = 'primary', size = 'default', isLoading, children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-xl text-sm font-semibold transition-[transform,opacity,background-color,border-color] duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-900 disabled:pointer-events-none disabled:opacity-40 hover:scale-[1.02] active:scale-[0.98] transform-gpu will-change-transform cursor-pointer";
  
  const variants = {
    primary: "bg-gemini-shimmer animate-gemini-shimmer text-white hover:shadow-lg hover:shadow-blue-500/20 shadow-md border border-white/10 dark:border-white/5",
    secondary: "bg-white/25 border border-white/40 text-slate-900 hover:bg-white/35 dark:bg-slate-900/40 dark:border-white/10 dark:text-slate-100 dark:hover:bg-slate-900/55 backdrop-blur-md shadow-sm",
    outline: "border border-slate-300/40 bg-transparent hover:bg-white/20 text-slate-900 dark:border-slate-700/40 dark:text-slate-100 dark:hover:bg-slate-900/30 backdrop-blur-sm",
    ghost: "bg-transparent hover:bg-slate-200/30 text-slate-900 dark:text-slate-100 dark:hover:bg-slate-800/40",
    danger: "bg-red-600/95 text-white hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/20",
  };

  const sizes = {
    default: "h-10 px-5 py-2",
    sm: "h-9 rounded-lg px-3",
    lg: "h-11 rounded-xl px-8",
    icon: "h-10 w-10 rounded-xl",
  };

  return (
    <button
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      ref={ref}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </button>
  );
});

Button.displayName = "Button";

export { Button };

