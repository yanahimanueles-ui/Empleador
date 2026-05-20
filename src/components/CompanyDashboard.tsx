/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { JobOffer, JobApplication, CandidateProfile, ApplicationStatus, JobType } from '../types';
import { 
  Plus, Users, Briefcase, FileText, CheckCircle, Mail, Phone, MapPin, 
  Trash2, Send, Edit, Award, Search, Check, ChevronRight, MessageSquare,
  ShieldCheck, Fingerprint, RefreshCw, Image, Camera
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PRESET_COMPANY_PHOTOS = [
  { url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=400&q=80', label: 'Oficina Elegante' },
  { url: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=400&q=80', label: 'Colaboración o Team' },
  { url: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&h=400&q=80', label: 'Sala de Juntas' },
  { url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&h=400&q=80', label: 'Espacio Co-working' },
  { url: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&h=400&q=80', label: 'Cafetería o Social' }
];

interface CompanyDashboardProps {
  jobs: JobOffer[];
  applications: JobApplication[];
  candidates: CandidateProfile[]; // Global search
  onPostJob: (newJob: JobOffer) => void;
  onUpdateAppStatus: (appId: string, status: ApplicationStatus, feedback?: string) => void;
  onDeleteJob: (jobId: string) => void;
}

export function CompanyDashboard({
  jobs,
  applications,
  candidates,
  onPostJob,
  onUpdateAppStatus,
  onDeleteJob
}: CompanyDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<'listings' | 'post' | 'talent'>('listings');

  // Company commercial validation states (Simulated Official DIAN / Cámara de Comercio checking)
  const [companyVerified, setCompanyVerified] = useState(true);
  const [companyTaxId, setCompanyTaxId] = useState('NIT 901.884.221-3');
  const [companyCommercialRegistry, setCompanyCommercialRegistry] = useState('CCB-2022-88741');
  const [isVerifyingCompany, setIsVerifyingCompany] = useState(false);
  const [companyVerificationStep, setCompanyVerificationStep] = useState('');

  // "Post Job" Form states
  const [title, setTitle] = useState('');
  const [companyName, setCompanyName] = useState('Mi Empresa Corp');
  const [location, setLocation] = useState('');
  const [jobType, setJobType] = useState<JobType>('Tiempo Completo');
  const [salary, setSalary] = useState('');
  const [description, setDescription] = useState('');
  const [contactEmail, setContactEmail] = useState('contrataciones@miempresa.com');
  
  // Workplace locations and working hours states
  const [workingHours, setWorkingHours] = useState('Lunes a Viernes de 8:00 AM a 5:00 PM (40 horas semanales)');
  const [branchInput, setBranchInput] = useState('');
  const [workplaceLocations, setWorkplaceLocations] = useState<string[]>([]);
  
  // Custom requirements adding
  const [reqInput, setReqInput] = useState('');
  const [requirements, setRequirements] = useState<string[]>(['React', 'TypeScript', 'Tailwind CSS']);

  // Photo states for new job
  const [selectedPhotos, setSelectedPhotos] = useState<string[]>([
    'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=400&q=80'
  ]);
  const [customPhotoUrl, setCustomPhotoUrl] = useState('');

  // Selected candidate detail modal state within applications
  const [selectedApp, setSelectedApp] = useState<JobApplication | null>(null);
  const [statusFeedback, setStatusFeedback] = useState('');
  const [targetStatus, setTargetStatus] = useState<ApplicationStatus>('En Revisión');

  // Talent search state
  const [talentSearchSkill, setTalentSearchSkill] = useState('');

  // Handle simulated trade validation for the employer
  const handleStartCompanyVerification = () => {
    if (!companyTaxId.trim() || !companyCommercialRegistry.trim()) {
      alert('Por favor complete el NIT/RUT y el número de Registro Mercantil de la Cámara de Comercio.');
      return;
    }
    setIsVerifyingCompany(true);
    setCompanyVerificationStep('Consultando con el Registro Mercantil Único Nacional...');
    
    setTimeout(() => {
      setCompanyVerificationStep('Sincronizando NIT/RUT con el departamento fiscal correspondiente...');
      
      setTimeout(() => {
        setCompanyVerificationStep('Validando firma jurídica digital autorizada...');
        
        setTimeout(() => {
          setIsVerifyingCompany(false);
          setCompanyVerified(true);
          alert('¡Sello de Validez de Comercio adjudicado con éxito! Sus vacantes llevarán un escudo de confianza oficial.');
        }, 1100);
      }, 1100);
    }, 1100);
  };

  const handleResetCompanyVerification = () => {
    setCompanyVerified(false);
    setCompanyTaxId('');
    setCompanyCommercialRegistry('');
  };

  // Handle new job submission
  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !location || !salary || !description || requirements.length === 0) {
      alert('Por favor complete todos los campos obligatorios.');
      return;
    }

    const newJob: JobOffer = {
      id: `job-${Date.now()}`,
      title,
      companyName,
      location,
      type: jobType,
      salary,
      description,
      requirements,
      contactEmail,
      createdAt: new Date().toISOString().split('T')[0],
      // Commercial validation fields
      companyVerified: companyVerified,
      companyTaxId: companyVerified ? companyTaxId : undefined,
      companyCommercialRegistry: companyVerified ? companyCommercialRegistry : undefined,
      // Location of workplace and working hours
      workplaceLocations: workplaceLocations.length > 0 ? workplaceLocations : [location],
      workingHours: workingHours || 'No especificado',
      companyPhotos: selectedPhotos.length > 0 ? selectedPhotos : undefined
    };

    onPostJob(newJob);
    
    // Reset form fields
    setTitle('');
    setLocation('');
    setSalary('');
    setDescription('');
    setRequirements(['React', 'TypeScript', 'Tailwind CSS']); // back to default placeholder
    setWorkingHours('Lunes a Viernes de 8:00 AM a 5:00 PM (40 horas semanales)');
    setWorkplaceLocations([]);
    setBranchInput('');
    setSelectedPhotos([
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=400&q=80'
    ]);
    setCustomPhotoUrl('');
    setActiveSubTab('listings');
    alert('Felicidades, la oferta laboral ha sido publicada para todos los postulantes.');
  };

  const handleAddRequirement = (e: React.FormEvent) => {
    e.preventDefault();
    if (reqInput.trim() && !requirements.some(r => r.toLowerCase() === reqInput.trim().toLowerCase())) {
      setRequirements([...requirements, reqInput.trim()]);
      setReqInput('');
    }
  };

  const handleRemoveRequirement = (idx: number) => {
    setRequirements(requirements.filter((_, i) => i !== idx));
  };

  const filteredCandidates = useMemo(() => {
    if (!talentSearchSkill.trim()) return candidates;
    return candidates.filter(cand => 
      cand.skills.some(s => s.toLowerCase().includes(talentSearchSkill.toLowerCase())) ||
      cand.title.toLowerCase().includes(talentSearchSkill.toLowerCase())
    );
  }, [candidates, talentSearchSkill]);

  return (
    <div className="w-full max-w-5xl mx-auto" id="company-main-dashboard">
      {/* Selector Navigation */}
      <div className="flex border-b border-gray-100 mb-6" id="company-hub-nav">
        <button
          id="btn-subtab-listings"
          onClick={() => setActiveSubTab('listings')}
          className={`px-5 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-1.5 ${
            activeSubTab === 'listings'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <Briefcase className="w-4 h-4" /> Mis Ofertas y Candidaturas ({jobs.length})
        </button>
        <button
          id="btn-subtab-post"
          onClick={() => setActiveSubTab('post')}
          className={`px-5 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-1.5 ${
            activeSubTab === 'post'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <Plus className="w-4 h-4 text-emerald-600" /> Publicar una Vacante
        </button>
        <button
          id="btn-subtab-talent"
          onClick={() => setActiveSubTab('talent')}
          className={`px-5 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-2 ${
            activeSubTab === 'talent'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <Users className="w-4 h-4" /> Buscar Talentos ({candidates.length})
        </button>
      </div>

      {activeSubTab === 'listings' ? (
        /* TAB 1: ACTIVE OFFERS & RECEIVED CVs */
        <div className="space-y-6" id="company-listings-pane">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 leading-tight">Gestión Inmediata de Candidatos</h3>
            <p className="text-xs text-gray-500 mt-1">
              Aquí puedes revisar a los postulantes que han enviado su hoja de vida a tus posiciones activas.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* List of Posted Jobs */}
            <div className="lg:col-span-6 space-y-4" id="company-jobs-feed">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1">Tus Ofertas Publicadas</h4>
              
              {jobs.length === 0 ? (
                <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-8 text-center" id="no-jobs-posted">
                  <Briefcase className="w-8 h-8 text-gray-300 mx-auto stroke-1 mb-2" />
                  <p className="text-sm font-medium text-gray-600">No has publicado ofertas de empleo aún.</p>
                  <button
                    onClick={() => setActiveSubTab('post')}
                    className="mt-3 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl"
                  >
                    Publicar Mi Primera Vacante
                  </button>
                </div>
              ) : (
                jobs.map((job) => {
                  const jobTotalApps = applications.filter(a => a.jobId === job.id);

                  return (
                    <div 
                      key={job.id} 
                      id={`job-item-${job.id}`}
                      className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-sm transition-all text-left space-y-3 relative group"
                    >
                      <div className="flex justify-between items-start gap-3">
                        <div>
                          <span className="text-[10px] font-bold tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded uppercase">
                            {job.type}
                          </span>
                          <h5 className="font-bold text-gray-900 text-base mt-2 flex items-center flex-wrap gap-1.5">
                            {job.title}
                            {job.companyVerified && (
                              <span className="inline-flex items-center gap-0.5 bg-emerald-50 text-emerald-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded border border-emerald-200" title="Empresa Validada Registrada">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                Comercio Válido
                              </span>
                            )}
                          </h5>
                          <p className="text-xs text-gray-400 mt-0.5">{job.location} | {job.salary}</p>
                          
                          {/* Horas laborales y sedes o ubicaciones de trabajo en la tarjeta de la vacante */}
                          <div className="mt-2 text-[11px] text-gray-500 space-y-1 bg-slate-50 p-2.5 rounded-xl border border-slate-100/40">
                            {job.workingHours && (
                              <div className="flex items-start gap-1">
                                <span className="font-bold text-slate-400 text-[9px] uppercase mt-0.5 shrink-0">Horario:</span>
                                <span className="text-slate-700 font-medium">{job.workingHours}</span>
                              </div>
                            )}
                            {job.workplaceLocations && job.workplaceLocations.length > 0 && (
                              <div className="flex flex-col gap-0.5">
                                <span className="font-bold text-slate-400 text-[9px] uppercase tracking-wide mt-0.5">Sedes del lugar de trabajo:</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {job.workplaceLocations.map((loc, idx) => (
                                    <span key={idx} className="bg-white border border-slate-200/50 px-2 py-0.5 rounded-md text-[10px] text-gray-700 flex items-center gap-1 font-medium">
                                      <MapPin className="w-2.5 h-2.5 text-emerald-600" />
                                      {loc}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                            
                            {/* Fotos asociadas a la empresa / vacante */}
                            {job.companyPhotos && job.companyPhotos.length > 0 && (
                              <div className="flex flex-col gap-1 mt-2 bg-white/40 border border-slate-100 p-2 rounded-xl">
                                <span className="font-bold text-slate-400 text-[8.5px] uppercase tracking-wide">Fotos corporativas / áreas:</span>
                                <div className="flex flex-wrap gap-1.5 mt-1">
                                  {job.companyPhotos.map((url, imgIdx) => (
                                    <div key={imgIdx} className="w-11 h-8 rounded-md overflow-hidden border border-slate-200 shadow-3xs hover:scale-105 transition-transform">
                                      <img
                                        src={url}
                                        alt="Instalación"
                                        referrerPolicy="no-referrer"
                                        className="w-full h-full object-cover"
                                      />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        <button
                          id={`btn-delete-job-${job.id}`}
                          onClick={() => {
                            if (window.confirm('¿Estás seguro de que deseas eliminar esta oferta de empleo?')) {
                              onDeleteJob(job.id);
                            }
                          }}
                          className="text-gray-400 hover:text-red-500 p-1.5 rounded-lg opacity-40 group-hover:opacity-100 transition-opacity"
                          title="Eliminar Oferta"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between text-xs border-t border-gray-50 pt-3">
                        <span className="text-gray-500">
                          Postulantes recibidos: <strong className="text-emerald-700">{jobTotalApps.length}</strong>
                        </span>
                        
                        <span className="text-[10px] text-gray-400">Publicado: {job.createdAt}</span>
                      </div>

                      {/* Applicants Quick list */}
                      {jobTotalApps.length > 0 && (
                        <div className="mt-4 pt-3 border-t border-gray-50 space-y-2">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Hojas de Vida Entregadas:</p>
                          <div className="divide-y divide-gray-50">
                            {jobTotalApps.map((app) => (
                              <div
                                key={app.id}
                                id={`quick-app-${app.id}`}
                                onClick={() => setSelectedApp(app)}
                                className={`flex items-center justify-between py-2 text-xs cursor-pointer hover:bg-emerald-50/50 px-2.5 rounded-lg transition-colors ${
                                  selectedApp?.id === app.id ? 'bg-emerald-50 border-l-2 border-emerald-500' : ''
                                }`}
                              >
                                <div>
                                  <span className="font-bold text-gray-800">{app.candidateName}</span>
                                  <span className="text-[11px] text-gray-400 block">{app.candidateTitle}</span>
                                </div>
                                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded">
                                  {app.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>

            {/* Application review side detail */}
            <div className="lg:col-span-6" id="company-applicant-review">
              <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest pl-1 mb-4">Evaluador de Currículum</h4>

              {selectedApp ? (
                <div className="bg-white border border-emerald-100 rounded-2xl p-6 shadow-xs text-left space-y-5" id="candidacy-review-card">
                  <div className="flex justify-between items-start gap-2 border-b border-gray-100 pb-4">
                    <div>
                      <span className="text-[10px] font-bold text-gray-400 block uppercase tracking-wide">Puesto al que postula:</span>
                      <h4 className="font-bold text-sm text-emerald-700">{selectedApp.jobTitle}</h4>
                      
                      <h3 className="text-lg font-bold text-gray-900 mt-2 flex flex-wrap items-center gap-1.5">
                        {selectedApp.candidateName}
                        {selectedApp.candidateProfile?.isVerified && (
                          <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                            ID Real Verificado
                          </span>
                        )}
                      </h3>
                      <p className="text-xs text-medium text-gray-500">{selectedApp.candidateTitle}</p>
                    </div>

                    <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold px-2.5 py-1 rounded">
                      {selectedApp.status}
                    </span>
                  </div>

                  {selectedApp.candidateProfile?.isVerified && (
                    <div className="bg-emerald-50/50 border border-emerald-150 p-3.5 rounded-xl text-left text-xs text-emerald-950 flex items-start gap-2.5" id="reviewer-verified-badge">
                      <Fingerprint className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5 animate-pulse" />
                      <div>
                        <strong className="text-[11px] block text-emerald-900 font-bold uppercase tracking-wide">Validación Oficial Integrada</strong>
                        <p className="mt-1 text-[11px] text-emerald-850">
                          Identidad auténtica corroborada mediante cotejo oficial {selectedApp.candidateProfile.verificationType} con número registrado <span className="font-mono bg-white border border-emerald-200 px-1 py-0.2 rounded text-[10px]">{selectedApp.candidateProfile.verificationDocNumber}</span>.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Contact panel */}
                  <div className="grid grid-cols-2 gap-3 text-xs text-gray-600 bg-gray-50 p-3 rounded-xl">
                    <div className="flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span className="truncate">{selectedApp.candidateEmail}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      <span>{selectedApp.candidatePhone}</span>
                    </div>
                  </div>

                  {/* Demográficos */}
                  <div className="grid grid-cols-2 gap-3 text-xs text-slate-700 bg-emerald-50/40 border border-emerald-100 p-3 rounded-xl" id="reviewer-demographics">
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-400 font-bold uppercase text-[9px]">Edad:</span>
                      <strong className="text-gray-900">{selectedApp.candidateProfile?.age ? `${selectedApp.candidateProfile.age} años` : 'No especificada'}</strong>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-400 font-bold uppercase text-[9px]">Género:</span>
                      <strong className="text-gray-900">{selectedApp.candidateProfile?.gender || 'No especificado'}</strong>
                    </div>
                  </div>

                  {/* Summary bio of applicant */}
                  <div className="space-y-1.5">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-tight">Descripción del Candidato:</h5>
                    <p className="text-xs text-gray-600 leading-relaxed bg-amber-50/30 border border-amber-100/40 p-3.5 rounded-xl">
                      {selectedApp.candidateProfile.bio || 'El postulante no especificó biografía.'}
                    </p>
                  </div>

                  {/* Skills tags list */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-tight">Habilidades y Destrezas Declaradas:</h5>
                    {!selectedApp.candidateProfile?.skills || selectedApp.candidateProfile.skills.length === 0 ? (
                      <span className="text-xs text-gray-400 italic">No registra habilidades clave.</span>
                    ) : (
                      <div className="flex flex-wrap gap-1.5" id="reviewer-skills-rendered">
                        {selectedApp.candidateProfile.skills.map((skill, sIdx) => (
                          <span key={sIdx} className="px-2 py-1 text-[11px] font-medium bg-white text-slate-800 rounded-lg border border-slate-200">
                            <span className="text-emerald-700 mr-1 font-bold">✓</span>
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Experience list details */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-tight">Historial de Trabajos Previos:</h5>
                    {selectedApp.candidateProfile.experience.length === 0 ? (
                      <span className="text-xs text-gray-400 italic">No registra experiencias anteriores.</span>
                    ) : (
                      <div className="space-y-2" id="applicant-experience-cv">
                        {selectedApp.candidateProfile.experience.map(exp => (
                          <div key={exp.id} className="text-xs pl-2.5 border-l border-emerald-500">
                            <strong>{exp.position}</strong> en <span className="text-emerald-700">{exp.company}</span>
                            <div className="text-[10px] text-gray-400">{exp.startDate} hasta {exp.endDate}</div>
                            {exp.description && <p className="text-gray-500 mt-0.5">{exp.description}</p>}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Detailed Academic profile */}
                  <div className="space-y-2">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-tight">Estudios y Formación Académica Precisa:</h5>
                    {!selectedApp.candidateProfile?.education || selectedApp.candidateProfile.education.length === 0 ? (
                      <span className="text-xs text-gray-400 italic">No registra educación anterior.</span>
                    ) : (
                      <div className="space-y-2.5" id="reviewer-education-cv">
                        {selectedApp.candidateProfile.education.map(edu => (
                          <div key={edu.id} className="p-2.5 bg-slate-50/60 border border-slate-100 rounded-xl space-y-1 text-xs">
                            <div className="flex justify-between items-start font-semibold">
                              <div>
                                <span className="text-gray-900 font-bold block">{edu.degree}</span>
                                <div className="flex flex-wrap gap-1 mt-0.5">
                                  {edu.studyType && (
                                    <span className="bg-emerald-50 text-emerald-800 text-[9px] px-1.5 rounded font-bold">
                                      {edu.studyType}
                                    </span>
                                  )}
                                  {edu.status && (
                                    <span className="bg-slate-100 text-slate-700 text-[9px] px-1.5 rounded font-bold">
                                      {edu.status}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="bg-white border border-slate-200 text-slate-700 text-[9.5px] px-1.5 py-0.2 rounded font-bold shrink-0">
                                Año {edu.year}
                              </span>
                            </div>
                            <p className="text-gray-500 text-[11px] font-medium">{edu.school}</p>
                            {edu.description && (
                              <p className="text-[11px] text-gray-600 bg-white border border-slate-100 rounded-md p-1.5 mt-1.5 leading-relaxed font-mono">
                                {edu.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Action toolbar to update status */}
                  <div className="border-t border-gray-100 pt-5 space-y-4">
                    <h5 className="text-xs font-bold text-gray-700 uppercase tracking-tight flex items-center gap-1.5">
                      <MessageSquare className="w-4 h-4 text-emerald-600" /> Tomar Acción / Cambiar de Estado
                    </h5>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Nuevo Estado</label>
                        <select
                          value={targetStatus}
                          onChange={(e) => setTargetStatus(e.target.value as ApplicationStatus)}
                          className="w-full text-xs px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg focus:outline-none"
                        >
                          <option value="En Revisión">En Revisión</option>
                          <option value="Contactado">Contactado (Apto)</option>
                          <option value="Aceptado">Aceptado / Pre-contratado</option>
                          <option value="Rechazado">Rechazado</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-semibold text-gray-500 mb-1">Mensaje para el Candidato</label>
                        <input
                          type="text"
                          placeholder="ej. Excelente perfil, te llamaremos el lunes..."
                          value={statusFeedback}
                          onChange={(e) => setStatusFeedback(e.target.value)}
                          className="w-full text-xs px-3 py-1.5 border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-500 text-gray-800"
                        />
                      </div>
                    </div>

                    <button
                      id="btn-update-status"
                      onClick={() => {
                        onUpdateAppStatus(selectedApp.id, targetStatus, statusFeedback);
                        // Update local snap
                        setSelectedApp({
                          ...selectedApp,
                          status: targetStatus,
                          feedback: statusFeedback
                        });
                        setStatusFeedback('');
                        alert('¡El estado del postulante se ha actualizado correctamente y se notificará en su consola!');
                      }}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5"
                    >
                      <Send className="w-3.5 h-3.5" /> Enviar Actualización de Proceso
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-gray-50 border border-dashed border-gray-200 rounded-2xl p-10 text-center text-gray-400 text-xs flex flex-col items-center justify-center gap-2 min-h-96" id="applicant-detail-placeholder">
                  <FileText className="w-10 h-10 text-gray-300 stroke-1" />
                  <p className="font-medium text-gray-500">Ningún candidato seleccionado</p>
                  <p className="max-w-xs leading-relaxed">Selecciona un postulante de la lista de tus vacantes para inspeccionar sus datos académicos de contacto, comparar sus habilidades técnicas y comunicarte con él.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ) : activeSubTab === 'post' ? (
        /* TAB 2: POST NEW VACANCY */
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm text-left max-w-3xl mx-auto" id="company-post-pane">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
            <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></span>
            Crear Nueva Convocatoria Laboral
          </h3>

          <form onSubmit={handleCreateJob} className="space-y-4" id="form-create-job">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Título de la Oferta *</label>
                <input
                  type="text"
                  required
                  placeholder="ej. Desarrollador React Senior"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Nombre de la Empresa *</label>
                <input
                  type="text"
                  required
                  placeholder="ej. TechNova Soluciones"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Sección: Validación de Comercio de la Empresa */}
              <div className="md:col-span-2 bg-slate-50 border border-gray-200 p-4 rounded-xl space-y-3 mt-1" id="company-commercial-trust-card">
                <div className="flex items-center gap-2 border-b border-gray-200 pb-2">
                  <ShieldCheck className="text-emerald-600 w-5 h-5" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Validación de Comercio de la Empresa</h4>
                    <p className="text-[10px] text-gray-400">Garantiza a los postulantes la legalidad y autenticidad de tu empresa.</p>
                  </div>
                </div>

                {companyVerified ? (
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-emerald-50/70 border border-emerald-200 p-3 rounded-lg text-xs" id="company-verified-pill">
                    <div className="text-left">
                      <span className="font-bold text-emerald-950 flex items-center gap-1">✓ Sello de Comercio Válido Autorizado</span>
                      <p className="text-[10px] text-emerald-850 mt-0.5">Entidad Certificada con ID Tributaria: <strong className="font-mono">{companyTaxId}</strong> / Registro: <strong className="font-mono">{companyCommercialRegistry}</strong></p>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetCompanyVerification}
                      className="px-2.5 py-1 bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 rounded-md text-[10px] font-semibold transition-colors shrink-0"
                    >
                      Editar Registro
                    </button>
                  </div>
                ) : isVerifyingCompany ? (
                  <div className="py-2.5 flex items-center gap-2 text-xs font-mono text-emerald-800" id="company-verifying-pill">
                    <RefreshCw className="w-4 h-4 text-emerald-600 animate-spin" />
                    <span className="animate-pulse">{companyVerificationStep}</span>
                  </div>
                ) : (
                  <div className="space-y-2 text-xs text-left" id="company-unverified-controls">
                    <p className="text-gray-500 text-[10.5px] leading-relaxed">
                      Para obtener el sello de <strong>Comercio Válido</strong> en sus ofertas publicadas, declare su NIT/RUT y número de Registro Mercantil de la Cámara de Comercio.
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pb-1">
                      <div>
                        <label className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">NIT / RUT / Tax ID *</label>
                        <input
                          type="text"
                          placeholder="ej. NIT 901.443.210-9"
                          value={companyTaxId}
                          onChange={(e) => setCompanyTaxId(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-gray-400 font-semibold uppercase tracking-wider mb-1">Cámara de Comercio / Registro Mercantil *</label>
                        <input
                          type="text"
                          placeholder="ej. CCB-2022-83291"
                          value={companyCommercialRegistry}
                          onChange={(e) => setCompanyCommercialRegistry(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleStartCompanyVerification}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-[10px] shadow-xs transition-colors"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Adjudicar Sello de Comercio Válido
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Modalidad de Jornada *</label>
                <select
                  value={jobType}
                  onChange={(e) => setJobType(e.target.value as JobType)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs bg-white focus:outline-none"
                >
                  <option value="Tiempo Completo">Tiempo Completo</option>
                  <option value="Medio Tiempo">Medio Tiempo</option>
                  <option value="Remoto">100% Remoto</option>
                  <option value="Híbrido">Formato Híbrido</option>
                  <option value="Temporal">Temporal / Contrato especial</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Ubicación física / Ciudad *</label>
                <input
                  type="text"
                  required
                  placeholder="ej. Medellín, Colombia"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Horas / Horario Laboral Ofrecido *</label>
                <input
                  type="text"
                  required
                  placeholder="ej. Lunes a Viernes de 8:00 AM a 5:00 PM y Sábados de 8 AM a 12 PM"
                  value={workingHours}
                  onChange={(e) => setWorkingHours(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Rango Salarial Prometido *</label>
                <input
                  type="text"
                  required
                  placeholder="ej. $4,000,000 - $6,000,000 COP"
                  value={salary}
                  onChange={(e) => setSalary(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Correo Electrónico de Contacto *</label>
                <input
                  type="email"
                  required
                  placeholder="talentos@empresa.com"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              {/* Sedes específicas / Múltiples ubicaciones reales del cargo */}
              <div className="md:col-span-2 bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-3" id="workplace-branches-editor">
                <div className="flex items-center gap-1.5 border-b border-gray-200 pb-2">
                  <MapPin className="text-emerald-600 w-4 h-4 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Direcciones / Sedes Específicas del Lugar de Trabajo</h4>
                    <p className="text-[10px] text-gray-400">¿Tiene múltiples oficinas o direcciones de desempeño? Agréguelas para que el candidato sepa con precisión a dónde acudir.</p>
                  </div>
                </div>

                <div className="flex gap-2" id="branch-post-entry-box">
                  <input
                    type="text"
                    placeholder="ej. Sede Poblado - Cra 43A #6-15, Medellín o Trabajo Remoto"
                    value={branchInput}
                    onChange={(e) => setBranchInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        if (branchInput.trim()) {
                          setWorkplaceLocations([...workplaceLocations, branchInput.trim()]);
                          setBranchInput('');
                        }
                      }
                    }}
                    className="flex-1 px-3 py-1.5 border border-gray-200 bg-white rounded-lg text-xs focus:outline-none focus:border-emerald-500 font-medium"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (branchInput.trim()) {
                        setWorkplaceLocations([...workplaceLocations, branchInput.trim()]);
                        setBranchInput('');
                      }
                    }}
                    className="px-4 py-1.5 bg-sky-600 hover:bg-sky-700 text-white font-semibold rounded-lg text-xs shrink-0 transition-colors"
                  >
                    Agregar Dirección
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5" id="branch-rendered-chips">
                  {workplaceLocations.length === 0 ? (
                    <span className="text-[11px] text-gray-400 font-medium italic">Ninguna sede específica agregada. Se mostrará por defecto la ciudad: "{location || 'Por especificar'}".</span>
                  ) : (
                    workplaceLocations.map((loc, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-white border border-gray-200 text-gray-700 text-[11px] font-medium rounded-lg shadow-3xs hover:bg-red-50 hover:border-red-100 group transition-all">
                        <MapPin className="w-3 h-3 text-emerald-600" />
                        <span>{loc}</span>
                        <button
                          type="button"
                          onClick={() => setWorkplaceLocations(workplaceLocations.filter((_, i) => i !== idx))}
                          className="text-gray-450 hover:text-red-650 font-bold text-xs"
                        >
                          ×
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Fotos de la Empresa / Instalaciones */}
              <div className="md:col-span-2 bg-slate-50 border border-slate-200/60 p-4 rounded-xl space-y-4" id="company-photos-editor">
                <div className="flex items-center gap-1.5 border-b border-gray-200 pb-2">
                  <Camera className="text-emerald-600 w-4 h-4 shrink-0" />
                  <div>
                    <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider">Fotos de las Oficinas / Instalaciones de la Empresa</h4>
                    <p className="text-[10px] text-gray-400">Permite que los talentos vean la infraestructura y el ambiente laboral de tu organización.</p>
                  </div>
                </div>

                {/* Seleccionar presets preestablecidos */}
                <div>
                  <span className="text-[10.5px] font-bold text-gray-650 block mb-1.5 uppercase tracking-wide">Selecciona fotos de muestra:</span>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-2.5">
                    {PRESET_COMPANY_PHOTOS.map((preset, idx) => {
                      const isSelected = selectedPhotos.includes(preset.url);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            if (isSelected) {
                              setSelectedPhotos(selectedPhotos.filter(p => p !== preset.url));
                            } else {
                              setSelectedPhotos([...selectedPhotos, preset.url]);
                            }
                          }}
                          className={`relative rounded-xl overflow-hidden aspect-video border-2 text-left transition-all group ${
                            isSelected ? 'border-emerald-500 ring-2 ring-emerald-100' : 'border-gray-200 hover:border-gray-300'
                          }`}
                        >
                          <img
                            src={preset.url}
                            alt={preset.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-black/50 p-1 text-center">
                            <span className="text-[8px] text-white font-bold block truncate">{preset.label}</span>
                          </div>
                          {isSelected && (
                            <div className="absolute top-1 right-1 bg-emerald-500 text-white rounded-full p-0.5">
                              <Check className="w-2.5 h-2.5" />
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Drag and drop / Click mock upload */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  <div>
                    <span className="text-[10.5px] font-bold text-gray-650 block mb-1.5 uppercase tracking-wide">Opción A: Subir de tu galería (Arrastra y suelta)</span>
                    <div 
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        const randomWorkspaces = [
                          'https://images.unsplash.com/photo-1497215842964-222b430db214?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=400&q=80'
                        ];
                        const randomImg = randomWorkspaces[Math.floor(Math.random() * randomWorkspaces.length)];
                        setSelectedPhotos([...selectedPhotos, randomImg]);
                        alert('¡Imagen "foto_instalacion.png" cargada de manera exitosa en el borrador!');
                      }}
                      onClick={() => {
                        const randomWorkspaces = [
                          'https://images.unsplash.com/photo-1497215842964-222b430db214?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=400&q=80',
                          'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=400&q=80'
                        ];
                        const randomImg = randomWorkspaces[Math.floor(Math.random() * randomWorkspaces.length)];
                        setSelectedPhotos([...selectedPhotos, randomImg]);
                        alert('¡Imagen cargada exitosamente!');
                      }}
                      className="border-2 border-dashed border-gray-200 hover:border-emerald-300 rounded-xl bg-white p-4 text-center cursor-pointer transition-colors flex flex-col items-center justify-center gap-1.5 h-[84px]"
                    >
                      <Image className="w-5 h-5 text-gray-400" />
                      <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Arrastra o haz clic para subir fotos</span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10.5px] font-bold text-gray-650 block mb-1.5 uppercase tracking-wide">Opción B: Pegar enlace web de imagen</span>
                    <div className="flex gap-2">
                      <input
                        type="url"
                        placeholder="https://ejemplo.com/mifoto.jpg"
                        value={customPhotoUrl}
                        onChange={(e) => setCustomPhotoUrl(e.target.value)}
                        className="flex-1 px-3 py-1.5 border border-gray-200 bg-white rounded-lg text-xs focus:outline-none focus:border-emerald-500 font-medium"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          if (customPhotoUrl.trim()) {
                            setSelectedPhotos([...selectedPhotos, customPhotoUrl.trim()]);
                            setCustomPhotoUrl('');
                          }
                        }}
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg text-xs shrink-0 transition-colors"
                      >
                        Agregar Enlace
                      </button>
                    </div>
                    <span className="text-[9px] text-gray-450 mt-1 block">Ingresa una dirección de internet (URL) directa de la fotografía de tu empresa.</span>
                  </div>
                </div>

                {/* Lista de fotos seleccionadas */}
                <div className="bg-white border border-gray-150 p-2.5 rounded-xl">
                  <span className="text-[10px] text-gray-450 block mb-2 font-bold uppercase tracking-wider">Fotos activas para esta vacante ({selectedPhotos.length}):</span>
                  {selectedPhotos.length === 0 ? (
                    <span className="text-[10.5px] text-gray-400 font-medium italic block py-1">Ninguna foto seleccionada aún. Se recomienda agregar al menos una.</span>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {selectedPhotos.map((url, idx) => (
                        <div key={idx} className="relative w-16 h-12 rounded-lg overflow-hidden border border-gray-200 group">
                          <img
                            src={url}
                            alt="Seleccionada"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={() => setSelectedPhotos(selectedPhotos.filter((_, i) => i !== idx))}
                            className="absolute top-0.5 right-0.5 bg-red-600 hover:bg-red-700 text-white text-[9px] font-bold rounded-full w-4 h-4 flex items-center justify-center transition-colors"
                            title="Remover"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Descripción de Funciones del Puesto *</label>
              <textarea
                required
                rows={4}
                placeholder="Describe a los postulantes las funciones de la vacante, cultura de la empresa y los beneficios de incorporarse al equipo de trabajo..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-xl text-xs focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            {/* Managed requirements skills */}
            <div className="border-t border-gray-100 pt-3">
              <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Habilidades Solicitadas obligatorias (Para coincidencia de perfil)</label>
              
              <div className="flex gap-2 mb-2" id="new-req-input-bar">
                <input
                  type="text"
                  placeholder="ej. SQL, Django, Liderazgo de equipos..."
                  value={reqInput}
                  onChange={(e) => setReqInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddRequirement(e);
                    }
                  }}
                  className="flex-1 px-3 py-1.5 border border-gray-200 rounded-lg text-xs"
                />
                
                <button
                  type="button"
                  id="btn-add-req"
                  onClick={(e) => handleAddRequirement(e)}
                  className="px-4 py-1.5 bg-gray-100 border border-gray-200 hover:bg-emerald-50 hover:text-emerald-800 text-gray-700 font-semibold rounded-lg text-xs"
                >
                  Agregar
                </button>
              </div>

              <div className="flex flex-wrap gap-1.5" id="company-req-tags-current">
                {requirements.map((req, index) => (
                  <span
                    key={req}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-100"
                  >
                    {req}
                    <button
                      type="button"
                      onClick={() => handleRemoveRequirement(index)}
                      className="hover:text-red-600 font-bold shrink-0 ml-1"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-end gap-2 border-t border-gray-100 text-xs">
              <button
                type="button"
                id="btn-clear-form-post"
                onClick={() => {
                  setTitle('');
                  setLocation('');
                  setSalary('');
                  setDescription('');
                  setActiveSubTab('listings');
                }}
                className="px-4 py-2 text-gray-500 hover:bg-gray-100 rounded-xl"
              >
                Cancelar
              </button>

              <button
                type="submit"
                id="btn-submit-post"
                className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-sm transition-colors"
              >
                Publicar Vacante Ahora
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* TAB 3: GLOBAL TALENT HUNT */
        <div className="space-y-6" id="company-talent-pane">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 leading-tight">Buscador y Monitor de Talento</h3>
            <p className="text-xs text-gray-500 mt-1">
              Filtra y explora los postulantes registrados en la plataforma. Puedes contactarlos directamente por correo o teléfono.
            </p>
          </div>

          <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm flex items-center gap-2" id="talent-search-bar">
            <Search className="text-gray-400 w-4 h-4 shrink-0" />
            <input
              type="text"
              placeholder="Filtre currículum por habilidad requerida (ej. React, Figma, SEO, Scrum)..."
              value={talentSearchSkill}
              onChange={(e) => setTalentSearchSkill(e.target.value)}
              className="w-full border-none bg-transparent outline-none text-xs md:text-sm text-gray-800 focus:ring-0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="talent-cards-grid">
            {filteredCandidates.length === 0 ? (
              <div className="col-span-1 md:col-span-2 bg-white border border-gray-100 rounded-2xl p-8 text-center text-gray-500">
                Reserva de candidatos vacía para el criterio de búsqueda solicitado.
              </div>
            ) : (
              filteredCandidates.map((cand) => (
                <div key={cand.id} id={`talent-card-${cand.id}`} className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-all text-left space-y-4">
                  <div>
                    <h4 className="font-bold text-gray-900 text-base flex flex-wrap items-center gap-1.5">
                      {cand.name}
                      {cand.isVerified && (
                        <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-200" title="Identidad Validada Nacional">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          ID Real Verificado
                        </span>
                      )}
                    </h4>
                    <p className="text-xs font-semibold text-emerald-700">{cand.title}</p>
                    
                    {/* Edad y Género del talento */}
                    <div className="flex gap-2.5 text-[10px] bg-emerald-50/50 border border-emerald-100/50 px-2 py-1 rounded-lg text-slate-750 font-medium mt-1 leading-normal max-w-max">
                      <div><span className="text-slate-400 font-extrabold uppercase text-[9px]">Edad:</span> <strong className="text-slate-900">{cand.age ? `${cand.age} años` : 'N/A'}</strong></div>
                      <div className="text-slate-300">|</div>
                      <div><span className="text-slate-400 font-extrabold uppercase text-[9px]">Género:</span> <strong className="text-slate-900">{cand.gender || 'No ind.'}</strong></div>
                    </div>

                    {cand.isVerified && (
                      <div className="text-[10px] bg-slate-100/70 border border-slate-200/50 text-gray-500 px-2 py-0.5 rounded-md mt-1.5 font-mono inline-block">
                        Doc: {cand.verificationType} | {cand.verificationDocNumber}
                      </div>
                    )}
                    <p className="text-xs text-gray-400 mt-1.5 inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" /> {cand.location}
                    </p>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed max-h-16 overflow-hidden line-clamp-3">
                    {cand.bio}
                  </p>

                  {/* Estudios de Alta Precisión */}
                  {cand.education && cand.education.length > 0 && (
                    <div className="bg-slate-50 border border-slate-100/80 p-2.5 rounded-xl text-xs space-y-1.5 text-slate-700" id="cand-edu-summary">
                      <span className="block font-bold text-[8.5px] uppercase text-slate-400 tracking-wider">Estudios Registrados</span>
                      <div className="space-y-1 divide-y divide-slate-150/40">
                        {cand.education.slice(0, 2).map((edu) => (
                          <div key={edu.id} className="pt-1.5 first:pt-0">
                            <span className="font-bold text-gray-900">{edu.degree}</span>
                            <div className="text-[10px] text-slate-500 font-medium">{edu.school} | <span className="text-emerald-700 font-bold">{edu.status || 'Graduado'}</span></div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1" id="talent-skills-tags">
                    {cand.skills.map((skill) => (
                      <span key={skill} className="text-[10px] bg-gray-55 border border-gray-150 text-gray-600 px-2 py-0.5 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="border-t border-gray-50 pt-3 flex flex-wrap gap-3 text-xs text-gray-600">
                    <a href={`mailto:${cand.email}`} className="flex items-center gap-1 text-emerald-700 hover:underline">
                      <Mail className="w-3.5 h-3.5" /> Correo
                    </a>
                    <a href={`tel:${cand.phone}`} className="flex items-center gap-1 text-emerald-700 hover:underline">
                      <Phone className="w-3.5 h-3.5" /> Llamar
                    </a>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
