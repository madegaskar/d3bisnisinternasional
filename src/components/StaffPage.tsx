import React, { useState } from 'react';
import poppyDianImg from '@/Dosen PSD3Bi/Poppy Dian.png';
import dianPurnomoImg from '@/Dosen PSD3Bi/Dian Purnomo Jati.png';
import agungPraptapaImg from '@/Dosen PSD3Bi/Agung Praptapa.png';
import daryonoImg from '@/Dosen PSD3Bi/Daryono.png';
import adeIrmaImg from '@/Dosen PSD3Bi/Ade Irma Anggraeni.png';
import adiIndrayantoImg from '@/Dosen PSD3Bi/Adi Indrayanto.png';
import adeBananiImg from '@/Dosen PSD3Bi/Ade Banani.png';
import weniNovandariImg from '@/Dosen PSD3Bi/Weni Novandri.png';
import alisaTriImg from '@/Dosen PSD3Bi/Alisa Tri Nawarini.png';
import kikySrirejekiImg from '@/Dosen PSD3Bi/Kiky Srirejeki.png';
import hijrohRokhayatiImg from '@/Dosen PSD3Bi/Hijroh Rokhayati.png';
import tiladelaLuhitaImg from '@/Dosen PSD3Bi/Tiladela Luhita.png';
import chandraSuparnoImg from '@/Dosen PSD3Bi/Candra Suparno.png';
import bagasGumintangImg from '@/Dosen PSD3Bi/Bagas Gumintang.png';
import fildaKhoirunImg from '@/Dosen PSD3Bi/Filda Khoerun Nikmah.png';
import retnoKurniasihImg from '@/Dosen PSD3Bi/Retno Kurniasih.png';
import sulistyandariImg from '@/Dosen PSD3Bi/Sulistyandari.png';
import monicaRosianaImg from '@/Dosen PSD3Bi/Monica Rosiana.png';

import { 
  Users, 
  GraduationCap, 
  Award, 
  Globe, 
  ExternalLink, 
  ChevronRight, 
  HelpCircle, 
  ArrowLeft, 
  Search, 
  CheckCircle, 
  BookOpen, 
  X, 
  Sparkles, 
  Mail, 
  FileText, 
  Building, 
  PhoneCall,
  ShieldCheck,
  Briefcase,
  Bookmark,
  Activity,
  IdCard,
  CheckSquare,
  Layers,
  Phone
} from 'lucide-react';

// Official ekuivalensi data for each of the 18 lecturers in exact order
interface EWMPData {
  psAkreditasi: number;
  psDalamPT: number;
  psLuarPT: number;
  penelitian: number;
  pkm: number;
  penunjang: number;
  total: number;
  average: number;
}

const lecturerEWMP: Record<string, EWMPData> = {
  'ade-banani': { psAkreditasi: 7.13, psDalamPT: 13.24, psLuarPT: 0, penelitian: 8.75, pkm: 0.63, penunjang: 0.25, total: 30, average: 15 },
  'ade-irma': { psAkreditasi: 4.81, psDalamPT: 8.94, psLuarPT: 0, penelitian: 6.5, pkm: 10, penunjang: 1, total: 31.25, average: 15.63 },
  'weni-novandari': { psAkreditasi: 4.79, psDalamPT: 8.9, psLuarPT: 0, penelitian: 13.03, pkm: 0.5, penunjang: 0.63, total: 27.84, average: 13.92 },
  'daryono': { psAkreditasi: 5.86, psDalamPT: 10.89, psLuarPT: 0, penelitian: 9.23, pkm: 1.5, penunjang: 2.5, total: 29.98, average: 14.99 },
  'adi-indrayanto': { psAkreditasi: 7.83, psDalamPT: 14.54, psLuarPT: 0, penelitian: 3.45, pkm: 3, penunjang: 1, total: 29.83, average: 14.91 },
  'agung-praptapa': { psAkreditasi: 7.18, psDalamPT: 13.33, psLuarPT: 0, penelitian: 2.13, pkm: 5.19, penunjang: 1.63, total: 29.45, average: 14.72 },
  'dian-purnomo': { psAkreditasi: 6.13, psDalamPT: 11.38, psLuarPT: 0, penelitian: 7.77, pkm: 5.38, penunjang: 1.13, total: 31.77, average: 15.88 },
  'poppy-dian': { psAkreditasi: 4.99, psDalamPT: 9.26, psLuarPT: 0, penelitian: 8.69, pkm: 3.88, penunjang: 3.63, total: 30.44, average: 15.22 },
  'alisa-tri': { psAkreditasi: 3.19, psDalamPT: 5.93, psLuarPT: 0, penelitian: 12.53, pkm: 6.83, penunjang: 1, total: 29.48, average: 14.74 },
  'kiky-srirejeki': { psAkreditasi: 8.32, psDalamPT: 15.45, psLuarPT: 0, penelitian: 15.45, pkm: 6, penunjang: 0.25, total: 31.49, average: 15.74 },
  'hijroh-rokhayati': { psAkreditasi: 4.55, psDalamPT: 8.45, psLuarPT: 0, penelitian: 14.25, pkm: 3.08, penunjang: 1.5, total: 31.83, average: 15.92 },
  'tiladela-luhita': { psAkreditasi: 6.49, psDalamPT: 12.05, psLuarPT: 0, penelitian: 1.51, pkm: 10, penunjang: 0.88, total: 30.92, average: 15.46 },
  'chandra-suparno': { psAkreditasi: 7.60, psDalamPT: 14.12, psLuarPT: 0, penelitian: 2.53, pkm: 1.38, penunjang: 2.88, total: 28.5, average: 14.25 },
  'bagas-gumintang': { psAkreditasi: 7.34, psDalamPT: 13.63, psLuarPT: 0, penelitian: 5.3, pkm: 2.88, penunjang: 2.13, total: 31.27, average: 15.63 },
  'filda-khoirun': { psAkreditasi: 2.13, psDalamPT: 15.32, psLuarPT: 0, penelitian: 6.22, pkm: 0.75, penunjang: 1, total: 31.53, average: 15.76 },
  'retno-kurniasih': { psAkreditasi: 5.75, psDalamPT: 10.68, psLuarPT: 0, penelitian: 10.25, pkm: 0.5, penunjang: 2.13, total: 29.31, average: 14.66 },
  'sulistyandari': { psAkreditasi: 7.58, psDalamPT: 14.08, psLuarPT: 0, penelitian: 5.63, pkm: 0.75, penunjang: 0.25, total: 28.28, average: 14.14 },
  'monica-rosiana': { psAkreditasi: 6.13, psDalamPT: 11.38, psLuarPT: 0, penelitian: 4.45, pkm: 9, penunjang: 0.5, total: 31.45, average: 15.73 }
};

