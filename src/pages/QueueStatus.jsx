import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Aurora, GradientText, ClickSpark } from '../components/reactbits';
import { RefreshCw, X, Clock, Users, CheckCircle } from 'lucide-react';
import './QueueStatus.css';

// Mock Data
const mockQueueData = {
    yourNumber: 12,
    yourStatus: "waiting", // waiting, next, serving
    peopleAhead: 3,
    estimatedWait: 15,
    service: "General Consultation",
    counter: "Counter #4"
};

const mockNowServing = {
    number: 9,
    counter: "Counter #3",
    service: "General Consultation"
};

const mockWaitingList = [
    { number: 10, name: "Jane D.", service: "Specialist Visit", eta: "~2 min", isNext: true },
    { number: 11, name: "Mark P.", service: "Lab Tests", eta: "~7 min" },
    { number: 12, name: "You", service: "General Consultation", eta: "~15 min", isYou: true },
    { number: 13, name: "Sarah K.", service: "Emergency Service", eta: "~20 min" },
    { number: 14, name: "Edward M.", service: "General Consultation", eta: "~25 min" },
    { number: 15, name: "Lisa T.", service: "Lab Tests", eta: "~30 min" },
];

const mockStats = {
    avgWait: "8 min",
    servedToday: 47,
    currentlyInQueue: 6
};

export default function QueueStatus() {
    const [queueData, setQueueData] = useState(mockQueueData);
    const [nowServing, setNowServing] = useState(mockNowServing);
    const [waitingList, setWaitingList] = useState(mockWaitingList);
    const [stats, setStats] = useState(mockStats);
    const [currentTime, setCurrentTime] = useState(new Date());
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [isInQueue, setIsInQueue] = useState(true);

    // Update time every second
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentTime(new Date());
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    // Simulate queue movement every 10 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setQueueData(prev => ({
                ...prev,
                peopleAhead: Math.max(0, prev.peopleAhead - 1),
                estimatedWait: Math.max(0, prev.estimatedWait - 5)
            }));
            setNowServing(prev => ({
                ...prev,
                number: prev.number + 1
            }));
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleRefresh = () => {
        setIsRefreshing(true);
        setTimeout(() => {
            setIsRefreshing(false);
        }, 1000);
    };

    const handleLeaveQueue = () => {
        setIsInQueue(false);
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    };

    return (
        <div className="queue-page">
            <Aurora
                colorStops={["#0f172a", "#1e3a5f", "#164e63"]}
                blend={0.3}
                speed={0.2}
            />

            <div className="queue-container">
                {/* Header */}
                <motion.div
                    className="queue-header"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1>📊 <GradientText colors={["#60a5fa", "#34d399"]}>Live Queue Status</GradientText></h1>
                    <p>Real-time queue updates • Refreshes automatically</p>
                </motion.div>

                {/* Main Grid */}
                <div className="queue-grid">
                    {/* Your Status Card */}
                    <motion.div
                        className="your-status-card"
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        {isInQueue ? (
                            <>
                                <div className={`status-badge ${queueData.yourStatus}`}>
                                    <span>{queueData.yourStatus === 'waiting' ? '⏳' : queueData.yourStatus === 'next' ? '🔔' : '🟢'}</span>
                                    {queueData.yourStatus === 'waiting' ? 'Waiting' :
                                        queueData.yourStatus === 'next' ? 'You\'re Next!' : 'Now Serving'}
                                </div>

                                <div className="your-queue-number">{queueData.yourNumber}</div>

                                <div className="your-position">
                                    <strong>{queueData.peopleAhead} people</strong> ahead of you
                                </div>

                                <div className="countdown-section">
                                    <div className="countdown-label">Estimated Wait Time</div>
                                    <div className="countdown-time">~{queueData.estimatedWait}:00</div>
                                </div>

                                <div className="status-details">
                                    <div className="status-detail">
                                        <div className="status-detail-label">Service</div>
                                        <div className="status-detail-value">{queueData.service}</div>
                                    </div>
                                    <div className="status-detail">
                                        <div className="status-detail-label">Counter</div>
                                        <div className="status-detail-value">{queueData.counter}</div>
                                    </div>
                                </div>

                                <div className="status-actions">
                                    <ClickSpark sparkColors={["#3b82f6", "#60a5fa"]}>
                                        <button
                                            className="btn btn-secondary"
                                            onClick={handleRefresh}
                                            disabled={isRefreshing}
                                        >
                                            <RefreshCw size={18} className={isRefreshing ? 'spinning' : ''} />
                                            {isRefreshing ? 'Refreshing...' : 'Refresh'}
                                        </button>
                                    </ClickSpark>
                                    <button className="btn btn-outline" onClick={handleLeaveQueue}>
                                        <X size={18} /> Leave
                                    </button>
                                </div>
                            </>
                        ) : (
                            <div className="left-queue">
                                <div className="left-icon">👋</div>
                                <h3>You've left the queue</h3>
                                <p>Book a new appointment to rejoin</p>
                                <a href="/booking" className="btn btn-secondary">Book Appointment</a>
                            </div>
                        )}
                    </motion.div>

                    {/* Queue Board */}
                    <motion.div
                        className="queue-board"
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <div className="board-header">
                            <div className="board-title">📋 Queue Board</div>
                            <div className="board-time">{formatTime(currentTime)}</div>
                        </div>

                        <div className="board-content">
                            {/* Now Serving */}
                            <div className="now-serving">
                                <div>
                                    <div className="now-serving-label">🟢 Now Serving</div>
                                    <div className="now-serving-number">{String(nowServing.number).padStart(2, '0')}</div>
                                </div>
                                <div className="now-serving-location">
                                    <div className="now-serving-counter">{nowServing.counter}</div>
                                    <div className="now-serving-service">{nowServing.service}</div>
                                </div>
                            </div>

                            {/* Waiting List */}
                            <div className="waiting-list">
                                {waitingList.map((person, index) => (
                                    <motion.div
                                        key={person.number}
                                        className={`waiting-item ${person.isNext ? 'next' : ''} ${person.isYou ? 'is-you' : ''}`}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.05 }}
                                    >
                                        <div className="waiting-number">{person.number}</div>
                                        <div className="waiting-info">
                                            <div className="waiting-name">{person.name}</div>
                                            <div className="waiting-service">{person.service}</div>
                                        </div>
                                        <div className="waiting-time">
                                            <div className="waiting-eta">{person.eta}</div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Queue Stats */}
                <motion.div
                    className="queue-stats"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <div className="queue-stat">
                        <div className="queue-stat-icon"><Clock size={20} /></div>
                        <div className="queue-stat-value">{stats.avgWait}</div>
                        <div className="queue-stat-label">Avg. Wait Time Today</div>
                    </div>
                    <div className="queue-stat">
                        <div className="queue-stat-icon"><CheckCircle size={20} /></div>
                        <div className="queue-stat-value">{stats.servedToday}</div>
                        <div className="queue-stat-label">People Served Today</div>
                    </div>
                    <div className="queue-stat">
                        <div className="queue-stat-icon"><Users size={20} /></div>
                        <div className="queue-stat-value">{stats.currentlyInQueue}</div>
                        <div className="queue-stat-label">Currently in Queue</div>
                    </div>
                </motion.div>

                {/* Auto-refresh indicator */}
                <div className="refresh-indicator">
                    <span className="refresh-dot"></span>
                    <span>Auto-refreshing every 5 seconds</span>
                </div>
            </div>
        </div>
    );
}
