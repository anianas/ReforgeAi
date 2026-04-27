const Anthropic = require('@anthropic-ai/sdk');

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const DS_CONFIG = {
  material: {
    name: 'Material UI v5',
    pkg: '@mui/material',
    style: 'Material Design — ThemeProvider + createTheme, AppBar + Toolbar for header, Box sidebar with List/ListItemButton, Paper + Grid for stat cards, TableContainer/Table/TableHead/TableBody/TableRow/TableCell for data, Chip for status badges. Wrap everything in ThemeProvider.',
  },
  ant: {
    name: 'Ant Design 5.x',
    pkg: 'antd',
    style: 'Enterprise design — ConfigProvider wrapper, Layout/Header/Sider/Content, Menu with items prop (array of {key, label}), Card + Row/Col + Statistic for stats, Table with dataSource + columns array (use render for Tag status), Tag for status. No CSS imports needed in v5.',
  },
  carbon: {
    name: 'IBM Carbon v11',
    pkg: '@carbon/react',
    style: 'IBM design — Theme component wrapper with theme="g10", Header + HeaderName, SideNav + SideNavItems + SideNavLink, Tile for stat cards in a Grid/Column layout, DataTable with rows/headers arrays + Table/TableHead/TableRow/TableHeader/TableBody/TableCell, Tag for status.',
  },
  chakra: {
    name: 'Chakra UI v2',
    pkg: '@chakra-ui/react',
    style: 'Chakra — ChakraProvider wrapper with extendTheme, Flex/Box/HStack/VStack layout, Card/CardBody for stat cards, Table/Thead/Tbody/Tr/Th/Td + TableContainer for data, Badge with colorScheme prop, Avatar, Button with colorScheme.',
  },
  mantine: {
    name: 'Mantine v7',
    pkg: '@mantine/core',
    style: 'Mantine — MantineProvider wrapper, Box for layout, NavLink for sidebar items, Paper with withBorder for cards, Table with Table.Thead/Table.Tbody/Table.Tr/Table.Th/Table.Td dot notation, Badge with color + variant="light", SimpleGrid for stat grid, Button, Avatar, Group, Stack, Text, Title.',
  },
};

const TYPE_CONTEXT = {
  dashboard:  'analytics dashboard with KPI metric cards, a recent activity table, and overview stats',
  crm:        'CRM with contact/account list table, pipeline stats, deal status tracking',
  analytics:  'analytics platform with metric cards, performance data table, and trend indicators',
  admin:      'admin panel with user management table, role/permission badges, settings navigation',
};

async function generateComponentCode(projectType, prompt, designSystem) {
  const ds = DS_CONFIG[designSystem] || DS_CONFIG.material;
  const typeCtx = TYPE_CONTEXT[projectType] || TYPE_CONTEXT.dashboard;

  const message = await client.messages.create({
    model: 'claude-haiku-4-5-20251001',
    max_tokens: 4096,
    system: 'You are an expert React developer. You write clean, complete, working React components. You always return raw code only — no markdown fences, no explanations, nothing before the first import statement.',
    messages: [
      {
        role: 'user',
        content: `Generate a complete React component for a ${typeCtx}.

USER DESCRIPTION: ${prompt}
DESIGN SYSTEM: ${ds.name}
COMPONENT STYLE GUIDE: ${ds.style}

STRICT RULES:
- Import React from 'react' and all UI components from '${ds.pkg}' only
- Export a single default function named GeneratedApp
- Include: top header with app name + action button + avatar, sidebar with 5 nav items (first one active/selected), 3 stat cards in a row, and a data table with 4 columns (Name, Status, Value, Owner) and 4 realistic sample rows
- Sample data must relate to the user description
- Wrap in the library's required Provider (ConfigProvider / ChakraProvider / MantineProvider / ThemeProvider / Theme)
- Use height: '100vh' on the root element via style prop
- Status column must use the library's badge/tag/chip component with color variants (green=active, blue=lead/pending, gray=closed)
- No TypeScript, no external CSS imports, no comments

Return ONLY the JSX/JS code starting with import statements.`,
      },
    ],
  });

  return message.content[0].text.trim();
}

module.exports = { generateComponentCode };
