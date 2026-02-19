import React from 'react'
import { Container, Row, Col, Card, Button, Navbar, Nav } from "react-bootstrap";
import { CheckCircleFill } from "react-bootstrap-icons";
import './ThankyouPage.css'

const ThankyouPage = () => {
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
            <div
                className="d-flex align-items-center justify-content-center"
                style={{
                    minHeight: "100vh",
                    background: "linear-gradient(135deg, #e3f2fd, #ffffff)",
                }}
            >

                <Container>
                    <Row className="justify-content-center">
                        <Col xs={12} sm={10} md={8} lg={6}>
                            <Card className="text-center shadow-lg border-0 p-4 rounded-4">
                                <Card.Body>

                                    {/* Tick Icon */}
                                    <div className="mb-4">
                                        <CheckCircleFill
                                            size={80}
                                            color="#28a745"
                                        />
                                    </div>

                                    {/* Heading */}
                                    <h2 className="fw-bold mb-3">
                                        Thank You!
                                    </h2>

                                    {/* Content */}
                                    <p className="text-muted mb-4">
                                        Your form has been successfully submitted.
                                        We truly appreciate your time and interest.
                                        Our team will get back to you shortly with the next steps.
                                    </p>

                                    <div className=" d-grid flex-column flex-md-row justify-content-evenly align-items-center gap-2">

                                        {/* Optional Button */}
                                        <h6>Explore Our College</h6>
                                        <Button
                                            variant="warning" size="lg"
                                            href="https://www.jainstitute.com/"
                                            target="_blank"
                                        >
                                            <small>Jawaharlal Aviation Institute</small>
                                        </Button>



                                    </div>

                                </Card.Body>
                            </Card>
                        </Col>
                    </Row>
                </Container>
            </div>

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

export default ThankyouPage
