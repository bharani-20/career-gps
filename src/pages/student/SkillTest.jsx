import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { ClipboardList, CheckCircle2, XCircle, Trophy, ArrowRight, Shield, AlertTriangle, Maximize, Code2, BookOpen } from 'lucide-react';

export default function SkillTest() {
    const { studentProfile, setStudentProfile, getQuestionsForCareer } = useApp();
    const navigate = useNavigate();
    const [currentQ, setCurrentQ] = useState(0);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);
    const [score, setScore] = useState(0);
    const [totalMarks, setTotalMarks] = useState(0);
    const [testStarted, setTestStarted] = useState(false);

    // Proctoring state
    const [warningCount, setWarningCount] = useState(0);
    const [warningMessage, setWarningMessage] = useState('');
    const [showWarning, setShowWarning] = useState(false);
    const warningTimerRef = useRef(null);
    const MAX_WARNINGS = 3;

    const career = studentProfile.career || 'default';
    const questions = getQuestionsForCareer(career);
    const maxMarks = questions.reduce((sum, q) => sum + (q.marks || 1), 0);

    // Show warning with auto-hide
    const triggerWarning = useCallback((message) => {
        setWarningCount(prev => {
            const newCount = prev + 1;
            if (newCount >= MAX_WARNINGS) {
                // Auto-submit on max warnings
                setTimeout(() => {
                    handleAutoSubmit();
                }, 1000);
                setWarningMessage(`⚠️ Maximum warnings reached (${MAX_WARNINGS})! Test auto-submitting...`);
            } else {
                setWarningMessage(`⚠️ Warning ${newCount}/${MAX_WARNINGS}: ${message}`);
            }
            return newCount;
        });
        setShowWarning(true);
        if (warningTimerRef.current) clearTimeout(warningTimerRef.current);
        warningTimerRef.current = setTimeout(() => setShowWarning(false), 4000);
    }, []);

    // Auto-submit when max warnings reached
    const handleAutoSubmit = useCallback(() => {
        let earned = 0;
        questions.forEach((q, i) => {
            if (answers[i] === q.answer) earned += (q.marks || 1);
        });
        const scorePercent = Math.round((earned / maxMarks) * 100);
        setScore(earned);
        setTotalMarks(maxMarks);
        setSubmitted(true);
        setStudentProfile(prev => ({
            ...prev,
            score: scorePercent,
            readinessPercent: scorePercent,
            testComplete: true,
        }));
    }, [answers, questions, maxMarks, setStudentProfile]);

    // Proctoring: disable copy/paste/cut
    useEffect(() => {
        if (!testStarted || submitted) return;

        const preventCopyCutPaste = (e) => {
            e.preventDefault();
            triggerWarning('Copy/Paste/Cut is disabled during the test!');
        };

        document.addEventListener('copy', preventCopyCutPaste);
        document.addEventListener('paste', preventCopyCutPaste);
        document.addEventListener('cut', preventCopyCutPaste);

        return () => {
            document.removeEventListener('copy', preventCopyCutPaste);
            document.removeEventListener('paste', preventCopyCutPaste);
            document.removeEventListener('cut', preventCopyCutPaste);
        };
    }, [testStarted, submitted, triggerWarning]);

    // Proctoring: disable right-click
    useEffect(() => {
        if (!testStarted || submitted) return;

        const preventContextMenu = (e) => {
            e.preventDefault();
            triggerWarning('Right-click is disabled during the test!');
        };

        document.addEventListener('contextmenu', preventContextMenu);
        return () => document.removeEventListener('contextmenu', preventContextMenu);
    }, [testStarted, submitted, triggerWarning]);

    // Proctoring: disable keyboard shortcuts
    useEffect(() => {
        if (!testStarted || submitted) return;

        const preventShortcuts = (e) => {
            // Ctrl/Cmd + C, V, A, U, S, P, F12, devtools
            if (
                (e.ctrlKey || e.metaKey) &&
                ['c', 'v', 'a', 'u', 's', 'p'].includes(e.key.toLowerCase())
            ) {
                e.preventDefault();
                triggerWarning('Keyboard shortcuts are disabled during the test!');
            }
            if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && ['i', 'j', 'c'].includes(e.key.toLowerCase()))) {
                e.preventDefault();
                triggerWarning('Developer tools are disabled during the test!');
            }
            if (e.key === 'Escape') {
                e.preventDefault();
                triggerWarning('You cannot exit fullscreen during the test!');
            }
            if (e.key === 'PrintScreen') {
                e.preventDefault();
                triggerWarning('Screenshots are disabled during the test!');
            }
        };

        document.addEventListener('keydown', preventShortcuts);
        return () => document.removeEventListener('keydown', preventShortcuts);
    }, [testStarted, submitted, triggerWarning]);

    // Proctoring: detect tab switching / visibility change
    useEffect(() => {
        if (!testStarted || submitted) return;

        const handleVisibilityChange = () => {
            if (document.hidden) {
                triggerWarning('Tab switching detected! Stay on this tab.');
            }
        };

        const handleBlur = () => {
            triggerWarning('Window focus lost! Do not switch windows.');
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('blur', handleBlur);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('blur', handleBlur);
        };
    }, [testStarted, submitted, triggerWarning]);

    // Force fullscreen
    const enterFullscreen = async () => {
        try {
            await document.documentElement.requestFullscreen();
        } catch (err) {
            console.log('Fullscreen not supported:', err);
        }
    };

    // Exit fullscreen on submit
    const exitFullscreen = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => { });
        }
    };

    // Detect fullscreen exit
    useEffect(() => {
        if (!testStarted || submitted) return;

        const handleFullscreenChange = () => {
            if (!document.fullscreenElement && testStarted && !submitted) {
                triggerWarning('Fullscreen mode exited! Re-entering...');
                setTimeout(() => enterFullscreen(), 500);
            }
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
    }, [testStarted, submitted, triggerWarning]);

    const handleStartTest = () => {
        setTestStarted(true);
        enterFullscreen();
    };

    const handleAnswer = (qIndex, optionIndex) => {
        if (!submitted) {
            setAnswers(prev => ({ ...prev, [qIndex]: optionIndex }));
        }
    };

    const handleSubmit = () => {
        let earned = 0;
        questions.forEach((q, i) => {
            if (answers[i] === q.answer) earned += (q.marks || 1);
        });
        const scorePercent = Math.round((earned / maxMarks) * 100);
        setScore(earned);
        setTotalMarks(maxMarks);
        setSubmitted(true);
        setStudentProfile(prev => ({
            ...prev,
            score: scorePercent,
            readinessPercent: scorePercent,
            testComplete: true,
        }));
        exitFullscreen();
    };

    const getReadinessLabel = (percent) => {
        if (percent >= 70) return { text: 'Ready', color: 'text-emerald-600', bg: 'bg-emerald-50' };
        if (percent >= 40) return { text: 'Improving', color: 'text-amber-600', bg: 'bg-amber-50' };
        return { text: 'Beginner', color: 'text-red-600', bg: 'bg-red-50' };
    };

    // Pre-test start screen
    if (!testStarted && !submitted) {
        return (
            <div className="max-w-2xl mx-auto animate-slide-up">
                <div className="card text-center py-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
                        <Shield className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Proctored Skill Assessment</h2>
                    <p className="text-slate-500 mb-6">Career: {career}</p>

                    <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-left mb-6 max-w-md mx-auto">
                        <h3 className="text-sm font-bold text-amber-800 mb-3 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" /> Test Rules & Proctoring
                        </h3>
                        <ul className="text-sm text-amber-700 space-y-2">
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span><strong>10 Questions:</strong> 5 MCQ (1 mark each) + 5 Coding (2 marks each) = 15 marks total</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span>Questions are set by companies to test your coding skills</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span><strong>Fullscreen Mode</strong> will be activated</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span>Copy, paste, and right-click are <strong>disabled</strong></span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span>Keyboard shortcuts are <strong>disabled</strong></span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span>Tab switching will be <strong>detected</strong></span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-amber-500 mt-0.5">•</span>
                                <span className="text-red-700 font-semibold">3 warnings = auto-submit</span>
                            </li>
                        </ul>
                    </div>

                    <button
                        onClick={handleStartTest}
                        className="btn-primary flex items-center gap-2 mx-auto text-lg px-8 py-3"
                    >
                        <Maximize className="w-5 h-5" /> Start Test
                    </button>
                </div>
            </div>
        );
    }

    // Results screen
    if (submitted) {
        const percent = Math.round((score / maxMarks) * 100);
        const readiness = getReadinessLabel(percent);

        return (
            <div className="max-w-2xl mx-auto animate-slide-up">
                <div className="card text-center py-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-blue-500/20">
                        <Trophy className="w-10 h-10 text-white" />
                    </div>
                    <h2 className="text-2xl font-bold text-slate-800 mb-2">Test Completed!</h2>
                    <p className="text-slate-500 mb-2">Here's how you performed</p>
                    {warningCount > 0 && (
                        <p className="text-sm text-red-500 mb-4">⚠️ Warnings received: {warningCount}/{MAX_WARNINGS}</p>
                    )}

                    <div className="grid grid-cols-3 gap-4 mb-8 max-w-lg mx-auto">
                        <div className="bg-slate-50 rounded-xl p-4">
                            <p className="text-3xl font-bold text-blue-600">{score}/{maxMarks}</p>
                            <p className="text-sm text-slate-500 mt-1">Marks</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4">
                            <p className="text-3xl font-bold text-blue-600">{percent}%</p>
                            <p className="text-sm text-slate-500 mt-1">Percentage</p>
                        </div>
                        <div className="bg-slate-50 rounded-xl p-4">
                            <p className="text-3xl font-bold text-blue-600">{questions.filter((q, i) => answers[i] === q.answer).length}/{questions.length}</p>
                            <p className="text-sm text-slate-500 mt-1">Correct</p>
                        </div>
                    </div>

                    <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full ${readiness.bg} ${readiness.color} font-medium mb-8`}>
                        {percent >= 70 ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        Skill Level: {readiness.text}
                    </div>

                    {/* Answer review */}
                    <div className="text-left mt-6 space-y-3 max-h-96 overflow-y-auto">
                        {questions.map((q, i) => {
                            const isCorrect = answers[i] === q.answer;
                            return (
                                <div key={i} className={`p-4 rounded-xl border ${isCorrect
                                    ? 'bg-emerald-50/50 border-emerald-200'
                                    : 'bg-red-50/50 border-red-200'
                                    }`}>
                                    <div className="flex items-start gap-2">
                                        {isCorrect
                                            ? <CheckCircle2 className="w-5 h-5 text-emerald-500 mt-0.5 shrink-0" />
                                            : <XCircle className="w-5 h-5 text-red-500 mt-0.5 shrink-0" />
                                        }
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${q.type === 'coding' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                                    {q.type === 'coding' ? '💻 Coding' : '📝 MCQ'} • {q.marks} mark{q.marks > 1 ? 's' : ''}
                                                </span>
                                                <span className={`text-xs font-medium ${isCorrect ? 'text-emerald-600' : 'text-red-600'}`}>
                                                    {isCorrect ? `+${q.marks}` : '+0'} marks
                                                </span>
                                            </div>
                                            <p className="text-sm font-medium text-slate-700">{q.question}</p>
                                            {q.code && (
                                                <pre className="mt-2 p-2 bg-slate-900 text-green-400 rounded-lg text-xs overflow-x-auto">
                                                    <code>{q.code}</code>
                                                </pre>
                                            )}
                                            <p className="text-xs text-slate-500 mt-1">
                                                Your answer: {q.options[answers[i]] || 'Not answered'} |
                                                Correct: {q.options[q.answer]}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <button
                        onClick={() => navigate('/student/dashboard')}
                        className="btn-primary mt-8 flex items-center gap-2 mx-auto"
                    >
                        Go to Dashboard <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        );
    }

    // Active test screen
    const currentQuestion = questions[currentQ];
    const mcqCount = questions.filter(q => q.type === 'mcq').length;
    const codingCount = questions.filter(q => q.type === 'coding').length;

    return (
        <div className="max-w-3xl mx-auto" onCopy={e => e.preventDefault()} onPaste={e => e.preventDefault()} onCut={e => e.preventDefault()}>
            {/* Warning Banner */}
            {showWarning && (
                <div className={`fixed top-0 left-0 right-0 z-50 p-4 text-center font-bold text-white animate-fade-in ${warningCount >= MAX_WARNINGS ? 'bg-red-600' : 'bg-red-500'}`}>
                    <div className="flex items-center justify-center gap-2">
                        <AlertTriangle className="w-5 h-5" />
                        {warningMessage}
                    </div>
                </div>
            )}

            {/* Header with proctoring info */}
            <div className="mb-6 flex items-center justify-between flex-wrap gap-3">
                <div>
                    <h1 className="page-title">Skill Assessment</h1>
                    <p className="page-subtitle">Test your knowledge for {career}</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${warningCount > 0 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'}`}>
                        <Shield className="w-4 h-4" />
                        Warnings: {warningCount}/{MAX_WARNINGS}
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        <BookOpen className="w-4 h-4" />
                        {mcqCount}×1 + {codingCount}×2 = {maxMarks} marks
                    </div>
                </div>
            </div>

            {/* Progress */}
            <div className="mb-6">
                <div className="flex justify-between text-sm text-slate-500 mb-2">
                    <span>Question {currentQ + 1} of {questions.length}</span>
                    <span>{Object.keys(answers).length} answered</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2">
                    <div
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${((Object.keys(answers).length) / questions.length) * 100}%` }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <div className="card animate-fade-in" key={currentQ}>
                <div className="flex items-center gap-2 mb-4">
                    <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${currentQuestion.type === 'coding' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {currentQuestion.type === 'coding' ? <span className="inline-flex items-center gap-1"><Code2 className="w-3 h-3" /> Coding Question</span> : <span className="inline-flex items-center gap-1"><BookOpen className="w-3 h-3" /> MCQ</span>}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-amber-100 text-amber-700 font-semibold">
                        {currentQuestion.marks} Mark{currentQuestion.marks > 1 ? 's' : ''}
                    </span>
                </div>

                <div className="flex items-start gap-3 mb-4">
                    <span className="flex items-center justify-center w-8 h-8 bg-blue-100 text-blue-600 rounded-lg text-sm font-bold shrink-0">
                        {currentQ + 1}
                    </span>
                    <h3 className="text-lg font-medium text-slate-800">{currentQuestion.question}</h3>
                </div>

                {/* Code Block for coding questions */}
                {currentQuestion.code && (
                    <div className="mb-5 rounded-xl overflow-hidden border border-slate-200">
                        <div className="bg-slate-800 px-4 py-2 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-amber-400" />
                                <div className="w-3 h-3 rounded-full bg-emerald-400" />
                            </div>
                            <span className="text-xs text-slate-400 ml-2">Code Snippet</span>
                        </div>
                        <pre className="bg-slate-900 p-4 text-sm text-green-400 overflow-x-auto leading-relaxed select-none" style={{ userSelect: 'none' }}>
                            <code>{currentQuestion.code}</code>
                        </pre>
                    </div>
                )}

                <div className="space-y-3">
                    {currentQuestion.options.map((option, i) => (
                        <button
                            key={i}
                            onClick={() => handleAnswer(currentQ, i)}
                            className={`w-full text-left p-4 rounded-xl border transition-all duration-200 ${answers[currentQ] === i
                                ? 'bg-blue-50 border-blue-300 text-blue-700'
                                : 'bg-white border-slate-200 text-slate-600 hover:border-blue-200 hover:bg-blue-50/30'
                                }`}
                        >
                            <div className="flex items-center gap-3">
                                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${answers[currentQ] === i ? 'border-blue-600' : 'border-slate-300'
                                    }`}>
                                    {answers[currentQ] === i && <div className="w-2.5 h-2.5 rounded-full bg-blue-600" />}
                                </div>
                                <span className="text-sm">{option}</span>
                            </div>
                        </button>
                    ))}
                </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
                <button
                    onClick={() => setCurrentQ(prev => Math.max(0, prev - 1))}
                    disabled={currentQ === 0}
                    className="btn-secondary disabled:opacity-50"
                >
                    Previous
                </button>
                <div className="flex gap-3">
                    {currentQ < questions.length - 1 ? (
                        <button
                            onClick={() => setCurrentQ(prev => prev + 1)}
                            className="btn-primary"
                        >
                            Next
                        </button>
                    ) : (
                        <button
                            onClick={handleSubmit}
                            disabled={Object.keys(answers).length < questions.length}
                            className="btn-primary flex items-center gap-2"
                        >
                            Submit Test <CheckCircle2 className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Question dots */}
            <div className="flex justify-center gap-2 mt-6">
                {questions.map((q, i) => (
                    <button
                        key={i}
                        onClick={() => setCurrentQ(i)}
                        title={`Q${i + 1} (${q.type === 'coding' ? 'Coding' : 'MCQ'} - ${q.marks}m)`}
                        className={`w-3.5 h-3.5 rounded-full transition-all ${i === currentQ
                            ? q.type === 'coding' ? 'bg-purple-600 scale-125' : 'bg-blue-600 scale-125'
                            : answers[i] !== undefined
                                ? q.type === 'coding' ? 'bg-purple-300' : 'bg-blue-300'
                                : 'bg-slate-200'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
