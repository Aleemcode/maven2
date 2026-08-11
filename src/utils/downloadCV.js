// Utility to generate a clean, ATS-optimized printable PDF/CV for Aleem Akinyoola

export function downloadATSResume() {
  const cvHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Aleem Akinyoola — Product Designer & Design Engineer CV</title>
  <style>
    @page {
      size: letter;
      margin: 0.6in;
    }
    body {
      font-family: 'Helvetica Neue', Arial, sans-serif;
      color: #111827;
      line-height: 1.45;
      font-size: 10.5pt;
      margin: 0;
      padding: 0;
      background: #ffffff;
    }
    h1 {
      font-size: 22pt;
      margin: 0 0 4px 0;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      color: #0F172A;
    }
    .subtitle {
      font-size: 12pt;
      font-weight: 600;
      color: #2563EB;
      margin-bottom: 6px;
    }
    .contact-info {
      font-size: 9.5pt;
      color: #475569;
      margin-bottom: 18px;
      padding-bottom: 12px;
      border-bottom: 1.5pt solid #E2E8F0;
    }
    .contact-info span {
      margin-right: 12px;
    }
    h2 {
      font-size: 11pt;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #0F172A;
      border-bottom: 1pt solid #CBD5E1;
      padding-bottom: 3px;
      margin: 16px 0 10px 0;
    }
    .summary {
      font-size: 10pt;
      color: #334155;
      margin-bottom: 14px;
    }
    .exp-item {
      margin-bottom: 14px;
    }
    .exp-header {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 2px;
    }
    .job-title {
      font-weight: 700;
      font-size: 11pt;
      color: #0F172A;
    }
    .company-name {
      font-weight: 600;
      color: #2563EB;
    }
    .period {
      font-size: 9.5pt;
      color: #64748B;
      font-weight: 600;
    }
    .location {
      font-size: 9pt;
      color: #64748B;
      margin-bottom: 4px;
    }
    ul {
      margin: 4px 0 0 18px;
      padding: 0;
    }
    li {
      margin-bottom: 3px;
      color: #334155;
      font-size: 9.5pt;
    }
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
      font-size: 9.5pt;
    }
    .skill-category {
      color: #334155;
    }
    .skill-category strong {
      color: #0F172A;
    }
  </style>
