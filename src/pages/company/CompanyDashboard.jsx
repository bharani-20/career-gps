import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { Briefcase, Users, PlusCircle, TrendingUp, Building2, Bell, ClipboardList, Mail, Clock } from 'lucide-react';

export default function CompanyDashboard() {
    const { internships, companyProfile, students, studentActions, notifications, appliedStudents } = useApp();
    const navigate = useNavigate();
    const shortlisted = Object.values(studentActions).filter(a => a === 'shortlisted').length;

    const companyNotifications = notifications.filter(n => n.forRole === 'company');
    const recentNotifications = companyNotifications.slice(0, 5);

    const stats = [
        { label: 'Internships Posted', value: internships.length, icon: Briefcase, color: 'from-blue-500 to-blue-600' },
        { label: 'Total Students', value: students.length, icon: Users, color: 'from-cyan-500 to-cyan-600' },
        { label: 'Applications Received', value: appliedStudents.length, icon: Bell, color: 'from-violet-500 to-violet-600' },
        { label: 'Shortlisted', value: shortlisted, icon: TrendingUp, color: 'from-emerald-500 to-emerald-600' },
    ];

    return (
        <div className="space-y-6 animate-slide-up">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="page-title">Company Dashboard</h1>
                    <p className="page-subtitle">{companyProfile.name || 'Your Company'} • {companyProfile.industry || 'Technology'}</p>
                </div>
                <div className="flex gap-2">
                    <button onClick={() => navigate('/company/manage-questions')} className="btn-secondary flex items-center gap-2">
                        <ClipboardList className="w-4 h-4" /> Manage Questions
                    </button>
                    <button onClick={() => navigate('/company/post-internship')} className="btn-primary flex items-center gap-2">
                        <PlusCircle className="w-4 h-4" /> Post Internship
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {stats.map(s => (
                    <div key={s.label} className="card !p-5">
                        <div className={`w-10 h-10 bg-gradient-to-br ${s.color} rounded-xl flex items-center justify-center mb-3 shadow-sm`}>
                            <s.icon className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-2xl font-bold text-slate-800">{s.value}</p>
                        <p className="text-sm text-slate-500 mt-0.5">{s.label}</p>
                    </div>
                ))}
            </div>

            {/* Recent Notifications */}
            {recentNotifications.length > 0 && (
                <div className="card">
                    <h3 className="text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-blue-500" /> Recent Notifications
                    </h3>
                    <div className="space-y-3">
                        {recentNotifications.map(n => (
                            <div key={n.id} className={`p-3 rounded-xl border ${!n.read ? 'bg-blue-50/50 border-blue-100' : 'bg-slate-50 border-slate-100'} hover:bg-slate-100 transition-colors`}>
                                <p className="text-sm font-medium text-slate-800">{n.title}</p>
                                <p className="text-xs text-slate-500 mt-0.5">{n.message}</p>
                                {n.studentEmail && (
                                    <div className="flex items-center gap-1 mt-1 text-xs text-blue-600">
                                        <Mail className="w-3 h-3" />
                                        <span>From: {n.studentEmail}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                                    <Clock className="w-3 h-3" />
                                    <span>{n.timestamp}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="card">
                <h3 className="text-lg font-semibold text-slate-800 mb-4">Recent Internships</h3>
                {internships.length === 0 ? (
                    <p className="text-slate-400 text-center py-8">No internships posted yet</p>
                ) : (
                    <div className="space-y-3">
                        {internships.slice(0, 5).map(i => (
                            <div key={i.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl hover:bg-slate-100 transition-colors">
                                <div>
                                    <p className="font-medium text-slate-800 text-sm">{i.role}</p>
                                    <p className="text-xs text-slate-500">{i.location} • {i.mode} • Min Score: {i.minScore}%</p>
                                </div>
                                <span className={`badge ${i.mode === 'Remote' ? 'badge-blue' : 'badge-green'}`}>{i.mode}</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button onClick={() => navigate('/company/view-students')} className="card !p-4 flex items-center gap-3 hover:border-blue-200 group">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                        <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-slate-800">Browse Students</p>
                        <p className="text-xs text-slate-500">Find and shortlist candidates</p>
                    </div>
                </button>
                <button onClick={() => navigate('/company/manage-questions')} className="card !p-4 flex items-center gap-3 hover:border-purple-200 group">
                    <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center group-hover:bg-purple-100 transition-colors">
                        <ClipboardList className="w-5 h-5 text-purple-600" />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-slate-800">Manage Questions</p>
                        <p className="text-xs text-slate-500">Set skill test questions</p>
                    </div>
                </button>
                <button onClick={() => navigate('/company/register')} className="card !p-4 flex items-center gap-3 hover:border-blue-200 group">
                    <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center group-hover:bg-cyan-100 transition-colors">
                        <Building2 className="w-5 h-5 text-cyan-600" />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-slate-800">Company Profile</p>
                        <p className="text-xs text-slate-500">Update your details</p>
                    </div>
                </button>
            </div>
        </div>
    );
}
