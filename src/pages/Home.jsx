import { useContext, useState } from 'react';
import { StoreContext } from '../context/StoreContext';
import { Doughnut, Bar } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement, Title);

export default function Home() {
  const { donations, volunteers, campaigns, mealsDistributed, studentsSupported, addDonation, addVolunteer } = useContext(StoreContext);
  
  const [donateAmount, setDonateAmount] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const [volunteerForm, setVolunteerForm] = useState({ name: '', email: '', phone: '', skills: '' });

  const handleDonate = (e) => {
    e.preventDefault();
    const amount = Number(donateAmount);
    if (amount > 0) {
      addDonation(amount);
      setSuccessMessage(`Thank you for donating ₹${amount}!`);
      setShowSuccessModal(true);
      setDonateAmount('');
    }
  };

  const handleVolunteerSubmit = (e) => {
    e.preventDefault();
    if (volunteerForm.name && volunteerForm.email) {
      addVolunteer(volunteerForm);
      setSuccessMessage(`Welcome to the team, ${volunteerForm.name}!`);
      setShowSuccessModal(true);
      setVolunteerForm({ name: '', email: '', phone: '', skills: '' });
    }
  };

  const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(val);

  return (
    <>
      {/* Hero Section */}
      <header id="home" className="hero" style={{ paddingTop: '80px', backgroundImage: 'url("/assets/hero_bg.png")' }}>
        <div className="hero-overlay" style={{ background: 'linear-gradient(to bottom, rgba(255,255,255,0.8), rgba(244,247,249,1))' }}></div>
        <div className="hero-content" style={{ animation: 'fadeInUP 1s ease-out' }}>
          <h1 className="hero-title">InAmigos Foundation</h1>
          <p className="hero-tagline">Empowering Communities Through Technology & Social Impact</p>
          <div className="hero-buttons">
            <a href="#donate" className="btn btn-primary btn-large">Donate Now</a>
            <a href="#volunteer" className="btn btn-secondary btn-large">Become a Volunteer</a>
          </div>
        </div>
      </header>

      {/* Donation System */}
      <section id="donate" className="section bg-light">
        <div className="section-header">
          <h2>Make a Difference</h2>
          <p>Your contribution directly impacts lives.</p>
        </div>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <div className="glass-card text-center">
            <h3 style={{ fontSize: '2rem', color: 'var(--primary-blue)', marginBottom: '1rem' }}>{formatCurrency(donations.total)}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Total Funds Raised</p>
            
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
              {[100, 500, 1000, 5000].map(amt => (
                <button key={amt} className="btn" style={{ border: '1px solid var(--primary-blue)', color: donateAmount === amt ? 'white' : 'var(--primary-blue)', background: donateAmount === amt ? 'var(--primary-blue)' : 'transparent' }} onClick={() => setDonateAmount(amt)}>
                  ₹{amt}
                </button>
              ))}
            </div>

            <form onSubmit={handleDonate} className="flex gap-4 items-center">
              <input type="number" className="form-control" placeholder="Custom Amount" value={donateAmount} onChange={(e) => setDonateAmount(e.target.value)} required min="1" />
              <button type="submit" className="btn btn-primary">Donate</button>
            </form>
          </div>
        </div>
      </section>

      {/* Volunteer Registration */}
      <section id="volunteer" className="section">
        <div className="section-header">
          <h2>Join Our Cause</h2>
          <p>Become one of the {volunteers.total.toLocaleString()} volunteers changing the world.</p>
        </div>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <form className="glass-card" onSubmit={handleVolunteerSubmit}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" value={volunteerForm.name} onChange={e => setVolunteerForm({...volunteerForm, name: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="form-control" value={volunteerForm.email} onChange={e => setVolunteerForm({...volunteerForm, email: e.target.value})} required />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input type="tel" className="form-control" value={volunteerForm.phone} onChange={e => setVolunteerForm({...volunteerForm, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Skills / How can you help?</label>
              <textarea className="form-control" rows="3" value={volunteerForm.skills} onChange={e => setVolunteerForm({...volunteerForm, skills: e.target.value})}></textarea>
            </div>
            <button type="submit" className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem' }}>Register as Volunteer</button>
          </form>
        </div>
      </section>

      {/* Impact Dashboard */}
      <section id="impact" className="section bg-light">
        <div className="section-header">
          <h2>Our Impact</h2>
          <p>Live statistics of our ongoing efforts.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto 3rem' }}>
          <div className="glass-card text-center" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--primary-blue)' }}>{formatCurrency(donations.total)}</h3>
            <p className="text-muted">Funds Raised</p>
          </div>
          <div className="glass-card text-center" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--primary-green)' }}>{mealsDistributed.toLocaleString()}+</h3>
            <p className="text-muted">Meals Distributed</p>
          </div>
          <div className="glass-card text-center" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--primary-blue)' }}>{studentsSupported.toLocaleString()}+</h3>
            <p className="text-muted">Students Supported</p>
          </div>
          <div className="glass-card text-center" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '2rem', color: 'var(--primary-green)' }}>{volunteers.total.toLocaleString()}</h3>
            <p className="text-muted">Active Volunteers</p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem', maxWidth: '1000px', margin: '0 auto' }}>
          <div className="glass-card">
            <h4 className="text-center mb-4">Funds Distribution</h4>
            <div style={{ height: '300px', display: 'flex', justifyContent: 'center' }}>
              <Doughnut data={{
                labels: ['Education', 'Food', 'Healthcare', 'Infrastructure'],
                datasets: [{
                  data: [30, 25, 20, 25],
                  backgroundColor: ['#0A6EBD', '#2ECC71', '#F1C40F', '#E74C3C'],
                  borderWidth: 0
                }]
              }} options={{ maintainAspectRatio: false }} />
            </div>
          </div>
          <div className="glass-card">
            <h4 className="text-center mb-4">Monthly Growth</h4>
            <div style={{ height: '300px' }}>
              <Bar data={{
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                  label: 'New Volunteers',
                  data: [120, 190, 300, 250, 400, 350],
                  backgroundColor: '#5A96E3'
                }]
              }} options={{ maintainAspectRatio: false }} />
            </div>
          </div>
        </div>
      </section>

      {/* Campaigns */}
      <section id="campaigns" className="section">
        <div className="section-header">
          <h2>Active Campaigns</h2>
          <p>Support our ongoing initiatives.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
          {campaigns.map(camp => (
            <div key={camp.id} className="glass-card" style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{ background: 'var(--primary-blue)', color: 'white', padding: '0.5rem 1rem', borderRadius: '50px', alignSelf: 'flex-start', fontSize: '0.85rem', marginBottom: '1rem' }}>
                {camp.category}
              </div>
              <h3 style={{ marginBottom: '1rem' }}>{camp.title}</h3>
              <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem', flex: 1 }}>{camp.description}</p>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <div className="flex justify-between" style={{ fontSize: '0.9rem', marginBottom: '0.5rem' }}>
                  <span>{formatCurrency(camp.raised)} raised</span>
                  <span style={{ color: 'var(--text-muted)' }}>Target: {formatCurrency(camp.target)}</span>
                </div>
                <div style={{ width: '100%', height: '8px', background: 'rgba(0,0,0,0.05)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${Math.min((camp.raised / camp.target) * 100, 100)}%`, height: '100%', background: 'var(--primary-green)', transition: 'width 1s ease' }}></div>
                </div>
              </div>
              
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={() => { setDonateAmount(100); window.location.hash = '#donate'; }}>Join Campaign</button>
            </div>
          ))}
        </div>
      </section>

      {/* Modals */}
      {showSuccessModal && (
        <div className="modal-overlay" onClick={() => setShowSuccessModal(false)}>
          <div className="modal-content text-center" onClick={e => e.stopPropagation()}>
            <span className="modal-close" onClick={() => setShowSuccessModal(false)}>&times;</span>
            <span className="material-symbols-rounded" style={{ fontSize: '4rem', color: 'var(--primary-green)', marginBottom: '1rem' }}>check_circle</span>
            <h2>Success!</h2>
            <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>{successMessage}</p>
            <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => setShowSuccessModal(false)}>Awesome</button>
          </div>
        </div>
      )}
    </>
  );
}
