/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface StudyProgram {
  id: string;
  name: string;
  degree: 'D3' | 'S1' | 'S2' | 'S3' | 'Profesi';
  description: string;
  accreditation: 'Unggul' | 'A' | 'Baik Sekali' | 'Baik' | 'Internasional';
  features: string[];
  careerPaths: string[];
  duration: string; // e.g., "8 Semester"
  iconName: string; // Lucide icon identifier
}

export interface Testimonial {
  id: string;
  name: string;
  role: string; // e.g. "Alumni, Kemenkeu", "Mahasiswa Aktif"
  content: string;
  rating: number; // usually 4 or 5
  year: string;
  avatarSeed: string; // For picsum photos
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'Pendaftaran' | 'Akademik' | 'Fasilitas' | 'Karir';
}

export interface AdmissionPath {
  id: string;
  name: string;
  description: string;
  timeline: string;
  requirements: string[];
  link: string;
}
