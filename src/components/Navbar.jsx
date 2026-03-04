import { useState, useRef, useEffect } from 'react';
import { Menu, Bell, User, X, Mail, Briefcase, CheckCircle2, Clock } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function Navbar({ onMenuClick }) {
    const { user, notifications, markNotificationRead, markAllNotificationsRead } = useApp();
    const [showNotifications, setShowNotifications] = useState(false);
    const panelRef = useRef(null);

    const roleNotifications = notifications.filter(n => {
        if (user?.role === 'company') return n.forRole === 'company';
        return n.forRole === 'student';
    });
    const unreadCount = roleNotifications.filter(n => !n.read).length;

    // Close panel on outside click
    useEffect(() => {
        const handleClick = (e) => {
            if (panelRef.current && !panelRef.current.contains(e.target)) {
                setShowNotifications(false);
            }
        };
        document.addEventListener('mousedown', handleClick);
        return () => document.removeEventListener('mousedown', handleClick);
    }, []);

    const getNotificationIcon = (type) => {
        switch (type) {
            case 'application': return <Briefcase className="w-4 h-4 text-blue-500" />;
            case 'application_sent': return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
            case 'questions_updated': return <CheckCircle2 className="w-4 h-4 text-purple-500" />;
            default: return <Bell className="w-4 h-4 text-slate-500" />;
        }
    };

    return (
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100">
            <div className="flex items-center justify-between px-4 sm:px-6 h-16">
                <div className="flex items-center gap-3">
                    <button
                        onClick={onMenuClick}
                        className="lg:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
                    >
                        <Menu className="w-5 h-5 text-slate-600" />
                    </button>
                    <div className="hidden sm:block">
                        <p className="text-sm text-slate-500">Welcome back,</p>
                        <p className="text-sm font-semibold text-slate-800">
                            {user?.name || user?.email || 'User'}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {/* Notification Bell */}
                    <div className="relative" ref={panelRef}>
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="p-2 rounded-lg hover:bg-slate-100 transition-colors relative"
                        >
                            <Bell className="w-5 h-5 text-slate-500" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1 animate-fade-in">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {/* Notification Dropdown */}
                        {showNotifications && (
                            <div className="absolute right-0 top-12 w-80 sm:w-96 bg-white rounded-xl shadow-xl border border-slate-200 z-50 animate-slide-up overflow-hidden">
                                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100 bg-slate-50">
                                    <h3 className="text-sm font-semibold text-slate-800">Notifications</h3>
                                    <div className="flex items-center gap-2">
                                        {unreadCount > 0 && (
                                            <button
                                                onClick={() => markAllNotificationsRead()}
                                                className="text-xs text-blue-600 hover:underline"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                        <button onClick={() => setShowNotifications(false)} className="text-slate-400 hover:text-slate-600">
                                            <X className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                <div className="max-h-80 overflow-y-auto">
                                    {roleNotifications.length === 0 ? (
                                        <div className="text-center py-8 text-slate-400">
                                            <Bell className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                            <p className="text-sm">No notifications yet</p>
                                        </div>
                                    ) : (
                                        roleNotifications.map(n => (
                                            <div
                                                key={n.id}
                                                onClick={() => markNotificationRead(n.id)}
                                                className={`px-4 py-3 border-b border-slate-50 hover:bg-slate-50 cursor-pointer transition-colors ${!n.read ? 'bg-blue-50/50' : ''}`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    <div className="mt-0.5">{getNotificationIcon(n.type)}</div>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-sm font-medium text-slate-800">{n.title}</p>
                                                        <p className="text-xs text-slate-500 mt-0.5 line-clamp-2">{n.message}</p>
                                                        {n.companyEmail && (
                                                            <div className="flex items-center gap-1 mt-1 text-xs text-blue-600">
                                                                <Mail className="w-3 h-3" />
                                                                <span>{n.companyEmail}</span>
                                                            </div>
                                                        )}
                                                        <div className="flex items-center gap-1 mt-1 text-xs text-slate-400">
                                                            <Clock className="w-3 h-3" />
                                                            <span>{n.timestamp}</span>
                                                        </div>
                                                    </div>
                                                    {!n.read && (
                                                        <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                                                    )}
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center shadow-sm">
                        <User className="w-4 h-4 text-white" />
                    </div>
                </div>
            </div>
        </header>
    );
}
