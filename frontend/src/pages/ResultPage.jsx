import React, { useEffect, useState, lazy, Suspense } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import Navbar from '../components/layout/Navbar';
import Modal from '../components/ui/Modal';

const DS_PREVIEWS = {
  ant:      lazy(() => import('../design-systems/AntdPreview')),
  material: lazy(() => import('../design-systems/MuiPreview')),
  carbon:   lazy(() => import('../design-systems/CarbonPreview')),
  chakra:   lazy(() => import('../design-systems/ChakraPreview')),
  mantine:  lazy(() => import('../design-systems/MantinePreview')),
};

const CONFIDENCE_STYLES = {
  high: { variant: 'success', label: 'High' },
  medium: { variant: 'warning', label: 'Medium' },
  low: { variant: 'error', label: 'Low' },
};

const PromptSuggestions = [
  'Move the sidebar to the right',
  'Make the header sticky',
  'Increase spacing between cards',
  'Hide the secondary navigation',
];

const ResultPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();
  const { isAuthenticated } = useAuth();

  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [viewport, setViewport] = useState('desktop'); // 'desktop' | 'tablet' | 'mobile'
  const [activeTab, setActiveTab] = useState('preview'); // 'preview' | 'code'
  const [copied, setCopied] = useState(false);
  const [prompt, setPrompt] = useState('');
  const [promptSubmitting, setPromptSubmitting] = useState(false);
  const [authGateOpen, setAuthGateOpen] = useState(false);
  const [regenOpen, setRegenOpen] = useState(false);

  useEffect(() => {
    let mounted = true;
    api
      .getProject(id)
      .then(({ project }) => {
        if (mounted) setProject(project);
      })
      .catch((err) => toast.show(err.message || 'Failed to load project', 'error'))
      .finally(() => mounted && setLoading(false));
    return () => {
      mounted = false;
    };
  }, [id, toast]);

  const handleDownload = async () => {
    // Auth gate — even though route is protected, this is here for correctness
    // (preview link sharing later may expose this page unauthenticated)
    if (!isAuthenticated) {
      setAuthGateOpen(true);
      return;
    }
    try {
      const manifest = await api.download(id);
      // Trigger a client-side download of the manifest JSON
      const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project.name.replace(/\s+/g, '-')}-designforge.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      toast.show('Download started', 'success');
    } catch (err) {
      if (err.code === 'AUTH_REQUIRED') {
        setAuthGateOpen(true);
      } else {
        toast.show(err.message || 'Download failed', 'error');
      }
    }
  };

  const handlePrompt = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setPromptSubmitting(true);
    // Mock: in production this calls a /project/:id/refine endpoint
    setTimeout(() => {
      setPromptSubmitting(false);
      toast.show('Preview updated', 'success');
      setPrompt('');
    }, 2500);
  };

  const handleRegenerate = async () => {
    setRegenOpen(false);
    try {
      await api.generateProject(id);
      navigate(`/generate/${id}`);
    } catch (err) {
      toast.show(err.message || 'Regenerate failed', 'error');
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container" style={{ padding: '48px 32px' }}>
          <div className="skeleton" style={{ height: 32, width: 200, marginBottom: 16 }} />
          <div className="skeleton" style={{ height: 500, borderRadius: 16 }} />
        </div>
      </>
    );
  }

  if (!project) return null;

  const viewportWidth = {
    desktop: '100%',
    tablet: 768,
    mobile: 390,
  }[viewport];

  const gen = project.generation;

  return (
    <>
      <Navbar />
      <div className="container" style={{ padding: '24px 32px 48px' }}>
        {/* Header bar */}
        <div
          className="flex justify-between items-center mb-6"
          style={{ flexWrap: 'wrap', gap: 16 }}
        >
          <div>
            <div className="text-xs text-dim mb-1">
              <button
                onClick={() => navigate('/dashboard')}
                style={{ color: 'var(--accent)', textDecoration: 'underline' }}
              >
                Dashboard
              </button>{' '}
              / {project.name}
            </div>
            <h1 className="serif" style={{ fontSize: 32, letterSpacing: '-0.02em' }}>
              {project.name}
            </h1>
          </div>
          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={() => setRegenOpen(true)}>
              ↻ Regenerate
            </button>
            <button className="btn btn-ghost" onClick={() => toast.show('Share link copied', 'success')}>
              Share link
            </button>
            <button className="btn btn-accent" onClick={handleDownload}>
              ↓ Download project
            </button>
          </div>
        </div>

        {/* Stats bar */}
        {gen && (
          <div
            className="card mb-6"
            style={{ padding: '16px 20px', display: 'flex', gap: 32, flexWrap: 'wrap' }}
          >
            <Stat label="Components" value={gen.stats.totalComponents} />
            <Stat label="Auto-mapped" value={`${gen.stats.mappedComponents}`} />
            <Stat label="Gaps resolved" value={gen.stats.gapsResolved} />
            <Stat label="Coverage" value={`${gen.stats.coveragePercent}%`} highlight />
            <div style={{ marginLeft: 'auto' }}>
              <span className="badge badge-info">{gen.designSystem?.name}</span>
            </div>
          </div>
        )}

        <div
          className="grid gap-4"
          style={{ gridTemplateColumns: 'minmax(0, 1fr) 320px', alignItems: 'start' }}
        >
          {/* ── Canvas ── */}
          <div>
            {/* Tab bar */}
            <div
              className="flex gap-1 mb-3"
              style={{
                background: 'var(--bg-elevated)',
                padding: 4,
                borderRadius: 10,
                border: '1px solid var(--border)',
                width: 'fit-content',
              }}
            >
              {[{ id: 'preview', label: 'Preview' }, { id: 'code', label: 'Code' }].map((t) => (
                <button
                  key={t.id}
                  className="btn btn-sm"
                  onClick={() => setActiveTab(t.id)}
                  style={{
                    background: activeTab === t.id ? 'var(--bg-surface)' : 'transparent',
                    color: activeTab === t.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {t.label}
                </button>
              ))}

              {/* Viewport toggles — only shown in preview tab */}
              {activeTab === 'preview' && (
                <>
                  <div style={{ width: 1, background: 'var(--border)', margin: '4px 4px' }} />
                  {[
                    { id: 'desktop', label: 'Desktop' },
                    { id: 'tablet', label: 'Tablet' },
                    { id: 'mobile', label: 'Mobile' },
                  ].map((v) => (
                    <button
                      key={v.id}
                      className="btn btn-sm"
                      onClick={() => setViewport(v.id)}
                      style={{
                        background: viewport === v.id ? 'var(--bg-surface)' : 'transparent',
                        color: viewport === v.id ? 'var(--text-primary)' : 'var(--text-secondary)',
                      }}
                    >
                      {v.label}
                    </button>
                  ))}
                </>
              )}
            </div>

            {/* Preview panel */}
            {activeTab === 'preview' && (
              <div className="card" style={{ padding: 16, minHeight: 560, display: 'flex', justifyContent: 'center' }}>
                <div
                  style={{
                    width: viewportWidth,
                    maxWidth: '100%',
                    height: 520,
                    background: '#FAFAFA',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    overflow: 'hidden',
                    transition: 'width 300ms var(--ease)',
                  }}
                >
                  <DesignSystemPreview dsKey={project.designSystem} designSystem={gen?.designSystem} components={gen?.components} />
                </div>
              </div>
            )}

            {/* Code panel */}
            {activeTab === 'code' && (
              <div className="card" style={{ padding: 0, minHeight: 560, overflow: 'hidden' }}>
                {/* Code toolbar */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '10px 16px',
                    borderBottom: '1px solid var(--border)',
                    background: 'var(--bg-elevated)',
                  }}
                >
                  <span className="mono text-xs" style={{ color: 'var(--text-tertiary)' }}>
                    GeneratedApp.jsx — {gen?.designSystem?.name}
                  </span>
                  <div className="flex gap-2">
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        if (gen?.generatedCode) {
                          navigator.clipboard.writeText(gen.generatedCode);
                          setCopied(true);
                          setTimeout(() => setCopied(false), 2000);
                        }
                      }}
                    >
                      {copied ? '✓ Copied' : 'Copy'}
                    </button>
                    <button
                      className="btn btn-ghost btn-sm"
                      onClick={() => {
                        if (gen?.generatedCode) {
                          const blob = new Blob([gen.generatedCode], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = 'GeneratedApp.jsx';
                          a.click();
                          URL.revokeObjectURL(url);
                        }
                      }}
                    >
                      ↓ Download
                    </button>
                  </div>
                </div>

                {/* Code block */}
                <div style={{ height: 520, overflow: 'auto', background: '#0d1117' }}>
                  {gen?.generatedCode ? (
                    <pre
                      style={{
                        margin: 0,
                        padding: '20px 24px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: 12,
                        lineHeight: 1.7,
                        color: '#e6edf3',
                        whiteSpace: 'pre',
                        tabSize: 2,
                      }}
                    >
                      {gen.generatedCode}
                    </pre>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#555', fontSize: 13 }}>
                      No code generated yet
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Prompt editor */}
            <div className="card mt-4" style={{ padding: 20 }}>
              <div
                className="text-xs mono mb-3"
                style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}
              >
                REFINE WITH A PROMPT
              </div>
              <form onSubmit={handlePrompt}>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g. Move the sidebar to the right, make the header sticky…"
                    style={{
                      flex: 1,
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border)',
                      borderRadius: 10,
                      padding: '10px 14px',
                      color: 'var(--text-primary)',
                      fontSize: 14,
                    }}
                  />
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!prompt.trim() || promptSubmitting}
                  >
                    {promptSubmitting ? <span className="spinner" /> : 'Apply →'}
                  </button>
                </div>
              </form>
              <div className="flex gap-2 mt-3" style={{ flexWrap: 'wrap' }}>
                {PromptSuggestions.map((s) => (
                  <button
                    key={s}
                    className="btn btn-ghost btn-sm"
                    onClick={() => setPrompt(s)}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* ── Sidebar: Component tree ── */}
          <div className="card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 500, marginBottom: 16 }}>Component tree</h3>
            {gen?.components?.map((c) => {
              const conf = CONFIDENCE_STYLES[c.confidence] || CONFIDENCE_STYLES.medium;
              return (
                <div
                  key={c.name}
                  style={{
                    padding: '10px 0',
                    borderTop: '1px solid var(--border)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div
                      className="mono text-sm"
                      style={{ marginBottom: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}
                    >
                      {c.name}
                    </div>
                    <div className="text-xs text-dim">{c.type}</div>
                  </div>
                  <span className={`badge badge-${conf.variant}`}>{conf.label}</span>
                </div>
              );
            })}

            {gen?.gaps?.length > 0 && (
              <div
                style={{
                  marginTop: 20,
                  paddingTop: 16,
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div
                  className="text-xs mono mb-3"
                  style={{ color: 'var(--accent)', letterSpacing: '0.1em' }}
                >
                  GAPS RESOLVED
                </div>
                {gen.gaps.map((g) => (
                  <div key={g.component} className="mb-2" style={{ fontSize: 12 }}>
                    <div style={{ fontWeight: 500, marginBottom: 2 }}>{g.component}</div>
                    <div className="text-dim">
                      borrowed from <span className="mono" style={{ color: 'var(--accent)' }}>{g.suggestion}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Auth gate modal */}
      <Modal open={authGateOpen} onClose={() => setAuthGateOpen(false)}>
        <h2 className="serif mb-2" style={{ fontSize: 28 }}>Sign in to download</h2>
        <p className="text-muted mb-6">
          Create a free account to download your generated project files. You'll keep access to all future
          generations.
        </p>
        <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost" onClick={() => setAuthGateOpen(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={() => navigate('/auth?mode=signup')}>
            Create free account →
          </button>
        </div>
      </Modal>

      {/* Regenerate confirmation */}
      <Modal open={regenOpen} onClose={() => setRegenOpen(false)}>
        <h2 className="serif mb-2" style={{ fontSize: 24 }}>Regenerate this app?</h2>
        <p className="text-muted mb-6">
          This will replace your current result. Your previous version will be saved to version history.
        </p>
        <div className="flex gap-2" style={{ justifyContent: 'flex-end' }}>
          <button className="btn btn-ghost" onClick={() => setRegenOpen(false)}>Cancel</button>
          <button className="btn btn-primary" onClick={handleRegenerate}>Regenerate</button>
        </div>
      </Modal>
    </>
  );
};

// ─── Small subcomponents ────────────────────────────────────────
const Stat = ({ label, value, highlight }) => (
  <div>
    <div
      className="text-xs"
      style={{
        color: 'var(--text-tertiary)',
        letterSpacing: '0.05em',
        textTransform: 'uppercase',
        marginBottom: 4,
      }}
    >
      {label}
    </div>
    <div
      style={{
        fontSize: 20,
        fontWeight: 500,
        color: highlight ? 'var(--accent)' : 'var(--text-primary)',
      }}
    >
      {value}
    </div>
  </div>
);

const DesignSystemPreview = ({ dsKey, designSystem, components }) => {
  const Preview = DS_PREVIEWS[dsKey];
  if (Preview) {
    return (
      <Suspense
        fallback={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#888', fontSize: 13 }}>
            Loading {designSystem?.name || dsKey} preview…
          </div>
        }
      >
        <Preview />
      </Suspense>
    );
  }
  // Fallback for unknown/legacy design system keys
  const accent = designSystem?.color || '#1565C0';
  return (
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', color: '#1A1A22' }}>
      <div style={{ height: 48, borderBottom: '1px solid #E5E5E5', display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between', background: 'white' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 20, height: 20, borderRadius: 4, background: accent }} />
          <div style={{ fontSize: 13, fontWeight: 600 }}>{designSystem?.name || 'Generated App'}</div>
        </div>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: '#EEE' }} />
      </div>
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#888', fontSize: 13 }}>
        Preview for {designSystem?.name || dsKey} coming soon
      </div>
    </div>
  );
};

export default ResultPage;
