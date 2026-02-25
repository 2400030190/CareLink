import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiSearch, FiStar, FiMapPin, FiCalendar, FiAward } from 'react-icons/fi';
import { FaHospital, FaStethoscope } from 'react-icons/fa';
import { PREDEFINED_DOCTORS } from '../data/doctors';
import Button from '../components/ui/Button';

export default function Doctors() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDoctors = useMemo(() => {
    if (!searchQuery.trim()) return PREDEFINED_DOCTORS;

    const query = searchQuery.toLowerCase();
    return PREDEFINED_DOCTORS.filter(
      (doc) =>
        doc.name.toLowerCase().includes(query) ||
        doc.specialization.toLowerCase().includes(query) ||
        doc.hospital.toLowerCase().includes(query)
    );
  }, [searchQuery]);

  const specializations = useMemo(() => {
    return [...new Set(PREDEFINED_DOCTORS.map((d) => d.specialization))].sort();
  }, []);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push(<FiStar key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />);
    }
    if (hasHalfStar) {
      stars.push(<FiStar key="half" className="w-4 h-4 text-yellow-400 fill-yellow-400 opacity-50" />);
    }
    const emptyStars = 5 - Math.ceil(rating);
    for (let i = 0; i < emptyStars; i++) {
      stars.push(<FiStar key={`empty-${i}`} className="w-4 h-4 text-[#E2E8F0]" />);
    }

    return stars;
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] mb-4">
            <FaStethoscope className="w-8 h-8 text-[#16A34A]" />
          </div>
          <h1 className="text-4xl font-bold text-[#064E3B] mb-3">Our Expert Doctors</h1>
          <p className="text-lg text-[#64748B] max-w-2xl mx-auto">
            Browse through our team of experienced healthcare professionals. Book an appointment with the doctor of your choice.
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative max-w-2xl mx-auto">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748B]" />
            <input
              type="text"
              placeholder="Search by doctor name, specialization, or hospital..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 border-2 border-[#E2E8F0] rounded-xl focus:ring-2 focus:ring-[#16A34A] focus:border-[#16A34A] bg-white shadow-sm transition-all"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2">
            {specializations.map((spec) => (
              <button
                key={spec}
                type="button"
                onClick={() => setSearchQuery(spec)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-500 ${
                  searchQuery.toLowerCase() === spec.toLowerCase()
                    ? 'bg-[#16A34A] text-white shadow-md'
                    : 'bg-white text-[#64748B] border-2 border-[#E2E8F0] hover:bg-[#F0FDF4] hover:border-[#16A34A] hover:text-[#16A34A]'
                }`}
              >
                {spec}
              </button>
            ))}
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-1.5 rounded-full text-sm font-medium bg-gray-100 text-gray-700 hover:bg-gray-200"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {filteredDoctors.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No doctors found matching your search.</p>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredDoctors.map((doctor) => (
              <div
                key={doctor.id}
                className="bg-white rounded-xl border border-[#E2E8F0] shadow-sm hover:shadow-md transition-all duration-500 hover:border-[#14B8A6] overflow-hidden group transform hover:-translate-y-1"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-5">
                    <div className="w-20 h-20 rounded-full overflow-hidden bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] flex-shrink-0 border-3 border-[#16A34A]/20 shadow-sm group-hover:shadow-md transition-shadow">
                      <img
                        src={doctor.profileImage}
                        alt={doctor.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(doctor.name)}&background=2563eb&color=fff&size=128`;
                        }}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-[#064E3B] text-lg mb-2">{doctor.name}</h3>
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#F0FDF4] to-[#DCFCE7] text-[#16A34A] border border-[#BBF7D0]">
                        <FaStethoscope className="w-3 h-3" />
                        {doctor.specialization}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-5">
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <FaHospital className="w-4 h-4 text-[#16A34A]" />
                      <span className="truncate font-medium">{doctor.hospital}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#64748B]">
                      <FiAward className="w-4 h-4 text-[#16A34A]" />
                      <span className="font-medium">{doctor.experience} years experience</span>
                    </div>
                    <div className="flex items-center gap-2 pt-1">
                      <div className="flex items-center gap-0.5">{renderStars(doctor.rating)}</div>
                      <span className="text-sm font-bold text-[#064E3B]">{doctor.rating}</span>
                      <span className="text-xs text-[#64748B]">({Math.floor(Math.random() * 100 + 50)} reviews)</span>
                    </div>
                  </div>

                  <Link to="/login">
                    <Button className="w-full justify-center shadow-md hover:shadow-lg">
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
