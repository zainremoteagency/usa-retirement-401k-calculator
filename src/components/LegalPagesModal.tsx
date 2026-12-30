import React from 'react';
import { X } from 'lucide-react';

export type LegalPageId = 'privacy' | 'terms' | 'disclaimer' | 'contact';

interface LegalModalProps {
  activePage: LegalPageId | null;
  onClose: () => void;
  onSwitch: (page: LegalPageId) => void;
}

export default function LegalPagesModal({ activePage, onClose, onSwitch }: LegalModalProps) {
  const [contactSent, setContactSent] = React.useState(false);
  const [contactName, setContactName] = React.useState('');
  const [contactEmail, setContactEmail] = React.useState('');
  const [contactMessage, setContactMessage] = React.useState('');

  React.useEffect(() => {
    if (!activePage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activePage, onClose]);

  if (!activePage) return null;

  const tabs: Array<{ id: LegalPageId; label: string }> = [
    { id: 'privacy', label: 'Privacy Policy' },
    { id: 'terms', label: 'Terms of Use' },
    { id: 'disclaimer', label: 'Disclaimer' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactEmail.trim() || !contactMessage.trim()) return;
    setContactSent(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Legal & Site Information"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] flex flex-col rounded-xl border border-slate-200 bg-white shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 bg-slate-50">
          <div className="flex flex-wrap items-center gap-1.5">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setContactSent(false);
                  onSwitch(tab.id);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === tab.id
                    ? 'bg-[#0A1628] text-white'
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            aria-label="Close legal dialog"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-200/70 hover:text-slate-900 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 text-sm text-slate-700 leading-relaxed space-y-4">
          {activePage === 'privacy' && (
            <>
              <h2 className="text-xl font-bold text-slate-900">Privacy Policy</h2>
              <p>
                <strong>Client-Side Financial Calculations:</strong> 401k Calculator USA performs all retirement projections, chart rendering, and IRS limit checks locally inside your web browser. Your salary, current balance, age, and contribution settings are never sent to our servers or stored in any database. Shareable scenario URLs store numeric inputs strictly in your browser&apos;s address bar query string.
              </p>
              <p>
                <strong>Cookies &amp; Third-Party Advertising:</strong> To keep this calculator free, we may display clearly labeled banner advertisements served by third-party ad networks (such as Adsterra). Advertising partners may use cookies, web beacons, or standard browser identifiers to measure ad performance and serve relevant non-intrusive ads. You may manage or disable cookies through your browser settings at any time.
              </p>
              <p>
                <strong>Hosting &amp; Server Logs:</strong> When hosted on Cloudflare Pages or similar static edge networks, standard HTTP request metadata (such as IP address, browser type, and timestamp) may be processed temporarily for security, DDoS mitigation, and cache delivery.
              </p>
            </>
          )}

          {activePage === 'terms' && (
            <>
              <h2 className="text-xl font-bold text-slate-900">Terms of Use</h2>
              <p>
                By accessing and using 401k Calculator USA, you agree to use this website solely for lawful personal, educational, and planning purposes.
              </p>
              <p>
                <strong>No Warranties:</strong> All formulas, projections, IRS baseline figures, and related tools are provided &ldquo;as is&rdquo; without warranties of any kind, express or implied. While we verify our compounding and annuity equations carefully, we do not guarantee uninterrupted availability or applicability to every individual employer 401(k) plan document.
              </p>
              <p>
                <strong>Limitation of Liability:</strong> Under no circumstances shall 401k Calculator USA or its contributors be liable for any direct, indirect, incidental, or consequential financial loss arising from reliance on estimates generated by this application.
              </p>
            </>
          )}

          {activePage === 'disclaimer' && (
            <>
              <h2 className="text-xl font-bold text-slate-900">Financial &amp; Tax Disclaimer</h2>
              <p>
                <strong>Educational Tool Only — Not Financial Advice:</strong> 401k Calculator USA is an independent educational projection tool. Nothing on this site constitutes personalized financial, investment, legal, or tax advice, nor does it establish a fiduciary or advisory relationship.
              </p>
              <p>
                <strong>Hypothetical Assumptions:</strong> Long-term projections assume steady annual returns, constant inflation, and uninterrupted payroll contributions. Real-world market returns fluctuate significantly, employer matching and vesting rules vary by plan, and federal/state tax brackets change over time.
              </p>
              <p>
                <strong>IRS Contribution Limits:</strong> The 2025 IRS deferral and catch-up thresholds displayed are provided as a baseline reference. Always verify current-year IRS contribution limits at{' '}
                <a
                  href="https://www.irs.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 underline underline-offset-2 font-medium"
                >
                  irs.gov
                </a>{' '}
                and consult a qualified Certified Financial Planner (CFP) or CPA before making major retirement decisions.
              </p>
            </>
          )}

          {activePage === 'contact' && (
            <>
              <h2 className="text-xl font-bold text-slate-900">Contact 401k Calculator USA</h2>
              <p>
                Have a question about a calculation formula, want to report an IRS update, or have feedback on our tools? Send us a note below. Please do not include sensitive personal information such as Social Security numbers or account passwords.
              </p>
              {contactSent ? (
                <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-emerald-900 text-sm">
                  <p className="font-semibold">Message prepared locally</p>
                  <p className="mt-1 text-xs text-emerald-800">
                    Because 401k Calculator USA runs as a 100% static privacy-first site with no backend server, you can also email us directly at{' '}
                    <span className="font-semibold">support@401kcalculatorusa.com</span> (replace with your live contact address before deploying).
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 mb-1">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Jane Smith"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 mb-1">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                      placeholder="Your feedback or question..."
                      className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-[#0A1628] hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    Send Feedback
                  </button>
                </form>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
