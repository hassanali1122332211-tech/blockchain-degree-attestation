import React, { useState, useEffect } from 'react';

const DEFAULT_LOGS = [
  { id: 1, timestamp: "2024-06-01 10:00:01", action: "NETWORK_SETUP", actor: "HEC Pakistan (Regulator)", details: "Private blockchain network initialized", status: "SUCCESS" },
  { id: 2, timestamp: "2024-06-01 10:00:02", action: "ROLE_ASSIGNED", actor: "HEC Pakistan (Regulator)", details: "FAST-NUCES Karachi assigned UNIVERSITY role", status: "SUCCESS" },
  { id: 3, timestamp: "2024-06-01 10:00:03", action: "ROLE_ASSIGNED", actor: "HEC Pakistan (Regulator)", details: "LUMS Lahore assigned UNIVERSITY role", status: "SUCCESS" },
  { id: 4, timestamp: "2024-06-01 10:00:04", action: "ROLE_ASSIGNED", actor: "HEC Pakistan (Regulator)", details: "Google Pakistan assigned EMPLOYER role", status: "SUCCESS" },
  { id: 5, timestamp: "2024-06-01 10:00:05", action: "ROLE_ASSIGNED", actor: "HEC Pakistan (Regulator)", details: "Systems Ltd assigned EMPLOYER role", status: "SUCCESS" },
  { id: 6, timestamp: "2024-06-01 10:15:32", action: "DEGREE_ISSUED", actor: "FAST-NUCES Karachi", details: "CERT-2024-A001 | Ali Hassan | BS Computer Science", status: "SUCCESS" },
  { id: 7, timestamp: "2024-06-01 10:16:10", action: "DEGREE_ISSUED", actor: "FAST-NUCES Karachi", details: "CERT-2024-A002 | Usman Ahmed | MS Software Engineering", status: "SUCCESS" },
  { id: 8, timestamp: "2024-06-01 10:17:05", action: "DEGREE_ISSUED", actor: "LUMS Lahore", details: "CERT-2024-B001 | Sara Malik | MBA", status: "SUCCESS" },
  { id: 9, timestamp: "2024-06-01 10:18:00", action: "DEGREE_ISSUED", actor: "LUMS Lahore", details: "CERT-2024-B002 | Fatima Khan | BS Electrical Engineering", status: "SUCCESS" },
  { id: 10, timestamp: "2024-06-01 10:19:00", action: "DEGREE_ISSUED", actor: "FAST-NUCES Karachi", details: "CERT-2024-A003 | Ahmed Raza | BS Software Engineering", status: "SUCCESS" },
  { id: 11, timestamp: "2024-06-01 11:30:05", action: "DEGREE_VERIFIED", actor: "Google Pakistan", details: "CERT-2024-A001 | Ali Hassan | Result: VALID", status: "VALID" },
  { id: 12, timestamp: "2024-06-01 12:00:00", action: "DEGREE_VERIFIED", actor: "Systems Ltd", details: "CERT-2024-B001 | Sara Malik | Result: VALID", status: "VALID" },
  { id: 13, timestamp: "2024-06-01 12:30:00", action: "DEGREE_VERIFIED", actor: "Google Pakistan", details: "CERT-2024-A002 | Usman Ahmed | Result: VALID", status: "VALID" },
  { id: 14, timestamp: "2024-06-01 12:45:00", action: "FRAUD_DETECTED", actor: "Systems Ltd", details: "FAKE-DEG-9999 | Certificate not found on blockchain!", status: "FRAUD" },
  { id: 15, timestamp: "2024-06-01 12:46:00", action: "UNAUTHORIZED_ACCESS", actor: "Unknown (0x742d...)", details: "Attempted to issue degree without UNIVERSITY role", status: "BLOCKED" },
];

const ACTION_COLORS = {
  NETWORK_SETUP: 'blue',
  ROLE_ASSIGNED: 'purple',
  DEGREE_ISSUED: 'green',
  DEGREE_VERIFIED: 'green',
  FRAUD_DETECTED: 'red',
  UNAUTHORIZED_ACCESS: 'red',
};

function AuditLogs() {
  const [filter, setFilter] = useState('ALL');
  const [allLogs, setAllLogs] = useState([]);

  useEffect(() => {
    const savedLogs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
    setAllLogs([...DEFAULT_LOGS, ...savedLogs]);
  }, []);

  const filtered = filter === 'ALL' ? allLogs : allLogs.filter(l => l.action === filter);

  const counts = {
    issued: allLogs.filter(l => l.action === 'DEGREE_ISSUED').length,
    verified: allLogs.filter(l => l.action === 'DEGREE_VERIFIED').length,
    fraud: allLogs.filter(l => l.action === 'FRAUD_DETECTED').length,
    blocked: allLogs.filter(l => l.action === 'UNAUTHORIZED_ACCESS').length,
  };

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card green">
          <div className="stat-num">{counts.issued}</div>
          <div className="stat-label">Degrees Issued</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-num">{counts.verified}</div>
          <div className="stat-label">Verifications</div>
        </div>
        <div className="stat-card red">
          <div className="stat-num">{counts.fraud}</div>
          <div className="stat-label">Fraud Detected</div>
        </div>
        <div className="stat-card orange">
          <div className="stat-num">{counts.blocked}</div>
          <div className="stat-label">Unauthorized Attempts</div>
        </div>
      </div>

      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'16px'}}>
          <h3>Blockchain Transaction Logs ({allLogs.length} total)</h3>
          <select value={filter} onChange={(e) => setFilter(e.target.value)} style={{padding:'6px 10px', borderRadius:'6px', border:'1px solid #ddd'}}>
            <option value="ALL">All Events</option>
            <option value="DEGREE_ISSUED">Degree Issued</option>
            <option value="DEGREE_VERIFIED">Degree Verified</option>
            <option value="FRAUD_DETECTED">Fraud Detected</option>
            <option value="UNAUTHORIZED_ACCESS">Unauthorized Access</option>
            <option value="ROLE_ASSIGNED">Role Assigned</option>
          </select>
        </div>

        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Timestamp</th>
              <th>Action</th>
              <th>Actor</th>
              <th>Details</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((log, i) => (
              <tr key={i}>
                <td style={{fontFamily:'monospace', fontSize:'12px'}}>{i + 1}</td>
                <td style={{fontSize:'12px'}}>{log.timestamp}</td>
                <td><span className={`badge ${ACTION_COLORS[log.action] || 'gray'}`} style={{fontSize:'10px'}}>{log.action}</span></td>
                <td style={{fontSize:'12px'}}>{log.actor}</td>
                <td style={{fontSize:'12px'}}>{log.details}</td>
                <td>
                  <span className={`badge ${log.status === 'SUCCESS' || log.status === 'VALID' ? 'green' : log.status === 'FRAUD' || log.status === 'BLOCKED' ? 'red' : 'gray'}`}>
                    {log.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AuditLogs;