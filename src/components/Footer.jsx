import { Instagram, Facebook, Twitter, MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                <div className="footer-top">
                    <div className="footer-brand">
                        <a href="#home" className="logo">
                            Aura<span>Kitchen</span>
                        </a>
                        <p className="footer-desc">
                            A sanctuary of modern fusion cuisine where culinary artistry meets an elegant atmosphere.
                            Elevate your dining experience tonight.
                        </p>
                        <div className="social-links">
                            <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" aria-label="Twitter"><Twitter size={20} /></a>
                        </div>
                    </div>

                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#menu">Menu</a></li>
                            <li><a href="#reservation">Reservations</a></li>
                            <li><a href="#">Private Events</a></li>
                            <li><a href="#">Careers</a></li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h4>Get in Touch</h4>
                        <ul>
                            <li>
                                <MapPin size={18} className="contact-icon" />
                                <span>123 Culinary Blvd, Metro City, ST 12345</span>
                            </li>
                            <li>
                                <Phone size={18} className="contact-icon" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                            <li>
                                <Mail size={18} className="contact-icon" />
                                <span>info@aurakitchen.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="footer-map">
                    {/* Embedded Google Maps with grayscale filter via CSS */}
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215206275811!2d-73.98782922416187!3d40.7572709348492!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1709923886561!5m2!1sen!2sus"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen=""
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Aura Kitchen Location"
                    ></iframe>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} Aura Kitchen. All rights reserved.</p>
                    <div className="legal-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
