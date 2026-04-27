const { v4: uuidv4 } = require('uuid');
const { projects, generationJobs } = require('../utils/store');
const { simulateGeneration } = require('../services/generationService');

// ── POST /project/create ──────────────────────────────────────────
const createProject = (req, res) => {
  const { name, projectType, prompt, startMode, designSystem, figmaFileUrl } = req.body;

  if (!name || !projectType) {
    return res.status(400).json({ error: 'Project name and type are required' });
  }

  if (!prompt || prompt.trim().length < 10) {
    return res.status(400).json({ error: 'Please describe what you want to build (min 10 characters)' });
  }

  const project = {
    id: `proj_${uuidv4().replace(/-/g, '').slice(0, 12)}`,
    userId: req.user.userId,
    name,
    projectType,
    prompt,
    startMode: startMode || 'scratch', // 'scratch' | 'figma'
    designSystem: designSystem || 'material',
    figmaFileUrl: figmaFileUrl || null,
    status: 'draft',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    thumbnail: null,
    generation: null,
  };

  projects.set(project.id, project);
  res.status(201).json({ project });
};

// ── POST /project/generate ────────────────────────────────────────
const generateProject = async (req, res) => {
  const { projectId } = req.body;

  if (!projectId) {
    return res.status(400).json({ error: 'projectId is required' });
  }

  const project = projects.get(projectId);
  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  if (project.userId !== req.user.userId) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Mark project as generating
  project.status = 'generating';
  project.updatedAt = new Date().toISOString();
  projects.set(projectId, project);

  const jobId = `job_${uuidv4().replace(/-/g, '').slice(0, 12)}`;
  generationJobs.set(jobId, { status: 'running', steps: [], projectId });

  // Run generation async — client polls GET /project/:id for status
  simulateGeneration(
    jobId,
    {
      projectType: project.projectType,
      prompt: project.prompt,
      designSystem: project.designSystem,
      startMode: project.startMode,
    },
    (step) => {
      const job = generationJobs.get(jobId);
      job.steps.push({ ...step, completedAt: new Date().toISOString() });
      job.currentStep = step.label;
      job.progress = Math.round((job.steps.length / 8) * 100);
      generationJobs.set(jobId, job);
    }
  )
    .then((result) => {
      project.status = 'complete';
      project.generation = result;
      project.updatedAt = new Date().toISOString();
      projects.set(projectId, project);

      const job = generationJobs.get(jobId);
      job.status = 'complete';
      job.progress = 100;
      generationJobs.set(jobId, job);
    })
    .catch((err) => {
      project.status = 'failed';
      projects.set(projectId, project);

      const job = generationJobs.get(jobId);
      job.status = 'failed';
      job.error = err.message;
      generationJobs.set(jobId, job);
    });

  res.status(202).json({ jobId, projectId, message: 'Generation started' });
};

// ── GET /project/:id ──────────────────────────────────────────────
const getProject = (req, res) => {
  const { id } = req.params;
  const project = projects.get(id);

  if (!project) {
    return res.status(404).json({ error: 'Project not found' });
  }

  if (project.userId !== req.user.userId) {
    return res.status(403).json({ error: 'Access denied' });
  }

  // Attach current job progress if generating
  let jobProgress = null;
  if (project.status === 'generating') {
    for (const [, job] of generationJobs) {
      if (job.projectId === id && job.status === 'running') {
        jobProgress = {
          progress: job.progress || 0,
          currentStep: job.currentStep || 'Initializing...',
          steps: job.steps || [],
        };
        break;
      }
    }
  }

  res.json({ project, jobProgress });
};

// ── GET /project (list all for user) ─────────────────────────────
const listProjects = (req, res) => {
  const userProjects = [];
  for (const [, project] of projects) {
    if (project.userId === req.user.userId) {
      userProjects.push(project);
    }
  }

  userProjects.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
  res.json({ projects: userProjects });
};

// ── DELETE /project/:id ───────────────────────────────────────────
const deleteProject = (req, res) => {
  const { id } = req.params;
  const project = projects.get(id);

  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (project.userId !== req.user.userId) return res.status(403).json({ error: 'Access denied' });

  // Soft delete — mark as deleted, purge after 30 days (mocked)
  project.status = 'deleted';
  project.deletedAt = new Date().toISOString();
  projects.set(id, project);

  res.json({ message: 'Project deleted successfully' });
};

module.exports = { createProject, generateProject, getProject, listProjects, deleteProject };
