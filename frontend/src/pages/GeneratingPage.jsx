import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import { useToast } from '../context/ToastContext';

const DYNAMIC_MESSAGES = [
  'Parsing design structure…',
  'Mapping components to your library…',
  'Resolving component gaps…',
  'Building component graph…',
  'Generating React component tree…',
  'Applying design tokens…',
  'Validating output…',
  'Finalizing your preview…',
];

const GeneratingPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [project, setProject] = useState(null);
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState('Initializing…');
  const [completedSteps, setCompletedSteps] = useState([]);
  const [error, setError] = useState(null);

  const pollRef = useRef(null);

  useEffect(() => {
    // Poll project status every 800ms until complete or failed
    const poll = async () => {
      try {
        const { project, jobProgress } = await api.getProject(id);
        setProject(project);

        if (jobProgress) {
          setProgress(jobProgress.progress);
          setCurrentStep(jobProgress.currentStep);
          setCompletedSteps(jobProgress.steps || []);
        }

        if (project.status === 'complete') {
          clearInterval(pollRef.current);
          setProgress(100);
          setTimeout(() => navigate(`/project/${id}`), 600);
        } else if (project.status === 'failed') {
          clearInterval(pollRef.current);
          setError('Generation failed. Error code: GEN_500');
          toast.show('Generation failed. Please try again.', 'error');
        }
      } catch (err) {
        clearInterval(pollRef.current);
        setError(err.message);
      }
    };

    poll(); // immediate first call
    pollRef.current = setInterval(poll, 800);

    return () => clearInterval(pollRef.current);
  }, [id, navigate, toast]);

  const handleRetry = async () => {
    setError(null);
    setProgress(0);
    setCompletedSteps([]);
    try {
      await api.generateProject(id);
      // Restart polling
      window.location.reload();
    } catch (err) {
      toast.show(err.message || 'Retry failed', 'error');
    }
  };

  if (error) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 24,
        }}
      >
        <div className="card" style={{ maxWidth: 480, textAlign: 'center' }}>
          <div
            style={{
              width: 56,
              height: 56,
              margin: '0 auto 20px',
              borderRadius: '50%',
              background: 'var(--error-bg)',
              color: 'var(--error)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
            }}
          >
            !
          </div>
          <h2 className="serif mb-2" style={{ fontSize: 28 }}>Something went wrong</h2>
          <p className="text-muted mb-6">{error}</p>
          <div className="flex gap-2" style={{ justifyContent: 'center' }}>
            <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>
              Back to dashboard
            </button>
            <button className="btn btn-primary" onClick={handleRetry}>
              Try again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
      }}
    >
      <div style={{ width: '100%', maxWidth: 560 }}>
        {/* Animated orb */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 40 }}>
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: '50%',
              background: 'radial-gradient(circle at 30% 30%, var(--accent-strong), var(--accent) 50%, #8B6840 100%)',
              position: 'relative',
              animation: 'pulse 2.4s ease-in-out infinite',
              boxShadow: '0 0 60px rgba(212, 165, 116, 0.3)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: -8,
                border: '1px solid var(--accent)',
                borderRadius: '50%',
                opacity: 0.3,
                animation: 'pulse 2.4s ease-in-out infinite',
                animationDelay: '0.6s',
              }}
            />
          </div>
        </div>

        <div className="text-center mb-8">
          <div
            className="text-xs mono mb-2"
            style={{ color: 'var(--accent)', letterSpacing: '0.15em' }}
          >
            GENERATING
          </div>
          <h1 className="serif" style={{ fontSize: 40, letterSpacing: '-0.02em', marginBottom: 12 }}>
            {project?.name || 'Your project'}
          </h1>
          <p className="text-muted">This usually takes 30–60 seconds.</p>
        </div>

        <div className="card">
          {/* Progress bar */}
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm" style={{ fontWeight: 500 }}>{currentStep}</span>
              <span className="text-sm mono text-muted">{progress}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
          </div>

          {/* Step list */}
          <div>
            {DYNAMIC_MESSAGES.map((msg, i) => {
              const done = completedSteps.length > i;
              const active = completedSteps.length === i;
              return (
                <div
                  key={msg}
                  className={`step-item ${active ? 'active' : ''} ${done ? 'complete' : ''}`}
                >
                  <span className="step-dot" />
                  <span className="text-sm">{msg}</span>
                  {done && (
                    <span
                      style={{ marginLeft: 'auto', color: 'var(--success)', fontSize: 14 }}
                      aria-label="complete"
                    >
                      ✓
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <p className="text-center text-xs text-dim mt-6">
          You can safely close this tab — we'll save progress and notify you when it's ready.
        </p>
      </div>
    </div>
  );
};

export default GeneratingPage;
