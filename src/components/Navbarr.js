import React from 'react';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';

function Navbarr() {
  return (
    <Navbar bg="light" data-bs-theme="light" sticky="top">
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center gap-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/fr/thumb/8/86/Paris_Saint-Germain_Logo.svg/960px-Paris_Saint-Germain_Logo.svg.png"
            width="45"
            alt="PSG Logo"
          />
          Actualité
        </Navbar.Brand>
        <Nav className="me-auto">
          <Nav.Link href="#home">PSG TV</Nav.Link>
          <Nav.Link href="#features">Playzone</Nav.Link>
          <Nav.Link href="#pricing">MyParis</Nav.Link>
        </Nav>
      </Container>
    </Navbar>
  );
}

export default Navbarr;