import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { skillsList, districts } from '../../data/mockData';
import { Briefcase, MapPin, Clock, Star, Monitor, Check } from 'lucide-react';

export default function PostInternship() {
    const { addInternship } = useApp();
    const navigate = useNavigate();
    const [form, setForm] = useState({ role: '', skills: [], minScore: 50, location: '', mode: 'Remote', duration: '3 months', description: '' });
    const [submitted, setSubmitted] = useState(false);

    const update = (f, v) => setForm(prev => ({ ...prev, [f]: v }));
    const toggleSkill = (s) => setForm(prev => ({ ...prev, skills: prev.skills.includes(s) ? prev.skills.filter(x => x !== s) : [...prev.skills, s] }));

    const handleSubmit = (e) => {
        e.preventDefault();
        addInternship({ ...form, company: 'Your Company' });
        setSubmitted(true);
        setTimeout(() => { setSubmitted(false); navigate('/company/dashboard'); }, 1500);
    };

    if (submitted) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] animate-slide-up">
                <div className="card text-center py-12 max-w-md w-full">
                    <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">Internship Posted!</h2>
                    <p className="text-slate-500 mt-2">Redirecting to dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-2xl mx-auto animate-slide-up">
            <div className="mb-8">
                <h1 className="page-title">Post an Internship</h1>
                <p className="page-subtitle">Create a new internship opportunity</p>
            </div>
            <div className="card">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="label">Role Title</label>
                        <div className="relative"><Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input type="text" value={form.role} onChange={e => update('role', e.target.value)} className="input-field pl-10" placeholder="Frontend Developer Intern" required />
                        </div>
                    </div>
                    <div>
                        <label className="label">Required Skills</label>
                        <div className="flex flex-wrap gap-2 mt-1">
                            {skillsList.slice(0, 12).map(s => (
                                <button key={s} type="button" onClick={() => toggleSkill(s)}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${form.skills.includes(s) ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'}`}>
                                    {s}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div><label className="label">Min Required Score (%)</label>
                            <div className="relative"><Star className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <input type="number" value={form.minScore} onChange={e => update('minScore', parseInt(e.target.value))} className="input-field pl-10" min="0" max="100" />
                            </div>
                        </div>
                        <div><label className="label">Location</label>
                            <div className="relative"><MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select value={form.location} onChange={e => update('location', e.target.value)} className="select-field pl-10" required>
                                    <option value="">Select</option>
                                    {districts.map(d => <option key={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>
                        <div><label className="label">Mode</label>
                            <div className="relative"><Monitor className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select value={form.mode} onChange={e => update('mode', e.target.value)} className="select-field pl-10">
                                    <option>Remote</option><option>Onsite</option><option>Hybrid</option>
                                </select>
                            </div>
                        </div>
                        <div><label className="label">Duration</label>
                            <div className="relative"><Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                <select value={form.duration} onChange={e => update('duration', e.target.value)} className="select-field pl-10">
                                    <option>1 month</option><option>2 months</option><option>3 months</option><option>4 months</option><option>6 months</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <div><label className="label">Description</label>
                        <textarea value={form.description} onChange={e => update('description', e.target.value)} className="input-field" rows="3" placeholder="Describe the internship..." required />
                    </div>
                    <button type="submit" className="btn-primary w-full">Post Internship</button>
                </form>
            </div>
        </div>
    );
}
