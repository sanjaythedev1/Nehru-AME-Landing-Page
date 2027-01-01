import React, { useEffect } from "react";
import { Container, Row, Col, Card, Navbar, Nav, Image, Button, Ratio } from "react-bootstrap";
import './LandingPage.css'
import im1 from '../../assets/Images/im1.webp';
import im2 from '../../assets/Images/im2.webp';
import ame1 from '../../assets/Images/ame1.webp';
import ame2 from '../../assets/Images/ame2.webp';
import im4 from '../../assets/Images/im4.webp';
import im7 from '../../assets/Images/20261.webp'
import im8 from '../../assets/Images/20262.webp'
import im9 from '../../assets/Images/20265.webp'
import im10 from '../../assets/Images/20264.jpg'
import im13 from '../../assets/Images/20266.webp'
import onam from '../../assets/Images/20263.webp'
import im14 from '../../assets/Images/im14.webp';
import im17 from '../../assets/Images/im17.webp';


const LandingPage = () => {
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
                            {/* <div className="contact-item">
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
                            </div> */}

                            <div className="divider d-none d-lg-block" />

                            {/* Phone */}
                            <div className="contact-item">
                                <span className="icon">
                                    <i className="fa-solid fa-phone text-primary"></i>
                                </span>
                                <div>
                                    <small className="text-dark">Phone :</small>
                                    <br />

                                    <h6> +91 - 9656000005</h6>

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
            <div className="marquee-container">
                <div className="marquee-text">
                    📢 Admissions Open for the Academic Year 2027-28 — Book Your Seat Now 🎓
                </div>
            </div>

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
                                <h5 > • Precision • Safety • Excellence</h5>

                            </Col>

                            <Col lg={6} md={12}>
                                <Card className="form-card">
                                    <h4 className="text-center mb-3 fw-bold text-warning">Admissions Open 2027</h4>
                                    <div
                                        className="npf_wgts"
                                        data-height="420px"
                                        data-w="dfae6dd9d0d2763fa5be2fe648e1c9f3"
                                    />
                                </Card>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </section>
            {/* Nia chatboat */}
            {/* <div class="npf_chatbots" data-w="0fca52625bf54614b68c6a2512473068" style={{ display: 'none' }}></div> */}



            {/* ============================================= shape the future with AME=================== */}
            <section className="ame-hero">
                <div className="overlay">
                    <Container className="h-100">
                        <Row className="align-items-center h-100">
                            <Col lg={8} md={10} className="hero-content">
                                <h1 className="hero-title pt-5">
                                    Shape the Future of Aviation with <br />
                                    <span>Aircraft Maintenance Engineering</span>
                                </h1>

                                <p className="hero-text ">
                                    India’s aviation industry is growing at an unprecedented pace, creating strong demand for skilled aircraft maintenance professionals. With expanding airline fleets, new airports, MRO facilities, and stricter safety regulations, the need for trained experts in Aircraft Maintenance Engineering has been greater.
                                </p>

                                <p className="hero-text">
                                    The Aircraft Maintenance Engineering (AME) Course at Jawaharlal Aviation Institute prepares students for technical and leadership roles at the heart of the aviation industry. Aircraft do not fly on pilots alone—safe and efficient operations depend on precise maintenance planning, regulatory compliance, and expert management.
                                </p>

                                <p className="hero-text pb-5">
                                    Aircraft Maintenance Engineering (AME) is a license-based profession responsible for the inspection, maintenance, repair, and certification of aircraft, ensuring the safety of aircraft and passengers. Licensed AMEs are required across civil and government aviation sectors in India and abroad, making it a global career.
                                </p>
                            </Col>
                        </Row>
                    </Container>
                </div>
            </section>

            {/* Specializations */}
            <Row className="ame-specialization-section">
                <Col sm={12} className="text-center mb-5">
                    <h2 className="specialization-title">AME Specializations</h2>
                    <p className="specialization-subtitle">
                        Students can choose a specialization based on their interests and strengths
                    </p>
                </Col>

                {/* Mechanical */}
                <Col sm={12} md={6} className="mb-4">
                    <div className="specialization-card">
                        <div className="specialization-image">
                            <img
                                src={im14}
                                alt="Mechanical (B1.1)"
                                className="img-fluid"
                            />
                        </div>
                        <h4>Mechanical (B1.1)</h4>
                        <p>
                            This stream focuses on the physical structure and engine systems of an aircraft, including airframes, engines, hydraulics, landing gear, and other mechanical components.
                        </p>
                    </div>
                </Col>

                {/* Avionics */}
                <Col sm={12} md={6} className="mb-4">
                    <div className="specialization-card">
                        <div className="specialization-image">
                            <img
                                src={im17}
                                alt="Avionics (B2)"
                                className="img-fluid"
                            />
                        </div>
                        <h4>Avionics (B2)</h4>
                        <p>
                            This stream deals with the electrical and electronic side of aircraft, such as navigation systems, communication equipment, flight instruments, and advanced control systems.
                        </p>
                    </div>
                </Col>
            </Row>

            {/* ==========Training Hinglights Section============ */}
            <Row className="ame-highlights-section">
                <Col sm={12} className="text-center mb-5">
                    <h2 className="highlights-title">
                        <strong className="text-dark">Why Us ?</strong><br />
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

            {/* ==========Training and placemnets======= */}
            <section className="training-placement-parallax">
                <div className="overlay">
                    <div className="content text-center">
                        <h2 className="placement-title">Training & Placement</h2>
                        <p className="placement-text fw-bold fs-2">
                            Nehru Corporate Placement and Industrial Relations (NCPIR) serves as a high-octane bridge between academic potential and corporate success, a mission exemplified by the JAI 2025-26 results achieving a 100% placement rate.
                        </p>
                    </div>
                </div>
            </section>

            {/* =====Campus Life=========== */}
            <section className="campus-life-section">
                <div className="container">
                    <h2 className="campus-life-title text-center mb-5">Life Beyond Academics </h2>

                    <div className="campus-grid">
                        <div className="grid-item large">
                            <img
                                src={im7}
                                alt="Campus Life 1"
                            />
                        </div>

                        <div className="grid-item">
                            <img
                                src={im8}
                                alt="Campus Life 2"
                            />
                        </div>

                        <div className="grid-item tall">
                            <img
                                src={im9}
                                alt="Campus Life 3"
                            />
                        </div>

                        <div className="grid-item">
                            <img
                                src={im10}
                                alt="Campus Life 4"
                            />
                        </div>

                        <div className="grid-item wide">
                            <img
                                src={onam}
                                alt="Campus Life 5"
                            />
                        </div>
                        <div className="grid-item wide">
                            <img
                                src={im13}
                                alt="Campus Life 5"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* === Youtube Section === */}

            <Container className="my-4">
                <Row className="g-4">
                    {/* Video 1 */}
                    <Col xs={12} md={4}>
                        <Ratio aspectRatio="16x9">
                            <iframe
                                src="https://www.youtube.com/embed/JLNFcZ5mOHE?si=5Sl0_4MczapgSreL"
                                title="YouTube video 1"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </Ratio>
                    </Col>

                    {/* Video 2 */}
                    <Col xs={12} md={4}>
                        <Ratio aspectRatio="16x9">
                            <iframe
                                src="https://www.youtube.com/embed/LgP_6CdwpRk?si=nlBig3R3pF6I4r1e"
                                title="YouTube video 2"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </Ratio>
                    </Col>

                    {/* Video 3 */}
                    <Col xs={12} md={4}>
                        <Ratio aspectRatio="16x9">
                            <iframe
                                src="https://www.youtube.com/embed/oAdBVeBdHR0?si=uWqCH8I-eh2VZIrK"
                                title="YouTube video 3"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                referrerPolicy="strict-origin-when-cross-origin"
                                allowFullScreen
                            />
                        </Ratio>
                    </Col>
                </Row>
            </Container>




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
                        <li><span className="text-warning ">*</span> Airlines in India and abroad</li>
                        <li><span className="text-warning">*</span> Aircraft Maintenance Repair and Overhaul (MROs)</li>
                        <li><span className="text-warning">*</span> Aircraft manufacturing companies</li>
                        <li><span className="text-warning">*</span> Aviation training institutes</li>
                        <li><span className="text-warning">*</span> International aviation companies</li>
                    </ul>

                    <p className="career-footer">
                        With the aviation industry growing rapidly, licensed AMEs are always in demand worldwide. The career offers<strong> job stability</strong>,
                        <strong> global exposure</strong>, and <strong>attractive salary
                            potential</strong>—while playing a direct role in ensuring passenger safety.
                    </p>
                </Col>
                <Button
                    variant="outline-light"
                    onClick={() =>
                        window.scrollTo({ top: 0, behavior: "smooth" })
                    }
                >
                    Apply Now
                </Button>

            </Row>




            {/* ===== FIXED CTA BUTTONS ===== */}
            {/* <div className="fixed-cta">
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

            </div> */}


            {/* ===== FOOTER ===== */}
            <footer className="landing-footer">
                <Container>
                    <Row className="align-items-center gy-4">

                        {/* Left: Institute Info */}
                        <Col md={4} className="footer-brand text-md-start text-center">
                            <h4 className="footer-title">
                                Jawaharlal <br /> Aviation Institute
                            </h4>
                            <p className="footer-address">
                                Jawahar Gardens, Lakkidi <br />
                                Palakkad, Kerala
                            </p>
                        </Col>

                        {/* Center: Logo */}
                        <Col md={4} className="footer-logo text-center">
                            {/* Placeholder logo */}
                            <div className="logo-placeholder">
                                <img src="/Mlogo.png" alt="" className="footer-logo-img" />
                            </div>
                        </Col>

                        {/* Right: Contact */}
                        <Col md={4} className="footer-contact text-md-end text-center">
                            <h5 className="footer-heading">Get in Touch</h5>

                            <div className="footer-icons justify-content-md-end justify-content-center">

                                <a
                                    href="tel:+919656000005"
                                    className="text-decoration-none"
                                >
                                    <i className="fa-solid fa-phone"></i>
                                </a>

                                <a
                                    href="mailto:admissionenquiry@nehrucolleges.com"
                                    className="text-decoration-none"
                                >
                                    <i className="fa-solid fa-envelope"></i>
                                </a>
                            </div>
                        </Col>

                    </Row>

                    {/* Bottom bar */}
                    <Row>
                        <Col className="footer-bottom text-center">
                            © {new Date().getFullYear()} Jawaharlal Aviation Institute. All Rights Reserved.
                        </Col>
                    </Row>
                </Container>
            </footer>

        </>
    )
}

export default LandingPage
