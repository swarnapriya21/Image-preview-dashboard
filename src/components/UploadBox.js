import React from "react";

function UploadBox({ setImage }) {

  const handleFile = (e) => {

    const file = e.target.files[0];

    if (file) {
      const url = URL.createObjectURL(file);
      setImage(url);
    }
  };

  return (
    <div className="uploadBox">

      <h2>Upload Diagram</h2>

      <input
        type="file"
        accept="image/png, image/jpg, image/jpeg"
        onChange={handleFile}
      />

    </div>
  );
}

export default UploadBox;