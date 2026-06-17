import React, { useState } from 'react';
import { MapPin, Phone, Clock, Mail, Send, CheckCircle, Info } from 'lucide-react';

interface ContactProps {
  language: 'id' | 'en';
}

export default function Contact({ language }: ContactProps) {
  const isId = language === 'id';

  // Contact Form States
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderSubject, setSenderSubject] = useState('Pendaftaran');
  const [senderMessage, setSenderMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName || !senderEmail || !senderMessage) return;

    setIsSubmitting(true);
    
    const subjectPrefix = isId ? 'Inkuiri Akademik D3BI' : 'D3BI Academic Inquiry';
    const mailtoSubject = encodeURIComponent(`[${subjectPrefix}] - ${senderSubject}: ${senderName}`);
    const mailtoBody = encodeURIComponent(
      `Halo Sekretariat D3 Bisnis Internasional FEB UNSOED,\n\n` +
      `Saya ingin mengajukan pertanyaan/pesan berikut:\n\n` +
      `-------------------------------------------\n` +
      `Nama Pengirim : ${senderName}\n` +
      `E-mail Aktif  : ${senderEmail}\n` +
      `Kategori/Topik: ${senderSubject}\n` +
      `-------------------------------------------\n\n` +
      `Pesan:\n${senderMessage}\n\n` +
      `Terima kasih.`
    );
    const mailtoUrl = `mailto:bisnis.internasional3@unsoed.ac.id?subject=${mailtoSubject}&body=${mailtoBody}`;

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      
      // Open standard mailto link
      window.location.href = mailtoUrl;
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-slate-200 text-slate-700 text-xs font-semibold rounded-full shadow-sm mb-3">
            <Info className="w-3.5 h-3.5 text-emerald-500" />
            <span>{isId ? 'Kontak & Lokasi' : 'Contact & Location'}</span>
          </div>
          <h2 id="contact-heading" className="text-3xl sm:text-4xl font-semibold text-brand-gray-700">
            {isId ? 'Hubungi Hub Layanan Kami' : 'Contact Our Service Hub'}
          </h2>
          <p className="mt-4 text-slate-500 text-sm sm:text-base leading-relaxed font-normal">
            {isId 
              ? 'Butuh klarifikasi lebih mendalam tentang program kuliah atau pendaftaran? Tim Customer Service kami siap meladeni dengan prima.'
              : 'Need deeper clarification on our academic curriculum or admissions? Our support team is ready to deliver excellent assistance.'}
          </p>
        </div>

        {/* Contact Info, Map, & Interactive Contact Form Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left Block: Campus Info Details + Live IFrame Google Maps - 7 Cols */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* Campus Coordinates Info Card */}
            <div className="bg-white/90 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-slate-200/60 shadow-lg grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Alamat */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 text-slate-700 mb-3">
                  <div className="p-2 rounded-lg bg-slate-50 text-slate-700 border border-slate-100">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold">{isId ? 'Alamat Kampus' : 'Campus Address'}</span>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm font-normal leading-relaxed">
                  Jl. Prof. HR Boenyamin No. 708, Purwokerto 53122.
                </p>
              </div>

              {/* Kontak */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 text-slate-700 mb-3">
                  <div className="p-2 rounded-lg bg-slate-50 text-slate-700 border border-slate-100">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold">{isId ? 'Telepon Kontak' : 'Contact Phone'}</span>
                </div>
                <p className="text-slate-800 text-sm font-medium tracking-wide leading-relaxed">
                  (0281) 637970
                </p>
                <p className="text-slate-500 text-[11px] mt-1 font-medium">E-mail: bisnis.internasional3@unsoed.ac.id</p>
              </div>

              {/* Operasional */}
              <div className="flex flex-col">
                <div className="flex items-center gap-2.5 text-slate-700 mb-3">
                  <div className="p-2 rounded-lg bg-slate-50 text-slate-700 border border-slate-100">
                    <Clock className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-semibold">{isId ? 'Jam Layanan' : 'Support Hours'}</span>
                </div>
                <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
                  {isId ? (
                    <>Buka Senin - Jumat, mulai dari <strong>pukul 09.00 WIB</strong> hingga sore hari.</>
                  ) : (
                    <>Open Monday - Friday, from <strong>09.00 AM WIB</strong> until evening hours.</>
                  )}
                </p>
              </div>

            </div>

            {/* Live Interactive Map Showcase Embed Container */}
            <div className="flex-1 bg-white/90 backdrop-blur-md p-4 rounded-3xl border border-slate-200/60 h-[320px] sm:h-auto min-h-[300px] flex flex-col shadow-lg animate-fadeIn">
              <div className="flex items-center justify-between mb-3.5 px-1.5">
                <span className="text-slate-700 font-semibold text-xs flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  {isId ? 'Rute Google Maps Terintegrasi' : 'Integrated Google Maps Router'}
                </span>
                <span className="text-[10px] text-slate-400 font-medium">{isId ? 'Buka map interaktif' : 'Open Interactive Map'}</span>
              </div>
              
              <div className="flex-1 rounded-2xl overflow-hidden border border-slate-200 relative">
                {/* Official exact iframe Google Maps of FEB UNSOED Purwokerto */}
                <iframe
                  id="google-maps-frame"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.4526649727464!2d109.2483861!3d-7.4140026!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e655e37a2f5f147%3A0xc6ad39b2518e268a!2sFakultas%20Ekonomi%20dan%20Bisnis%20UNSOED!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={isId ? "Peta Lokasi FEB Unsoed" : "FEB Unsoed Map Location"}
                  className="absolute inset-0 w-full h-full"
                ></iframe>
              </div>
            </div>

          </div>

          {/* Right Block: Elegant Contact Email Messenger Form - 5 Cols */}
          <div className="lg:col-span-5 bg-white/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-center animate-fadeIn">
            <h3 className="text-slate-800 font-semibold text-lg mb-2">{isId ? 'Kirim Pesan Layanan' : 'Send Service Message'}</h3>
            <p className="text-slate-500 text-xs mb-6 font-medium">
              {isId 
                ? 'Punya pertanyaan seputar kurikulum ekspor-impor, sertifikasi PPJK, magang eksternal, atau pendaftaran D3 Bisnis Internasional? Kirim pesan Anda.'
                : 'Have queries regarding export-import curriculum, PPJK certifications, global internships, or admissions? Mail us directly.'}
            </p>

             {submitSuccess ? (
              <div className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl text-center flex flex-col items-center justify-center space-y-4 animate-scaleIn w-full">
                <div className="w-12 h-12 rounded-full bg-emerald-100 border border-emerald-200 text-emerald-600 flex items-center justify-center animate-bounce">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-slate-800 font-bold text-sm sm:text-base">{isId ? 'Membuka Aplikasi Email Anda...' : 'Launching Your Mail App...'}</h4>
                  <p className="text-slate-600 text-xs mt-1.5 leading-relaxed">
                    {isId 
                      ? 'Kami telah memformat pesan Anda secara otomatis dan membukanya di sistem surat default Anda.'
                      : 'We have preconfigured your service message and requested your default mail application to open.'}
                  </p>
                  <p className="text-slate-500 text-[10px] mt-2 bg-emerald-100/40 p-2.5 rounded-lg border border-emerald-200/50 leading-relaxed">
                    {isId
                      ? 'Jika aplikasi email Anda tidak terbuka otomatis setelah beberapa detik, Anda dapat mengklik tombol kirim manual di bawah ini:'
                      : 'If your mailing client fails to launch automatically inside this workspace, please use the manual trigger below:'}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-1.5">
                  <a
                    href={`mailto:bisnis.internasional3@unsoed.ac.id?subject=${encodeURIComponent(`[${isId ? 'Inkuiri Akademik D3BI' : 'D3BI Academic Inquiry'}] - ${senderSubject}: ${senderName}`)}&body=${encodeURIComponent(
                      `Halo Sekretariat D3 Bisnis Internasional FEB UNSOED,\n\nSaya ingin mengajukan pertanyaan/pesan berikut:\n\n-------------------------------------------\nNama Pengirim : ${senderName}\nE-mail Aktif  : ${senderEmail}\nKategori/Topik: ${senderSubject}\n-------------------------------------------\n\nPesan:\n${senderMessage}\n\nTerima kasih.`
                    )}`}
                    className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 text-center cursor-pointer shadow-sm"
                  >
                    <Mail className="w-4 h-4" />
                    {isId ? 'Kirim Manual (Mailto)' : 'Send Manually (Mailto)'}
                  </a>
                  <button
                    onClick={() => {
                      setSenderName('');
                      setSenderEmail('');
                      setSenderSubject('Pendaftaran');
                      setSenderMessage('');
                      setSubmitSuccess(false);
                    }}
                    className="flex-1 py-3 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                  >
                    {isId ? 'Tulis Pesan Baru' : 'Write New Inquiry'}
                  </button>
                </div>
              </div>
            ) : (
              <form id="contact-admission-inquiry" onSubmit={handleSendMessage} className="space-y-4.5">
                
                {/* Nama Pengirim */}
                <div>
                  <label className="block text-slate-700 text-xs font-semibold mb-1.5">{isId ? 'Nama Lengkap' : 'Full Name'}</label>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder={isId ? "Contoh: Andre Giorgio" : "Example: Andre Giorgio"}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#252528] text-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none transition-colors"
                  />
                </div>

                {/* Email Pengirim */}
                <div>
                  <label className="block text-slate-700 text-xs font-semibold mb-1.5">{isId ? 'E-mail Aktif' : 'Active E-mail'}</label>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={isId ? "Contoh: giorgio.andre@mhs.unsoed.ac.id" : "Example: giorgio.andre@mhs.unsoed.ac.id"}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#252528] text-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none transition-colors"
                  />
                </div>

                {/* Topik / Subjek Perolehan */}
                <div>
                  <label className="block text-slate-700 text-xs font-semibold mb-1.5">{isId ? 'Tujuan Pertanyaan' : 'Inquiry Purpose'}</label>
                  <select
                    value={senderSubject}
                    onChange={(e) => setSenderSubject(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#252528] text-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none transition-colors"
                  >
                    <option value="Pendaftaran">{isId ? 'Penerimaan Mahasiswa Baru (PMB)' : 'New Student Admissions (PMB)'}</option>
                    <option value="Studi">{isId ? 'Kurikulum & Kegiatan Pembelajaran' : 'Curriculum & Learning Activities'}</option>
                    <option value="Kerjasama">{isId ? 'Kerjasama Industri & MBKM' : 'Industrial Ties & Internships'}</option>
                    <option value="Lainnya">{isId ? 'Pengaduan / Informasi Lain' : 'Complaints / Other Info'}</option>
                  </select>
                </div>

                {/* Pesan Tanggapan */}
                <div>
                  <label className="block text-slate-700 text-xs font-semibold mb-1.5">{isId ? 'Isi Pesan Pertanyaan' : 'Inquiry Body'}</label>
                  <textarea
                    required
                    rows={4}
                    value={senderMessage}
                    onChange={(e) => setSenderMessage(e.target.value)}
                    placeholder={isId ? "Tuliskan pesan pertanyaan Anda secara lugas dan sopan di sini..." : "Type your question clearly and respectfully here..."}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#252528] text-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none resize-none transition-colors"
                  />
                </div>

                {/* Submit Trigger Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#252528] hover:bg-slate-800 disabled:opacity-50 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md text-sm"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      {isId ? 'Mengirimkan Tanggapan...' : 'Submitting Inquiry...'}
                    </>
                  ) : (
                    <>
                      {isId ? 'Kirim Pesan Sekarang' : 'Send Message Now'}
                      <Send className="w-4 h-4 text-white" />
                    </>
                  )}
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
