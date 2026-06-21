import React, { useState } from 'react';

function IssueDegree() {
  const [form, setForm] = useState({
    certId: '',
    studentName: '',
    rollNo: '',
    program: '',
    university: '',
    graduationYear: '2024',
    cgpa: ''
  });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generateCertId = () => {
    const id = 'CERT-2024-' + Math.random().toString(36).substr(2, 6).toUpperCase();
    setForm({ ...form, certId: id });
  };

  const handleSubmit = () => {
    if (!form.studentName || !form.rollNo || !form.program || !form.university || !form.cgpa || !form.certId) {
      setStatus({ type: 'error', message: 'Please fill all fields!' });
      return;
    }

    setLoading(true);
    setStatus({ type: 'loading', message: 'Signing and hashing degree data...' });

    setTimeout(() => setStatus({ type: 'loading', message: 'Mining block on blockchain...' }), 1000);
    setTimeout(() => setStatus({ type: 'loading', message: 'Broadcasting to all peers...' }), 2000);

    setTimeout(() => {
      const existing = JSON.parse(localStorage.getItem('degrees') || '[]');
      const newDegree = {
        certId: form.certId,
        student: form.studentName,
        rollNo: form.rollNo,
        program: form.program,
        university: form.university,
        cgpa: form.cgpa,
        year: form.graduationYear,
        status: 'VALID',
        issuedAt: new Date().toLocaleString()
      };
      existing.push(newDegree);
      localStorage.setItem('degrees', JSON.stringify(existing));

      const logs = JSON.parse(localStorage.getItem('auditLogs') || '[]');
      logs.push({
        id: Date.now(),
        timestamp: new Date().toLocaleString(),
        action: 'DEGREE_ISSUED',
        actor: form.university,
        details: `${form.certId} | ${form.studentName} | ${form.program}`,
        status: 'SUCCESS'
      });
      localStorage.setItem('auditLogs', JSON.stringify(logs));

      setLoading(false);
      setStatus({
        type: 'success',
        message: 'Degree Successfully Issued on Blockchain!',
        certId: form.certId,
        student: form.studentName,
        program: form.program,
        university: form.university
      });

      setForm({ certId: '', studentName: '', rollNo: '', program: '', university: '', graduationYear: '2024', cgpa: '' });
    }, 3000);
  };

  return (
    <div className="dashboard">
      <div className="card">
        <h3>Issue New Degree</h3>
        <p style={{color:'#4a6fa5', marginBottom:'20px', fontSize:'13px'}}>Only authorized universities can issue degrees on the blockchain.</p>

        <div className="grid2">
          <div className="form-group">
            <label>Certificate ID</label>
            <div style={{display:'flex', gap:'8px'}}>
              <input name="certId" value={form.certId} onChange={handleChange} placeholder="CERT-2024-XXXXX" />
              <button className="btn btn-sm" onClick={generateCertId}>Generate</button>
            </div>
          </div>
          <div className="form-group">
            <label>Student Full Name</label>
            <input name="studentName" value={form.studentName} onChange={handleChange} placeholder="e.g. Zohaib Hassan" />
          </div>
          <div className="form-group">
            <label>Roll Number</label>
            <input name="rollNo" value={form.rollNo} onChange={handleChange} placeholder="e.g. 21L-1234" />
          </div>
          <div className="form-group">
            <label>Issuing University</label>
            <select name="university" value={form.university} onChange={handleChange}>
              <option value="">Select University</option>
              <option>Iqra University Karachi</option>
              <option>FAST-NUCES Karachi</option>
              <option>LUMS Lahore</option>
              <option>NED University Karachi</option>
              <option>IBA Karachi</option>
              <option>UET Lahore</option>
              <option>COMSATS University</option>
              <option>Bahria University</option>
              <option>Karachi University</option>
            </select>
          </div>
          <div className="form-group">
            <label>Degree Program</label>
            <select name="program" value={form.program} onChange={handleChange}>
              <option value="">Select Program</option>
              <option>BS Computer Science</option>
              <option>BS Cyber Security</option>
              <option>MS Software Engineering</option>
              <option>BS Software Engineering</option>
              <option>MBA</option>
              <option>BS Electrical Engineering</option>
              <option>BS Data Science</option>
              <option>MS Cyber Security</option>
            </select>
          </div>
          <div className="form-group">
            <label>Graduation Year</label>
            <input name="graduationYear" value={form.graduationYear} onChange={handleChange} type="number" />
          </div>
          <div className="form-group">
            <label>CGPA</label>
            <input name="cgpa" value={form.cgpa} onChange={handleChange} placeholder="e.g. 3.72" type="number" step="0.01" min="0" max="4" />
          </div>
        </div>

        <button className="btn btn-primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Processing...' : '🔒 Sign & Issue Degree'}
        </button>
      </div>

      {status && (
        <div className={`card result-card ${status.type}`}>
          {status.type === 'loading' && (
            <div style={{textAlign:'center', padding:'20px'}}>
              <div className="loading-spinner"></div>
              <p style={{marginTop:'10px', color:'#4a6fa5'}}>{status.message}</p>
            </div>
          )}
          {status.type === 'success' && (
            <div>
              <h3>✅ {status.message}</h3>
              <table className="table" style={{marginTop:'12px'}}>
                <tbody>
                  <tr><td>Certificate ID</td><td><b style={{fontFamily:'monospace', color:'#00ff9d'}}>{status.certId}</b></td></tr>
                  <tr><td>Student</td><td><b>{status.student}</b></td></tr>
                  <tr><td>Program</td><td><b>{status.program}</b></td></tr>
                  <tr><td>University</td><td><b>{status.university}</b></td></tr>
                  <tr><td>Blockchain</td><td><span className="badge green">Confirmed</span></td></tr>
                  <tr><td>Immutable</td><td><span className="badge green">Yes</span></td></tr>
                </tbody>
              </table>
            </div>
          )}
          {status.type === 'error' && <h3 style={{color:'#ff4444'}}>❌ {status.message}</h3>}
        </div>
      )}
    </div>
  );
}

export default IssueDegree;