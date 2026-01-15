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
              <span className="icon"><i className="fa-brands fa-whatsapp text-success "></i></span>
              <div>
                <small className="text-dark">WhatsApp :</small><br />
                <a
                  href="https://wa.me/918592884777"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark text-decoration-none"
                >
                  <span className="whatsApp fw-bold">85928 84777</span>
                  
                </a>
              </div>

            </div>

            <div className="divider" />

            <div className="contact-item">
              <span className="icon"><i class="fa-solid fa-phone text-primary"></i></span>
              <div>
                <small className="text-dark">Phone :</small><br />
                <a
                  href="tel:+919605000005"
                  className="number fw-bold"
                  style={{ fontSize: '15px' }}
                >
                  +91 - 9605000005
                </a>
              </div>
            </div>

            <div className="divider" />

            <div className="contact-item">
              <span className="icon"><i class="fa-solid fa-envelope text-danger"></i></span>
              <div>
                <small className="text-dark">NGI Admission Enquiry :</small><br />
                <a
                  href="mailto:admissionenquiry@nehrucolleges.com"
                  className="email-link"
                >
                  <strong>admissionenquiry@nehrucolleges.com</strong>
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
                <h5 className="text-light"> Your Gateway to a High-Demand Aviation Career Starts here</h5>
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

      <section className="amm-section py-5">
        <Container>
          <Row className="justify-content-center">
            <Col lg={10}>
              <div className="about-card shadow-lg p-4 rounded-4">
                <h2 className="gradient-text text-center mb-4">
                  Shape the Future of Aviation with Aircraft Maintenance Engineering
                </h2>
                {/* <p className="lead-text text-center mb-5">
                  Your Gateway to a High-Demand Aviation Career Starts here
                </p> */}

                {/* First Paragraph */}
                <p>
                  India’s aviation industry is growing at an unprecedented pace, creating strong demand for skilled aircraft maintenance professionals. With expanding airline fleets, new airports, MRO facilities, and stricter safety regulations, the need for trained experts in aircraft maintenance and Engineering has never been greater.
                </p>
                <p>The Aircraft Maintenance Engineering (AME) Course at Jawaharlal Aviation Institute prepares students for technical and leadership roles at the heart of the aviation industry. Aircraft do not fly on pilots alone—safe and efficient operations depend on precise maintenance planning, regulatory compliance, and expert management.</p>

                <p>Aircraft Maintenance Engineering (AME) is a license-based profession responsible for the inspection, maintenance, repair, and certification of aircraft, ensuring the safety of aircraft and passengers. Licensed AMEs are required across civil and government aviation sectors in India and abroad, making it a global career.</p>

                <h2>About the AME course</h2>
                <p>The AME program combines technical aircraft knowledge with management and regulatory training. Students gain expertise in:</p>

                {/* Highlighted List */}
                <Row className="amm-points-grid mb-4">
                  {[
                    "Aircraft maintenance planning and documentation",
                    "Aviation safety and quality systems",
                    "Maintenance operations and logistics",
                    "DGCA and international aviation regulations",
                    "Airline and MRO management practices",
                    "Career Opportunities"
                  ].map((point, idx) => (
                    <Col md={6} key={idx} className="mb-3">
                      <div className="amm-point shadow-sm p-3 rounded-3 d-flex align-items-start">
                        <i className="bi bi-check-circle-fill text-success fs-4 me-3"></i>
                        <span>{point}</span>
                      </div>
                    </Col>
                  ))}
                </Row>

                <p>
                  Graduates can work with airlines, MRO organizations, aircraft and parts manufacturing companies, aviation authorities, airports, training institutes, flying clubs, and civil or defence aviation services—wherever aircraft operate, skilled professionals are essential.
                </p>
                <h2>Why Jawaharlal Aviation Institute?</h2>
                <p>Located in Lakkidi near Ottappalam, Kerala, Jawaharlal Aviation Institute operates under the prestigious Nehru Group of Institutions. With an industry-focused curriculum, experienced faculty, and strong academic support, the institute is among the most trusted aviation institutes in South India.</p>
                <br />
                <h2>Admissions Open</h2>
                <h5 className="text-center">Begin your aviation journey with confidence and become part of India’s growing aviation future.</h5>

                {/* About the Course */}
                {/* <h3 className="mb-3 text-primary">About the Aircraft Maintenance Engineering Course</h3>
                <p>The AME course blends technical knowledge of aircraft systems with management, planning, and regulatory understanding. Students gain insight into:</p>
                <ul className="amm-points row">
                  {[
                    "Aircraft maintenance planning and documentation",
                    "Aviation safety and quality systems",
                    "Maintenance operations and logistics",
                    "Regulatory frameworks (DGCA & international standards)",
                    "Airline and MRO management practices"
                  ].map((item, idx) => (
                    <Col md={6} key={idx} className="mb-3">
                      <li className="amm-point shadow-sm p-3 rounded-3">
                        <i className="bi bi-gear-fill text-primary me-2"></i> {item}
                      </li>
                    </Col>
                  ))}
                </ul> */}

                {/* <h3 className="mt-5 mb-3 text-primary">This course opens doors to careers in</h3>
                <ul className="amm-points row">
                  {[
                    "Airlines",
                    "MRO organizations",
                    "Airport operations",
                    "Aviation safety & quality departments",
                    "Aviation consulting and management roles"
                  ].map((career, idx) => (
                    <Col md={6} key={idx} className="mb-3">
                      <li className="amm-point shadow-sm p-3 rounded-3">
                        <i className="bi bi-person-badge-fill text-primary me-2"></i> {career}
                      </li>
                    </Col>
                  ))}
                </ul> */}

                {/* <h3 className="mt-5 mb-3 text-primary">Why Choose Jawaharlal Aviation Institute?</h3>
                <p>
                  <strong>The Best Aviation Institute in Kerala & South India.</strong> <br />
                  Jawaharlal Aviation Institute stands tall as a leader in aviation education, operating under the prestigious Nehru Group of Institutions—a name trusted for academic excellence and professional training.
                </p>
                <p><strong>Location:</strong> Lakkidi, near Ottappalam, Kerala <br />A peaceful, well-connected campus ideal for focused learning and professional growth.</p>
                <p>What Sets Us Apart:</p>

                <ul className="amm-points row">
                  {[
                    "Industry-relevant curriculum aligned with current aviation standards",
                    "Experienced faculty with real-world aviation exposure",
                    "Strong academic foundation backed by the Nehru Group legacy",
                    "Career-oriented training with a focus on employability",
                    "One of the most trusted aviation institutes in South India"
                  ].map((item, idx) => (
                    <Col md={6} key={idx} className="mb-3">
                      <li className="amm-point shadow-sm p-3 rounded-3">
                        <i className="bi bi-star-fill text-warning me-2"></i> {item}
                      </li>
                    </Col>
                  ))}
                </ul> */}

                {/* <p>
                  Build a Career Where Safety Meets Leadership <br />
                  Aircraft Maintenance Engineering is not just a course—it’s a career pathway into one of the most respected and future-proof industries. If you’re passionate about aviation, technology, and leadership, this program gives you the edge the industry demands.
                </p> */}

                {/* <p className="text-center"><strong>Admissions Open – Take Off with Confidence</strong><br />
                  Seats are limited. The aviation industry is waiting for skilled professionals like you.</p> */}
                {/* <br /> */}
                {/* <p className="text-center"><strong>Join Jawaharlal Aviation Institute today and become part of India’s aviation growth story.</strong></p> */}
                {/* <br /> */}
                {/* <h4 className="text-center">Apply Now | Enquire Today | Start Your Aviation Journey</h4> */}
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
