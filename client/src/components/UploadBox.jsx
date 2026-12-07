import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UploadCloud, FileText, Loader2, Sparkles } from 'lucide-react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function UploadBox() {
  const [mode, setMode] = useState('pdf'); // 'pdf' or 'text'
  const [file, setFile] = useState(null);
  const [rawText, setRawText] = useState('');
  const [contractTitle, setContractTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const { user, checkUser } = useAuth();
  const navigate = useNavigate();

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/auth');

    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      if (mode === 'pdf') {
        if (!file) throw new Error('Please select a PDF contract first.');
        formData.append('contractPdf', file);
      } else {
        if (rawText.trim().length < 40) throw new Error('Please paste at least 40 characters of contract text.');
        formData.append('rawText', rawText);
        formData.append('contractTitle', contractTitle || 'Pasted Agreement');
      }

      const { data } = await api.post('/audits/analyze', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      await checkUser(); // update remaining scans
      navigate(`/audit/${data._id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Analysis failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-6 max-w-2xl mx-auto">
      <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => setMode('pdf')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
            mode === 'pdf' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <UploadCloud className="w-4 h-4" /> Upload PDF
        </button>
        <button
          type="button"
          onClick={() => setMode('text')}
          className={`flex-1 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${
            mode === 'text' ? 'bg-white shadow text-slate-900' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <FileText className="w-4 h-4" /> Paste Contract Text
        </button>
      </div>

      <form onSubmit={handleAnalyze} className="space-y-4">
        {mode === 'pdf' ? (
          <label className="border-2 border-dashed border-slate-300 hover:border-emerald-500 rounded-xl p-10 flex flex-col items-center justify-center cursor-pointer transition bg-slate-50">
            <UploadCloud className="w-10 h-10 text-emerald-500 mb-2" />
            <span className="font-medium text-slate-700">
              {file ? file.name : 'Click to upload contract PDF (Max 5MB)'}
            </span>
            <span className="text-xs text-slate-400 mt-1">Text-based PDFs only</span>
            <input
              type="file"
              accept="application/pdf"
              className="hidden"
              onChange={(e) => setFile(e.target.files[0])}
            />
          </label>
        ) : (
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Contract Title (e.g., Upwork Client MSA)"
              value={contractTitle}
              onChange={(e) => setContractTitle(e.target.value)}
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-emerald-500"
            />
            <textarea
              rows={7}
              placeholder="Paste your freelance agreement, NDA, or scope of work here..."
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:outline-none focus:border-emerald-500"
            />
          </div>
        )}

        {error && (
          <div className="bg-rose-50 text-rose-600 text-sm p-3 rounded-lg border border-rose-200">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition cursor-pointer"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin text-emerald-400" />
              Auditing Clauses & Generating Redlines...
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-emerald-400" />
              Scan Contract for Red Flags
            </>
          )}
        </button>
      </form>
    </div>
  );
}
