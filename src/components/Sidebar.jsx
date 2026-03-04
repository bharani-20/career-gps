import { NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import {
    LayoutDashboard, BookOpen, FileText, Briefcase, ClipboardList,
    Building2, Users, PlusCircle, LogOut, Compass, X, GraduationCap
} from 'lucide-react';

const studentLinks = [
    { to: '/student/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/student/onboarding', label: 'Onboarding', icon: BookOpen },
    { to: '/student/skill-test', label: 'Skill Test', icon: ClipboardList },
    { to: '/student/internships', label: 'Internships', icon: Briefcase },
    { to: '/student/resume', label: 'Resume Builder', icon: FileText },
    { to: '/student/applications', label: 'Applications', icon: ClipboardList },
];

const companyLinks = [
    { to: '/company/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/company/register', label: 'Company Profile', icon: Building2 },
    { to: '/company/post-internship', label: 'Post Internship', icon: PlusCircle },
    { to: '/company/manage-questions', label: 'Manage Questions', icon: ClipboardList },
    { to: '/company/view-students', label: 'View Students', icon: Users },
];

export default function Sidebar({ isOpen, onClose }) {
    const { user, logout } = useApp();
    const navigate = useNavigate();
    const links = user?.role === 'company' ? companyLinks : studentLinks;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            <aside className={`
        fixed top-0 left-0 z-50 h-full w-64 bg-slate-900 text-white
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
        flex flex-col
      `}>
                {/* Logo */}
                <div className="flex items-center justify-between p-5 border-b border-slate-700/50">
                    <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                            <Compass className="w-5 h-5 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-bold tracking-tight">CareerGPS</h1>
                            <p className="text-[10px] text-slate-400 -mt-0.5 tracking-wider uppercase">Career Readiness</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="lg:hidden text-slate-400 hover:text-white">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Role badge */}
                <div className="px-5 py-3">
                    <div className="flex items-center gap-2 px-3 py-2 bg-slate-800/50 rounded-lg">
                        {user?.role === 'company' ? (
                            <Building2 className="w-4 h-4 text-blue-400" />
                        ) : (
                            <GraduationCap className="w-4 h-4 text-blue-400" />
                        )}
                        <span className="text-sm text-slate-300 capitalize">{user?.role || 'Student'}</span>
                    </div>
                </div>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
                    {links.map(link => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={onClose}
                            className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-150
                ${isActive
                                    ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                                }
              `}
                        >
                            <link.icon className="w-[18px] h-[18px]" />
                            {link.label}
                        </NavLink>
                    ))}
                </nav>

                {/* Logout */}
                <div className="p-3 border-t border-slate-700/50">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
              text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-150 w-full"
                    >
                        <LogOut className="w-[18px] h-[18px]" />
                        Logout
                    </button>
                </div>
            </aside>
        </>
    );
}
