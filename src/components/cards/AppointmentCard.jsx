import StatusBadge from '../ui/StatusBadge';
import { FiCalendar, FiUser, FiVideo } from 'react-icons/fi';

export default function AppointmentCard({ appointment, onAction }) {
  const { patientName, doctorName, date, time, status, type } = appointment;
  return (
    <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-500 hover:-translate-y-1 hover:border-[#14B8A6] p-5 ">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2 flex-1">
          <p className="font-semibold text-[#064E3B] text-lg">{doctorName || patientName}</p>
          <p className="text-sm text-[#64748B] flex items-center gap-2">
            <FiUser className="w-4 h-4 text-[#16A34A]" /> {patientName || doctorName}
          </p>
          <p className="text-sm text-[#64748B] flex items-center gap-2">
            <FiCalendar className="w-4 h-4 text-[#16A34A]" /> {date} · {time}
          </p>
          {type && (
            <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] bg-[#F8FAFC] px-2 py-1 rounded-md">
              <FiVideo className="w-3.5 h-3.5 text-[#16A34A]" /> {type === 'video' ? 'Video Consultation' : 'In-person'}
            </span>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          <StatusBadge status={status} />
          {onAction && (
            <button type="button" onClick={() => onAction(appointment)} className="text-sm font-semibold text-[#16A34A] hover:text-[#15803d] transition-colors">
              View Details
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
