import React, { useState, useEffect } from 'react';
import './App.css';

const jobsData = [
  {
    id: 1,
    title: "Senior Frontend Engineer (React)",
    company: "Aetheria Dynamics",
    location: "London, UK",
    type: "Full Time",
    created_at: "5 hours ago",
    url: "#",
    company_url: "#",
    tags: ["React", "TypeScript", "Vite", "CSS3"],
    description: "We are seeking an experienced Frontend Engineer to spearhead our interface layouts for Aetheria's Quantum Telemetry platforms. You will collaborate directly with our quantum compute core teams to create beautiful, responsive, and performance-optimized browser consoles.",
    requirements: [
      "5+ years of experience building complex client-side applications with React and ES6+.",
      "Expert knowledge of HTML5, CSS3, and standard responsive design frameworks.",
      "Strong understanding of state management (Redux, Context API) and hooks.",
      "Proficient in TypeScript and build tools like Vite or Webpack."
    ],
    qualifications: [
      "Bachelor's degree in Computer Science, engineering, or equivalent experience.",
      "Experience with WebSockets or real-time streaming data interfaces is highly preferred.",
      "Passion for sleek user interfaces, micro-animations, and rich CSS aesthetics."
    ]
  },
  {
    id: 2,
    title: "Lead Backend Architect (Node.js)",
    company: "Nebula Systems",
    location: "San Francisco, CA",
    type: "Full Time",
    created_at: "1 day ago",
    url: "#",
    company_url: "#",
    tags: ["Node.js", "Express", "PostgreSQL", "Docker"],
    description: "Nebula Systems is looking for a Backend Architect to lead our data synchronization layer architectures. In this role, you will scale our cloud API endpoints, optimize PostgreSQL database structures, and design dockerized microservices handling millions of active requests.",
    requirements: [
      "7+ years of experience in backend development using Node.js and Express.",
      "Strong database architecture skills (PostgreSQL, Redis, MongoDB).",
      "Hands-on experience with Docker containerization and Kubernetes orchestration.",
      "Proficient in building RESTful APIs and securing auth protocols (JWT, OAuth)."
    ],
    qualifications: [
      "Master's or Bachelor's in CS or related field.",
      "Experience scaling applications to high-concurrency cloud environments (AWS, GCP).",
      "Excellent communication skills and leadership experience managing technical teams."
    ]
  },
  {
    id: 3,
    title: "Product / UI UX Designer",
    company: "Aura Labs",
    location: "Tokyo, Japan",
    type: "Contract",
    created_at: "3 days ago",
    url: "#",
    company_url: "#",
    tags: ["Figma", "UIUX", "Prototyping", "Design System"],
    description: "Aura Labs is seeking a passionate Product Designer on a contract basis to refine our mobile and desktop web dashboards. You will build comprehensive design systems, construct interactive prototypes, and align visual palettes to premium dark/neon themes.",
    requirements: [
      "4+ years of professional product design or UI/UX experience.",
      "Expertise in Figma, vector typography, and interactive prototyping tools.",
      "A stunning portfolio showcasing modern layouts, responsive wireframes, and design guidelines.",
      "Ability to translate complex technical workflows into clean, simple user journeys."
    ],
    qualifications: [
      "Degree in Graphic Design, HCI, or related studies.",
      "Basic understanding of HTML/CSS is a major plus to help collaborate with frontend developers.",
      "Experience designing luxury consumer portals or fintech dashboard sheets."
    ]
  },
  {
    id: 4,
    title: "Security Operations Engineer",
    company: "Stellar Shield",
    location: "Remote",
    type: "Full Time",
    created_at: "1 week ago",
    url: "#",
    company_url: "#",
    tags: ["Cybersecurity", "SIEM", "Linux", "Python"],
    description: "Stellar Shield is hiring a Security Operations Engineer to join our fully remote global team. You will monitor server metrics, automate threat responses using Python scripts, configure SIEM dashboards, and audit security compliance logs across our endpoints.",
    requirements: [
      "3+ years of experience in cybersecurity operations or system administration.",
      "Strong scripting abilities in Python or Bash shell commands.",
      "Familiarity with Linux systems and server hardening protocols.",
      "Experience configuring SIEM tools (Splunk, Elastic, Sentinel)."
    ],
    qualifications: [
      "Industry certifications (Security+, CISSP, CEH) are highly preferred.",
      "Self-motivated worker comfortable collaborating across global asynchronous teams.",
      "Strong debugging and incident log analysis abilities."
    ]
  }
];

