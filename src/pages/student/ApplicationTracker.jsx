import { useApp } from '../../context/AppContext';
import { ClipboardList, Calendar, Building2, Briefcase } from 'lucide-react';

const statusConfig = {
    Applied: { bg: 'bg-blue-50', text: 'text-blue-700', dot: 'bg-blue-500' },
    Shortlisted: { bg: 'bg-amber-50', text: 'text-amber-700', dot: 'bg-amber-500' },
    Rejected: { bg: 'bg-red-50', text: 'text-red-700', dot: 'bg-red-500' },
    Selected: { bg: 'bg-emerald-50', text: 'text-emerald-700', dot: 'bg-emerald-500' },
};

export default function ApplicationTracker() {
    const { applications } = useApp();

    return (
        <div className="space-y-6 animate-slide-up">
            <div>
                <h1 className="page-title">Application Tracker</h1>
                <p className="page-subtitle">Track your internship applications</p>
            </div>

            {applications.length === 0 ? (
                <div className="card text-center py-16">
                    <ClipboardList className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="font-medium text-slate-500">No applications yet</p>
                    <p className="text-sm text-slate-400 mt-1">Apply to internships to track them here</p>
                </div>
            ) : (
                <>
                    {/* Desktop table */}
                    <div className="card !p-0 overflow-hidden hidden md:block">
                        <table className="w-full">
                            <thead>
                                <tr className="bg-slate-50 border-b border-slate-100">
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Role</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Applied On</th>
                                    <th className="text-left px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {applications.map(app => {
                                    const config = statusConfig[app.status] || statusConfig.Applied;
                                    return (
                                        <tr key={app.id} className="hover:bg-slate-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <p className="font-medium text-slate-800 text-sm">{app.role}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-slate-600">{app.company}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <p className="text-sm text-slate-500">{app.appliedDate}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
                                                    <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                                                    {app.status}
                                                </span>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {/* Mobile cards */}
                    <div className="md:hidden space-y-3">
                        {applications.map(app => {
                            const config = statusConfig[app.status] || statusConfig.Applied;
                            return (
                                <div key={app.id} className="card !p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <p className="font-medium text-slate-800 text-sm">{app.role}</p>
                                            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><Building2 className="w-3 h-3" />{app.company}</p>
                                        </div>
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${config.bg} ${config.text}`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                                            {app.status}
                                        </span>
                                    </div>
                                    <p className="text-xs text-slate-400 flex items-center gap-1"><Calendar className="w-3 h-3" /> {app.appliedDate}</p>
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
}
