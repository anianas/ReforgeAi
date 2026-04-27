import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useToast } from '../context/ToastContext';
import Navbar from '../components/layout/Navbar';

// ─────────────────────────────────────────────────────────────────────────────
// Wizard config — 3 required steps + 1 conditional
// ─────────────────────────────────────────────────────────────────────────────

const PROJECT_TYPES = [
  { id: 'dashboard', label: 'Dashboard', desc: 'Metrics, charts, and data overview for internal teams.', icon: '▢' },
  { id: 'crm', label: 'CRM', desc: 'Contacts, pipeline, and activity tracking.', icon: '◈' },
  { id: 'analytics', label: 'Analytics', desc: 'Reports, funnels, and business intelligence.', icon: '◇' },
  { id: 'admin', label: 'Admin Panel', desc: 'Users, permissions, settings, and operations.', icon: '◆' },
];

const DESIGN_SYSTEMS = [
  { id: 'material', name: 'Material UI', version: 'v5', coverage: 91, color: '#1565C0' },
  { id: 'ant', name: 'Ant Design', version: '5.x', coverage: 88, color: '#1677FF' },
  { id: 'carbon', name: 'IBM Carbon', version: 'v11', coverage: 82, color: '#0F62FE' },
  { id: 'mantine', name: 'Mantine', version: 'v7', coverage: 81, color: '#228be6' },
  { id: 'chakra', name: 'Chakra UI', version: 'v2', coverage: 76, color: '#319795' },
];

const PROMPT_SUGGESTIONS = [
  'A sales CRM with a kanban pipeline and contact table',
  'An analytics dashboard with KPIs, funnel charts, and date filters',
  'An admin panel for user management with role-based permissions',
  'A support ticket inbox with filters, assignments, and a detail pane',
];

// ─── Step 1: Project Type ─────────────────────────────────────────
const StepProjectType = ({ value, onChange }) => (
  <>
    <div className="mb-6">
      <h2 className="serif" style={{ fontSize: 36, letterSpacing: '-0.02em', marginBottom: 8 }}>
        What kind of admin panel are you creating?
      </h2>
      <p className="text-muted">This helps our AI understand the layout patterns to use.</p>
    </div>
    <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
      {PROJECT_TYPES.map((t) => (
        <div
          key={t.id}
          className={`card card-interactive ${value === t.id ? 'card-selected' : ''}`}
          onClick={() => onChange(t.id)}
        >
          <div
            style={{
              fontSize: 24,
              color: value === t.id ? 'var(--accent)' : 'var(--text-tertiary)',
              marginBottom: 12,
            }}
          >
            {t.icon}
          </div>
          <h3 style={{ fontSize: 16, fontWeight: 500, marginBottom: 6 }}>{t.label}</h3>
          <p className="text-sm text-muted">{t.desc}</p>
        </div>
      ))}
    </div>
  </>
);

