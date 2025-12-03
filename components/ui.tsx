import React from 'react';
import { Loader2, UploadCloud, Check, ChevronDown, CheckCircle2, Moon, Sun } from 'lucide-react';

// APPLE DESIGN SYSTEM COLORS
// Light: White (#FFFFFF), Light Gray (#F5F5F7), Text (#1D1D1F), Border (#D5D5D7)
// Dark:  Black (#000000), Dark Gray (#1C1C1E), Text (#F5F5F7), Border (#38383A)
// Blue:  #0071E3 (Light) / #0A84FF (Dark)

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  className = '', 
  variant = 'primary', 
  size = 'md',
  isLoading, 
  icon,
  ...props 
}) => {
  
  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98]";
  
  const variants = {
    primary: "bg-[#0071E3] dark:bg-[#0A84FF] text-white hover:bg-[#0077ED] dark:hover:bg-[#409CFF] shadow-sm",
    secondary: "bg-[#F5F5F7] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-[#E8E8ED] dark:hover:bg-[#2C2C2E]",
    outline: "bg-transparent text-[#1D1D1F] dark:text-[#F5F5F7] border border-[#D5D5D7] dark:border-[#38383A] hover:bg-[#F5F5F7] dark:hover:bg-[#1C1C1E] hover:border-[#A1A1A6]",
    ghost: "bg-transparent text-[#1D1D1F] dark:text-[#F5F5F7] hover:text-[#0071E3] dark:hover:text-[#0A84FF] hover:bg-[#F5F5F7] dark:hover:bg-[#1C1C1E]",
    danger: "bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 border border-red-200 dark:border-red-900/50",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-[15px]",
    lg: "px-8 py-4 text-[17px]",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
      {!isLoading && icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  subLabel?: string;
}

export const Input: React.FC<InputProps> = ({ label, subLabel, error, className = '', ...props }) => {
  return (
    <div className="w-full space-y-2">
      {label && (
        <label className="block text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
          {label}
        </label>
      )}
      <input
        className={`w-full px-4 py-3 bg-white dark:bg-[#1C1C1E] border border-[#D5D5D7] dark:border-[#38383A] rounded-lg text-[#1D1D1F] dark:text-[#F5F5F7] placeholder-[#A1A1A6] dark:placeholder-[#636366] focus:outline-none focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:ring-1 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] transition-all duration-200 ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''} ${className}`}
        {...props}
      />
      {subLabel && <p className="text-xs text-[#86868B] dark:text-[#98989D]">{subLabel}</p>}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  );
};

export const Select: React.FC<React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string }> = ({ label, className = '', children, ...props }) => {
  return (
    <div className="w-full space-y-2">
      {label && <label className="block text-[14px] font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">{label}</label>}
      <div className="relative">
        <select
          className={`w-full px-4 py-3 bg-white dark:bg-[#1C1C1E] border border-[#D5D5D7] dark:border-[#38383A] rounded-lg text-[#1D1D1F] dark:text-[#F5F5F7] appearance-none focus:outline-none focus:border-[#0071E3] dark:focus:border-[#0A84FF] focus:ring-1 focus:ring-[#0071E3] dark:focus:ring-[#0A84FF] transition-all duration-200 ${className}`}
          {...props}
        >
          {children}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-[#86868B]">
          <ChevronDown className="w-4 h-4" />
        </div>
      </div>
    </div>
  );
};

export const Checkbox: React.FC<{ 
  checked: boolean; 
  onChange: (checked: boolean) => void; 
  label?: React.ReactNode;
  className?: string;
}> = ({ checked, onChange, label, className = '' }) => {
  return (
    <label className={`flex items-center gap-3 cursor-pointer group ${className}`}>
      <div className={`relative flex items-center justify-center w-5 h-5 rounded border transition-colors duration-200 ${checked ? 'bg-[#0071E3] dark:bg-[#0A84FF] border-[#0071E3] dark:border-[#0A84FF]' : 'bg-white dark:bg-[#1C1C1E] border-[#D5D5D7] dark:border-[#38383A] group-hover:border-[#A1A1A6]'}`}>
        <input 
          type="checkbox" 
          className="absolute opacity-0 w-full h-full cursor-pointer"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
        />
        {checked && <Check className="w-3.5 h-3.5 text-white" />}
      </div>
      {label && <span className="text-[14px] text-[#1D1D1F] dark:text-[#F5F5F7] select-none">{label}</span>}
    </label>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string; noPadding?: boolean }> = ({ children, className = '', noPadding = false }) => {
  return (
    <div className={`bg-white dark:bg-[#1C1C1E] rounded-xl shadow-[0_2px_8px_rgba(0,0,0,0.04)] dark:shadow-none border border-[#F5F5F7] dark:border-[#2C2C2E] transition-all duration-300 ${noPadding ? '' : 'p-6 md:p-8'} ${className}`}>
      {children}
    </div>
  );
};

export const FileDropZone: React.FC<{ 
  onFileSelect: (file: File) => void; 
  accept: string; 
  label: string; 
  subLabel?: string;
  icon?: React.ElementType;
  file?: File | null;
  className?: string;
}> = ({ onFileSelect, accept, label, subLabel, icon: Icon = UploadCloud, file, className = '' }) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  return (
    <div 
      onClick={() => fileInputRef.current?.click()}
      className={`relative group cursor-pointer rounded-xl border-2 border-dashed border-[#D5D5D7] dark:border-[#38383A] hover:border-[#0071E3] dark:hover:border-[#0A84FF] bg-[#F5F5F7]/50 dark:bg-[#2C2C2E]/50 hover:bg-[#F5F5F7] dark:hover:bg-[#2C2C2E] transition-all duration-300 flex flex-col items-center justify-center text-center p-8 ${className}`}
    >
      <input 
        type="file" 
        ref={fileInputRef}
        accept={accept} 
        className="hidden" 
        onChange={(e) => {
          if (e.target.files?.[0]) {
            onFileSelect(e.target.files[0]);
          }
        }} 
      />
      
      {file ? (
        <div className="space-y-3 w-full flex flex-col items-center">
           <div className="w-12 h-12 rounded-full bg-[#0071E3]/10 dark:bg-[#0A84FF]/20 text-[#0071E3] dark:text-[#0A84FF] flex items-center justify-center">
             <CheckCircle2 className="w-6 h-6" />
           </div>
           <div>
            <p className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] break-all text-sm px-2">{file.name}</p>
            <p className="text-xs text-[#0071E3] dark:text-[#0A84FF] font-medium mt-1">Ready to upload</p>
           </div>
        </div>
      ) : (
        <div className="space-y-3 flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-white dark:bg-[#3A3A3C] flex items-center justify-center text-[#0071E3] dark:text-[#0A84FF] shadow-sm">
            {Icon && <Icon className="w-6 h-6" />}
          </div>
          <div>
            <p className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7] text-base">{label}</p>
            {subLabel && <p className="text-sm text-[#86868B] dark:text-[#98989D] mt-1">{subLabel}</p>}
          </div>
        </div>
      )}
    </div>
  );
};

export const Badge: React.FC<{ children: React.ReactNode; color?: 'green' | 'blue' | 'yellow' | 'gray' | 'purple' }> = ({ children, color = 'blue' }) => {
  const colors = {
    green: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400", 
    blue: "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    yellow: "bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400", 
    gray: "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400",
    purple: "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400", 
  };
  
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium tracking-wide ${colors[color]}`}>
      {children}
    </span>
  );
};

export const ThemeToggle: React.FC<{ isDark: boolean; toggle: () => void }> = ({ isDark, toggle }) => {
  return (
    <button 
      onClick={toggle}
      className="p-2 rounded-full bg-[#F5F5F7] dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-[#F5F5F7] hover:bg-[#E8E8ED] dark:hover:bg-[#2C2C2E] transition-colors"
      aria-label="Toggle Dark Mode"
    >
      {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
    </button>
  );
};