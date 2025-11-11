import React from "react";

function UnderMaintenance() {
  return (
    <div className="maintenance-container">
      <h1>🚧 Website Under Maintenance 🛠️</h1>
      <p>We're working hard to bring you a better experience. Please check back soon! 🙏</p>
      <img
        src="https://saltmarketing.ie/wp-content/uploads/2021/04/Web-Maintenance.png"
        alt="Under Maintenance"
        className="maintenance-image"
      />
      <p className="footer-note">Thank you for your patience 💖</p>
    </div>
  );
}

// Inline styling using JS template string (no external CSS)
const styles = `
  body {
    margin: 0;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background: linear-gradient(135deg, #fdfbfb 0%, #ebedee 100%);
  }

  .maintenance-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    text-align: center;
    padding: 20px;
    background-color: transparent;
    animation: fadeIn 1.2s ease-in-out;
  }

  .maintenance-container h1 {
    font-size: 3rem;
    color: #333;
    margin-bottom: 10px;
  }

  .maintenance-container p {
    font-size: 1.2rem;
    color: #555;
    margin: 8px 0;
  }

  .maintenance-image {
    width: 60%;
    max-width: 600px;
    height: auto;
    margin: 20px 0;
    border-radius: 12px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.08);
  }

  .footer-note {
    font-style: italic;
    color: #777;
    margin-top: 15px;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const styleSheet = document.createElement("style");
styleSheet.innerText = styles;
document.head.appendChild(styleSheet);

export default UnderMaintenance;
