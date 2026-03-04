import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { skillsList, careerOptions, districts } from '../../data/mockData';
import { User, Wrench, Target, ChevronRight, ChevronLeft, Check } from 'lucide-react';

const steps = [
    { id: 1, title: 'Personal Details', icon: User },
    { id: 2, title: 'Skills Selection', icon: Wrench },
    { id: 3, title: 'Career Interest', icon: Target },
];

export default function Onboarding() {
    const [currentStep, setCurrentStep] = useState(1);
    const { studentProfile, setStudentProfile } = useApp();
    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: studentProfile.name || '',
        email: studentProfile.email || '',
        district: studentProfile.district || '',
        education: studentProfile.education || '',
        skills: studentProfile.skills || [],
        career: studentProfile.career || '',
    });

    const updateField = (field, value) => {
        setForm(prev => ({ ...prev, [field]: value }));
    };

    const toggleSkill = (skill) => {
        setForm(prev => ({
            ...prev,
            skills: prev.skills.includes(skill)
                ? prev.skills.filter(s => s !== skill)
                : [...prev.skills, skill]
        }));
    };

    const handleNext = () => {
        if (currentStep < 3) setCurrentStep(prev => prev + 1);
    };

    const handlePrev = () => {
        if (currentStep > 1) setCurrentStep(prev => prev - 1);
    };

    const handleSubmit = () => {
        setStudentProfile(prev => ({
            ...prev,
            ...form,
            onboardingComplete: true,
        }));
        navigate('/student/skill-test');
    };

    const isStepValid = () => {
        if (currentStep === 1) return form.name && form.email && form.district && form.education;
        if (currentStep === 2) return form.skills.length > 0;
        if (currentStep === 3) return form.career;
        return false;
    };

    return (
        <div className="max-w-3xl mx-auto">
            <div className="mb-8">
                <h1 className="page-title">Complete Your Profile</h1>
                <p className="page-subtitle">Let us know about you to find the best opportunities</p>
            </div>

            {/* Steps indicator */}
            <div className="flex items-center justify-between mb-8">
                {steps.map((step, i) => (
                    <div key={step.id} className="flex items-center flex-1">
                        <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${currentStep > step.id
                                    ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                    : currentStep === step.id
                                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20'
                                        : 'bg-slate-100 text-slate-400'
                                }`}>
                                {currentStep > step.id ? <Check className="w-5 h-5" /> : <step.icon className="w-5 h-5" />}
                            </div>
                            <span className={`text-sm font-medium hidden sm:block ${currentStep >= step.id ? 'text-slate-800' : 'text-slate-400'
                                }`}>
                                {step.title}
                            </span>
                        </div>
                        {i < steps.length - 1 && (
                            <div className={`flex-1 h-0.5 mx-4 rounded transition-colors duration-300 ${currentStep > step.id ? 'bg-emerald-500' : 'bg-slate-200'
                                }`} />
                        )}
                    </div>
                ))}
            </div>

            {/* Form card */}
            <div className="card animate-fade-in">
                {currentStep === 1 && (
                    <div className="space-y-5">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">Personal Details</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                            <div>
                                <label className="label">Full Name</label>
                                <input
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => updateField('name', e.target.value)}
                                    className="input-field"
                                    placeholder="Enter your full name"
                                />
                            </div>
                            <div>
                                <label className="label">Email</label>
                                <input
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => updateField('email', e.target.value)}
                                    className="input-field"
                                    placeholder="your@email.com"
                                />
                            </div>
                            <div>
                                <label className="label">District</label>
                                <select
                                    value={form.district}
                                    onChange={(e) => updateField('district', e.target.value)}
                                    className="select-field"
                                >
                                    <option value="">Select district</option>
                                    {districts.map(d => <option key={d} value={d}>{d}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="label">Education Level</label>
                                <input
                                    type="text"
                                    value={form.education}
                                    onChange={(e) => updateField('education', e.target.value)}
                                    className="input-field"
                                    placeholder="e.g. B.Tech CSE - 3rd Year"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {currentStep === 2 && (
                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">Select Your Skills</h3>
                        <p className="text-sm text-slate-500 mb-5">Choose all skills that apply to you</p>
                        <div className="flex flex-wrap gap-2.5">
                            {skillsList.map(skill => (
                                <button
                                    key={skill}
                                    onClick={() => toggleSkill(skill)}
                                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${form.skills.includes(skill)
                                            ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20'
                                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300 hover:text-blue-600'
                                        }`}
                                >
                                    {skill}
                                </button>
                            ))}
                        </div>
                        {form.skills.length > 0 && (
                            <p className="text-sm text-blue-600 mt-4 font-medium">
                                {form.skills.length} skill{form.skills.length > 1 ? 's' : ''} selected
                            </p>
                        )}
                    </div>
                )}

                {currentStep === 3 && (
                    <div>
                        <h3 className="text-lg font-semibold text-slate-800 mb-2">Choose Your Career Interest</h3>
                        <p className="text-sm text-slate-500 mb-5">What role are you most interested in?</p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {careerOptions.map(career => (
                                <button
                                    key={career}
                                    onClick={() => updateField('career', career)}
                                    className={`p-4 rounded-xl text-left text-sm font-medium transition-all duration-200 border ${form.career === career
                                            ? 'bg-blue-50 text-blue-700 border-blue-200 shadow-sm'
                                            : 'bg-white text-slate-600 border-slate-200 hover:border-blue-200'
                                        }`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${form.career === career ? 'border-blue-600' : 'border-slate-300'
                                            }`}>
                                            {form.career === career && <div className="w-2 h-2 rounded-full bg-blue-600" />}
                                        </div>
                                        {career}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}

                {/* Navigation buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-slate-100">
                    {currentStep > 1 ? (
                        <button onClick={handlePrev} className="btn-secondary flex items-center gap-2">
                            <ChevronLeft className="w-4 h-4" /> Previous
                        </button>
                    ) : <div />}

                    {currentStep < 3 ? (
                        <button
                            onClick={handleNext}
                            disabled={!isStepValid()}
                            className="btn-primary flex items-center gap-2"
                        >
                            Next <ChevronRight className="w-4 h-4" />
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={!isStepValid()}
                            className="btn-primary flex items-center gap-2"
                        >
                            Start Skill Test <ChevronRight className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
}
