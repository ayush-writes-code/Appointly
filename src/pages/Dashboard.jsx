import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Aurora, TiltedCard, GradientText, ClickSpark } from '../components/reactbits';
import { Calendar, Clock, CheckCircle, Ticket, RefreshCw, X, Edit2, Bell, BarChart3, Users } from 'lucide-react';
import './Dashboard.css';

// Mock Data
const mockUser = { name: "John" };

const mockStats = {
    upcoming: 2,
    avgWait: "5 min",
    completed: 12,
    queuePosition: 3
};

const mockQueueStatus = {
    isInQueue: true,
    queueNumber: 12,
    peopleAhead: 3,
    service: "General Consultation",
    location: "Counter #4",
    estimatedWait: "~15 min"
};

const mockAppointments = [
    { id: 1, day: "05", month: "Feb", service: "General Consultation", time: "10:00 AM", location: "Counter #4" },
    { id: 2, day: "08", month: "Feb", service: "Lab Tests", time: "2:30 PM", location: "Lab Room B" },
];

const mockHistory = [
    { id: 1, service: "Specialist Visit", date: "Jan 28, 2026 • 3:00 PM", status: "completed" },
    { id: 2, service: "General Consultation", date: "Jan 20, 2026 • 11:30 AM", status: "completed" },
    { id: 3, service: "Lab Tests", date: "Jan 15, 2026 • 9:00 AM", status: "cancelled" },
    { id: 4, service: "Emergency Service", date: "Jan 10, 2026 • 4:15 PM", status: "completed" },
];