function App() {
  const [jobs, setJobs] = useState(jobsData);
  const [selectedJob, setSelectedJob] = useState(jobsData[0]); // Default to first job
  
  // Search query inputs state
  const [keyword, setKeyword] = useState('');
  const [location, setLocation] = useState('');
  const [isFullTime, setIsFullTime] = useState(false);

  // Saved/Starred jobs state
  const [savedJobs, setSavedJobs] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Load saved jobs from localStorage
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('aether_saved_jobs')) || [];
    setSavedJobs(saved);
  }, []);

  const saveJobsList = (newSaved) => {
    setSavedJobs(newSaved);
    localStorage.setItem('aether_saved_jobs', JSON.stringify(newSaved));
  };

  // Toggle Saved Jobs
  const toggleSaveJob = (e, id) => {
    e.stopPropagation(); // Stop clicking card trigger from changing active job
    if (savedJobs.includes(id)) {
      saveJobsList(savedJobs.filter(item => item !== id));
    } else {
      saveJobsList([...savedJobs, id]);
    }
  };

  // Filter listings on Form Submission
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    
    let filtered = jobsData;

    // Filter by description / keywords
    if (keyword.trim() !== '') {
      filtered = filtered.filter(j => 
        j.title.toLowerCase().includes(keyword.toLowerCase()) ||
        j.company.toLowerCase().includes(keyword.toLowerCase()) ||
        j.tags.some(tag => tag.toLowerCase().includes(keyword.toLowerCase()))
      );
    }

    // Filter by location
    if (location.trim() !== '') {
      filtered = filtered.filter(j => 
        j.location.toLowerCase().includes(location.toLowerCase())
      );
    }

    // Filter by Full Time status
    if (isFullTime) {
      filtered = filtered.filter(j => j.type === 'Full Time');
    }

    setJobs(filtered);
    
    // Automatically select the first search result if available
    if (filtered.length > 0) {
      setSelectedJob(filtered[0]);
    } else {
      setSelectedJob(null);
    }
  };

  // Reset search filters
  const resetFilters = () => {
    setKeyword('');
    setLocation('');
    setIsFullTime(false);
    setJobs(jobsData);
    setSelectedJob(jobsData[0]);
  };

  // Click handler to open details card (with mobile overlays compatibility)
  const viewJobDetails = (job) => {
    setSelectedJob(job);
  };

  return (
    <>
      <div className="app-glow glow-1"></div>
      <div className="app-glow glow-2"></div>

      {/* Navigation Header */}
      <nav className="header">
        <div className="container header-container">
          <a href="#" className="logo-brand" onClick={resetFilters}>
            <i className="fa-solid fa-briefcase"></i>
            <span>AETHER JOBS</span>
          </a>

          <div className="header-actions">
            <button className="saved-btn" onClick={() => setIsDrawerOpen(true)}>
              <i className="fa-solid fa-star"></i>
              <span>Starred Jobs ({savedJobs.length})</span>
            </button>
          </div>
        </div>
      </nav>

      <main className="container">
        {/* Search Console (Hero) */}
        <section className="search-console-card">
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <div className="input-group">
              <label htmlFor="keyword">Filter by Title, Skill, or Company</label>
              <div className="input-wrapper">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input 
                  type="text" 
                  id="keyword" 
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="e.g. React, Node, Designer..." 
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="input-group">
              <label htmlFor="location">Location / City</label>
              <div className="input-wrapper">
                <i className="fa-solid fa-location-dot"></i>
                <input 
                  type="text" 
                  id="location" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="e.g. London, Remote, Tokyo..." 
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="checkbox-group" onClick={() => setIsFullTime(!isFullTime)}>
              <input 
                type="checkbox" 
                id="fulltime" 
                checked={isFullTime} 
                onChange={() => {}} // Controlled via parent div click
              />
              <label htmlFor="fulltime">Full Time Only</label>
            </div>

            <button type="submit" className="find-jobs-btn">Find Jobs</button>
          </form>
        </section>

        {/* Main Split Grid */}
        <section className="jobs-main-layout">
          
          {/* Left Side: Job Cards List */}
          <div className="jobs-list-panel">
            {jobs.length === 0 ? (
              <div className="empty-state" style={{ minHeight: '280px' }}>
                <i className="fa-solid fa-file-signature"></i>
                <p>No job listings match your search criteria.</p>
                <button className="saved-btn" onClick={resetFilters} style={{ marginTop: '10px' }}>Reset search</button>
              </div>
            ) : (
              jobs.map(job => {
                const isStarred = savedJobs.includes(job.id);
                const isActive = selectedJob && selectedJob.id === job.id;
                return (
                  <div 
                    key={job.id} 
                    className={`job-card ${isActive ? 'active' : ''}`}
                    onClick={() => viewJobDetails(job)}
                  >
                    <div className="card-top-row">
                      <div className="company-logo-box">
                        <i className="fa-solid fa-building-user"></i>
                      </div>
                      <button 
                        className={`star-icon-btn ${isStarred ? 'starred' : ''}`}
                        onClick={(e) => toggleSaveJob(e, job.id)}
                        aria-label="Star this job"
                      >
                        <i className="fa-solid fa-star"></i>
                      </button>
                    </div>
                    <div>
                      <h3>{job.title}</h3>
                      <span className="company-name">{job.company}</span>
                    </div>
                    <div className="card-tags">
                      {job.tags.slice(0, 3).map((tag, i) => (
                        <span key={i} className="card-tag">{tag}</span>
                      ))}
                    </div>
                    <div className="card-bottom-meta">
                      <span className="location"><i className="fa-solid fa-location-dot"></i> {job.location}</span>
                      <span>{job.created_at}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Side: Sticky Job Details Sheet */}
          <div className="details-panel-wrapper">
            {selectedJob ? (
              <div className="job-details-panel">
                {/* Mobile Close Button Overlay */}
                <button 
                  className="close-drawer-btn d-lg-none" 
                  style={{ alignSelf: 'flex-end', fontSize: '18px', padding: '4px', display: 'none' }} // Visible only on responsive media queries
                  onClick={() => setSelectedJob(null)}
                >
                  <i className="fa-solid fa-xmark"></i>
                </button>

                <div className="details-header">
                  <div>
                    <span className="trending-badge" style={{ backgroundColor: 'rgba(99, 102, 241, 0.08)', borderColor: 'rgba(99, 102, 241, 0.2)' }}>{selectedJob.type}</span>
                    <h2 style={{ marginTop: '8px' }}>{selectedJob.title}</h2>
                    <span className="company-name" style={{ fontSize: '14.5px' }}>{selectedJob.company}</span>
                  </div>
                  
                  <div className="details-meta-row">
                    <span><i className="fa-solid fa-location-dot"></i> {selectedJob.location}</span>
                    <span><i className="fa-solid fa-clock"></i> Posted {selectedJob.created_at}</span>
                  </div>

                  <div className="details-actions">
                    <button className="apply-btn" onClick={() => alert(`Redirecting simulation to: ${selectedJob.company} career portal!`)}>
                      Apply Now <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </button>
                    <button className="company-btn" onClick={() => alert(`Visiting company website...`)}>
                      Company Website
                    </button>
                  </div>
                </div>

                <div className="details-section">
                  <h4>Job Description</h4>
                  <p>{selectedJob.description}</p>
                </div>

                <div className="details-section">
                  <h4>Core Requirements</h4>
                  <ul>
                    {selectedJob.requirements.map((req, i) => (
                      <li key={i}><i className="fa-solid fa-circle-chevron-right"></i> {req}</li>
                    ))}
                  </ul>
                </div>

                <div className="details-section">
                  <h4>Preferred Qualifications</h4>
                  <ul>
                    {selectedJob.qualifications.map((qual, i) => (
                      <li key={i}><i className="fa-solid fa-circle-chevron-right"></i> {qual}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="job-details-panel" style={{ height: '350px', justifyContent: 'center', alignItems: 'center' }}>
                <div className="empty-state">
                  <i className="fa-solid fa-briefcase"></i>
                  <p>Select a job card from the list to view its complete description and apply.</p>
                </div>
              </div>
            )}
          </div>

        </section>
      </main>

      {/* Starred Jobs Side Drawer panel */}
      <div className={`saved-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h3>Starred Jobs</h3>
          <button className="close-drawer-btn" onClick={() => setIsDrawerOpen(false)}>
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        <div className="drawer-body">
          {savedJobs.length === 0 ? (
            <div className="empty-state">
              <i className="fa-regular fa-star"></i>
              <p>No starred jobs.</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Click the star icon on listings to bookmark them here.</p>
            </div>
          ) : (
            savedJobs.map(id => {
              const item = jobsData.find(j => j.id === id);
              if (!item) return null;
              return (
                <div 
                  key={item.id} 
                  className="saved-item"
                  onClick={() => { viewJobDetails(item); setIsDrawerOpen(false); }}
                >
                  <div className="item-info">
                    <span className="item-title">{item.title}</span>
                    <span className="item-meta">{item.company} • {item.location}</span>
                  </div>
                  <button 
                    className="remove-item-btn" 
                    onClick={(e) => toggleSaveJob(e, item.id)}
                  >
                    <i className="fa-solid fa-trash-can"></i>
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}

export default App;
