'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  FileText,
  FolderKanban,
  Inbox,
  LogOut,
  Plus,
  Search,
  Settings,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  ExternalLink,
  LayoutGrid,
  Briefcase,
  FileSpreadsheet,
  BarChart3
} from 'lucide-react';
import { MubyLogo } from '@/components/brand/MubyLogo';
import { CrmComercialModule } from '@/components/admin/CrmComercialModule';
import { QuotesAndSalesModule } from '@/components/admin/QuotesAndSalesModule';
import { DashboardReportsModule } from '@/components/admin/DashboardReportsModule';
import { CrmActivityRow, CrmClientRow, CrmOpportunityRow } from '@/lib/crm';
import { CrmQuoteRow, CrmSaleRow } from '@/lib/quotesSales';
import {
  DESIGN_REFERENCE_CATEGORIES,
  DesignReference,
  DesignReferenceCategory,
} from '@/lib/designReferences';

type LeadStatus = 'New' | 'Contacted' | 'In Progress' | 'Won' | 'Lost';

interface LeadNoteRow {
  id: string;
  lead_id: string;
  author: string;
  note: string;
  created_at: string;
}

interface LeadRow {
  id: string;
  full_name: string;
  business_name: string;
  email: string;
  country: string;
  phone: string;
  service: string;
  project_description: string;
  estimated_budget: string;
  contact_method: string;
  language: 'en' | 'es';
  status: LeadStatus;
  created_at: string;
  client_id?: string | null;
  reference_slug?: string | null;
  reference_name?: string | null;
  request_source?: string | null;
  configurator_data?: {
    industry?: string;
    companyStage?: string;
    visualStyle?: string;
    selectedFeatures?: string[];
    paletteName?: string;
    customPrimaryColor?: string;
    targetLanguages?: string;
    modifications?: string;
  } | null;
}

interface BlogRow {
  id: string;
  slug: string;
  language: 'en' | 'es';
  title: string;
  category: string;
  published_at: string;
}

interface PortfolioRow {
  id: string;
  slug: string;
  title_en: string;
  title_es: string;
  badge_type: string;
}

interface SettingRow {
  key: string;
  value_en: string | null;
  value_es: string | null;
}

