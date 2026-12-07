import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Trash2, FileText } from 'lucide-react';
import api from '../api/axios';

export default function Dashboard() {
    const [audits, setAudits] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api
            .get('/audits')
            .then((res) => setAudits(res.data))
            .finally(() => setLoading(false));
    }, []);

    const handleDelete = async (id) => {
        await api.delete(`/audits/${id}`);
        setAudits((prev) => prev.filter((item) => item._id !== id));
    };

    const getScoreBadge = (score) => {
        if (score >= 70) return 'bg-rose-100 text-rose-700';
        if (score >= 40) return 'bg-amber-100 text-amber-700';
        return 'bg-emerald-100 text-emerald-700';
    };

    return (
        <div className="max-w-5xl mx-auto px-4 py-10">
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">Your Contract Audits</h1>
                    <p className="text-sm text-slate-500">Review past scans and redline proposals</p>
                </div>
                <Link
                    to="/"
                    className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm flex items-center gap-1.5"
                >
                    <Plus className="w-4 h-4" /> New Scan
                </Link>
            </div>

            {loading ? (
                <p className="text-slate-500">Loading your audits...</p>
            ) : audits.length === 0 ? (
                <div className="bg-white border border-slate-200 rounded-xl p-12 text-center">
                    <FileText className="w-10 h-10 text-slate-400 mx-auto mb-3" />
                    <p className="text-slate-600 mb-4">You haven't scanned any contracts yet.</p>
                    <Link to="/" className="text-emerald-600 font-semibold hover:underline">
                        Scan your first contract →
                    </Link>
                </div>
            ) : (
                <div className="grid gap-4">
                    {audits.map((audit) => (
                        <div
                            key={audit._id}
                            className="bg-white border border-slate-200 rounded-xl p-5 flex items-center justify-between hover:shadow-md transition"
                        >
                            <div>
                                <Link
                                    to={`/audit/${audit._id}`}
                                    className="font-bold text-lg text-slate-900 hover:text-emerald-600 break-words"
                                >
                                    {audit.contractTitle.replace(/_/g, ' ')}
                                </Link>
                                <p className="text-xs text-slate-500 mt-1 line-clamp-1">{audit.summary}</p>
                            </div>

                            <div className="flex items-center gap-4">
                                <span className={`text-xs font-bold px-3 py-1 rounded-full ${getScoreBadge(audit.overallRiskScore)}`}>
                                    Risk: {audit.overallRiskScore}/100
                                </span>
                                <button
                                    onClick={() => handleDelete(audit._id)}
                                    className="text-slate-400 hover:text-rose-600 transition cursor-pointer"
                                    title="Delete Audit"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
