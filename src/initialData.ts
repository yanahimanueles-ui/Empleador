/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { JobOffer, CandidateProfile, JobApplication } from './types';

export const INITIAL_JOBS: JobOffer[] = [
  {
    id: 'job-1',
    title: 'Desarrollador React Frontend',
    companyName: 'TechNova Soluciones',
    location: 'Bogotá, Colombia (Híbrido)',
    type: 'Híbrido',
    salary: '$5,000,000 - $7,000,000 COP',
    description: 'Buscamos un Ingeniero Frontend con experiencia en React, TypeScript y Tailwind CSS para unirse a nuestro equipo de desarrollo de productos SaaS. Serás responsable de construir interfaces intuitivas, rápidas y receptivas para millones de usuarios.',
    requirements: ['React', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API'],
    contactEmail: 'talento@technova.co',
    createdAt: '2026-05-18',
    companyVerified: true,
    companyTaxId: 'NIT 901.432.889-4',
    companyCommercialRegistry: 'CCB-2021-93829',
    workplaceLocations: ['Oficina Principal - Chico Reservado, Bogotá', 'Sede Secundaria - El Poblado, Medellín'],
    workingHours: 'Lunes a Viernes de 8:00 AM a 5:00 PM (Con opción de teletrabajo ajustable)',
    companyPhotos: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=600&h=400&q=80',
      'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=600&h=400&q=80',
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=600&h=400&q=80'
    ]
  },
  {
    id: 'job-2',
    title: 'Especialista en Marketing Digital y SEO',
    companyName: 'Crecimiento Exponencial S.A.S.',
    location: 'Medellín, Colombia',
    type: 'Tiempo Completo',
    salary: '$3,500,000 - $4,200,000 COP',
    description: '¿Te apasiona el crecimiento digital? Buscamos un estratega de marketing para liderar campañas de SEO local,SEM, pauta digital (Google Ads, Meta Ads) y optimizar nuestra presencia online para atraer prospectos calificados.',
    requirements: ['SEO', 'SEM', 'Google Analytics', 'Meta Ads', 'Copywriting'],
    contactEmail: 'empleos@crecimiento.com',
    createdAt: '2026-05-19',
    companyVerified: true,
    companyTaxId: 'NIT 800.122.355-1',
    companyCommercialRegistry: 'CCM-2018-44921',
    workplaceLocations: ['Sede Creativa - Barrio Laureles, Medellín', 'Oficinas Compartidas - Chapinero, Bogotá'],
    workingHours: 'Lunes a Viernes de 9:00 AM a 6:00 PM y Sábados de 9:00 AM a 1:00 PM',
    companyPhotos: [
      'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&h=400&q=80',
      'https://images.unsplash.com/photo-1497215842964-222b430db214?auto=format&fit=crop&w=600&h=400&q=80'
    ]
  },
  {
    id: 'job-3',
    title: 'Agente de Soporte al Cliente Bilingüe',
    companyName: 'GlobalConnect BPO',
    location: 'Remoto (Colombia)',
    type: 'Remoto',
    salary: '$2,800,000 COP + Bonos',
    description: 'Conéctate con el mundo desde casa. Buscamos asesores bilingües (español/inglés) con altas habilidades de comunicación empática y resolución de dudas técnicas para soporte multicanal (chat, email, y voz).',
    requirements: ['Inglés C1', 'Atención al Cliente', 'Soporte Técnico', 'Windows', 'Empatía'],
    contactEmail: 'recruit@globalconnect.net',
    createdAt: '2026-05-20',
    companyVerified: false,
    workplaceLocations: ['Modalidad 100% Virtual (Home Office)', 'Centro de Entrenamiento - Centro Internacional, Bogotá'],
    workingHours: 'Turnos fijos de 8 horas diarias de Lunes a Sábado, programables entre 7:00 AM y 9:00 PM (47 horas semanales)',
    companyPhotos: [
      'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=600&h=400&q=80'
    ]
  },
  {
    id: 'job-4',
    title: 'Gerente de Proyectos de TI',
    companyName: 'Bancaria Digital',
    location: 'Ciudad de México, México (Híbrido)',
    type: 'Tiempo Completo',
    salary: '$45,000 - $60,000 MXN',
    description: 'Lidera la transformación digital de nuestra infraestructura de banca minorista. Experiencia gestionando equipos ágiles, presupuestos y entregas en tiempos ajustados utilizando metodologías Scrum.',
    requirements: ['Scrum', 'Gestión de Proyectos', 'Jira', 'Metodologías Ágiles', 'Liderazgo'],
    contactEmail: 'rrhh@bancariadigital.mx',
    createdAt: '2026-05-15',
    companyVerified: true,
    companyTaxId: 'RFC BDI091104-XX8',
    companyCommercialRegistry: 'CDMX-RE-332911',
    workplaceLocations: ['Torre Financiera Paseo de la Reforma, CDMX', 'Sucursal Alterna - Distrito Tec, Monterrey'],
    workingHours: 'Lunes a Viernes de 9:00 AM a 6:30 PM (Con 1 hora y media de comida incluida)',
    companyPhotos: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&h=400&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=600&h=400&q=80'
    ]
  },
  {
    id: 'job-5',
    title: 'Diseñador de Interfaces UI/UX Senior',
    companyName: 'Estudio Creativo Prisma',
    location: 'Remoto (Latinoamérica)',
    type: 'Remoto',
    salary: '$2,200 - $3,000 USD',
    description: 'Buscamos un Diseñador UI/UX apasionado para conceptualizar y prototipar interfaces móviles y web interactivas. Trabajarás codo a codo con desarrolladores para asegurar que el diseño final sea impecable.',
    requirements: ['Figma', 'Prototipado', 'UI Design', 'UX Research', 'Design Systems'],
    contactEmail: 'hola@prismacreativo.io',
    createdAt: '2026-05-17',
    companyVerified: false,
    workplaceLocations: ['Trabajo 100% Remoto para Latinoamérica'],
    workingHours: 'Horario libre por cumplimiento de entregables y objetivos de sprint',
    companyPhotos: [
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=600&h=400&q=80'
    ]
  }
];