// ─── Step 2: AI Prompt ────────────────────────────────────────────
const StepPrompt = ({ value, onChange, projectName, onNameChange }) => (
  <>
    <div className="mb-6">
      <h2 className="serif" style={{ fontSize: 36, letterSpacing: '-0.02em', marginBottom: 8 }}>
        What do you want to build?
      </h2>
      <p className="text-muted">Be specific. The more context you give, the better the output.</p>
    </div>

    <div className="field">
      <label>Project name</label>
      <input
        type="text"
        value={projectName}
        onChange={(e) => onNameChange(e.target.value)}
        placeholder="e.g. Acme Sales Dashboard"
      />
    </div>

    <div className="field">
      <label>Describe your app</label>
      <textarea
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="e.g. A sales CRM with a pipeline view, contact table with filtering, and an activity feed in a right-hand sidebar..."
        style={{ resize: 'vertical', minHeight: 140, fontFamily: 'var(--font-sans)' }}
      />
      <span className="field-helper">
        {value.length} characters · aim for at least 40 for best results
      </span>
    </div>

    <div className="mt-4">
      <div
        className="text-xs mono mb-2"
        style={{ color: 'var(--text-tertiary)', letterSpacing: '0.1em' }}
      >
        OR TRY ONE OF THESE
      </div>
      <div className="flex" style={{ flexWrap: 'wrap', gap: 8 }}>
        {PROMPT_SUGGESTIONS.map((s) => (
          <button
            key={s}
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => onChange(s)}
            style={{ textAlign: 'left' }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  </>
);

// ─── Step 3: Start Mode ───────────────────────────────────────────
const StepStartMode = ({ value, onChange }) => (
  <>
    <div className="mb-6">
      <h2 className="serif" style={{ fontSize: 36, letterSpacing: '-0.02em', marginBottom: 8 }}>
        How do you want to start?
      </h2>
      <p className="text-muted">Use an existing Figma file for maximum fidelity, or start fresh.</p>
    </div>
    <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
      <div
        className={`card card-interactive ${value === 'scratch' ? 'card-selected' : ''}`}
        onClick={() => onChange('scratch')}
      >
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: 20 }}>✨</span>
          <span className="badge badge-accent">Fastest</span>
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Create from scratch</h3>
        <p className="text-sm text-muted">
          Choose a ready-made UI library. Our AI generates everything from your prompt.
        </p>
      </div>
      <div
        className={`card card-interactive ${value === 'figma' ? 'card-selected' : ''}`}
        onClick={() => onChange('figma')}
      >
        <div className="flex items-center gap-2 mb-4">
          <span style={{ fontSize: 20 }}>◈</span>
          <span className="badge badge-info">Highest fidelity</span>
        </div>
        <h3 style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>Upload a Figma file</h3>
        <p className="text-sm text-muted">
          Use your existing design system for pixel-accurate output.
        </p>
      </div>
    </div>
  </>
);

// ─── Step 4a: Figma upload ────────────────────────────────────────
const StepFigmaUpload = ({ file, onFileChange }) => {
  const [dragging, setDragging] = useState(false);
  const [fileError, setFileError] = useState(null);

  const handleFile = (f) => {
    setFileError(null);
    if (!f) return;
    // Basic client-side validation
    const validExts = ['.fig', '.json', '.zip'];
    const valid = validExts.some((ext) => f.name.toLowerCase().endsWith(ext));
    if (!valid) {
      setFileError('Unsupported format — please export as .fig, .json, or .zip');
      return;
    }
    if (f.size > 100 * 1024 * 1024) {
      setFileError('File too large. Maximum size is 100 MB.');
      return;
    }
    onFileChange(f);
  };

  return (
    <>
      <div className="mb-6">
        <h2 className="serif" style={{ fontSize: 36, letterSpacing: '-0.02em', marginBottom: 8 }}>
          Upload your Figma file
        </h2>
        <p className="text-muted">
          Export your Figma file via <span className="mono">File → Export</span>, or connect via OAuth. Max 100 MB.
        </p>
      </div>
      <label
        htmlFor="figma-file"
        className={`dropzone ${dragging ? 'dragging' : ''}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          handleFile(e.dataTransfer.files[0]);
        }}
      >
        <input
          id="figma-file"
          type="file"
          accept=".fig,.json,.zip"
          onChange={(e) => handleFile(e.target.files[0])}
          style={{ display: 'none' }}
        />
        <div className="dropzone-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 15V3M7 8l5-5 5 5M5 21h14" />
          </svg>
        </div>
        {file ? (
          <>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>{file.name}</div>
            <div className="text-sm text-muted">
              {(file.size / 1024 / 1024).toFixed(2)} MB · Click to replace
            </div>
          </>
        ) : (
          <>
            <div style={{ fontSize: 15, fontWeight: 500, marginBottom: 4 }}>
              Drop your Figma file here or click to browse
            </div>
            <div className="text-sm text-muted">Supports .fig, .json, and .zip</div>
          </>
        )}
      </label>
      {fileError && (
        <p className="field-error mt-2" style={{ textAlign: 'center' }}>{fileError}</p>
      )}
      <div
        className="mt-6 text-center text-sm"
        style={{ color: 'var(--text-tertiary)' }}
      >
        or{' '}
        <button
          type="button"
          style={{ color: 'var(--accent)', textDecoration: 'underline' }}
          onClick={(e) => {
            e.preventDefault();
            alert('Figma OAuth flow — coming in MVP Phase 1');
          }}
        >
          connect via Figma OAuth
        </button>
      </div>
    </>
  );
};

// ─── Step 4b: Design system ───────────────────────────────────────
const StepDesignSystem = ({ value, onChange }) => (
  <>
    <div className="mb-6">
      <h2 className="serif" style={{ fontSize: 36, letterSpacing: '-0.02em', marginBottom: 8 }}>
        Pick a design system
      </h2>
      <p className="text-muted">
        If any components are missing, our AI will borrow from other libraries and adapt them visually.
      </p>
    </div>
    <div className="grid gap-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
      {DESIGN_SYSTEMS.map((ds) => (
        <div
          key={ds.id}
          className={`card card-interactive ${value === ds.id ? 'card-selected' : ''}`}
          onClick={() => onChange(ds.id)}
        >
          <div className="flex items-center gap-3 mb-4">
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: 8,
                background: ds.color,
                flexShrink: 0,
              }}
            />
            <div>
              <div style={{ fontSize: 15, fontWeight: 500 }}>{ds.name}</div>
              <div className="text-xs text-dim">{ds.version}</div>
            </div>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-muted">Component coverage</span>
            <span className="text-sm" style={{ fontWeight: 500, color: 'var(--accent)' }}>
              {ds.coverage}%
            </span>
          </div>
          <div className="progress-track mt-2">
            <div className="progress-fill" style={{ width: `${ds.coverage}%` }} />
          </div>
        </div>
      ))}
    </div>
  </>
);

// ─── Progress bar (wizard header) ─────────────────────────────────
const WizardProgress = ({ step, total }) => (
  <div className="flex gap-2 mb-8">
    {Array.from({ length: total }).map((_, i) => (
      <div
        key={i}
        style={{
          flex: 1,
          height: 3,
          background: i < step ? 'var(--accent)' : 'var(--bg-surface)',
          borderRadius: 999,
          transition: 'background 300ms var(--ease)',
        }}
      />
    ))}
  </div>
);

// ─── Main wizard ──────────────────────────────────────────────────
const WizardPage = () => {
  const navigate = useNavigate();
  const toast = useToast();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const [state, setState] = useState({
    projectType: null,
    name: '',
    prompt: '',
    startMode: null, // 'scratch' | 'figma'
    designSystem: null,
    figmaFile: null,
  });

  const update = (patch) => setState((prev) => ({ ...prev, ...patch }));

  // Total step count depends on path — conditional step adds one
  const totalSteps = 4;

  const canAdvance = () => {
    switch (step) {
      case 1: return !!state.projectType;
      case 2: return state.name.trim().length > 0 && state.prompt.trim().length >= 10;
      case 3: return !!state.startMode;
      case 4:
        if (state.startMode === 'figma') return !!state.figmaFile;
        if (state.startMode === 'scratch') return !!state.designSystem;
        return false;
      default: return false;
    }
  };

  const handleNext = () => {
    if (!canAdvance()) return;
    if (step < totalSteps) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    if (!canAdvance()) return;
    setSubmitting(true);
    try {
      const { project } = await api.createProject({
        name: state.name,
        projectType: state.projectType,
        prompt: state.prompt,
        startMode: state.startMode,
        designSystem: state.designSystem || 'material',
        figmaFileUrl: state.figmaFile ? state.figmaFile.name : null,
      });

      // Kick off async generation
      await api.generateProject(project.id);
      navigate(`/generate/${project.id}`);
    } catch (err) {
      toast.show(err.message || 'Failed to create project', 'error');
      setSubmitting(false);
    }
  };

  return (
    <>
      <Navbar />
      <div className="container-narrow" style={{ padding: '48px 24px' }}>
        <div className="flex justify-between items-center mb-4">
          <div className="text-xs mono" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.1em' }}>
            STEP {step} OF {totalSteps}
          </div>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => navigate('/dashboard')}
          >
            Cancel
          </button>
        </div>

        <WizardProgress step={step} total={totalSteps} />

        <div style={{ minHeight: 420 }}>
          {step === 1 && (
            <StepProjectType
              value={state.projectType}
              onChange={(projectType) => update({ projectType })}
            />
          )}
          {step === 2 && (
            <StepPrompt
              value={state.prompt}
              projectName={state.name}
              onChange={(prompt) => update({ prompt })}
              onNameChange={(name) => update({ name })}
            />
          )}
          {step === 3 && (
            <StepStartMode
              value={state.startMode}
              onChange={(startMode) => update({ startMode })}
            />
          )}
          {step === 4 && state.startMode === 'figma' && (
            <StepFigmaUpload
              file={state.figmaFile}
              onFileChange={(figmaFile) => update({ figmaFile })}
            />
          )}
          {step === 4 && state.startMode === 'scratch' && (
            <StepDesignSystem
              value={state.designSystem}
              onChange={(designSystem) => update({ designSystem })}
            />
          )}
        </div>

        <div
          className="flex justify-between mt-8"
          style={{ paddingTop: 24, borderTop: '1px solid var(--border)' }}
        >
          <button
            className="btn btn-ghost"
            onClick={handleBack}
            disabled={step === 1}
            style={step === 1 ? { visibility: 'hidden' } : undefined}
          >
            ← Back
          </button>
          {step < totalSteps ? (
            <button
              className="btn btn-primary btn-lg"
              onClick={handleNext}
              disabled={!canAdvance()}
            >
              Continue →
            </button>
          ) : (
            <button
              className="btn btn-accent btn-lg"
              onClick={handleSubmit}
              disabled={!canAdvance() || submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner" /> Starting…
                </>
              ) : (
                <>Generate app →</>
              )}
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default WizardPage;
