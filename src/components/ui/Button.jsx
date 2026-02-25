export default function Button({ children, variant = 'primary', className = '', disabled, ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full font-medium transition-all duration-500 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed';
  const variants = {
    primary: 'bg-[#16A34A] text-white hover:bg-gradient-to-r hover:from-[#16A34A] hover:to-[#14B8A6] focus:ring-[#16A34A] shadow-md hover:shadow-lg transform hover:-translate-y-0.5',
    secondary: 'bg-white text-[#16A34A] border-2 border-[#E2E8F0] hover:bg-[#F0FDF4] hover:border-[#16A34A] focus:ring-[#16A34A] shadow-sm',
    ghost: 'bg-transparent text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#064E3B] focus:ring-gray-300',
    danger: 'bg-[#EF4444] text-white hover:bg-[#DC2626] focus:ring-red-500 shadow-md hover:shadow-lg',
  };
  return (
    <button className={`${base} ${variants[variant] || variants.primary} ${className}`} disabled={disabled} {...props}>
      {children}
    </button>
  );
}
