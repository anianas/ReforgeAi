import React from 'react';

// IBM Carbon design language replicated via inline styles.
// @carbon/react's CSS is a global reset that would conflict with the app's dark theme,
// so we faithfully reproduce Carbon's visual tokens inline instead.

const C = {
  blue60: '#0F62FE',
  gray10: '#f4f4f4',
  gray20: '#e0e0e0',
  gray30: '#c6c6c6',
  gray90: '#262626',
  gray100: '#161616',
  white: '#ffffff',
  text01: '#161616',
  text02: '#525252',
  green30: '#a7f0ba',
  green60: '#0e6027',
  greenBg: '#defbe6',
  blue20: '#d0e2ff',
  blue70: '#0043ce',
  blueBg: '#edf5ff',
};

const TABLE_DATA = [
  { name: 'Acme Corp', status: 'Active', value: '$124K', owner: 'J. Davis' },
  { name: 'Globex Inc', status: 'Lead', value: '$89K', owner: 'S. Mills' },
  { name: 'Initech', status: 'Closed', value: '$210K', owner: 'B. Scott' },
  { name: 'Umbrella Ltd', status: 'Active', value: '$54K', owner: 'A. Kim' },
];

const NAV_ITEMS = ['Overview', 'Contacts', 'Pipeline', 'Reports', 'Settings'];

const statusTag = (s) => ({
  Active: { bg: C.greenBg, color: C.green60, border: C.green30 },
  Lead:   { bg: C.blueBg,  color: C.blue70,  border: C.blue20 },
  Closed: { bg: C.gray10,  color: C.text02,   border: C.gray30 },
}[s] || { bg: C.gray10, color: C.text02, border: C.gray30 });

const base = { fontFamily: "'IBM Plex Sans', 'Helvetica Neue', Arial, sans-serif", fontSize: 12, color: C.text01 };

const CarbonPreview = () => (
  <div style={{ ...base, display: 'flex', flexDirection: 'column', height: '100%', background: C.white }}>
    {/* Global header */}
    <div style={{ height: 48, background: C.gray100, display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between', flexShrink: 0 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 20, height: 20, background: C.blue60 }} />
        <span style={{ color: '#f4f4f4', fontSize: 14, fontWeight: 600, letterSpacing: 0.16 }}>DesignForge CRM</span>
      </div>
      <button style={{ background: C.blue60, color: C.white, border: 'none', padding: '7px 15px', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit', fontWeight: 400 }}>
        + New Deal
      </button>
    </div>

    <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
      {/* Side nav */}
      <div style={{ width: 200, background: C.gray10, borderRight: `1px solid ${C.gray20}`, flexShrink: 0, overflow: 'auto' }}>
        {NAV_ITEMS.map((item, i) => (
          <div
            key={item}
            style={{
              padding: '10px 16px',
              borderLeft: `3px solid ${i === 0 ? C.blue60 : 'transparent'}`,
              background: i === 0 ? C.white : 'transparent',
              color: i === 0 ? C.blue60 : C.text02,
              fontWeight: i === 0 ? 600 : 400,
              cursor: 'pointer',
              fontSize: 13,
            }}
          >
            {item}
          </div>
        ))}
      </div>

      {/* Main content */}
      <div style={{ flex: 1, padding: 16, background: C.gray10, overflow: 'auto' }}>
        {/* Stat tiles — Carbon uses 1px gaps between tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1, marginBottom: 16, background: C.gray20 }}>
          {[
            { label: 'Total Revenue', val: '$847K' },
            { label: 'Active Deals', val: '142' },
            { label: 'Closed / Month', val: '28' },
          ].map((s) => (
            <div key={s.label} style={{ background: C.white, padding: '16px 20px' }}>
              <div style={{ fontSize: 11, color: C.text02, marginBottom: 8, letterSpacing: 0.32, textTransform: 'uppercase' }}>{s.label}</div>
              <div style={{ fontSize: 26, fontWeight: 300, color: C.text01 }}>{s.val}</div>
            </div>
          ))}
        </div>

        {/* Data table */}
        <div style={{ background: C.white, border: `1px solid ${C.gray20}` }}>
          <div style={{ padding: '12px 16px', borderBottom: `1px solid ${C.gray20}`, fontSize: 13, fontWeight: 600 }}>Accounts</div>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12 }}>
            <thead>
              <tr style={{ background: C.gray10, borderBottom: `1px solid ${C.gray20}` }}>
                {['Company', 'Status', 'Value', 'Owner'].map((h) => (
                  <th key={h} style={{ padding: '8px 16px', textAlign: 'left', fontWeight: 600, fontSize: 11, color: C.text02, letterSpacing: 0.32 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {TABLE_DATA.map((row, i) => {
                const t = statusTag(row.status);
                return (
                  <tr key={row.name} style={{ borderBottom: `1px solid ${C.gray20}`, background: i % 2 === 0 ? C.white : '#fafafa' }}>
                    <td style={{ padding: '8px 16px', fontWeight: 500 }}>{row.name}</td>
                    <td style={{ padding: '8px 16px' }}>
                      <span style={{ background: t.bg, color: t.color, border: `1px solid ${t.border}`, padding: '1px 8px', fontSize: 11 }}>
                        {row.status}
                      </span>
                    </td>
                    <td style={{ padding: '8px 16px' }}>{row.value}</td>
                    <td style={{ padding: '8px 16px', color: C.text02 }}>{row.owner}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

export default CarbonPreview;
