import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import ProgressBar from '../../components/ProgressBar';
import {
    User, ClipboardCheck, FileText, Target, TrendingUp,
    ArrowRight, Sparkles, BookOpen, CheckCircle2
} from 'lucide-react';

export default function Dashboard() {
    const { studentProfile, applications } = useApp();
    const navigate = useNavigate();

    const profileCompletion = (() => {
        let total = 0;
        if (studentProfile.name) total += 20;
        if (studentProfile.email) total += 10;
        if (studentProfile.district) total += 10;
        if (studentProfile.education) total += 10;
        if (studentProfile.skills.length > 0) total += 15;
        if (studentProfile.career) total += 15;
        if (studentProfile.resumeUploaded) total += 10;
        if (studentProfile.testComplete) total += 10;
        return total;
    })();

    const score = studentProfile.score || 0;
    const readinessScore = Math.round(
        (profileCompletion * 0.3) + (score * 0.5) + (studentProfile.resumeUploaded ? 20 : 0)
    );

    const getReadinessColor = (val) => {
        if (val >= 70) return { text: 'Ready', color: 'text-emerald-600', bg: 'bg-emerald-50', border: 'border-emerald-200', ring: 'ring-emerald-500' };
        if (val >= 40) return { text: 'Improving', color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', ring: 'ring-amber-500' };
        return { text: 'Beginner', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', ring: 'ring-red-500' };
    };

    const readiness = getReadinessColor(readinessScore);

    const stats = [
        { label: 'Profile Completion', value: `${profileCompletion}%`, icon: User, color: 'from-blue-500 to-blue-600' },
        { label: 'Skill Test Score', value: studentProfile.testComplete ? `${score}%` : 'Pending', icon: ClipboardCheck, color: 'from-cyan-500 to-cyan-600' },
        { label: 'Resume', value: studentProfile.resumeUploaded ? 'Uploaded' : 'Not Uploaded', icon: FileText, color: 'from-violet-500 to-violet-600' },
        { label: 'Applications', value: applications.length, icon: Target, color: 'from-amber-500 to-amber-600' },
    ];

    return (
        <div className="space-y-6 animate-slide-up">
            <div>
                <h1 className="page-title">Career Readiness Dashboard</h1>
                <p className="page-subtitle">Track your progress and career readiness</p>
            </div>

            {/* Career Readiness Score - Hero */}
            <div className={`card border-2 ${readiness.border} relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                <div className="flex flex-col sm:flex-row items-center gap-6">
                    <div className="relative">
                        <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
                            <circle cx="60" cy="60" r="52" fill="none" stroke="#e2e8f0" strokeWidth="8" />
                            <circle
                                cx="60" cy="60" r="52" fill="none"
                                stroke={readinessScore >= 70 ? '#22c55e' : readinessScore >= 40 ? '#f59e0b' : '#ef4444'}
                                strokeWidth="8"
                                strokeDasharray={`${(readinessScore / 100) * 327} 327`}
                                strokeLinecap="round"
                                className="transition-all duration-1000 ease-out"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-bold text-slate-800">{readinessScore}</span>
                            <span className="text-xs text-slate-500">out of 100</span>
                        </div>
                    </div>
                    <div className="text-center sm:text-left">
                        <h2 className="text-xl font-bold text-slate-800 mb-1">Career Readiness Score</h2>
                        <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full ${readiness.bg} ${readiness.color} text-sm font-medium mb-3`}>
                            <Sparkles className="w-3.5 h-3.5" />
                            {readiness.text}
                        </div>
                        <p className="text-sm text-slate-500 max-w-md">
                            {readinessScore >= 70
                                ? 'Great job! You\'re ready to apply for internships.'
                                : readinessScore >= 40
                                    ? 'You\'re making progress. Complete more steps to improve.'
                                    : 'Get started by completing your profile and skill test.'
                            }
                        </p>
                        <button
                            onClick={() => navigate('/student/skill-test')}
                            className="btn-secondary mt-3 text-sm flex items-center gap-2"
                        >
                            <BookOpen className="w-4 h-4" /> Improve Skills
                        </button>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {stats.map(stat => (
                    <div key={stat.label} className="card !p-5">
                        <div className={`w-10 h-10 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center mb-3 shadow-sm`}>
                            <stat.icon className="w-5 h-5 text-white" />
                        </div>
                        <p className="text-2xl font-bold text-slate-800">{stat.value}</p>
                        <p className="text-sm text-slate-500 mt-0.5">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Progress Breakdown */}
            <div className="card">
                <h3 className="text-lg font-semibold text-slate-800 mb-5">Readiness Breakdown</h3>
                <div className="space-y-5">
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">Profile Completion</span>
                            <span className="text-sm text-slate-500">{profileCompletion}%</span>
                        </div>
                        <ProgressBar value={profileCompletion} showLabel={false} />
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">Skill Test Score</span>
                            <span className="text-sm text-slate-500">{score}%</span>
                        </div>
                        <ProgressBar value={score} showLabel={false} />
                    </div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-slate-700">Resume Status</span>
                            <span className="text-sm text-slate-500">{studentProfile.resumeUploaded ? 'Done' : 'Pending'}</span>
                        </div>
                        <ProgressBar value={studentProfile.resumeUploaded ? 100 : 0} showLabel={false} />
                    </div>
                </div>
            </div>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {!studentProfile.onboardingComplete && (
                    <button onClick={() => navigate('/student/onboarding')} className="card !p-4 flex items-center gap-3 hover:border-blue-200 group">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                            <User className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-medium text-slate-800">Complete Profile</p>
                            <p className="text-xs text-slate-500">Finish onboarding</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 ml-auto" />
                    </button>
                )}
                {!studentProfile.testComplete && (
                    <button onClick={() => navigate('/student/skill-test')} className="card !p-4 flex items-center gap-3 hover:border-blue-200 group">
                        <div className="w-10 h-10 bg-cyan-50 rounded-xl flex items-center justify-center group-hover:bg-cyan-100 transition-colors">
                            <ClipboardCheck className="w-5 h-5 text-cyan-600" />
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-medium text-slate-800">Take Skill Test</p>
                            <p className="text-xs text-slate-500">Assess your skills</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-slate-400 ml-auto" />
                    </button>
                )}
                <button onClick={() => navigate('/student/internships')} className="card !p-4 flex items-center gap-3 hover:border-blue-200 group">
                    <div className="w-10 h-10 bg-violet-50 rounded-xl flex items-center justify-center group-hover:bg-violet-100 transition-colors">
                        <Target className="w-5 h-5 text-violet-600" />
                    </div>
                    <div className="text-left">
                        <p className="text-sm font-medium text-slate-800">Browse Internships</p>
                        <p className="text-xs text-slate-500">Find opportunities</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-400 ml-auto" />
                </button>
            </div>
        </div>
    );
}
