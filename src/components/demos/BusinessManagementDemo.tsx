'use client';

import React, { useState } from 'react';
import { Bell, CheckCircle2, Layers, Shield } from 'lucide-react';
import { Locale } from '@/lib/i18n/types';

export const BusinessManagementDemo: React.FC<{ locale: Locale }> = ({ locale }) => {
  const isEs = locale === 'es';
  const [approvals, setApprovals] = useState([
    {
      id: 'REQ-401',
      department: isEs ? 'Logística Norte' : 'North Logistics',
      detail: isEs ? 'Orden de compra insumos #104' : 'Supply purchase order #104',
      amount: '$2,450',
      approved: false,
    },
    {
      id: 'REQ-402',
      department: isEs ? 'Operaciones Centro' : 'Central Operations',
      detail: isEs ? 'Renovación licencias cloud' : 'Cloud infrastructure renewal',
      amount: '$890',
      approved: true,
    },
    {
      id: 'REQ-403',
      department: isEs ? 'Comercial B2B' : 'B2B Sales',
      detail: isEs ? 'Descuento especial cliente mayorista' : 'Wholesale tier discount approval',
      amount: '$5,120',
      approved: false,
    },
  ]);

  const toggleApproval = (id: string) => {
    setApprovals((prev) =>
      prev.map((a) => (a.id === id ? { ...a, approved: !a.approved } : a))
    );
  };

  const pendingCount = approvals.filter((a) => !a.approved).length;

  return (
    <div className="rounded-2xl bg-white border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-[#101827] flex items-center gap-2.5">
            <Layers className="w-6 h-6 text-[#2563EB]" />
            <span>
              {isEs
                ? 'Sistema de Gestión Empresarial (ERP Demo)'
                : 'Business Management System (ERP Demo)'}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            {isEs
              ? 'Consola administrativa unificada para aprobaciones internas, departamentos y notificaciones.'
              : 'Unified operations console for department approvals, access controls, and workflow alerts.'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-xl bg-[#F8FAFC] border border-slate-200 flex items-center gap-2 text-xs font-semibold">
            <Bell className="w-4 h-4 text-[#2563EB]" />
            <span>
              {isEs ? 'Pendientes:' : 'Pending:'} {pendingCount}
            </span>
          </div>
          <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center gap-2 text-xs font-semibold text-emerald-700">
            <Shield className="w-4 h-4" />
            <span>RLS Active</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {approvals.map((item) => (
          <div
            key={item.id}
            className="rounded-xl bg-[#F8FAFC] border border-slate-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono font-bold text-[#2563EB]">{item.id}</span>
                <span className="text-slate-500">· {item.department}</span>
              </div>
              <p className="text-sm font-bold text-[#101827]">{item.detail}</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm font-extrabold text-[#101827]">{item.amount}</span>
              <button
                type="button"
                onClick={() => toggleApproval(item.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  item.approved
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-[#101827] hover:bg-[#2563EB] text-white'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>
                  {item.approved
                    ? isEs
                      ? 'Aprobado'
                      : 'Approved'
                    : isEs
                    ? 'Aprobar Solicitud'
                    : 'Approve Request'}
                </span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