export default function Dashboard() {
    const [stats, setStats] = useState(mockStats);
    const [queueStatus, setQueueStatus] = useState(mockQueueStatus);
    const [appointments, setAppointments] = useState(mockAppointments);
    const [history] = useState(mockHistory);
    const [isRefreshing, setIsRefreshing] = useState(false);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setQueueStatus(prev => ({
                ...prev,
                peopleAhead: Math.max(0, prev.peopleAhead - 1),
                estimatedWait: `~${Math.max(5, parseInt(prev.estimatedWait) - 5)} min`
            }));
            setIsRefreshing(false);
        }, 1000);
    };

    const handleLeaveQueue = () => {
        setQueueStatus(prev => ({ ...prev, isInQueue: false }));
    };

    const handleDeleteAppointment = (id) => {
        setAppointments(prev => prev.filter(apt => apt.id !== id));
    };

    return (
        <div className="dashboard-page">
            <Aurora
                colorStops={["#1e1b4b", "#312e81", "#1e3a5f"]}
                blend={0.3}
                speed={0.2}
            />

            <div className="dashboard-container">
                {/* Header */}
                <motion.div
                    className="dashboard-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="dashboard-greeting">
                        <h1>Welcome back, <GradientText colors={["#f59e0b", "#ec4899"]}>{mockUser.name}</GradientText>! 👋</h1>
                        <p>Here's an overview of your appointments and queue status</p>
                    </div>
                    <div className="dashboard-actions">
                        <Link to="/booking" className="btn btn-secondary">📅 Book New Appointment</Link>
                        <Link to="/queue" className="btn btn-outline">📊 View Queue</Link>
                    </div>
                </motion.div>

                {/* Stats Cards */}
                <div className="stats-grid">
                    {[
                        { icon: <Calendar size={24} />, value: stats.upcoming, label: "Upcoming Appointments", color: "#a855f7" },
                        { icon: <Clock size={24} />, value: stats.avgWait, label: "Average Wait Time", color: "#f59e0b" },
                        { icon: <CheckCircle size={24} />, value: stats.completed, label: "Completed Visits", color: "#22c55e" },
                        { icon: <Ticket size={24} />, value: stats.queuePosition, label: "Queue Position", color: "#3b82f6" },
                    ].map((stat, index) => (
                        <motion.div
                            key={index}
                            className="stat-card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <div className="stat-icon" style={{ background: `${stat.color}20`, color: stat.color }}>
                                {stat.icon}
                            </div>
                            <div>
                                <div className="stat-value">{stat.value}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Main Grid */}
                <div className="dashboard-grid">
                    {/* Left Column */}
                    <div className="dashboard-main">
                        {/* Queue Status Card */}
                        <AnimatePresence mode="wait">
                            {queueStatus.isInQueue ? (
                                <motion.div
                                    className="queue-status-card"
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                >
                                    <div className="queue-badge active">
                                        <span>🟢</span> In Queue
                                    </div>

                                    <div className="queue-number-display">
                                        <div className="queue-number">{queueStatus.queueNumber}</div>
                                        <div className="queue-position">
                                            <strong>{queueStatus.peopleAhead} people</strong> ahead of you
                                        </div>
                                    </div>

                                    <div className="queue-details">
                                        <div className="queue-detail">
                                            <div className="queue-detail-label">Service</div>
                                            <div className="queue-detail-value">{queueStatus.service}</div>
                                        </div>
                                        <div className="queue-detail">
                                            <div className="queue-detail-label">Location</div>
                                            <div className="queue-detail-value">{queueStatus.location}</div>
                                        </div>
                                        <div className="queue-detail">
                                            <div className="queue-detail-label">Est. Wait</div>
                                            <div className="queue-detail-value highlight">{queueStatus.estimatedWait}</div>
                                        </div>
                                    </div>

                                    <div className="queue-actions">
                                        <ClickSpark sparkColors={["#3b82f6", "#60a5fa"]}>
                                            <button
                                                className="btn btn-primary"
                                                onClick={handleRefresh}
                                                disabled={isRefreshing}
                                            >
                                                <RefreshCw size={18} className={isRefreshing ? 'spinning' : ''} />
                                                {isRefreshing ? 'Refreshing...' : 'Refresh Status'}
                                            </button>
                                        </ClickSpark>
                                        <button className="btn btn-outline-light" onClick={handleLeaveQueue}>
                                            <X size={18} /> Leave Queue
                                        </button>
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    className="no-queue-card"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                >
                                    <div className="no-queue-icon">📋</div>
                                    <h3>Not Currently in Queue</h3>
                                    <p>Book an appointment to join the queue</p>
                                    <Link to="/booking" className="btn btn-secondary">Book Now</Link>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Appointments Section */}
                        <div className="appointments-section">
                            <div className="section-header">
                                <h3>📅 Upcoming Appointments</h3>
                                <Link to="/booking" className="btn btn-sm btn-outline">+ Book New</Link>
                            </div>

                            <div className="appointment-list">
                                {appointments.length === 0 ? (
                                    <div className="empty-state">
                                        <p>No upcoming appointments</p>
                                        <Link to="/booking" className="btn btn-secondary">Book Appointment</Link>
                                    </div>
                                ) : (
                                    appointments.map((apt, index) => (
                                        <motion.div
                                            key={apt.id}
                                            className="appointment-item"
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                        >
                                            <div className="appointment-date">
                                                <div className="appointment-day">{apt.day}</div>
                                                <div className="appointment-month">{apt.month}</div>
                                            </div>
                                            <div className="appointment-info">
                                                <div className="appointment-service">{apt.service}</div>
                                                <div className="appointment-meta">
                                                    <span>🕐 {apt.time}</span>
                                                    <span>📍 {apt.location}</span>
                                                </div>
                                            </div>
                                            <div className="appointment-actions">
                                                <button title="Edit"><Edit2 size={16} /></button>
                                                <button className="delete" title="Cancel" onClick={() => handleDeleteAppointment(apt.id)}>
                                                    <X size={16} />
                                                </button>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column - Sidebar */}
                    <div className="dashboard-sidebar">
                        {/* History Section */}
                        <div className="history-section">
                            <div className="section-header">
                                <h3>📜 Recent History</h3>
                            </div>

                            <div className="history-list">
                                {history.map((item, index) => (
                                    <motion.div
                                        key={item.id}
                                        className="history-item"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        <div className={`history-icon ${item.status}`}>
                                            {item.status === 'completed' ? '✓' : '✕'}
                                        </div>
                                        <div className="history-info">
                                            <div className="history-service">{item.service}</div>
                                            <div className="history-date">{item.date}</div>
                                        </div>
                                        <span className={`badge badge-${item.status === 'completed' ? 'success' : 'danger'}`}>
                                            {item.status === 'completed' ? 'Completed' : 'Cancelled'}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Quick Actions */}
                        <div className="quick-actions">
                            <h3>⚡ Quick Actions</h3>
                            <div className="action-buttons">
                                <Link to="/booking" className="btn btn-secondary">📅 Book Appointment</Link>
                                <Link to="/queue" className="btn btn-outline">📊 Check Queue</Link>
                                <button className="btn btn-outline">
                                    <Bell size={18} /> Enable Notifications
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
