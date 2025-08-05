import React from 'react';

const Programs = () => {
  return (
    <div className="container mt-5">
      <h2>Programs Offered</h2>
      <ul>
        <li><strong>Primary School (Std. I – IV):</strong> Foundational education focusing on language, numeracy, creativity, and values.</li>
        <li><strong>Middle School (Std. V – VII):</strong> Emphasizing science, communication, critical thinking, and digital literacy.</li>
        <li><strong>Secondary School (Std. VIII – X):</strong> Board exam-oriented academic excellence with leadership, ethics, and talent nurturing.</li>
        <li><strong>Junior College (Std. XI – XII):</strong></li>
        <ul>
          <li><strong>Science:</strong> PCMB, IT</li>
          <li><strong>Commerce:</strong> Accountancy, BK, Economics, OC, SP, Maths/IT</li>
          <li><strong>Arts:</strong> Psychology, History, Political Science, Geography</li>
        </ul>
      </ul>
      <p>Optional coaching for competitive exams | Career counseling support</p>
    </div>
  );
};

export default Programs;
