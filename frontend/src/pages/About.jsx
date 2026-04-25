import React from 'react';

const About = () => {
    return (
        <section className="card content-section">
            <h2>About DVR & DR HS MIC College of Technology</h2>
            <div className="about-content">
                <div className="about-text">
                    <p>DVR & DR HS MIC College of Technology is a premier institution committed to providing quality education in the fields of engineering, management, and computer applications. Established with a vision to nurture future leaders and innovators, the college offers state-of-the-art infrastructure and experienced faculty.</p>

                    <div className="about-quote">
                        "Education is the most powerful weapon which you can use to change the world." - Nelson Mandela
                    </div>

                    <p>Our college fosters an environment of academic excellence, research, and innovation. With a focus on holistic development, we encourage students to participate in various technical and cultural events throughout the year.</p>

                    <h3 style={{ marginTop: '16px' }}>Key Features:</h3>
                    <div className="about-features">
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span>Industry-Ready Curriculum</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span>Experienced Faculty</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span>Modern Infrastructure</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span>Placement Assistance</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span>Research Opportunities</span>
                        </div>
                        <div className="feature-item">
                            <div className="feature-icon">✓</div>
                            <span>Student Development Programs</span>
                        </div>
                    </div>

                    <div className="about-quote">
                        "The function of education is to teach one to think intensively and to think critically. Intelligence plus character - that is the goal of true education." - Martin Luther King Jr.
                    </div>
                </div>

                <div>
                    <h3>Campus Images</h3>
                    <div style={{ marginTop: '12px' }}>
                        <img src="/mic2.jpg" alt="MIC College Campus" className="image-thumb" />
                    </div>

                    <div style={{ marginTop: '16px' }}>
                        <h3>Our Vision</h3>
                        <p>To be a center of excellence in technical education and research, producing globally competent professionals with strong ethical values.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
