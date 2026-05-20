/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface ExperienceItem {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

export interface EducationItem {
  id: string;
  school: string;
  degree: string;
  year: string;
  status?: string;     // e.g. 'Graduado', 'En curso', 'Aplazado'
  studyType?: string;  // e.g. 'Universitaria', 'Técnica', 'Especialización', 'Secundaria', 'Curso/Certificación'
  description?: string;// key details or thesis topic
}

export interface CandidateProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  title: string; // e.g. "Desarrollador Frontend", "Administrativo"
  bio: string;
  skills: string[];
  experience: ExperienceItem[];
  education: EducationItem[];
  // Demographic fields
  age?: number;
  gender?: string;
  // Identity validation fields
  isVerified?: boolean;
  verificationType?: string; // 'Cédula de Ciudadanía', 'DNI', 'Pasaporte'
  verificationDocNumber?: string;
  verifiedAt?: string;
}

export type JobType = 'Tiempo Completo' | 'Medio Tiempo' | 'Remoto' | 'Híbrido' | 'Temporal';

export interface JobOffer {
  id: string;
  title: string;
  companyName: string;
  logoUrl?: string;
  location: string;
  type: JobType;
  salary: string;
  description: string;
  requirements: string[]; // essential skills or keywords
  contactEmail: string;
  createdAt: string;
  // Commercial validation fields
  companyVerified?: boolean;
  companyTaxId?: string; // NIT / RUT / Tax ID
  companyCommercialRegistry?: string; // Chamber of Commerce registry number
  // Location of workplace and working hours
  workplaceLocations?: string[];
  workingHours?: string;
  // Photos of the company / workspace
  companyPhotos?: string[];
}

export type ApplicationStatus = 'Postulado' | 'En Revisión' | 'Contactado' | 'Aceptado' | 'Rechazado';

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  candidateId: string;
  candidateName: string;
  candidateTitle: string;
  candidateEmail: string;
  candidatePhone: string;
  candidateSkills: string[];
  candidateProfile: CandidateProfile; // Full CV snapshot at apply time
  appliedAt: string;
  status: ApplicationStatus;
  feedback?: string;
}

export type AppView = 'home' | 'candidate-profile' | 'job-search' | 'job-applications' | 'company-jobs' | 'company-candidates' | 'post-job';
export type UserRole = 'candidate' | 'company';
