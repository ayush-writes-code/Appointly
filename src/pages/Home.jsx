import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Aurora, TiltedCard, SplitText, GradientText, ClickSpark, LogoLoop, ProfileCard, PillNav, ScrollReveal } from '../components/reactbits';
import BlurText from '../components/BlurText';
import CountUp from '../components/CountUp';
import CurvedLoop from '../components/CurvedLoop';
import DomeGallery from '../components/DomeGallery';
import GlareHover from '../components/GlareHover';
import { Calendar, Clock, Users, Zap, BarChart3, Bell } from 'lucide-react';

export default function Home() {
    const features = [
        {
            icon: <Calendar size={28} />,
            title: "Smart Scheduling",
            description: "AI-powered scheduling that finds the perfect time slots for everyone."
        },
        {
            icon: <Clock size={28} />,
            title: "Real-time Updates",
            description: "Live queue status and instant notifications for your appointments."
        },
        {
            icon: <Users size={28} />,
            title: "Queue Management",
            description: "Efficient digital queue system that reduces wait times by 60%."
        },
        {
            icon: <Zap size={28} />,
            title: "Instant Booking",
            description: "Book appointments in seconds with our streamlined booking flow."
        },
        {
            icon: <BarChart3 size={28} />,
            title: "Analytics Dashboard",
            description: "Track performance metrics and optimize your scheduling."
        },
        {
            icon: <Bell size={28} />,
            title: "Smart Reminders",
            description: "Automated SMS and email reminders to reduce no-shows."
        }
    ];

    const queueItems = [
        { name: "Emmy Smith", service: "General Consultation", status: "serving", color: "#22c55e" },
        { name: "John Doe", service: "Specialist Visit", status: "next", color: "#6366f1" },
        { name: "Mary Parker", service: "Lab Tests", status: "waiting", color: "#f59e0b" },
    ];

    return (
        <div className="home">


            <section className="hero">
                <Aurora
                    colorStops={["#4F46E5", "#7C3AED", "#EC4899"]}
                    blend={0.6}
                    speed={0.4}
                />

                <div className="hero-content">
                    <motion.div
                        className="hero-text"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="hero-badge">
                            ⭐ 4.8 Rating — Trusted by 10,000+ businesses
                        </div>

                        <div className="hero-title">
                            <BlurText
                                text="ONE PLATFORM FOR"
                                delay={150}
                                animateBy="words"
                                direction="top"
                                className=""
                            />
                            <br />
                            <GradientText
                                colors={["#F59E0B", "#EC4899", "#6366F1", "#F59E0B"]}
                                animationSpeed={4}
                            >
                                IN-PERSON SERVICE
                            </GradientText>
                        </div>

                        <p className="hero-subtitle">
                            Streamline appointments, reduce wait times, and delight customers
                            with our smart queue management system. Digital check-in, real-time
                            updates, and powerful analytics.
                        </p>

                        <div className="hero-actions">
                            <ClickSpark sparkColors={["#FFD700", "#FF6B6B", "#4ECDC4"]}>
                                <Link to="/booking" className="btn btn-secondary">
                                    Try for free →
                                </Link>
                            </ClickSpark>

                            <Link to="#features" className="btn btn-outline">
                                See how it works
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3 }}
                    >
                        <div style={{ width: '100%', maxWidth: '400px', margin: '0 auto' }}>

                        </div>
                    </motion.div>
                </div>
            </section>


            {/* Features Section */}
            <section className="features" id="features" style={{ padding: '40px 0' }}>
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <GradientText colors={["#fff", "#a5b4fc", "#fff"]}>
                            Everything you need
                        </GradientText>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                    >
                        Powerful features to transform your appointment scheduling experience
                    </motion.p>
                </div>

                <div className="features-grid" style={{ gap: '2rem', padding: '0 20px' }}>
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <TiltedCard containerHeight="240px" rotateAmount={5} showGlare={true} glareOpacity={0.1}>
                                <div style={{
                                    background: 'linear-gradient(145deg, #1a1a1d, #121215)',
                                    border: '1px solid rgba(255,255,255,0.08)',
                                    borderRadius: '24px',
                                    padding: '30px',
                                    height: '100%',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    textAlign: 'center',
                                    boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
                                }}>
                                    <div style={{
                                        width: '60px',
                                        height: '60px',
                                        borderRadius: '16px',
                                        background: 'linear-gradient(135deg, #FFD700 0%, #FF6B6B 100%)',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        marginBottom: '20px',
                                        color: 'white',
                                        boxShadow: '0 4px 12px rgba(255, 107, 107, 0.3)'
                                    }}>
                                        {feature.icon}
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'white', marginBottom: '10px' }}>{feature.title}</h3>
                                    <p style={{ fontSize: '0.95rem', color: '#a1a1aa', lineHeight: '1.5' }}>{feature.description}</p>
                                </div>
                            </TiltedCard>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats" style={{ padding: '40px 0' }}>
                <div className="stats-grid">
                    <div className="stat-item">
                        <CountUp to={50000} separator="," className="stat-number" startWhen={true} />
                        <span className="stat-label">Appointments Booked</span>
                    </div>
                    <div className="stat-item">
                        <CountUp to={1500} separator="," className="stat-number" startWhen={true} />
                        <span className="stat-label">Active Businesses</span>
                    </div>
                    <div className="stat-item">
                        <CountUp to={100} from={0} separator="" className="stat-number" startWhen={true} />
                        <span className="stat-label">% Satisfaction</span>
                    </div>
                    <div className="stat-item">
                        <CountUp to={24} separator="" className="stat-number" startWhen={true} />
                        <span className="stat-label">Hours Support</span>
                    </div>
                </div>
            </section>

            {/* Digital Experience Showcase */}
            <section className="showcase-section" style={{ padding: '40px 0 0 0', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <TiltedCard
                    containerHeight="320px"
                    containerWidth="100%"
                    imageSrc=""
                    overlayOpacity={0}
                    rotateAmount={8}
                    scaleOnHover={1.02}
                    showGlare={true}
                    glareOpacity={0.1}
                    className="showcase-card"
                >
                    <div style={{
                        width: '100%',
                        height: '100%',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        background: 'radial-gradient(circle at center, rgba(99, 102, 241, 0.15) 0%, rgba(15, 15, 18, 0) 70%), #0f0f12',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: '24px',
                        padding: '30px',
                        position: 'relative',
                        overflow: 'hidden'
                    }}>
                        {/* Abstract Background Elements */}
                        <div style={{
                            position: 'absolute',
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            width: '200px',
                            height: '200px',
                            background: 'rgba(99, 102, 241, 0.2)',
                            filter: 'blur(80px)',
                            borderRadius: '50%',
                            pointerEvents: 'none'
                        }}></div>

                        <div style={{ position: 'relative', zIndex: 10 }}>
                            <GradientText colors={["#fff", "#a5b4fc", "#fff"]} style={{ fontSize: '2.5rem', marginBottom: '1rem', fontWeight: '600' }}>
                                Experience the Future
                            </GradientText>
                            <p style={{ color: '#a1a1aa', maxWidth: '400px', margin: '0 auto', fontSize: '1rem', lineHeight: '1.5' }}>
                                Manage your entire business from the palm of your hand.
                                Real-time analytics, queue management, and instant notifications.
                            </p>
                        </div>
                    </div>
                </TiltedCard>
            </section>

            {/* Trusted Users Dome Gallery */}
            <section className="dome-gallery-section" style={{ minHeight: 'auto', position: 'relative', overflow: 'hidden', padding: '0 0 10px 0' }}>
                <div className="section-header" style={{ marginBottom: '0', paddingTop: '0' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        style={{ fontSize: '2.5rem', marginBottom: '0.25rem', lineHeight: '1.1' }}
                    >
                        <GradientText colors={["#f59e0b", "#ec4899", "#6366f1"]}>
                            Trusted by Millions
                        </GradientText>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        style={{ fontSize: '1rem', color: '#a1a1aa', maxWidth: '500px', margin: '0 auto' }}
                    >
                        Join the community of professionals who trust Appointly.
                    </motion.p>
                </div>
                <div style={{ height: '300px', width: '100%', position: 'relative', marginTop: '-70px' }}>
                    <DomeGallery
                        images={[
                            '/images/users/user1.jpg',
                            '/images/users/user2.jpg',
                            '/images/users/user3.jpg',
                            '/images/users/user4.jpg',
                            '/images/users/user5.jpg'
                        ]}
                        fit={0.9}
                        minRadius={200}
                        padFactor={0.1}
                        grayscale={false}
                        autoRotate={true}
                        autoRotateSpeed={0.25}
                    />
                </div>
            </section>

            {/* Pricing / Plans Section */}
            <section className="pricing-section" style={{ padding: '20px 0' }}>
                <div className="section-header" style={{ marginBottom: '40px' }}>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <GradientText colors={["#40c9ff", "#e81cff"]}>
                            Plans & Pricing
                        </GradientText>
                    </motion.h2>
                </div>
                <div className="pricing-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem',
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 20px'
                }}>
                    <GlareHover
                        width="100%"
                        height="auto"
                        background="#0f0f12"
                        borderColor="#333"
                        glareColor="#3b82f6"
                        className="pricing-card-wrapper"
                    >
                        <div className="pricing-content" style={{ padding: '40px', width: '100%', textAlign: 'left' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'white' }}>Starter</h3>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#3b82f6' }}>$0<span style={{ fontSize: '1rem', color: '#888' }}>/mo</span></div>
                            <ul style={{ listStyle: 'none', padding: 0, color: '#ccc', lineHeight: '1.8' }}>
                                <li>✓ 100 Appointments/mo</li>
                                <li>✓ Basic Queue Management</li>
                                <li>✓ Email Notifications</li>
                                <li>✓ Smart Analytics</li>
                            </ul>
                            <button style={{
                                marginTop: '30px',
                                padding: '12px 24px',
                                background: 'transparent',
                                border: '1px solid #3b82f6',
                                color: '#3b82f6',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                width: '100%',
                                transition: 'all 0.3s ease'
                            }}>Get Started</button>
                        </div>
                    </GlareHover>

                    <GlareHover
                        width="100%"
                        height="auto"
                        background="#0f0f12"
                        borderColor="#8b5cf6"
                        glareColor="#8b5cf6"
                        className="pricing-card-wrapper"
                    >
                        <div className="pricing-content" style={{ padding: '40px', width: '100%', textAlign: 'left' }}>
                            <div style={{
                                position: 'absolute',
                                top: '20px',
                                right: '20px',
                                background: '#8b5cf6',
                                color: 'white',
                                padding: '4px 12px',
                                borderRadius: '20px',
                                fontSize: '0.8rem',
                                fontWeight: 'bold'
                            }}>POPULAR</div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'white' }}>Professional</h3>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#8b5cf6' }}>$29<span style={{ fontSize: '1rem', color: '#888' }}>/mo</span></div>
                            <ul style={{ listStyle: 'none', padding: 0, color: '#ccc', lineHeight: '1.8' }}>
                                <li>✓ Unlimited Appointments</li>
                                <li>✓ Multi-Location Support</li>
                                <li>✓ SMS & WhatsApp Reminders</li>
                                <li>✓ Advanced Analytics Dashboard</li>
                                <li>✓ Priority Support</li>
                            </ul>
                            <button style={{
                                marginTop: '30px',
                                padding: '12px 24px',
                                background: '#8b5cf6',
                                border: '1px solid #8b5cf6',
                                color: 'white',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                width: '100%',
                                transition: 'all 0.3s ease'
                            }}>Start Free Trial</button>
                        </div>
                    </GlareHover>

                    <GlareHover
                        width="100%"
                        height="auto"
                        background="#0f0f12"
                        borderColor="#333"
                        glareColor="#ec4899"
                        className="pricing-card-wrapper"
                    >
                        <div className="pricing-content" style={{ padding: '40px', width: '100%', textAlign: 'left' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'white' }}>Enterprise</h3>
                            <div style={{ fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '20px', color: '#ec4899' }}>Custom</div>
                            <ul style={{ listStyle: 'none', padding: 0, color: '#ccc', lineHeight: '1.8' }}>
                                <li>✓ Dedicated Account Manager</li>
                                <li>✓ Custom API Integration</li>
                                <li>✓ White-label Solution</li>
                                <li>✓ SSO & Advanced Security</li>
                                <li>✓ 24/7 Phone Support</li>
                            </ul>
                            <button style={{
                                marginTop: '30px',
                                padding: '12px 24px',
                                background: 'transparent',
                                border: '1px solid #ec4899',
                                color: '#ec4899',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                width: '100%',
                                transition: 'all 0.3s ease'
                            }}>Contact Sales</button>
                        </div>
                    </GlareHover>
                </div>
            </section>

            {/* Curved Text Loop */}
            <section className="curved-loop-section" style={{ padding: '40px 0', overflow: 'hidden' }}>
                <CurvedLoop
                    marqueeText="Smart Queue Management • Real-time Updates • Instant Booking • Analytics Dashboard •"
                    speed={2}
                    curveAmount={100}
                    direction="left"
                    interactive={true}
                />
            </section>

            {/* Scroll Reveal Section */}
            <section style={{ padding: '60px 20px', display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '40vh', background: '#0a0a0a' }}>
                <div style={{ maxWidth: '900px', width: '100%' }}>
                    <ScrollReveal
                        baseOpacity={0.2}
                        enableBlur={true}
                        baseRotation={5}
                        blurStrength={10}
                        textClassName="text-white text-4xl md:text-6xl text-center"
                    >
                        Experience the future of healthcare scheduling today. No more waiting lines, just seamless appointments.
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA Section */}
            <section className="cta-section" style={{ position: 'relative', height: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <Aurora
                    colorStops={["#00d2ff", "#3a7bd5", "#00d2ff"]}
                    blend={0.5}
                    amplitude={1.2}
                    speed={0.5}
                />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', padding: '0 20px' }}>
                    <h2 style={{ fontSize: '3rem', fontWeight: 'bold', marginBottom: '20px', color: 'white' }}>Ready to Get Started?</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '40px', color: 'rgba(255,255,255,0.8)' }}>Join thousands of businesses transforming their appointment scheduling today.</p>
                    <Link to="/booking" className="btn btn-secondary" style={{ padding: '16px 32px', fontSize: '1.1rem' }}>
                        Start Your Free Trial
                    </Link>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer" style={{ paddingBottom: '60px' }}>
                <p>© 2026 Appointly. All rights reserved.</p>
            </footer>


        </div>
    );
}
