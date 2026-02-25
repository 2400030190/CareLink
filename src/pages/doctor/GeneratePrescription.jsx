import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../components/ui/Button';
import { FiPlus, FiTrash2 } from 'react-icons/fi';

export default function GeneratePrescription() {
  const navigate = useNavigate();
  const [items, setItems] = useState([{ name: '', dosage: '', qty: '' }]);
  const [submitted, setSubmitted] = useState(false);

  const addRow = () => setItems((prev) => [...prev, { name: '', dosage: '', qty: '' }]);
  const removeRow = (i) => setItems((prev) => prev.filter((_, idx) => idx !== i));
  const updateRow = (i, field, value) => setItems((prev) => prev.map((row, idx) => (idx === i ? { ...row, [field]: value } : row)));

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => navigate('/doctor'), 1500);
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto bg-green-50 border border-green-200 rounded-xl p-8 text-center">
        <p className="text-lg font-semibold text-green-800">Prescription generated successfully.</p>
        <p className="text-green-700 mt-1">Redirecting...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Generate Prescription</h1>
      <form onSubmit={handleSubmit} className="max-w-3xl space-y-4">
        <p className="text-sm text-gray-600">Patient: John Doe (mock)</p>
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <div className="px-4 py-3 bg-gray-50 border-b border-gray-200 flex justify-between items-center">
            <span className="font-medium text-gray-700">Medications</span>
            <button type="button" onClick={addRow} className="inline-flex items-center gap-1 text-primary-600 text-sm font-medium hover:underline">
              <FiPlus className="w-4 h-4" /> Add
            </button>
          </div>
          <div className="divide-y divide-gray-100">
            {items.map((row, i) => (
              <div key={i} className="p-4 grid grid-cols-12 gap-3 items-center">
                <input type="text" placeholder="Medicine name" value={row.name} onChange={(e) => updateRow(i, 'name', e.target.value)} className="col-span-5 px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                <input type="text" placeholder="Dosage" value={row.dosage} onChange={(e) => updateRow(i, 'dosage', e.target.value)} className="col-span-4 px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                <input type="text" placeholder="Qty" value={row.qty} onChange={(e) => updateRow(i, 'qty', e.target.value)} className="col-span-2 px-3 py-2 border border-gray-200 rounded-lg text-sm" />
                <button type="button" onClick={() => removeRow(i)} className="col-span-1 p-2 text-red-500 hover:bg-red-50 rounded-lg">
                  <FiTrash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className="flex gap-3">
          <Button type="submit">Generate Prescription</Button>
          <Button type="button" variant="ghost" onClick={() => navigate('/doctor')}>Cancel</Button>
        </div>
      </form>
    </div>
  );
}
