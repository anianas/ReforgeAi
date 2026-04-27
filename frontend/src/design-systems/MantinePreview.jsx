import React from 'react';
import { MantineProvider, Box, Text, Badge, Button, Avatar, Table, Group, SimpleGrid, Paper, NavLink } from '@mantine/core';
import '@mantine/core/styles.css';

const NAV_ITEMS = ['Overview', 'Contacts', 'Pipeline', 'Reports', 'Settings'];

const TABLE_DATA = [
  { name: 'Acme Corp', status: 'Active', value: '$124K', owner: 'J. Davis' },
  { name: 'Globex Inc', status: 'Lead', value: '$89K', owner: 'S. Mills' },
  { name: 'Initech', status: 'Closed', value: '$210K', owner: 'B. Scott' },
  { name: 'Umbrella Ltd', status: 'Active', value: '$54K', owner: 'A. Kim' },
];

const statusColor = (s) => ({ Active: 'green', Lead: 'blue', Closed: 'gray' }[s] || 'gray');

const MantinePreview = () => (
  <MantineProvider>
    <Box style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#f8f9fa' }}>
      {/* Header */}
      <Box
        style={{
          height: 48, background: 'white', borderBottom: '1px solid #dee2e6',
          display: 'flex', alignItems: 'center', padding: '0 16px',
          justifyContent: 'space-between', flexShrink: 0,
        }}
      >
        <Group gap="xs">
          <Box style={{ width: 20, height: 20, background: '#228be6', borderRadius: 4 }} />
          <Text fw={700} size="sm">DesignForge CRM</Text>
        </Group>
        <Group gap="xs">
          <Button size="xs" variant="filled">+ New Deal</Button>
          <Avatar size="sm" color="blue" radius="xl">JD</Avatar>
        </Group>
      </Box>

      <Box style={{ display: 'flex', flex: 1, minHeight: 0 }}>
        {/* Sidebar */}
        <Box style={{ width: 150, background: 'white', borderRight: '1px solid #dee2e6', paddingTop: 8, flexShrink: 0, overflow: 'auto' }}>
          {NAV_ITEMS.map((item, i) => (
            <NavLink
              key={item}
              label={item}
              active={i === 0}
              style={{ fontSize: 13 }}
            />
          ))}
        </Box>

        {/* Main */}
        <Box style={{ flex: 1, padding: 14, overflow: 'auto' }}>
          <SimpleGrid cols={3} spacing="sm" mb="md">
            {[
              { label: 'Total Revenue', val: '$847K' },
              { label: 'Active Deals', val: '142' },
              { label: 'Closed', val: '28' },
            ].map((s) => (
              <Paper key={s.label} p="sm" withBorder radius="md" shadow="xs">
                <Text size="xs" c="dimmed">{s.label}</Text>
                <Text fw={700} size="xl" c="blue">{s.val}</Text>
              </Paper>
            ))}
          </SimpleGrid>

          <Paper withBorder radius="md" shadow="xs">
            <Table striped highlightOnHover fz="xs">
              <Table.Thead>
                <Table.Tr>
                  {['Company', 'Status', 'Value', 'Owner'].map((h) => (
                    <Table.Th key={h}>{h}</Table.Th>
                  ))}
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {TABLE_DATA.map((row) => (
                  <Table.Tr key={row.name}>
                    <Table.Td fw={600}>{row.name}</Table.Td>
                    <Table.Td>
                      <Badge color={statusColor(row.status)} size="xs" variant="light">{row.status}</Badge>
                    </Table.Td>
                    <Table.Td>{row.value}</Table.Td>
                    <Table.Td c="dimmed">{row.owner}</Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Paper>
        </Box>
      </Box>
    </Box>
  </MantineProvider>
);

export default MantinePreview;
