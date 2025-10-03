import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <div className="container text-center py-5">
      <h2 className="fw-bold text-warning mb-3">About Us</h2>
      <p className="lead text-light">
        We’re a React lab team building cool projects with Bootstrap integration 🚀
      </p>
    </div>
  );
}

function Contact() {
  return (
    <div className="container text-center py-5">
      <h2 className="fw-bold text-info mb-3">Contact Us</h2>
      <p className="lead text-light">
        Reach us at <strong>lab@example.com</strong>
      </p>
    </div>
  );
}

function Home() {
  return (
    <div className="text-center text-light">
      {/* Hero Section */}
      <div
        className="p-5 mb-5 text-white rounded-3 shadow-lg"
        style={{ background: 'linear-gradient(135deg, #141E30, #243B55)' }}
      >
        <h1 className="mb-3 display-4 fw-bold">🌌 Welcome to React Lab</h1>
        <p className="lead">
          A modern dark-themed design with Bootstrap & React Router.
        </p>
        <div className="d-flex justify-content-center gap-3 mt-4">
          <a href="https://react.dev" target="_blank" rel="noreferrer" className="btn btn-outline-light">
            📘 React Docs
          </a>
          <a href="/files/guide.pdf" target="_blank" className="btn btn-warning">
            📄 Download Guide
          </a>
        </div>
      </div>

      {/* Feature Cards */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card bg-dark text-light shadow h-100">
            <div className="card-body">
              <h5 className="card-title text-success"><li className="nav-item">
                <a href="#section1" className="nav-link">Section 1</a>
              </li></h5>
</div>
        </div>
        </div>

        <div className="col-md-4">
          <div className="card bg-dark text-light shadow h-100">
            <div className="card-body">
              <h5 className="card-title text-success"><li className="nav-item">
                <a href="#section2" className="nav-link">Section 2</a>
              </li></h5>
            </div>
          </div>
        </div>

        
      </div>

      {/* Sections */}
      <div id="section1" className="py-5 mt-5 bg-secondary rounded-3 shadow">
        <h3 className="text-warning mb-3">Section 1</h3>
        <p className="text-light">
          This is the first section styled with a dark secondary background.
        </p>
      </div>

      <div id="section2" className="py-5 mt-5 bg-dark rounded-3 shadow">
        <h3 className="text-info mb-3">Section 2</h3>
        <p className="text-light">
          This section has a darker background to stand out.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      {/* Dark Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm">
        <div className="container">
          <Link className="navbar-brand fw-bold text-warning" to="/">⚛️ React Lab</Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
		<li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container py-5">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
