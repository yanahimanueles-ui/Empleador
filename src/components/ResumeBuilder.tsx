/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CandidateProfile, ExperienceItem, EducationItem } from '../types';
import { RECOMMENDED_SKILLS } from '../initialData';
import { 
  User, Mail, Phone, MapPin, Briefcase, GraduationCap, 
  Plus, Trash2, Award, Sparkles, FileText, Check, AlertCircle,
  ShieldCheck, Fingerprint, UserCheck, RefreshCw, Calendar
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ResumeBuilderProps {
  profile: CandidateProfile;
  onSave: (updatedProfile: CandidateProfile) => void;
}

export function ResumeBuilder({ profile, onSave }: ResumeBuilderProps) {
  const [activeTab, setActiveTab] = useState<'edit' | 'preview'>('edit');
  
  // Local form states
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState(profile.email);
  const [phone, setPhone] = useState(profile.phone);
  const [location, setLocation] = useState(profile.location);
  const [title, setTitle] = useState(profile.title);
  const [bio, setBio] = useState(profile.bio);
  const [age, setAge] = useState(profile.age ? String(profile.age) : '');
  const [gender, setGender] = useState(profile.gender || '');

  // Verification states
  const [isVerified, setIsVerified] = useState(profile.isVerified || false);
  const [verificationType, setVerificationType] = useState(profile.verificationType || 'Cédula de Ciudadanía');
  const [verificationDocNumber, setVerificationDocNumber] = useState(profile.verificationDocNumber || '');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStep, setVerificationStep] = useState('');
  
  // Custom skills state
  const [skills, setSkills] = useState<string[]>(profile.skills);
  const [newSkill, setNewSkill] = useState('');
  const [skillLevel, setSkillLevel] = useState('Intermedio');
  const [skillYears, setSkillYears] = useState('1-2 años');
  
  // Experience list state
  const [experience, setExperience] = useState<ExperienceItem[]>(profile.experience);
  // Temporary experience form state
  const [expCompany, setExpCompany] = useState('');
  const [expPosition, setExpPosition] = useState('');
  const [expStart, setExpStart] = useState('');
  const [expEnd, setExpEnd] = useState('');
  const [expDesc, setExpDesc] = useState('');
  const [showExpForm, setShowExpForm] = useState(false);

  // Education list state
  const [education, setEducation] = useState<EducationItem[]>(profile.education);
  // Temporary education form state
  const [eduSchool, setEduSchool] = useState('');
  const [eduDegree, setEduDegree] = useState('');
  const [eduYear, setEduYear] = useState('');
  const [eduStatus, setEduStatus] = useState('Graduado');
  const [eduType, setEduType] = useState('Universitaria');
  const [eduDesc, setEduDesc] = useState('');
  const [showEduForm, setShowEduForm] = useState(false);

  const [notification, setNotification] = useState<string | null>(null);

  const triggerNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleAddSkill = (skillName: string) => {
    const nameOnly = skillName.trim();
    if (!nameOnly) return;
    
    // We compose a description indicating level and experience range
    const formattedSkill = `${nameOnly} (${skillLevel} — ${skillYears})`;
    
    if (!skills.some(s => s.toLowerCase() === formattedSkill.toLowerCase() || s.toLowerCase() === nameOnly.toLowerCase())) {
      const updated = [...skills, formattedSkill];
      setSkills(updated);
      setNewSkill('');
      
      // Auto-save changes back
      onSave({
        ...profile,
        name, email, phone, location, title, bio,
        age: age ? Number(age) : undefined,
        gender: gender || undefined,
        skills: updated, experience, education,
        isVerified, verificationType, verificationDocNumber
      });
    } else {
      triggerNotification('Esa habilidad ya está agregada en tu perfil.');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    const updated = skills.filter(s => s !== skillToRemove);
    setSkills(updated);
    
    onSave({
      ...profile,
      name, email, phone, location, title, bio,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      skills: updated, experience, education,
      isVerified, verificationType, verificationDocNumber
    });
  };

  const handleAddExperience = (e: React.FormEvent) => {
    e.preventDefault();
    if (!expCompany || !expPosition || !expStart) {
      alert('Por favor complete los campos obligatorios del puesto.');
      return;
    }

    const newItem: ExperienceItem = {
      id: `exp-${Date.now()}`,
      company: expCompany,
      position: expPosition,
      startDate: expStart,
      endDate: expEnd || 'Actualidad',
      description: expDesc
    };

    const updated = [newItem, ...experience];
    setExperience(updated);
    
    // Reset form
    setExpCompany('');
    setExpPosition('');
    setExpStart('');
    setExpEnd('');
    setExpDesc('');
    setShowExpForm(false);
    triggerNotification('Experiencia laboral añadida');

    onSave({
      ...profile,
      name, email, phone, location, title, bio,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      skills, experience: updated, education,
      isVerified, verificationType, verificationDocNumber
    });
  };

  const handleRemoveExperience = (id: string) => {
    const updated = experience.filter(item => item.id !== id);
    setExperience(updated);
    triggerNotification('Experiencia eliminada');
    
    onSave({
      ...profile,
      name, email, phone, location, title, bio,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      skills, experience: updated, education,
      isVerified, verificationType, verificationDocNumber
    });
  };

  const handleAddEducation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!eduSchool || !eduDegree || !eduYear) {
      alert('Por favor complete todos los campos de educación.');
      return;
    }

    const newItem: EducationItem = {
      id: `edu-${Date.now()}`,
      school: eduSchool,
      degree: eduDegree,
      year: eduYear,
      status: eduStatus,
      studyType: eduType,
      description: eduDesc
    };

    const updated = [...education, newItem];
    setEducation(updated);
    
    // Reset
    setEduSchool('');
    setEduDegree('');
    setEduYear('');
    setEduStatus('Graduado');
    setEduType('Universitaria');
    setEduDesc('');
    setShowEduForm(false);
    triggerNotification('Educación añadida exitosamente');

    onSave({
      ...profile,
      name, email, phone, location, title, bio,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      skills, experience, education: updated,
      isVerified, verificationType, verificationDocNumber
    });
  };

  const handleRemoveEducation = (id: string) => {
    const updated = education.filter(item => item.id !== id);
    setEducation(updated);
    triggerNotification('Educación eliminada');

    onSave({
      ...profile,
      name, email, phone, location, title, bio,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      skills, experience, education: updated,
      isVerified, verificationType, verificationDocNumber
    });
  };

  const handleSaveGeneral = () => {
    onSave({
      id: profile.id,
      name,
      email,
      phone,
      location,
      title,
      bio,
      skills,
      experience,
      education,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      isVerified,
      verificationType,
      verificationDocNumber
    });
    triggerNotification('Datos de contacto y perfil demográfico guardados correctamente.');
  };

  const handleStartIdentityVerification = () => {
    if (!verificationDocNumber.trim()) {
      alert('Por favor ingrese su número de documento de identidad para realizar la simulación.');
      return;
    }
    setIsVerifying(true);
    setVerificationStep('Consultando con bases de datos nacionales y registros estatales...');
    
    setTimeout(() => {
      setVerificationStep('Ejecutando reconocimiento facial y escaneo digital biométrico de firma...');
      
      setTimeout(() => {
        setVerificationStep('Sincronizando firma digital única con el Ministerio de Trabajo...');
        
        setTimeout(() => {
          setIsVerifying(false);
          setIsVerified(true);
          const verifyObj = {
            ...profile,
            name, email, phone, location, title, bio,
            age: age ? Number(age) : undefined,
            gender: gender || undefined,
            skills, experience, education,
            isVerified: true,
            verificationType,
            verificationDocNumber,
            verifiedAt: new Date().toISOString().split('T')[0]
          };
          onSave(verifyObj);
          triggerNotification('¡Identidad Nacional Verificada con Éxito!');
        }, 1200);
      }, 1200);
    }, 1250);
  };

  const handleResetVerification = () => {
    setIsVerified(false);
    setVerificationDocNumber('');
    const resetObj = {
      ...profile,
      name, email, phone, location, title, bio,
      age: age ? Number(age) : undefined,
      gender: gender || undefined,
      skills, experience, education,
      isVerified: false,
      verificationType: 'Cédula de Ciudadanía',
      verificationDocNumber: '',
      verifiedAt: undefined
    };
    onSave(resetObj);
    triggerNotification('Se ha restablecido el estado de verificación de identidad.');
  };

  return (
    <div className="w-full max-w-5xl mx-auto" id="resume-builder-section">
      {/* Top action header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6" id="resume-header">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <FileText className="text-emerald-600 w-6 h-6" /> Mi Currículum Vitae
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            Completa tu perfil paso a paso para que las empresas conozcan tus habilidades y experiencia de inmediato.
          </p>
        </div>

        {/* Tab selector */}
        <div className="flex bg-gray-100 p-1 rounded-xl w-full md:w-auto" id="resume-tabs-selector">
          <button
            id="tab-edit"
            onClick={() => setActiveTab('edit')}
            className={`flex-1 md:flex-initial px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'edit'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <User className="w-4 h-4" /> Editar Datos
          </button>
          <button
            id="tab-preview"
            onClick={() => setActiveTab('preview')}
            className={`flex-1 md:flex-initial px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
              activeTab === 'preview'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            <Sparkles className="w-4 h-4 text-emerald-600 animate-pulse" /> Vista de Postulante
          </button>
        </div>
      </div>

      {/* Dynamic Alerts */}
      <AnimatePresence>
        {notification && (
          <motion.div
            id="resume-notification"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl p-4 flex items-center gap-2 text-sm"
          >
            <Check className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{notification}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="resume-split-view">
        {activeTab === 'edit' ? (
          <>
            {/* LEFT COLUMN: Main Editing forms */}
            <div className="lg:col-span-8 space-y-6" id="resume-edit-col">
              {/* Card 1: Datos Personales */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm" id="card-personal-data">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2 border-b border-gray-100 pb-3">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                  Información de Contacto y Perfil
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Nombre Completo</label>
                    <div className="relative">
                      <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="ej. Ana María Gómez"
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Título Profesional</label>
                    <div className="relative">
                      <Briefcase className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="ej. Desarrollador Frontend React"
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Correo Electrónico</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="tunombre@enlace.com"
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Número de Teléfono</label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+57 300 000 0000"
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Ubicación / Ciudad</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="ej. Bogotá, Colombia"
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Edad (Años)</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                      <input
                        type="number"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        placeholder="ej. 25"
                        min="16"
                        max="100"
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Género del Candidato</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors"
                    >
                      <option value="">No especificado / Prefiero no decir</option>
                      <option value="Femenino">Femenino</option>
                      <option value="Masculino">Masculino</option>
                      <option value="No binario">No binario</option>
                      <option value="Otro">Otro</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">Resumen Profesional (Bio)</label>
                    <textarea
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={3}
                      placeholder="Cuéntale a las empresas sobre tus fortalezas, experiencia acumulada y lo que puedes aportar a un equipo de trabajo innovador..."
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-gray-800 text-sm focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>
                </div>

                <div className="mt-4 flex justify-end">
                  <button
                    id="btn-save-general"
                    onClick={handleSaveGeneral}
                    className="px-4 py-2 text-xs font-medium text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm transition-colors flex items-center gap-1.5"
                  >
                    Guardar Sección
                  </button>
                </div>
              </div>

              {/* Card 2: Experiencia Laboral */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm" id="card-experience">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <Briefcase className="text-emerald-500 h-5 w-5" />
                    Experiencia Laboral
                  </h3>
                  <button
                    id="btn-show-exp-form"
                    onClick={() => setShowExpForm(!showExpForm)}
                    className="px-3 py-1.5 text-xs font-medium border border-gray-200 hover:border-emerald-500 text-emerald-700 hover:bg-emerald-50/50 rounded-lg transition-all flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Agregar Puesto
                  </button>
                </div>

                {/* New Experience Form */}
                {showExpForm && (
                  <motion.form
                    id="form-add-experience"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    onSubmit={handleAddExperience}
                    className="bg-gray-50 border border-gray-200/60 p-4 rounded-xl mb-4 space-y-3 overflow-hidden"
                  >
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Nuevo Puesto</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div>
                        <input
                          type="text"
                          required
                          value={expCompany}
                          onChange={(e) => setExpCompany(e.target.value)}
                          placeholder="Empresa *"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          required
                          value={expPosition}
                          onChange={(e) => setExpPosition(e.target.value)}
                          placeholder="Cargo / Cargo profesional *"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <placeholder-label className="block text-gray-400 text-[10px] pl-1 mb-1">Fecha de Inicio *</placeholder-label>
                        <input
                          type="month"
                          required
                          value={expStart}
                          onChange={(e) => setExpStart(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600"
                        />
                      </div>
                      <div>
                        <placeholder-label className="block text-gray-400 text-[10px] pl-1 mb-1">Fecha Fin (Vaciar para "Actualidad")</placeholder-label>
                        <input
                          type="month"
                          value={expEnd}
                          onChange={(e) => setExpEnd(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-600"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <textarea
                          value={expDesc}
                          onChange={(e) => setExpDesc(e.target.value)}
                          rows={2}
                          placeholder="Logros clave, tecnologías usadas, o responsabilidades primarias contratadas..."
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs resize-none"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 text-xs pt-1">
                      <button
                        type="button"
                        id="btn-cancel-exp"
                        onClick={() => setShowExpForm(false)}
                        className="px-3 py-1.5 text-gray-500 hover:bg-gray-200 rounded-lg"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        id="btn-submit-exp"
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg"
                      >
                        Añadir
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* Experience List */}
                {experience.length === 0 ? (
                  <div className="text-center py-6 text-gray-400 text-xs flex flex-col items-center gap-1.5" id="exp-empty">
                    <AlertCircle className="w-5 h-5 text-gray-300" />
                    <span>Aún no has agregado puestos de trabajo anteriores.</span>
                  </div>
                ) : (
                  <div className="space-y-4" id="experience-list-wrap">
                    {experience.map((item) => (
                      <div key={item.id} id={`exp-item-${item.id}`} className="border-l-2 border-emerald-500 pl-4 py-1.5 group relative hover:bg-gray-50/50 rounded-r-lg">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <h4 className="font-semibold text-gray-900 text-sm">{item.position}</h4>
                            <p className="text-xs text-emerald-700 font-medium">{item.company}</p>
                            <span className="text-[10px] text-gray-400">
                              {item.startDate} hasta {item.endDate}
                            </span>
                            {item.description && (
                              <p className="text-gray-600 text-xs mt-1 bg-white p-2 rounded border border-gray-100/50">{item.description}</p>
                            )}
                          </div>
                          
                          <button
                            id={`btn-remove-exp-${item.id}`}
                            onClick={() => handleRemoveExperience(item.id)}
                            className="text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-colors"
                            title="Eliminar experiencia"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Card 3: Educación */}
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm" id="card-education">
                <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-3">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                    <GraduationCap className="text-emerald-500 h-5 w-5" />
                    Estudios y Academia
                  </h3>
                  <button
                    id="btn-show-edu-form"
                    onClick={() => setShowEduForm(!showEduForm)}
                    className="px-3 py-1.5 text-xs font-medium border border-gray-200 hover:border-emerald-500 text-emerald-700 hover:bg-emerald-50/50 rounded-lg transition-all flex items-center gap-1"
                  >
                    <Plus className="w-4 h-4" /> Agregar Estudio
                  </button>
                </div>

                {/* New Education Form */}
                {showEduForm && (
                  <motion.form
                    id="form-add-education"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    onSubmit={handleAddEducation}
                    className="bg-gray-50 border border-gray-200/60 p-4 rounded-xl mb-4 space-y-3 overflow-hidden"
                  >
                    <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wide">Nuevo Estudio</h4>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="md:col-span-2">
                        <input
                          type="text"
                          required
                          value={eduSchool}
                          onChange={(e) => setEduSchool(e.target.value)}
                          placeholder="Institución Educativa (ej. Universidad Nacional) *"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                      <div>
                        <input
                          type="text"
                          required
                          value={eduYear}
                          onChange={(e) => setEduYear(e.target.value)}
                          placeholder="Año de finalización (ej. 2023) *"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                      <div className="md:col-span-3">
                        <input
                          type="text"
                          required
                          value={eduDegree}
                          onChange={(e) => setEduDegree(e.target.value)}
                          placeholder="Título obtenido (ej. Ingeniero de Software, Bachiller) *"
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                      <div className="md:col-span-2">
                        <span className="block text-gray-400 text-[10px] pl-1 mb-1 font-semibold uppercase">Tipo de Formación *</span>
                        <select
                          value={eduType}
                          onChange={(e) => setEduType(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 font-medium"
                        >
                          <option value="Universitaria">Universitaria (Pregrado)</option>
                          <option value="Técnica/Tecnológica">Técnica o Tecnológica</option>
                          <option value="Especialización/Posgrado">Posgrado / Maestría / Especialización</option>
                          <option value="Bachillerato/Secundaria">Educación Media / Bachillerato</option>
                          <option value="Curso/Certificación">Curso corto / Certificación / Bootcamp</option>
                        </select>
                      </div>
                      <div>
                        <span className="block text-gray-400 text-[10px] pl-1 mb-1 font-semibold uppercase">Estado del Estudio *</span>
                        <select
                          value={eduStatus}
                          onChange={(e) => setEduStatus(e.target.value)}
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs text-gray-700 font-medium"
                        >
                          <option value="Graduado">Graduado (Completado)</option>
                          <option value="En curso">En curso (Cursando)</option>
                          <option value="Aplazado">Aplazado / Pausado</option>
                        </select>
                      </div>
                      <div className="md:col-span-3">
                        <span className="block text-gray-400 text-[10px] pl-1 mb-1 font-semibold uppercase">Enfoque, Logros o Asignaturas Clave (Detalles Técnicos)</span>
                        <textarea
                          value={eduDesc}
                          onChange={(e) => setEduDesc(e.target.value)}
                          rows={2}
                          placeholder="Introduce detalles del estudio: temas principales, tesis de grado, promedio, o cursos aprobados con precisión..."
                          className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs resize-none"
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 text-xs pt-1">
                      <button
                        type="button"
                        id="btn-cancel-edu"
                        onClick={() => setShowEduForm(false)}
                        className="px-3 py-1.5 text-gray-500 hover:bg-gray-200 rounded-lg"
                      >
                        Cancelar
                      </button>
                      <button
                        type="submit"
                        id="btn-submit-edu"
                        className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg"
                      >
                        Añadir
                      </button>
                    </div>
                  </motion.form>
                )}

                {/* Education List */}
                {education.length === 0 ? (
                  <div className="text-center py-6 text-gray-400 text-xs flex flex-col items-center gap-1.5" id="edu-empty">
                    <AlertCircle className="w-5 h-5 text-gray-300" />
                    <span>Aún no has ingresado títulos o certificaciones académicas.</span>
                  </div>
                ) : (
                  <div className="space-y-4" id="education-list-wrap">
                    {education.map((item) => (
                      <div key={item.id} id={`edu-item-${item.id}`} className="border-l-2 border-emerald-500 pl-4 py-1.5 group relative hover:bg-gray-50/50 rounded-r-lg">
                        <div className="flex justify-between items-start gap-2">
                          <div>
                            <h4 className="font-semibold text-gray-900 text-sm">{item.degree}</h4>
                            <p className="text-xs text-gray-500">{item.school} — Año {item.year}</p>
                          </div>
                          
                          <button
                            id={`btn-remove-edu-${item.id}`}
                            onClick={() => handleRemoveEducation(item.id)}
                            className="text-gray-400 hover:text-red-500 p-1 rounded-lg hover:bg-red-50 transition-colors"
                            title="Eliminar educación"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Habilidades Especializadas */}
            <div className="lg:col-span-4 space-y-6" id="resume-sidebar-col">
              <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm" id="card-skills">
                <h3 className="text-lg font-semibold text-gray-900 mb-2 flex items-center gap-2">
                  <Award className="text-emerald-500 h-5 w-5" />
                  Habilidades Clave
                </h3>
                <p className="text-xs text-gray-500 mb-4">
                  Las empresas filtran candidatos de acuerdo a estas etiquetas. Agrégalas cuidadosamente.
                </p>

                {/* Action to add skill with precision */}
                <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-xl mb-4 space-y-2.5" id="add-skill-precision-box">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nombre de Habilidad</label>
                    <input
                      type="text"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault();
                          handleAddSkill(newSkill);
                        }
                      }}
                      placeholder="ej. React, Excel, Ventas, Inglés..."
                      className="w-full px-3 py-1.5 border border-slate-200 bg-white rounded-lg text-xs font-semibold focus:outline-none focus:border-emerald-500 text-gray-800"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Nivel Técnico</label>
                      <select
                        value={skillLevel}
                        onChange={(e) => setSkillLevel(e.target.value)}
                        className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Principiante">Principiante (Básico)</option>
                        <option value="Intermedio">Intermedio (Medio)</option>
                        <option value="Avanzado">Avanzado (Alto)</option>
                        <option value="Experto">Experto (Maestría)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Experiencia</label>
                      <select
                        value={skillYears}
                        onChange={(e) => setSkillYears(e.target.value)}
                        className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded-lg text-xs text-slate-700 font-medium focus:outline-none focus:border-emerald-500"
                      >
                        <option value="Menos de 1 año">&lt; 1 año</option>
                        <option value="1-2 años">1 a 2 años</option>
                        <option value="3-5 años">3 a 5 años</option>
                        <option value="Más de 5 años">5+ años</option>
                      </select>
                    </div>
                  </div>

                  <button
                    id="btn-add-precision-skill"
                    type="button"
                    onClick={() => handleAddSkill(newSkill)}
                    className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg transition-colors flex items-center justify-center gap-1 text-xs shadow-3xs"
                  >
                    <Plus className="w-3.5 h-3.5" /> Agregar Habilidad con Precisión
                  </button>
                </div>

                {/* Candidate tags current */}
                <div className="flex flex-wrap gap-1.5 mb-6" id="active-candidate-skills">
                  {skills.length === 0 ? (
                    <span className="text-[11px] text-gray-400 italic">No tienes habilidades agregadas. Haz clic en las sugerencias abajo.</span>
                  ) : (
                    skills.map((skill) => (
                      <span
                        key={skill}
                        id={`skill-tag-${skill}`}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-100"
                      >
                        {skill}
                        <button
                          onClick={() => handleRemoveSkill(skill)}
                          className="hover:text-red-600 text-emerald-500 shrink-0"
                          title="Click para eliminar"
                        >
                          ×
                        </button>
                      </span>
                    ))
                  )}
                </div>

                {/* Recommendations */}
                <div className="border-t border-gray-100 pt-4" id="skill-recommendations">
                  <h4 className="text-xs font-bold text-gray-700 mb-2 uppercase tracking-wide">Habilidades Recomendadas</h4>
                  <div className="flex flex-wrap gap-1 md:gap-1.5 max-h-48 overflow-y-auto pr-1" id="recommended-skills-pool">
                    {RECOMMENDED_SKILLS.filter(s => !skills.some(c => c.toLowerCase() === s.toLowerCase())).map((recSkill) => (
                      <button
                        key={recSkill}
                        id={`rec-skill-${recSkill}`}
                        onClick={() => handleAddSkill(recSkill)}
                        className="px-2 py-1 text-[10px] md:text-xs font-medium bg-gray-50 hover:bg-emerald-100/50 hover:text-emerald-800 border border-gray-200 hover:border-emerald-200 text-gray-600 rounded-lg transition-colors text-left"
                      >
                        + {recSkill}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Sello de Identidad Verificada (Trabajador) */}
              <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs text-left space-y-4" id="card-identity-validation">
                <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
                  <Fingerprint className="text-emerald-600 h-6 w-6 animate-pulse" />
                  <div>
                    <h3 className="text-sm font-bold text-gray-900">Validación de Identidad</h3>
                    <p className="text-[10px] text-gray-400 font-medium">Sello de Confianza Recíproco</p>
                  </div>
                </div>

                {isVerified ? (
                  /* VERIFIED PANEL */
                  <div className="space-y-3" id="id-verified-panel">
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 flex items-start gap-2.5">
                      <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="text-xs text-emerald-950">
                        <p className="font-bold flex items-center gap-1">¡Identidad Verificada! <span className="bg-emerald-600 text-white font-mono text-[9px] px-1 py-0.2 rounded font-bold uppercase">DIAN OK</span></p>
                        <p className="mt-1">Tu perfil ha sido encriptado y validado mediante validación oficial de identidad.</p>
                      </div>
                    </div>

                    <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl text-xs space-y-1 font-mono text-gray-600">
                      <div><span className="text-gray-400">Canal:</span> {verificationType}</div>
                      <div><span className="text-gray-400">Documento:</span> {verificationDocNumber}</div>
                      <div><span className="text-gray-400">Estatus:</span> 100% Auténtico ✓</div>
                    </div>

                    <button
                      id="btn-reset-identity"
                      onClick={handleResetVerification}
                      className="w-full py-1.5 border border-red-200 hover:border-red-400 hover:bg-red-50 text-red-700 text-[11px] font-semibold rounded-lg transition-colors flex items-center justify-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Desvincular Documento
                    </button>
                  </div>
                ) : isVerifying ? (
                  /* LOADING SIMULATOR PANEL */
                  <div className="py-6 flex flex-col items-center justify-center gap-3 text-center" id="id-verifying-panel">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="p-3 bg-emerald-50 text-emerald-600 rounded-full"
                    >
                      <RefreshCw className="w-6 h-6" />
                    </motion.div>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-emerald-900 animate-pulse">Autenticando Identidad Real...</p>
                      <p className="text-[10px] text-gray-500 font-mono max-w-[220px] mx-auto text-center leading-relaxed">
                        {verificationStep}
                      </p>
                    </div>
                  </div>
                ) : (
                  /* UNVERIFIED ACTION FORM */
                  <div className="space-y-3 text-xs" id="id-unverified-panel">
                    <p className="text-gray-500 text-[11px] leading-relaxed">
                      El portal simula consultas a registros civiles nacionales biométricos para certificar la veracidad de tu cuenta y elevar un 73% tu tasa de respuesta empresarial.
                    </p>

                    <div className="space-y-2.5">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Tipo de Documento Oficial</label>
                        <select
                          value={verificationType}
                          onChange={(e) => setVerificationType(e.target.value)}
                          className="w-full px-2.5 py-1.5 bg-white border border-gray-200 rounded-lg text-xs"
                        >
                          <option value="Cédula de Ciudadanía">Cédula de Ciudadanía (COL/EC)</option>
                          <option value="DNI">Documento Nacional de Identidad (DNI/MX/AR)</option>
                          <option value="Pasaporte">Pasaporte Internacional</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Número de Documento</label>
                        <input
                          type="text"
                          required
                          value={verificationDocNumber}
                          onChange={(e) => setVerificationDocNumber(e.target.value)}
                          placeholder="ej. 1.018.845.XXX"
                          className="w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs"
                        />
                      </div>
                    </div>

                    <button
                      id="btn-simulate-identity"
                      onClick={handleStartIdentityVerification}
                      className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 mt-2 text-[11px]"
                    >
                      <ShieldCheck className="w-4 h-4" /> Verificar Identidad Ahora
                    </button>
                  </div>
                )}
              </div>

              {/* Tips de Éxito */}
              <div className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-5" id="resume-tips-card">
                <h4 className="text-sm font-semibold text-emerald-950 flex items-center gap-1.5 mb-2">
                  <Sparkles className="w-4 h-4 text-emerald-600" />
                  ¿Cómo destacar ante empresas?
                </h4>
                <ul className="text-xs text-emerald-900/80 space-y-1.5 list-disc pl-4" id="tips-bullets">
                  <li><strong>Sé específico:</strong> Explica qué tecnologías aplicaste en tus roles anteriores.</li>
                  <li><strong>Usa palabras clave:</strong> Las empresas buscan directamente habilidades exactas como "Figma" o "React".</li>
                  <li><strong>Información de contacto real:</strong> Asegúrate de que tu correo y teléfono estén actualizados.</li>
                </ul>
              </div>
            </div>
          </>
        ) : (
          /* PREVIEW MODE: Elegant printable style curriculum */
          <div className="lg:col-span-12" id="cv-preview-full-pane">
            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm max-w-4xl mx-auto border-t-8 border-emerald-600" id="virtual-printed-cv">
              {/* Header preview info */}
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 md:border-b md:border-gray-100 md:pb-6" id="cv-preview-head">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 tracking-tight flex flex-wrap items-center gap-2" id="preview-name">
                    {name || 'Sin Nombre Inicial'}
                    {isVerified && (
                      <span className="inline-flex items-center gap-1 bg-emerald-100 text-emerald-800 text-xs px-2.5 py-0.5 rounded-lg border border-emerald-200">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
                        Identidad Verificada
                      </span>
                    )}
                  </h1>
                  <h2 className="text-lg font-medium text-emerald-700 mt-1" id="preview-title">{title || 'Título profesional no especificado'}</h2>
                  <p className="text-gray-500 text-xs mt-2 max-w-lg leading-relaxed" id="preview-bio">{bio || 'Completa tu descripción bio comercial.'}</p>
                </div>

                <div className="flex flex-col gap-1.5 text-xs text-gray-600 md:text-right w-full md:w-auto mt-4 md:mt-0 bg-gray-50/70 p-4 md:p-4 md:bg-transparent rounded-xl" id="preview-contact">
                  <div className="flex items-center md:justify-end gap-1.5">
                    <Mail className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{email || 'correo@ejemplo.com'}</span>
                  </div>
                  <div className="flex items-center md:justify-end gap-1.5 text-[11px] font-medium bg-emerald-50/50 p-1 rounded px-2 md:bg-transparent md:p-0">
                    <span className="text-gray-400">Edad:</span>
                    <span className="text-gray-900 font-bold">{age ? `${age} años` : 'No especificada'}</span>
                    <span className="text-gray-300 mx-1">|</span>
                    <span className="text-gray-400">Género:</span>
                    <span className="text-gray-900 font-bold">{gender || 'No especificado'}</span>
                  </div>
                  <div className="flex items-center md:justify-end gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{phone || 'Teléfono no ingresado'}</span>
                  </div>
                  <div className="flex items-center md:justify-end gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>{location || 'Ubicación no descrita'}</span>
                  </div>
                </div>
              </div>

              {/* Content body layout */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mt-6" id="cv-preview-columns">
                {/* Left section of CV preview (Experience and Education) */}
                <div className="md:col-span-8 space-y-6" id="preview-sub-main">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-100 pb-2 mb-4 flex items-center gap-1.5">
                      <Briefcase className="w-4 h-4 text-emerald-600" /> Experiencia Profesional
                    </h3>
                    
                    {experience.length === 0 ? (
                      <p className="text-xs italic text-gray-400">Sin experiencia listada en este CV.</p>
                    ) : (
                      <div className="space-y-4" id="cv-history-block">
                        {experience.map((item) => (
                          <div key={item.id} id={`cv-${item.id}`} className="space-y-1">
                            <div className="flex justify-between items-start text-xs font-semibold">
                              <span className="text-gray-900 text-sm">{item.position}</span>
                              <span className="text-gray-400 font-normal">{item.startDate} — {item.endDate}</span>
                            </div>
                            <div className="text-xs text-emerald-700 font-medium">{item.company}</div>
                            {item.description && (
                              <p className="text-xs text-gray-600 leading-relaxed mt-1 text-justify">{item.description}</p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-gray-800 uppercase tracking-widest border-b border-gray-100 pb-2 mb-4 flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-emerald-600" /> Formación y Educación
                    </h3>

                    {education.length === 0 ? (
                      <p className="text-xs italic text-gray-400">Sin historial académico ingresado.</p>
                    ) : (
                      <div className="space-y-4" id="cv-edu-block">
                        {education.map((item) => (
                          <div key={item.id} id={`cv-${item.id}`} className="p-3 bg-slate-50/40 border border-slate-100/80 rounded-xl space-y-1 text-xs">
                            <div className="flex justify-between items-start font-semibold">
                              <div>
                                <span className="text-gray-900 font-bold text-sm block">{item.degree}</span>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {item.studyType && (
                                    <span className="bg-emerald-50/80 border border-emerald-100/50 text-emerald-800 text-[9.5px] px-1.5 py-0.2 rounded font-semibold">
                                      {item.studyType}
                                    </span>
                                  )}
                                  {item.status && (
                                    <span className="bg-slate-100 border border-slate-200 text-slate-700 text-[9.5px] px-1.5 py-0.2 rounded font-semibold">
                                      {item.status}
                                    </span>
                                  )}
                                </div>
                              </div>
                              <span className="bg-white border border-slate-200 text-slate-700 text-[10px] px-2 py-0.5 rounded-md font-bold shrink-0 shadow-3xs">
                                Año {item.year}
                              </span>
                            </div>
                            <p className="text-gray-500 font-medium text-xs pt-0.5">{item.school}</p>
                            {item.description && (
                              <p className="text-xs text-gray-600 bg-white border border-slate-100 rounded-lg p-2 mt-2 leading-relaxed text-left font-mono">
                                {item.description}
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right section of CV preview (Skills) */}
                <div className="md:col-span-4 space-y-4" id="preview-sub-sidebar">
                  <div className="bg-slate-50/50 p-4 rounded-xl border border-slate-100" id="preview-cv-skills">
                    <h3 className="text-xs font-bold text-gray-850 uppercase tracking-widest border-b border-gray-200 pb-1.5 mb-3">
                      Habilidades e Idoneidad
                    </h3>
                    <div className="flex flex-col gap-1.5" id="cv-preview-skills-tags">
                      {skills.length === 0 ? (
                        <p className="text-xs italic text-gray-400">Agrega tus destrezas.</p>
                      ) : (
                        skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1.5 text-xs font-medium bg-white text-slate-800 rounded-lg border border-slate-250 shadow-3xs hover:border-emerald-300 transition-colors block text-left"
                          >
                            <span className="text-emerald-700 mr-1 font-bold">✓</span>
                            {skill}
                          </span>
                        ))
                      )}
                    </div>
                  </div>

                  <div className="p-4" id="preview-stamps">
                    <p className="text-[10px] text-gray-400 text-center uppercase tracking-wider">
                      ★ Miembro del Portal de Empleo
                    </p>
                    <p className="text-[9px] text-gray-400 text-center">
                      CV interactivo de alta disponibilidad y listo para postular.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
