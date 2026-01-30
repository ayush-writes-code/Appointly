import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Aurora, ClickSpark, GradientText } from '../components/reactbits';
import { Calendar, Clock, User, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import './Booking.css';

const services = [
    { id: 1, name: "General Consultation", duration: 30, icon: "🏥", color: "#6366f1" },
    { id: 2, name: "Specialist Visit", duration: 45, icon: "👨‍⚕️", color: "#22c55e" },
    { id: 3, name: "Lab Tests", duration: 15, icon: "🔬", color: "#f59e0b" },
    { id: 4, name: "Follow-up", duration: 20, icon: "📋", color: "#ec4899" },
];

const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM", "11:00 AM", "11:30 AM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM", "4:00 PM", "4:30 PM"
];

export default function Booking() {
    const [step, setStep] = useState(1);
    const [selectedService, setSelectedService] = useState(null);
    const [selectedDate, setSelectedDate] = useState(null);
    const [selectedTime, setSelectedTime] = useState(null);
    const [phone, setPhone] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const [queueNumber, setQueueNumber] = useState(null);

    const generateDates = () => {
        const dates = [];
        const today = new Date();
        for (let i = 1; i <= 14; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);
            if (date.getDay() !== 0) { // Skip Sundays
                dates.push(date);
            }
        }
        return dates;
    };

    const formatDate = (date) => {
        return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    };

    const handleConfirm = () => {
        const newQueueNumber = Math.floor(Math.random() * 100) + 1;
        setQueueNumber(newQueueNumber);
        setShowSuccess(true);
    };

    const stepVariants = {
        enter: { opacity: 0, x: 50 },
        center: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -50 }
    };

    return (
        <div className="booking-page">
            <Aurora
                colorStops={["#1e1b4b", "#312e81", "#4c1d95"]}
                blend={0.4}
                speed={0.3}
            />

            <div className="booking-container">
                <motion.div
                    className="booking-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    {/* Progress Steps */}
                    <div className="progress-steps">
                        {[1, 2, 3].map((s) => (
                            <div key={s} className={`step ${step >= s ? 'active' : ''} ${step > s ? 'completed' : ''}`}>
                                <div className="step-circle">
                                    {step > s ? <Check size={16} /> : s}
                                </div>
                                <span>{s === 1 ? 'Service' : s === 2 ? 'Date & Time' : 'Confirm'}</span>
                            </div>
                        ))}
                    </div>

                    <AnimatePresence mode="wait">
                        {/* Step 1: Select Service */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="step-content"
                            >
                                <h2>Select a Service</h2>
                                <p className="step-desc">Choose the type of appointment you'd like to book</p>

                                <div className="services-grid">
                                    {services.map((service) => (
                                        <motion.div
                                            key={service.id}
                                            className={`service-card ${selectedService?.id === service.id ? 'selected' : ''}`}
                                            onClick={() => setSelectedService(service)}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            style={{ '--accent-color': service.color }}
                                        >
                                            <span className="service-icon">{service.icon}</span>
                                            <h3>{service.name}</h3>
                                            <p>{service.duration} minutes</p>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="step-actions">
                                    <button
                                        className="btn btn-primary"
                                        disabled={!selectedService}
                                        onClick={() => setStep(2)}
                                    >
                                        Continue <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 2: Select Date & Time */}
                        {step === 2 && (
                            <motion.div
                                key="step2"
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="step-content"
                            >
                                <h2>Pick Date & Time</h2>
                                <p className="step-desc">Select your preferred appointment slot</p>

                                <div className="datetime-grid">
                                    <div className="date-section">
                                        <h4><Calendar size={18} /> Select Date</h4>
                                        <div className="dates-scroll">
                                            {generateDates().map((date, index) => (
                                                <motion.button
                                                    key={index}
                                                    className={`date-btn ${selectedDate?.toDateString() === date.toDateString() ? 'selected' : ''}`}
                                                    onClick={() => setSelectedDate(date)}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    <span className="day">{date.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                                                    <span className="date">{date.getDate()}</span>
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="time-section">
                                        <h4><Clock size={18} /> Select Time</h4>
                                        <div className="times-grid">
                                            {timeSlots.map((time, index) => (
                                                <motion.button
                                                    key={index}
                                                    className={`time-btn ${selectedTime === time ? 'selected' : ''}`}
                                                    onClick={() => setSelectedTime(time)}
                                                    whileHover={{ scale: 1.05 }}
                                                    whileTap={{ scale: 0.95 }}
                                                >
                                                    {time}
                                                </motion.button>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="step-actions">
                                    <button className="btn btn-outline" onClick={() => setStep(1)}>
                                        <ArrowLeft size={18} /> Back
                                    </button>
                                    <button
                                        className="btn btn-primary"
                                        disabled={!selectedDate || !selectedTime}
                                        onClick={() => setStep(3)}
                                    >
                                        Continue <ArrowRight size={18} />
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {/* Step 3: Confirm */}
                        {step === 3 && (
                            <motion.div
                                key="step3"
                                variants={stepVariants}
                                initial="enter"
                                animate="center"
                                exit="exit"
                                className="step-content"
                            >
                                <h2>Confirm Booking</h2>
                                <p className="step-desc">Review your appointment details</p>

                                <div className="confirmation-card">
                                    <div className="confirm-row">
                                        <span>Service</span>
                                        <strong>{selectedService?.name}</strong>
                                    </div>
                                    <div className="confirm-row">
                                        <span>Date</span>
                                        <strong>{selectedDate && formatDate(selectedDate)}</strong>
                                    </div>
                                    <div className="confirm-row">
                                        <span>Time</span>
                                        <strong>{selectedTime}</strong>
                                    </div>
                                    <div className="confirm-row">
                                        <span>Duration</span>
                                        <strong>{selectedService?.duration} minutes</strong>
                                    </div>
                                </div>

                                <div className="phone-input">
                                    <label><User size={18} /> Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="Enter your phone number"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>

                                <div className="step-actions">
                                    <button className="btn btn-outline" onClick={() => setStep(2)}>
                                        <ArrowLeft size={18} /> Back
                                    </button>
                                    <ClickSpark sparkColors={["#22c55e", "#4ECDC4", "#FFD700"]}>
                                        <button
                                            className="btn btn-secondary"
                                            disabled={!phone}
                                            onClick={handleConfirm}
                                        >
                                            ✨ Confirm Booking
                                        </button>
                                    </ClickSpark>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Success Modal */}
            <AnimatePresence>
                {showSuccess && (
                    <motion.div
                        className="success-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                    >
                        <motion.div
                            className="success-modal"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                        >
                            <div className="success-icon">🎉</div>
                            <h2>
                                <GradientText colors={["#22c55e", "#4ECDC4", "#22c55e"]}>
                                    Booking Confirmed!
                                </GradientText>
                            </h2>
                            <div className="queue-number">
                                <span>Your Queue Number</span>
                                <strong>#{String(queueNumber).padStart(3, '0')}</strong>
                            </div>
                            <p>You'll receive a confirmation SMS shortly.</p>
                            <button
                                className="btn btn-primary"
                                onClick={() => {
                                    setShowSuccess(false);
                                    setStep(1);
                                    setSelectedService(null);
                                    setSelectedDate(null);
                                    setSelectedTime(null);
                                    setPhone('');
                                }}
                            >
                                Book Another
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
