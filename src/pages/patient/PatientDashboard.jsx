import { Link } from 'react-router-dom';
import { FiCalendar, FiFileText, FiVideo, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/cards/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import { MOCK_APPOINTMENTS } from '../../data';

export default function PatientDashboard() {
  const { user } = useAuth();
  const myAppointments = MOCK_APPOINTMENTS.filter((a) => a.patientName === user?.name).slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-[#F0FDF4] to-[#DCFCE7] rounded-xl p-6 border border-[#BBF7D0]">
        <h1 className="text-3xl font-bold text-[#064E3B]">Welcome back, {user?.name?.split(' ')[0]}</h1>
        <p className="text-[#64748B] mt-2 text-lg">Here's your health overview.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="Upcoming Appointments" value={myAppointments.filter((a) => a.status === 'scheduled').length} icon={FiCalendar} />
        <StatCard title="Medical Records" value="12" icon={FiFileText} subtitle="Documents" />
        <StatCard title="Video Consultations" value="3" icon={FiVideo} subtitle="This month" />
        <StatCard title="Prescriptions" value="2" icon={FiFileText} subtitle="Active" />
      </div>
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-md overflow-hidden">
        <div className="px-6 py-5 border-b border-[#E2E8F0] bg-gradient-to-r from-white to-[#F8FAFC] flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#064E3B]">Recent Appointments</h2>
          <Link to="/patient/book" className="inline-flex items-center gap-2 text-[#16A34A] font-semibold hover:text-[#15803d] transition-colors">
            Book new <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="p-6">
          {myAppointments.length === 0 ? (
            <div className="text-center py-16">
              <FiCalendar className="w-16 h-16 mx-auto text-[#E2E8F0] mb-4" />
              <p className="text-[#64748B]">No appointments yet. <Link to="/patient/book" className="text-[#16A34A] hover:underline font-semibold">Book one now</Link>.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {myAppointments.map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
