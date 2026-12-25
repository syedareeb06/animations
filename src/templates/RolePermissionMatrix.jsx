import { useState } from 'react';
import './templates.css';

const PERMS = ['Read', 'Write', 'Deploy', 'Billing'];
const ROLES = ['Owner', 'Editor', 'Viewer'];
const INITIAL = {
  Owner: { Read: true, Write: true, Deploy: true, Billing: true },
  Editor: { Read: true, Write: true, Deploy: true, Billing: false },
  Viewer: { Read: true, Write: false, Deploy: false, Billing: false }
};

export default function RolePermissionMatrix() {
  const [matrix, setMatrix] = useState(INITIAL);

  const toggle = (role, perm) => {
    setMatrix(m => ({ ...m, [role]: { ...m[role], [perm]: !m[role][perm] } }));
  };

  const countGranted = role => PERMS.filter(p => matrix[role][p]).length;

  return (
    <div className="tpl-card tpl-rpm-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.88rem' }}>Role Permissions</strong>
        <button type="button" className="tpl-rpm-reset" onClick={() => setMatrix(INITIAL)}>Reset</button>
      </div>
      <div className="tpl-rpm-grid">
        <span className="tpl-rpm-hdr">Role</span>
        {PERMS.map(p => <span key={p} className="tpl-rpm-hdr tpl-rpm-center">{p}</span>)}
        {ROLES.map(role => (
          <div key={role} className="tpl-rpm-row">
            <span className="tpl-rpm-role">{role} <small>{countGranted(role)}/4</small></span>
            {PERMS.map(perm => {
              const on = matrix[role][perm];
              return (
                <button
                  key={perm}
                  type="button"
                  aria-label={`${role} ${perm}`}
                  className={`tpl-rpm-cell ${on ? 'on' : ''}`}
                  onClick={() => toggle(role, perm)}
                >
                  {on ? '✓' : '—'}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
