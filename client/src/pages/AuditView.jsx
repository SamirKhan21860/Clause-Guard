import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Check } from 'lucide-react';
import api from '../api/axios';
import RiskCard from '../components/RiskCard';

export default function AuditView() {
    const { id } = useParams();
    const [audit, setAudit] = useState(null);
    const [copiedEmail, setCopiedEmail] = useState(false);

    useEffect(() => {
        api.get(`/audits/${id}`).then((res) => setAudit(res.data));
    }, [id]);

    if (!audit) return <div className="p-10 text-center text-slate-500">Loading audit report...</div>;

    const copyNegotiationEmail = () => {
        navigator.clipboard.writeText(audit.negotiationEmail);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2500);
    };

    const scoreColor =
        audit.overallRiskScore >= 70
            ? 'text-rose-600 bg-rose-50 border-rose-200'
            : audit.overallRiskScore >= 40
                ? 'text-amber-600 bg-amber-50 border-amber-200'
                : 'text-emerald-600 bg-emerald-50 border-emerald-200';

    return (
        <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
            {/* Header Bar */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-wrap items-center justify-between gap-4 shadow-sm">
                <div>
                    <Link to="/dashboard" className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1 mb-2">
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
                    </Link>
                    <h1 className="text-xl sm:text-2xl font-bold text-slate-900 break-all">
                        {audit.contractTitle.replace(/_/g, ' ')}
                    </h1>
                    <p className="text-sm text-slate-600 mt-1 max-w-2xl">{audit.summary}</p>
                </div>

                <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-xl border text-center ${scoreColor}`}>
                        <div className="text-xs font-bold uppercase">Risk Score</div>
                        <div className="text-2xl font-extrabold">{audit.overallRiskScore}/100</div>
                    </div>

                    <button
                        onClick={copyNegotiationEmail}
                        className="bg-slate-900 hover:bg-slate-800 text-white px-4 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition cursor-pointer"
                    >
                        {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Mail className="w-4 h-4 text-emerald-400" />}
                        {copiedEmail ? 'Email Copied!' : 'Copy Pushback Email'}
                    </button>
                </div>
            </div>

            {/* Split Screen */}
            <div className="grid lg:grid-cols-2 gap-6">
                {/* Left: Original Contract Text */}
                <div className="bg-white border border-slate-200 rounded-2xl p-6 h-[75vh] flex flex-col">
                    <h2 className="font-bold text-slate-800 mb-3 pb-2 border-b">Original Contract Text</h2>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-slate-600 overflow-y-auto leading-relaxed flex-1">
                        {audit.originalText}
                    </pre>
                </div>

                {/* Right: Red Flags & Rewrites */}
                <div className="space-y-4 h-[75vh] overflow-y-auto pr-1">
                    <h2 className="font-bold text-slate-800 sticky top-0 bg-slate-50 py-1 z-10">
                        Detected Issues & Redlines ({audit.flags.length})
                    </h2>
                    {audit.flags.map((flag, idx) => (
                        <RiskCard key={idx} flag={flag} />
                    ))}
                </div>
            </div>
        </div>
    );
}
