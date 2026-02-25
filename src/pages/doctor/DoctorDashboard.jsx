import { Link } from 'react-router-dom';
import { FiCalendar, FiUsers, FiVideo, FiClipboard } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/cards/StatCard';
import AppointmentCard from '../../components/cards/AppointmentCard';
import { MOCK_APPOINTMENTS } from '../../data';

export default function DoctorDashboard() {
  const { user } = useAuth();
  const todayAppointments = MOCK_APPOINTMENTS.filter((a) => a.doctorName === user?.name).slice(0, 4);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-600 mt-1">Here's your schedule and overview.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today's Appointments" value={todayAppointments.filter((a) => a.status === 'scheduled').length} icon={FiCalendar} />
        <StatCard title="Total Patients" value="24" icon={FiUsers} />
        <StatCard title="Video Consultations" value="8" icon={FiVideo} subtitle="This week" />
        <StatCard title="Prescriptions" value="12" icon={FiClipboard} subtitle="This month" />
      </div>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
          <Link to="/doctor/appointments" className="text-primary-600 font-medium hover:underline">View all</Link>
        </div>
        <div className="p-6">
          {todayAppointments.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FiCalendar className="w-12 h-12 mx-auto text-gray-300 mb-3" />
              <p>No upcoming appointments.</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {todayAppointments.map((apt) => (
                <AppointmentCard key={apt.id} appointment={apt} onAction={() => {}} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
