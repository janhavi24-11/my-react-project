import React from 'react';
import './Resume.css';
import resumePDF from '../assets/Janhavi_Joshi_cv.pdf';

const Resume = () => {
  return (
    <div className="section resume">
      <h2>My Resume</h2>
      <p>You can download my resume below.</p>

      <a href={resumePDF} download className="download-button">
        📄 Download Resume
      </a>
    </div>
  );
};

export default Resume;
