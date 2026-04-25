import React from 'react';

const Contact = () => {
    return (
        <section className="card content-section">
            <h2>Contact</h2>
            <p className="muted">For queries regarding funds or this application:</p>
            <p><strong>Email:</strong> <a href="mailto:office@mictech.ac.in" style={{ color: 'var(--primary)', textDecoration: 'none' }}>office@mictech.ac.in</a></p>
            <p><strong>Phone:</strong> <a href="tel:+918678273535" style={{ color: 'var(--primary)', textDecoration: 'none' }}>+91 8678273535</a></p>
            <p><strong>Address:</strong> DVR & DR HS MIC College of Technology, Kanchikacherla, Andhra Pradesh 521180</p>
        </section>
    );
};

export default Contact;
