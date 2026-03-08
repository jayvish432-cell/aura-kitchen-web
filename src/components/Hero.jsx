import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="video-background">
                <video autoPlay loop muted playsInline poster="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80">
                    <source src="https://assets.mixkit.co/videos/preview/mixkit-preparing-a-steak-in-a-skillet-in-a-restaurant-44337-large.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
                <div className="overlay"></div>
            </div>

            <div className="hero-content container flex-center">
                <div className="hero-text text-center animate-fade-in">
                    <span className="subtitle">Welcome to</span>
                    <h1 className="title">
                        <span className="aura">Aura</span>Kitchen
                    </h1>
                    <p className="description">
                        Experience the zenith of modern fusion cuisine in an atmosphere of unparalleled elegance.
                    </p>
                    <div className="hero-actions">
                        <a href="#reservation" className="btn btn-primary hero-btn">
                            Book a Table
                        </a>
                        <a href="#menu" className="btn btn-outline hero-btn explore-btn">
                            Explore Menu <ArrowRight size={18} className="arrow-icon" />
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
