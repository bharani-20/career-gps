import { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { careerOptions } from '../../data/mockData';
import { Code2, BookOpen, Plus, Trash2, Save, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function ManageQuestions() {
    const { saveCompanyQuestions, companyQuestions } = useApp();
    const [selectedCareer, setSelectedCareer] = useState('');
    const [saved, setSaved] = useState(false);
    const [questions, setQuestions] = useState([]);

    const addMCQ = () => {
        setQuestions(prev => [...prev, {
            id: Date.now(),
            type: 'mcq',
            marks: 1,
            question: '',
            options: ['', '', '', ''],
            answer: 0,
            code: '',
        }]);
    };

    const addCoding = () => {
        setQuestions(prev => [...prev, {
            id: Date.now(),
            type: 'coding',
            marks: 2,
            question: '',
            code: '',
            options: ['', '', '', ''],
            answer: 0,
        }]);
    };

    const updateQuestion = (index, field, value) => {
        setQuestions(prev => prev.map((q, i) => i === index ? { ...q, [field]: value } : q));
    };

    const updateOption = (qIndex, optIndex, value) => {
        setQuestions(prev => prev.map((q, i) => {
            if (i !== qIndex) return q;
            const newOptions = [...q.options];
            newOptions[optIndex] = value;
            return { ...q, options: newOptions };
        }));
    };

    const removeQuestion = (index) => {
        setQuestions(prev => prev.filter((_, i) => i !== index));
    };

    const loadExisting = (career) => {
        setSelectedCareer(career);
        if (companyQuestions[career]) {
            setQuestions(companyQuestions[career].map(q => ({ ...q })));
        } else {
            setQuestions([]);
        }
        setSaved(false);
    };

    const mcqCount = questions.filter(q => q.type === 'mcq').length;
    const codingCount = questions.filter(q => q.type === 'coding').length;
    const isValid = mcqCount === 5 && codingCount === 5;
    const totalMarks = questions.reduce((sum, q) => sum + q.marks, 0);

    const handleSave = () => {
        if (!selectedCareer || !isValid) return;

        const allFilled = questions.every(q =>
            q.question.trim() &&
            q.options.every(o => o.trim()) &&
            (q.type === 'mcq' || q.code?.trim())
        );

        if (!allFilled) {
            alert('Please fill all question fields, options, and code snippets before saving.');
            return;
        }

        saveCompanyQuestions(selectedCareer, questions);
        setSaved(true);
        setTimeout(() => setSaved(false), 3000);
    };

    if (saved) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] animate-slide-up">
                <div className="card text-center py-12 max-w-md w-full">
                    <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                    </div>
                    <h2 className="text-xl font-bold text-slate-800">Questions Saved!</h2>
                    <p className="text-slate-500 mt-2">
                        {mcqCount} MCQ + {codingCount} Coding questions saved for <strong>{selectedCareer}</strong>
                    </p>
                    <p className="text-sm text-slate-400 mt-1">Total: {totalMarks} marks</p>
                    <button onClick={() => setSaved(false)} className="btn-primary mt-6">
                        Continue Editing
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto animate-slide-up">
            <div className="mb-8">
                <h1 className="page-title">Manage Skill Test Questions</h1>
                <p className="page-subtitle">Create questions for student skill assessments</p>
            </div>

            {/* Career Selection */}
            <div className="card mb-6">
                <label className="label">Select Career Track</label>
                <select
                    value={selectedCareer}
                    onChange={e => loadExisting(e.target.value)}
                    className="select-field"
                >
                    <option value="">Choose a career track...</option>
                    {careerOptions.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>

            {selectedCareer && (
                <>
                    {/* Question Format Info */}
                    <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
                        <div className="flex items-center justify-between flex-wrap gap-3">
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="px-2.5 py-1 bg-blue-100 text-blue-700 rounded-full font-semibold">📝 MCQ: {mcqCount}/5</span>
                                    <span className="px-2.5 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">💻 Coding: {codingCount}/5</span>
                                    <span className="px-2.5 py-1 bg-amber-100 text-amber-700 rounded-full font-semibold">Total: {totalMarks} marks</span>
                                </div>
                            </div>
                            {isValid ? (
                                <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
                                    <CheckCircle2 className="w-4 h-4" /> Valid format ✓
                                </span>
                            ) : (
                                <span className="text-sm text-amber-600 font-medium flex items-center gap-1">
                                    <AlertTriangle className="w-4 h-4" /> Need exactly 5 MCQ + 5 Coding
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Add Question Buttons */}
                    <div className="flex gap-3 mb-6">
                        <button
                            onClick={addMCQ}
                            disabled={mcqCount >= 5}
                            className="btn-secondary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Plus className="w-4 h-4" /> Add MCQ (1 mark)
                            <span className="badge-blue text-xs">{mcqCount}/5</span>
                        </button>
                        <button
                            onClick={addCoding}
                            disabled={codingCount >= 5}
                            className="btn-secondary flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Plus className="w-4 h-4" /> Add Coding (2 marks)
                            <span className="badge bg-purple-100 text-purple-700 text-xs">{codingCount}/5</span>
                        </button>
                    </div>

                    {/* Questions */}
                    <div className="space-y-4">
                        {questions.map((q, qi) => (
                            <div key={q.id} className={`card !p-5 border-l-4 ${q.type === 'coding' ? 'border-l-purple-500' : 'border-l-blue-500'}`}>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-2">
                                        <span className="flex items-center justify-center w-7 h-7 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold">
                                            {qi + 1}
                                        </span>
                                        <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${q.type === 'coding' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                            {q.type === 'coding' ? <span className="inline-flex items-center gap-1"><Code2 className="w-3 h-3" /> Coding • 2 marks</span> : <span className="inline-flex items-center gap-1"><BookOpen className="w-3 h-3" /> MCQ • 1 mark</span>}
                                        </span>
                                    </div>
                                    <button onClick={() => removeQuestion(qi)} className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </div>

                                {/* Question Text */}
                                <div className="mb-3">
                                    <label className="label">Question</label>
                                    <input
                                        type="text"
                                        value={q.question}
                                        onChange={e => updateQuestion(qi, 'question', e.target.value)}
                                        className="input-field"
                                        placeholder="Enter your question..."
                                    />
                                </div>

                                {/* Code Snippet for Coding Questions */}
                                {q.type === 'coding' && (
                                    <div className="mb-3">
                                        <label className="label">Code Snippet</label>
                                        <textarea
                                            value={q.code}
                                            onChange={e => updateQuestion(qi, 'code', e.target.value)}
                                            className="input-field font-mono text-sm"
                                            rows="4"
                                            placeholder="Enter the code snippet that students will analyze..."
                                        />
                                    </div>
                                )}

                                {/* Options */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                                    {q.options.map((opt, oi) => (
                                        <div key={oi} className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name={`answer-${qi}`}
                                                checked={q.answer === oi}
                                                onChange={() => updateQuestion(qi, 'answer', oi)}
                                                className="w-4 h-4 text-blue-600"
                                            />
                                            <input
                                                type="text"
                                                value={opt}
                                                onChange={e => updateOption(qi, oi, e.target.value)}
                                                className="input-field !py-2 text-sm flex-1"
                                                placeholder={`Option ${String.fromCharCode(65 + oi)}`}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-slate-400">Select the radio button next to the correct answer</p>
                            </div>
                        ))}
                    </div>

                    {questions.length === 0 && (
                        <div className="text-center py-12 text-slate-400">
                            <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p className="font-medium">No questions added yet</p>
                            <p className="text-sm mt-1">Add 5 MCQ and 5 Coding questions to create a skill test</p>
                        </div>
                    )}

                    {/* Save Button */}
                    {questions.length > 0 && (
                        <div className="mt-6 flex items-center justify-between">
                            <p className="text-sm text-slate-500">
                                {isValid ? '✅ Ready to save' : `⚠️ Add ${5 - mcqCount > 0 ? `${5 - mcqCount} more MCQ` : ''}${5 - mcqCount > 0 && 5 - codingCount > 0 ? ' and ' : ''}${5 - codingCount > 0 ? `${5 - codingCount} more Coding` : ''} questions`}
                            </p>
                            <button
                                onClick={handleSave}
                                disabled={!isValid}
                                className="btn-primary flex items-center gap-2 disabled:opacity-50"
                            >
                                <Save className="w-4 h-4" /> Save Questions
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
