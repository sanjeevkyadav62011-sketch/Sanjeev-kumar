import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { User } from 'firebase/auth';
import { AlertCircle, CheckCircle2, Loader2, LogIn, LogOut, Trash2 } from 'lucide-react';
import {
  CATEGORY_LABELS,
  KHAGARIA_BLOCKS,
  type Language,
} from '../data/agromitrrData';
import {
  createHelpRequest,
  deleteHelpRequest,
  fetchMyHelpRequests,
  resolveHelpRequest,
  signInWithGoogle,
  signOutFarmer,
  subscribeToAuth,
  type HelpRequestRecord,
  type KhagariaBlock,
  type ProblemCategory,
} from '../lib/firebase';

interface FarmerHelpDeskProps {
  lang: Language;
}

export function FarmerHelpDesk({ lang }: FarmerHelpDeskProps) {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [requests, setRequests] = useState<HelpRequestRecord[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Form state
  const [farmerName, setFarmerName] = useState('');
  const [block, setBlock] = useState<KhagariaBlock>('Khagaria Sadar');
  const [village, setVillage] = useState('');
  const [cropType, setCropType] = useState('');
  const [problemCategory, setProblemCategory] = useState<ProblemCategory>('natural');
  const [description, setDescription] = useState('');

  useEffect(() => {
    const unsubscribe = subscribeToAuth((currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser?.displayName && !farmerName) {
        setFarmerName(currentUser.displayName.slice(0, 80));
      }
    });
    return unsubscribe;
  }, [farmerName]);

  const loadRequests = useCallback(async (uid: string) => {
    setLoadingList(true);
    setErrorMsg(null);
    try {
      const items = await fetchMyHelpRequests(uid);
      setRequests(items);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'hi'
            ? 'आपके सहायता अनुरोध लोड नहीं हो सके।'
            : 'Unable to load your saved help requests.'
      );
    } finally {
      setLoadingList(false);
    }
  }, [lang]);

  useEffect(() => {
    if (!authReady) return;
    if (!user) {
      setRequests([]);
      return;
    }
    void loadRequests(user.uid);
  }, [authReady, user, loadRequests]);

  async function handleSignIn() {
    setAuthLoading(true);
    setErrorMsg(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'hi'
            ? 'साइन-इन विफल रहा।'
            : 'Google Sign-In could not be completed.'
      );
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleSignOut() {
    setErrorMsg(null);
    setSuccessMsg(null);
    await signOutFarmer();
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!user) {
      setErrorMsg(
        lang === 'hi'
          ? 'अनुरोध सुरक्षित रूप से दर्ज करने के लिए पहले Google से साइन इन करें।'
          : 'Please sign in with Google to save and track your help request.'
      );
      return;
    }

    const nameTrimmed = farmerName.trim();
    const villageTrimmed = village.trim();
    const cropTrimmed = cropType.trim();
    const descTrimmed = description.trim();

    if (nameTrimmed.length < 2 || nameTrimmed.length > 80) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया 2 से 80 अक्षरों का किसान नाम दर्ज करें।'
          : 'Farmer name must be between 2 and 80 characters.'
      );
      return;
    }
    if (villageTrimmed.length < 2 || villageTrimmed.length > 100) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया 2 से 100 अक्षरों का गांव/पंचायत नाम दर्ज करें।'
          : 'Village or Panchayat name must be between 2 and 100 characters.'
      );
      return;
    }
    if (cropTrimmed.length < 2 || cropTrimmed.length > 60) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया 2 से 60 अक्षरों में फसल का नाम दर्ज करें।'
          : 'Crop name must be between 2 and 60 characters.'
      );
      return;
    }
    if (descTrimmed.length < 10 || descTrimmed.length > 800) {
      setErrorMsg(
        lang === 'hi'
          ? 'कृपया समस्या का विवरण कम से कम 10 अक्षरों में लिखें।'
          : 'Description must be between 10 and 800 characters.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const createdId = await createHelpRequest(user.uid, {
        farmerName: nameTrimmed,
        block,
        village: villageTrimmed,
        cropType: cropTrimmed,
        problemCategory,
        description: descTrimmed,
      });
      setDescription('');
      setVillage('');
      setCropType('');
      setSuccessMsg(
        lang === 'hi'
          ? `सहायता अनुरोध (${createdId}) सफलतापूर्वक दर्ज हो गया है।`
          : `Help request (${createdId}) saved to your AgroMitrr record.`
      );
      await loadRequests(user.uid);
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : lang === 'hi'
            ? 'अनुरोध सहेजने में त्रुटि हुई।'
            : 'Could not save your help request.'
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleMarkResolved(id: string) {
    if (!user) return;
    setErrorMsg(null);
    try {
      await resolveHelpRequest(
        id,
        lang === 'hi' ? 'किसान द्वारा समाधान पूर्ण चिह्नित' : 'Marked resolved by farmer'
      );
      await loadRequests(user.uid);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to update request status.');
    }
  }

  async function handleDelete(id: string) {
    if (!user) return;
    setErrorMsg(null);
    try {
      await deleteHelpRequest(id);
      setRequests((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to remove request.');
    }
  }

  return (
    <section id="help-desk" className="border-t border-[#DDD6C5] py-16 md:py-20">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-medium tracking-wider text-[#57534E]">
              {lang === 'hi'
                ? 'खगड़िया किसान सहायता केंद्र · प्रखंड स्तरीय पंजीकरण'
                : 'Khagaria Farmer Help Desk · Persistent Block-Level Registry'}
            </p>
            <h2 className="font-serif text-3xl font-medium tracking-tight text-[#1C1917] text-balance md:text-4xl">
              {lang === 'hi'
                ? 'अपनी खेत की समस्या दर्ज करें और स्थिति ट्रैक करें'
                : 'Submit & Track a Local Farmer Help Request'}
            </h2>
          </div>

          {authReady && (
            <div className="flex items-center gap-3">
              {user ? (
                <div className="flex items-center gap-3 border border-[#DDD6C5] bg-[#F3EFE5] px-4 py-2 text-xs">
                  <span className="max-w-[180px] truncate font-medium text-[#1C1917]">
                    {user.displayName || user.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="inline-flex items-center gap-1.5 font-medium text-[#57534E] hover:text-[#1C1917] whitespace-nowrap shrink-0"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    {lang === 'hi' ? 'साइन आउट' : 'Sign out'}
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authLoading}
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#14532D] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#0F3F22] whitespace-nowrap shrink-0"
                >
                  {authLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LogIn className="h-4 w-4" />
                  )}
                  {lang === 'hi' ? 'Google से साइन इन करें' : 'Sign in with Google'}
                </button>
              )}
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left: Request Form */}
          <div className="border border-[#DDD6C5] bg-white p-6 md:p-8 lg:col-span-6">
            <h3 className="font-serif text-xl font-medium text-[#1C1917]">
              {lang === 'hi' ? 'नया सहायता आवेदन फॉर्म' : 'New Village Support Ticket'}
            </h3>
            <p className="mt-1 text-xs text-[#57534E]">
              {lang === 'hi'
                ? 'प्रखंड, ग्राम और फसल का विवरण भरकर अपनी समस्या दर्ज करें।'
                : 'Select your Khagaria block, village, and crop to record your field issue.'}
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="farmer-name"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    {lang === 'hi' ? 'किसान का नाम' : 'Farmer Name'}
                  </label>
                  <input
                    id="farmer-name"
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={farmerName}
                    onChange={(e) => setFarmerName(e.target.value)}
                    placeholder={lang === 'hi' ? 'अपना पूरा नाम लिखें' : 'Full name'}
                    className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="help-block"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    {lang === 'hi' ? 'प्रखंड (Block)' : 'Khagaria Block'}
                  </label>
                  <select
                    id="help-block"
                    value={block}
                    onChange={(e) => setBlock(e.target.value as KhagariaBlock)}
                    className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                  >
                    {KHAGARIA_BLOCKS.map((b) => (
                      <option key={b.value} value={b.value}>
                        {b.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="help-village"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    {lang === 'hi' ? 'ग्राम / पंचायत' : 'Village / Gram Panchayat'}
                  </label>
                  <input
                    id="help-village"
                    type="text"
                    required
                    minLength={2}
                    maxLength={100}
                    value={village}
                    onChange={(e) => setVillage(e.target.value)}
                    placeholder={lang === 'hi' ? 'गांव या पंचायत का नाम' : 'e.g. Bela Simri'}
                    className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="help-crop"
                    className="block text-xs font-medium text-[#1C1917]"
                  >
                    {lang === 'hi' ? 'प्रभावित फसल' : 'Affected Crop'}
                  </label>
                  <input
                    id="help-crop"
                    type="text"
                    required
                    minLength={2}
                    maxLength={60}
                    value={cropType}
                    onChange={(e) => setCropType(e.target.value)}
                    placeholder={lang === 'hi' ? 'जैसे: मक्का, धान, गेहूं' : 'e.g. Maize, Paddy'}
                    className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="help-category"
                  className="block text-xs font-medium text-[#1C1917]"
                >
                  {lang === 'hi' ? 'समस्या की श्रेणी' : 'Problem Domain'}
                </label>
                <select
                  id="help-category"
                  value={problemCategory}
                  onChange={(e) => setProblemCategory(e.target.value as ProblemCategory)}
                  className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] px-3 py-2.5 text-sm text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                >
                  {(Object.keys(CATEGORY_LABELS) as ProblemCategory[]).map((cat) => (
                    <option key={cat} value={cat}>
                      {CATEGORY_LABELS[cat][lang]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="help-description"
                  className="block text-xs font-medium text-[#1C1917]"
                >
                  {lang === 'hi' ? 'समस्या का विवरण' : 'Issue Description'}
                </label>
                <textarea
                  id="help-description"
                  rows={4}
                  required
                  minLength={10}
                  maxLength={800}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={
                    lang === 'hi'
                      ? 'बाढ़, जलजमाव, सिंचाई, खाद/बीज, कीट या KCC/बीमा से संबंधित सहायता विवरण लिखें...'
                      : 'Describe the drainage/flood impact, irrigation need, crop disease, or scheme assistance required...'
                  }
                  className="mt-1.5 w-full border border-[#DDD6C5] bg-[#FBF9F5] p-3 text-sm leading-relaxed text-[#1C1917] focus:border-[#14532D] focus:outline-none"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 border border-[#B45309] bg-[#FEF3C7]/40 p-3.5 text-xs text-[#78350F]"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className="break-words">{errorMsg}</span>
                </div>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="flex items-start gap-2.5 border border-[#14532D] bg-[#F3EFE5] p-3.5 text-xs text-[#14532D]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{successMsg}</span>
                </div>
              )}

              {user ? (
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22] disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
                  {lang === 'hi' ? 'सहायता अनुरोध दर्ज करें' : 'Submit Help Request'}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSignIn}
                  disabled={authLoading}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#14532D] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#0F3F22]"
                >
                  {authLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <LogIn className="h-4 w-4" />
                  )}
                  {lang === 'hi'
                    ? 'आवेदन सहेजने के लिए Google से साइन इन करें'
                    : 'Sign in with Google to Save Request'}
                </button>
              )}
            </form>
          </div>

          {/* Right: Submitted Tickets List */}
          <div className="border border-[#DDD6C5] bg-[#F3EFE5] p-6 md:p-8 lg:col-span-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#DDD6C5] pb-4">
              <div>
                <h3 className="font-serif text-xl font-medium text-[#1C1917]">
                  {lang === 'hi' ? 'आपके दर्ज सहायता अनुरोध' : 'Your Saved Help Requests'}
                </h3>
                <p className="mt-1 text-xs text-[#57534E]">
                  {lang === 'hi'
                    ? 'सुरक्षित रूप से आपके खाते से जुड़े टिकट'
                    : 'Persistent tickets linked to your verified farmer account'}
                </p>
              </div>
              {user && (
                <span className="font-mono tabular-nums text-xs font-semibold text-[#14532D]">
                  {requests.length}
                </span>
              )}
            </div>

            {!user ? (
              <div className="py-10 text-center">
                <p className="mx-auto max-w-sm text-sm leading-relaxed text-[#57534E]">
                  {lang === 'hi'
                    ? 'अपने पूर्व में दर्ज किए गए खगड़िया सहायता अनुरोध देखने और उनकी स्थिति अपडेट करने के लिए ऊपर दिए गए बटन से साइन इन करें।'
                    : 'Sign in with your Google account to submit village help requests and track them across sessions.'}
                </p>
              </div>
            ) : loadingList ? (
              <div className="space-y-3 py-6">
                <div className="h-24 w-full animate-pulse bg-[#EAE4D7]" />
                <div className="h-24 w-full animate-pulse bg-[#EAE4D7]" />
              </div>
            ) : requests.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm text-[#57534E]">
                  {lang === 'hi'
                    ? 'अभी तक कोई सहायता अनुरोध दर्ज नहीं किया गया है।'
                    : 'You have not submitted any help requests yet.'}
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-4">
                {requests.map((ticket) => (
                  <article
                    key={ticket.id}
                    className="border border-[#DDD6C5] bg-white p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#57534E]">
                      <span className="font-mono tabular-nums text-[#14532D]">
                        {ticket.block} · {ticket.village}
                      </span>
                      <span
                        className={`font-medium ${
                          ticket.status === 'resolved' ? 'text-[#14532D]' : 'text-[#B45309]'
                        }`}
                      >
                        {ticket.status === 'resolved'
                          ? lang === 'hi'
                            ? 'समाधान पूर्ण'
                            : 'Resolved'
                          : lang === 'hi'
                            ? 'सक्रिय अनुरोध'
                            : 'Submitted'}
                      </span>
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">{ticket.farmerName}</span>
                      <span aria-hidden="true">·</span>
                      <span>{ticket.cropType}</span>
                      <span aria-hidden="true">·</span>
                      <span>{CATEGORY_LABELS[ticket.problemCategory][lang]}</span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#1C1917]">
                      {ticket.description}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F3EFE5] pt-3 text-xs">
                      <span className="font-mono tabular-nums text-[#78716C]">
                        {new Date(ticket.createdAtMs).toLocaleDateString(
                          lang === 'hi' ? 'hi-IN' : 'en-IN',
                          { day: '2-digit', month: 'short', year: 'numeric' }
                        )}
                      </span>

                      <div className="flex items-center gap-3">
                        {ticket.status !== 'resolved' && (
                          <button
                            type="button"
                            onClick={() => void handleMarkResolved(ticket.id)}
                            className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:underline"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {lang === 'hi' ? 'पूर्ण चिह्नित करें' : 'Mark Resolved'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void handleDelete(ticket.id)}
                          aria-label={lang === 'hi' ? 'अनुरोध हटाएं' : 'Delete request'}
                          className="inline-flex items-center gap-1 text-[#57534E] hover:text-[#B45309]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          {lang === 'hi' ? 'हटाएं' : 'Remove'}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
