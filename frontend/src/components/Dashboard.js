import React, { useState, useEffect } from 'react';

const CONTRACT_ADDRESS = "0x5fb36a0042f883e94d94a16fdbe13f46d9da0aa3";

const DEFAULT_DEGREES = [
  { certId: "CERT-2024-A001", student: "Ali Hassan", program: "BS Computer Science", university: "FAST-NUCES Karachi", cgpa: "3.72", status: "VALID" },
  { certId: "CERT-2024-A002", student: "Usman Ahmed", program: "MS Software Engineering", university: "FAST-NUCES Karachi", cgpa: "3.85", status: "VALID" },
  { certId: "CERT-2024-A003", student: "Ahmed Raza", program: "BS Software Engineering", university: "FAST-NUCES Karachi", cgpa: "3.55", status: "VALID" },
  { certId: "CERT-2024-B001", student: "Sara Malik", program: "MBA", university: "LUMS Lahore", cgpa: "3.90", status: "VALID" },
  { certId: "CERT-2024-B002", student: "Fatima Khan", program: "BS Electrical Engineering", university: "LUMS Lahore", cgpa: "3.65", status: "VALID" },
];

const DEFAULT_VERIFICATIONS = [
  { certId: "CERT-2024-A001", verifier: "Google Pakistan", result: "VALID", time: "2024-06-01 10:15:32" },
  { certId: "CERT-2024-B001", verifier: "Systems Ltd", result: "VALID", time: "2024-06-01 11:30:05" },
  { certId: "CERT-2024-A002", verifier: "Google Pakistan", result: "VALID", time: "2024-06-01 12:00:00" },
  { certId: "FAKE-DEG-9999", verifier: "Systems Ltd", result: "FRAUD", time: "2024-06-01 12:45:00" },
];

function Dashboard() {
  const [degrees, setDegrees] = useState([]);
  const [verifications, setVerifications] = useState(DEFAULT_VERIFICATIONS);

  useEffect(() => {
    // Load saved degrees from localStorage + default ones
    const saved = JSON.parse(localStorage.getItem('degrees') || '[]');
    setDegrees([...DEFAULT_DEGREES, ...saved]);

    // Load saved verifications
    const savedVerifs = JSON.parse(localStorage.getItem('verifications') || '[]');
    setVerifications([...DEFAULT_VERIFICATIONS, ...savedVerifs]);
  }, []);

  const fraudCount = verifications.filter(v => v.result === 'FRAUD').length;

  return (
    <div className="dashboard">
      <div className="stats-grid">
        <div className="stat-card purple">
          <div className="stat-num">{degrees.length}</div>
          <div className="stat-label">Degrees Issued</div>
        </div>
        <div className="stat-card green">
          <div className="stat-num">{verifications.length}</div>
          <div className="stat-label">Verifications</div>
        </div>
        <div className="stat-card red">
          <div className="stat-num">{fraudCount}</div>
          <div className="stat-label">Fraud Detected</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-num">13</div>
          <div className="stat-label">Block Number</div>
        </div>
      </div>

      <div className="grid2">
        <div className="card">
          <h3>Network Information</h3>
          <table className="table">
            <tbody>
              <tr><td>Network</td><td><b>Private Ethereum (Hardhat)</b></td></tr>
              <tr><td>Chain ID</td><td><b>31337</b></td></tr>
              <tr><td>RPC URL</td><td><b>http://127.0.0.1:8545</b></td></tr>
              <tr><td>Contract</td><td><b style={{fontSize:'11px'}}>{CONTRACT_ADDRESS}</b></td></tr>
              <tr><td>Consensus</td><td><b>Proof of Work</b></td></tr>
              <tr><td>Status</td><td><span className="badge green">Active</span></td></tr>
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3>Participants</h3>
          <table className="table">
            <tbody>
              <tr><td>🏛️ FAST-NUCES Karachi</td><td><span className="badge purple">University</span></td></tr>
              <tr><td>🏛️ LUMS Lahore</td><td><span className="badge purple">University</span></td></tr>
              <tr><td>💼 Google Pakistan</td><td><span className="badge blue">Employer</span></td></tr>
              <tr><td>💼 Systems Ltd</td><td><span className="badge blue">Employer</span></td></tr>
              <tr><td>🏢 HEC Pakistan</td><td><span className="badge orange">Regulator</span></td></tr>
              <tr><td>👨‍🎓 {degrees.length} Students</td><td><span className="badge gray">Student</span></td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3>Issued Degrees ({degrees.length})</h3>
        <table className="table">
          <thead>
            <tr><th>Cert ID</th><th>Student</th><th>Program</th><th>University</th><th>CGPA</th><th>Status</th></tr>
          </thead>
          <tbody>
            {degrees.map((d, i) => (
              <tr key={i}>
                <td style={{fontFamily:'monospace', fontSize:'12px'}}>{d.certId}</td>
                <td>{d.student}</td>
                <td>{d.program}</td>
                <td>{d.university}</td>
                <td>{d.cgpa}</td>
                <td><span className="badge green">{d.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="card">
        <h3>Recent Verifications ({verifications.length})</h3>
        <table className="table">
          <thead>
            <tr><th>Cert ID</th><th>Verifier</th><th>Result</th><th>Time</th></tr>
          </thead>
          <tbody>
            {verifications.map((v, i) => (
              <tr key={i}>
                <td style={{fontFamily:'monospace', fontSize:'12px'}}>{v.certId}</td>
                <td>{v.verifier}</td>
                <td><span className={`badge ${v.result === 'VALID' ? 'green' : 'red'}`}>{v.result}</span></td>
                <td>{v.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;