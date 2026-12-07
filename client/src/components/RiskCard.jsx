import { useState } from 'react';
import { AlertTriangle, Check, Copy } from 'lucide-react';

export default function RiskCard({ flag }) {
    const [copied, setCopied] = useState(false);

    const badgeStyles = {
        high: 'bg-rose-100 text-rose-700 border-rose-200',
        medium: 'bg-amber-100 text-amber-700 border-amber-200',
        low: 'bg-emerald-100 text-emerald-700 border-emerald-200'
    };

    const copyRewrite = () => {
        navigator.clipboard.writeText(flag.suggestedRewrite);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
                <span
                    className={`text-xs font-bold uppercase px-2.5 py-1 rounded-full border flex items-center gap-1 ${badgeStyles[flag.severity] || badgeStyles.medium
                        }`}
                >
                    <AlertTriangle className="w-3.5 h-3.5" />
                    {flag.severity} Risk
                </span>
            </div>

            <div className="bg-slate-50 border-l-4 border-rose-400 p-3 rounded text-xs italic text-slate-600">
                "{flag.clauseQuote}"
            </div>

            <p className="text-sm text-slate-800 font-medium">{flag.issueExplanation}</p>

            <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-emerald-800 uppercase">Suggested Counter-Clause</span>
                    <button
                        onClick={copyRewrite}
                        className="text-xs flex items-center gap-1 text-emerald-700 hover:text-emerald-900 font-semibold cursor-pointer"
                    >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{flag.suggestedRewrite}</p>
            </div>
        </div>
    );
}
