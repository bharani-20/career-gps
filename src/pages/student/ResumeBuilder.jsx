import { useState, useRef } from 'react';
import { useApp } from '../../context/AppContext';
import {
    FileText, Eye, Download, User, Mail, Phone, MapPin, BookOpen, Briefcase,
    Sparkles, Wand2, Loader2, Bot, ChevronDown, ChevronUp, Target, Lightbulb, X
} from 'lucide-react';

// AI Helper - uses Gemini API (free tier)
const AI_ENABLED = true;
const GEMINI_API_KEY_STORAGE_KEY = 'careergps_gemini_api_key';

async function generateWithAI(prompt, apiKey) {
    if (!apiKey) throw new Error('API key not set');

    const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
        {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: prompt }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 500,
                },
            }),
        }
    );

    if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData?.error?.message || `API error: ${response.status}`);
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated.';
}

// AI prompt templates for each resume section
const aiPrompts = {
    objective: (data) => `Write a concise, professional career objective (2-3 sentences max) for a student resume. Details:
Name: ${data.name || 'Student'}
Career Interest: ${data.career || 'Technology'}
Skills: ${data.skills || 'Not specified'}
Education: ${data.education || 'Not specified'}
Only return the career objective text, no heading or extra formatting.`,

    skills: (data) => `Suggest 8-10 relevant technical and soft skills for a ${data.career || 'software developer'} role. The student already has: ${data.skills || 'basic skills'}.
Return only a comma-separated list of skills, no bullets or numbering.`,

    projects: (data) => `Write 2-3 brief project descriptions for a ${data.career || 'software developer'} student resume. The student knows: ${data.skills || 'programming'}.
Format each project as:
Project Name: Brief 1-2 sentence description highlighting technologies used.
Keep it concise. Only return the project text.`,

    experience: (data) => `Write 1-2 brief experience/internship entries for a ${data.career || 'software developer'} student resume. The student knows: ${data.skills || 'programming'} and is studying ${data.education || 'Computer Science'}.
Format each as:
Role at Company (Duration)
- Brief bullet point of achievement/responsibility
Keep it concise. Only return the experience text.`,

    improve: (data, field, currentText) => `Improve this resume ${field} section for a ${data.career || 'software developer'} student. Make it more professional and impactful while keeping it concise.
Current text: "${currentText}"
Student skills: ${data.skills || 'programming'}
Only return the improved text, no headings.`,
};

