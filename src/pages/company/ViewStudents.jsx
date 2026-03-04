import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { skillsList, districts } from '../../data/mockData';
import { Search, Filter, MapPin, Star, Mail, UserCheck, UserX, ChevronDown, Briefcase, CheckCircle2 } from 'lucide-react';
import ProgressBar from '../../components/ProgressBar';

export default function ViewStudents() {
    const { students, studentActions, updateStudentAction, appliedStudents, applications } = useApp();
    const [search, setSearch] = useState('');
    const [filterSkill, setFilterSkill] = useState('');
    const [filterLocation, setFilterLocation] = useState('');
    const [filterMinScore, setFilterMinScore] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [activeTab, setActiveTab] = useState('all');

    // Merge mock students with applied students
    const allStudents = [
        ...appliedStudents.map(s => ({ ...s, isApplied: true })),
        ...students.map(s => ({ ...s, isApplied: false })),
    ];

    const displayStudents = activeTab === 'applied'
        ? allStudents.filter(s => s.isApplied)
        : allStudents;

    const filtered = displayStudents.filter(s => {
        const q = search.toLowerCase();
        return (!q || s.name.toLowerCase().includes(q) || s.skills.some(sk => sk.toLowerCase().includes(q))) &&
            (!filterSkill || s.skills.includes(filterSkill)) &&
            (!filterLocation || s.district === filterLocation) &&
            (!filterMinScore || s.score >= parseInt(filterMinScore));
    });

    const appliedCount = appliedStudents.length;

    return (
        <div className="space-y-6 animate-slide-up">
            <div>
                <h1 className="page-title">Browse Students</h1>
                <p className="page-subtitle">Find and shortlist candidates</p>
            </div>

            {/* Applied Students Summary */}
            {appliedCount > 0 && (
                <div className="bg-gradient-to-r from-emerald-500 to-teal-500 rounded-xl p-4 text-white flex flex-wrap items-center justify-between gap-2">
                    <span className="flex items-center gap-2 font-medium">
                        <Briefcase className="w-5 h-5" /> {appliedCount} New Application{appliedCount !== 1 ? 's' : ''} Received!
                    </span>
                    <button
                        onClick={() => setActiveTab(activeTab === 'applied' ? 'all' : 'applied')}
                        className="text-sm bg-white/20 hover:bg-white/30 px-3 py-1 rounded-lg transition-colors"
                    >
                        {activeTab === 'applied' ? 'Show All' : 'View Applied'}
                    </button>
                </div>
            )}

            {/* Tabs */}
            <div className="flex gap-2">
                <button
                    onClick={() => setActiveTab('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === 'all' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                >
                    All Students ({allStudents.length})
                </button>
                <button
                    onClick={() => setActiveTab('applied')}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'applied' ? 'bg-emerald-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
                >
                    Applied Students
                    {appliedCount > 0 && (
                        <span className={`min-w-[20px] h-5 rounded-full text-xs flex items-center justify-center px-1.5 ${activeTab === 'applied' ? 'bg-white/20' : 'bg-emerald-100 text-emerald-700'}`}>
                            {appliedCount}
                        </span>
                    )}
                </button>
            </div>

            <div className="card !p-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search students..." />
                    </div>
                    <button onClick={() => setShowFilters(!showFilters)} className="btn-secondary flex items-center gap-2">
                        <Filter className="w-4 h-4" /> Filters <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                    </button>
                </div>
                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div><label className="label">Skill</label><select value={filterSkill} onChange={e => setFilterSkill(e.target.value)} className="select-field"><option value="">All</option>{skillsList.map(s => <option key={s}>{s}</option>)}</select></div>
                        <div><label className="label">Location</label><select value={filterLocation} onChange={e => setFilterLocation(e.target.value)} className="select-field"><option value="">All</option>{districts.map(d => <option key={d}>{d}</option>)}</select></div>
                        <div><label className="label">Min Score</label><input type="number" value={filterMinScore} onChange={e => setFilterMinScore(e.target.value)} className="input-field" placeholder="e.g. 60" /></div>
                    </div>
                )}
            </div>

            <p className="text-sm text-slate-500">{filtered.length} students found</p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filtered.map(s => {
                    const action = studentActions[s.id];
                    return (
                        <div key={s.id} className={`card ${action === 'shortlisted' ? '!border-emerald-200' : action === 'rejected' ? '!border-red-200 opacity-60' : ''} ${s.isApplied ? '!border-l-4 !border-l-emerald-500' : ''}`}>
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-sm">
                                    {s.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <h3 className="font-semibold text-slate-800">{s.name}</h3>
                                        {s.isApplied && (
                                            <span className="badge-green text-[10px] !px-1.5 !py-0.5">
                                                <CheckCircle2 className="w-3 h-3 inline mr-0.5" />Applied
                                            </span>
                                        )}
                                    </div>
                                    <p className="text-xs text-slate-500">{s.education}</p>
                                </div>
                            </div>

                            {/* Applied role info */}
                            {s.isApplied && s.appliedRole && (
                                <div className="bg-emerald-50 rounded-lg p-2.5 mb-3 text-xs">
                                    <p className="text-emerald-700 font-medium flex items-center gap-1">
                                        <Briefcase className="w-3 h-3" /> Applied for: {s.appliedRole}
                                    </p>
                                    <p className="text-emerald-600 mt-0.5">at {s.appliedCompany} • {s.appliedDate}</p>
                                </div>
                            )}

                            <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-slate-600">Readiness Score</span>
                                    <span className="font-semibold text-slate-800">{s.score}%</span>
                                </div>
                                <ProgressBar value={s.score} showLabel={false} />
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {s.skills.map(sk => (
                                    <span key={sk} className="px-2 py-0.5 bg-slate-100 text-slate-600 rounded text-xs font-medium">{sk}</span>
                                ))}
                            </div>

                            <div className="flex items-center gap-3 text-xs text-slate-500 mb-4">
                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{s.district}</span>
                                <span className="flex items-center gap-1"><Star className="w-3 h-3" />{s.career}</span>
                            </div>

                            <div className="flex gap-2 pt-3 border-t border-slate-100">
                                {action === 'shortlisted' ? (
                                    <span className="badge-green flex-1 justify-center"><UserCheck className="w-3 h-3" /> Shortlisted</span>
                                ) : action === 'rejected' ? (
                                    <span className="badge-red flex-1 justify-center"><UserX className="w-3 h-3" /> Rejected</span>
                                ) : (
                                    <>
                                        <button onClick={() => updateStudentAction(s.id, 'shortlisted')} className="btn-success flex-1 !py-2 text-sm flex items-center justify-center gap-1"><UserCheck className="w-3.5 h-3.5" /> Shortlist</button>
                                        <button onClick={() => updateStudentAction(s.id, 'rejected')} className="btn-danger flex-1 !py-2 text-sm flex items-center justify-center gap-1"><UserX className="w-3.5 h-3.5" /> Reject</button>
                                    </>
                                )}
                            </div>

                            <a href={`mailto:${s.email}`} className="flex items-center justify-center gap-1 text-sm text-blue-600 hover:underline mt-3">
                                <Mail className="w-3.5 h-3.5" /> Contact
                            </a>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
