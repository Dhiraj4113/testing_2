import React from 'react';

const AttachmentsPanel = ({ onAttachFile }) => {
  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      onAttachFile(file);
    }
  };

  return (
    <section className="attachments-panel">
      <input type="file" onChange={handleFileInput} />
    </section>
  );
};

export default AttachmentsPanel;