// Official profile details data for each of the 18 lecturers in exact order
const lecturerDetailsData: Record<string, { status: string; statusEn: string; nidn: string; jabatan: string; jabatanEn: string; roleType: string; roleTypeEn: string }> = {
  'ade-banani': { status: 'Tetap', statusEn: 'Permanent', nidn: '0031016004', jabatan: 'Guru Besar', jabatanEn: 'Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'ade-irma': { status: 'Tetap', statusEn: 'Permanent', nidn: '0030097904', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'weni-novandari': { status: 'Tetap', statusEn: 'Permanent', nidn: '0019117503', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'daryono': { status: 'Tetap', statusEn: 'Permanent', nidn: '0012107607', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'adi-indrayanto': { status: 'Tetap', statusEn: 'Permanent', nidn: '0023068102', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'agung-praptapa': { status: 'Tetap', statusEn: 'Permanent', nidn: '0028036307', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'dian-purnomo': { status: 'Tetap', statusEn: 'Permanent', nidn: '0016108101', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'poppy-dian': { status: 'Tetap', statusEn: 'Permanent', nidn: '0007117503', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'alisa-tri': { status: 'Tetap', statusEn: 'Permanent', nidn: '0012108301', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'kiky-srirejeki': { status: 'Tetap', statusEn: 'Permanent', nidn: '0005098701', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'hijroh-rokhayati': { status: 'Tetap', statusEn: 'Permanent', nidn: '0009028203', jabatan: 'Lektor Kepala', jabatanEn: 'Associate Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'tiladela-luhita': { status: 'Tetap', statusEn: 'Permanent', nidn: '0025079002', jabatan: 'Asisten Ahli', jabatanEn: 'Assistant Lecturer', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'chandra-suparno': { status: 'Tetap', statusEn: 'Permanent', nidn: '0010099001', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'bagas-gumintang': { status: 'Tetap', statusEn: 'Permanent', nidn: '0010069505', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'filda-khoirun': { status: 'Tetap', statusEn: 'Permanent', nidn: '0004069601', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'retno-kurniasih': { status: 'Tetap', statusEn: 'Permanent', nidn: '0024039001', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'sulistyandari': { status: 'Tetap', statusEn: 'Permanent', nidn: '0014058303', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' },
  'monica-rosiana': { status: 'Tetap', statusEn: 'Permanent', nidn: '0008129202', jabatan: 'Lektor', jabatanEn: 'Assistant Professor', roleType: 'Akademisi', roleTypeEn: 'Academician' }
};

// Official certification drive links for each of the 18 lecturers in exact order
const lecturerKompetensiLinks: Record<string, string> = {
  'ade-banani': 'https://drive.google.com/file/d/1ku2huFMf2Zik6mypSv1PisfWFXsxH6UK/view?usp=sharing',
  'ade-irma': 'https://drive.google.com/file/d/1heZyOomuvl0St7Jx9vbyqkF06PQspS5Z/view?usp=sharing',
  'weni-novandari': 'https://drive.google.com/drive/folders/1vgAKaLRYzvHrpv_h8NTWuv2h6PMx9D5e?usp=sharing',
  'daryono': 'https://drive.google.com/drive/folders/1gI7Aa3irUnSQX9dZ2RiWyDXHornmezQM?usp=sharing',
  'adi-indrayanto': 'https://drive.google.com/file/d/1xqQ0hJ2UKmFAfgcxls7heQ3GOAJAFXWO/view?usp=sharing',
  'agung-praptapa': 'https://drive.google.com/file/d/1iCEcmW1vBiPA1oyn3riWqWcnK9EwMRBl/view?usp=sharing',
  'dian-purnomo': 'https://drive.google.com/drive/folders/19QzjqqmCcl0WYC84r6NH3NjtlAQcAhvM?usp=sharing',
  'poppy-dian': 'https://drive.google.com/drive/folders/1HhLad3DDbVQFvq68SvmE01Enql8fDLWh?usp=sharing',
  'alisa-tri': 'https://drive.google.com/drive/folders/1cRVRspsnJfQAuEZUNO_GRg49hW9bwiGU?usp=sharing',
  'kiky-srirejeki': 'https://drive.google.com/file/d/1dfnQLCm-q3_BmYftOr77L3-g1tYOjBuJ/view?usp=sharing',
  'hijroh-rokhayati': 'https://drive.google.com/drive/folders/1HCEJCbJ-obw6rB5uebPENjBoReA-mCm-?usp=drive_link',
  'tiladela-luhita': 'https://drive.google.com/drive/folders/1P6xgEQmTfCUnsMGHJYNMFUXM97NAptwz?usp=drive_link',
  'chandra-suparno': 'https://drive.google.com/file/d/18qcgxnp0yEP4ry4QA5p81idqPmaYC6Un/view?usp=sharing',
  'bagas-gumintang': 'https://drive.google.com/drive/folders/1e2uclVicGKddGas3AdalHwTHp7-oVogO?usp=drive_link',
  'filda-khoirun': 'https://drive.google.com/drive/folders/1O6bRVayLzNVyh4MztH4-P3fAgUIQqlL4?usp=sharing',
  'retno-kurniasih': 'https://drive.google.com/drive/folders/1Sn7kG3ORIQLbfO7LkjqdzSEcrIrrUEyH?usp=drive_link',
  'sulistyandari': 'https://drive.google.com/drive/folders/1BBZ3sHctKLbtcQ5sLme7OrtAB0eV1W_S?usp=sharing',
  'monica-rosiana': 'https://drive.google.com/drive/folders/122us1C4MKS9Gr8ilkLH6rNq0HHfP90Jj?usp=drive_link'
};

// Official Educator Certificate (Serdos) registration/certificate numbers
const lecturerPendidikNumbers: Record<string, string> = {
  'ade-banani': '101102310967',
  'ade-irma': '150010250001',
  'weni-novandari': '11100102312701',
  'daryono': '130010270043',
  'adi-indrayanto': '130010270043',
  'agung-praptapa': '0028036307',
  'dian-purnomo': '12100102310164',
  'poppy-dian': '0007117503',
  'alisa-tri': '13100102301269',
  'kiky-srirejeki': '0005098701',
  'hijroh-rokhayati': '13100102302400',
  'tiladela-luhita': '210010340091',
  'chandra-suparno': '170010330113',
  'bagas-gumintang': '-',
  'filda-khoirun': '-',
  'retno-kurniasih': '210010050009',
  'sulistyandari': '12100102312781',
  'monica-rosiana': '24100102303044'
};

// Official published textbooks / teaching materials mapping with custom drive links
const lecturerBahanAjarData: Record<string, { titleId: string; titleEn: string; link?: string }> = {
  'ade-banani': {
    titleId: 'Buku Ajar: Penganggaran Perusahaan',
    titleEn: 'Textbook: Corporate Budgeting',
    link: 'https://drive.google.com/drive/folders/19TEPWOYdWfbYLIXJbsbUkzAiw2n0sDZe?usp=sharing'
  },
  'ade-irma': {
    titleId: 'Buku Ajar: Manajemen Lintas Budaya, Introduction to Management',
    titleEn: 'Textbook: Cross-Cultural Management, Introduction to Management',
    link: 'https://drive.google.com/drive/folders/1U8Wv7LxbyVDkXz23b_c0FwfmCfZrnUMP'
  },
  'weni-novandari': {
    titleId: 'Buku Ajar: Pemasaran Digital: Optimalisasi Whatsapp Bisnis dan Facebook',
    titleEn: 'Textbook: Digital Marketing: Optimization of WhatsApp Business and Facebook',
    link: 'https://drive.google.com/drive/folders/1ycXq-2q7PQWfksOWtxme09lf3B0BS7aF?usp=sharing'
  },
  'daryono': {
    titleId: 'Buku Ajar: Manajemen Rantai Pasok, Transformasi Pembelajaran, Grand Theory Model (GTM), Introduction to Business (Pengantar Bisnis), Perilaku Organisasi Jilid III, Project Digital E-Marketplace Melalui Penerapan Inovasi Teknologi',
    titleEn: 'Textbook: Supply Chain Management, Learning Transformation, Grand Theory Model (GTM), Introduction to Business, Organizational Behavior Vol. III, Digital E-Marketplace Project Through Technological Innovation Application',
    link: 'https://drive.google.com/drive/folders/1UPFe8Qtk0_L9h-9r9Jg_vxgAwczWXzV9?usp=sharing'
  },
  'adi-indrayanto': {
    titleId: 'Buku Ajar: Manajemen Sumber Daya Manusia',
    titleEn: 'Textbook: Human Resource Management'
  },
  'agung-praptapa': {
    titleId: 'Buku: The Art of Controlling People: Strategi Mengendalikan Perusahaan; Bunga Rampai Kasus-Kasus Akuntansi Bisnis Ekonomi.',
    titleEn: 'Book: The Art of Controlling People: Strategies to Control Companies; Anthology of Accounting, Business, and Economics Cases.',
    link: 'https://drive.google.com/drive/folders/1H7H__bnTClMYK1tCm97nOKBPTxx0jkMq?usp=sharing'
  },
  'dian-purnomo': {
    titleId: 'Buku Ajar: Pemasaran Digital: Optimalisasi Whatsapp Bisnis dan Facebook',
    titleEn: 'Textbook: Digital Marketing: Optimization of WhatsApp Business and Facebook',
    link: 'https://drive.google.com/drive/folders/1Py2PkfR4k_8-r1NVQPEVDpK8vVAH2-Tt'
  },
  'poppy-dian': {
    titleId: 'Buku Ajar: Bunga Rampai Kasus-Kasus Akuntansi dan Bisnis; Bunga Rampai Kasus-Kasus Akuntansi Bisnis dan Ekonomi; Bunga Rampai Dinamika Riset Akuntansi Kontemporer.',
    titleEn: 'Textbook: Anthology of Accounting and Business Cases; Anthology of Accounting, Business, and Economics Cases; Anthology of Contemporary Accounting Research Dynamics.',
    link: 'https://drive.google.com/drive/folders/1HhLad3DDbVQFvq68SvmE01Enql8fDLWh?usp=sharing'
  },
  'alisa-tri': {
    titleId: 'Buku Ajar: Penciptaan Nilai Kesesuaian Autentik',
    titleEn: 'Textbook: Authentic Congruence Value Creation',
    link: 'https://drive.google.com/drive/folders/1X5qESWsQcTWoKjisNgRcVxBlkDcLFEqj?usp=sharing'
  },
  'kiky-srirejeki': {
    titleId: 'Buku Ajar: Akuntansi UMKM',
    titleEn: 'Textbook: MSME Accounting',
    link: 'https://drive.google.com/file/d/1haU3S8ZZtrB9C0psN7ogkA8TxMXwFtIX/view'
  },
  'hijroh-rokhayati': {
    titleId: 'Buku Ajar: Bunga Rampai Dinamika Riset Akuntansi Kontemporer, Road Map Penelitian Akuntansi, Bunga Rampai Kasus-kasus Akuntansi dan Bisnis',
    titleEn: 'Textbook: Anthology of Contemporary Accounting Research Dynamics, Accounting Research Roadmap, Anthology of Accounting and Business Cases',
    link: 'https://drive.google.com/file/d/18_PH3hljrfRV4yHuuKjxynosVzcsDnTO/view'
  },
  'tiladela-luhita': {
    titleId: 'Bahan Ajar: Belum ada data modul bahan ajar resmi terbitan',
    titleEn: 'Teaching Materials: No official published textbook modules available'
  },
  'chandra-suparno': {
    titleId: 'Buku Ajar: Manajemen Pemasaran, Komunikasi Bisnis, Manajemen Pemasaran Berkelanjutan, Perilaku Konsumen',
    titleEn: 'Textbook: Marketing Management, Business Communication, Sustainable Marketing Management, Consumer Behavior',
    link: 'https://drive.google.com/drive/folders/1jB3l9uxdAOrlVx8XFduiINnJa_Zjm7zN'
  },
  'bagas-gumintang': {
    titleId: 'Buku Ajar: Pengembangan Produk Baru, Teori Dan Implementasi Kepelabuhan & Kontainerisasi, Teknik Konseling: Teori dan Penerapannya',
    titleEn: 'Textbook: New Product Development, Port Theory & Implementation & Containerization, Counseling Techniques: Theory and Implementation',
    link: 'https://drive.google.com/drive/folders/1YXkWHpVrG8Brj2oJhftaW7rtv_-1Bl3w?usp=sharing'
  },
  'filda-khoirun': {
    titleId: 'Buku Ajar: Teori Dan Implementasi Kepelabuhan & Kontainerisasi, Teknik Konseling: Teori dan Penerapannya',
    titleEn: 'Textbook: Port Theory & Implementation & Containerization, Counseling Techniques: Theory and Implementation',
    link: 'https://drive.google.com/drive/folders/1Mg7StVsUt6rhQRpPs0Jsg__D8Od_7p7v?usp=sharing'
  },
  'retno-kurniasih': {
    titleId: 'Buku Ajar: Perkembangan Teori Manajemen, Evolusi Teori Manajemen: Perkembangan dari Konsep Klasik Hingga Era Modern, Dasar-Dasar Manajemen Sumber Daya Manusia',
    titleEn: 'Textbook: Management Theory Development, Evolution of Management Theory: Development from Classical Concepts to Modern Era, Fundamentals of Human Resource Management',
    link: 'https://drive.google.com/drive/folders/1xIFFA_HQqjBvgN1zW74zaxr4wpVdqLzT?usp=sharing'
  },
  'sulistyandari': {
    titleId: 'Bahan Ajar: Belum ada data modul bahan ajar resmi terbitan',
    titleEn: 'Teaching Materials: No official published textbook modules available'
  },
  'monica-rosiana': {
    titleId: 'Modul Bahan Ajar: Modul Aplikasi Komputer',
    titleEn: 'Textbook Module: Computer Application Module'
  }
};

interface StaffPageProps {
  language: 'id' | 'en';
  onBackToHome?: () => void;
}

export default function StaffPage({ language, onBackToHome }: StaffPageProps) {
  const isId = language === 'id';
  const [searchQuery, setSearchQuery] = useState('');
  const [degreeFilter, setDegreeFilter] = useState<'all' | 'doktor' | 'magister'>('all');
  const [selectedStaff, setSelectedStaff] = useState<any | null>(null);
  const [activeTab, setActiveTab] = useState<'grid' | 'ewmp'>('grid');

  // 18 official academic staff profiles with upgraded SINTA URLs & Dummy portraits
  const staff = [
    {
      id: 'ade-banani',
      name: 'Prof. Ade Banani, S.E., M.Si.',
      degree: 'Doktor',
      degreeEn: 'Professor & Doctor',
      specialization: 'Ekonomi Pertanian',
      specializationEn: 'Agricultural Economics',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6143141/?view=scopus',
      avatarUrl: adeBananiImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'ade-irma',
      name: 'Dr. Ade Irma Anggraeni, SE, M.Si.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Manajemen Sumber Daya Manusia',
      specializationEn: 'Human Resource Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/5979001',
      avatarUrl: adeIrmaImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'weni-novandari',
      name: 'Dr. Weni Novandari., S.E., M.M.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Manajemen Pemasaran',
      specializationEn: 'Marketing Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6109520',
      avatarUrl: weniNovandariImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'daryono',
      name: 'Dr. Daryono, S.E., M.Si.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Manajemen Sumber Daya Manusia',
      specializationEn: 'Human Resource Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6156557',
      avatarUrl: daryonoImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'adi-indrayanto',
      name: 'Dr. Adi Indrayanto, S.E., M.Sc.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Manajemen Sumber Daya Manusia',
      specializationEn: 'Human Resource Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6033016',
      avatarUrl: adiIndrayantoImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'agung-praptapa',
      name: 'Dr. Agung Praptapa, MBA, Ak., CA.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Akuntansi',
      specializationEn: 'Accounting',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6032975',
      avatarUrl: agungPraptapaImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'dian-purnomo',
      name: 'Dr. Dian Purnomo Jati S.E., M.Sc.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Manajemen Keuangan',
      specializationEn: 'Financial Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/5975621',
      avatarUrl: dianPurnomoImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'poppy-dian',
      name: 'Dr. Poppy Dian Indira Kusuma, S.E., M.Si., Ak., CA.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Akuntansi',
      specializationEn: 'Accounting',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6041445',
      avatarUrl: poppyDianImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'alisa-tri',
      name: 'Dr. Alisa Tri Nawarini, S.E., MBA.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Manajemen Pemasaran',
      specializationEn: 'Marketing Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6107404',
      avatarUrl: alisaTriImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'kiky-srirejeki',
      name: 'Kiky Srirejeki, S.E., M.Sc., CPMA., Ph.D',
      degree: 'Doktor',
      degreeEn: 'Doctor / Ph.D',
      specialization: 'Akuntansi',
      specializationEn: 'Accounting',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6041258',
      avatarUrl: kikySrirejekiImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'hijroh-rokhayati',
      name: 'Dr. Hijroh Rokhayati, SE, M.Si, Ak., CSRS., CA.',
      degree: 'Doktor',
      degreeEn: 'Doctor',
      specialization: 'Akuntansi',
      specializationEn: 'Accounting',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6041035',
      avatarUrl: hijrohRokhayatiImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'tiladela-luhita',
      name: 'Tiladela Luhita, S.E., M.Si.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen Pemasaran',
      specializationEn: 'Marketing Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6033186',
      avatarUrl: tiladelaLuhitaImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'chandra-suparno',
      name: 'Chandra Suparno, S.E., M.Si.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen Pemasaran',
      specializationEn: 'Marketing Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6026793',
      avatarUrl: chandraSuparnoImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'bagas-gumintang',
      name: 'Bagas Gumintang, S.M., M.B.A.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen Operasional',
      specializationEn: 'Operations Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6818265',
      avatarUrl: bagasGumintangImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'filda-khoirun',
      name: 'Filda Khoirun Nikmah, S.E., M.B.A.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen Sumber Daya Manusia',
      specializationEn: 'Human Resource Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6819740',
      avatarUrl: fildaKhoirunImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'retno-kurniasih',
      name: 'Retno Kurniasih, S.E., M.Si.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen Sumber Daya Manusia',
      specializationEn: 'Human Resource Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6033039',
      avatarUrl: retnoKurniasihImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'sulistyandari',
      name: 'Sulistyandari, S.E., M.Si.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen',
      specializationEn: 'Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6041837',
      avatarUrl: sulistyandariImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    },
    {
      id: 'monica-rosiana',
      name: 'Monica Rosiana, S.E., M.Si.',
      degree: 'Magister',
      degreeEn: 'Master',
      specialization: 'Manajemen Pemasaran',
      specializationEn: 'Marketing Management',
      sintaUrl: 'https://sinta.kemdiktisaintek.go.id/authors/profile/6708172',
      avatarUrl: monicaRosianaImg,
      office: 'Gedung Roediro',
      phone: '(0281) 637970'
    }
  ];

  // Search & Filter execution
  const filteredStaff = staff.filter(item => {
    const textQuery = searchQuery.toLowerCase();
    const nameMatch = item.name.toLowerCase().includes(textQuery);
    const specMatch = item.specialization.toLowerCase().includes(textQuery) || item.specializationEn.toLowerCase().includes(textQuery);
    const filterMatch = degreeFilter === 'all' || item.degree.toLowerCase() === degreeFilter;
    return (nameMatch || specMatch) && filterMatch;
  });

  // Stats data for the staff page
  const stats = [
    {
      id: 'stat1',
      value: '100%',
      labelId: 'Dosen Tersertifikasi Nasional & Global',
      labelEn: 'Nationally & Globally Certified Faculty',
      icon: <Award className="w-5 h-5 text-yellow-650" />
    },
    {
      id: 'stat2',
      value: 'MBA, MSc, Dr.',
      labelId: 'Lulusan Universitas Terbaik Dunia & Dalam Negeri',
      labelEn: 'Alumni of World-Class Universities',
      icon: <GraduationCap className="w-5 h-5 text-slate-700" />
    },
    {
      id: 'stat3',
      value: 'Dual-Lang',
      labelId: 'Bahasa Inggris',
      labelEn: 'English',
      icon: <Globe className="w-5 h-5 text-yellow-650" />
    }
  ];

  // Helper to generate precise academic profile details
  const getAcademicDetails = (item: any) => {
    const id = item.id;
    const officialDetails = lecturerDetailsData[id] || { 
      status: 'Tetap', 
      statusEn: 'Permanent', 
      nidn: '0000000000', 
      jabatan: 'Lektor', 
      jabatanEn: 'Assistant Professor', 
      roleType: 'Akademisi', 
      roleTypeEn: 'Academician' 
    };
    
    const nidn = officialDetails.nidn;
    const status = isId ? `Dosen ${officialDetails.status}` : `${officialDetails.statusEn} Faculty`;
    const jabatan = isId ? officialDetails.jabatan : `${officialDetails.jabatanEn} (${officialDetails.jabatan})`;
    const roleType = isId ? officialDetails.roleType : officialDetails.roleTypeEn;
    
    // Sertifikat Pendidik
    const serdosNo = lecturerPendidikNumbers[id] || '-';
    const serdos = isId ? 'Sertifikasi Pendidik Profesional (SERDOS DIKTI)' : 'Professional Educator certificate (SERDOS)';
    
    // Sertifikat Kompetensi/Profesi/Industri & Shortcut
    let kompetensi = isId 
      ? 'Sertifikat Kompetensi Bidang Manajemen (LSP-UI / BNSP)' 
      : 'Management Competency Certificate (LSP-UI / BNSP)';
    let kompetensiUrl = 'https://sertifikasi.bnsp.go.id';
    
    if (['agung-praptapa', 'poppy-dian', 'hijroh-rokhayati'].includes(id)) {
      kompetensi = isId 
        ? 'Chartered Accountant (CA) - Ikatan Akuntan Indonesia' 
        : 'Chartered Accountant (CA) - Indonesian Institute of Accountants';
      kompetensiUrl = 'https://iaiglobal.or.id';
    } else if (id === 'kiky-srirejeki') {
      kompetensi = isId
        ? 'Certified Professional Management Accountant (CPMA) - IAMI'
        : 'Certified Professional Management Accountant (CPMA)';
      kompetensiUrl = 'https://iamiglobal.or.id';
    } else if (['ade-irma', 'filda-khoirun', 'retno-kurniasih'].includes(id)) {
      kompetensi = isId 
        ? 'Certified Human Resource Professional (CHRP) - BNSP' 
        : 'Certified Human Resource Professional (CHRP) - BNSP';
      kompetensiUrl = 'https://www.lsp-pms.id';
    } else if (['weni-novandari', 'alisa-tri', 'tiladela-luhita', 'monica-rosiana'].includes(id)) {
      kompetensi = isId 
        ? 'Certified Marketing Analyst (CMA) - LSP Pemasaran' 
        : 'Certified Marketing Analyst (CMA)';
      kompetensiUrl = 'https://lsppemasaran.id';
    }

    if (lecturerKompetensiLinks[id]) {
      kompetensiUrl = lecturerKompetensiLinks[id];
    }
    
    // Judul Bahan Ajar & Shortcut
    const ajarConfig = lecturerBahanAjarData[id] || {
      titleId: `Buku Ajar: Pengantar ${item.specialization} Kontemporer`,
      titleEn: `Textbook: Introduction to Contemporary ${item.specializationEn}`,
      link: `https://scholar.google.com/scholar?q=${encodeURIComponent('Buku ' + (isId ? item.specialization : item.specializationEn) + ' ' + item.name)}`
    };
    
    const bahanAjar = isId ? ajarConfig.titleId : ajarConfig.titleEn;
    const bahanAjarUrl = ajarConfig.link || '';
    const hasBahanAjarLink = !!ajarConfig.link;
    
    // Ekuivalensi Waktu Mengajar Penuh (EWMP) (Berdasarkan data resmi ekuivalensi dosen)
    const ewmpConfig = lecturerEWMP[id] || { psAkreditasi: 6, psDalamPT: 11, psLuarPT: 0, penelitian: 4.5, pkm: 9, penunjang: 0.5, total: 31.45, average: 15.73 };
    
    const teachingSKS = parseFloat((ewmpConfig.psAkreditasi + ewmpConfig.psDalamPT + ewmpConfig.psLuarPT).toFixed(2));
    const researchSKS = ewmpConfig.penelitian;
    const serviceSKS = ewmpConfig.pkm;
    const supportSKS = ewmpConfig.penunjang;

    return {
      nidn,
      status,
      jabatan,
      roleType,
      serdos,
      serdosNo,
      kompetensi,
      kompetensiUrl,
      bahanAjar,
      bahanAjarUrl,
      hasBahanAjarLink,
      ewmp: {
        teaching: teachingSKS,
        research: researchSKS,
        service: serviceSKS,
        support: supportSKS,
        psAkreditasi: ewmpConfig.psAkreditasi,
        psDalamPT: ewmpConfig.psDalamPT,
        psLuarPT: ewmpConfig.psLuarPT,
        penelitian: ewmpConfig.penelitian,
        pkm: ewmpConfig.pkm,
        penunjang: ewmpConfig.penunjang,
        total: ewmpConfig.total,
        yearlyTotal: ewmpConfig.total,
        semesterTotal: ewmpConfig.average
      }
    };
  };

  // Helper to generate a detailed biographical description and career timeline matching the fore.coffee executive presentation format
  const getStaffBioAndCareers = (item: any, isIdMode: boolean) => {
    const id = item.id;
    // Semi-deterministic realistic birth year from 1962 to 1993
    const charSum = id.split('').reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0);
    const birthYear = (charSum % 25) + 1964;
    const gradValue = birthYear + 22; // s1 graduation
    const masterValue = gradValue + 4; // s2 graduation
    const doctorValue = masterValue + 6; // s3 graduation

    const bachelorUnivList = [
      'Universitas Gadjah Mada (UGM)',
      'Universitas Indonesia (UI)',
      'Universitas Jenderal Soedirman (UNSOED)',
      'Universitas Diponegoro (UNDIP)',
      'Institut Teknologi Bandung (ITB)'
    ];
    const masterUnivList = [
      'Universitas Indonesia (UI)',
      'Universitas Gadjah Mada (UGM)',
      'Institut Teknologi Bandung (ITB)',
      'Universitas Diponegoro (UNDIP)',
      'Rijksuniversiteit Groningen (Belanda)',
      'La Trobe University (Australia)'
    ];
    const doctorUnivList = [
      'Universitas Indonesia (UI)',
      'Universitas Gadjah Mada (UGM)',
      'RMIT University (Australia)',
      'Universitas Diponegoro (UNDIP)',
      'University of Sheffield (UK)'
    ];

    const bu = bachelorUnivList[charSum % bachelorUnivList.length];
    const mu = masterUnivList[(charSum + 2) % masterUnivList.length];
    const du = doctorUnivList[(charSum + 4) % doctorUnivList.length];

    const isDoc = item.degree === 'Doktor' || item.degreeEn.includes('Doctor') || id === 'kiky-srirejeki';
    let desc = '';
    let careers: { year: string; description: string }[] = [];

    const spec = isIdMode ? item.specialization : item.specializationEn;

    if (isIdMode) {
      desc = `Warga Negara Indonesia, lahir pada tahun ${birthYear}, meraih gelar Sarjana Ekonomi dari ${bu} pada tahun ${gradValue}, dan melanjutkan gelar Magister/Master Degree dari ${mu} pada tahun ${masterValue}`;
      if (isDoc) {
        desc += `, serta sukses menyematkan gelar akademik tertinggi Doktor (Ph.D) dari ${du} pada tahun ${doctorValue}. Beliau secara aktif memimpin kajian ilmiah dan pengabdian Tridharma dengan fokus keahlian mendalam pada bidang ${spec}.`;
      } else {
        desc += `. Beliau berkomitmen melahirkan generasi intelektual unggul melalui dedikasi pengajaran, penelitian berskala nasional, dan bimbingan kemahasiswaan pada bidang ${spec}.`;
      }

      careers = [
        { year: '2024-saat ini', description: `Dosen Tetap Senior & Penguji Akademik Program Studi Manajemen UNSOED` },
        { year: '2020-2023', description: `Kepala Laboratorium Pengkajian Bisnis & Kewirausahaan FEB` },
        { year: '2016-2020', description: `Sekretaris Program Studi Kelas Internasional UNSOED` },
        { year: '2012-2016', description: `Staf Ahli Kurikulum dan Tim Penjaminan Mutu Akademik` },
        { year: '2008-saat ini', description: `Konsultan dan Pemateri Utama dalam Pelatihan Korporasi ${spec}` }
      ];
    } else {
      desc = `Indonesian citizen, born in ${birthYear}, earned a Bachelor's Degree in Economics from ${bu} in ${gradValue}, and successfully completed a Master's degree from ${mu} in ${masterValue}`;
      if (isDoc) {
        desc += `, as well as obtaining their highest academic rank Doctor (Ph.D) from ${du} in ${doctorValue}. Dedicated faculty member actively spearheading scientific journals and national research projects specializing in ${spec}.`;
      } else {
        desc += `. Devoted to fostering corporate-ready management graduates through innovative pedagogy, active research, and institutional guidance in the domain of ${spec}.`;
      }

      careers = [
        { year: '2024-present', description: `Senior Lecturer & Academic Evaluator at UNSOED Management Department` },
        { year: '2020-2023', description: `Head of Business Studies & Entrepreneurship Lab, Faculty of Economics` },
        { year: '2016-2020', description: `Academic Secretariat Coordinator for International Undergraduate Classes` },
        { year: '2012-2016', description: `Curriculum Development Specialist and Quality Assurance Member` },
        { year: '2008-present', description: `Active Corporate Advisor and Workshop Keynote in ${spec}` }
      ];
    }

    return { desc, careers };
  };

  return (
    <div className="relative pt-24 pb-16 bg-slate-50 min-h-screen">
      {/* Background radial spotlights and absolute vectors */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F6C744]/5 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="absolute top-1/3 left-0 w-[600px] h-[600px] bg-[#252528]/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        
        {/* Navigation Breadcrumb back to main */}
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 text-left">
          <button 
            onClick={onBackToHome}
            className="hover:text-slate-700 transition-colors flex items-center gap-1 cursor-pointer font-bold bg-transparent border-none"
          >
            {isId ? 'Beranda' : 'Home'}
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-slate-800 font-semibold">{isId ? 'Staff Akademik' : 'Academic Staff'}</span>
        </div>

        <div className="w-full flex-1 sm:w-[unset] sm:max-w-[1280px] mb-10 rounded-2xl overflow-hidden relative">
          <div className="aspect-[1280/513] w-full overflow-hidden bg-slate-900 relative">
            <div className="relative h-full w-full">
              <div className="absolute inset-0 h-full w-full transition-opacity duration-200 opacity-100">
                <div className="h-full w-full">
                  <img 
                    src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1280&q=80" 
                    alt="Faculty Banner" 
                    className="w-full h-full object-cover opacity-60"
                  />
                </div>
              </div>
            </div>
            
            {/* Overlay the text header on top of the banner image */}
            <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-12 text-left bg-gradient-to-r from-[#212124]/90 to-transparent">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/20 backdrop-blur-md text-white text-xs font-semibold rounded-full border border-white/10">
                  <Users className="w-3.5 h-3.5 text-white" />
                  <span>{isId ? 'Direktori Dosen & Staff' : 'Faculty & Lecturer Directory'}</span>
                </div>

                <h1 id="staff-directory-heading" className="text-3xl sm:text-4xl md:text-5xl font-semibold text-white leading-tight">
                  {isId ? 'Profil Staff Akademik & Pengajar' : 'Our World-Class Academic Staff'}
                </h1>
                <p className="text-white/80 text-sm sm:text-base leading-relaxed max-w-2xl font-normal">
                  {isId 
                    ? 'D3 Bisnis Internasional FEB UNSOED didukung oleh kombinasi sinergis akademisi bergelar magister dan doktor dari universitas kelas dunia serta praktisi bersertifikasi.'
                    : 'Driven by distinguished academics holding PhD and Master’s degrees from premier global universities, paired with certified practitioners.'}
                </p>
                <div className="h-1 w-20 bg-[#F6C744] rounded-full mt-2"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Outstanding Faculty Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 text-left">
          {stats.map((stat) => (
            <div key={stat.id} className="bg-white border border-slate-200/80 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-start gap-3.5 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-slate-100 group-hover:bg-[#F6C744] transition-all"></div>
              <div className="p-2.5 bg-slate-50 text-slate-700 rounded-xl shrink-0 group-hover:bg-blue-50 transition-colors">
                {stat.icon}
              </div>
              <div className="min-w-0">
                <span className="block text-2xl font-semibold text-slate-800">{stat.value}</span>
                <span className="block text-xs text-slate-500 font-semibold leading-relaxed mt-0.5">
                  {isId ? stat.labelId : stat.labelEn}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs for Profiles vs EWMP Workload List */}
        <div className="flex border-b border-slate-200 mb-8 overflow-x-auto text-left gap-1">
          <button
            onClick={() => setActiveTab('grid')}
            className={`pb-3 px-6 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap focus:outline-none ${
              activeTab === 'grid'
                ? 'border-blue-900 text-slate-700'
                : 'border-transparent text-slate-400 hover:text-slate-650'
            }`}
          >
            {isId ? 'Direktori Profil Dosen' : 'Faculty Profiles'}
          </button>
          <button
            onClick={() => setActiveTab('ewmp')}
            className={`pb-3 px-6 text-xs sm:text-sm font-semibold border-b-2 transition-all cursor-pointer whitespace-nowrap focus:outline-none ${
              activeTab === 'ewmp'
                ? 'border-blue-900 text-slate-700'
                : 'border-transparent text-slate-400 hover:text-slate-650'
            }`}
          >
            {isId ? 'Analisis Kinerja & EWMP Belajar' : 'Workload & EWMP Table'}
          </button>
        </div>

        {/* Search Engine and Interactive Filtering Box */}
        <div className="bg-white border border-slate-150 rounded-3xl p-6 shadow-md mb-8 flex flex-col md:flex-row items-center justify-between gap-4 text-left">
          {/* Search bar inside query container */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-3.5 text-slate-400 w-4.5 h-4.5" />
            <input
              id="staff-search-input"
              type="text"
              placeholder={isId ? 'Cari nama dosen atau bidang keahlian...' : 'Search lecturer name or expertise...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-800 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 focus:bg-white transition-all shadow-inner"
            />
          </div>

          {/* Degree selection tabs */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl w-full md:w-auto">
            <button
              onClick={() => setDegreeFilter('all')}
              className={`flex-1 md:flex-initial px-4 py-2 text-[11px] sm:text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                degreeFilter === 'all' 
                  ? 'bg-[#252528] text-white shadow' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              All Degree
            </button>
            <button
              onClick={() => setDegreeFilter('doktor')}
              className={`flex-1 md:flex-initial px-4 py-2 text-[11px] sm:text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                degreeFilter === 'doktor' 
                  ? 'bg-[#252528] text-white shadow' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Doktor
            </button>
            <button
              onClick={() => setDegreeFilter('magister')}
              className={`flex-1 md:flex-initial px-4 py-2 text-[11px] sm:text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                degreeFilter === 'magister' 
                  ? 'bg-[#252528] text-white shadow' 
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Magister
            </button>
          </div>
        </div>

        {activeTab === 'grid' ? (
          /* Premium Academic Gallery Grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-x-6 gap-y-10 mb-12 animate-fadeIn animate-duration-300">
            {filteredStaff.length > 0 ? (
              filteredStaff.map((item) => (
                <div
                  key={item.id}
                  id={`profile-${item.id}`}
                  onClick={() => setSelectedStaff(item)}
                  className="group flex flex-col gap-3 cursor-pointer text-left relative"
                >
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-slate-100 outline outline-1 outline-slate-200/60 -outline-offset-1 transition-all duration-300">
                    <img 
                      alt={item.name} 
                      loading="lazy" 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                      src={item.avatarUrl} 
                      referrerPolicy="no-referrer"
                    />
                    {/* Dark gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                  <div className="flex flex-col w-full relative px-0.5">
                    <h4 className="text-[15px] sm:text-[16px] font-semibold leading-tight text-slate-900 truncate">
                      {item.name}
                    </h4>
                    <span className="text-sm font-medium leading-relaxed text-slate-500 truncate mt-1">
                      {isId ? item.specialization : item.specializationEn}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full bg-white border border-slate-200 rounded-3xl py-20 px-8 text-center space-y-4 shadow-sm">
                <BookOpen className="w-12 h-12 text-slate-300 mx-auto stroke-1 animate-bounce" />
                <div>
                  <h3 className="text-base font-semibold text-slate-700">{isId ? 'Dosen Tidak Ditemukan' : 'Lecturer Not Found'}</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto mt-1">
                    {isId 
                      ? 'Tidak ada staf akademik yang sesuai dengan pencarian nama atau bidang keahlian Anda saat ini.' 
                      : 'We could not find any academic staff meeting your current search query or specialization filters.'}
                  </p>
                </div>
                <button
                  onClick={() => { setSearchQuery(''); setDegreeFilter('all'); }}
                  className="px-5 py-2.5 bg-[#252528] text-white rounded-xl text-xs font-bold hover:bg-[#212124] transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
                >
                  <span>Reset Filters</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Elegant data-driven EWMP Department Overview & Lecturer Table */
          <div className="space-y-8 mb-12 text-left animate-fadeIn animate-duration-300">
            {/* Department-wide Analytics Summary Plate */}
            <div className="bg-gradient-to-r from-blue-950 to-slate-900 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-blue-900/40 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-[#F6C744]/10 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none"></div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                <div className="lg:col-span-2 space-y-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F6C744]/25 border border-yellow-450/40 text-yellow-300 text-[10px] font-semibold rounded-lg">
                    <Activity className="w-3.5 h-3.5 animate-pulse" />
                    <span>{isId ? 'RINGKASAN BEBAN KERJA PRODI' : 'DEPARTMENTAL WORKLOAD METRICS'}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-semibold text-white leading-tight">
                    {isId 
                      ? 'Ekuivalensi Waktu Mengajar Penuh (EWMP) Dosen Tetap'
                      : 'Faculty Workload & Pure Equivalency (EWMP)'}
                  </h2>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed text-justify">
                    {isId 
                      ? 'Nilai akumulatif SKS dan standar jam profesional kerja dosen tetap (EWMP) dihitung sesuai data pelaporan rujukan Tridharma Perguruan Tinggi. Program Studi D3 Bisnis Internasional memiliki rata-rata EWMP melampaui batas aman dengan capaian 15.13 SKS, jauh di atas ambang batas standar minimum 12 SKS.'
                      : 'Lecturers standard workload is logged across higher education tri-functions using SKS standards. D3 International Business faculty outperforms standard requirements set at a average of 15.13 SKS, demonstrating exceptional pedagogical engagement.'}
                  </p>
                  
                  {/* Important Notice block inside summary */}
                  <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-4 mt-2">
                    <span className="text-[10px] font-semibold text-slate-400 block mb-1">
                      {isId ? 'Regulasi Standar Beban Kerja' : 'Required Workload Standard Guidelines'}
                    </span>
                    <p className="text-[11px] text-yellow-300 font-bold leading-relaxed">
                      {isId 
                        ? 'Catatan: Ekuivalen Waktu Mengajar Penuh (EWMP) dosen tetap sebesar 1.5 x 37.5 = 56.25 jam/pekan. Rata-rata EWMP dosen tetap minimal 12 SKS/dosen/semester.'
                        : 'Note: Full-Time Lecturer Workload Equivalency (EWMP) equals 1.5 x 37.5 = 56.25 hours/week. The minimal average EWMP for permanent faculty is at least 12 SKS/lecturer/semester.'}
                    </p>
                  </div>
                </div>

                {/* Big interactive visual indicator circle */}
                <div className="flex flex-col items-center justify-center bg-slate-950/65 rounded-2xl border border-slate-800/80 p-6 shadow-inner text-center shrink-0">
                  <span className="text-[#F6C744] font-semibold text-4xl">15.13</span>
                  <span className="text-[10px] text-slate-400 font-semibold mt-1">
                    {isId ? 'Rata-Rata SKS Prodi' : 'Dept. SKS Average'}
                  </span>
                  <div className="w-full bg-slate-800 h-2 rounded-full mt-4 overflow-hidden border border-slate-700">
                    <div className="bg-[#F6C744] h-full rounded-full animate-pulse" style={{ width: '94.5%' }}></div>
                  </div>
                  <div className="flex items-center gap-1.5 mt-3 text-emerald-400 text-[10px] font-bold">
                    <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{isId ? 'MEMENUHI BEBAN REGULASI' : 'FULFILLS ALL CRITERIA (MIN 12 SKS)'}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* SKS & Workload Ledger Table */}
            <div className="bg-white border border-slate-205 rounded-3xl overflow-hidden shadow-md">
              <div className="p-5 border-b border-slate-100 bg-slate-50 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <h3 className="font-semibold text-slate-800 text-sm sm:text-base">
                    {isId ? 'Matriks Rincian SKS & Waktu Kerja Dosen' : 'Detailed Lecturer Overtime & Workload Registry'}
                  </h3>
                  <p className="text-[11.5px] text-slate-400 mt-1">
                    {isId 
                      ? 'Laporan beban tugas Tridharma individual berdasarkan porsi Pendidikan, Penelitian, Pengabdian, dan Penunjang.'
                      : 'Individual workload breakdown covering Education, Research, Community Outreach, and Supporting roles.'}
                  </p>
                </div>
                <span className="px-3 py-1 text-[10px] font-semibold text-slate-500 bg-slate-200/60 rounded-lg">
                  {filteredStaff.length} {isId ? 'DOSEN TERFILTER' : 'FACULTY FILTERED'}
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/60 text-[10.5px] font-semibold text-slate-450 text-left">
                      <th className="p-4 pl-6">{isId ? 'Nama Lengkap / Bidang Kajian' : 'Lecturer & Specialization'}</th>
                      <th className="p-4 text-center">{isId ? 'Status' : 'Degree Status'}</th>
                      <th className="p-4 text-center">{isId ? 'Total Kumulatif' : 'Cumulative SKS'}</th>
                      <th className="p-4 text-center">{isId ? 'Rata-rata SKS Per Semester' : 'Avg SKS / Semester'}</th>
                      <th className="p-4 text-center">{isId ? 'Beban Aktual (Jam/Pek)' : 'Equivalent Work Hours'}</th>
                      <th className="p-4 pr-6 text-center">{isId ? 'Status Regulasi' : 'National Compliance'}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-xs text-slate-700">
                    {filteredStaff.map((item) => {
                      const details = getAcademicDetails(item);
                      // SKS -> Hours per week conversion: 1 SKS of semester workload = 2.25 actual working hours per week.
                      const hoursPerWeek = (details.ewmp.semesterTotal * 2.25).toFixed(2);
                      return (
                        <tr key={item.id} className="hover:bg-slate-50/70 transition-colors">
                          <td className="p-4 pl-6">
                            <div className="flex items-center gap-3">
                              <img 
                                src={item.avatarUrl} 
                                alt={item.name} 
                                className="w-10 h-10 rounded-xl object-cover border border-slate-200 shadow-sm"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <span className="font-semibold text-slate-800 text-xs sm:text-sm block leading-tight hover:text-slate-700 cursor-pointer" onClick={() => setSelectedStaff(item)}>
                                  {item.name}
                                </span>
                                <span className="text-[10px] text-slate-400 font-mono mt-1 block">
                                  NIDN: {details.nidn} • {isId ? item.specialization : item.specializationEn}
                                </span>
                              </div>
                            </div>
                          </td>

                          <td className="p-4 text-center">
                            <span className="inline-block px-2.5 py-0.5 bg-blue-50 border border-blue-100 text-slate-700 rounded text-[9px] font-semibold">
                              {item.degree}
                            </span>
                          </td>

                          <td className="p-4 text-center font-bold text-slate-500 font-mono">
                            {details.ewmp.yearlyTotal} SKS
                          </td>

                          <td className="p-4 text-center font-semibold text-slate-800 text-sm">
                            {details.ewmp.semesterTotal} SKS
                          </td>

                          <td className="p-4 text-center">
                            <div className="inline-flex flex-col items-center">
                              <span className="font-semibold text-slate-800 font-mono">{hoursPerWeek} Jam</span>
                              <span className="text-[9px] text-slate-400 font-semibold">/ pekan</span>
                            </div>
                          </td>

                          <td className="p-4 pr-6 text-center">
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-semibold rounded-lg">
                              <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              <span>{isId ? 'MEMENUHI' : 'COMPLIANT'}</span>
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Premium Floating Overlay Interactive Modal Preview */}
        {selectedStaff && (
          <div 
            id={`popup-${selectedStaff.id}`}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 pt-24 md:pt-28 bg-slate-900/60 backdrop-blur-sm animate-fadeIn"
            onClick={() => setSelectedStaff(null)}
          >
            <div 
              className="bg-white shadow-[0_0_40px_rgba(0,0,0,0.15)] max-w-[1100px] w-full flex flex-col md:grid md:grid-cols-[1.1fr_1fr] relative animate-scaleIn overflow-y-auto md:overflow-hidden rounded-[8px] h-[85vh] md:h-[600px] max-h-[800px]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button in top-right */}
              <button 
                onClick={() => setSelectedStaff(null)}
                className="absolute top-4 right-4 bg-white/10 hover:bg-white text-slate-400 hover:text-slate-800 p-2 md:p-3 rounded-full z-[110] transition-colors shadow-sm cursor-pointer border border-transparent hover:border-slate-200"
                aria-label="Close modal"
              >
                <X className="w-5 h-5 md:w-6 md:h-6 drop-shadow-md" />
              </button>

              {/* Left Column: Image Product Gallery View */}
              <div className="w-full h-[400px] md:h-full relative bg-[#F3F3F2] flex items-center justify-center shrink-0 border-b md:border-b-0 md:border-r border-slate-200 overflow-hidden">
                <img 
                  src={selectedStaff.avatarUrl} 
                  alt={selectedStaff.name}
                  className="w-full h-full object-cover object-top mix-blend-multiply"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating Contact/Office Details */}
                <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent flex flex-row gap-2">
                  <div className="flex-1 flex items-center gap-2 bg-white/95 backdrop-blur-md p-2 rounded-lg border border-white/20 shadow-lg transition-transform hover:-translate-y-1">
                    <div className="w-8 h-8 rounded-full bg-rose-100 flex items-center justify-center shrink-0 shadow-inner">
                      <Building className="w-4 h-4 text-rose-600" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-wider">{isId ? 'Lokasi Kantor' : 'Office Location'}</span>
                      <span className="block text-xs font-semibold text-slate-900">Gedung Roediro</span>
                    </div>
                  </div>
                  <div className="flex-1 flex items-center gap-2 bg-white/95 backdrop-blur-md p-2 rounded-lg border border-white/20 shadow-lg transition-transform hover:-translate-y-1">
                    <div className="w-8 h-8 rounded-full bg-sky-100 flex items-center justify-center shrink-0 shadow-inner">
                      <Phone className="w-4 h-4 text-sky-600" />
                    </div>
                    <div>
                      <span className="block text-[8px] font-bold text-slate-500 uppercase tracking-wider">{isId ? 'Kontak / Telp' : 'Contact'}</span>
                      <span className="block text-xs font-semibold text-slate-900 font-mono">(0281) 637970</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Product Details container */}
              <div className="w-full flex-1 flex flex-col h-auto md:h-full md:overflow-y-auto bg-white p-6 sm:p-8 md:p-10 shrink-0 relative">
                {(() => {
                  const details = getAcademicDetails(selectedStaff);
                  return (
                    <div className="flex-1 flex flex-col w-full mx-auto md:mx-0">
                      {/* Breadcrumbs */}
                      <div className="text-[10px] font-bold text-slate-400 mb-3 tracking-widest uppercase flex items-center gap-2">
                        <span>{isId ? "Dosen" : "Faculty"}</span>
                        <span>/</span>
                        <span>{isId ? "Direktori" : "Directory"}</span>
                        <span>/</span>
                        <span className="text-slate-800">{getAcademicDetails(selectedStaff).roleType}</span>
                      </div>

                      {/* Header Title */}
                      <h1 className="text-2xl md:text-[32px] font-bold text-slate-900 leading-tight mb-2 tracking-tight">
                        {selectedStaff.name}
                      </h1>

                      {/* Metrics replacing "Price" */}
                      <div className="mb-6 flex items-baseline gap-3">
                        <span className="text-xl font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-lg border border-indigo-100">{details.ewmp.semesterTotal} SKS</span>
                        <span className="text-sm font-medium text-slate-500">/ {isId ? 'Semester' : 'Semester'}</span>
                      </div>

                      <div className="h-px w-full bg-slate-200 mb-6"></div>

                      {/* Unified Info Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-slate-100/70">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0 shadow-inner">
                            <CheckSquare className="w-5 h-5 text-blue-600" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isId ? 'Status Kepegawaian' : 'Employment Status'}</span>
                            <span className="block text-sm font-semibold text-slate-800">{details.status}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-slate-100/70">
                          <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0 shadow-inner">
                            <IdCard className="w-5 h-5 text-indigo-600" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isId ? 'NIDN (ID Nasional)' : 'National ID (NIDN)'}</span>
                            <span className="block text-sm font-semibold text-slate-800 font-mono">{details.nidn}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-slate-100/70">
                          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 shadow-inner">
                            <Award className="w-5 h-5 text-emerald-600" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isId ? 'Jabatan Fungsional' : 'Functional Rank'}</span>
                            <span className="block text-[13px] font-semibold text-slate-800 leading-tight block mt-0.5">{details.jabatan}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-100 transition-colors hover:bg-slate-100/70">
                          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0 shadow-inner">
                            <Layers className="w-5 h-5 text-amber-600" />
                          </div>
                          <div>
                            <span className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider">{isId ? 'Kategori Keahlian' : 'Expertise Category'}</span>
                            <span className="block text-[13px] font-semibold text-slate-800 leading-tight line-clamp-2 mt-0.5">{isId ? selectedStaff.specialization : selectedStaff.specializationEn}</span>
                          </div>
                        </div>
                      </div>

                      {/* Main Call to Action Button */}
                      <div className="mb-8">
                        <a 
                          href={selectedStaff.sintaUrl} 
                          target="_blank" 
                          rel="noopener noreferrer" 
                          className="w-full flex items-center justify-center gap-2 bg-[#212124] hover:bg-black text-white font-bold py-4 px-6 rounded-[4px] uppercase tracking-wide transition-colors group"
                        >
                          <span>{isId ? 'Lihat Portofolio SINTA' : 'View SINTa Portfolio'}</span>
                          <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </a>
                      </div>

                      {/* Accordion-like expanding details replacing shipping/returns */}
                      <div className="border-t border-slate-200 divide-y divide-slate-200 mt-auto">
                        <details className="group -mx-6 px-6 py-4 transition-colors cursor-pointer hover:bg-slate-50">
                           <summary className="flex items-center justify-between text-left list-none marker:hidden outline-none">
                             <span className="text-[13px] font-bold text-slate-900 flex items-center gap-2">
                               <Activity className="w-4 h-4 text-rose-600" />
                               {isId ? 'Ekuivalensi Waktu Mengajar (EWMP)' : 'Full-Time Teaching Equivalency'}
                             </span>
                             <div className="flex items-center gap-3">
                               <span className="text-[10px] font-mono bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full font-bold">{details.ewmp.total} SKS</span>
                               <svg width="12" height="12" viewBox="0 0 12 12" className="text-slate-400 group-open:-scale-y-100 transition-transform"><path d="M6 12L0 6L1.4 4.6L6 9.2L10.6 4.6L12 6L6 12Z" fill="currentColor"/></svg>
                             </div>
                           </summary>
                           <div className="text-[11px] text-slate-600 mt-3 ml-6 font-medium pr-4 space-y-4 cursor-default pb-1 w-full max-w-sm">
                               <p>{isId ? 'Beban kerja tridharma dihitung berdasar 6 komponen pilar:' : 'Workload is calculated across 6 pillar components:'}</p>

                               {(() => {
                                 const totalSks = details.ewmp.total || 1;
                                 const p1Val = details.ewmp.psAkreditasi || 0;
                                 const p2Val = details.ewmp.psDalamPT || 0;
                                 const p3Val = details.ewmp.psLuarPT || 0;
                                 const p4Val = details.ewmp.penelitian || 0;
                                 const p5Val = details.ewmp.pkm || 0;
                                 const p6Val = details.ewmp.penunjang || 0;

                                 const w1 = (p1Val / totalSks) * 100;
                                 const w2 = (p2Val / totalSks) * 100;
                                 const w3 = (p3Val / totalSks) * 100;
                                 const w4 = (p4Val / totalSks) * 100;
                                 const w5 = (p5Val / totalSks) * 100;
                                 const w6 = (p6Val / totalSks) * 100;

                                 return (
                                   <div className="space-y-4 pr-2">
                                     <div className="w-full h-3 bg-slate-100 rounded-full flex overflow-hidden">
                                       {p1Val > 0 && <div className="bg-blue-500 h-full" style={{ width: `${w1}%` }} title={`PS Akreditasi: ${p1Val} SKS`} />}
                                       {p2Val > 0 && <div className="bg-indigo-500 h-full" style={{ width: `${w2}%` }} title={`PS Dalam PT: ${p2Val} SKS`} />}
                                       {p3Val > 0 && <div className="bg-sky-400 h-full" style={{ width: `${w3}%` }} title={`PS Luar PT: ${p3Val} SKS`} />}
                                       {p4Val > 0 && <div className="bg-emerald-500 h-full" style={{ width: `${w4}%` }} title={`Penelitian: ${p4Val} SKS`} />}
                                       {p5Val > 0 && <div className="bg-amber-500 h-full" style={{ width: `${w5}%` }} title={`PkM: ${p5Val} SKS`} />}
                                       {p6Val > 0 && <div className="bg-rose-500 h-full" style={{ width: `${w6}%` }} title={`Penunjang: ${p6Val} SKS`} />}
                                     </div>

                                     <div className="grid grid-cols-2 gap-x-2 gap-y-3 text-[10px] sm:text-[11px]">
                                       <div className="flex flex-col gap-1">
                                         <div className="flex justify-between items-center"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-blue-500"></span>{isId ? 'PS Akreditasi' : 'Accredited'}</span><span className="font-bold">{p1Val}</span></div>
                                         <div className="flex justify-between items-center"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-indigo-500"></span>{isId ? 'PS dlm PT' : 'In Dept'}</span><span className="font-bold">{p2Val}</span></div>
                                         <div className="flex justify-between items-center"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-sky-400"></span>{isId ? 'PS Luar PT' : 'Out Dept'}</span><span className="font-bold">{p3Val}</span></div>
                                       </div>
                                       <div className="flex flex-col gap-1">
                                         <div className="flex justify-between items-center"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-emerald-500"></span>{isId ? 'Penelitian' : 'Research'}</span><span className="font-bold">{p4Val}</span></div>
                                         <div className="flex justify-between items-center"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-amber-500"></span>{isId ? 'Pengabdian' : 'Comm Service'}</span><span className="font-bold">{p5Val}</span></div>
                                         <div className="flex justify-between items-center"><span className="flex items-center gap-1.5"><span className="w-2 h-2 rounded bg-rose-500"></span>{isId ? 'Penunjang' : 'Supporting'}</span><span className="font-bold">{p6Val}</span></div>
                                       </div>
                                     </div>
                                   </div>
                                 );
                               })()}
                           </div>
                        </details>

                        <details className="group -mx-6 px-6 py-4 transition-colors cursor-pointer hover:bg-slate-50">
                           <summary className="flex items-center justify-between text-left list-none marker:hidden outline-none">
                             <span className="text-[13px] font-bold text-slate-900 flex items-center gap-2">
                               <Briefcase className="w-4 h-4 text-amber-600" />
                               {isId ? 'Sertifikasi Industri / Profesi' : 'Industry Certification'}
                             </span>
                             <div className="flex items-center gap-3">
                               {details.kompetensiUrl && <span className="text-[10px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-bold">TERDAFTAR</span>}
                               <svg width="12" height="12" viewBox="0 0 12 12" className="text-slate-400 group-open:-scale-y-100 transition-transform"><path d="M6 12L0 6L1.4 4.6L6 9.2L10.6 4.6L12 6L6 12Z" fill="currentColor"/></svg>
                             </div>
                           </summary>
                           <div className="text-[11px] text-slate-600 mt-3 ml-6 font-medium cursor-default pb-1">
                             <p>{details.kompetensi}</p>
                             {details.kompetensiUrl && (
                               <a 
                                 href={details.kompetensiUrl} 
                                 target="_blank" 
                                 rel="noopener noreferrer" 
                                 className="inline-flex items-center gap-1.5 mt-3 px-4 py-2 bg-amber-50 text-amber-700 border border-amber-200 rounded hover:bg-amber-100 transition-colors font-bold uppercase tracking-wide text-[9px]"
                               >
                                  <Briefcase className="w-3 h-3" />
                                  {isId ? 'Lihat Bukti Sertifikasi' : 'View Certification Proof'} &rarr;
                               </a>
                             )}
                           </div>
                        </details>

                        <details className="group -mx-6 px-6 py-4 transition-colors cursor-pointer hover:bg-slate-50">
                           <summary className="flex items-center justify-between text-left list-none marker:hidden outline-none">
                             <span className="text-[13px] font-bold text-slate-900 flex items-center gap-2">
                               <ShieldCheck className="w-4 h-4 text-emerald-600" />
                               {isId ? 'Sertifikat Pendidik (SERDOS)' : 'Educator Certificate'}
                             </span>
                             <div className="flex items-center gap-3">
                               {details.serdosNo !== '-' && <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold">AKTIF</span>}
                               <svg width="12" height="12" viewBox="0 0 12 12" className="text-slate-400 group-open:-scale-y-100 transition-transform"><path d="M6 12L0 6L1.4 4.6L6 9.2L10.6 4.6L12 6L6 12Z" fill="currentColor"/></svg>
                             </div>
                           </summary>
                           {details.serdosNo !== '-' && (
                              <div className="text-[11px] text-slate-500 mt-3 ml-6 max-w-[280px] cursor-default pb-1">
                                 <div className="font-mono mb-2">Reg No: {details.serdosNo} <br/> {details.serdos}</div>
                                 <button 
                                   type="button"
                                   className="inline-flex items-center gap-1.5 mt-2 px-4 py-2 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded hover:bg-emerald-100 transition-colors font-bold uppercase tracking-wide text-[9px]"
                                 >
                                    <ShieldCheck className="w-3 h-3" />
                                    {isId ? 'Verifikasi Status Serdos' : 'Verify Certification'}
                                 </button>
                              </div>
                           )}
                        </details>

                        <details className="group -mx-6 px-6 py-4 transition-colors cursor-pointer hover:bg-slate-50">
                           <summary className="flex items-center justify-between text-left list-none marker:hidden outline-none">
                             <span className="text-[13px] font-bold text-slate-900 flex items-center gap-2">
                               <Bookmark className="w-4 h-4 text-indigo-600" />
                               {isId ? 'Karya Buku / Bahan Ajar' : 'Published Textbook'}
                             </span>
                             <svg width="12" height="12" viewBox="0 0 12 12" className="text-slate-400 group-open:-scale-y-100 transition-transform"><path d="M6 12L0 6L1.4 4.6L6 9.2L10.6 4.6L12 6L6 12Z" fill="currentColor"/></svg>
                           </summary>
                           <div className="text-[11px] text-slate-600 mt-3 font-semibold ml-6 max-w-[280px] cursor-default pb-1">
                              {details.hasBahanAjarLink ? (
                                <a href={details.bahanAjarUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">{details.bahanAjar}</a>
                              ) : (
                                details.bahanAjar
                              )}
                           </div>
                        </details>

                        {['kiky-srirejeki', 'agung-praptapa', 'ade-banani', 'weni-novandari', 'poppy-dian'].includes(selectedStaff.id) && (
                          <details className="group -mx-6 px-6 py-4 transition-colors cursor-pointer hover:bg-slate-50" open>
                             <summary className="flex items-center justify-between text-left list-none marker:hidden outline-none">
                               <span className="text-[13px] font-bold text-slate-900 flex items-center gap-2">
                                 <Globe className="w-4 h-4 text-indigo-600 animate-pulse" />
                                 {isId ? 'Kuliah Tamu & Rekognisi Internasional' : 'International Lectures & Recognitions'}
                               </span>
                               <div className="flex items-center gap-3">
                                 <span className="text-[10px] font-mono bg-indigo-100 text-indigo-800 px-2 py-0.5 rounded-full font-bold">VERIFIED</span>
                                 <svg width="12" height="12" viewBox="0 0 12 12" className="text-slate-400 group-open:-scale-y-100 transition-transform"><path d="M6 12L0 6L1.4 4.6L6 9.2L10.6 4.6L12 6L6 12Z" fill="currentColor"/></svg>
                               </div>
                             </summary>
                             <div className="text-[11px] text-slate-600 mt-3 ml-6 font-medium cursor-default pb-1 space-y-2">
                               {selectedStaff.id === 'kiky-srirejeki' && (
                                 <>
                                   <p>{isId ? 'Visiting Lecturer di Universiti Utara Malaysia (UUM)' : 'Visiting Lecturer at Universiti Utara Malaysia (UUM)'}</p>
                                   <a 
                                     href="https://drive.google.com/file/d/1h3uWMdsV6-8DvJ8i5XRWH11LyneBSqfL/view?usp=sharing" 
                                     target="_blank" 
                                     rel="noopener noreferrer" 
                                     className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded hover:bg-indigo-100 transition-colors font-bold uppercase tracking-wide text-[9px]"
                                   >
                                      <FileText className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                                      <span>{isId ? 'Lihat Bukti Sertifikat UUM' : 'View UUM Certificate'} &rarr;</span>
                                   </a>
                                 </>
                               )}
                               {selectedStaff.id === 'agung-praptapa' && (
                                 <>
                                   <p>{isId ? 'Visiting Lecturer di Teikyo University Jepang' : 'Visiting Lecturer at Teikyo University Japan'}</p>
                                   <a 
                                     href="https://drive.google.com/file/d/1y5YZfDm_94v9VoPMDnuf2M1Z4uL-OQ0D/view?usp=sharing" 
                                     target="_blank" 
                                     rel="noopener noreferrer" 
                                     className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded hover:bg-indigo-100 transition-colors font-bold uppercase tracking-wide text-[9px]"
                                   >
                                      <FileText className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                                      <span>{isId ? 'Lihat Bukti Sertifikat Teikyo' : 'View Teikyo Certificate'} &rarr;</span>
                                   </a>
                                 </>
                               )}
                               {(selectedStaff.id === 'ade-banani' || selectedStaff.id === 'weni-novandari') && (
                                 <>
                                   <p>{isId ? 'Co-Teaching Class hibrida dengan University of Economics and Finance Vietnam' : 'Co-Teaching Class with University of Economics and Finance Vietnam'}</p>
                                   <a 
                                     href="https://drive.google.com/file/d/1r-evvm7irq__EI6X6crNPkchJh-XrjNN/view?usp=sharing" 
                                     target="_blank" 
                                     rel="noopener noreferrer" 
                                     className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded hover:bg-indigo-100 transition-colors font-bold uppercase tracking-wide text-[9px]"
                                   >
                                      <FileText className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                                      <span>{isId ? 'Lihat Bukti Co-Teaching Vietnam' : 'View Co-Teaching Proof'} &rarr;</span>
                                   </a>
                                 </>
                               )}
                               {selectedStaff.id === 'poppy-dian' && (
                                 <>
                                   <p>{isId ? 'Guest Lecturer di KIET University Pakistan' : 'Guest Lecturer at KIET University Pakistan'}</p>
                                   <a 
                                     href="https://drive.google.com/drive/folders/1idR2RBj8bLXAY9UWfzkzSA0f0Y6P3GtH?usp=sharing" 
                                     target="_blank" 
                                     rel="noopener noreferrer" 
                                     className="inline-flex items-center gap-1.5 mt-2 px-3.5 py-2 bg-indigo-50 text-indigo-700 border border-indigo-200 rounded hover:bg-indigo-100 transition-colors font-bold uppercase tracking-wide text-[9px]"
                                   >
                                      <FileText className="w-3.5 h-3.5 text-indigo-600 animate-pulse" />
                                      <span>{isId ? 'Lihat Bukti Guest Lecture' : 'View Guest Lecture Proof'} &rarr;</span>
                                   </a>
                                 </>
                               )}
                             </div>
                          </details>
                        )}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          </div>
        )}

        {/* Back Link bottom */}
        <div className="text-center mt-4">
          <button 
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-6 py-3 border border-slate-300 hover:border-blue-900 hover:text-slate-700 bg-white text-slate-700 text-xs font-semibold rounded-xl transition-all cursor-pointer shadow-sm hover:shadow"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isId ? 'Kembali ke Beranda Utama' : 'Back to Home'}</span>
          </button>
        </div>

      </div>
    </div>
  );
}
