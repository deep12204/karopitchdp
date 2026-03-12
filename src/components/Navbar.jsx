import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Magnetic from './unique/Magnetic';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'How It Works', href: '#how-it-works' },
        { name: 'Investors', href: '#investors' },
        { name: 'Startups', href: '#startups' },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-4 glass shadow-lg' : 'py-6 bg-transparent'
                }`}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Magnetic strength={0.25}>
                    <a href="#" style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-outfit)' }}>
                        Karo<span className="text-gradient-primary">Pitch</span>
                    </a>
                </Magnetic>

                {/* Desktop Nav */}
                <div style={{ display: 'none' }} className="md:flex">
                    <ul style={{ display: 'flex', gap: '2rem', listStyle: 'none', margin: 0, alignItems: 'center' }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    style={{
                                        color: 'var(--text-secondary)',
                                        fontSize: '0.9rem',
                                        fontWeight: 500,
                                        transition: 'color 0.2s ease'
                                    }}
                                    onMouseOver={(e) => e.target.style.color = 'var(--primary)'}
                                    onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                        <li>
                            <Magnetic strength={0.3}>
                                <button className="btn btn-primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.9rem' }}>
                                    Apply to Pitch
                                </button>
                            </Magnetic>
                        </li>
                    </ul>
                </div>

                {/* Mobile Nav Toggle */}
                <button
                    className="md:hidden"
                    style={{ background: 'transparent', color: 'var(--text-primary)' }}
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden glass"
                    style={{
                        position: 'absolute',
                        top: '100%',
                        left: 0,
                        right: 0,
                        padding: '1.5rem',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '1rem'
                    }}
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            style={{ padding: '0.5rem 0', color: 'var(--text-primary)', borderBottom: '1px solid var(--glass-border)' }}
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                    <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>
                        Apply to Pitch
                    </button>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