</head>
<body>

  <h1>ALEEM AKINYOOLA</h1>
  <div class="subtitle">Product Designer &amp; Design Engineer</div>
  <div class="contact-info">
    <span>Location: Abuja, Nigeria (Open to Remote)</span>
    <span>• Email: aleemakinyoola@gmail.com</span>
    <span>• Portfolio: aleemakinyoola.com</span>
  </div>

  <h2>Professional Summary</h2>
  <p class="summary">
    Product Designer and Design Engineer with 5+ years of experience leading design teams and building high-frequency trading platforms, design token systems, and enterprise fintech applications. Proven expertise in bridging product strategy, visual design, and frontend engineering utilizing HTML5, CSS3, JavaScript, Shadcn UI, Tailwind CSS, Framer Motion, and Radix Color System architecture.
  </p>

  <h2>Professional Experience</h2>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">Design Team Lead — <span class="company-name">AFEX</span></span>
      <span class="period">Apr 2024 — Present</span>
    </div>
    <div class="location">Abuja, Federal Capital Territory, Nigeria (Hybrid)</div>
    <ul>
      <li>Guide a team of designers while driving end-to-end design processes from concept to execution, ensuring products meet both high aesthetic standards and business objectives.</li>
      <li>Scale enterprise design systems and design token architecture across 5 Pan-African commodity trade infrastructure markets.</li>
    </ul>
  </div>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">Senior UX Designer — <span class="company-name">AFEX</span></span>
      <span class="period">Feb 2021 — Apr 2024</span>
    </div>
    <div class="location">Abuja, Nigeria</div>
    <ul>
      <li>Redesigned the user experience for the Exchange Communication Network (ECN) trading interface — the system backbone for ComX, Nigeria’s pioneer commodity trading platform.</li>
      <li>Streamlined order books, real-time trade matching, and settlement workflows, empowering tens of thousands of active traders.</li>
    </ul>
  </div>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">UI Designer / Frontend Developer — <span class="company-name">Yoke Solutions Limited</span></span>
      <span class="period">May 2019 — Jan 2021</span>
    </div>
    <div class="location">Lagos, Nigeria</div>
    <ul>
      <li>Designed intuitive user interfaces and developed responsive frontend web applications using HTML5, CSS3, JavaScript, Shadcn UI, and Tailwind CSS.</li>
      <li>Created interactive UI component libraries and high-fidelity motion prototypes.</li>
    </ul>
  </div>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">Graphic / UI Designer — <span class="company-name">Primaldux (Freelance)</span></span>
      <span class="period">Jul 2018 — Apr 2019</span>
    </div>
    <div class="location">Remote</div>
    <ul>
      <li>Crafted bespoke brand identities, visual design systems, and digital web interfaces for startup and client projects.</li>
    </ul>
  </div>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">IT Engineer — <span class="company-name">Stallion Group of Companies</span></span>
      <span class="period">Dec 2017 — Apr 2019</span>
    </div>
    <div class="location">Lagos, Nigeria</div>
    <ul>
      <li>Managed IT infrastructure, technical systems, network hardware, and system diagnostic operations.</li>
    </ul>
  </div>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">Freelance Graphic Designer — <span class="company-name">iTrain Skills Hub</span></span>
      <span class="period">Jan 2015 — Apr 2019</span>
    </div>
    <div class="location">Ilorin, Nigeria</div>
    <ul>
      <li>Designed brand collateral, print media, visual communications, and marketing publications.</li>
    </ul>
  </div>

  <h2>Education &amp; Academic Background</h2>
  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">Bachelor of Engineering (B.Eng.) in Computer Engineering</span>
      <span class="period">2010 — 2015</span>
    </div>
    <div class="location">Ladoke Akintola University of Technology · Grade: Second Class Upper Division</div>
  </div>

  <div class="exp-item">
    <div class="exp-header">
      <span class="job-title">Advance User Experience Training &amp; Product Experiments</span>
      <span class="period">Apr 2022 — May 2022</span>
    </div>
    <div class="location">The Fountain Institute · Grade: Certificate of Completion (Skills: Design Leadership, User Research)</div>
  </div>

  <h2>Licenses &amp; Certifications</h2>
  <div class="skills-grid" style="margin-bottom: 14px;">
    <div class="skill-category">
      <strong>IxDF — Interaction Design Foundation:</strong> Masterclass: Creating Complex Tables Users Love (2023), Membership Certification (2023)
    </div>
    <div class="skill-category">
      <strong>The Fountain Institute:</strong> Designing Product Experiments (Credential ID DPE-002, 2022)
    </div>
    <div class="skill-category">
      <strong>LinkedIn Learning:</strong> Hands-On Mobile Prototyping for UX, UX Foundations Prototyping, Style Guides (2018–2021)
    </div>
    <div class="skill-category">
      <strong>Pluralsight &amp; Sololearn:</strong> JavaScript Objects &amp; Prototypes (2018), UX Fundamentals (2018), HTML Certification (2017)
    </div>
    <div class="skill-category">
      <strong>Andela &amp; Coursera:</strong> Google Africa Scholarship Front End (2018), Jobberman Soft Skills Course (2021)
    </div>
    <div class="skill-category">
      <strong>ADPList &amp; Domestika:</strong> Mentorship Sessions (2024), Logo Design: Concept to Presentation (2020)
    </div>
  </div>

  <h2>Core Technical Skills &amp; Competencies</h2>
  <div class="skills-grid">
    <div class="skill-category">
      <strong>Design Engineering:</strong> Figma, Design Tokens, Radix UI, Shadcn UI, Tailwind CSS, Framer Motion, Micro-animations, WebGL/GLSL Shaders
    </div>
    <div class="skill-category">
      <strong>Frontend Code:</strong> HTML5, CSS3 (Vanilla &amp; Utility), JavaScript (ES6+), Web Audio API, Responsive Layout Systems
    </div>
    <div class="skill-category">
      <strong>Product Strategy:</strong> UX Research, Information Architecture, Trade Engine Systems, Prototyping, Cross-Functional Team Leadership
    </div>
    <div class="skill-category">
      <strong>Brand Architecture:</strong> Visual Identity Guidelines, Typography Systems, Print Collateral Design, Brand Strategy
    </div>
  </div>

  <script>
    window.onload = function() {
      window.print();
    }
  </script>
</body>
</html>
  `;

  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(cvHtml);
    printWindow.document.close();
  }
}
