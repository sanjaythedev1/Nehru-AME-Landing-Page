import React, { useEffect } from "react";
import { Container, Row, Col, Card, Navbar, Nav } from "react-bootstrap";
import "./App.css";
import im1 from './assets/Images/im1.jpeg';
import im2 from './assets/Images/im2.jpeg';

function App() {
  useEffect(() => {
    const scriptId = "meritto-widget-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.async = true;
      script.src = "https://widgets.in8.nopaperforms.com/emwgts.js";
      document.body.appendChild(script);
    }
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    document.querySelectorAll(".amm-points li").forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);


  return (
    <>
      {/* ===== HEADER ===== */}
      <Navbar expand="lg" className="landing-header">
        <Container className="header-container">
          <Navbar.Brand href="#">
            <div className="logo-wrapper">
              <img
                src="/MainLogo.png"
                alt="Jawaharlal Aviation Institute Logo"
              />
            </div>
          </Navbar.Brand>

          <Nav className="ms-auto contact-info">
            <div className="contact-item">
              <span className="icon">📍</span>
              <div>
                <small className="text-dark">Location :</small>
                <a
                  href="https://maps.app.goo.gl/6WnE1p1ESKfzMgkh8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="location-link"
                >
                  <strong>
                    Jawahar Gardens,<br />
                    Lakkidi, Palakkad
                  </strong>
                </a>
              </div>
            </div>


            <div className="divider" />

            <div className="contact-item">
              <span className="icon">📞</span>
              <div>
                <small className="text-dark">Phone :</small>
                <strong>+91 9605 771 555<br />0466 234 4800</strong>
              </div>
            </div>

            <div className="divider" />

            <div className="contact-item">
              <span className="icon">✉️</span>
              <div>
                <small className="text-dark">Email :</small>
                <a
                  href="mailto:jawaharlalaviationinstitute@gmail.com"
                  className="email-link"
                >
                  <strong>jawaharlalaviationinstitute@gmail.com</strong>
                </a>
              </div>
            </div>
          </Nav>
        </Container>
      </Navbar>

      {/* ===== HERO SECTION ===== */}
      <section className="hero-section">
        <div
          className="hero-bg"
          style={{ backgroundImage: `url(${im1})` }}
        />

        <div className="hero-overlay">
          <Container>
            <Row className="align-items-center">
              <Col lg={6} md={12} className="hero-content">
                <h1>
                  Aircraft Maintenance <br /> Engineering
                </h1>
                {/* <p>
                  Build a high-flying career in aviation with industry-ready
                  Aircraft Maintenance Engineering programs.
                </p> */}

                {/* <ul className="hero-points">
                  <li>DGCA Aligned Curriculum</li>
                  <li>Hands-on Aircraft Training</li>
                  <li>Experienced Aviation Faculty</li>
                </ul> */}
              </Col>

              <Col lg={6} md={12}>
                <Card className="form-card">
                  <h4 className="text-center mb-3">Admissions Open 2026</h4>
                  <div
                    className="npf_wgts"
                    data-height="420px"
                    data-w="657c3686d5adc453e9a2d938225d5140"
                  />
                </Card>
              </Col>
            </Row>
          </Container>
        </div>
      </section>

      {/* ===== PARALLAX ===== */}
      <section
        className="parallax-section"
        style={{ backgroundImage: `url(${im2})` }}
      >
        <div className="parallax-text">
          Precision • Safety • Excellence
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      {/* <section className="about-section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              <div className="about-card">
                <h2>Why Choose Aircraft Maintenance Engineering?</h2>
                <p>
                  Aircraft Maintenance Engineers ensure safety,
                  airworthiness, and performance of aircraft through
                  precision engineering and real-world exposure.
                </p>

                <div className="features-grid">
                  <div className="feature-box">✈️ Live Aircraft Training</div>
                  <div className="feature-box">🛠 Hangar-Based Practical Labs</div>
                  <div className="feature-box">📘 DGCA / EASA Concepts</div>
                  <div className="feature-box">🌍 Global Career Pathways</div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section> */}

      {/* ===== AIRCRAFT MAINTENANCE MANAGEMENT COURSE SECTION ===== */}
      <section className="amm-section">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              <div className="about-card">
                <h2>Shape the Future of Aviation with Aircraft Maintenance Management</h2>
                <p className="lead-text">
                  Your Gateway to a High-Demand Aviation Career Starts here
                </p>
                <p>
                  India’s aviation industry is soaring—literally. With rapid expansion of commercial airlines, regional connectivity schemes, cargo aviation, and MRO (Maintenance, Repair & Overhaul) facilities, the demand for skilled aircraft maintenance professionals has never been higher. The Aircraft Maintenance Management (AMM) Course at Jawaharlal Aviation Institute is designed to prepare you for leadership and technical roles at the heart of this fast-growing industry.
                </p>
                <p>
                  Aircraft don’t just fly on pilots alone—they rely on precision, planning, safety, and expert maintenance management behind the scenes.In today’s Indian aviation scenario:
                </p>
                <ul className="amm-points">
                  <li>India is one of the fastest-growing aviation markets in the world</li>
                  <li>Airlines are expanding fleets at record speed</li>
                  <li>New airports, MRO hubs, and aviation services are opening across the country</li>
                  <li>Safety regulations and compliance standards are becoming more stringent</li>
                </ul>
                <p>
                  This has created a massive need for professionals who understand both aircraft maintenance and aviation management—people who can ensure safety, efficiency, cost control, and regulatory compliance.That’s exactly where Aircraft Maintenance Management professionals come in.
                </p>

                <h3>About the Aircraft Maintenance Management Course</h3>
                <p>
                  The AMM course blends technical knowledge of aircraft systems with management, planning, and regulatory understanding. Students gain insight into:
                </p>
                <ul className="amm-points">
                  <li>Aircraft maintenance planning and documentation</li>
                  <li>Aviation safety and quality systems</li>
                  <li>Maintenance operations and logistics</li>
                  <li>Regulatory frameworks (DGCA & international standards)</li>
                  <li>Airline and MRO management practices</li>
                </ul>

                <h3>
                  This course opens doors to careers in
                </h3>
                <ul className="amm-points">
                  <li>Airlines

                  </li>
                  <li> MRO organizations

                  </li>
                  <li>  Airport operations

                  </li>
                  <li>  Aviation safety & quality departments

                  </li>
                  <li> Aviation consulting and management roles</li>
                </ul>

                <h3>Why Choose Jawaharlal Aviation Institute?</h3>
                <p>
                  <strong>The Best Aviation Institute in Kerala & South India.</strong> <br /> Jawaharlal Aviation Institute stands tall as a leader in aviation education, operating under the prestigious Nehru Group of Institutions—a name trusted for academic excellence and professional training.

                </p>
                <p><strong>Location:</strong> Lakkidi, near Ottappalam, Kerala <br />A peaceful, well-connected campus ideal for focused learning and professional growth.</p>
                <p>What Sets Us Apart:</p>
                <ul className="amm-points">
                  <li>Industry-relevant curriculum aligned with current aviation standards</li>
                  <li>Experienced faculty with real-world aviation exposure</li>
                  <li>Strong academic foundation backed by the Nehru Group legacy
                  </li>
                  <li>Career-oriented training with a focus on employability</li>
                  <li>One of the most trusted aviation institutes in South India</li>
                </ul>

                <p>
                  Build a Career Where Safety Meets Leadership <br />
                  Aircraft Maintenance Management is not just a course—it’s a career pathway into one of the most respected and future-proof industries. If you’re passionate about aviation, technology, and leadership, this program gives you the edge the industry demands.
                </p>

                <p className="text-center"><strong>Admissions Open – Take Off with Confidence</strong><br />
                  Seats are limited. The aviation industry is waiting for skilled professionals like you.</p>
                <br />
                <p className="text-center"><strong>Join Jawaharlal Aviation Institute today and become part of India’s aviation growth story.</strong></p>
                <br />
                <h4 className="text-center">Apply Now | Enquire Today | Start Your Aviation Journey</h4>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        © 2026 Jawaharlal Aviation Institute | All Rights Reserved
      </footer>
    </>
  );
}

export default App;
