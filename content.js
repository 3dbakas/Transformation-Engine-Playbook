/**
 * content.js — Transformation Engine™ Guide Content
 *
 * HOW TO UPDATE CONTENT:
 * ─────────────────────────────────────────────────────────────────
 * Each page is an object in the PAGES array with:
 *   id        — unique URL hash (e.g. "playbook")
 *   title     — page title shown in browser and heading
 *   section   — "strategy" | "guide" | "ref"
 *   desc      — short subtitle shown under the title
 *   html      — the page body HTML (write standard HTML tags)
 *
 * To add a new page: add a new object to PAGES and add a nav-item
 * in index.html pointing to it with data-page="your-id".
 *
 * Images: place PNG/JPG files in the images/ folder and reference
 * them as: images/imageN.png
 * ─────────────────────────────────────────────────────────────────
 */

window.PAGES = [

  // ──────────────────────────────────────────────────────
  // HOME
  // ──────────────────────────────────────────────────────
  {
    id: "home",
    title: "Transformation Engine™ Guide",
    section: "home",
    desc: "",
    html: `
      <div class="home-hero">
        <div class="hero-badge">Internal Use Only · Frost &amp; Sullivan</div>
        <h1>Transformation Engine™<br>Guide Center</h1>
        <p>Your complete reference for understanding and using the Transformation Engine™ platform — from strategy and concepts to step-by-step platform guides.</p>
      </div>

      <div class="toc-section-title">Strategy &amp; Concepts</div>
      <div class="toc-grid">
        <a class="toc-card" href="#playbook">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg></div>
          <div class="toc-card-body">
            <h3>The Playbook</h3>
            <p>Introduction to the Transformation Engine™ and its purpose</p>
          </div>
        </a>
        <a class="toc-card" href="#strategic-imperative">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg></div>
          <div class="toc-card-body">
            <h3>The Strategic Imperative</h3>
            <p>Why transformation is critical in the Intelligence Revolution era</p>
          </div>
        </a>
        <a class="toc-card" href="#growth-journey">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg></div>
          <div class="toc-card-body">
            <h3>Transformational Growth Journey</h3>
            <p>The end-to-end journey from Point A to exponential future</p>
          </div>
        </a>
        <a class="toc-card" href="#connected-ceo">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg></div>
          <div class="toc-card-body">
            <h3>Connected CEO™</h3>
            <p>CEO's top 10 perspectives for transformational growth</p>
          </div>
        </a>
        <a class="toc-card" href="#staab">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg></div>
          <div class="toc-card-body">
            <h3>Strategic Approach A to B (STAAB)</h3>
            <p>Translating vision into aspirational goals through six steps</p>
          </div>
        </a>
        <a class="toc-card" href="#staab-workshop">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg></div>
          <div class="toc-card-body">
            <h3>STAAB Workshop</h3>
            <p>Four-phase facilitated workshop for growth coaching</p>
          </div>
        </a>
        <a class="toc-card" href="#navigating">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg></div>
          <div class="toc-card-body">
            <h3>Navigating Transformation</h3>
            <p>How TE connects strategy and technology for growth velocity</p>
          </div>
        </a>
        <a class="toc-card" href="#two-playgrounds">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="12" y1="3" x2="12" y2="21"/></svg></div>
          <div class="toc-card-body">
            <h3>Two Playgrounds</h3>
            <p>Innovation vs Implementation — the two worlds of TE</p>
          </div>
        </a>
        <a class="toc-card" href="#players">
          <div class="toc-card-icon icon-strategy"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div>
          <div class="toc-card-body">
            <h3>TE Players</h3>
            <p>Roles: Growth Coach, Champion, and Expert</p>
          </div>
        </a>
      </div>

      <div class="toc-section-title">Platform Guides</div>
      <div class="toc-grid">
        <a class="toc-card" href="#platform-overview">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg></div>
          <div class="toc-card-body">
            <h3>Platform Overview &amp; Login</h3>
            <p>Accessing the platform and understanding the dashboard</p>
          </div>
        </a>
        <a class="toc-card" href="#most-important-goals">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg></div>
          <div class="toc-card-body">
            <h3>Most Important Goals</h3>
            <p>Setting company-level MIGs for the growth team</p>
          </div>
        </a>
        <a class="toc-card" href="#team-onboarding">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg></div>
          <div class="toc-card-body">
            <h3>Transformation Team Onboarding</h3>
            <p>How Growth Coaches and Champions are onboarded</p>
          </div>
        </a>
        <a class="toc-card" href="#transformation-target">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg></div>
          <div class="toc-card-body">
            <h3>Onboarding Transformation Target</h3>
            <p>Defining targets with owners, purpose, and timelines</p>
          </div>
        </a>
        <a class="toc-card" href="#growth-opportunities">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/></svg></div>
          <div class="toc-card-body">
            <h3>Growth Opportunities &amp; Milestones</h3>
            <p>Identifying, prioritizing, and onboarding GOs and milestones</p>
          </div>
        </a>
        <a class="toc-card" href="#transformation-team">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg></div>
          <div class="toc-card-body">
            <h3>Transformation Team</h3>
            <p>Creating cross-functional teams and assigning team goals</p>
          </div>
        </a>
        <a class="toc-card" href="#acceleration-meeting">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>
          <div class="toc-card-body">
            <h3>Acceleration Meeting</h3>
            <p>Running weekly team meetings to drive accountability</p>
          </div>
        </a>
        <a class="toc-card" href="#activity-planning">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
          <div class="toc-card-body">
            <h3>Activity Planning Workshop</h3>
            <p>Setting 3–6 months of strategic work ahead</p>
          </div>
        </a>
        <a class="toc-card" href="#strategic-planning">
          <div class="toc-card-icon icon-guide"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg></div>
          <div class="toc-card-body">
            <h3>Strategic Planning Workshop</h3>
            <p>Tracking each transformation target with cross-functional plans</p>
          </div>
        </a>
      </div>

      <div class="toc-section-title">Reference</div>
      <div class="toc-grid">
        <a class="toc-card" href="#terminologies">
          <div class="toc-card-icon icon-ref"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg></div>
          <div class="toc-card-body">
            <h3>Terminologies &amp; Definitions</h3>
            <p>Glossary of all key terms, roles, and structures</p>
          </div>
        </a>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // THE PLAYBOOK
  // ──────────────────────────────────────────────────────
  {
    id: "playbook",
    title: "The Playbook: Transformation Engine™",
    section: "strategy",
    desc: "Introduction to the Transformation Engine™ and its core purpose.",
    html: `
      <div class="content-body">
        <p>The global economy is undergoing a fundamental reset.</p>

        <p>The <strong>Intelligence Revolution</strong> is the convergence of <strong>human intelligence, digital intelligence, and artificial intelligence (HiDiAi)</strong> which is reshaping industries, compressing competitive advantage, and redefining what it takes to lead and grow. In this environment, the greatest risk facing organizations is not lack of strategy, but the inability to implement transformation at speed and scale.</p>

        <p>This playbook addresses that challenge directly.</p>

        <div class="callout callout-info">
          <strong>Purpose of this Playbook</strong><br>
          The Transformation Engine™ Playbook provides a clear, disciplined approach on converting Aspirational Ideal into measurable outcomes. It connects innovation to implementation by aligning leadership priorities, accountable teams, and a rigorous cadence for delivery.
        </div>

        <p>By integrating Innovation and Implementation, and by embedding ownership, transparency, and acceleration into the way work gets done, this playbook establishes transformation as a <strong>repeatable discipline</strong>, not a one-time initiative.</p>

        <div class="callout callout-warn">
          This Playbook is designed for internal use by Frost &amp; Sullivan only.
        </div>

        <h2>What You Will Find in this Guide</h2>
        <p>This guide covers everything you need to understand and use the Transformation Engine™ platform effectively:</p>
        <ul>
          <li><strong>Strategy sections</strong> — The underlying framework, philosophy, and methodology behind TE</li>
          <li><strong>Platform guides</strong> — Step-by-step instructions for using each part of the software</li>
          <li><strong>Terminologies</strong> — A full glossary of key terms and definitions</li>
        </ul>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Transformation Engine™ — Introduction Video</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // STRATEGIC IMPERATIVE
  // ──────────────────────────────────────────────────────
  {
    id: "strategic-imperative",
    title: "The Strategic Imperative",
    section: "strategy",
    desc: "Why transformation is critical in the era of the Intelligence Revolution.",
    html: `
      <div class="content-body">
        <div class="callout callout-tip">
          <strong>67% of Transformations fail</strong> on realizing value during Implementation.
        </div>

        <p>The Global Economy is entering what Frost &amp; Sullivan defines as the new Era of Revolution called the <strong>Intelligence Revolution</strong> — a convergence of Human Intelligence + Digital Intelligence + Artificial Intelligence (HiDiAi) redefining how value is created, captured and implemented, making continuous transformation and adoption the new norm.</p>

        <div class="screenshot-wrap">
          <img src="images/image3.png" alt="Strategic Imperatives diagram" />
          <div class="screenshot-caption">Strategic Imperative: The Intelligence Revolution framework</div>
        </div>

        <h2>Top 10 Strategic Imperatives</h2>
        <p>The following imperatives are driving the need for transformation across organizations:</p>

        <table>
          <thead>
            <tr><th>#</th><th>SI Perspective</th><th>SI Description</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Intelligence Revolution</strong></td><td>A Super-Tsunami reshaping every industry</td></tr>
            <tr><td>2</td><td><strong>Growth Velocity</strong></td><td>The Fastest and Most Visionary Companies will survive</td></tr>
            <tr><td>3</td><td><strong>HiDiAi</strong></td><td>The Labor Component will be fundamentally transformed</td></tr>
            <tr><td>4</td><td><strong>Geopolitical Chaos</strong></td><td>Globalization is redefining branding and competitive dominance</td></tr>
            <tr><td>5</td><td><strong>Connected CEO</strong></td><td>AI, Big Data, and Robotics are transforming every process step</td></tr>
            <tr><td>6</td><td><strong>Innovative Business Models</strong></td><td>Shapes the future economy</td></tr>
            <tr><td>7</td><td><strong>Megatrends</strong></td><td>Are reshaping transformational growth strategies</td></tr>
            <tr><td>8</td><td><strong>Internal Challenges</strong></td><td>The greatest threat is internal</td></tr>
            <tr><td>9</td><td><strong>Strategy Implementation</strong></td><td>Achieves a 90% failure rate historically</td></tr>
            <tr><td>10</td><td><strong>Transformational Leadership</strong></td><td>Corporate leadership teams are obsolete in transformational environments</td></tr>
          </tbody>
        </table>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Strategic Imperative Overview</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // TRANSFORMATIONAL GROWTH JOURNEY
  // ──────────────────────────────────────────────────────
  {
    id: "growth-journey",
    title: "Transformational Growth Journey",
    section: "strategy",
    desc: "The structured end-to-end journey from current state to exponential future.",
    html: `
      <div class="content-body">
        <p>The <strong>Transformational Growth Journey</strong> is the structured, end-to-end enterprise journey through which an organization systematically transforms from its current state (Point A) to its exponential future (Point B) by identifying, prioritizing, and implementing growth opportunities integrating the Strategic Approach of <strong>Growth Pipeline Engine</strong> using the <strong>Transformation Engine™</strong> as the system of implementation achieving <strong>Transformational Growth</strong>.</p>

        <div class="screenshot-wrap">
          <img src="images/image4.png" alt="Growth Pipeline Engine diagram" />
          <div class="screenshot-caption">Growth Pipeline Engine — the strategic framework</div>
        </div>

        <h2>The Seven Gates</h2>
        <p>Transformational Growth Journey goes through <strong>Seven Gates</strong> where each gate provides growth opportunity to the Growth Pipeline Engine.</p>

        <div class="screenshot-wrap">
          <img src="images/image5.png" alt="Seven Gates of Transformational Growth Journey" />
          <div class="screenshot-caption">The Seven Gates framework</div>
        </div>

        <h2>Growth Pipeline Engine™</h2>
        <p>The Growth Pipeline Engine™ continuously monitors, evaluates and implements Growth Opportunity through a proven framework to power Transformational Growth.</p>

        <div class="screenshot-wrap">
          <img src="images/image6.png" alt="Growth Pipeline Engine framework" />
          <div class="screenshot-caption">Growth Pipeline Engine — continuous monitoring and implementation</div>
        </div>

        <p>Transformational Growth is achieved by identifying, prioritizing and implementing the growth opportunities accelerating the company towards exponential future.</p>

        <div class="screenshot-wrap">
          <img src="images/image7.png" alt="Transformational Growth framework" />
          <div class="screenshot-caption">The Transformational Growth framework overview</div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Transformational Growth Journey — Walkthrough</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // CONNECTED CEO
  // ──────────────────────────────────────────────────────
  {
    id: "connected-ceo",
    title: "Connected CEO™",
    section: "strategy",
    desc: "How CEOs survive and thrive transformation through Super Zoom from vision to impact.",
    html: `
      <div class="content-body">
        <div class="callout callout-tip">
          <strong>89% of CEOs'</strong> growth teams lack real-time decision data.
        </div>

        <p>Connected CEO survives &amp; thrives the coming transformation through <strong>Super Zoom</strong> — from vision (30,000 feet) to impact (1 foot) in seconds — accelerating the Transformational Growth.</p>

        <h2>CEO's Top 10 Perspectives for Transformational Growth Journey</h2>

        <table>
          <thead>
            <tr><th>#</th><th>Perspective</th><th>Description</th></tr>
          </thead>
          <tbody>
            <tr><td>1</td><td><strong>Growth Opportunities</strong></td><td>Transform Chaos into a Prioritized Pipeline</td></tr>
            <tr><td>2</td><td><strong>Inclusive vs. Exclusive</strong></td><td>Integration, Collaboration and Empowerment as One Team</td></tr>
            <tr><td>3</td><td><strong>Telling Your Story</strong></td><td>Inspiration, Motivation and Clarity</td></tr>
            <tr><td>4</td><td><strong>Growth Coach vs. Executive Leader</strong></td><td>Olympics, Best Practices and Win as a Team</td></tr>
            <tr><td>5</td><td><strong>Innovation Benchmark</strong></td><td>Visionary, Aspirational and Most Important Goals driving Transformational Growth</td></tr>
            <tr><td>6</td><td><strong>Best Practice Implementation</strong></td><td>Olympic Level Benchmarks</td></tr>
            <tr><td>7</td><td><strong>Acceleration Meeting vs. Corporate Meetings</strong></td><td>Faster Than Toughest Competitor and Commitment Driven</td></tr>
            <tr><td>8</td><td><strong>Faster Than Toughest Competitor</strong></td><td>Condition to Survive &amp; Thrive</td></tr>
            <tr><td>9</td><td><strong>Connected CEO</strong></td><td>Intelligence Revolution CEO vs. Industrial Revolution CEO</td></tr>
            <tr><td>10</td><td><strong>The Super Zoom</strong></td><td>From Vision (30k feet) to Impact (1 foot) in seconds</td></tr>
          </tbody>
        </table>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Connected CEO™ Framework</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // STAAB
  // ──────────────────────────────────────────────────────
  {
    id: "staab",
    title: "Strategic Approach A to B (STAAB): Exponential Future",
    section: "strategy",
    desc: "Translating vision into aspirational goals via a six-step structured framework.",
    html: `
      <div class="content-body">
        <p><strong>Strategic Approach A to B</strong> translates Vision into Aspirational Goal paving a path to survive &amp; thrive the coming transformation from Current State of business Today (Point A) to Future State of Exponential Future (Point B).</p>

        <div class="screenshot-wrap">
          <img src="images/image8.png" alt="STAAB diagram" />
          <div class="screenshot-caption">STAAB — Strategic Approach A to B framework</div>
        </div>

        <p>Frost &amp; Sullivan has defined the Exponential Future and outlined the Strategic Approach A to B.</p>

        <div class="screenshot-wrap">
          <img src="images/image9.png" alt="STAAB Exponential Future" />
          <div class="screenshot-caption">Frost &amp; Sullivan's definition of Exponential Future</div>
        </div>

        <div class="callout callout-info">
          Each Transformation Target owner needs to define the Strategic Approach A to B with an aspirational goal.
        </div>

        <h2>The STAAB 6 Framework</h2>
        <p>To achieve the STAAB, organizations follow the <strong>Strategic Approach A to B Framework (STAAB6)</strong> — a structured six-step approach to transformation from Current State (A) to Future State (B).</p>

        <div class="screenshot-wrap">
          <img src="images/image10.png" alt="STAAB6 Framework" />
          <div class="screenshot-caption">STAAB6 — six steps from A to B</div>
        </div>

        <div class="steps">
          <div class="step-item">
            <div class="step-num">1</div>
            <div class="step-body">
              <strong>Strategic Approach A to B (STAAB)</strong>
              <p>STAAB is an Aspirational goal triggered by the coming transformation that forces organizations to define their Exponential Future.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">2</div>
            <div class="step-body">
              <strong>Story Board</strong>
              <p>Storyboarding the Strategic Approach A → B is a structured visual and narrative process that defines how an organization moves from its current state (Point A) to its exponential future (Point B), translating strategic intent into a sequenced, implementation-ready transformation path anchored on strategic imperatives and operationalized through the Transformation Engine.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">3</div>
            <div class="step-body">
              <strong>Business Plan</strong>
              <p>The Transformation Business Plan outlines what it takes to achieve the Story Board and what shall be the impact. It should be a step business plan where an activity within the business plan drives the next step of operations attached to KPIs.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">4</div>
            <div class="step-body">
              <strong>Process Mapping</strong>
              <p>The detailed outlining of how the business plan shall be achieved through a structured workflow of input-process-output for each process aligned with the KPIs of the business plan.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">5</div>
            <div class="step-body">
              <strong>Olympics</strong>
              <p>Implementation of the business plan through the outlined process map incorporating best practices.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">6</div>
            <div class="step-body">
              <strong>Dashboard</strong>
              <p>Monitoring &amp; Evaluation of the Transformation, ensuring implementation, impact, KPI and accountability are visible in real time accelerating the implementation of Transformation.</p>
            </div>
          </div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>STAAB Framework Deep Dive</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // STAAB WORKSHOP
  // ──────────────────────────────────────────────────────
  {
    id: "staab-workshop",
    title: "Strategic Approach A to B Workshop",
    section: "strategy",
    desc: "A facilitated four-phase workshop from CEO's Growth Assessment to best practice implementation.",
    html: `
      <div class="content-body">
        <p>The STAAB Workshop is a facilitated four-phase workshop starting from CEO's Growth Assessment to best practice implementation. Through a growth coaching approach, transformation leaders implement the transformation adopting best practices and perform at Olympics level.</p>

        <div class="screenshot-wrap">
          <img src="images/image11.png" alt="STAAB Workshop diagram" />
          <div class="screenshot-caption">STAAB Workshop — four structured phases</div>
        </div>

        <h2>The Four Workshops</h2>

        <div class="steps">
          <div class="step-item">
            <div class="step-num">1</div>
            <div class="step-body">
              <strong>CEO's Growth Assessment</strong>
              <p>Defines the current state of the organization and captures the desired future state. The outcome is the Strategic Approach for the organization. This assessment is conducted with the CEO.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">2</div>
            <div class="step-body">
              <strong>Transformation Workshop</strong>
              <p>Foundational to any transforming organization — two levels:</p>
              <ul>
                <li><strong>Level 1 — CEO &amp; CEO's Growth Team:</strong> Conducted with CEO and CEO's growth team defining the company's Most Important Goals along with Transformation Targets, where Growth Coaches and Growth Champions are identified to lead each transformation target.</li>
                <li><strong>Level 2 — Transformation Target Growth Coaches &amp; Champions:</strong> Target-focused workshop where Growth Coach and Champion work through aligning the MIG, defining the Transformation Target, and introducing STAAB 6 as a growth opportunity. Transformation Engine is introduced as the system to implement transformation.</li>
              </ul>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">3</div>
            <div class="step-body">
              <strong>Strategic Approach Workshop</strong>
              <p>STAAB 6 deep dive conducted for each step where Growth Coaches and Champions lead implementation of the growth opportunity. Prioritization of growth opportunities is aligned. Transformation Engine is introduced as the system to implement transformation. Each Growth Opportunity shall have an Owner identified who will lead and define Purpose, objectives, milestones, and form a Transformation Team.</p>
            </div>
          </div>
          <div class="step-item">
            <div class="step-num">4</div>
            <div class="step-body">
              <strong>Best Practice Implementation Workshop</strong>
              <p>The Transformation Team implements Growth Opportunities, forming a team to implement milestones by joining relative transformation targets and/or growth opportunities. Each team has a defined goal. The team achieves milestones by planning and performing specific activities owned by a team member and committed to within a committed time frame. This prepares the team to initiate weekly acceleration meetings.</p>
            </div>
          </div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>STAAB Workshop Guide</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // NAVIGATING TRANSFORMATION
  // ──────────────────────────────────────────────────────
  {
    id: "navigating",
    title: "Transformation Engine™: Navigating Transformation",
    section: "strategy",
    desc: "How TE connects strategy and technology to drive Growth Velocity.",
    html: `
      <div class="content-body">
        <p>The Transformation Engine™ is the platform to accelerate the Transformational Growth Journey. It connects aspirational ideal to specific activities that need to be performed through a transformation team to achieve transformational growth.</p>

        <p>Transformation Engine is a collaboration between <strong>strategy (Methodology)</strong> and <strong>technology (Platform)</strong> driving Growth Velocity.</p>

        <div class="screenshot-wrap">
          <img src="images/image12.png" alt="Transformation Engine platform diagram" />
          <div class="screenshot-caption">Transformation Engine™ — Strategy meets Technology</div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Navigating the Transformation Engine™</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // TWO PLAYGROUNDS
  // ──────────────────────────────────────────────────────
  {
    id: "two-playgrounds",
    title: "Two Playgrounds of Transformation Engine™",
    section: "strategy",
    desc: "The Innovation and Implementation worlds — and how they bridge together.",
    html: `
      <div class="content-body">
        <div class="screenshot-wrap">
          <img src="images/image13.png" alt="Two Playgrounds diagram" />
          <div class="screenshot-caption">Innovation vs Implementation — the two playgrounds of TE™</div>
        </div>

        <h2>Innovation</h2>
        <p>A strategic approach towards transformational growth journey starts by identifying the Company-level Most Important Goals and Transformation Targets. Each Transformation Target is supported by innovative Growth Opportunities. Each Growth Opportunity is segregated into achievable short-term milestones. The strategic approach of Innovation provides <strong>strategic direction</strong> to the transformational growth.</p>

        <h2>Implementation</h2>
        <p>First you would need to form a transformation team, which is identified by Growth Champions. Each team also needs to define the Team Goal. Each team needs to <strong>join Transformation Target and/or Growth Opportunities</strong> — this is the bridge connecting the Innovation and Implementation worlds.</p>

        <p>Then each team strategically plans activities under each milestone mapped through the Transformation Target and/or Growth Opportunities. The transformation team members implement the strategic direction by completing assigned activities and conducting a weekly acceleration meeting.</p>

        <div class="callout callout-info">
          It is imperative that the required data is completed and aligned with Purpose, Objective, time and money. It is recommended to fill historical and target data as well, which allows actual data to be monitored and evaluated continuously.
        </div>

        <div class="callout callout-tip">
          The key to success of Transformation Excellence is the art of conducting the <strong>Acceleration Meeting</strong> that drives the Transformational Growth Journey forward every week.
        </div>

        <h2>Corporate Meeting vs. Acceleration Meeting</h2>
        <table>
          <thead>
            <tr><th>Category</th><th>Corporate Meeting</th><th>Acceleration Meeting</th></tr>
          </thead>
          <tbody>
            <tr><td><strong>Agenda</strong></td><td>Random / Open</td><td>Prioritized Growth Opportunities</td></tr>
            <tr><td><strong>Cost of Slow</strong></td><td>Unknown</td><td>Known</td></tr>
            <tr><td><strong>Questioning</strong></td><td>Give me an update? When will we get it done?</td><td>What is slowing us down? How can we accelerate?</td></tr>
            <tr><td><strong>Speed</strong></td><td>Constant</td><td>Accelerating</td></tr>
            <tr><td><strong>Team</strong></td><td>Individualistic</td><td>Collaborative</td></tr>
            <tr><td><strong>Hierarchy</strong></td><td>Exclusive</td><td>Inclusive</td></tr>
            <tr><td><strong>Commitment</strong></td><td>Weak</td><td>Driven</td></tr>
            <tr><td><strong>Simplicity</strong></td><td>Confusion</td><td>Clarity</td></tr>
            <tr><td><strong>Culture</strong></td><td>Rigid</td><td>Agile</td></tr>
            <tr><td><strong>Scorecard</strong></td><td>No</td><td>Yes</td></tr>
            <tr><td><strong>Financial Connection</strong></td><td>Not Measured</td><td>Measurable</td></tr>
            <tr><td><strong>Reward</strong></td><td>No recognition</td><td>Recognition</td></tr>
          </tbody>
        </table>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Innovation &amp; Implementation Playgrounds</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // PLAYERS
  // ──────────────────────────────────────────────────────
  {
    id: "players",
    title: "Transformation Engine™ Players",
    section: "strategy",
    desc: "The three key roles in the Transformation Engine™ ecosystem.",
    html: `
      <div class="content-body">
        <p>Three distinct roles drive the Transformation Engine™ forward. Each role has a specific scope of ownership, accountability, and action.</p>

        <h2>Transformational Growth Coach</h2>
        <p><em>Transformation Target Owner · Strategic Approach A to B · Innovative Growth Opportunities</em></p>
        <p>The Transformational Growth Coach owns the Transformation Target and ensures the organization moves decisively from Point A to Point B by creating clarity, building the right team, and inspiring sustained transformation momentum.</p>

        <h2>Transformational Growth Champion</h2>
        <p><em>Growth Opportunity Owner · Acceleration Driver · Implementation Leader</em></p>
        <p>The Transformational Growth Champion leads the implementation of the Transformation Target by identifying, prioritizing, implementing, and delivering Growth Opportunities through team building, acceleration meetings, and the operationalization of strategy into transformational growth. There are two aspects:</p>
        <ul>
          <li>Transformational Growth Champion <strong>co-owning</strong> the Transformation Target with the Growth Coach and driving accelerated implementation</li>
          <li>Transformational Growth Champion <strong>owning a Growth Opportunity</strong></li>
        </ul>

        <h2>Transformational Growth Expert</h2>
        <p><em>Activity Owner · Implementation Specialist · Domain Accelerator</em></p>
        <p>The Transformational Growth Expert plans, owns, and implements the assigned activities that contribute to milestones and Growth Opportunities. The role commits to delivery, applies domain expertise to accelerate implementation, and reports progress through acceleration meetings to ensure activities are completed to achieve transformational growth.</p>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Understanding TE Player Roles</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // PLATFORM OVERVIEW
  // ──────────────────────────────────────────────────────
  {
    id: "platform-overview",
    title: "Transformation Engine™: The Platform",
    section: "guide",
    desc: "Accessing the platform, logging in, and understanding the dashboard.",
    html: `
      <div class="content-body">
        <p>The Transformation Engine™ platform is the tool to strategically integrate Innovation with Implementation — accelerating the Transformational Growth Journey.</p>

        <h2>Logging In</h2>
        <p>Navigate to the Transformation Engine™ at: <a href="https://engine.frost.com" target="_blank">https://engine.frost.com</a></p>

        <p>The log-in is integrated with <strong>Single Sign-On (SSO)</strong> of the organization. This may differ based on any organization policy.</p>

        <div class="screenshot-wrap">
          <img src="images/image14.png" alt="Transformation Engine login screen" />
          <div class="screenshot-caption">Login screen — use your Frost &amp; Sullivan SSO credentials</div>
        </div>

        <h2>The Dashboard</h2>
        <p>Once you log in, the landing page is the <strong>strategic plan dashboard</strong> showing Most Important Goals and related Transformation Targets.</p>

        <div class="screenshot-wrap">
          <img src="images/image15.png" alt="Strategic plan dashboard" />
          <div class="screenshot-caption">Landing page — Strategic Plan Dashboard with MIGs and Transformation Targets</div>
        </div>

        <div class="callout callout-info">
          The dashboard gives you a complete overview of your organization's strategic direction. From here you can navigate into individual Transformation Targets, Growth Opportunities, and your team's activities.
        </div>

        <h2>Platform Navigation Overview</h2>
        <p>The platform is structured around the <strong>Strategic Innovation world</strong>, where you define:</p>
        <ul>
          <li>Company-level <strong>Most Important Goals (MIGs)</strong></li>
          <li><strong>Transformation Targets</strong> — what needs to transform</li>
          <li><strong>Growth Opportunities</strong> — actionable opportunities within each target</li>
          <li><strong>Milestones</strong> — checkpoints that confirm progress</li>
        </ul>
        <p>This provides the strategic direction for the transformational growth journey.</p>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Platform Overview &amp; Navigation Tour</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // MOST IMPORTANT GOALS
  // ──────────────────────────────────────────────────────
  {
    id: "most-important-goals",
    title: "Most Important Goals (MIGs)",
    section: "guide",
    desc: "Setting and managing company-level strategic goals for the growth team.",
    html: `
      <div class="content-body">
        <p>Company <strong>Most Important Goals (MIGs)</strong> are outlined by the Corporate Management of the company. This is the goal of the CEO's growth team, where the Transformation Team is formed to drive the transformation of the company.</p>

        <div class="callout callout-info">
          MIGs represent the company's most critical strategic outcomes — they are the north star that every Transformation Target and Growth Opportunity must connect back to.
        </div>

        <h2>Who Sets MIGs?</h2>
        <p>MIGs are set by the <strong>Corporate Management team</strong> (CEO and CEO's growth team) during the Transformation Workshop. They define the company's strategic outcomes to survive and thrive the coming transformation.</p>

        <h2>How MIGs Connect to Everything Else</h2>
        <ul>
          <li>Each <strong>Transformation Target</strong> must be aligned to at least one MIG</li>
          <li>Each <strong>Transformation Team</strong> sets team goals aligned to MIGs</li>
          <li>Every <strong>Growth Opportunity</strong> must ultimately contribute toward a MIG</li>
        </ul>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Most Important Goals — Setup &amp; Management</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // TEAM ONBOARDING
  // ──────────────────────────────────────────────────────
  {
    id: "team-onboarding",
    title: "Transformation Team Onboarding",
    section: "guide",
    desc: "How Growth Coaches and Champions are onboarded and assigned to transformation targets.",
    html: `
      <div class="content-body">
        <p>Growth Coaches and Growth Champions are onboarded by the <strong>Transformation Office</strong>, where the transformation targets are assigned to the Growth Coaches &amp; Champions.</p>

        <div class="callout callout-info">
          Onboarding is managed centrally by the Transformation Office. If you need to be onboarded or have a team member onboarded, contact your Transformation Office administrator.
        </div>

        <h2>Roles in Onboarding</h2>
        <ul>
          <li><strong>Growth Coach</strong> — Owns the Transformation Target; assigned by the Transformation Office</li>
          <li><strong>Growth Champion</strong> — Leads Growth Opportunity implementation; assigned by the Transformation Office alongside the Growth Coach</li>
          <li><strong>Transformational Growth Expert</strong> — Added to Transformation Teams by Growth Champions</li>
        </ul>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Team Onboarding Process</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // TRANSFORMATION TARGET
  // ──────────────────────────────────────────────────────
  {
    id: "transformation-target",
    title: "Onboarding a Transformation Target",
    section: "guide",
    desc: "How to define and configure a Transformation Target with owner, purpose, and milestones.",
    html: `
      <div class="content-body">
        <p>Growth Coaches and Growth Champions initiate defining the Transformation Target by assigning owner, Purpose, Objectives, Impact (Revenue/Profit), supporting goal (one most important goal), timeline along with Milestones.</p>

        <div class="screenshot-wrap">
          <img src="images/image16.png" alt="Onboarding a Transformation Target" />
          <div class="screenshot-caption">Transformation Target — onboarding form with required fields</div>
        </div>

        <h2>Required Fields</h2>
        <ul>
          <li><strong>Owner</strong> — Person responsible for the Transformation Target</li>
          <li><strong>Purpose</strong> — Why this target exists and what it aims to achieve</li>
          <li><strong>Objectives</strong> — Specific, measurable outcomes to be delivered</li>
          <li><strong>Impact</strong> — Expected Revenue and/or Profit impact</li>
          <li><strong>Supporting Goal</strong> — The Most Important Goal this target supports (one MIG)</li>
          <li><strong>Timeline</strong> — Start and end date for the transformation target</li>
          <li><strong>Milestones</strong> — Key checkpoints that confirm progress</li>
        </ul>

        <div class="callout callout-tip">
          Be specific and measurable when defining Purpose and Objectives. Use the AI growth coach assistant within the platform to help define these if needed.
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Onboarding a Transformation Target — Step by Step</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // GROWTH OPPORTUNITIES & MILESTONES
  // ──────────────────────────────────────────────────────
  {
    id: "growth-opportunities",
    title: "Onboarding Growth Opportunities & Milestones",
    section: "guide",
    desc: "Identifying, prioritizing, and onboarding Growth Opportunities and Milestones into the platform.",
    html: `
      <div class="content-body">
        <p>The Growth Champion drives the implementation of the Transformation Target by identifying, prioritizing, and implementing innovative Growth Opportunities.</p>

        <h2>Growth Opportunity Prioritization</h2>
        <p>The Growth Opportunity prioritization matrix outlines criteria for prioritization. Level 2 &amp; 3 are recorded as Growth Opportunity Pipeline within the transformation target.</p>

        <div class="screenshot-wrap">
          <img src="images/image17.png" alt="Growth Opportunity prioritization matrix" />
          <div class="screenshot-caption">Prioritization matrix — use this to determine which GOs to focus on first</div>
        </div>

        <h2>Onboarding a Growth Opportunity</h2>
        <p>Each Growth Opportunity is onboarded with required details:</p>
        <ul>
          <li><strong>Owner</strong> — assigned person responsible</li>
          <li><strong>Purpose &amp; Objective</strong> — there is an AI growth coach that assists with defining purpose</li>
          <li><strong>Timeline</strong> — start and end date</li>
          <li><strong>Impact</strong> — Revenue and/or Profit impact</li>
        </ul>

        <div class="screenshot-wrap">
          <img src="images/image18.png" alt="Growth Opportunity onboarding screen" />
          <div class="screenshot-caption">Growth Opportunity — onboarding form</div>
        </div>

        <div class="screenshot-wrap">
          <img src="images/image19.png" alt="Growth Opportunity details screen" />
          <div class="screenshot-caption">Growth Opportunity — filling in details and impact</div>
        </div>

        <h2>Creating Milestones</h2>
        <p>For each Growth Opportunity, at least one Milestone must be created. The AI growth coach can help you plan milestones efficiently through prompting and understanding the context of the Growth Opportunity.</p>

        <p>Each milestone requires:</p>
        <ul>
          <li><strong>Title</strong></li>
          <li><strong>Definition of Done</strong> — clear criteria for completion</li>
          <li><strong>Owner</strong></li>
          <li><strong>Deadline</strong></li>
        </ul>

        <div class="screenshot-wrap">
          <img src="images/image20.png" alt="Creating a milestone" />
          <div class="screenshot-caption">Creating a Milestone — required fields</div>
        </div>

        <div class="screenshot-wrap">
          <img src="images/image21.png" alt="Milestone with AI assistance" />
          <div class="screenshot-caption">AI Growth Coach assists with milestone planning</div>
        </div>

        <h2>Creating Activities</h2>
        <p>If the activities for milestones are known in advance, activities can be created. However, it is <strong>not advised</strong> to initiate with activities in the strategic Innovation world of Transformation Engine™.</p>

        <div class="callout callout-warn">
          Before onboarding an activity, a transformation team must join the Growth Opportunity. Only then can activities be created and assigned to a specific Transformational Growth Expert. It is recommended that activities are created within each milestone.
        </div>

        <div class="screenshot-wrap">
          <img src="images/image22.png" alt="Creating an activity" />
          <div class="screenshot-caption">Creating an Activity within a Milestone</div>
        </div>

        <div class="screenshot-wrap">
          <img src="images/image23.png" alt="Activity details" />
          <div class="screenshot-caption">Activity — filling in required details</div>
        </div>

        <div class="screenshot-wrap">
          <img src="images/image24.png" alt="Activity assignment" />
          <div class="screenshot-caption">Assigning an activity to a Transformational Growth Expert</div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Growth Opportunities &amp; Milestones — Complete Walkthrough</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // TRANSFORMATION TEAM
  // ──────────────────────────────────────────────────────
  {
    id: "transformation-team",
    title: "Transformation Team",
    section: "guide",
    desc: "Creating and managing cross-functional teams to deliver transformation targets.",
    html: `
      <div class="content-body">
        <p>A Transformation Team is a cross-functional implementation team formed to achieve a specific Transformation Target by converting prioritized Growth Opportunities (GOs) into milestones, activities, and measurable outcomes aligned to the organization's Most Important Goals (MIGs).</p>

        <div class="screenshot-wrap">
          <img src="images/image25.png" alt="Transformation Team overview" />
          <div class="screenshot-caption">Transformation Team — overview screen</div>
        </div>

        <h2>Creating a Transformation Team</h2>
        <p>A transformation team focused on a specific outcome is created by the <strong>Administrator</strong>. There can be multi-layer focused teams, which can include cross-functional team members contributing towards a common goal.</p>

        <div class="screenshot-wrap">
          <img src="images/image26.png" alt="Creating a Transformation Team" />
          <div class="screenshot-caption">Creating a new Transformation Team</div>
        </div>

        <h2>Adding Team Members</h2>
        <p>Once the Transformation Team is created, Transformational Growth Experts need to be added to the team.</p>

        <div class="screenshot-wrap">
          <img src="images/image27.png" alt="Adding team members" />
          <div class="screenshot-caption">Adding Transformational Growth Experts to the team</div>
        </div>

        <h2>Defining Team Goals</h2>
        <p>Each Transformation Team needs to have defined <strong>Transformation Team Goals</strong>, which can be aligned with Most Important Goals or any other Transformation Team goals.</p>

        <div class="screenshot-wrap">
          <img src="images/image28.png" alt="Team goals" />
          <div class="screenshot-caption">Setting Transformation Team Goals</div>
        </div>

        <div class="screenshot-wrap">
          <img src="images/image29.png" alt="Team goals aligned" />
          <div class="screenshot-caption">Team Goals aligned with MIGs</div>
        </div>

        <h2>Joining Transformation Targets &amp; Growth Opportunities</h2>
        <p>The Transformation Team must <strong>join Transformation Target and/or Growth Opportunity</strong> to contribute through activities. A Transformation Team may join multiple Transformation Targets and/or Growth Opportunities.</p>

        <div class="callout callout-info">
          Once the Transformation Team joins a Transformation Target and/or Growth Opportunity, the milestones aligned with the respective target/opportunity are automatically integrated with the team.
        </div>

        <div class="screenshot-wrap">
          <img src="images/image30.png" alt="Joining a Transformation Target" />
          <div class="screenshot-caption">Team joining a Transformation Target or Growth Opportunity</div>
        </div>

        <h2>Planning &amp; Completing Activities</h2>
        <p>The Transformation Team is responsible for planning, creating, committing, and completing activities aligned to each milestone.</p>

        <div class="screenshot-wrap">
          <img src="images/image31.png" alt="Activity planning" />
          <div class="screenshot-caption">Planning activities within milestones</div>
        </div>

        <div class="screenshot-wrap">
          <img src="images/image32.png" alt="Activity completion" />
          <div class="screenshot-caption">Completing and tracking activities</div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Building &amp; Managing Your Transformation Team</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // ACCELERATION MEETING
  // ──────────────────────────────────────────────────────
  {
    id: "acceleration-meeting",
    title: "Acceleration Meeting",
    section: "guide",
    desc: "Running the weekly team meeting that drives accountability and accelerates implementation.",
    html: `
      <div class="content-body">
        <p>The Acceleration Meeting in Transformation Engine™ strengthens the transformation team's accountability, helps them stay on track, and simplifies the process of reviewing and planning activities. It also helps identify gaps in the plan so action can be taken in an accelerated manner.</p>

        <div class="callout callout-tip">
          Acceleration meetings are conducted weekly by each team. Unlike traditional status meetings, Acceleration Meetings exist to <strong>accelerate progress</strong>, not just report on it. The meeting ends when the agenda is completed!
        </div>

        <h2>Starting an Acceleration Meeting</h2>
        <p>Go into your team and click <strong>Start Acceleration Meeting</strong>.</p>

        <div class="screenshot-wrap">
          <img src="images/image28.png" alt="Start Acceleration Meeting" />
          <div class="screenshot-caption">Click "Start Acceleration Meeting" from the team view</div>
        </div>

        <h2>Meeting Sections</h2>

        <h3>1. Achievements</h3>
        <p>This section shows all completed Growth Opportunities, milestones, and activities from the past week that the team is responsible for. There is also a <strong>Company View</strong> which shows company-wide achievements to explore completed initiatives and milestones across the whole organization.</p>
        <p>After reviewing achievements for the week, click <strong>Next</strong> to continue.</p>

        <div class="screenshot-wrap">
          <img src="images/image33.png" alt="Achievements section" />
          <div class="screenshot-caption">Achievements — review completions from the past week</div>
        </div>

        <h3>2. Transformation Target Overview</h3>
        <p>A snapshot of all Transformation Targets and Growth Opportunities the transformation team is connected to, including upcoming milestones and activities across the organization.</p>
        <p>Review the team's strategic focus areas and stay ahead of deadlines. Calibrate any gaps identified by adding new activities, joining new Transformation Targets or Growth Opportunities, or leaving those that are no longer relevant. Once the overview is completed, click <strong>Next</strong>.</p>

        <div class="screenshot-wrap">
          <img src="images/image34.png" alt="Transformation Target Overview" />
          <div class="screenshot-caption">Target Overview — upcoming milestones and activities snapshot</div>
        </div>

        <h3>3. Commitment</h3>
        <p>A streamlined view of all activities, sortable by deadline or owner. This section accelerates accountability by reviewing activities for the following week, where each team member:</p>
        <ul>
          <li>Commits to their owned activities</li>
          <li>Provides comments on the activity</li>
          <li>Takes quick actions such as editing the activity or marking it as complete</li>
        </ul>
        <p>After reviewing activities, click <strong>Next</strong>.</p>

        <div class="screenshot-wrap">
          <img src="images/image35.png" alt="Commitment section" />
          <div class="screenshot-caption">Commitment — review and commit to next week's activities</div>
        </div>

        <h3>4. Summary</h3>
        <p>Helps identify if the transformation team has missed updates, forgotten to plan, or needs to refocus. Once the summary is reviewed, if required the team can click <strong>Previous</strong> to correct any missed activities.</p>

        <div class="callout callout-warn">
          The Transformation Team must click <strong>Save</strong> to complete the Acceleration Meeting. If not saved, the system will not recognize the team as an active transformation team.
        </div>

        <div class="screenshot-wrap">
          <img src="images/image36.png" alt="Acceleration Meeting Summary" />
          <div class="screenshot-caption">Summary — review and click Save to complete the meeting</div>
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Running an Acceleration Meeting</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // ACTIVITY PLANNING SESSION WORKSHOP
  // ──────────────────────────────────────────────────────
  {
    id: "activity-planning",
    title: "Activity Planning Session Workshop",
    section: "guide",
    desc: "A forward-looking session to set the next 3–6 months of strategic work.",
    html: `
      <div class="content-body">
        <p>The Activity Planning Session Workshop is a forward-looking session to set the next <strong>3–6 months</strong> of strategic work around the most important goals and transformation targets that matter most.</p>

        <h2>Purpose</h2>
        <p>This workshop helps transformation teams:</p>
        <ul>
          <li>Align activities to the most important goals and transformation targets</li>
          <li>Plan ahead for the next quarter or half-year</li>
          <li>Ensure each activity is owned, scoped, and time-bound</li>
          <li>Prevent gaps in implementation planning</li>
        </ul>

        <div class="callout callout-tip">
          Use this session to get ahead of the work before the week-by-week Acceleration Meeting rhythm begins. A well-planned Activity Session leads to more productive and efficient Acceleration Meetings.
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Activity Planning Session Workshop Guide</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // STRATEGIC PLANNING WORKSHOP
  // ──────────────────────────────────────────────────────
  {
    id: "strategic-planning",
    title: "Strategic Planning Workshop",
    section: "guide",
    desc: "Ensuring progress by tracking each transformation target with cross-functional plans.",
    html: `
      <div class="content-body">
        <p>The Strategic Planning Workshop ensures progress by tracking each Transformation Target, addressing priorities, and keeping a clear cross-functional plan with the right teams involved.</p>

        <h2>Purpose</h2>
        <p>This workshop helps leadership teams:</p>
        <ul>
          <li>Track progress across all Transformation Targets</li>
          <li>Address emerging priorities and blockers</li>
          <li>Maintain a clear, cross-functional view of the transformation roadmap</li>
          <li>Ensure the right teams are engaged for each target</li>
        </ul>

        <div class="callout callout-info">
          The Strategic Planning Workshop is typically conducted at a cadence suitable for leadership review — monthly or quarterly — whereas the Acceleration Meeting is a weekly team-level rhythm.
        </div>

        <div class="video-placeholder">
          <div class="play-btn">▶</div>
          <strong>Strategic Planning Workshop Guide</strong>
          <p>Video placeholder — add link here when available</p>
        </div>
      </div>
    `
  },

  // ──────────────────────────────────────────────────────
  // TERMINOLOGIES
  // ──────────────────────────────────────────────────────
  {
    id: "terminologies",
    title: "Terminologies, Structure & Definitions",
    section: "ref",
    desc: "Complete glossary of all key terms, roles, and structures in the Transformation Engine™.",
    html: `
      <div class="content-body">
        <p>A complete reference for all key terminology used within the Transformation Engine™ platform and methodology.</p>

        <h2>Core Concepts</h2>

        <h3>Transformation Excellence</h3>
        <p>Strategically transform from Point A to Point B towards achieving exponential future.</p>

        <h3>Most Important Goal (MIG)</h3>
        <p>Company strategic outcome to Survive &amp; Thrive the coming Transformation.</p>

        <h3>Transformation Target</h3>
        <p>Product — Service — Business Unit — Application that needs to transform and drives the Most Important Goal.</p>
        <ul>
          <li>Answers <em>how</em> to succeed with the Most Important Goal</li>
          <li>Owned by someone in the management team</li>
          <li>Can have several Growth Opportunities</li>
        </ul>

        <h3>Growth Opportunity</h3>
        <p>Actionable opportunities that contribute towards achieving the Transformation Target.</p>
        <ul>
          <li>A Growth Opportunity is a perspective</li>
          <li>Growth Opportunities are prioritized</li>
          <li>Growth Opportunities provide clarity</li>
        </ul>

        <h3>Milestones</h3>
        <p>Critical checkpoints that confirm progress within an accelerated time. A Milestone is a collection of activities and is progressed through those activities.</p>

        <h3>Activities</h3>
        <p>Committed actions contributing to the Milestone, Transformation Target, and Most Important Goals. Activities are the specific actions a team performs with a clear Definition of Done.</p>

        <h3>Acceleration Meeting</h3>
        <p>The Acceleration Meeting is a core implementation rhythm within the Transformation Engine™ designed to accelerate implementation through commitments.</p>
        <p>It is an effective way of aligning the team, building accountability, and driving success. Its purpose is to accelerate progress on prioritized Growth Opportunities by driving focused dialogue, rapid decision-making, and clear accountability of activities against Transformation Targets and MIGs.</p>
        <p>Unlike traditional status meetings, Acceleration Meetings exist to <strong>accelerate progress, not to report on it</strong>. They celebrate wins, reinforce accountability, and visualize progress over time. The meeting ends when the agenda is completed.</p>

        <h2>Team Roles</h2>

        <h3>Team Leader</h3>
        <p>A Team Leader has full visibility into their own team and can view individual outcomes both within their team and in subordinate teams within the hierarchical structure.</p>

        <h3>Team Administrator</h3>
        <p>A Team Administrator has the same permissions as a Team Leader but without visibility into subordinate teams within the hierarchy. Additionally, a Team Administrator can manage team settings and members.</p>

        <h3>Team Member</h3>
        <p>A Member contributes to the team by creating and completing activities.</p>

        <h3>Team Goal</h3>
        <p>The team's strategic outcome — measurable and influenceable — which exists at every level in the organization and is aligned with the overarching goals (MIGs).</p>

        <h2>Methodology Terms</h2>

        <h3>HiDiAi</h3>
        <p>Convergence of Human Intelligence + Digital Intelligence + Artificial Intelligence. The foundation of the Intelligence Revolution.</p>

        <h3>Intelligence Revolution</h3>
        <p>The new era of transformation driven by HiDiAi, redefining how value is created, captured, and implemented.</p>

        <h3>STAAB</h3>
        <p>Strategic Approach A to B. The aspirational goal framework that defines an organization's path from Current State (Point A) to Exponential Future (Point B).</p>

        <h3>STAAB 6</h3>
        <p>The six-step framework of STAAB: (1) STAAB, (2) Storyboard, (3) Business Plan, (4) Process Mapping, (5) Olympics, (6) Dashboard.</p>

        <h3>Super Zoom</h3>
        <p>The Connected CEO capability to zoom from vision (30,000 feet) to impact (1 foot) in seconds, enabling real-time decision-making.</p>

        <h3>Growth Pipeline Engine™</h3>
        <p>Continuously monitors, evaluates, and implements Growth Opportunities through a proven framework to power Transformational Growth.</p>
      </div>
    `
  }

];

// Page order (used for prev/next navigation)
window.PAGE_ORDER = [
  "home",
  "playbook",
  "strategic-imperative",
  "growth-journey",
  "connected-ceo",
  "staab",
  "staab-workshop",
  "navigating",
  "two-playgrounds",
  "players",
  "platform-overview",
  "most-important-goals",
  "team-onboarding",
  "transformation-target",
  "growth-opportunities",
  "transformation-team",
  "acceleration-meeting",
  "activity-planning",
  "strategic-planning",
  "terminologies"
];
