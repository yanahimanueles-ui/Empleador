/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Briefcase, User, Sparkles, Building, FileText, BadgeCheck, 
  MapPin, HelpCircle, Bell, ArrowRight, Grid, LayoutDashboard, Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CandidateProfile, JobOffer, JobApplication, UserRole, AppView, ApplicationStatus } from './types';
import { INITIAL_JOBS, INITIAL_CANDIDATE, INITIAL_APPLICATIONS } from './initialData';
import { ResumeBuilder } from './components/ResumeBuilder';
import { JobSearch } from './components/JobSearch';
import { CompanyDashboard } from './components/CompanyDashboard';

export default function App() {
  // Primary state loaded from LocalStorage for mock database capabilities
  const [role, setRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('portal_role');
    return (saved as UserRole) || 'candidate';
  });

  const [profile, setProfile] = useState<CandidateProfile>(() => {
    const saved = localStorage.getItem('portal_candidate_profile');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_CANDIDATE; }
    }
    return INITIAL_CANDIDATE;
  });

  const [jobs, setJobs] = useState<JobOffer[]>(() => {
    const saved = localStorage.getItem('portal_job_offers');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_JOBS; }
    }
    return INITIAL_JOBS;
  });

  const [applications, setApplications] = useState<JobApplication[]>(() => {
    const saved = localStorage.getItem('portal_job_applications');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return INITIAL_APPLICATIONS; }
    }
    return INITIAL_APPLICATIONS;
  });

  // Candidate Sub-tab navigation
  const [candidateSubTab, setCandidateSubTab] = useState<'search' | 'my-applications'>('search');

  // Side-Effects for Persistence
  useEffect(() => {
    localStorage.setItem('portal_role', role);
  }, [role]);

  useEffect(() => {
    localStorage.setItem('portal_candidate_profile', JSON.stringify(profile));
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('portal_job_offers', JSON.stringify(jobs));
  }, [jobs]);

  useEffect(() => {
    localStorage.setItem('portal_job_applications', JSON.stringify(applications));
  }, [applications]);

  // Main navigation action handler within views
  const [candidateView, setCandidateView] = useState<'cv' | 'search'>('search');

  // Triggered when Candidate clicks apply
  const handleApplyToJob = (job: JobOffer) => {
    // Avoid double application
    if (applications.some(app => app.jobId === job.id && app.candidateId === profile.id)) {
      alert('Ya te has postulado a este puesto de trabajo anteriormente.');
      return;
    }

    const newApplication: JobApplication = {
      id: `app-${Date.now()}`,
      jobId: job.id,
      jobTitle: job.title,
      companyName: job.companyName,
      candidateId: profile.id,
      candidateName: profile.name,
      candidateTitle: profile.title,
      candidateEmail: profile.email,
      candidatePhone: profile.phone,
      candidateSkills: profile.skills,
      candidateProfile: { ...profile }, // Snapshot current CV details
      appliedAt: new Date().toISOString().split('T')[0],
      status: 'Postulado',
      feedback: 'Tu candidatura ha sido entregada de manera inmediata a la empresa.'
    };

    setApplications([...applications, newApplication]);
    alert(`¡Has postulado con éxito a ${job.title} en ${job.companyName}! Revisa la pestaña "Mis Postulaciones" para ver el avance y respuestas del empleador.`);
  };

  // Triggered when Company updates process stage status
  const handleUpdateApplicationStatus = (appId: string, status: ApplicationStatus, feedback?: string) => {
    const updated = applications.map(app => {
      if (app.id === appId) {
        return {
          ...app,
          status,
          feedback: feedback || app.feedback
        };
      }
      return app;
    });
    setApplications(updated);
  };

  // Triggered when Company publishes a new offer
  const handlePostNewJob = (newJob: JobOffer) => {
    setJobs([newJob, ...jobs]);
  };

  // Triggered when Company deletes a vacancy
  const handleDeleteJob = (jobId: string) => {
    setJobs(jobs.filter(j => j.id !== jobId));
    // Clean associated applications if desired, or keep as historical logs
    setApplications(applications.filter(app => app.jobId !== jobId));
  };

  // Global aggregate stats
  const aggregateStats = useMemo(() => {
    return {
      activeVacanciesCount: jobs.length,
      activeApplicationCount: applications.length,
      approvedCount: applications.filter(a => a.status === 'Aceptado').length,
      candidateSkillsCount: profile.skills.length,
    };
  }, [jobs, applications, profile]);

  const [showSystemInfo, setShowSystemInfo] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-gray-800" id="main-application-container">
      {/* Banner / Header Branding */}
      <header className="bg-white border-b border-gray-150 sticky top-0 z-40 shadow-xs" id="navigation-bar">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2.5 cursor-pointer" id="brand-identity" onClick={() => {
            setCandidateView('search');
            setCandidateSubTab('search');
          }}>
            <div className="p-2 bg-emerald-600 rounded-xl text-white shadow-sm flex items-center justify-center">
              <Briefcase className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-gray-900 tracking-tight flex items-center gap-1">
                Portal de Empleo <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded-md uppercase">Seguro</span>
              </h1>
              <span className="text-xs text-gray-400 block -mt-0.5">La conexión ágil entre talento y empresas</span>
            </div>
          </div>

          {/* Core Role Selector and user status */}
          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-center sm:justify-end" id="role-select-bar">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">¿Cuál es tu rol?</span>
            
            <div className="flex bg-slate-100 p-1 rounded-xl border border-gray-200" id="action-role-toggle">
              <button
                id="btn-role-candidate"
                onClick={() => setRole('candidate')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1 ${
                  role === 'candidate'
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <User className="w-3.5 h-3.5" /> Busco Empleo
              </button>
              <button
                id="btn-role-company"
                onClick={() => setRole('company')}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all flex items-center gap-1 ${
                  role === 'company'
                    ? 'bg-white text-emerald-800 shadow-xs'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                <Building className="w-3.5 h-3.5" /> Soy Empresa
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Marketplace Dashboard metrics */}
      <section className="bg-emerald-950 text-white py-10 px-4 shadow-inner relative overflow-hidden" id="analytics-overview">
        {/* Abstract vector backgrounds inside container */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-15 pointer-events-none hidden md:block">
          <Globe className="w-full h-full text-emerald-300" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center" id="marquee-header-inner">
            <div className="lg:col-span-7 space-y-3 text-left">
              <span className="inline-flex items-center gap-1 text-emerald-400 font-bold text-xs uppercase tracking-wide bg-emerald-900/40 px-2.5 py-1 rounded">
                <Sparkles className="w-3 h-3 text-emerald-300 animate-pulse" /> Plataforma de Empleo Inteligente
              </span>
              <h2 className="text-2xl sm:text-3.5xl font-extrabold text-white tracking-tight leading-tight">
                {role === 'candidate' 
                  ? 'Encuentra tu próximo desafío profesional hoy'
                  : 'Incorpora el talento mejor calificado de inmediato'
                }
              </h2>
              <p className="text-emerald-100/85 text-xs sm:text-sm max-w-xl leading-relaxed">
                {role === 'candidate' 
                  ? 'Añade tus habilidades clave y participa en ofertas activas. Nuestro motor automatizado calcula la coincidencia de tu currículum con cada empleo para optimizar tu tiempo.'
                  : 'Publica ofertas de trabajo precisas, filtra candidatos por destrezas exactas de inmediato y maneja el proceso de reclutamiento desde un único lugar seguro.'
                }
              </p>

              {role === 'candidate' && (
                <div className="pt-2 flex flex-wrap gap-2 text-xs" id="quick-actions-box">
                  <button
                    id="btn-action-view-profile"
                    onClick={() => setCandidateView('cv')}
                    className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                      candidateView === 'cv'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <FileText className="w-4 h-4" /> Optimizar Mi Currículum
                  </button>
                  <button
                    id="btn-action-view-jobs"
                    onClick={() => {
                      setCandidateView('search');
                      setCandidateSubTab('search');
                    }}
                    className={`px-4 py-2 rounded-xl font-bold transition-all flex items-center gap-1.5 ${
                      candidateView === 'search' && candidateSubTab === 'search'
                        ? 'bg-emerald-500 text-white shadow-sm'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Briefcase className="w-4 h-4" /> Ver {aggregateStats.activeVacanciesCount} Ofertas Activas
                  </button>
                </div>
              )}
            </div>

            {/* Marketplace Statistics widget */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2.5xl p-5 border border-white/15" id="brief-metrics">
              <h4 className="text-emerald-300 text-[11px] uppercase tracking-widest font-bold mb-4 text-left">
                Estado del Mercado Laboral
              </h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-left bg-emerald-900/30 p-3 rounded-xl border border-white/5">
                  <span className="text-2xl font-bold block tracking-tight text-white mb-0.5">
                    {aggregateStats.activeVacanciesCount}
                  </span>
                  <span className="text-emerald-250 text-xs block">Ofertas de Trabajo</span>
                </div>

                <div className="text-left bg-emerald-900/30 p-3 rounded-xl border border-white/5">
                  <span className="text-2xl font-bold block tracking-tight text-white mb-0.5">
                    {aggregateStats.activeApplicationCount}
                  </span>
                  <span className="text-emerald-250 text-xs block">Postulaciones Activas</span>
                </div>

                <div className="text-left bg-emerald-900/30 p-3 rounded-xl border border-white/5">
                  <span className="text-2xl font-bold block tracking-tight text-white mb-0.5">
                    {aggregateStats.approvedCount}
                  </span>
                  <span className="text-emerald-250 text-xs block">Contratados esta Semana</span>
                </div>

                <div className="text-left bg-emerald-900/30 p-3 rounded-xl border border-white/5">
                  <span className="text-2xl font-bold block tracking-tight text-white mb-0.5">
                    {aggregateStats.candidateSkillsCount}
                  </span>
                  <span className="text-emerald-250 text-xs block">Tus Certificaciones</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Container View Router */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" id="application-viewports">
        <AnimatePresence mode="wait">
          {role === 'candidate' ? (
            /* CANDIDATE FLOW (CV BUILDER / SEARCH JOBS) */
            <motion.div
              key="candidate-workspace"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
              id="candidate-workspace-container"
            >
              {candidateView === 'cv' ? (
                /* Profile CV compiler workspace */
                <ResumeBuilder
                  profile={profile}
                  onSave={(updatedProfile) => setProfile(updatedProfile)}
                />
              ) : (
                /* Job postings search tool */
                <JobSearch
                  jobs={jobs}
                  candidateProfile={profile}
                  applications={applications}
                  onApply={handleApplyToJob}
                  currentTab={candidateSubTab}
                  setCurrentTab={(tab) => setCandidateSubTab(tab)}
                />
              )}
            </motion.div>
          ) : (
            /* COMPANY / EMPLOYER FLOW */
            <motion.div
              key="company-workspace"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              id="company-workspace-container"
            >
              <CompanyDashboard
                jobs={jobs}
                applications={applications}
                candidates={[profile, {
                  id: 'cand-2',
                  name: 'Carlos Andrés Palacios',
                  email: 'carlos.palacios@correo.com',
                  phone: '+57 320 900 1100',
                  location: 'Medellín, Colombia',
                  title: 'Especialista SEO & SEM',
                  bio: 'Experto en adquisición de tráfico calificado y analítica digital. Manejo avanzado de Google Search Console, SEMRush y optimización de contenido en sitios WordPress y Shopify.',
                  skills: ['SEO', 'SEM', 'Google Analytics', 'Copywriting', 'Estrategia de Ventas'],
                  experience: [],
                  education: []
                }, {
                  id: 'cand-3',
                  name: 'Sandra Patricia Reyes',
                  email: 'sandra.reyes@work.com',
                  phone: '+57 310 555 4433',
                  location: 'Remoto',
                  title: 'Asesora de Soporte al Cliente',
                  bio: 'Especialista en atención omnicanal al cliente. Experiencia manejando Zendesk, Help Scout y soporte técnico bilingüe en industrias fintech.',
                  skills: ['Atención al Cliente', 'Soporte Técnico', 'Inglés C1', 'Empatía'],
                  experience: [],
                  education: []
                }]}
                onPostJob={handlePostNewJob}
                onUpdateAppStatus={handleUpdateApplicationStatus}
                onDeleteJob={handleDeleteJob}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Modern responsive Footer with platform security values */}
      <footer className="bg-white border-t border-gray-150 mt-16 py-8" id="application-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 text-gray-400 text-xs">
          <div className="flex flex-wrap justify-center gap-6 text-gray-500 font-medium">
            <span className="flex items-center gap-1">
              🛡️ Encriptación Extremo a Extremo
            </span>
            <span className="flex items-center gap-1">
              💼 Datos Compartidos Únicamente con Empresas Autorizadas
            </span>
            <span className="flex items-center gap-1">
              📍 Portal Geográficamente Localizado
            </span>
          </div>
          
          <p className="max-w-md mx-auto leading-relaxed">
            Portal de Empleo y Talento es una red segura de alta disponibilidad para mitigar el desempleo facilitando el enlace directo sin intermediarios opacos.
          </p>

          <p className="text-[10px] text-gray-300">
            © 2026 Portal de Empleo Seguro. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
