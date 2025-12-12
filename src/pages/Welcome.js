import React, { useState } from 'react';
import '../Styles/Welcome.css';

export default function CompanyDashboard() {
  const [checklist] = useState([
    { id: 1, title: 'Complete company onboarding', status: 'done', action: null },
    { id: 2, title: 'Upload your first product', status: 'pending', action: 'Add product' },
    { id: 3, title: 'Invite your team', status: 'pending', action: 'Invite members' },
    { id: 4, title: 'View analytics', status: 'pending', action: 'Open analytics' }
  ]);

  const [accountSnapshot] = useState([
    { label: 'Onboarding', value: 'Complete' },
    { label: 'products', value: '0' },
    { label: 'Team members', value: '1' },
    { label: 'Integrations', value: '0/3' }
  ]);

  const handleAction = (action) => {
    console.log('Action clicked:', action);
  };

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-header">
        <div className="header-content">
          <span className="company-name">Acme Beauty Ltd.</span>
          <div className="company-logo">
            <span className="logo-emoji">🎨</span>
          </div>
        </div>
      </div>

      <div className="dashboard-container">
        <div className="dashboard-main">
          <div className="welcome-section">
            <div className="welcome-text">
              <h1 className="welcome-title">Welcome, Acme Beauty Ltd</h1>
              <p className="welcome-subtitle">
                You're all set. Get started by uploading your first product, inviting
                your team, and exploring analytics.
              </p>
            </div>
            <div className="welcome-actions">
              <button onClick={() => handleAction('invite')} className="btn-outline">
                Invite team
              </button>
              <button onClick={() => handleAction('add-product')} className="btn-primary">
                Add product
              </button>
            </div>
          </div>

          <div className="content-grid">
            <div className="main-content">
              <div className="section">
                <h2 className="section-title">Getting started checklist</h2>
                <div className="checklist">
                  {checklist.map(item => (
                    <div key={item.id} className="checklist-item">
                      <div className="checklist-left">
                        <span className="checklist-icon">⊕</span>
                        <span className="checklist-text">{item.title}</span>
                      </div>
                      {item.status === 'done' ? (
                        <span className="status-badge">Done</span>
                      ) : item.action ? (
                        <button 
                          onClick={() => handleAction(item.action)} 
                          className="checklist-btn"
                        >
                          {item.action}
                        </button>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>

              <div className="section">
                <h2 className="section-title">Products</h2>
                <div className="products-empty">
                  <div className="empty-icon">📄</div>
                  <h3 className="empty-title">No product yet</h3>
                  <p className="empty-text">
                    Start by adding your first product. You can import via CSV later.
                  </p>
                  <div className="empty-actions">
                    <button onClick={() => handleAction('import')} className="btn-outline">
                      Import CSV
                    </button>
                    <button onClick={() => handleAction('add-product')} className="btn-primary">
                      Add product
                    </button>
                  </div>
                </div>
              </div>

              <div className="section">
                <h2 className="section-title">Quick actions</h2>
                <div className="quick-actions-grid">
                  <div className="action-card">
                    <h3 className="action-title">Compliance</h3>
                    <p className="action-description">
                      Connect verification to speed up approvals.
                    </p>
                    <button onClick={() => handleAction('configure')} className="action-btn">
                      Configure
                    </button>
                  </div>
                  <div className="action-card">
                    <h3 className="action-title">Marketplace</h3>
                    <p className="action-description">
                      Link Amazon, Sephora, and Ulta.
                    </p>
                    <button onClick={() => handleAction('connect')} className="action-btn">
                      Connect
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="sidebar-content">
              <div className="sidebar-section">
                <h2 className="section-title">Walkthrough</h2>
                <div className="walkthrough-card">
                  <div className="walkthrough-indicator"></div>
                  <div className="walkthrough-content">
                    <p className="walkthrough-title">This is your product upload section</p>
                    <p className="walkthrough-text">
                      Add products to start approvals and listings.
                    </p>
                  </div>
                  <button onClick={() => handleAction('next-tip')} className="walkthrough-btn">
                    Next tip
                  </button>
                </div>
              </div>

              <div className="sidebar-section">
                <h2 className="section-title">Account snapshot</h2>
                <div className="snapshot-list">
                  {accountSnapshot.map((item, index) => (
                    <div key={index} className="snapshot-item">
                      <span className="snapshot-label">{item.label}</span>
                      <span className="snapshot-value">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}