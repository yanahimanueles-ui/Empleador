/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { JobOffer, CandidateProfile, JobApplication, JobType } from '../types';
import { 
  Search, MapPin, Briefcase, Calendar, DollarSign, 
  Sparkles, CheckCircle, FileCheck, ArrowRight, X, Info,
  ShieldCheck, Fingerprint, Clock, Camera, Image
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface JobSearchProps {
  jobs: JobOffer[];
  candidateProfile: CandidateProfile;
  applications: JobApplication[];
  onApply: (job: JobOffer) => void;
  // Let's add view toggle support if they want to jump straight to applications
  currentTab: 'search' | 'my-applications';
  setCurrentTab: (tab: 'search' | 'my-applications') => void;
}

export function JobSearch({ 
  jobs, 
  candidateProfile, 
  applications, 
  onApply,
  currentTab,
  setCurrentTab
}: JobSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('Todos');
  const [selectedLocation, setSelectedLocation] = useState<string>('Todas');
  const [selectedJob, setSelectedJob] = useState<JobOffer | null>(null);
  const [activePhotoByJob, setActivePhotoByJob] = useState<Record<string, string>>({});

  // Extract unique locations from jobs list
  const locations = useMemo(() => {
    const list = new Set<string>();
    jobs.forEach(j => {
      // Get country or city part (usually first part or simple split)
      const cleanLoc = j.location.split(',')[0].split('(')[0].trim();
      list.add(cleanLoc);
    });
    return ['Todas', ...Array.from(list)];
  }, [jobs]);

  // Compatibility score computer
  const computeMatchScore = (job: JobOffer) => {
    if (!candidateProfile.skills || candidateProfile.skills.length === 0) return 0;
    const requirements = job.requirements.map(r => r.toLowerCase());
    const candidateSkills = candidateProfile.skills.map(s => s.toLowerCase());
    
    let matched = 0;
    requirements.forEach(req => {
      if (candidateSkills.some(cs => cs.includes(req) || req.includes(cs))) {
        matched += 1;
      }
    });

    return Math.round((matched / Math.max(requirements.length, 1)) * 100);
  };

  // Filtered jobs list
  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const matchSearch = 
        job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        job.requirements.some(r => r.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchType = selectedType === 'Todos' || job.type === selectedType;
      const matchLoc = selectedLocation === 'Todas' || job.location.includes(selectedLocation);

      return matchSearch && matchType && matchLoc;
    });
  }, [jobs, searchTerm, selectedType, selectedLocation]);

  // Check if candidate already applied to a specific job
  const hasApplied = (jobId: string) => {
    return applications.some(app => app.jobId === jobId);
  };

  const getApplicationStatus = (jobId: string) => {
    const app = applications.find(a => a.jobId === jobId);
    return app ? app.status : null;
  };

  return (
    <div className="w-full max-w-5xl mx-auto" id="job-search-panel">
      {/* Search Toggle buttons */}
      <div className="flex border-b border-gray-100 mb-6" id="job-hub-nav">
        <button
          id="btn-subtab-search"
          onClick={() => setCurrentTab('search')}
          className={`px-5 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-1.5 ${
            currentTab === 'search'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <Briefcase className="w-4 h-4" /> Buscar Ofertas de Empleo
        </button>
        <button
          id="btn-subtab-applications"
          onClick={() => setCurrentTab('my-applications')}
          className={`px-5 py-3 font-medium text-sm border-b-2 transition-colors flex items-center gap-2 ${
            currentTab === 'my-applications'
              ? 'border-emerald-600 text-emerald-800'
              : 'border-transparent text-gray-400 hover:text-gray-600'
          }`}
        >
          <FileCheck className="w-4 h-4" /> Mis Postulaciones
          {applications.length > 0 && (
            <span className="bg-emerald-100 text-emerald-800 text-xs px-2 py-0.5 rounded-full font-bold">
              {applications.length}
            </span>
          )}
        </button>
      </div>

      {currentTab === 'search' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="jobs-layout-grid">
          {/* Filter Toolbar left & feed */}
          <div className="lg:col-span-7 space-y-4" id="jobs-main-feed">
            {/* Search Bar / Filters */}
            <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3" id="filters-card">
              <div className="relative">
                <Search className="absolute left-3.5 top-3 h-4 w-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Buscar cargo, palabra clave o empresa..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200/50 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>

              <div className="flex flex-wrap gap-2 text-xs" id="quick-dropdowns">
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-600 text-xs focus:outline-none"
                >
                  <option value="Todos">Todas las Jornadas</option>
                  <option value="Tiempo Completo">Tiempo Completo</option>
                  <option value="Medio Tiempo">Medio Tiempo</option>
                  <option value="Remoto">100% Remoto</option>
                  <option value="Híbrido">Formato Híbrido</option>
                  <option value="Temporal">Temporal / Contrato</option>
                </select>

                <select
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-gray-200 rounded-lg text-gray-600 text-xs focus:outline-none"
                >
                  {locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc === 'Todas' ? 'Cualquier Ubicación' : loc}
                    </option>
                  ))}
                </select>

                {searchTerm || selectedType !== 'Todos' || selectedLocation !== 'Todas' ? (
                  <button
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedType('Todos');
                      setSelectedLocation('Todas');
                    }}
                    className="text-emerald-700 hover:underline inline-flex items-center text-xs ml-auto"
                  >
                    Restablecer
                  </button>
                ) : null}
              </div>
            </div>

            {/* Jobs counter */}
            <p className="text-gray-400 text-xs pl-1">
              Se encontraron {filteredJobs.length} ofertas disponibles para tu perfil.
            </p>

            {/* Jobs feed */}
            {filteredJobs.length === 0 ? (
              <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center" id="jobs-empty-state">
                <p className="text-gray-500 font-medium text-sm">No encontramos vacantes que coincidan con la búsqueda.</p>
                <p className="text-gray-400 text-xs mt-1">Intenta ajustando los filtros de jornada o búsqueda de texto.</p>
              </div>
            ) : (
              <div className="space-y-3" id="job-offers-list">
                {filteredJobs.map((offer) => {
                  const score = computeMatchScore(offer);
                  const isCurrent = selectedJob?.id === offer.id;
                  const candidateApplied = hasApplied(offer.id);

                  return (
                    <div
                      key={offer.id}
                      id={`offer-${offer.id}`}
                      onClick={() => setSelectedJob(offer)}
                      className={`cursor-pointer bg-white border rounded-2xl p-5 hover:shadow-md transition-all duration-200 text-left relative ${
                        isCurrent 
                          ? 'border-emerald-500 ring-2 ring-emerald-50' 
                          : 'border-gray-100/80 hover:border-gray-200'
                      }`}
                    >
                      {/* Highly responsive layout */}
                      <div className="flex justify-between items-start gap-3">
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded uppercase">
                            {offer.type}
                          </span>
                          <h4 className="text-base font-bold text-gray-900 leading-tight mt-1">{offer.title}</h4>
                          <p className="text-xs text-gray-600 font-medium flex items-center flex-wrap gap-1 md:gap-1.5 mt-0.5" id={`offer-company-${offer.id}`}>
                            <span>{offer.companyName}</span>
                            {offer.companyVerified && (
                              <span className="inline-flex items-center gap-0.5 bg-emerald-50 text-emerald-800 text-[9px] font-extrabold px-1.5 py-0.2 rounded border border-emerald-200" title="Empresa Validada Comercial">
                                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                                Comercio Válido
                              </span>
                            )}
                          </p>
                        </div>

                        {/* Automatic Compatibility Matcher */}
                        <div className="text-right shrink-0">
                          {score >= 70 ? (
                            <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 text-[10px] md:text-xs font-bold px-2 py-1 rounded-full border border-emerald-200">
                              <Sparkles className="w-3 h-3 text-emerald-700" />
                              {score}% de Coincidencia
                            </span>
                          ) : score >= 40 ? (
                            <span className="bg-amber-100 text-amber-800 text-[10px] md:text-xs font-bold px-2 py-1 rounded-full border border-amber-200">
                              {score}% Compatible
                            </span>
                          ) : (
                            <span className="bg-gray-100 text-gray-600 text-[10px] md:text-xs font-bold px-2 py-1 rounded-full">
                              {score}% Compatible
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-[11px] text-gray-500 mt-4 border-t border-gray-50 pt-3">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-gray-400" /> <span className="font-semibold">{offer.location}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <DollarSign className="w-3.5 h-3.5 text-gray-400" /> {offer.salary}
                        </span>
                        {offer.workingHours && (
                          <span className="flex items-center gap-1 text-slate-600 bg-slate-100/60 px-2 py-0.5 rounded border border-slate-200/30">
                            <Clock className="w-3 h-3 text-emerald-650 shrink-0" />
                            <span>{offer.workingHours}</span>
                          </span>
                        )}
                      </div>

                      {/* Sedes o sucursales físicas disponibles */}
                      {offer.workplaceLocations && offer.workplaceLocations.length > 0 && (
                        <div className="mt-2.5 pt-2 border-t border-dashed border-gray-100 text-[10px]">
                          <span className="font-bold text-gray-400 block mb-1 uppercase tracking-wider text-[8.5px]">Sedes / Lugares de Trabajo:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {offer.workplaceLocations.map((loc, idx) => (
                              <span key={idx} className="bg-slate-50 text-gray-700 border border-slate-200/50 px-2 py-0.5 rounded-md flex items-center gap-1 font-medium shadow-3xs">
                                <span className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></span>
                                {loc}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Requirement tags list */}
                      <div className="flex flex-wrap gap-1 mt-3">
                        {offer.requirements.slice(0, 3).map(req => {
                          const hasSkill = candidateProfile.skills.some(
                            cs => cs.toLowerCase().includes(req.toLowerCase())
                          );
                          return (
                            <span 
                              key={req} 
                              className={`text-[10px] px-2 py-0.5 rounded-md border ${
                                hasSkill 
                                  ? 'bg-emerald-50/50 text-emerald-800 border-emerald-100 font-medium' 
                                  : 'bg-gray-50 text-gray-500 border-gray-100'
                              }`}
                            >
                              {hasSkill ? '✓ ' : ''}{req}
                            </span>
                          );
                        })}
                        {offer.requirements.length > 3 && (
                          <span className="text-[9px] text-gray-400 self-center pl-1">
                            +{offer.requirements.length - 3} más
                          </span>
                        )}
                      </div>

                      {/* Applied stamp */}
                      {candidateApplied && (
                        <div className="absolute bottom-3 right-4 flex items-center gap-1 text-emerald-600 text-xs font-bold bg-white px-2 py-0.5 rounded shadow-sm border border-emerald-100">
                          <CheckCircle className="w-3.5 h-3.5" /> Postulado
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: Interactive Job Detail view & direct application flow */}
          <div className="lg:col-span-12 xl:col-span-5 lg:sticky lg:top-4 h-fit" id="job-detail-sidebar">
            <AnimatePresence mode="wait">
              {selectedJob ? (
                <motion.div
                  id="expanded-job-view"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden text-left"
                >
                  <div className="p-6 border-b border-gray-100 relative bg-linear-to-b from-gray-50 to-white">
                    <button
                      onClick={() => setSelectedJob(null)}
                      className="absolute right-4 top-4 text-gray-400 hover:text-gray-900 hover:bg-gray-100 p-1 rounded-full transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                    
                    <span className="text-xs font-bold text-emerald-800 bg-emerald-100 border border-emerald-200 px-2.5 py-1 rounded">
                      {selectedJob.type}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-3">{selectedJob.title}</h3>
                    <p className="text-sm font-medium text-gray-600 mt-1 flex items-center flex-wrap gap-1.5">
                      <span>{selectedJob.companyName}</span>
                      {selectedJob.companyVerified && (
                        <span className="inline-flex items-center gap-0.5 bg-emerald-100 text-emerald-800 text-[10px] font-extrabold px-2 py-0.5 rounded-md border border-emerald-200">
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                          Comercio Válido
                        </span>
                      )}
                    </p>

                    {selectedJob.companyVerified && (
                      <div className="bg-emerald-50/50 border border-emerald-150 p-3.5 rounded-xl text-xs text-emerald-950 mt-3 space-y-1 animate-fadeIn" id="job-detail-commercial-validity">
                        <div className="font-bold text-emerald-900 flex items-center gap-1 text-[11px] uppercase tracking-wide">
                          <ShieldCheck className="w-4 h-4 text-emerald-600" /> Registro Mercantil Corroborado
                        </div>
                        <p className="text-[10.5px] text-emerald-850/90 leading-relaxed text-left">
                          Esta empresa cuenta con Personería Jurídica activa certificada por el Registro del Comercio de la Cámara de Comercio correspondiente.
                        </p>
                        <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500 font-mono mt-1.5 pt-1.5 border-t border-emerald-100/50">
                          <div><span className="text-gray-400">ID Tributario:</span> {selectedJob.companyTaxId || 'NIT 901.884.221-3'}</div>
                          <div><span className="text-gray-400">Reg Mercantil:</span> {selectedJob.companyCommercialRegistry || 'CCB-2022-88741'}</div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs text-gray-600 bg-white p-3 rounded-xl border border-gray-100">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Ubicación General</span>
                        <span className="font-semibold inline-flex items-center gap-1 text-gray-800 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-emerald-600" /> {selectedJob.location}
                        </span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Compensación Ofrecida</span>
                        <span className="font-semibold inline-flex items-center gap-1 text-gray-800 mt-0.5">
                          <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> {selectedJob.salary}
                        </span>
                      </div>
                      {selectedJob.workingHours && (
                        <div className="sm:col-span-2 border-t border-gray-50 pt-2.5 mt-1">
                          <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider">Jornada y Horas Laborales</span>
                          <span className="font-medium inline-flex items-center gap-1.5 text-slate-800 mt-1 bg-slate-50 border border-slate-100 px-2.5 py-1.5 rounded-lg">
                            <Clock className="w-3.5 h-3.5 text-emerald-600" /> {selectedJob.workingHours}
                          </span>
                        </div>
                      )}
                      {selectedJob.workplaceLocations && selectedJob.workplaceLocations.length > 0 && (
                        <div className="sm:col-span-2 border-t border-gray-50 pt-2.5">
                          <span className="text-[10px] text-gray-400 block font-bold uppercase tracking-wider mb-1">Direcciones del Lugar de Trabajo (Sedes)</span>
                          <div className="flex flex-col gap-1.5 mt-1">
                            {selectedJob.workplaceLocations.map((loc, idx) => (
                              <div key={idx} className="bg-emerald-50/50 border border-emerald-150 px-2.5 py-1.5 rounded-lg flex items-center gap-2 text-[11px] text-emerald-950 font-medium leading-tight">
                                <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full shrink-0"></span>
                                <span>{loc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Galería / Fotos de la Empresa */}
                    {selectedJob.companyPhotos && selectedJob.companyPhotos.length > 0 && (
                      <div className="bg-slate-50 border border-gray-150 p-4 rounded-2xl space-y-3" id="company-detail-photos-carousel">
                        <div className="flex items-center gap-1.5 border-b border-gray-100 pb-1.5 animate-fadeIn">
                          <Camera className="w-4 h-4 text-emerald-600 shrink-0" />
                          <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Fotos de las Instalaciones y Oficinas</h4>
                        </div>
                        
                        {/* Gran foto activa */}
                        <div className="relative rounded-xl overflow-hidden aspect-video border border-gray-200 bg-gray-100 shadow-2xs">
                          <img
                            src={activePhotoByJob[selectedJob.id] || selectedJob.companyPhotos[0]}
                            alt="Foto Corporativa"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent p-2 md:p-3 text-left">
                            <span className="text-[10.5px] text-white font-medium leading-tight block">
                              Espacio real de desempeño en {selectedJob.companyName}
                            </span>
                          </div>
                        </div>

                        {/* Fila de miniaturas seleccionables */}
                        {selectedJob.companyPhotos.length > 1 && (
                          <div className="flex gap-2 overflow-x-auto py-1 scrollbar-none">
                            {selectedJob.companyPhotos.map((photo, pIdx) => {
                              const isActive = (activePhotoByJob[selectedJob.id] || selectedJob.companyPhotos![0]) === photo;
                              return (
                                <button
                                  key={pIdx}
                                  type="button"
                                  onClick={() => setActivePhotoByJob({ ...activePhotoByJob, [selectedJob.id]: photo })}
                                  className={`relative w-16 md:w-20 aspect-video rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
                                    isActive ? 'border-emerald-500 scale-95 ring-2 ring-emerald-100' : 'border-gray-200 hover:border-gray-300'
                                  }`}
                                >
                                  <img
                                    src={photo}
                                    alt={`Miniatura ${pIdx + 1}`}
                                    referrerPolicy="no-referrer"
                                    className="w-full h-full object-cover"
                                  />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    )}

                    {/* General Description */}
                    <div>
                      <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Descripción del Cargo</h4>
                      <p className="text-xs md:text-sm text-gray-600 leading-relaxed text-left whitespace-pre-wrap">
                        {selectedJob.description}
                      </p>
                    </div>

                    {/* Requirements comparison progress */}
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Requisitos Técnicos</h4>
                        <span className="text-xs text-emerald-700 font-semibold">{computeMatchScore(selectedJob)}% Match</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mb-2">
                        Compara las habilidades solicitadas con tu currículum actual:
                      </p>
                      <div className="flex flex-wrap gap-1.5" id="detail-requirements-list">
                        {selectedJob.requirements.map(req => {
                          const matches = candidateProfile.skills.some(
                            cs => cs.toLowerCase().includes(req.toLowerCase())
                          );
                          return (
                            <span
                              key={req}
                              className={`text-xs px-2.5 py-1 rounded-lg border flex items-center gap-1 font-medium ${
                                matches
                                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                                  : 'bg-red-50/50 text-gray-500 border-gray-100 line-through decoration-gray-300'
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${matches ? 'bg-emerald-500' : 'bg-gray-300'}`}></span>
                              {req}
                            </span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Quick validation check */}
                    <div className="bg-gray-50 p-4 rounded-xl border border-gray-100" id="cv-quick-check">
                      <div className="flex gap-2.5">
                        <Info className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <div className="text-xs text-gray-600">
                          <p className="font-semibold text-gray-900">Se postula como:</p>
                          <p className="mt-0.5">{candidateProfile.name || 'Sin nombre cargado (Edítalo en el menú CV)'}</p>
                          <p className="text-gray-400 mt-0.5">{candidateProfile.title || 'Perfil técnico en blanco'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Action buttons */}
                    <div>
                      {hasApplied(selectedJob.id) ? (
                        <div className="w-full bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-center" id="already-applied-container">
                          <p className="text-emerald-800 text-xs font-bold flex items-center justify-center gap-1.5">
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                            ¡Te has postulado con éxito a esta oferta!
                          </p>
                          <span className="text-[11px] text-gray-400 block mt-1">
                            Estado actual: <strong className="text-emerald-700 capitalize">{getApplicationStatus(selectedJob.id)}</strong>
                          </span>
                        </div>
                      ) : (
                        <button
                          id="btn-apply-job"
                          onClick={() => onApply(selectedJob)}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl transition-colors shadow-sm text-center flex items-center justify-center gap-2 text-sm"
                        >
                          Enviar mi Currículum Ahora <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                      <p className="text-[10px] text-gray-400 text-center mt-2.5">
                        Al postularte, la empresa recibirá tu CV completo, contacto y análisis de habilidades de inmediato.
                      </p>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="bg-gray-50/60 border border-dashed border-gray-200 rounded-2xl p-12 text-center text-gray-400/80 text-sm hidden lg:flex flex-col items-center justify-center gap-2 min-h-96" id="job-detail-placeholder">
                  <Briefcase className="w-12 h-12 text-gray-300 stroke-1" />
                  <p className="font-medium text-gray-500">Inspecciona los detalles de una oferta</p>
                  <p className="text-xs max-w-xs leading-relaxed">Haz clic sobre cualquier tarjeta de la lista izquierda para ver requisitos de contratación profunda y enviar tu currículum de manera directa y segura.</p>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        /* MY APPLICATIONS TAB */
        <div className="space-y-4" id="applications-hub">
          <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5 mb-4" id="my-apps-instruction">
            <h4 className="text-sm font-semibold text-emerald-950 flex items-center gap-1.5 mb-1">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              Seguimiento de Candidaturas Seguro
            </h4>
            <p className="text-xs text-emerald-900/80 leading-relaxed">
              En esta sección, como postulante puedes revisar el avance de tus hojas de vida entregadas. El portal encripta tus datos personales y solo los comparte directamente con el reclutador asignado.
            </p>
          </div>

          {applications.length === 0 ? (
            <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center" id="my-apps-empty">
              <p className="text-gray-500 font-medium text-sm">Aún no te has postulado a ninguna vacante de empleo.</p>
              <button
                id="btn-jump-to-search"
                onClick={() => setCurrentTab('search')}
                className="mt-4 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl"
              >
                Explorar Ofertas de Trabajo
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="applications-feed-list">
              {applications.map((app) => {
                const statusColors = {
                  'Postulado': 'bg-blue-50 text-blue-800 border-blue-100',
                  'En Revisión': 'bg-amber-50 text-amber-800 border-amber-100',
                  'Contactado': 'bg-purple-50 text-purple-800 border-purple-100',
                  'Aceptado': 'bg-emerald-50 text-emerald-800 border-emerald-100',
                  'Rechazado': 'bg-red-50 text-red-800 border-red-100'
                };

                return (
                  <div key={app.id} id={`app-card-${app.id}`} className="bg-white border border-gray-100 rounded-2xl p-5 hover:shadow-sm transition-all text-left space-y-3">
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm leading-snug">{app.jobTitle}</h4>
                        <p className="text-xs text-emerald-700 font-medium">{app.companyName}</p>
                      </div>
                      
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${statusColors[app.status]}`}>
                        {app.status}
                      </span>
                    </div>

                    <div className="bg-gray-50 p-2.5 rounded-xl text-[10px] text-gray-500 space-y-1">
                      <div>Fecha de Envío: <strong className="text-gray-700 font-medium">{app.appliedAt}</strong></div>
                      <div>Formato de postulante: <span className="font-medium text-gray-700">{app.candidateTitle}</span></div>
                    </div>

                    {app.feedback && (
                      <div className="bg-emerald-50/50 border border-emerald-100/50 p-3 rounded-xl text-xs text-emerald-950">
                        <p className="font-semibold text-[10px] uppercase text-emerald-800 uppercase tracking-wide">Mensaje de la Empresa:</p>
                        <p className="mt-0.5 font-normal leading-relaxed">{app.feedback}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
