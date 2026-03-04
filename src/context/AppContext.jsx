import { createContext, useContext, useState } from 'react';
import { mockInternships, mockStudents, mockQuestions } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [internships, setInternships] = useState(mockInternships);
    const [students] = useState(mockStudents);
    const [applications, setApplications] = useState([]);
    const [studentProfile, setStudentProfile] = useState({
        name: '',
        email: '',
        district: '',
        education: '',
        skills: [],
        career: '',
        score: null,
        readinessPercent: 0,
        resumeUploaded: false,
        onboardingComplete: false,
        testComplete: false,
        resume: null,
    });
    const [companyProfile, setCompanyProfile] = useState({
        name: '',
        industry: '',
        location: '',
        email: '',
        registered: false,
    });
    const [studentActions, setStudentActions] = useState({});

    // Notifications system
    const [notifications, setNotifications] = useState([]);

    // Company-created questions (stored per career track)
    const [companyQuestions, setCompanyQuestions] = useState({});

    // Students who applied to internships (so company can see them)
    const [appliedStudents, setAppliedStudents] = useState([]);

    const login = (email, password, role) => {
        setUser({ email, role });
        setIsAuthenticated(true);
    };

    const signup = (name, email, password, role) => {
        setUser({ name, email, role });
        setIsAuthenticated(true);
        if (role === 'student') {
            setStudentProfile(prev => ({ ...prev, name, email }));
        }
    };

    const logout = () => {
        setUser(null);
        setIsAuthenticated(false);
    };

    const addNotification = (notification) => {
        setNotifications(prev => [{
            id: Date.now(),
            timestamp: new Date().toLocaleString(),
            read: false,
            ...notification,
        }, ...prev]);
    };

    const markNotificationRead = (id) => {
        setNotifications(prev =>
            prev.map(n => n.id === id ? { ...n, read: true } : n)
        );
    };

    const markAllNotificationsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    const applyToInternship = (internshipId) => {
        const internship = internships.find(i => i.id === internshipId);
        if (internship && !applications.find(a => a.internshipId === internshipId)) {
            // Add application
            setApplications(prev => [...prev, {
                id: Date.now(),
                internshipId,
                company: internship.company,
                role: internship.role,
                status: 'Applied',
                appliedDate: new Date().toLocaleDateString(),
            }]);

            // Add student to appliedStudents so company can see them
            setAppliedStudents(prev => [...prev, {
                id: Date.now(),
                name: studentProfile.name || 'Student',
                email: studentProfile.email || 'student@email.com',
                district: studentProfile.district || 'N/A',
                education: studentProfile.education || 'N/A',
                skills: studentProfile.skills || [],
                career: studentProfile.career || 'N/A',
                score: studentProfile.score || 0,
                resumeUploaded: studentProfile.resumeUploaded,
                appliedRole: internship.role,
                appliedCompany: internship.company,
                appliedDate: new Date().toLocaleDateString(),
            }]);

            // Send notification to company
            const companyEmail = internship.companyEmail || companyProfile.email || 'company@email.com';
            addNotification({
                type: 'application',
                forRole: 'company',
                title: 'New Internship Application',
                message: `${studentProfile.name || 'A student'} applied for "${internship.role}" at ${internship.company}`,
                studentName: studentProfile.name || 'Student',
                studentEmail: studentProfile.email || 'student@email.com',
                companyEmail: companyEmail,
                role: internship.role,
                company: internship.company,
            });

            // Also send confirmation notification to student
            addNotification({
                type: 'application_sent',
                forRole: 'student',
                title: 'Application Submitted',
                message: `Your application for "${internship.role}" at ${internship.company} has been sent. Notification sent to ${companyEmail}`,
                companyEmail: companyEmail,
                role: internship.role,
                company: internship.company,
            });

            // Open mailto link to send email to company
            const subject = encodeURIComponent(`New Application: ${internship.role} - ${studentProfile.name || 'Student'}`);
            const body = encodeURIComponent(
                `Dear ${internship.company} HR Team,\n\n` +
                `A new application has been received for the "${internship.role}" position.\n\n` +
                `Applicant Details:\n` +
                `Name: ${studentProfile.name || 'Student'}\n` +
                `Email: ${studentProfile.email || 'N/A'}\n` +
                `Education: ${studentProfile.education || 'N/A'}\n` +
                `Skills: ${(studentProfile.skills || []).join(', ')}\n` +
                `Skill Test Score: ${studentProfile.score || 0}%\n\n` +
                `Please review the application in your CareerGPS dashboard.\n\n` +
                `Best regards,\nCareerGPS Platform`
            );
            window.open(`mailto:${companyEmail}?subject=${subject}&body=${body}`, '_blank');

            return { success: true, companyEmail };
        }
        return { success: false };
    };

    const addInternship = (internship) => {
        setInternships(prev => [...prev, { ...internship, id: Date.now() }]);
    };

    const updateStudentAction = (studentId, action) => {
        setStudentActions(prev => ({ ...prev, [studentId]: action }));
    };

    // Company can save questions for a career track
    const saveCompanyQuestions = (careerTrack, questions) => {
        setCompanyQuestions(prev => ({ ...prev, [careerTrack]: questions }));
        addNotification({
            type: 'questions_updated',
            forRole: 'company',
            title: 'Questions Updated',
            message: `Skill test questions for "${careerTrack}" have been saved successfully.`,
        });
    };

    // Get questions for a career — company-created take priority over mock
    const getQuestionsForCareer = (career) => {
        if (companyQuestions[career] && companyQuestions[career].length > 0) {
            return companyQuestions[career];
        }
        return mockQuestions[career] || mockQuestions['default'];
    };

    return (
        <AppContext.Provider value={{
            user, isAuthenticated, login, signup, logout,
            internships, addInternship,
            students,
            applications, applyToInternship,
            studentProfile, setStudentProfile,
            companyProfile, setCompanyProfile,
            studentActions, updateStudentAction,
            notifications, addNotification, markNotificationRead, markAllNotificationsRead,
            companyQuestions, saveCompanyQuestions, getQuestionsForCareer,
            appliedStudents,
        }}>
            {children}
        </AppContext.Provider>
    );
}

export const useApp = () => {
    const context = useContext(AppContext);
    if (!context) throw new Error('useApp must be used within AppProvider');
    return context;
};
