import React from 'react';

const SuccessAnimation = ({ show }) => {
  if (!show) {
    return null;
  }

  return (
    <div className="success-popup">
      <div className="success-checkmark">
        <div className="check-icon">
          <span className="icon-line line-tip"></span>
          <span className="icon-line line-long"></span>
          <div className="icon-circle"></div>
          <div className="icon-fix"></div>
        </div>
      </div>
      <h3>Congratulations!</h3>
      <p>You are successfully registered for the event.</p>
    </div>
  );
};

export default SuccessAnimation;