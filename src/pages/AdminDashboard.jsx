import { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';

export default function AdminDashboard() {
  const { donations, volunteers, campaigns, createCampaign } = useContext(StoreContext);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newCamp, setNewCamp] = useState({ title: '', category: 'Education', target: '', description: '' });

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  const handleAddCampaign = (e) => {
    e.preventDefault();
    createCampaign({
      title: newCamp.title,
      category: newCamp.category,
      target: Number(newCamp.target),
      description: newCamp.description
    });
    setShowAddModal(false);
    setNewCamp({ title: '', category: 'Education', target: '', description: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center" style={{ marginBottom: '2rem' }}>
        <h2>Admin Dashboard</h2>
        <button className="btn btn-primary" onClick={() => setShowAddModal(true)}>+ New Campaign</button>
      </div>

      {/* Analytics Overview */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Total Donations</p>
          <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.75rem' }}>{formatCurrency(donations.total)}</h3>
          <p style={{ color: 'var(--primary-green)', fontSize: '0.85rem', marginTop: '0.5rem' }}>+ {donations.count} transactions</p>
        </div>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Registered Volunteers</p>
          <h3 style={{ color: 'var(--primary-green)', fontSize: '1.75rem' }}>{volunteers.total.toLocaleString()}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Total active members</p>
        </div>
        <div style={{ background: 'white', padding: '1.5rem', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)', boxShadow: '0 4px 6px rgba(0,0,0,0.02)' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Active Campaigns</p>
          <h3 style={{ color: 'var(--primary-blue)', fontSize: '1.75rem' }}>{campaigns.length}</h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', marginTop: '0.5rem' }}>Ongoing initiatives</p>
        </div>
      </div>

      {/* Campaigns Table */}
      <div style={{ background: 'white', borderRadius: '16px', border: '1px solid rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
          <h3 style={{ fontSize: '1.25rem' }}>Manage Campaigns</h3>
        </div>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ background: 'var(--bg-light)', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Campaign</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Category</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Progress</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Target</th>
                <th style={{ padding: '1rem 1.5rem', fontWeight: 600 }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map(camp => {
                const percent = Math.min((camp.raised / camp.target) * 100, 100);
                return (
                  <tr key={camp.id} style={{ borderBottom: '1px solid rgba(0,0,0,0.05)' }}>
                    <td style={{ padding: '1rem 1.5rem', fontWeight: 500 }}>{camp.title}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ background: 'var(--bg-light)', padding: '0.25rem 0.75rem', borderRadius: '50px', fontSize: '0.85rem' }}>
                        {camp.category}
                      </span>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <div className="flex items-center gap-4">
                        <div style={{ flex: 1, height: '6px', background: 'rgba(0,0,0,0.05)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ width: `${percent}%`, height: '100%', background: 'var(--primary-blue)' }}></div>
                        </div>
                        <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>{Math.round(percent)}%</span>
                      </div>
                    </td>
                    <td style={{ padding: '1rem 1.5rem' }}>{formatCurrency(camp.target)}</td>
                    <td style={{ padding: '1rem 1.5rem' }}>
                      <span style={{ color: percent >= 100 ? 'var(--primary-green)' : 'var(--primary-blue)', fontWeight: 600, fontSize: '0.85rem' }}>
                        {percent >= 100 ? 'Completed' : 'Active'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Campaign Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setShowAddModal(false)}>&times;</span>
            <h2 style={{ marginBottom: '1.5rem' }}>Create New Campaign</h2>
            <form onSubmit={handleAddCampaign}>
              <div className="form-group">
                <label>Campaign Title</label>
                <input type="text" className="form-control" value={newCamp.title} onChange={e => setNewCamp({...newCamp, title: e.target.value})} required />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select className="form-control" value={newCamp.category} onChange={e => setNewCamp({...newCamp, category: e.target.value})}>
                  <option>Education</option>
                  <option>Food</option>
                  <option>Social</option>
                  <option>Infrastructure</option>
                  <option>Healthcare</option>
                </select>
              </div>
              <div className="form-group">
                <label>Target Amount (₹)</label>
                <input type="number" className="form-control" value={newCamp.target} onChange={e => setNewCamp({...newCamp, target: e.target.value})} required min="1000" />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea className="form-control" rows="3" value={newCamp.description} onChange={e => setNewCamp({...newCamp, description: e.target.value})} required></textarea>
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Create Campaign</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
