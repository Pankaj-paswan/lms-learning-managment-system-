import React from 'react';
import { Award, Printer, CheckCircle, ShieldCheck } from 'lucide-react';

const CertificateView = ({ studentName, courseTitle, instructorName, issueDate, certId }) => {
  const handlePrint = () => {
    window.print();
  };

  const formattedDate = issueDate
    ? new Date(issueDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
    : new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  const displayCertId = certId || `LMS-CERT-2026-${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div>
      {/* Print Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1rem' }} className="no-print">
        <button onClick={handlePrint} className="btn btn-primary btn-sm">
          <Printer size={16} /> Print / Save Certificate PDF
        </button>
      </div>

      {/* Printable Certificate Frame */}
      <div
        id="printable-certificate"
        style={{
          background: '#ffffff',
          color: '#0f172a',
          padding: '3.5rem 3rem',
          borderRadius: '16px',
          border: '12px solid #1e293b',
          boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
          position: 'relative',
          overflow: 'hidden',
          fontFamily: 'serif',
          textAlign: 'center'
        }}
      >
        {/* Background Decorative Graphic */}
        <div style={{
          position: 'absolute',
          inset: 0,
          border: '2px solid #6366f1',
          margin: '12px',
          pointerEvents: 'none'
        }} />

        {/* Certificate Header */}
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
          <div style={{ background: 'linear-gradient(135deg, #6366f1, #a855f7)', padding: '0.6rem', borderRadius: '50%', color: '#fff' }}>
            <Award size={36} />
          </div>
          <span style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'sans-serif', letterSpacing: '1px', color: '#1e293b' }}>
            EDUPULSE ACADEMY
          </span>
        </div>

        <p style={{ textTransform: 'uppercase', letterSpacing: '4px', fontSize: '0.9rem', color: '#64748b', fontWeight: 700, marginBottom: '1.5rem', fontFamily: 'sans-serif' }}>
          Certificate of Completion
        </p>

        <p style={{ fontStyle: 'italic', color: '#475569', fontSize: '1.1rem', marginBottom: '0.8rem' }}>
          This is proudly presented to
        </p>

        {/* Student Name */}
        <h1 style={{
          fontSize: '2.8rem',
          fontWeight: 800,
          color: '#4f46e5',
          marginBottom: '1rem',
          fontFamily: 'sans-serif',
          borderBottom: '2px dashed #cbd5e1',
          display: 'inline-block',
          paddingBottom: '0.5rem',
          paddingLeft: '2rem',
          paddingRight: '2rem'
        }}>
          {studentName || 'Student Name'}
        </h1>

        <p style={{ fontSize: '1.1rem', color: '#475569', maxWidth: '600px', margin: '0 auto 1.5rem auto', lineHeight: '1.6' }}>
          for successfully fulfilling all curriculum requirements, practical assignments, and completing the course:
        </p>

        {/* Course Title */}
        <h2 style={{
          fontSize: '1.9rem',
          fontWeight: 700,
          color: '#0f172a',
          marginBottom: '2rem',
          fontFamily: 'sans-serif'
        }}>
          "{courseTitle || 'Full-Stack Web Development Bootcamp'}"
        </h2>

        {/* Signatures & Seal Footer */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: '3rem',
          paddingTop: '1.5rem',
          borderTop: '1px solid #e2e8f0',
          fontFamily: 'sans-serif'
        }}>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b' }}>{instructorName || 'Alex Rivera'}</p>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Lead Instructor</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <ShieldCheck size={42} color="#6366f1" />
            <span style={{ fontSize: '0.7rem', color: '#64748b', marginTop: '0.3rem', fontWeight: 600 }}>OFFICIAL VERIFIED BADGE</span>
          </div>

          <div style={{ textAlign: 'right' }}>
            <p style={{ fontWeight: 700, fontSize: '1rem', color: '#1e293b' }}>{formattedDate}</p>
            <p style={{ fontSize: '0.8rem', color: '#64748b' }}>Date of Issue</p>
          </div>
        </div>

        {/* Verification Code */}
        <p style={{ fontSize: '0.75rem', color: '#94a3b8', marginTop: '1.5rem', fontFamily: 'monospace' }}>
          Verification ID: {displayCertId}
        </p>
      </div>

      <style>{`
        @media print {
          body * { visibility: hidden; }
          #printable-certificate, #printable-certificate * { visibility: visible; }
          #printable-certificate { position: absolute; left: 0; top: 0; width: 100%; }
          .no-print { display: none !important; }
        }
      `}</style>
    </div>
  );
};

export default CertificateView;
