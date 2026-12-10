'use client';

import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, ShieldCheck, Stethoscope, UserCheck } from 'lucide-react';
import { Locale } from '@/lib/i18n/types';

export const DentalClinicDemo: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isEs = locale === 'es';
  const [selectedService, setSelectedService] = useState(
    isEs ? 'Ortodoncia Digital' : 'Digital Orthodontics'
  );
  const [selectedDoctor, setSelectedDoctor] = useState('Dr. Elena Morales');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [patientName, setPatientName] = useState('');
  const [booked, setBooked] = useState(false);

  const services = isEs
    ? [
        { name: 'Ortodoncia Digital', duration: '45 min', desc: 'Alineadores y diagnóstico 3D.' },
        { name: 'Implantes Dentales', duration: '60 min', desc: 'Planificación guiada de precisión.' },
        { name: 'Estética y Blanqueamiento', duration: '40 min', desc: 'Diseño de sonrisa personalizado.' },
        { name: 'Limpieza y Prevención', duration: '30 min', desc: 'Evaluación integral y profilaxis.' },
      ]
    : [
        { name: 'Digital Orthodontics', duration: '45 min', desc: 'Clear aligners & 3D scanning.' },
        { name: 'Dental Implants', duration: '60 min', desc: 'Precision guided placement.' },
        { name: 'Cosmetic Whitening', duration: '40 min', desc: 'Tailored smile aesthetics.' },
        { name: 'Preventive Care', duration: '30 min', desc: 'Full oral checkup & hygiene.' },
      ];

  const specialists = [
    { name: 'Dr. Elena Morales', role: isEs ? 'Ortodoncia' : 'Orthodontics' },
    { name: 'Dr. David Kim', role: isEs ? 'Implantología' : 'Implantology' },
    { name: 'Dra. Sofia Alvarez', role: isEs ? 'Odontología General' : 'General Dentistry' },
  ];

  const slots = ['09:00 AM', '10:30 AM', '02:00 PM', '04:15 PM'];

  return (
    <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm">
      {/* Demo Clinic Hero */}
      <div className="bg-[#101827] text-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-blue-300">
            <Stethoscope className="w-3.5 h-3.5" />
            <span>{isEs ? 'Clínica Dental Conceptual · Demo' : 'Concept Dental Clinic · Demo'}</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            {isEs
              ? 'Odontología Moderna con Reserva Online en Segundos'
              : 'Modern Dental Care with Instant Online Scheduling'}
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-xl">
            {isEs
              ? 'Demostración interactiva de sitio clínico: catálogo de especialidades, equipo médico y solicitud de cita.'
              : 'Interactive clinic website concept featuring treatment catalog, specialist directory, and booking flow.'}
          </p>
        </div>
        <div className="lg:col-span-5 grid grid-cols-2 gap-3">
          {services.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={() => {
                setSelectedService(s.name);
                setBooked(false);
              }}
              className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                selectedService === s.name
                  ? 'bg-[#2563EB] border-[#2563EB] text-white'
                  : 'bg-white/5 border-white/10 text-slate-200 hover:bg-white/10'
              }`}
            >
              <span className="text-xs font-bold block">{s.name}</span>
              <span className="text-[11px] opacity-80 block mt-1">{s.duration}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Booking Section */}
      <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-lg font-bold text-[#101827] mb-3 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-[#2563EB]" />
              <span>{isEs ? '1. Selecciona un Especialista' : '1. Choose a Specialist'}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {specialists.map((doc) => (
                <button
                  key={doc.name}
                  type="button"
                  onClick={() => {
                    setSelectedDoctor(doc.name);
                    setBooked(false);
                  }}
                  className={`p-4 rounded-xl border text-left transition-all cursor-pointer ${
                    selectedDoctor === doc.name
                      ? 'border-[#2563EB] bg-blue-50/70'
                      : 'border-slate-200 bg-[#F8FAFC] hover:border-slate-300'
                  }`}
                >
                  <span className="text-sm font-bold text-[#101827] block">{doc.name}</span>
                  <span className="text-xs text-slate-500 block mt-0.5">{doc.role}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold text-[#101827] mb-3 flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#2563EB]" />
              <span>{isEs ? '2. Selecciona un Horario' : '2. Pick an Available Time'}</span>
            </h2>
            <div className="flex flex-wrap gap-2.5">
              {slots.map((slot) => (
                <button
                  key={slot}
                  type="button"
                  onClick={() => {
                    setSelectedSlot(slot);
                    setBooked(false);
                  }}
                  className={`px-4 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                    selectedSlot === slot
                      ? 'bg-[#101827] text-white border-[#101827]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-[#2563EB]'
                  }`}
                >
                  {slot}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary & Confirm Form */}
        <div className="lg:col-span-5 rounded-2xl bg-[#F8FAFC] border border-slate-200 p-6 space-y-4">
          <h3 className="text-base font-bold text-[#101827] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#2563EB]" />
            <span>{isEs ? 'Resumen de Cita Demo' : 'Demo Appointment Summary'}</span>
          </h3>

          <div className="space-y-2 text-xs text-slate-600 bg-white p-4 rounded-xl border border-slate-200">
            <div className="flex justify-between">
              <span>{isEs ? 'Tratamiento:' : 'Treatment:'}</span>
              <span className="font-bold text-[#101827]">{selectedService}</span>
            </div>
            <div className="flex justify-between">
              <span>{isEs ? 'Especialista:' : 'Specialist:'}</span>
              <span className="font-bold text-[#101827]">{selectedDoctor}</span>
            </div>
            <div className="flex justify-between">
              <span>{isEs ? 'Horario:' : 'Time Slot:'}</span>
              <span className="font-bold text-[#2563EB]">{selectedSlot}</span>
            </div>
          </div>

          {booked ? (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs space-y-1">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isEs ? 'Solicitud simulada confirmada' : 'Simulated booking confirmed'}</span>
              </div>
              <p>
                {isEs
                  ? `Cita demo registrada para ${patientName || 'Paciente'} con ${selectedDoctor} (${selectedSlot}).`
                  : `Demo appointment scheduled for ${patientName || 'Patient'} with ${selectedDoctor} (${selectedSlot}).`}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setBooked(true);
              }}
              className="space-y-3"
            >
              <input
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder={isEs ? 'Nombre del paciente (Demo)' : 'Patient name (Demo)'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:border-[#2563EB]"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {isEs ? 'Confirmar Cita Demo' : 'Confirm Demo Appointment'}
              </button>
              <p className="text-[11px] text-slate-500 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>{isEs ? 'Entorno interactivo sin almacenamiento real.' : 'Interactive simulation only.'}</span>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
