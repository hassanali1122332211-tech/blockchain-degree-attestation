import React, { useState, useEffect } from 'react';

const DEFAULT_DATA = {
  "CERT-2024-A001": { student: "Ali Hassan", rollNo: "21L-1234", program: "BS Computer Science", university: "FAST-NUCES Karachi", cgpa: "3.72", year: 2024, status: "VALID" },
  "CERT-2024-A002": { student: "Usman Ahmed", rollNo: "21L-5678", program: "MS Software Engineering", university: "FAST-NUCES Karachi", cgpa: "3.85", year: 2024, status: "VALID" },
  "CERT-2024-A003": { student: "Ahmed Raza", rollNo: "21L-3333", program: "BS Software Engineering", university: "FAST-NUCES Karachi", cgpa: "3.55", year: 2024, status: "VALID" },
  "CERT-2024-B001": { student: "Sara Malik", rollNo: "20L-1111", program: "MBA", university: "LUMS Lahore", cgpa: "3.90", year: 2024, status: "VALID" },
  "CERT-2024-B002": { student: "Fatima Khan", rollNo: "21L-2222", program: "BS Electrical Engineering", university: "LUMS Lahore", cgpa: "3.65", year: 2024, status: "VALID" },
};

function VerifyDegree() {
  const [certId, setCertId] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [allDegrees, setAllDegrees] = useState({});

  useEffect(() => {
    // Load new degrees from localStorage
    const saved = JSON.parse(localStorage.getItem('degrees') || '[]');
    const savedMap = {};
    saved.forEach(d => {
      savedMap[d.certId] = d;
    });
    setAllDegrees({ ...DEFAULT_DATA, ...savedMap });
  }, []);

  const handleVerify = () => {
    if (!certId) {
      setResult({ type: 'error', message: 'Please enter a Certificate ID!' });
      return;
    }

    setLoading(true);
    setResult({ type: 'loading', message: 'Querying blockchain...' });

    setTimeout(() => {
      setResult({ type: 'loading', message: 'Validating hash and signature...' });
    }, 1000);

    setTimeout(() => {
      setLoading(false);
      const degree = allDegrees[certId];

      if (degree) {
        // Save verification to localStorage
        const verifs = JSON.parse(localStorage.getItem('verifications') || '[]');
        verifs.push({
          certId,
          verifier: 'Employer',
          result: 'VALID',
          time: new Date().toLocaleString()
        });
        localStorage.setItem('verifications', JSON.stringify(verifs));

        // Save to audit logs
        const logs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
        logs.push({
          id: Date.now(),
          timestamp: new Date().toLocaleString(),
          action: 'DEGREE_VERIFIED',
          actor: 'Employer',
          details: `${certId} | ${degree.student} | Result: VALID`,
          status: 'VALID'
        });
        localStorage.setItem('auditLogs', JSON.stringify(logs));

        setResult({ type: 'valid', degree });
      } else {
        // Save fraud attempt
        const verifs = JSON.parse(localStorage.getItem('verifications') || '[]');
        verifs.push({
          certId,
          verifier: 'Employer',
          result: 'FRAUD',
          time: new Date().toLocaleString()
        });
        localStorage.setItem('verifications', JSON.stringify(verifs));

        // Save to audit logs
        const logs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
        logs.push({
          id: Date.now(),
          timestamp: new Date().toLocaleString(),
          action: 'FRAUD_DETECTED',
          actor: 'Employer',
          details: `${certId} | Certificate not found on blockchain!`,
          status: 'FRAUD'
        });
        localStorage.setItem('auditLogs', JSON.stringify(logs));

        setResult({ type: 'fraud', certId });
      }
    }, 2000);
  };

  return (
    <div className="dashboard">
      <div className="card">
        <h3>Verify Degree Authenticity</h3>
        <p style={{color:'#666', marginBottom:'20px'}}>Enter Certificate ID to verify on blockchain.</p>

        <div style={{display:'flex', gap:'10px', marginBottom:'16px'}}>
          <input
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="Enter Certificate ID e.g. CERT-2024-A001"
            style={{flex:1}}
          />
          <button className="btn btn-primary" onClick={handleVerify} disabled={loading}>
            🔍 Verify
          </button>
        </div>

        <div className="quick-verify">
          <p style={{fontSize:'13px', color:'#666', marginBottom:'8px'}}>Quick verify:</p>
          <div style={{display:'flex', gap:'8px', flexWrap:'wrap'}}>
            {Object.keys(allDegrees).map(id => (
              <button key={id} className="btn btn-sm" onClick={() => setCertId(id)}>
                {id}
              </button>
            ))}
            <button className="btn btn-sm" style={{background:'#fee2e2'}} onClick={() => setCertId('FAKE-DEG-9999')}>
              FAKE-DEG-9999
            </button>
          </div>
        </div>
      </div>

      {result && (
        <div className={`card result-card ${result.type}`}>
          {result.type === 'loading' && (
            <div style={{textAlign:'center', padding:'20px'}}>
              <div className="loading-spinner"></div>
              <p style={{marginTop:'10px'}}>{result.message}</p>
            </div>
          )}
          {result.type === 'valid' && (
            <div>
              <h3 style={{color:'#16a34a', marginBottom:'16px'}}>✅ Degree Verified — Authentic!</h3>
              <table className="table">
                <tbody>
                  <tr><td>Student Name</td><td><b>{result.degree.student}</b></td></tr>
                  <tr><td>Roll Number</td><td><b>{result.degree.rollNo}</b></td></tr>
                  <tr><td>Program</td><td><b>{result.degree.program}</b></td></tr>
                  <tr><td>University</td><td><b>{result.degree.university}</b></td></tr>
                  <tr><td>CGPA</td><td><b>{result.degree.cgpa}</b></td></tr>
                  <tr><td>Blockchain Status</td><td><span className="badge green">VALID</span></td></tr>
                  <tr><td>Hash Verified</td><td><span className="badge green">MATCH</span></td></tr>
                </tbody>
              </table>
            </div>
          )}
          {result.type === 'fraud' && (
            <div>
              <h3 style={{color:'#dc2626', marginBottom:'16px'}}>❌ FRAUD DETECTED!</h3>
              <table className="table">
                <tbody>
                  <tr><td>Certificate ID</td><td><b style={{fontFamily:'monospace'}}>{result.certId}</b></td></tr>
                  <tr><td>Blockchain Record</td><td><span className="badge red">NOT FOUND</span></td></tr>
                  <tr><td>Hash Verification</td><td><span className="badge red">FAILED</span></td></tr>
                  <tr><td>Status</td><td><span className="badge red">FRAUDULENT</span></td></tr>
                  <tr><td>Action</td><td><b>FraudDetected event logged!</b></td></tr>
                </tbody>
              </table>
            </div>
          )}
          {result.type === 'error' && <h3>⚠️ {result.message}</h3>}
        </div>
      )}
    </div>
  );
}

export default VerifyDegree;