export default function StatCard({ title, value, icon: Icon, trend, subtitle, className = '' }) {
  return (
    <div className={`bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 hover:border-[#14B8A6] p-6 ${className}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-[#64748B] uppercase tracking-wide">{title}</p>
          <p className="mt-2 text-3xl font-bold text-[#064E3B]">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-[#64748B]">{subtitle}</p>}
          {trend && <p className="mt-2 text-xs text-[#10B981] font-semibold flex items-center gap-1">
            <span>↑</span> {trend}
          </p>}
        </div>
        {Icon && (
          <div className="p-3 rounded-xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] text-[#16A34A] shadow-sm">
            <Icon className="w-6 h-6" />
          </div>
        )}
      </div>
    </div>
  );
}
