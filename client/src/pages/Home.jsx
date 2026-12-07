import UploadBox from '../components/UploadBox';
import { ShieldCheck, Zap, MailCheck } from 'lucide-react';

export default function Home() {
    return (
        <div className="max-w-6xl mx-auto px-4 py-12">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-4">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    AI Legal Shield for Freelancers & Agencies
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
                    Never Sign a Predatory Client Contract Again.
                </h1>
                <p className="text-slate-600 text-lg">
                    Upload any freelance agreement or NDA. ClauseGuard spots hidden IP traps, payment delays, and scope creep, then writes your counter-proposal in seconds.
                </p>
            </div>

            <UploadBox />

            <div className="grid md:grid-cols-3 gap-6 mt-16">
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <ShieldCheck className="w-8 h-8 text-emerald-500 mb-3" />
                    <h3 className="font-bold text-slate-900 mb-1">Spot Hidden Traps</h3>
                    <p className="text-sm text-slate-600">Detects IP theft prior to payment, net-90 delays, and unlimited revision clauses.</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <Zap className="w-8 h-8 text-emerald-500 mb-3" />
                    <h3 className="font-bold text-slate-900 mb-1">Instant Redlines</h3>
                    <p className="text-sm text-slate-600">Get fair, legally balanced replacement wording you can drop straight into the contract.</p>
                </div>
                <div className="bg-white p-6 rounded-xl border border-slate-200">
                    <MailCheck className="w-8 h-8 text-emerald-500 mb-3" />
                    <h3 className="font-bold text-slate-900 mb-1">1-Click Pushback Email</h3>
                    <p className="text-sm text-slate-600">Auto-drafts a polite, firm negotiation email so you don't lose the client.</p>
                </div>
            </div>
        </div>
    );
}
