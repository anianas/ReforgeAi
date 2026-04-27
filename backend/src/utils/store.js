// ─────────────────────────────────────────────────────────────────────────────
// Mock In-Memory Database
// Replace with PostgreSQL + Supabase in production
// ─────────────────────────────────────────────────────────────────────────────

const users = new Map();
const projects = new Map();
const generationJobs = new Map();

// Seed a demo user for easy testing
users.set('demo@designforge.ai', {
  id: 'usr_demo_001',
  email: 'demo@designforge.ai',
  // bcrypt hash of 'password123'
  passwordHash: '$2a$10$kp1QqB9eLCUhHv3OKVZVpOR2A3/NmCi8T.T5j8ShClDip0rdjar3O',
  name: 'Demo User',
  createdAt: new Date('2026-01-15').toISOString(),
  plan: 'free',
});

module.exports = { users, projects, generationJobs };
