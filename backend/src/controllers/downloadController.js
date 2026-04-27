const { projects } = require('../utils/store');

// ── GET /download/:id ─────────────────────────────────────────────
// Auth gate: user must be logged in to download generated output.
// In production, this streams a ZIP of the generated React project.
const downloadProject = (req, res) => {
  const { id } = req.params;

  // Auth check — optionalAuthenticate attaches req.user if token is valid
  if (!req.user) {
    return res.status(401).json({
      error: 'Please sign in to download your generated project.',
      code: 'AUTH_REQUIRED',
    });
  }

  const project = projects.get(id);
  if (!project) return res.status(404).json({ error: 'Project not found' });
  if (project.userId !== req.user.userId) return res.status(403).json({ error: 'Access denied' });
  if (project.status !== 'complete') {
    return res.status(400).json({ error: 'Project generation is not yet complete' });
  }

  // ── Mock ZIP generation ──
  // In production: retrieve ZIP from S3/GCS and stream to client.
  // Here we return a JSON manifest describing what the ZIP would contain.
  const manifest = {
    projectName: project.name,
    generatedAt: project.generation?.generatedAt,
    designSystem: project.generation?.designSystem?.name,
    files: [
      'package.json',
      'src/App.tsx',
      'src/index.tsx',
      ...(project.generation?.components || []).map((c) => `src/components/${c.name}.tsx`),
      'src/styles/globals.css',
      'src/types/index.ts',
      'README.md',
    ],
    installCommand: 'npm install',
    runCommand: 'npm start',
    note: 'This is a mock manifest. Real download returns a ZIP file.',
  };

  // Simulate a file download response header
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', `attachment; filename="${project.name.replace(/\s+/g, '-')}-designforge.json"`);
  res.json(manifest);
};

module.exports = { downloadProject };
