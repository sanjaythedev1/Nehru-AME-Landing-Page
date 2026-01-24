import React, { useEffect } from "react";
import { Container, Row, Col, Card, Navbar, Nav, Image, Button } from "react-bootstrap";
import "./App.css";
import im1 from './assets/Images/im1.webp';
import im2 from './assets/Images/im2.webp';
import ame1 from './assets/Images/ame1.webp';
import ame2 from './assets/Images/ame2.webp';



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

  // Nia chatboat
  useEffect(() => {
    const scriptId = "npf-chatbot-script";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.type = "text/javascript";
      script.async = true;
      script.src =
        "https://chatbot.in8.nopaperforms.com/en-gb/backend/bots/niaachtbtscpt.js/dad622c9f8ca4b2bb61b7b8eea37c27d/0fca52625bf54614b68c6a2512473068";

      document.body.appendChild(script);
    }
  }, []);


  return (
    <>


      {/* ===== HEADER ===== */}
      <Navbar expand="lg" className="landing-header bg-light py-3">
        <Container className="header-container">
          {/* Logo */}
          <Navbar.Brand href="#">
            <div className="logo-wrapper">
              <img src="/MainLogo.webp" alt="Jawaharlal Aviation Institute Logo" />
            </div>
          </Navbar.Brand>

          {/* Hamburger menu for mobile */}
          <Navbar.Toggle aria-controls="header-contact" />

          {/* Collapsible content */}
          <Navbar.Collapse id="header-contact">
            <Nav className="ms-auto contact-info flex-column flex-lg-row">
              {/* WhatsApp */}
              <div className="contact-item">
                <span className="icon">
                  <i className="fa-brands fa-whatsapp text-success"></i>
                </span>
                <div>
                  <small className="text-dark">WhatsApp :</small>
                  <br />
                  <a
                    href="https://wa.me/918592884777"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-dark text-decoration-none"
                  >
                    <span className="whatsApp fw-bold">Chat On WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="divider d-none d-lg-block" />

              {/* Phone */}
              <div className="contact-item">
                <span className="icon">
                  <i className="fa-solid fa-phone text-primary"></i>
                </span>
                <div>
                  <small className="text-dark">Phone :</small>
                  <br />
                  <a
                    href="tel:+919656000005"
                    className="number fw-bold"
                    style={{ fontSize: "15px" }}
                  >
                    +91 - 9656000005
                  </a>
                </div>
              </div>

              <div className="divider d-none d-lg-block" />

              {/* Email */}
              <div className="contact-item">
                <span className="icon">
                  <i className="fa-solid fa-envelope text-danger"></i>
                </span>
                <div>
                  <small className="text-dark">NGI Admission Enquiry :</small>
                  <br />
                  <a href="mailto:admissionenquiry@nehrucolleges.com" className="email-link">
                    <strong>admissionenquiry@nehrucolleges.com</strong>
                  </a>
                </div>
              </div>
            </Nav>
          </Navbar.Collapse>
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
      {/* Nia chatboat */}
      <div class="npf_chatbots" data-w="0fca52625bf54614b68c6a2512473068" style={{ display: 'none' }}></div>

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
                  India’s aviation industry is growing at an unprecedented pace, creating strong demand for skilled aircraft maintenance professionals. With expanding airline fleets, new airports, MRO facilities, and stricter safety regulations, the need for trained experts in Aircraft Maintenance Engineering has been greater.

                </p>
                <p>The Aircraft Maintenance Engineering (AME) Course at Jawaharlal Aviation Institute prepares students for technical and leadership roles at the heart of the aviation industry. Aircraft do not fly on pilots alone—safe and efficient operations depend on precise maintenance planning, regulatory compliance, and expert management.</p>

                <p>Aircraft Maintenance Engineering (AME) is a license-based profession responsible for the inspection, maintenance, repair, and certification of aircraft, ensuring the safety of aircraft and passengers. Licensed AMEs are required across civil and government aviation sectors in India and abroad, making it a global career.</p>

                <h2>About AME Course (Aircraft Maintenance Engineering)</h2>
                {/* <p>The AME program combines technical aircraft knowledge with management and regulatory training. Students gain expertise in:</p> */}

                {/* Highlighted List */}
                {/* <Row className="amm-points-grid mb-4">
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
                </Row> */}

                {/* <p>
                  Graduates can work with airlines, MRO organizations, aircraft and parts manufacturing companies, aviation authorities, airports, training institutes, flying clubs, and civil or defence aviation services—wherever aircraft operate, skilled professionals are essential.
                </p>
                <h2>Why Jawaharlal Aviation Institute?</h2>
                <p>Located in Lakkidi near Ottappalam, Kerala, Jawaharlal Aviation Institute operates under the prestigious Nehru Group of Institutions. With an industry-focused curriculum, experienced faculty, and strong academic support, the institute is among the most trusted aviation institutes in South India.</p>
                <br />
                <h2>Admissions Open</h2>
                <h5 className="text-center">Begin your aviation journey with confidence and become part of India’s growing aviation future.</h5> */}
                <Row>
                  <Col sm={12} md={6}>
                    <p className="text-center text-md-start fw-bold">Aircraft Maintenance Engineering (AME) is a unique and highly respected career in aviation that focuses on keeping aircraft safe, reliable, and ready to fly. AME professionals are responsible for inspecting, maintaining, and repairing aircraft, and most importantly, certifying that an aircraft is fit to fly. In fact, no aircraft can take off without approval from a licensed Aircraft Maintenance Engineer.</p>
                  </Col>
                  <Col sm={12} md={6}>
                    <Image
                      src={ame1}
                      alt="Aircraft Maintenance Engineering"
                      fluid
                      className="ame-image"
                    />
                  </Col>
                </Row>






              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <Row className="ame-full-section align-items-center">
        <Col sm={12} md={6} className="text-content">
          <h2 className="section-title">
            DGCA Approved AME Program
          </h2>

          <p className="section-para">
            In India, the AME course is approved by the Directorate General of Civil Aviation (DGCA), Government of India. The program is designed to give students a strong foundation through classroom learning combined with real-world, hands-on training. Students work directly with actual aircraft, engines, and modern avionics systems, gaining practical experience from the very beginning.
          </p>
        </Col>

        <Col sm={12} md={6} className="image-content text-center">
          <img
            src={ame2}
            alt="DGCA Approved AME Training"
            className="ame-section-image"
          />
        </Col>
      </Row>
      {/* Specializations */}
      <Row className="ame-specialization-section">
        <Col sm={12} className="text-center mb-5">
          <h2 className="specialization-title">
            AME Specializations
          </h2>
          <p className="specialization-subtitle">
            Students can choose a specialization based on their interests and strengths
          </p>
        </Col>

        <Col sm={12} md={6} className="mb-4">
          <div className="specialization-card">
            <div className="icon-circle">
              <i className="fa-solid fa-gear"></i>
            </div>
            <h4>Mechanical (B1.1)</h4>
            <p>
              This stream focuses on the physical structure and engine systems of an
              aircraft, including airframes, engines, hydraulics, landing gear, and
              other mechanical components.
            </p>
          </div>
        </Col>

        <Col sm={12} md={6} className="mb-4">
          <div className="specialization-card">
            <div className="icon-circle">
              <i className="fa-solid fa-microchip"></i>
            </div>
            <h4>Avionics (B2)</h4>
            <p>
              This stream deals with the electrical and electronic side of aircraft,
              such as navigation systems, communication equipment, flight instruments,
              and advanced control systems.
            </p>
          </div>
        </Col>
      </Row>
      {/* ==========Training Hinglights Section============ */}
      <Row className="ame-highlights-section">
        <Col sm={12} className="text-center mb-5">
          <h2 className="highlights-title">
            From day one,  Jawaharlal Aviation Institute students receive:
          </h2>
          <p className="highlights-subtitle">
            A perfect blend of classroom learning and hands-on aviation training
          </p>
        </Col>

        <Col sm={12} md={4} className="mb-4">
          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fa-solid fa-book-open"></i>
            </div>
            <h5> Strong theoretical training</h5>
            <p>
              In-depth classroom instruction covering aviation fundamentals,
              regulations, and aircraft systems to build a solid technical foundation.
            </p>
          </div>
        </Col>

        <Col sm={12} md={4} className="mb-4">
          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fa-solid fa-screwdriver-wrench"></i>
            </div>
            <h5> Extensive hands-on practical experience</h5>
            <p>
              Extensive practical training with real tools, components, and
              maintenance procedures under expert supervision.
            </p>
          </div>
        </Col>

        <Col sm={12} md={4} className="mb-4">
          <div className="highlight-card">
            <div className="highlight-icon">
              <i className="fa-solid fa-plane"></i>
            </div>
            <h5>Live exposure to real aircraft, engines, and avionics systems</h5>
            <p>
              Direct exposure to real aircraft, engines, and advanced avionics
              systems—preparing students for real-world aviation environments.
            </p>
          </div>
        </Col>

        <Col sm={12} className="text-center mt-4">
          <p className="highlights-footer">
            This perfect blend of classroom learning and practical training ensures students are<strong> industry-ready from the start.</strong>.
          </p>
        </Col>
      </Row>

      {/* ========Career Opportunities========= */}
      <Row className="ame-career-section align-items-center">
        <Col sm={12} md={7} className="career-content">
          <h2 className="career-title">
            Career Opportunities After AME
          </h2>

          <p className="career-para">
            After completing the course and obtaining the DGCA AME License, graduates can build rewarding careers across the aviation industry, including:
          </p>

          <ul className="career-list">
            <li>Airlines in India and abroad</li>
            <li>Aircraft maintenance and repair organizations (MROs)</li>
            <li>Aircraft manufacturing companies</li>
            <li>Aviation training institutes</li>
            <li>International aviation companies</li>
          </ul>

          <p className="career-footer">
            With the aviation industry growing rapidly, licensed AMEs are always in demand worldwide. The career offers<strong> job stability</strong>,
            <strong> global exposure</strong>, and <strong>attractive salary
              potential</strong>—while playing a direct role in ensuring passenger safety.
          </p>
        </Col>
        <Button
          variant="outline-light"
          href="https://admissions.nehrucolleges.com/application-form"
          target="_blank"
          rel="noopener noreferrer"
        >
          Apply Now
        </Button>
      </Row>




      {/* ===== FIXED CTA BUTTONS ===== */}
      <div className="fixed-cta">
        <a
          href="https://wa.me/918592884777"
          target="_blank"
          rel="noopener noreferrer"
          className="cta-btn whatsapp"
        >
          <i className="fa-brands fa-whatsapp"></i>
          <span>WhatsApp</span>
        </a>

        <a href="tel:+919656000005" className="cta-btn phone">
          <i className="fa-solid fa-phone"></i>
          <span>Call Now</span>
        </a>
        {/* <a href="https://www.jainstitute.com/"
          target="_blank"
          className="cta-btn for-More">
          <i class="fas fa-compass"></i>
          <span>Explore</span>
        </a> */}
      </div>


      {/* ===== FOOTER ===== */}
      <footer className="landing-footer">
        © 2026 Jawaharlal Aviation Institute | All Rights Reserved
      </footer>
    </>
  );
}

export default App;