export const INITIAL_CANDIDATE: CandidateProfile = {
  id: 'cand-1',
  name: 'Ana María Gómez Martínez',
  email: 'ana.gomez@correo.com',
  phone: '+57 312 456 7890',
  location: 'Bogotá, Colombia',
  title: 'Desarrolladora Frontend React',
  bio: 'Ingeniera de sistemas apasionada por crear experiencias de usuario interactivas, accesibles y estéticas. Más de 3 años estructurando aplicaciones web escalables con React, TypeScript y arquitecturas SPA. Amante del diseño limpio y el código ordenado.',
  skills: ['React', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API', 'Figma', 'Javascript'],
  age: 26,
  gender: 'Femenino',
  experience: [
    {
      id: 'exp-1',
      company: 'Logix Solutions',
      position: 'Desarrolladora Frontend Junior',
      startDate: '2024-02',
      endDate: '2025-12',
      description: 'Lideré la migración de la interfaz corporativa a React 18 y Tailwind, reduciendo el tiempo de carga en un 35%. Colaboré en el diseño de un sistema modular de componentes UI reutilizables.'
    },
    {
      id: 'exp-2',
      company: 'Agencia Digital Innova',
      position: 'Maquetadora Web & QA',
      startDate: '2023-01',
      endDate: '2024-01',
      description: 'Responsable de la creación de landing pages responsivas e interactivas para múltiples marcas utilizando HTML semántico, CSS avanzado y animaciones.'
    }
  ],
  education: [
    {
      id: 'edu-1',
      school: 'Universidad Distrital Francisco José de Caldas',
      degree: 'Ingeniería de Sistemas',
      year: '2023'
    }
  ],
  isVerified: true,
  verificationType: 'Cédula de Ciudadanía',
  verificationDocNumber: '1.018.442.XXX',
  verifiedAt: '2026-05-19'
};

export const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-prefilled-1',
    jobId: 'job-1',
    jobTitle: 'Desarrollador React Frontend',
    companyName: 'TechNova Soluciones',
    candidateId: 'cand-1',
    candidateName: 'Ana María Gómez Martínez',
    candidateTitle: 'Desarrolladora Frontend React',
    candidateEmail: 'ana.gomez@correo.com',
    candidatePhone: '+57 312 456 7890',
    candidateSkills: ['React', 'TypeScript', 'Tailwind CSS', 'Git', 'REST API', 'Figma', 'Javascript'],
    candidateProfile: INITIAL_CANDIDATE,
    appliedAt: '2026-05-19',
    status: 'Postulado',
    feedback: 'CV pre-analizado. Candidata posee la mayoría de habilidades críticas y alta coincidencia.'
  }
];

export const RECOMMENDED_SKILLS = [
  'React', 'TypeScript', 'Tailwind CSS', 'Javascript', 'Git', 'Figma', 'REST API', 'GraphQL',
  'Node.js', 'Express', 'SEO', 'SEM', 'Google Analytics', 'Meta Ads', 'Scrum', 'Jira',
  'UI Design', 'UX Research', 'Atención al Cliente', 'Soporte Técnico', 'Inglés C1', 'Inglés B2',
  'Liderazgo', 'Copywriting', 'Estrategia de Ventas', 'Excel', 'Python', 'SQL', 'Diseño Web'
];
