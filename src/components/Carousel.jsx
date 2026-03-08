import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import './Carousel.css';

const specialsData = [
    {
        id: 1,
        title: "Truffle Crusted Scallops",
        description: "Hokkaido scallops, black truffle crust, parsnip vanilla purée, caviar beurre blanc.",
        image: "https://images.pexels.com/photos/8969237/pexels-photo-8969237.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
        id: 2,
        title: "Smoked Venison Loin",
        description: "Juniper juniper rubbed, sweet potato fondant, blackberry gastrique, crispy kale.",
        image: "https://images.pexels.com/photos/10123961/pexels-photo-10123961.jpeg?auto=compress&cs=tinysrgb&w=1200"
    },
    {
        id: 3,
        title: "Golden Leaf Dessert",
        description: "Valrhona chocolate dome, hazelnut praline, 24k gold leaf, raspberry coulis.",
        image: "https://images.pexels.com/photos/205961/pexels-photo-205961.jpeg?auto=compress&cs=tinysrgb&w=1200"
    }
];

const Carousel = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === specialsData.length - 1 ? 0 : prevIndex + 1
        );
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? specialsData.length - 1 : prevIndex - 1
        );
    };

    useEffect(() => {
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="carousel-section section">
            <div className="container">
                <div className="carousel-header text-center">
                    <span className="subtitle">Signature Dishes</span>
                    <h2>Chef's Specials</h2>
                    <div className="separator"></div>
                </div>

                <div className="carousel-container">
                    <div
                        className="carousel-inner"
                        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                    >
                        {specialsData.map((special) => (
                            <div key={special.id} className="carousel-item">
                                <div className="carousel-content">
                                    <div className="carousel-text">
                                        <h3>{special.title}</h3>
                                        <p>{special.description}</p>
                                        <a href="#reservation" className="btn btn-outline">Order Now</a>
                                    </div>
                                    <div className="carousel-image-wrapper">
                                        <img src={special.image} alt={special.title} className="carousel-image" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button className="carousel-control prev" onClick={prevSlide} aria-label="Previous slide">
                        <ChevronLeft size={24} />
                    </button>
                    <button className="carousel-control next" onClick={nextSlide} aria-label="Next slide">
                        <ChevronRight size={24} />
                    </button>

                    <div className="carousel-indicators">
                        {specialsData.map((_, index) => (
                            <button
                                key={index}
                                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                                onClick={() => setCurrentIndex(index)}
                                aria-label={`Go to slide ${index + 1}`}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Carousel;
