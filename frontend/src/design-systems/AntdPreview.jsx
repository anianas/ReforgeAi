import React from 'react';
import { ConfigProvider, Layout, Menu, Table, Tag, Button, Card, Row, Col, Space, Typography, Avatar } from 'antd';

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const TABLE_DATA = [
  { key: '1', name: 'Acme Corp', status: 'Active', value: '$124K', owner: 'J. Davis' },
  { key: '2', name: 'Globex Inc', status: 'Lead', value: '$89K', owner: 'S. Mills' },
  { key: '3', name: 'Initech', status: 'Closed', value: '$210K', owner: 'B. Scott' },
  { key: '4', name: 'Umbrella Ltd', status: 'Active', value: '$54K', owner: 'A. Kim' },
];

const COLUMNS = [
  { title: 'Company', dataIndex: 'name', key: 'name', render: (v) => <Text strong style={{ fontSize: 12 }}>{v}</Text> },
  {
    title: 'Status', dataIndex: 'status', key: 'status',
    render: (s) => <Tag color={s === 'Active' ? 'green' : s === 'Lead' ? 'blue' : 'default'} style={{ fontSize: 10 }}>{s}</Tag>,
  },
  { title: 'Value', dataIndex: 'value', key: 'value' },
  { title: 'Owner', dataIndex: 'owner', key: 'owner' },
];

const NAV_ITEMS = ['Overview', 'Contacts', 'Pipeline', 'Reports', 'Settings'].map((label, i) => ({
  key: String(i + 1),
  label,
}));

const STATS = [
  { title: 'Total Revenue', value: '$847K' },
  { title: 'Active Deals', value: '142' },
  { title: 'Closed / Month', value: '28' },
];

const AntdPreview = () => (
  <ConfigProvider theme={{ token: { colorPrimary: '#1677FF', borderRadius: 6, fontSize: 12 } }}>
    <Layout style={{ height: '100%', background: '#fff' }}>
      <Header
        style={{
          background: '#fff',
          borderBottom: '1px solid #f0f0f0',
          padding: '0 16px',
          height: 48,
          lineHeight: '48px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Space size={8}>
          <div style={{ width: 22, height: 22, background: '#1677FF', borderRadius: 4 }} />
          <Text strong style={{ fontSize: 13 }}>DesignForge CRM</Text>
        </Space>
        <Space size={8}>
          <Button type="primary" size="small">+ New Deal</Button>
          <Avatar size="small" style={{ background: '#1677FF', fontSize: 10 }}>JD</Avatar>
        </Space>
      </Header>

      <Layout style={{ background: '#fff', flex: 1, minHeight: 0 }}>
        <Sider width={148} style={{ background: '#fafafa', borderRight: '1px solid #f0f0f0', overflow: 'auto' }}>
          <Menu
            mode="inline"
            defaultSelectedKeys={['1']}
            style={{ background: '#fafafa', border: 'none', fontSize: 12 }}
            items={NAV_ITEMS}
          />
        </Sider>

        <Content style={{ padding: 14, background: '#fff', overflow: 'auto' }}>
          <Row gutter={[10, 10]} style={{ marginBottom: 14 }}>
            {STATS.map((s) => (
              <Col span={8} key={s.title}>
                <Card size="small" styles={{ body: { padding: 12 } }}>
                  <div style={{ fontSize: 10, color: '#888', marginBottom: 4 }}>{s.title}</div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: '#1677FF' }}>{s.value}</div>
                </Card>
              </Col>
            ))}
          </Row>

          <Table
            dataSource={TABLE_DATA}
            columns={COLUMNS}
            size="small"
            pagination={false}
            style={{ fontSize: 12 }}
          />
        </Content>
      </Layout>
    </Layout>
  </ConfigProvider>
);

export default AntdPreview;
