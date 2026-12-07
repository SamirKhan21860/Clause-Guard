import { Link, useNavigate } from 'react-router-dom';
import { ShieldAlert, LogOut, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logout();
        navigate('/auth');
    };

    return (
        <nav className="bg-slate-900 text-white border-b border-slate-800 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                    <ShieldAlert className="text-emerald-400 w-6 h-6" />
                    <span>Clause<span className="text-emerald-400">Guard</span></span>
                </Link>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <span className="text-xs bg-slate-800 px-3 py-1 rounded-full text-emerald-400 font-medium">
                                {user.scansRemaining} Scans Left
                            </span>
                            <Link
                                to="/dashboard"
                                className="flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                Dashboard
                            </Link>
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-1 text-sm bg-slate-800 hover:bg-rose-600 px-3 py-1.5 rounded-lg transition cursor-pointer"
                            >
                                <LogOut className="w-4 h-4" />
                                Logout
                            </button>
                        </>
                    ) : (
                        <Link
                            to="/auth"
                            className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-4 py-2 rounded-lg text-sm transition"
                        >
                            Sign In / Free Account
                        </Link>
                    )}
                </div>
            </div>
        </nav>
    );
}
