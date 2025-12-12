// import React, { useState } from 'react';
// import '../Styles/Company.css';

// export default function CompanyOnboarding() {
//   const [currentStep, setCurrentStep] = useState(1);
//   const [formData, setFormData] = useState({
//     // Step 1
//     companyName: 'Acme Beauty Ltd.',
//     industry: 'Acme Beauty Ltd.',
//     companyWebsite: 'https://acmebeauty.example',
//     contactEmail: 'founder@acmebeauty.com',
//     contactPhone: '2 - 10',
//     address: '221 Heven Avenue Woji, Rivers state',
//     city: 'Port Harcourt',
//     state: 'Rivers State',
//     postalCode: '94107',
//     country: 'Nigeria',
    
//     // Step 2
//     registrationType: 'CAC',
//     cacNumber: 'RC - 10293847',
//     dateOfIncorporation: '2019-05-22',
//     countryOfRegistration: 'Nigeria',
//     ownershipStructure: 'Private Limited',
//     parentCompany: 'Select Parent Company........',
//     childEntities: 'Add child entities....'
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleBack = () => {
//     if (currentStep > 1) {
//       setCurrentStep(currentStep - 1);
//     }
//   };

//   const handleContinue = () => {
//     if (currentStep < 2) {
//       setCurrentStep(currentStep + 1);
//     }
//   };

//   const handleSaveDraft = () => {
//     console.log('Draft saved:', formData);
//   };

//   const handleDashboard = () => {
//     console.log('Navigate to dashboard');
//   };

//   const handleLogout = () => {
//     console.log('Logout');
//   };

//   const progress = currentStep === 1 ? 25 : 50;

//   return (
//     <div className="onboarding-wrapper">
//       <div className="top-nav">
//         <button onClick={handleDashboard} className="nav-btn">
//           <span className="nav-icon">←</span>
//           Dashboard
//         </button>
//         <button onClick={handleLogout} className="nav-btn">
//           <span className="nav-icon">←</span>
//           Logout
//         </button>
//       </div>

//       <div className="onboarding-container">
//         {currentStep === 1 && (
//           <div className="form-page">
//             <div className="page-header">
//               <div>
//                 <h1 className="page-title">Company Basic Info</h1>
//                 <p className="page-subtitle">
//                   Step 1 of 4 . Gather name, industry, address, and contacts
//                 </p>
//               </div>
//               <div className="progress-section">
//                 <div className="progress-bar">
//                   <div className="progress-fill" style={{ width: `${progress}%` }}></div>
//                 </div>
//                 <p className="progress-text">Progress: {progress}%</p>
//               </div>
//             </div>

//             <div className="form-content">
//               <div className="field-group full">
//                 <label className="field-label">Company name</label>
//                 <input
//                   type="text"
//                   name="companyName"
//                   value={formData.companyName}
//                   onChange={handleChange}
//                   className="field-input"
//                 />
//               </div>

//               <div className="field-row">
//                 <div className="field-group">
//                   <label className="field-label">Industry</label>
//                   <input
//                     type="text"
//                     name="industry"
//                     value={formData.industry}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//                 <div className="field-group">
//                   <label className="field-label">Company website</label>
//                   <input
//                     type="text"
//                     name="companyWebsite"
//                     value={formData.companyWebsite}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//               </div>

//               <div className="field-row">
//                 <div className="field-group">
//                   <label className="field-label">Contact Email</label>
//                   <input
//                     type="email"
//                     name="contactEmail"
//                     value={formData.contactEmail}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//                 <div className="field-group">
//                   <label className="field-label">Contact Phone</label>
//                   <input
//                     type="text"
//                     name="contactPhone"
//                     value={formData.contactPhone}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//               </div>

//               <div className="field-group full">
//                 <label className="field-label">Address</label>
//                 <input
//                   type="text"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   className="field-input"
//                 />
//                 <p className="field-hint">Use your registered business address.</p>
//               </div>

//               <div className="field-row">
//                 <div className="field-group">
//                   <label className="field-label">City</label>
//                   <input
//                     type="text"
//                     name="city"
//                     value={formData.city}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//                 <div className="field-group">
//                   <label className="field-label">State/Province</label>
//                   <input
//                     type="text"
//                     name="state"
//                     value={formData.state}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//               </div>

//               <div className="field-row">
//                 <div className="field-group">
//                   <label className="field-label">Postal Code</label>
//                   <input
//                     type="text"
//                     name="postalCode"
//                     value={formData.postalCode}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//                 <div className="field-group">
//                   <label className="field-label">Country</label>
//                   <input
//                     type="text"
//                     name="country"
//                     value={formData.country}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {currentStep === 2 && (
//           <div className="form-page">
//             <div className="page-header">
//               <div>
//                 <h1 className="page-title">Company Identity & Ownership</h1>
//                 <p className="page-subtitle">
//                   Step 2 of 4 . Registration details and parent/ child structure
//                 </p>
//               </div>
//               <div className="progress-section">
//                 <div className="progress-bar">
//                   <div className="progress-fill" style={{ width: `${progress}%` }}></div>
//                 </div>
//                 <p className="progress-text">Progress: {progress}%</p>
//               </div>
//             </div>

//             <div className="form-content">
//               <div className="field-row">
//                 <div className="field-group">
//                   <label className="field-label">Registration Type</label>
//                   <input
//                     type="text"
//                     name="registrationType"
//                     value={formData.registrationType}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//                 <div className="field-group">
//                   <label className="field-label">CAC Registration Number</label>
//                   <input
//                     type="text"
//                     name="cacNumber"
//                     value={formData.cacNumber}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//               </div>

//               <div className="field-row">
//                 <div className="field-group">
//                   <label className="field-label">Date of Incorporation</label>
//                   <input
//                     type="text"
//                     name="dateOfIncorporation"
//                     value={formData.dateOfIncorporation}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//                 <div className="field-group">
//                   <label className="field-label">Country of Registration</label>
//                   <input
//                     type="text"
//                     name="countryOfRegistration"
//                     value={formData.countryOfRegistration}
//                     onChange={handleChange}
//                     className="field-input"
//                   />
//                 </div>
//               </div>

//               <div className="field-group full">
//                 <label className="field-label">Ownership Structure</label>
//                 <input
//                   type="text"
//                   name="ownershipStructure"
//                   value={formData.ownershipStructure}
//                   onChange={handleChange}
//                   className="field-input"
//                 />
//               </div>

//               <div className="field-group full">
//                 <label className="field-label">Parent Company</label>
//                 <input
//                   type="text"
//                   name="parentCompany"
//                   value={formData.parentCompany}
//                   onChange={handleChange}
//                   className="field-input"
//                   placeholder="Select Parent Company........"
//                 />
//                 <p className="field-hint">
//                   If this entity is a subsidiary, choose its parent. Otherwise leave as none.
//                 </p>
//               </div>

//               <div className="field-group full">
//                 <label className="field-label">Child Entities</label>
//                 <input
//                   type="text"
//                   name="childEntities"
//                   value={formData.childEntities}
//                   onChange={handleChange}
//                   className="field-input"
//                   placeholder="Add child entities...."
//                 />
//                 <p className="field-hint">
//                   List subsidiaries or brands managed under this com.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         <div className="form-actions">
//           <button onClick={handleBack} className="action-btn secondary">
//             <span className="btn-icon">←</span>
//             Back
//           </button>
//           <div className="action-right">
//             <button onClick={handleSaveDraft} className="action-btn secondary">
//               Save draft
//             </button>
//             <button onClick={handleContinue} className="action-btn primary">
//               Continue
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import React, { useState } from 'react';
import '../Styles/Company.css';

export default function CompanyOnboarding() {
  const [currentStep, setCurrentStep] = useState(1);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [formData, setFormData] = useState({
    // Step 1
    companyName: 'Acme Beauty Ltd.',
    industry: 'Skincare',
    companyWebsite: 'https://acmebeauty.example',
    contactEmail: 'founder@acmebeauty.com',
    contactPhone: '2 - 10',
    address: '221 Heven Avenue Woji, Rivers state',
    city: 'Port Harcourt',
    state: 'Rivers State',
    postalCode: '94107',
    country: 'Nigeria',
    
    // Step 2
    registrationType: 'CAC',
    cacNumber: 'RC - 10293847',
    dateOfIncorporation: '2019-05-22',
    countryOfRegistration: 'Nigeria',
    ownershipStructure: 'Private Limited',
    parentCompany: 'None',
    childEntities: '2 brands',
    
    // Step 3
    primaryColor: '#2E90FA',
    secondaryColor: '#2E90FA',
    tagline: 'Hydration - first skincare for resilient skin.'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) {
      setUploadedFile(file);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleContinue = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSaveDraft = () => {
    console.log('Draft saved:', formData);
  };

  const handleSubmit = () => {
    console.log('Form submitted:', formData);
  };

  const handleEdit = (section) => {
    if (section === 'basic') setCurrentStep(1);
    else if (section === 'identity') setCurrentStep(2);
    else if (section === 'branding') setCurrentStep(3);
  };

  const handleDashboard = () => {
    console.log('Navigate to dashboard');
  };

  const handleLogout = () => {
    console.log('Logout');
  };

  const progressMap = { 1: 25, 2: 50, 3: 75, 4: 100 };
  const progress = progressMap[currentStep];

  return (
    <div className="onboarding-wrapper">
      <div className="top-nav">
        <button onClick={handleDashboard} className="nav-btn">
          <span className="nav-icon">←</span>
          Dashboard
        </button>
        <button onClick={handleLogout} className="nav-btn">
          <span className="nav-icon">←</span>
          Logout
        </button>
      </div>

      <div className="onboarding-container">
        {currentStep === 1 && (
          <div className="form-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Company Basic Info</h1>
                <p className="page-subtitle">
                  Step 1 of 4 . Gather name, industry, address, and contacts
                </p>
              </div>
              <div className="progress-section">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="progress-text">Progress: {progress}%</p>
              </div>
            </div>

            <div className="form-content">
              <div className="field-group full">
                <label className="field-label">Company name</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Industry</label>
                  <input
                    type="text"
                    name="industry"
                    value={formData.industry}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Company website</label>
                  <input
                    type="text"
                    name="companyWebsite"
                    value={formData.companyWebsite}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Contact Email</label>
                  <input
                    type="email"
                    name="contactEmail"
                    value={formData.contactEmail}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Contact Phone</label>
                  <input
                    type="text"
                    name="contactPhone"
                    value={formData.contactPhone}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="field-group full">
                <label className="field-label">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  className="field-input"
                />
                <p className="field-hint">Use your registered business address.</p>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">State/Province</label>
                  <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div className="form-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Company Identity & Ownership</h1>
                <p className="page-subtitle">
                  Step 2 of 4 . Registration details and parent/ child structure
                </p>
              </div>
              <div className="progress-section">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="progress-text">Progress: {progress}%</p>
              </div>
            </div>

            <div className="form-content">
              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Registration Type</label>
                  <input
                    type="text"
                    name="registrationType"
                    value={formData.registrationType}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">CAC Registration Number</label>
                  <input
                    type="text"
                    name="cacNumber"
                    value={formData.cacNumber}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Date of Incorporation</label>
                  <input
                    type="text"
                    name="dateOfIncorporation"
                    value={formData.dateOfIncorporation}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
                <div className="field-group">
                  <label className="field-label">Country of Registration</label>
                  <input
                    type="text"
                    name="countryOfRegistration"
                    value={formData.countryOfRegistration}
                    onChange={handleChange}
                    className="field-input"
                  />
                </div>
              </div>

              <div className="field-group full">
                <label className="field-label">Ownership Structure</label>
                <input
                  type="text"
                  name="ownershipStructure"
                  value={formData.ownershipStructure}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>

              <div className="field-group full">
                <label className="field-label">Parent Company</label>
                <input
                  type="text"
                  name="parentCompany"
                  value={formData.parentCompany}
                  onChange={handleChange}
                  className="field-input"
                  placeholder="Select Parent Company........"
                />
                <p className="field-hint">
                  If this entity is a subsidiary, choose its parent. Otherwise leave as none.
                </p>
              </div>

              <div className="field-group full">
                <label className="field-label">Child Entities</label>
                <input
                  type="text"
                  name="childEntities"
                  value={formData.childEntities}
                  onChange={handleChange}
                  className="field-input"
                  placeholder="Add child entities...."
                />
                <p className="field-hint">
                  List subsidiaries or brands managed under this com.
                </p>
              </div>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="form-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Logo & Branding Upload</h1>
                <p className="page-subtitle">
                  Step 3 of 4 . Upload logo, set brand color, and add tagline
                </p>
              </div>
              <div className="progress-section">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="progress-text">Progress: {progress}%</p>
              </div>
            </div>

            <div className="form-content">
              <div className="field-group full">
                <label className="field-label">Company Logo</label>
                <div 
                  className="upload-area"
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <div className="upload-icon">📄</div>
                  <p className="upload-text">Drop your files to Upload</p>
                  <input
                    type="file"
                    id="file-upload"
                    accept=".png,.svg"
                    onChange={handleFileSelect}
                    style={{ display: 'none' }}
                  />
                  <label htmlFor="file-upload" className="upload-btn">
                    Select Files
                  </label>
                  {uploadedFile && (
                    <p className="uploaded-file">Uploaded: {uploadedFile.name}</p>
                  )}
                </div>
                <p className="field-hint">PNG or SVG, at least 256* 256.</p>
              </div>

              <div className="field-row">
                <div className="field-group">
                  <label className="field-label">Primary Brand Color</label>
                  <div className="color-input-wrapper">
                    <span className="color-hash">#</span>
                    <input
                      type="text"
                      name="primaryColor"
                      value={formData.primaryColor.replace('#', '')}
                      onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: '#' + e.target.value }))}
                      className="field-input color-input"
                      maxLength="6"
                    />
                  </div>
                  <p className="field-hint">Hex value used for buttons and highlights.</p>
                </div>
                <div className="field-group">
                  <label className="field-label">Primary Brand Color</label>
                  <div className="color-input-wrapper">
                    <span className="color-hash">#</span>
                    <input
                      type="text"
                      name="secondaryColor"
                      value={formData.secondaryColor.replace('#', '')}
                      onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: '#' + e.target.value }))}
                      className="field-input color-input"
                      maxLength="6"
                    />
                  </div>
                </div>
              </div>

              <div className="field-group full">
                <label className="field-label">Tagline</label>
                <input
                  type="text"
                  name="tagline"
                  value={formData.tagline}
                  onChange={handleChange}
                  className="field-input"
                />
              </div>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div className="form-page">
            <div className="page-header">
              <div>
                <h1 className="page-title">Confirmation Summary</h1>
                <p className="page-subtitle">
                  Step 4 of 4 .Review details before submission
                </p>
              </div>
              <div className="progress-section">
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                </div>
                <p className="progress-text">Progress: {progress}%</p>
              </div>
            </div>

            <div className="summary-content">
              <div className="summary-card">
                <div className="summary-header">
                  <h3 className="summary-title">Basic Info</h3>
                  <button onClick={() => handleEdit('basic')} className="edit-btn">
                    <span className="edit-icon">✏️</span>
                    Edit
                  </button>
                </div>
                <p className="summary-text">
                  {formData.companyName} . {formData.industry} . {formData.companyWebsite}
                  <br />
                  {formData.address} Eneka {formData.city}, {formData.state}. {formData.country}
                </p>
              </div>

              <div className="summary-card">
                <div className="summary-header">
                  <h3 className="summary-title">Identity& ownership</h3>
                  <button onClick={() => handleEdit('identity')} className="edit-btn">
                    <span className="edit-icon">✏️</span>
                    Edit
                  </button>
                </div>
                <p className="summary-text">
                  {formData.registrationType} . {formData.cacNumber} . Incorporated {formData.dateOfIncorporation} . {formData.countryOfRegistration}
                  <br />
                  Ownership: {formData.ownershipStructure} . Parent: {formData.parentCompany} . Children: {formData.childEntities}.
                </p>
              </div>

              <div className="summary-card">
                <div className="summary-header">
                  <h3 className="summary-title">Branding</h3>
                  <button onClick={() => handleEdit('branding')} className="edit-btn">
                    <span className="edit-icon">✏️</span>
                    Edit
                  </button>
                </div>
                <p className="summary-text">
                  Primary:{formData.primaryColor} .Secondary: 12B76A
                  <br />
                  Tagline: {formData.tagline}
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button onClick={handleBack} className="action-btn secondary">
            <span className="btn-icon">←</span>
            Back
          </button>
          <div className="action-right">
            <button onClick={handleSaveDraft} className="action-btn secondary">
              Save draft
            </button>
            {currentStep < 4 ? (
              <button onClick={handleContinue} className="action-btn primary">
                Continue
              </button>
            ) : (
              <button onClick={handleSubmit} className="action-btn primary">
                Submit
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}