const LEAD_STATUSES: LeadStatus[] = ['New', 'Contacted', 'In Progress', 'Won', 'Lost'];

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    'leads' | 'crm' | 'quotes_sales' | 'reports' | 'portfolio' | 'references' | 'blog' | 'settings'
  >('leads');
  const [loading, setLoading] = useState(true);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);
  const [integrationStatus, setIntegrationStatus] = useState({
    hasSupabase: false,
    hasResend: false,
    hasWhatsApp: false,
    hasAdminAuth: false,
  });

  // Leads & CRM state
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [leadNotes, setLeadNotes] = useState<LeadNoteRow[]>([]);
  const [crmReady, setCrmReady] = useState(false);
  const [crmClients, setCrmClients] = useState<CrmClientRow[]>([]);
  const [crmOpportunities, setCrmOpportunities] = useState<CrmOpportunityRow[]>([]);
  const [crmActivities, setCrmActivities] = useState<CrmActivityRow[]>([]);
  const [quotesSalesReady, setQuotesSalesReady] = useState(false);
  const [crmQuotes, setCrmQuotes] = useState<CrmQuoteRow[]>([]);
  const [crmSales, setCrmSales] = useState<CrmSaleRow[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('ALL');
  const [sourceFilter, setSourceFilter] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLead, setSelectedLead] = useState<LeadRow | null>(null);
  const [newNoteText, setNewNoteText] = useState('');

  // CMS state
  const [blogPosts, setBlogPosts] = useState<BlogRow[]>([]);
  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioRow[]>([]);
  const [designReferences, setDesignReferences] = useState<DesignReference[]>([]);
  const [siteSettings, setSiteSettings] = useState<SettingRow[]>([]);

  // New Design Reference Form
  const [refSlug, setRefSlug] = useState('');
  const [refName, setRefName] = useState('');
  const [refCategory, setRefCategory] = useState<DesignReferenceCategory>('Restaurantes');
  const [refCountryEn, setRefCountryEn] = useState('');
  const [refCountryEs, setRefCountryEs] = useState('');
  const [refUrl, setRefUrl] = useState('');
  const [refImage, setRefImage] = useState('');
  const [refDescEn, setRefDescEn] = useState('');
  const [refDescEs, setRefDescEs] = useState('');
  const [refFeaturesEn, setRefFeaturesEn] = useState('');
  const [refFeaturesEs, setRefFeaturesEs] = useState('');

  // New Blog Form
  const [blogTitle, setBlogTitle] = useState('');
  const [blogSlug, setBlogSlug] = useState('');
  const [blogLang, setBlogLang] = useState<'en' | 'es'>('en');
  const [blogCategory, setBlogCategory] = useState('Web Development');
  const [blogDesc, setBlogDesc] = useState('');
  const [blogContent, setBlogContent] = useState('');

  // New Portfolio Form
  const [projSlug, setProjSlug] = useState('');
  const [projTitleEn, setProjTitleEn] = useState('');
  const [projTitleEs, setProjTitleEs] = useState('');
  const [projSummaryEn, setProjSummaryEn] = useState('');
  const [projSummaryEs, setProjSummaryEs] = useState('');

  // Bilingual Setting Form
  const [settingKey, setSettingKey] = useState('whatsapp_number');
  const [settingEn, setSettingEn] = useState('');
  const [settingEs, setSettingEs] = useState('');
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  const fetchAllAdminData = useCallback(async () => {
    try {
      const [leadsRes, contentRes, crmRes, qsRes] = await Promise.all([
        fetch('/api/admin/leads', { cache: 'no-store' }),
        fetch('/api/admin/content', { cache: 'no-store' }),
        fetch('/api/admin/crm', { cache: 'no-store' }),
        fetch('/api/admin/quotes-sales', { cache: 'no-store' }),
      ]);

      if (
        leadsRes.status === 401 ||
        contentRes.status === 401 ||
        crmRes.status === 401 ||
        qsRes.status === 401
      ) {
        router.push('/admin/login');
        return;
      }

      const leadsData = await leadsRes.json();
      const contentData = await contentRes.json();
      const crmData = await crmRes.json();
      const qsData = await qsRes.json();

      setSupabaseConfigured(Boolean(leadsData.supabaseConfigured));
      if (leadsData.integrationStatus) {
        setIntegrationStatus(leadsData.integrationStatus);
      }
      setLeads(Array.isArray(leadsData.leads) ? leadsData.leads : []);
      setLeadNotes(Array.isArray(leadsData.notes) ? leadsData.notes : []);
      setCrmReady(Boolean(crmData.crmReady));
      setCrmClients(Array.isArray(crmData.clients) ? crmData.clients : []);
      setCrmOpportunities(Array.isArray(crmData.opportunities) ? crmData.opportunities : []);
      setCrmActivities(Array.isArray(crmData.activities) ? crmData.activities : []);
      setQuotesSalesReady(Boolean(qsData.quotesSalesReady));
      setCrmQuotes(Array.isArray(qsData.quotes) ? qsData.quotes : []);
      setCrmSales(Array.isArray(qsData.sales) ? qsData.sales : []);
      setBlogPosts(Array.isArray(contentData.blogPosts) ? contentData.blogPosts : []);
      setPortfolioProjects(
        Array.isArray(contentData.portfolioProjects) ? contentData.portfolioProjects : []
      );
      setDesignReferences(
        Array.isArray(contentData.designReferences) ? contentData.designReferences : []
      );
      setSiteSettings(Array.isArray(contentData.siteSettings) ? contentData.siteSettings : []);
    } finally {
      setLoading(false);
    }
  }, [router]);

  const loadData = useCallback(async () => {
    setLoading(true);
    await fetchAllAdminData();
  }, [fetchAllAdminData]);

  useEffect(() => {
    void fetchAllAdminData();
  }, [fetchAllAdminData]);

  const handleLogout = async () => {
    await fetch('/api/admin/logout', { method: 'POST' });
    router.push('/admin/login');
  };

  const updateLeadStatus = async (id: string, status: LeadStatus) => {
    const res = await fetch('/api/admin/leads', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) {
      setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
      if (selectedLead?.id === id) {
        setSelectedLead({ ...selectedLead, status });
      }
    }
  };

  const handleAddLeadNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteText.trim()) return;
    setFeedbackMsg(null);

    const res = await fetch('/api/admin/leads', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ leadId: selectedLead.id, note: newNoteText.trim() }),
    });

    if (res.ok) {
      const data = await res.json();
      if (data.note) {
        setLeadNotes((prev) => [data.note as LeadNoteRow, ...prev]);
      }
      setNewNoteText('');
      setFeedbackMsg('Internal note saved.');
    } else {
      const err = await res.json();
      setFeedbackMsg(err.error || 'Could not save internal note.');
    }
  };

  const handleCreateBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    const res = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resource: 'blog',
        payload: {
          slug: blogSlug,
          language: blogLang,
          title: blogTitle,
          description: blogDesc,
          content: blogContent,
          category: blogCategory,
          seo_title: `${blogTitle} | MUBY LABS`,
          meta_description: blogDesc,
          is_example: false,
          published: true,
        },
      }),
    });
    if (res.ok) {
      setBlogTitle('');
      setBlogSlug('');
      setBlogDesc('');
      setBlogContent('');
      setFeedbackMsg('Article saved.');
      loadData();
    } else {
      const err = await res.json();
      setFeedbackMsg(err.error || 'Could not save article.');
    }
  };

  const handleCreatePortfolio = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    const res = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resource: 'portfolio',
        payload: {
          slug: projSlug,
          title_en: projTitleEn,
          title_es: projTitleEs,
          summary_en: projSummaryEn,
          summary_es: projSummaryEs,
          badge_type: 'Demo Project',
          published: true,
        },
      }),
    });
    if (res.ok) {
      setProjSlug('');
      setProjTitleEn('');
      setProjTitleEs('');
      setProjSummaryEn('');
      setProjSummaryEs('');
      setFeedbackMsg('Portfolio project saved.');
      loadData();
    } else {
      const err = await res.json();
      setFeedbackMsg(err.error || 'Could not save project.');
    }
  };

  const handleSaveSetting = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    const res = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resource: 'setting',
        payload: {
          key: settingKey,
          value_en: settingEn,
          value_es: settingEs || settingEn,
        },
      }),
    });
    if (res.ok) {
      setFeedbackMsg('Bilingual setting updated.');
      loadData();
    } else {
      const err = await res.json();
      setFeedbackMsg(err.error || 'Could not save setting.');
    }
  };

  const handleCreateReference = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedbackMsg(null);
    const res = await fetch('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        resource: 'design_reference',
        payload: {
          slug: refSlug,
          name: refName,
          category: refCategory,
          country_en: refCountryEn,
          country_es: refCountryEs || refCountryEn,
          original_url: refUrl,
          preview_image: refImage,
          description_en: refDescEn,
          description_es: refDescEs,
          design_features_en: refFeaturesEn
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          design_features_es: refFeaturesEs
            .split('\n')
            .map((s) => s.trim())
            .filter(Boolean),
          published: true,
        },
      }),
    });
    if (res.ok) {
      setRefSlug('');
      setRefName('');
      setRefCountryEn('');
      setRefCountryEs('');
      setRefUrl('');
      setRefImage('');
      setRefDescEn('');
      setRefDescEs('');
      setRefFeaturesEn('');
      setRefFeaturesEs('');
      setFeedbackMsg('Design reference saved.');
      loadData();
    } else {
      const err = await res.json();
      setFeedbackMsg(err.error || 'Could not save design reference.');
    }
  };

  const handleDeleteContent = async (
    resource: 'blog' | 'portfolio' | 'design_reference',
    id: string
  ) => {
    const res = await fetch(
      `/api/admin/content?resource=${resource}&id=${encodeURIComponent(id)}`,
      { method: 'DELETE' }
    );
    if (res.ok) loadData();
  };

  const filteredLeads = leads.filter((lead) => {
    const matchesStatus = statusFilter === 'ALL' || lead.status === statusFilter;
    const leadSource = lead.request_source || 'contact_form';
    const matchesSource = sourceFilter === 'ALL' || leadSource === sourceFilter;
    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !q ||
      lead.full_name.toLowerCase().includes(q) ||
      lead.email.toLowerCase().includes(q) ||
      lead.business_name.toLowerCase().includes(q) ||
      (lead.reference_name || '').toLowerCase().includes(q);
    return matchesStatus && matchesSource && matchesSearch;
  });

  const getRequestsCountForLead = (lead: LeadRow) =>
    leads.filter((l) => l.email.toLowerCase() === lead.email.toLowerCase()).length;

  const selectedLeadNotes = selectedLead
    ? leadNotes.filter((n) => n.lead_id === selectedLead.id)
    : [];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#101827]">
      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <MubyLogo variant="light" />
            <span className="hidden sm:inline-block px-2.5 py-1 rounded-md bg-blue-50 text-[#2563EB] text-xs font-bold">
              Admin Console
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/en"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-[#101827]"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Integration Status Banner */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Supabase DB', ok: integrationStatus.hasSupabase },
            { label: 'Resend Email', ok: integrationStatus.hasResend },
            { label: 'WhatsApp Env', ok: integrationStatus.hasWhatsApp },
            { label: 'Admin Auth', ok: integrationStatus.hasAdminAuth },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl bg-white border border-slate-200 px-4 py-3 flex items-center justify-between text-xs"
            >
              <span className="font-semibold text-slate-700">{item.label}</span>
              {item.ok ? (
                <span className="inline-flex items-center gap-1 text-emerald-700 font-bold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Ready</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-amber-700 font-bold">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Unset</span>
                </span>
              )}
            </div>
          ))}
        </div>

        {!supabaseConfigured && !loading && (
          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900">
            <strong>Supabase not connected:</strong> Configure{' '}
            <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>SUPABASE_SERVICE_ROLE_KEY</code> and run{' '}
            <code>supabase/schema.sql</code> to persist live leads, portfolio items, blog posts, and translations.
          </div>
        )}

        {feedbackMsg && (
          <div className="rounded-xl bg-blue-50 border border-blue-200 p-3 text-xs text-[#2563EB] font-semibold">
            {feedbackMsg}
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          {[
            { id: 'leads', label: 'Leads & Inquiries', icon: Inbox },
            { id: 'crm', label: 'CRM Comercial', icon: Briefcase },
            { id: 'quotes_sales', label: 'Cotizaciones y Ventas', icon: FileSpreadsheet },
            { id: 'reports', label: 'Dashboard y Reportes', icon: BarChart3 },
            { id: 'portfolio', label: 'Portfolio Projects', icon: FolderKanban },
            { id: 'references', label: 'Design References', icon: LayoutGrid },
            { id: 'blog', label: 'Blog Articles', icon: FileText },
            { id: 'settings', label: 'Bilingual Texts & Config', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#101827] text-white'
                    : 'bg-white border border-slate-200 text-slate-600 hover:border-slate-300'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab 1: Leads */}
        {activeTab === 'leads' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white border border-slate-200">
                  <Search className="w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by name, business or email..."
                    className="w-full text-sm bg-transparent focus:outline-none"
                  />
                </div>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm"
                >
                  <option value="ALL">All Statuses</option>
                  {LEAD_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <select
                  value={sourceFilter}
                  onChange={(e) => setSourceFilter(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-sm"
                >
                  <option value="ALL">All Sources</option>
                  <option value="configurator">Project Configurator</option>
                  <option value="contact_form">Contact Form</option>
                </select>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-slate-200 text-slate-600">
                      <th className="py-3 px-4">Lead</th>
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4">Budget</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={4} className="py-8 px-4 text-center text-slate-500">
                          {loading ? 'Loading leads...' : 'No leads found.'}
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          onClick={() => setSelectedLead(lead)}
                          className="hover:bg-blue-50/40 cursor-pointer"
                        >
                          <td className="py-3 px-4">
                            <span className="font-bold block">{lead.full_name}</span>
                            <span className="text-xs text-slate-500 block">
                              {lead.business_name} · {lead.email}
                            </span>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5">
                              <span className="px-1.5 py-0.5 rounded bg-slate-100 text-[10px] font-semibold text-slate-600">
                                {lead.request_source === 'configurator' ? 'Configurator' : 'Contact Form'}
                              </span>
                              {lead.reference_name && (
                                <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[10px] font-semibold text-[#2563EB]">
                                  Ref: {lead.reference_name}
                                </span>
                              )}
                              {getRequestsCountForLead(lead) > 1 && (
                                <span className="px-1.5 py-0.5 rounded bg-emerald-50 text-[10px] font-semibold text-emerald-700">
                                  {getRequestsCountForLead(lead)} requests
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-4">{lead.service}</td>
                          <td className="py-3 px-4">{lead.estimated_budget}</td>
                          <td className="py-3 px-4" onClick={(e) => e.stopPropagation()}>
                            <select
                              value={lead.status}
                              onChange={(e) =>
                                updateLeadStatus(lead.id, e.target.value as LeadStatus)
                              }
                              className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-slate-200 text-xs font-semibold"
                            >
                              {LEAD_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Lead Detail Panel */}
            <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200 p-6 space-y-4 self-start">
              <h2 className="text-base font-bold text-[#101827]">Inquiry Detail</h2>
              {selectedLead ? (
                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-400 block">Contact</span>
                    <span className="font-bold text-sm">{selectedLead.full_name}</span>
                    <span className="block text-slate-600">{selectedLead.business_name}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Email / Phone</span>
                    <span className="block">{selectedLead.email}</span>
                    <span className="block">{selectedLead.phone}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Country & Language</span>
                    <span className="block">
                      {selectedLead.country} ({selectedLead.language.toUpperCase()})
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Preferred Method</span>
                    <span className="block font-semibold">{selectedLead.contact_method}</span>
                  </div>
                  <div className="pt-2 border-t border-slate-100">
                    <span className="text-slate-400 block mb-1">Description</span>
                    <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                      {selectedLead.project_description}
                    </p>
                  </div>

                  {selectedLead.reference_name && (
                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-slate-400 block">Inspiration Reference</span>
                      <span className="font-bold text-[#2563EB]">
                        {selectedLead.reference_name}
                      </span>
                    </div>
                  )}

                  {selectedLead.configurator_data && (
                    <div className="pt-2 border-t border-slate-100 space-y-1">
                      <span className="text-slate-400 block">Configurator Specification</span>
                      <div className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 space-y-1">
                        {selectedLead.configurator_data.visualStyle && (
                          <div>Style: <strong>{selectedLead.configurator_data.visualStyle}</strong></div>
                        )}
                        {selectedLead.configurator_data.targetLanguages && (
                          <div>Languages: <strong>{selectedLead.configurator_data.targetLanguages}</strong></div>
                        )}
                        {selectedLead.configurator_data.paletteName && (
                          <div>
                            Palette: <strong>{selectedLead.configurator_data.paletteName}</strong> ({selectedLead.configurator_data.customPrimaryColor})
                          </div>
                        )}
                        {selectedLead.configurator_data.selectedFeatures && (
                          <div>Features: {selectedLead.configurator_data.selectedFeatures.join(', ')}</div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Internal Commercial Notes */}
                  <div className="pt-3 border-t border-slate-100 space-y-2.5">
                    <span className="text-slate-400 block font-semibold">Internal Notes</span>
                    <form onSubmit={handleAddLeadNote} className="space-y-2">
                      <textarea
                        rows={2}
                        required
                        value={newNoteText}
                        onChange={(e) => setNewNoteText(e.target.value)}
                        placeholder="Add private commercial note..."
                        className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#2563EB]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-lg bg-[#101827] hover:bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
                      >
                        Save Note
                      </button>
                    </form>
                    <div className="space-y-1.5 max-h-40 overflow-y-auto">
                      {selectedLeadNotes.length === 0 ? (
                        <p className="text-[11px] text-slate-400">No internal notes yet.</p>
                      ) : (
                        selectedLeadNotes.map((n) => (
                          <div
                            key={n.id}
                            className="p-2.5 rounded-lg bg-[#F8FAFC] border border-slate-200 text-[11px]"
                          >
                            <span className="font-bold text-[#101827]">{n.author}</span>{' '}
                            <span className="text-slate-400">
                              · {new Date(n.created_at).toLocaleDateString()}
                            </span>
                            <p className="text-slate-700 mt-0.5">{n.note}</p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-500">
                  Select any row in the table to view complete inquiry details.
                </p>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: Portfolio */}
        {activeTab === 'portfolio' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreatePortfolio}
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
            >
              <h2 className="text-base font-bold">Add Portfolio Project</h2>
              <input
                required
                value={projSlug}
                onChange={(e) => setProjSlug(e.target.value)}
                placeholder="slug (e.g. logistics-portal)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <input
                required
                value={projTitleEn}
                onChange={(e) => setProjTitleEn(e.target.value)}
                placeholder="Title (EN)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <input
                required
                value={projTitleEs}
                onChange={(e) => setProjTitleEs(e.target.value)}
                placeholder="Título (ES)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                required
                rows={2}
                value={projSummaryEn}
                onChange={(e) => setProjSummaryEn(e.target.value)}
                placeholder="Summary (EN)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                required
                rows={2}
                value={projSummaryEs}
                onChange={(e) => setProjSummaryEs(e.target.value)}
                placeholder="Resumen (ES)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save Project</span>
              </button>
            </form>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold">Saved Database Projects</h2>
              {portfolioProjects.length === 0 ? (
                <p className="text-xs text-slate-500">No custom projects stored in Supabase yet.</p>
              ) : (
                portfolioProjects.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs"
                  >
                    <div>
                      <span className="font-bold block">{p.title_en}</span>
                      <span className="text-slate-500">{p.title_es}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteContent('portfolio', p.id)}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 3: Blog */}
        {activeTab === 'blog' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateBlog}
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
            >
              <h2 className="text-base font-bold">Publish / Edit Blog Article</h2>
              <div className="grid grid-cols-2 gap-2">
                <select
                  value={blogLang}
                  onChange={(e) => setBlogLang(e.target.value as 'en' | 'es')}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-xs"
                >
                  <option value="en">English (EN)</option>
                  <option value="es">Español (ES)</option>
                </select>
                <select
                  value={blogCategory}
                  onChange={(e) => setBlogCategory(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-slate-200 text-xs"
                >
                  <option>Web Development</option>
                  <option>Business Software</option>
                  <option>Digital Transformation</option>
                  <option>Business Automation</option>
                  <option>Technology Trends</option>
                </select>
              </div>
              <input
                required
                value={blogSlug}
                onChange={(e) => setBlogSlug(e.target.value)}
                placeholder="article-slug"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <input
                required
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
                placeholder="Article Title"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <input
                required
                value={blogDesc}
                onChange={(e) => setBlogDesc(e.target.value)}
                placeholder="Meta Description"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                required
                rows={4}
                value={blogContent}
                onChange={(e) => setBlogContent(e.target.value)}
                placeholder="Article body content..."
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save Article</span>
              </button>
            </form>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold">Database Blog Posts</h2>
              {blogPosts.length === 0 ? (
                <p className="text-xs text-slate-500">No custom articles stored in Supabase yet.</p>
              ) : (
                blogPosts.map((post) => (
                  <div
                    key={post.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs"
                  >
                    <div>
                      <span className="font-bold block">
                        [{post.language.toUpperCase()}] {post.title}
                      </span>
                      <span className="text-slate-500">{post.category}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteContent('blog', post.id)}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab: Design References ("Explora diseños") */}
        {activeTab === 'references' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleCreateReference}
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
            >
              <h2 className="text-base font-bold">Add Design Reference</h2>
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={refSlug}
                  onChange={(e) => setRefSlug(e.target.value)}
                  placeholder="slug (e.g. studio-nova)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                />
                <select
                  value={refCategory}
                  onChange={(e) => setRefCategory(e.target.value as DesignReferenceCategory)}
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                >
                  {DESIGN_REFERENCE_CATEGORIES.map((c) => (
                    <option key={c.key} value={c.key}>
                      {c.labelEs}
                    </option>
                  ))}
                </select>
              </div>
              <input
                required
                value={refName}
                onChange={(e) => setRefName(e.target.value)}
                placeholder="Reference Brand Name"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  required
                  value={refCountryEn}
                  onChange={(e) => setRefCountryEn(e.target.value)}
                  placeholder="Country (EN)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                />
                <input
                  required
                  value={refCountryEs}
                  onChange={(e) => setRefCountryEs(e.target.value)}
                  placeholder="País (ES)"
                  className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
                />
              </div>
              <input
                required
                type="url"
                value={refUrl}
                onChange={(e) => setRefUrl(e.target.value)}
                placeholder="Verified Original URL (https://...)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <input
                required
                type="url"
                value={refImage}
                onChange={(e) => setRefImage(e.target.value)}
                placeholder="Authorized Preview Image URL (https://images.unsplash.com/...)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                required
                rows={2}
                value={refDescEn}
                onChange={(e) => setRefDescEn(e.target.value)}
                placeholder="Description (EN)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                required
                rows={2}
                value={refDescEs}
                onChange={(e) => setRefDescEs(e.target.value)}
                placeholder="Descripción (ES)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                rows={2}
                value={refFeaturesEn}
                onChange={(e) => setRefFeaturesEn(e.target.value)}
                placeholder="Design features EN (one per line)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                rows={2}
                value={refFeaturesEs}
                onChange={(e) => setRefFeaturesEs(e.target.value)}
                placeholder="Características de diseño ES (una por línea)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>Save Design Reference</span>
              </button>
            </form>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold">Stored Design References (Supabase)</h2>
              {designReferences.length === 0 ? (
                <p className="text-xs text-slate-500">
                  No custom design references stored in Supabase yet. Public gallery falls back to verified defaults until rows are added.
                </p>
              ) : (
                designReferences.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs"
                  >
                    <div>
                      <span className="font-bold block">
                        {r.name} · <span className="text-[#2563EB]">{r.category}</span>
                      </span>
                      <span className="text-slate-500">
                        {r.country_es} · {r.original_url}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteContent('design_reference', r.id)}
                      className="text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab 4: Bilingual Texts & Config */}
        {activeTab === 'settings' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <form
              onSubmit={handleSaveSetting}
              className="lg:col-span-5 rounded-2xl bg-white border border-slate-200 p-6 space-y-3"
            >
              <h2 className="text-base font-bold">Manage Bilingual Settings</h2>
              <input
                required
                value={settingKey}
                onChange={(e) => setSettingKey(e.target.value)}
                placeholder="Setting key (e.g. hero_title, whatsapp_number)"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-mono"
              />
              <textarea
                rows={2}
                value={settingEn}
                onChange={(e) => setSettingEn(e.target.value)}
                placeholder="English value"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <textarea
                rows={2}
                value={settingEs}
                onChange={(e) => setSettingEs(e.target.value)}
                placeholder="Spanish value"
                className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#2563EB] text-white text-xs font-semibold cursor-pointer"
              >
                Save Setting
              </button>
            </form>

            <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200 p-6 space-y-3">
              <h2 className="text-base font-bold">Stored Bilingual Settings</h2>
              {siteSettings.length === 0 ? (
                <p className="text-xs text-slate-500">No overrides saved in Supabase yet.</p>
              ) : (
                siteSettings.map((s) => (
                  <div
                    key={s.key}
                    className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200 text-xs space-y-1"
                  >
                    <span className="font-mono font-bold text-[#2563EB] block">{s.key}</span>
                    <span className="block text-slate-700">EN: {s.value_en}</span>
                    <span className="block text-slate-700">ES: {s.value_es}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Tab: CRM Comercial */}
        {activeTab === 'crm' && (
          <CrmComercialModule
            supabaseConfigured={supabaseConfigured}
            crmReady={crmReady}
            clients={crmClients}
            opportunities={crmOpportunities}
            activities={crmActivities}
            leads={leads}
            onRefresh={loadData}
            onFeedback={setFeedbackMsg}
          />
        )}

        {/* Tab: Cotizaciones y Ventas */}
        {activeTab === 'quotes_sales' && (
          <QuotesAndSalesModule
            supabaseConfigured={supabaseConfigured}
            quotesSalesReady={quotesSalesReady}
            clients={crmClients}
            opportunities={crmOpportunities}
            quotes={crmQuotes}
            sales={crmSales}
            onRefresh={loadData}
            onFeedback={setFeedbackMsg}
          />
        )}

        {/* Tab: Dashboard y Reportes */}
        {activeTab === 'reports' && (
          <DashboardReportsModule
            supabaseConfigured={supabaseConfigured}
            leads={leads}
            clients={crmClients}
            opportunities={crmOpportunities}
            quotes={crmQuotes}
            sales={crmSales}
          />
        )}
      </div>
    </div>
  );
}
