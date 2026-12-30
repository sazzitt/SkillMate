import React, { useState, useEffect } from 'react';
import { verificationApi, collegesApi } from '../api/client';
import { College, CollegeVerification } from '../types';
import { VerifiedBadge } from '../components/Badges';
import { SearchableCollegeSelect } from '../components/SearchableCollegeSelect';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import {
  ShieldCheck,
  Building,
  Mail,
  FileCheck,
  CheckCircle2,
  Clock,
  Loader2,
  Sparkles,
  CreditCard,
  Hash,
  GraduationCap,
  Calendar,
} from 'lucide-react';

export const CollegeVerificationPage: React.FC = () => {
  const { user, refreshUser, isVerified } = useAuth();
  const { success, error } = useToast();

  const [colleges, setColleges] = useState<College[]>([]);
  const [selectedCollegeId, setSelectedCollegeId] = useState('');
  const [department, setDepartment] = useState('');
  const [yearOfStudy, setYearOfStudy] = useState(1);
  const [idType, setIdType] = useState('College ID');
  const [enrollmentId, setEnrollmentId] = useState('');
  const [collegeEmail, setCollegeEmail] = useState('');
  const [documentUrl, setDocumentUrl] = useState('');
  const [loadingColleges, setLoadingColleges] = useState(true);
  const [collegesError, setCollegesError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [verification, setVerification] = useState<CollegeVerification | null>(null);

  const loadCollegesWithRetry = React.useCallback(async () => {
    setLoadingColleges(true);
    setCollegesError('');
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const list = await collegesApi.list();
        if (Array.isArray(list) && list.length > 0) {
          setColleges(list);
          setSelectedCollegeId((prev) => prev || list[0].id);
          setCollegesError('');
          setLoadingColleges(false);
          return list;
        }
      } catch (err) {
        console.error(`Failed to load colleges (attempt ${attempt}/3)`, err);
      }
      if (attempt < 3) {
        await new Promise((res) => setTimeout(res, 1500 * attempt));
      }
    }
    setCollegesError('Could not load the college directory. Server may be waking up.');
    setLoadingColleges(false);
    return [];
  }, []);

  useEffect(() => {
    let mounted = true;
    const init = async () => {
      try {
        const [cList, myStatus] = await Promise.all([
          loadCollegesWithRetry(),
          verificationApi.getMyStatus().catch(() => null),
        ]);
        if (mounted && myStatus) {
          setVerification(myStatus);
          if (myStatus.collegeId) setSelectedCollegeId(myStatus.collegeId);
          else if (cList?.length > 0) setSelectedCollegeId(cList[0].id);
          if (myStatus.department) setDepartment(myStatus.department);
          if (myStatus.yearOfStudy) setYearOfStudy(myStatus.yearOfStudy);
          if (myStatus.enrollmentId) setEnrollmentId(myStatus.enrollmentId);
          if (myStatus.collegeEmail) setCollegeEmail(myStatus.collegeEmail);
          if (myStatus.idDocumentRef) setDocumentUrl(myStatus.idDocumentRef);
        }
      } catch (err) {
        console.error('Error fetching verification data', err);
      }
    };
    init();
    return () => {
      mounted = false;
    };
  }, [loadCollegesWithRetry]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCollegeId) {
      error('Please select your college/university from the directory.');
      return;
    }
    if (!department.trim()) {
      error('Please enter your department / field of study.');
      return;
    }
    if (!enrollmentId.trim()) {
      error('Please enter your student ID or enrollment number.');
      return;
    }
    if (!collegeEmail.trim() && !documentUrl.trim()) {
      error('Please provide either your institutional college email or a student ID document URL.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await verificationApi.submit({
        collegeId: selectedCollegeId,
        department: department.trim(),
        yearOfStudy: Number(yearOfStudy),
        enrollmentId: enrollmentId.trim(),
        idType,
        collegeEmail: collegeEmail.trim() || undefined,
        idDocumentRef: documentUrl.trim() || undefined,
      });

      setVerification(res);
      await refreshUser();

      if (res.status === 'VERIFIED') {
        success('Instant verification successful! Welcome to the verified student network.');
      } else {
        success('Verification submitted! Our moderation team will review your student credentials.');
      }
    } catch (err: any) {
      error(err.message || 'Verification submission failed.');
    } finally {
      setSubmitting(false);
    }
  };

  const status = verification?.status || user?.verification?.status || (isVerified ? 'VERIFIED' : user?.verificationStatus || 'UNVERIFIED');

  const inputClass =
    'w-full bg-transparent border-0 border-b border-[#111110]/30 focus:border-[#111110] py-2.5 text-sm text-[#111110] placeholder:text-[#111110]/35 focus:outline-none transition-colors';
  const labelClass =
    'block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e] mb-1.5';

  return (
    <div className="max-w-2xl mx-auto space-y-8 pb-12">
      <div className="space-y-2 border-b border-[#111110]/15 pb-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#57534e]">
          Identity Verification
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#111110] tracking-[-0.025em]">
          College Student Verification
        </h1>
        <p className="text-[#57534e] text-sm sm:text-[15px] leading-relaxed">
          Verify your active enrollment in a Mumbai Metropolitan Region college to unlock full peer collaboration.
        </p>
      </div>

      {/* Current Status Card */}
      <div className="bg-[#fbfaf6] rounded-2xl border border-[#111110]/10 p-6 sm:p-8">
        <div className="flex items-center justify-between border-b border-[#111110]/10 pb-4 mb-6">
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#57534e]">
            Current Verification State
          </span>
          <VerifiedBadge status={status} />
        </div>

        {status === 'VERIFIED' ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-14 h-14 bg-[#0f3835]/10 text-[#0f3835] rounded-full flex items-center justify-center mx-auto border border-[#0f3835]/20">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#111110]">
              You Are a Verified Student
            </h2>
            <p className="text-[#57534e] text-sm max-w-md mx-auto leading-relaxed">
              Your college enrollment is confirmed. You have full access to discover students, post requests, make offers, and message peers across MMR campuses.
            </p>
            {(verification?.college || user?.verification?.college) && (
              <div className="inline-block mt-2 px-4 py-1.5 rounded-full bg-[#111110]/[0.06] text-[#111110] text-xs font-medium">
                {verification?.college?.name || user?.verification?.college?.name}
              </div>
            )}
          </div>
        ) : status === 'PENDING' ? (
          <div className="text-center py-8 space-y-3">
            <div className="w-14 h-14 bg-amber-100/80 text-amber-800 rounded-full flex items-center justify-center mx-auto border border-amber-900/15">
              <Clock className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-[#111110]">
              Verification Under Review
            </h2>
            <p className="text-[#57534e] text-sm max-w-md mx-auto leading-relaxed">
              We received your student ID submission. Campus moderators review documents within a few hours. You will receive an instant notification once approved.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="p-4 rounded-xl bg-[#0f3835]/[0.06] border border-[#0f3835]/15 text-xs sm:text-[13px] text-[#0f3835] space-y-1">
              <div className="font-semibold flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                <span>Instant Domain Verification</span>
              </div>
              <p className="leading-relaxed text-[#1d4b47]">
                Using an institutional <span className="font-medium">.edu</span> or registered college email instantly verifies your student account without waiting for manual document review.
              </p>
            </div>

            {/* College Selection */}
            <div className="relative z-30">
              <label className={labelClass}>Select Your College / University</label>
              <SearchableCollegeSelect
                variant="editorial"
                colleges={colleges}
                selectedCollegeId={selectedCollegeId}
                onChange={(id) => setSelectedCollegeId(id)}
                loading={loadingColleges}
                loadError={collegesError}
                onRetry={loadCollegesWithRetry}
                placeholder="Search & select your College / University..."
              />
            </div>

            {/* Department and Year of Study */}
            <div className="relative z-20 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>Department / Branch</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Computer Engineering"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Year of Study</label>
                <select
                  value={yearOfStudy}
                  onChange={(e) => setYearOfStudy(Number(e.target.value))}
                  className={`${inputClass} bg-[#fbfaf6] cursor-pointer`}
                >
                  <option value={1}>1st Year (Freshman)</option>
                  <option value={2}>2nd Year (Sophomore)</option>
                  <option value={3}>3rd Year (Junior)</option>
                  <option value={4}>4th Year (Senior)</option>
                  <option value={5}>5th Year / Postgrad</option>
                </select>
              </div>
            </div>

            {/* ID Type & Student ID / Enrollment Number */}
            <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className={labelClass}>ID Type</label>
                <select
                  value={idType}
                  onChange={(e) => setIdType(e.target.value)}
                  className={`${inputClass} bg-[#fbfaf6] cursor-pointer`}
                >
                  <option value="College ID">College ID</option>
                  <option value="Student ID">Student ID</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className={labelClass}>Student ID / Roll Number</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. TCET202301"
                  value={enrollmentId}
                  onChange={(e) => setEnrollmentId(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            {/* Institutional College Email */}
            <div>
              <label className={labelClass}>College Email (Instant Verification)</label>
              <input
                type="email"
                placeholder="name@tcetmumbai.in or rollno@vjti.ac.in"
                value={collegeEmail}
                onChange={(e) => setCollegeEmail(e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="relative flex items-center justify-center my-2">
              <div className="border-t border-[#111110]/15 w-full" />
              <span className="bg-[#fbfaf6] px-3 text-[11px] font-semibold text-[#57534e] uppercase tracking-[0.2em]">
                or
              </span>
              <div className="border-t border-[#111110]/15 w-full" />
            </div>

            {/* Student ID Document URL */}
            <div>
              <label className={labelClass}>Student ID Document URL / Photo Reference</label>
              <input
                type="url"
                placeholder="https://drive.google.com/... or student-id.jpg"
                value={documentUrl}
                onChange={(e) => setDocumentUrl(e.target.value)}
                className={inputClass}
              />
              <p className="text-xs text-[#57534e] mt-1.5">
                Share a link to your campus ID card or fee receipt if you do not have an official college email.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting || loadingColleges}
                className="w-full py-3.5 px-6 rounded-full bg-[#111110] hover:bg-[#0f3835] text-[#f0ebe1] font-medium text-sm tracking-wide flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting verification...</span>
                  </>
                ) : (
                  <>
                    <ShieldCheck className="w-4 h-4" />
                    <span>Submit Student Verification</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