export default function ResumeBuilder() {
    const { studentProfile, setStudentProfile } = useApp();
    const [form, setForm] = useState({
        name: studentProfile.name || '',
        email: studentProfile.email || '',
        phone: '',
        location: studentProfile.district || '',
        education: studentProfile.education || '',
        skills: studentProfile.skills?.join(', ') || '',
        projects: '',
        experience: '',
        objective: '',
    });

    const [apiKey, setApiKey] = useState(() => {
        try { return localStorage.getItem(GEMINI_API_KEY_STORAGE_KEY) || ''; }
        catch { return ''; }
    });
    const [showApiKeyInput, setShowApiKeyInput] = useState(!apiKey);
    const [aiLoading, setAiLoading] = useState({});
    const [aiError, setAiError] = useState('');
    const [showAiPanel, setShowAiPanel] = useState(true);
    const [aiSuggestion, setAiSuggestion] = useState({ field: '', text: '' });

    const update = (field, value) => setForm(prev => ({ ...prev, [field]: value }));

    const handleSave = () => {
        setStudentProfile(prev => ({ ...prev, resumeUploaded: true, resume: form }));
    };

    const saveApiKey = (key) => {
        setApiKey(key);
        try { localStorage.setItem(GEMINI_API_KEY_STORAGE_KEY, key); }
        catch { /* ignore */ }
        setShowApiKeyInput(false);
    };

    const handleAIGenerate = async (field) => {
        if (!apiKey) {
            setShowApiKeyInput(true);
            return;
        }

        setAiLoading(prev => ({ ...prev, [field]: true }));
        setAiError('');

        try {
            const data = {
                name: form.name,
                career: studentProfile.career,
                skills: form.skills,
                education: form.education,
            };

            let prompt;
            if (field === 'improve' && aiSuggestion.field) {
                prompt = aiPrompts.improve(data, aiSuggestion.field, form[aiSuggestion.field]);
            } else {
                prompt = aiPrompts[field]?.(data);
            }

            if (!prompt) throw new Error('Invalid field');

            const result = await generateWithAI(prompt, apiKey);
            setAiSuggestion({ field: field === 'improve' ? aiSuggestion.field : field, text: result.trim() });
        } catch (err) {
            setAiError(err.message || 'AI generation failed. Check your API key.');
        } finally {
            setAiLoading(prev => ({ ...prev, [field]: false }));
        }
    };

    const applySuggestion = () => {
        if (aiSuggestion.field && aiSuggestion.text) {
            update(aiSuggestion.field, aiSuggestion.text);
            setAiSuggestion({ field: '', text: '' });
        }
    };

    const isAnyLoading = Object.values(aiLoading).some(Boolean);

    return (
        <div className="space-y-6 animate-slide-up">
            <div className="flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="page-title">AI Resume Builder</h1>
                    <p className="page-subtitle">Create a professional resume with AI assistance</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setShowAiPanel(!showAiPanel)}
                        className={`btn-secondary flex items-center gap-2 ${showAiPanel ? '!border-purple-400 !text-purple-700' : ''}`}
                    >
                        <Sparkles className="w-4 h-4" />
                        AI Assistant
                        {showAiPanel ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                    </button>
                    <button onClick={handleSave} className="btn-primary flex items-center gap-2">
                        <Download className="w-4 h-4" /> Save Resume
                    </button>
                </div>
            </div>

            {/* AI Assistant Panel */}
            {showAiPanel && AI_ENABLED && (
                <div className="bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-xl p-5">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                            <Bot className="w-4 h-4 text-white" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-800">AI Resume Assistant</h3>
                            <p className="text-xs text-slate-500">Powered by Gemini AI — generates content for your resume</p>
                        </div>
                    </div>

                    {/* API Key Setup */}
                    {showApiKeyInput && (
                        <div className="bg-white rounded-lg p-4 mb-4 border border-purple-100">
                            <p className="text-sm text-slate-600 mb-2">
                                Enter your <strong>Gemini API key</strong> to enable AI features.
                                Get one free at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">Google AI Studio</a>
                            </p>
                            <div className="flex gap-2">
                                <input
                                    type="password"
                                    value={apiKey}
                                    onChange={e => setApiKey(e.target.value)}
                                    className="input-field flex-1 !py-2 text-sm"
                                    placeholder="Paste your Gemini API key..."
                                />
                                <button
                                    onClick={() => saveApiKey(apiKey)}
                                    disabled={!apiKey}
                                    className="btn-primary !py-2 text-sm disabled:opacity-50"
                                >
                                    Save Key
                                </button>
                            </div>
                            <p className="text-xs text-slate-400 mt-1">🔒 Key is stored locally in your browser only</p>
                        </div>
                    )}

                    {/* AI Actions */}
                    {!showApiKeyInput && (
                        <div className="space-y-3">
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => handleAIGenerate('objective')}
                                    disabled={isAnyLoading}
                                    className="flex items-center gap-1.5 px-3 py-2 bg-white border border-purple-200 rounded-lg text-sm font-medium text-purple-700 hover:bg-purple-50 transition-colors disabled:opacity-50"
                                >
                                    {aiLoading.objective ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Target className="w-3.5 h-3.5" />}
                                    Generate Objective
                                </button>
                                <button
                                    onClick={() => handleAIGenerate('skills')}
                                    disabled={isAnyLoading}
                                    className="flex items-center gap-1.5 px-3 py-2 bg-white border border-blue-200 rounded-lg text-sm font-medium text-blue-700 hover:bg-blue-50 transition-colors disabled:opacity-50"
                                >
                                    {aiLoading.skills ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Lightbulb className="w-3.5 h-3.5" />}
                                    Suggest Skills
                                </button>
                                <button
                                    onClick={() => handleAIGenerate('projects')}
                                    disabled={isAnyLoading}
                                    className="flex items-center gap-1.5 px-3 py-2 bg-white border border-cyan-200 rounded-lg text-sm font-medium text-cyan-700 hover:bg-cyan-50 transition-colors disabled:opacity-50"
                                >
                                    {aiLoading.projects ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Briefcase className="w-3.5 h-3.5" />}
                                    Generate Projects
                                </button>
                                <button
                                    onClick={() => handleAIGenerate('experience')}
                                    disabled={isAnyLoading}
                                    className="flex items-center gap-1.5 px-3 py-2 bg-white border border-emerald-200 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors disabled:opacity-50"
                                >
                                    {aiLoading.experience ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <BookOpen className="w-3.5 h-3.5" />}
                                    Generate Experience
                                </button>
                                <button
                                    onClick={() => {
                                        setShowApiKeyInput(true);
                                    }}
                                    className="flex items-center gap-1.5 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-50 transition-colors"
                                >
                                    ⚙️ API Key
                                </button>
                            </div>

                            {aiError && (
                                <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700 flex items-center justify-between">
                                    <span>❌ {aiError}</span>
                                    <button onClick={() => setAiError('')} className="text-red-400 hover:text-red-600">
                                        <X className="w-4 h-4" />
                                    </button>
                                </div>
                            )}

                            {/* AI Suggestion Preview */}
                            {aiSuggestion.text && (
                                <div className="bg-white rounded-lg p-4 border border-purple-200 animate-fade-in">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-semibold text-purple-600 uppercase flex items-center gap-1">
                                            <Wand2 className="w-3 h-3" /> AI Suggestion for {aiSuggestion.field}
                                        </span>
                                        <button onClick={() => setAiSuggestion({ field: '', text: '' })} className="text-slate-400 hover:text-slate-600">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                    <p className="text-sm text-slate-700 whitespace-pre-line mb-3 max-h-40 overflow-y-auto">
                                        {aiSuggestion.text}
                                    </p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={applySuggestion}
                                            className="btn-primary !py-1.5 text-sm flex items-center gap-1"
                                        >
                                            <Sparkles className="w-3.5 h-3.5" /> Apply to Resume
                                        </button>
                                        <button
                                            onClick={() => {
                                                setAiSuggestion(prev => ({ ...prev }));
                                                handleAIGenerate(aiSuggestion.field);
                                            }}
                                            disabled={isAnyLoading}
                                            className="btn-secondary !py-1.5 text-sm flex items-center gap-1 disabled:opacity-50"
                                        >
                                            {isAnyLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5" />}
                                            Regenerate
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Form */}
                <div className="card space-y-4">
                    <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2"><FileText className="w-5 h-5 text-blue-600" /> Details</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div><label className="label">Full Name</label><input type="text" value={form.name} onChange={e => update('name', e.target.value)} className="input-field" /></div>
                        <div><label className="label">Email</label><input type="email" value={form.email} onChange={e => update('email', e.target.value)} className="input-field" /></div>
                        <div><label className="label">Phone</label><input type="tel" value={form.phone} onChange={e => update('phone', e.target.value)} className="input-field" placeholder="+91 9876543210" /></div>
                        <div><label className="label">Location</label><input type="text" value={form.location} onChange={e => update('location', e.target.value)} className="input-field" /></div>
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <label className="label">Career Objective</label>
                            {apiKey && (
                                <button
                                    onClick={() => handleAIGenerate('objective')}
                                    disabled={isAnyLoading}
                                    className="text-xs text-purple-600 hover:text-purple-800 flex items-center gap-1 mb-1 disabled:opacity-50"
                                >
                                    {aiLoading.objective ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />} AI Generate
                                </button>
                            )}
                        </div>
                        <textarea value={form.objective} onChange={e => update('objective', e.target.value)} className="input-field" rows="2" placeholder="Brief career objective..." />
                    </div>
                    <div><label className="label">Education</label><textarea value={form.education} onChange={e => update('education', e.target.value)} className="input-field" rows="2" /></div>
                    <div>
                        <div className="flex items-center justify-between">
                            <label className="label">Skills (comma separated)</label>
                            {apiKey && (
                                <button
                                    onClick={() => handleAIGenerate('skills')}
                                    disabled={isAnyLoading}
                                    className="text-xs text-purple-600 hover:text-purple-800 flex items-center gap-1 mb-1 disabled:opacity-50"
                                >
                                    {aiLoading.skills ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />} AI Suggest
                                </button>
                            )}
                        </div>
                        <input type="text" value={form.skills} onChange={e => update('skills', e.target.value)} className="input-field" />
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <label className="label">Projects</label>
                            {apiKey && (
                                <button
                                    onClick={() => handleAIGenerate('projects')}
                                    disabled={isAnyLoading}
                                    className="text-xs text-purple-600 hover:text-purple-800 flex items-center gap-1 mb-1 disabled:opacity-50"
                                >
                                    {aiLoading.projects ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />} AI Generate
                                </button>
                            )}
                        </div>
                        <textarea value={form.projects} onChange={e => update('projects', e.target.value)} className="input-field" rows="3" placeholder="Project 1: Description&#10;Project 2: Description" />
                    </div>
                    <div>
                        <div className="flex items-center justify-between">
                            <label className="label">Experience</label>
                            {apiKey && (
                                <button
                                    onClick={() => handleAIGenerate('experience')}
                                    disabled={isAnyLoading}
                                    className="text-xs text-purple-600 hover:text-purple-800 flex items-center gap-1 mb-1 disabled:opacity-50"
                                >
                                    {aiLoading.experience ? <Loader2 className="w-3 h-3 animate-spin" /> : <Wand2 className="w-3 h-3" />} AI Generate
                                </button>
                            )}
                        </div>
                        <textarea value={form.experience} onChange={e => update('experience', e.target.value)} className="input-field" rows="3" placeholder="Role at Company - Duration" />
                    </div>
                </div>

                {/* Live Preview */}
                <div className="card !p-0 overflow-hidden">
                    <div className="bg-slate-800 text-white px-6 py-3 flex items-center gap-2"><Eye className="w-4 h-4" /> Live Preview</div>
                    <div className="p-6 bg-white min-h-[600px]" id="resume-preview">
                        {/* Header */}
                        <div className="border-b-2 border-blue-600 pb-4 mb-4">
                            <h2 className="text-2xl font-bold text-slate-800">{form.name || 'Your Name'}</h2>
                            <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-slate-500">
                                {form.email && <span className="flex items-center gap-1"><Mail className="w-3 h-3" />{form.email}</span>}
                                {form.phone && <span className="flex items-center gap-1"><Phone className="w-3 h-3" />{form.phone}</span>}
                                {form.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{form.location}</span>}
                            </div>
                        </div>

                        {form.objective && (
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1 flex items-center gap-1"><User className="w-3.5 h-3.5" /> Objective</h3>
                                <p className="text-sm text-slate-600">{form.objective}</p>
                            </div>
                        )}

                        {form.education && (
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1 flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> Education</h3>
                                <p className="text-sm text-slate-600 whitespace-pre-line">{form.education}</p>
                            </div>
                        )}

                        {form.skills && (
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-2">Skills</h3>
                                <div className="flex flex-wrap gap-1.5">
                                    {form.skills.split(',').filter(Boolean).map((s, i) => (
                                        <span key={i} className="px-2 py-0.5 bg-blue-50 text-blue-700 rounded text-xs font-medium">{s.trim()}</span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {form.projects && (
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1 flex items-center gap-1"><Briefcase className="w-3.5 h-3.5" /> Projects</h3>
                                <p className="text-sm text-slate-600 whitespace-pre-line">{form.projects}</p>
                            </div>
                        )}

                        {form.experience && (
                            <div className="mb-4">
                                <h3 className="text-sm font-bold text-blue-600 uppercase tracking-wider mb-1">Experience</h3>
                                <p className="text-sm text-slate-600 whitespace-pre-line">{form.experience}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
