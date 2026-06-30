import React, { useState } from 'react';
import Sidebar from './Sidebar';

const VehicleSettings = () => {
  const [activeView, setActiveView] = useState('main');
  const [profileImage, setProfileImage] = useState(localStorage.getItem('profileImage') || 'https://via.placeholder.com/60');
  const [profileName, setProfileName] = useState(localStorage.getItem('profileName') || 'Vehicle Manager');

  const settings = [
    { id: 'privacy', icon: '🔒', label: 'Vehicle Privacy' },
    { id: 'notifications', icon: '🔔', label: 'Maintenance Notifications' },
    { id: 'storage', icon: '📦', label: 'Storage and Data' },
    { id: 'help', icon: '❓', label: 'Help' },
    { id: 'invite', icon: '📤', label: 'Invite Vehicle Owners' },
  ];

  // Handle image change and store it in localStorage
  const handleImageChange = (e) => {
    if (e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfileImage(event.target.result);
        localStorage.setItem('profileImage', event.target.result); // Store in localStorage
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // Handle profile name change and store it in localStorage
  const handleNameChange = (e) => {
    setProfileName(e.target.value);
    localStorage.setItem('profileName', e.target.value); // Store in localStorage
  };

  // Render the content based on the active view
  const renderContent = () => {
    switch (activeView) {
      case 'privacy':
  return (
    <div style={styles.pageContent}>
      <h2 style={styles.pageTitle}>🚗 Vehicle Privacy Policy</h2>
      <p style={styles.pageText}>
        At <strong>Your Company</strong>, we prioritize the privacy and security of vehicle-related data collected through our systems. 
        Our Vehicle Management System ensures that all user, driver, and vehicle information is handled with the highest level of confidentiality 
        and is only used for authorized purposes.
      </p>
      <p style={styles.pageText}>
        <strong>🔒 Data Collection & Use:</strong> We collect essential information such as vehicle type, registration number, 
        owner details, service records, and booking history solely to provide efficient vehicle-related services like bookings, 
        service tracking, and driver assignments. This data is never shared with third parties without consent.
      </p>
      <p style={styles.pageText}>
        <strong>🔐 Data Protection:</strong> All vehicle and personal data is stored securely in encrypted databases. 
        We implement strict access control mechanisms, ensuring that only authorized personnel (such as admins or approved staff) 
        can view or manage sensitive vehicle data.
      </p>
      <p style={styles.pageText}>
        <strong>📜 User Consent:</strong> We believe in transparency. Users are informed about what data is collected and how it is used, 
        and they must provide explicit consent before any data is stored or processed.
      </p>
      <p style={styles.pageText}>
        <strong>⚖️ Compliance:</strong> Our system complies with data protection regulations, ensuring that all information is handled 
        according to industry standards and applicable laws.
      </p>
      <p style={styles.pageText}>
        <strong>🧾 Logs & Monitoring:</strong> System activities are logged to detect unauthorized access or misuse of vehicle data. 
        Users can also request access to view or delete their vehicle-related information at any time.
      </p>
      <p style={styles.pageText}>
        <strong>🔄 Updates:</strong> Our privacy policies are reviewed regularly to keep them updated with the latest security practices 
        and regulations.
      </p>
      <button style={styles.backButton} onClick={() => setActiveView('main')}>← Back</button>
    </div>
  );
      case 'notifications':
        return (
          <div style={styles.pageContent}>
            <h2 style={styles.pageTitle}>Maintenance Notifications</h2>
            <p style={styles.pageText}>
  🛠️ <strong>Maintenance Alerts:</strong> Stay informed with timely alerts for scheduled services, oil changes, and vehicle checkups. We notify you based on your vehicle's service logs and mileage data to ensure peak performance.
  <br /><br />
  🔔 <strong>Custom Reminders:</strong> You can set up custom maintenance reminders for specific parts or services like tire rotation, brake inspections, and battery checks.
  <br /><br />
  📩 <strong>Notification Preferences:</strong> Choose how you receive updates – via in-app messages, emails, or push notifications. You’re always in control.
  <br /><br />
  🔄 <strong>Auto-Sync:</strong> Notifications are automatically synced with your booking history and mechanic reports, giving you accurate, up-to-date alerts.
  <br /><br />
  ⚙️ <strong>Smart Suggestions:</strong> Based on your driving habits and service records, we’ll suggest the best time for maintenance to help reduce breakdown risks and extend your vehicle’s lifespan.
</p>
            <button style={styles.backButton} onClick={() => setActiveView('main')}>← Back</button>
          </div>
        );
      case 'storage':
        return (
          <div style={styles.pageContent}>
            <h2 style={styles.pageTitle}>Storage and Data</h2>
            <p style={styles.pageText}>
  🗃️ <strong>Data Storage:</strong> All your vehicle data — including trip history, service records, booking details, and driver logs — is securely stored in our encrypted cloud database to ensure both accessibility and protection.
  <br /><br />
  📂 <strong>Efficient Management:</strong> Easily view, manage, or delete data such as past maintenance reports, inspection results, and fuel logs right from your dashboard.
  <br /><br />
  🔐 <strong>Privacy-Centric Design:</strong> Your data is stored with strict access controls. Only authorized users like owners, admins, and mechanics (with permissions) can access specific information.
  <br /><br />
  ⏱️ <strong>Retention Policy:</strong> We retain important data for analytical and legal purposes but also offer you the option to archive or delete information as needed.
  <br /><br />
  📊 <strong>Usage Insights:</strong> Analyze your vehicle’s performance and expenses using stored data. Gain insights into recurring issues, fuel efficiency, and service frequency.
</p>
            <button style={styles.backButton} onClick={() => setActiveView('main')}>← Back</button>
          </div>
        );
      case 'help':
        return (
          <div style={styles.pageContent}>
            <h2 style={styles.pageTitle}>Help Center</h2>
            <p style={styles.pageText}>
  🤝 <strong>Welcome to the Help Center:</strong> Need assistance with your Vehicle Management System? We're here to support you every step of the way.
  <br /><br />
  🛠️ <strong>How to Use:</strong> Learn how to manage vehicle profiles, book services, assign drivers, monitor trip histories, and more through step-by-step guides.
  <br /><br />
  📞 <strong>Contact Support:</strong> If you're facing technical issues or need account help, reach out to our support team via email or live chat available in the app.
  <br /><br />
  📚 <strong>FAQs:</strong> Find answers to common questions about profile updates, data storage, service tracking, and privacy policies.
  <br /><br />
  🧑‍💻 <strong>Training & Demos:</strong> Request a virtual walkthrough or demo session to help your staff understand system features better.
  <br /><br />
  📥 <strong>Feedback:</strong> Have suggestions or want to report a bug? Use the feedback form to share your thoughts and help us improve the platform.
</p>
            <button style={styles.backButton} onClick={() => setActiveView('main')}>← Back</button>
          </div>
        );
      case 'invite':
        return (
          <div style={styles.pageContent}>
            <h2 style={styles.pageTitle}>Invite Vehicle Owners</h2>
            <p style={styles.pageText}>
  🚗 <strong>Grow Your Fleet Management Network!</strong> Easily invite vehicle owners to join the platform and take advantage of streamlined vehicle operations.
  <br /><br />
  📨 <strong>How It Works:</strong> Send an invitation link via email, SMS, or share directly from your dashboard. Vehicle owners can register and start managing their vehicles right away.
  <br /><br />
  🔧 <strong>What They Get:</strong> Owners can book services, track maintenance, assign drivers, and monitor their vehicle’s performance through a secure and user-friendly dashboard.
  <br /><br />
  💡 <strong>Benefits for You:</strong> The more owners you invite, the more centralized and efficient your vehicle ecosystem becomes—helping with coordination, analytics, and service planning.
  <br /><br />
  🗣️ <strong>Need Help?</strong> Use the Help Center or contact our support team for tips on how to onboard vehicle owners effectively.
</p>
            <button style={styles.backButton} onClick={() => setActiveView('main')}>← Back</button>
          </div>
        );
      default:
        return (
          <>
            {/* Profile Section */}
            <div style={styles.profileSection}>
              <div style={{ position: 'relative' }}>
                <img
                  src={profileImage}
                  alt="Profile"
                  style={styles.avatar}
                />
                <label htmlFor="profileUpload" style={styles.uploadLabel}>
                  📷
                </label>
                <input
                  id="profileUpload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  style={{ display: 'none' }}
                />
              </div>
              <div>
                <div style={styles.name}>My Profile</div>
                <div style={styles.status}>Managing Vehicle Fleet</div>
                <input
                  type="text"
                  value={profileName}
                  onChange={handleNameChange}
                  style={styles.nameInput}
                  placeholder="Enter your name"
                />
              </div>
            </div>

            {/* Search Bar */}
            <input
              type="text"
              placeholder="Search"
              style={styles.searchBar}
            />

            {/* Settings List */}
            <div style={styles.list}>
              {settings.map((item, index) => (
                <div
                  key={index}
                  style={styles.item}
                  onClick={() => setActiveView(item.id)}
                >
                  <span style={styles.icon}>{item.icon}</span>
                  <span style={styles.label}>{item.label}</span>
                  <span style={styles.arrow}>›</span>
                </div>
              ))}
            </div>
          </>
        );
    }
  };

  return (
    <div style={styles.layout}>
      <Sidebar />
      <div style={styles.content}>
        <div style={styles.wrapper}>
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

const styles = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
    backgroundColor: '#f5f7fa',
  },
  content: {
    flex: 1,
    padding: '20px',
    marginLeft: '250px',
    width: '100%',  // Fullscreen width
  },
  wrapper: {
    maxWidth: '100%',  // Fullscreen width
    margin: '0 auto',
    padding: '20px',
    fontFamily: "'San Francisco', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    backgroundColor: '#f2f2f7',
    borderRadius: '12px',
  },
  profileSection: {
    display: 'flex',
    alignItems: 'center',
    marginBottom: '20px',
    backgroundColor: '#fff',
    padding: '15px',
    borderRadius: '12px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  avatar: {
    width: '100px',
    height: '100px',
    borderRadius: '50%',
    marginRight: '20px',
    objectFit: 'cover',
  },
  uploadLabel: {
    position: 'absolute',
    bottom: '0',
    right: '15px',
    backgroundColor: '#25D366',
    color: 'white',
    borderRadius: '50%',
    width: '35px',
    height: '35px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '18px',
  },
  name: {
    fontWeight: '600',
    fontSize: '22px',
    color: '#111',
  },
  status: {
    fontSize: '16px',
    color: '#888',
    marginTop: '4px',
  },
  searchBar: {
    width: '100%',
    padding: '12px 18px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#e4e4e4',
    marginBottom: '20px',
    fontSize: '18px',
  },
  list: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    overflow: 'hidden',
  },
  item: {
    display: 'flex',
    alignItems: 'center',
    padding: '18px 25px',
    borderBottom: '1px solid #eee',
    fontSize: '20px',
    color: '#111',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  icon: {
    fontSize: '24px',
    marginRight: '20px',
  },
  label: {
    flex: 1,
  },
  arrow: {
    color: '#888',
    fontSize: '24px',
  },
  pageContent: {
    backgroundColor: '#fff',
    padding: '20px',
    borderRadius: '12px',
  },
  pageTitle: {
    color: '#075E54',
    marginTop: 0,
    fontSize: '24px',
  },
  pageText: {
    color: '#555',
    marginBottom: '20px',
    fontSize: '18px',
  },
  backButton: {
    backgroundColor: 'transparent',
    border: 'none',
    color: '#075E54',
    fontSize: '18px',
    cursor: 'pointer',
    padding: '8px 0',
  },
};

export default VehicleSettings;
