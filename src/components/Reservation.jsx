import { useState } from 'react';
import './Reservation.css';

const Reservation = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: '2',
        requests: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, this would send data to a backend
        alert('Reservation request received! We will contact you shortly to confirm.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            date: '',
            time: '',
            guests: '2',
            requests: ''
        });
    };

    return (
        <section id="reservation" className="reservation section">
            <div className="container">
                <div className="reservation-wrapper">
                    <div className="reservation-content">
                        <div className="reservation-header">
                            <span className="subtitle">Join Us</span>
                            <h2>Book a Table</h2>
                            <div className="separator"></div>
                            <p className="reservation-desc">
                                Reservations are highly recommended. For parties larger than 6, please contact the restaurant directly.
                            </p>
                        </div>

                        <div className="contact-info">
                            <div className="info-item">
                                <h4>Hours</h4>
                                <p>Mon - Thu: 5:00 PM - 10:00 PM<br />Fri - Sat: 5:00 PM - 11:00 PM<br />Sun: 4:00 PM - 9:00 PM</p>
                            </div>
                            <div className="info-item">
                                <h4>Contact</h4>
                                <p>+1 (555) 123-4567<br />reservations@aurakitchen.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="reservation-form-container">
                        <form className="reservation-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Full Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="John Doe"
                                />
                            </div>

                            <div className="form-row">
                                <div className="form-group">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        placeholder="john@example.com"
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="phone">Phone</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                        placeholder="(555) 123-4567"
                                    />
                                </div>
                            </div>

                            <div className="form-row triple">
                                <div className="form-group">
                                    <label htmlFor="date">Date</label>
                                    <input
                                        type="date"
                                        id="date"
                                        name="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="time">Time</label>
                                    <input
                                        type="time"
                                        id="time"
                                        name="time"
                                        value={formData.time}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="guests">Guests</label>
                                    <select
                                        id="guests"
                                        name="guests"
                                        value={formData.guests}
                                        onChange={handleChange}
                                    >
                                        {[1, 2, 3, 4, 5, 6].map(num => (
                                            <option key={num} value={num}>{num} Person{num !== 1 ? 's' : ''}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="requests">Special Requests (Optional)</label>
                                <textarea
                                    id="requests"
                                    name="requests"
                                    value={formData.requests}
                                    onChange={handleChange}
                                    rows="3"
                                    placeholder="Allergies, anniversaries, etc..."
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary submit-btn">
                                Confirm Reservation
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Reservation;
