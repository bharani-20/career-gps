import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { districts, skillsList } from '../../data/mockData';
import { MapPin, Briefcase, Star, Filter, Search, Building2, Clock, ChevronDown, X, CheckCircle2, Mail, Bell } from 'lucide-react';

export default function Internships() {
    const { internships, studentProfile, applyToInternship, applications } = useApp();
    const [search, setSearch] = useState('');
    const [filterLocation, setFilterLocation] = useState('');
    const [filterSkill, setFilterSkill] = useState('');
    const [filterMinScore, setFilterMinScore] = useState('');
    const [showFilters, setShowFilters] = useState(false);
    const [toast, setToast] = useState(null);

    const filtered = internships.filter(i => {
        const s = search.toLowerCase();
        return (!s || i.role.toLowerCase().includes(s) || i.company.toLowerCase().includes(s)) &&
            (!filterLocation || i.location === filterLocation) &&
            (!filterSkill || i.skills.includes(filterSkill)) &&
            (!filterMinScore || i.minScore <= parseInt(filterMinScore));
    });

    const isApplied = (id) => applications.some(a => a.internshipId === id);
    const score = studentProfile.score || 0;
    const activeFilters = [filterLocation, filterSkill, filterMinScore].filter(Boolean).length;

    const handleApply = (internship) => {
        const result = applyToInternship(internship.id);
        if (result.success) {
            setToast({
                message: `✅ Applied successfully! Notification sent to ${result.companyEmail}`,
                email: result.companyEmail,
                role: internship.role,
                company: internship.company,
            });
            setTimeout(() => setToast(null), 5000);
        }
    };

    return (
        <div className="space-y-6 animate-slide-up">
            {/* Success Toast */}
            {toast && (
                <div className="fixed top-4 right-4 z-50 max-w-sm w-full animate-slide-up">
                    <div className="bg-white rounded-xl shadow-2xl border border-emerald-200 p-4">
                        <div className="flex items-start gap-3">
                            <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                            </div>
                            <div className="flex-1">
                                <p className="text-sm font-semibold text-slate-800">Application Submitted!</p>
                                <p className="text-xs text-slate-500 mt-1">
                                    Applied for <strong>{toast.role}</strong> at {toast.company}
                                </p>
                                <div className="flex items-center gap-1 mt-1.5 text-xs text-blue-600">
                                    <Mail className="w-3 h-3" />
                                    <span>Email notification sent to {toast.email}</span>
                                </div>
                                <div className="flex items-center gap-1 mt-0.5 text-xs text-slate-400">
                                    <Bell className="w-3 h-3" />
                                    <span>Check notifications for updates</span>
                                </div>
                            </div>
                            <button onClick={() => setToast(null)} className="text-slate-400 hover:text-slate-600">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div>
                <h1 className="page-title">Internship Opportunities</h1>
                <p className="page-subtitle">Find internships matching your skills</p>
            </div>

            <div className="card !p-4">
                <div className="flex flex-col sm:flex-row gap-3">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input type="text" value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" placeholder="Search roles or companies..." />
                    </div>
                    <button onClick={() => setShowFilters(!showFilters)} className={`btn-secondary flex items-center gap-2 ${activeFilters > 0 ? '!border-blue-400' : ''}`}>
                        <Filter className="w-4 h-4" /> Filters {activeFilters > 0 && `(${activeFilters})`}
                        <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
                    </button>
                </div>
                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-3 gap-3 animate-slide-up">
                        <div><label className="label">Location</label><select value={filterLocation} onChange={e => setFilterLocation(e.target.value)} className="select-field"><option value="">All</option>{districts.map(d => <option key={d}>{d}</option>)}</select></div>
                        <div><label className="label">Skill</label><select value={filterSkill} onChange={e => setFilterSkill(e.target.value)} className="select-field"><option value="">All</option>{skillsList.map(s => <option key={s}>{s}</option>)}</select></div>
                        <div><label className="label">Max Score</label><input type="number" value={filterMinScore} onChange={e => setFilterMinScore(e.target.value)} className="input-field" placeholder="e.g. 60" /></div>
                        {activeFilters > 0 && <button onClick={() => { setFilterLocation(''); setFilterSkill(''); setFilterMinScore(''); }} className="text-sm text-blue-600 hover:underline flex items-center gap-1 sm:col-span-3"><X className="w-3 h-3" /> Clear filters</button>}
                    </div>
                )}
            </div>

            <div className="bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl p-4 text-white flex flex-wrap items-center justify-between gap-2">
                <span className="flex items-center gap-2 font-medium"><Star className="w-5 h-5" /> Your Score: {score}%</span>
                <span className="text-sm text-blue-100">{score >= 70 ? '✨ Ready to apply!' : 'Improve score to unlock more'}</span>
            </div>

            <p className="text-sm text-slate-500">{filtered.length} internships found</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filtered.map(i => {
                    const canApply = score >= i.minScore;
                    const applied = isApplied(i.id);
                    return (
                        <div key={i.id} className="card hover:border-blue-200 group">
                            <div className="flex items-start justify-between mb-3">
                                <div>
                                    <h3 className="font-semibold text-slate-800 group-hover:text-blue-600 transition-colors">{i.role}</h3>
                                    <p className="flex items-center gap-1.5 text-sm text-slate-500 mt-1"><Building2 className="w-3.5 h-3.5" />{i.company}</p>
                                </div>
                                <span className={`badge ${i.mode === 'Remote' ? 'badge-blue' : i.mode === 'Onsite' ? 'badge-green' : 'badge-yellow'}`}>{i.mode}</span>
                            </div>
                            <p className="text-sm text-slate-600 mb-4">{i.description}</p>
                            <div className="flex flex-wrap gap-1.5 mb-4">{i.skills.map(s => <span key={s} className="px-2.5 py-0.5 bg-slate-100 text-slate-600 rounded-md text-xs font-medium">{s}</span>)}</div>
                            <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                                <span className="flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{i.location}</span>
                                <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{i.duration}</span>
                                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5" />Min: {i.minScore}%</span>
                            </div>
                            {i.companyEmail && (
                                <p className="text-xs text-slate-400 mb-3 flex items-center gap-1">
                                    <Mail className="w-3 h-3" /> {i.companyEmail}
                                </p>
                            )}
                            <div className="pt-3 border-t border-slate-100">
                                {applied ? (
                                    <button disabled className="btn-success w-full flex items-center justify-center gap-2 opacity-90"><CheckCircle2 className="w-4 h-4" />Applied</button>
                                ) : canApply ? (
                                    <button onClick={() => handleApply(i)} className="btn-primary w-full">Apply Now</button>
                                ) : (
                                    <button disabled className="btn-primary w-full opacity-50 cursor-not-allowed">Score {i.minScore}% Required</button>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {filtered.length === 0 && (
                <div className="text-center py-12 text-slate-400">
                    <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                    <p className="font-medium">No internships found</p>
                    <p className="text-sm mt-1">Try adjusting your filters</p>
                </div>
            )}
        </div>
    );
}
