import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { Building2, Mail, MapPin, Factory, Check } from 'lucide-react';

export default function CompanyRegistration() {
    const { companyProfile, setCompanyProfile } = useApp();
    const navigate = useNavigate();
    const [form, setForm] = useState({
        name: companyProfile.name || '',
        industry: companyProfile.industry || '',
        location: companyProfile.location || '',
        email: companyProfile.email || '',
    });

    const update = (f, v) => setForm(prev => ({ ...prev, [f]: v }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setCompanyProfile({ ...form, registered: true });
        navigate('/company/dashboard');
    };

    return (
        <div className="max-w-xl mx-auto animate-slide-up">
            <div className="mb-8">
                <h1 className="page-title">Company Profile</h1>
                <p className="page-subtitle">Register your company details</p>
            </div>

            <div className="card">
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="label">Company Name</label>
                        <div className="relative">
                            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input type="text" value={form.name} onChange={e => update('name', e.target.value)} className="input-field pl-10" placeholder="Acme Corp" required />
                        </div>
                    </div>
                    <div>
                        <label className="label">Industry</label>
                        <div className="relative">
                            <Factory className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <select value={form.industry} onChange={e => update('industry', e.target.value)} className="select-field pl-10" required>
                                <option value="">Select industry</option>
                                <option>Information Technology</option>
                                <option>Education</option>
                                <option>Healthcare</option>
                                <option>Finance</option>
                                <option>E-Commerce</option>
                                <option>Manufacturing</option>
                                <option>Consulting</option>
                            </select>
                        </div>
                    </div>
                    <div>
                        <label className="label">Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input type="text" value={form.location} onChange={e => update('location', e.target.value)} className="input-field pl-10" placeholder="Chennai" required />
                        </div>
                    </div>
                    <div>
                        <label className="label">Contact Email</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input type="email" value={form.email} onChange={e => update('email', e.target.value)} className="input-field pl-10" placeholder="hr@company.com" required />
                        </div>
                    </div>
                    <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2">
                        <Check className="w-4 h-4" /> Save Company Profile
                    </button>
                </form>
            </div>
        </div>
    );
}
