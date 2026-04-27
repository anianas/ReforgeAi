import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';

const Feature = ({ num, title, body }) => (
  <div>
    <div
      style={{
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        color: 'var(--accent)',
        marginBottom: 12,
        letterSpacing: '0.1em',
      }}
    >
      0{num}
    </div>
    <h3 style={{ fontSize: 18, marginBottom: 8, fontWeight: 500 }}>{title}</h3>
    <p className="text-muted" style={{ fontSize: 14, lineHeight: 1.6 }}>{body}</p>
  </div>
);

const PersonaCard = ({ role, quote, name }) => (
  <div className="card">
    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 16, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
      {role}
    </div>
    <p className="serif" style={{ fontSize: 20, lineHeight: 1.5, marginBottom: 20 }}>
      "{quote}"
    </p>
    <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>— {name}</div>
  </div>
);

const LandingPage = () => (
  <>
    <Navbar />

    {/* ───── Hero ───── */}
    <section style={{ padding: '96px 0 80px' }}>
      <div className="container">
        <div style={{ maxWidth: 780 }}>
          <div className="badge badge-accent mb-6">
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
            Now in beta — MVP launch Q3 2026
          </div>
          <h1
            style={{
              fontSize: 'clamp(48px, 7vw, 84px)',
              lineHeight: 1.02,
              letterSpacing: '-0.03em',
              fontWeight: 500,
              marginBottom: 24,
            }}
          >
            From Figma file <br />
            to working app. <br />
            <span className="serif" style={{ fontSize: '0.95em', color: 'var(--accent)' }}>In minutes.</span>
          </h1>
          <p className="text-muted" style={{ fontSize: 19, lineHeight: 1.5, maxWidth: 580, marginBottom: 40 }}>
            DesignForge AI turns your Figma designs into functional B2B product UIs using AI.
            Ship real interfaces in hours — not weeks — without writing a single line of code.
          </p>
          <div className="flex gap-3">
            <Link to="/auth?mode=signup" className="btn btn-primary btn-lg">
              Start building free
              <span style={{ fontSize: 16 }}>→</span>
            </Link>
            <Link to="/auth" className="btn btn-ghost btn-lg">See how it works</Link>
          </div>
          <p className="text-dim text-xs mt-4">
            Free for 3 projects · No credit card required · Figma plugin included
          </p>
        </div>
      </div>
    </section>

    {/* ───── How it works ───── */}
    <section style={{ padding: '64px 0', borderTop: '1px solid var(--border)' }}>
      <div className="container">
        <div className="mb-8" style={{ maxWidth: 600 }}>
          <div className="text-xs mono mb-2" style={{ color: 'var(--accent)', letterSpacing: '0.15em' }}>
            HOW IT WORKS
          </div>
          <h2 className="serif" style={{ fontSize: 42, letterSpacing: '-0.02em' }}>
            Four steps. No handoff. No drift.
          </h2>
        </div>
        <div
          className="grid gap-6"
          style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', marginTop: 48 }}
        >
          <Feature
            num="1"
            title="Import"
            body="Upload a Figma file or connect via OAuth. We parse every frame, component, and design token."
          />
          <Feature
            num="2"
            title="Map"
            body="Our engine matches your components to Material UI, Ant Design, Carbon, or shadcn/ui automatically."
          />
          <Feature
            num="3"
            title="Generate"
            body="Claude generates a working React app preserving your layout, hierarchy, and spacing."
          />
          <Feature
            num="4"
            title="Export"
            body="Download the code, share a preview link, or deploy to Vercel. Keep iterating with prompts."
          />
        </div>
      </div>
    </section>

    {/* ───── Personas ───── */}
    <section style={{ padding: '80px 0' }}>
      <div className="container">
        <h2 className="serif mb-8" style={{ fontSize: 36, letterSpacing: '-0.02em', maxWidth: 600 }}>
          Built for the people who ship design-led products.
        </h2>
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
          <PersonaCard
            role="The Design Lead"
            quote="I can finally share designs as working apps — not static mockups nobody can validate."
            name="Sarah K., Senior Product Designer"
          />
          <PersonaCard
            role="The Product Manager"
            quote="Every UI prototype used to cost two weeks of engineering. Now I just build it myself."
            name="Marcus L., PM at a fintech"
          />
          <PersonaCard
            role="The Founder"
            quote="We shipped an investor demo in a Saturday. That would have been a 3-sprint project."
            name="Aisha M., B2B startup co-founder"
          />
        </div>
      </div>
    </section>

    {/* ───── Footer CTA ───── */}
    <section style={{ padding: '120px 0', borderTop: '1px solid var(--border)' }}>
      <div className="container text-center">
        <h2 className="serif" style={{ fontSize: 56, letterSpacing: '-0.02em', marginBottom: 24 }}>
          Your design, working by end of day.
        </h2>
        <p className="text-muted mb-8" style={{ fontSize: 17, maxWidth: 500, margin: '0 auto 40px' }}>
          Stop waiting on engineering tickets. Start your first project in under a minute.
        </p>
        <Link to="/auth?mode=signup" className="btn btn-accent btn-lg">
          Start building free →
        </Link>
      </div>
    </section>

    <footer style={{ padding: '32px 0', borderTop: '1px solid var(--border)' }}>
      <div className="container flex justify-between items-center">
        <div className="text-xs text-dim">© 2026 DesignForge AI · All rights reserved</div>
        <div className="flex gap-4 text-xs text-dim">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Docs</a>
        </div>
      </div>
    </footer>
  </>
);

export default LandingPage;
