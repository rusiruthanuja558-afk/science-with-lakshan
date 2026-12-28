import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchClasses, submitRegistration } from '../lib/firestoreService';
import { parseFriendlyError } from '../lib/firebase';
import { ClassType, GRADE_OPTIONS, GradeOption, ScienceClass } from '../types/platform';
import { validateRegistrationForm, ValidationErrors } from '../utils/validation';

export function RegisterPage() {
  const { user, userProfile, signInWithGoogle } = useAuth();
  const [searchParams] = useSearchParams();

  const initialType: ClassType =
    searchParams.get('type') === 'online' ? 'online' : 'physical';
  const initialGrade = (searchParams.get('grade') as GradeOption) || 'Grade 10';
  const initialClassId = searchParams.get('classId') || '';

  const [classType, setClassType] = useState<ClassType>(initialType);
  const [fullName, setFullName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [school, setSchool] = useState('');
  const [grade, setGrade] = useState<GradeOption>(
    GRADE_OPTIONS.includes(initialGrade) ? initialGrade : 'Grade 10'
  );
  const [preferredClassId, setPreferredClassId] = useState(initialClassId);
  const [preferredClassName, setPreferredClassName] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');

  const [classes, setClasses] = useState<ScienceClass[]>([]);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    void fetchClasses()
      .then((rows) => setClasses(rows.filter((c) => c.isActive)))
      .catch(() => setClasses([]));
  }, []);

  useEffect(() => {
    if (user) {
      setFullName((prev) => prev || userProfile?.displayName || user.displayName || '');
      setEmail((prev) => prev || user.email || '');
      setMobile((prev) => prev || userProfile?.mobile || '');
      setSchool((prev) => prev || userProfile?.school || '');
    }
  }, [user, userProfile]);

  const matchingClasses = classes.filter((c) => c.classType === classType);

  const handleClassSelect = (id: string) => {
    setPreferredClassId(id);
    const found = matchingClasses.find((c) => c.id === id);
    if (found) {
      setPreferredClassName(`${found.title} — ${found.location}`);
      setGrade(found.grade);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const formErrors = validateRegistrationForm({
      fullName,
      mobile,
      email,
      school,
      grade,
      classType,
      preferredClassName,
      additionalInfo,
    });
    setErrors(formErrors);
    if (Object.keys(formErrors).length > 0) return;

    if (!user) {
      setSubmitError('Please sign in with your student account before submitting registration.');
      return;
    }

    setSubmitting(true);
    try {
      const id = await submitRegistration(user.uid, {
        fullName,
        mobile,
        email,
        school,
        grade,
        classType,
        preferredClassId: preferredClassId || undefined,
        preferredClassName,
        additionalInfo,
      });
      setSubmittedId(id);
    } catch (err) {
      setSubmitError(parseFriendlyError(err));
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedId) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-10 text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#071429]">
            Registration Submitted
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Your application for <strong>{classType === 'online' ? 'Online Classes' : 'Physical Classes'}</strong> has been saved with status <strong>Pending Review</strong>. Once the teacher approves your registration, learning resources and Zoom access (if applicable) will unlock inside your Student Portal.
          </p>
          <p className="text-xs font-mono text-slate-500">Reference ID: {submittedId}</p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-3">
            <Link
              to="/student"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#071429] text-white text-sm font-semibold hover:bg-[#13315C]"
            >
              Track Status in Student Portal
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmittedId(null);
                setPreferredClassName('');
                setAdditionalInfo('');
              }}
              className="px-4 py-2.5 rounded-lg border border-slate-300 text-sm font-semibold text-[#071429] hover:bg-slate-50"
            >
              Register Another Class
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 space-y-8">
      <div className="space-y-3">
        <p className="text-sm font-semibold text-[#1D4ED8]">Enrollment</p>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#071429] tracking-tight">
          Class Registration
        </h1>
        <p className="text-slate-600 leading-relaxed">
          Complete the form below to apply for Sinhala medium Ordinary Level Science classes. All applications are reviewed by the teacher prior to granting protected resource access.
        </p>
      </div>

      {!user && (
        <div className="bg-[#071429] text-white rounded-xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 text-cyan-300 shrink-0 mt-0.5" />
            <div className="text-sm">
              <p className="font-semibold">Student account required to submit</p>
              <p className="text-slate-300 mt-0.5">
                Sign in so you can track approval status and unlock authorized tutes and Zoom links.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => void signInWithGoogle().catch((err) => setSubmitError(parseFriendlyError(err)))}
              className="px-4 py-2 rounded-lg bg-cyan-400 hover:bg-cyan-300 text-[#071429] text-xs font-bold whitespace-nowrap"
            >
              Sign in with Google
            </button>
            <Link
              to="/login"
              className="px-3.5 py-2 rounded-lg border border-white/25 text-white text-xs font-semibold hover:bg-white/10 whitespace-nowrap"
            >
              Login
            </Link>
          </div>
        </div>
      )}

      <form
        onSubmit={(e) => void handleSubmit(e)}
        noValidate
        className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6"
      >
        {/* Class Type Segmented Control */}
        <div className="space-y-2">
          <span className="block text-sm font-semibold text-[#071429]">Class Type</span>
          <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 rounded-lg">
            <button
              type="button"
              onClick={() => {
                setClassType('physical');
                setPreferredClassId('');
              }}
              className={`py-2.5 text-sm font-semibold rounded-md transition-colors ${
                classType === 'physical'
                  ? 'bg-white text-[#071429] shadow-sm'
                  : 'text-slate-600 hover:text-[#071429]'
              }`}
            >
              Physical Classes
            </button>
            <button
              type="button"
              onClick={() => {
                setClassType('online');
                setPreferredClassId('');
              }}
              className={`py-2.5 text-sm font-semibold rounded-md transition-colors ${
                classType === 'online'
                  ? 'bg-white text-[#071429] shadow-sm'
                  : 'text-slate-600 hover:text-[#071429]'
              }`}
            >
              Online Classes (Zoom)
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="reg-fullname" className="block text-sm font-medium text-slate-700 mb-1.5">
              Full Name *
            </label>
            <input
              id="reg-fullname"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Student full name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] focus:border-[#1D4ED8] focus:outline-none"
            />
            {errors.fullName && <p className="text-xs text-red-600 mt-1">{errors.fullName}</p>}
          </div>

          <div>
            <label htmlFor="reg-mobile" className="block text-sm font-medium text-slate-700 mb-1.5">
              Mobile Number (WhatsApp) *
            </label>
            <input
              id="reg-mobile"
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="077 015 4169"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] tabular-nums focus:border-[#1D4ED8] focus:outline-none"
            />
            {errors.mobile && <p className="text-xs text-red-600 mt-1">{errors.mobile}</p>}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 mb-1.5">
              Email Address *
            </label>
            <input
              id="reg-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@email.com"
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] focus:border-[#1D4ED8] focus:outline-none"
            />
            {errors.email && <p className="text-xs text-red-600 mt-1">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="reg-grade" className="block text-sm font-medium text-slate-700 mb-1.5">
              Grade *
            </label>
            <select
              id="reg-grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value as GradeOption)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] bg-white focus:border-[#1D4ED8] focus:outline-none"
            >
              {GRADE_OPTIONS.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
            {errors.grade && <p className="text-xs text-red-600 mt-1">{errors.grade}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="reg-school" className="block text-sm font-medium text-slate-700 mb-1.5">
            School *
          </label>
          <input
            id="reg-school"
            type="text"
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            placeholder="Name of your school"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] focus:border-[#1D4ED8] focus:outline-none"
          />
          {errors.school && <p className="text-xs text-red-600 mt-1">{errors.school}</p>}
        </div>

        {matchingClasses.length > 0 && (
          <div>
            <label htmlFor="reg-select-class" className="block text-sm font-medium text-slate-700 mb-1.5">
              Select Published Class (optional)
            </label>
            <select
              id="reg-select-class"
              value={preferredClassId}
              onChange={(e) => handleClassSelect(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] bg-white focus:border-[#1D4ED8] focus:outline-none"
            >
              <option value="">Choose a listed class or enter below</option>
              {matchingClasses.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.title} — {cls.location} ({cls.day} {cls.startTime})
                </option>
              ))}
            </select>
          </div>
        )}

        <div>
          <label htmlFor="reg-preferred" className="block text-sm font-medium text-slate-700 mb-1.5">
            Preferred Class / Institute *
          </label>
          <input
            id="reg-preferred"
            type="text"
            value={preferredClassName}
            onChange={(e) => setPreferredClassName(e.target.value)}
            placeholder={
              classType === 'online'
                ? 'e.g. Grade 10 Online Zoom Batch'
                : 'e.g. Panhinda Haggalla / ISM Nittambuwa Grade 10'
            }
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] focus:border-[#1D4ED8] focus:outline-none"
          />
          {errors.preferredClassName && (
            <p className="text-xs text-red-600 mt-1">{errors.preferredClassName}</p>
          )}
        </div>

        <div>
          <label htmlFor="reg-notes" className="block text-sm font-medium text-slate-700 mb-1.5">
            Additional Information (optional)
          </label>
          <textarea
            id="reg-notes"
            rows={3}
            value={additionalInfo}
            onChange={(e) => setAdditionalInfo(e.target.value)}
            placeholder="Any questions or preferred session details"
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-sm text-[#071429] focus:border-[#1D4ED8] focus:outline-none resize-y"
          />
          {errors.additionalInfo && (
            <p className="text-xs text-red-600 mt-1">{errors.additionalInfo}</p>
          )}
        </div>

        {submitError && (
          <div className="p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={submitting}
          className="w-full py-3 rounded-lg bg-[#071429] hover:bg-[#13315C] disabled:opacity-60 text-white text-sm font-bold transition-colors"
        >
          {submitting ? 'Submitting Registration...' : 'Submit Registration Application'}
        </button>
      </form>
    </div>
  );
}
