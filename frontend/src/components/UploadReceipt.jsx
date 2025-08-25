import React, { useState } from 'react';

// const UploadReceipt = ({ onUploadReceipt }) => {
//     const [file, setFile] = useState(null);
//     const [error, setError] = useState(null);

//     const handleFileChange = (e) => {
//         setFile(e.target.files[0]);
//     };

//     const handleUpload = async () => {
//         if (!file) {
//             setError('Please select a file to upload');
//             return;
//         }
//         try {
//             const data = await onUploadReceipt(file);
//             alert('Receipt uploaded and processed');
//         } catch (error) {
//             setError('Failed to upload receipt. Please try again.');
//         }
//     };

//     return (
//         <div className="upload-receipt">
//             <h3>Upload Receipt</h3>
//             <input type="file" onChange={handleFileChange} />
//             <button onClick={handleUpload}>Upload</button>
//             {error && <p className="error">{error}</p>}
//         </div>
//     );
// };

const handleReceiptUpload = async (e) => {
    e.preventDefault();
    const file = e.target.file.files[0];

    if (!file) {
        alert("Please upload a file!");
        return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
        const response = await fetch("http://127.0.0.1:8000/upload/", {
            method: "POST",
            body: formData,
        });

        if (response.ok) {
            const data = await response.json();
            alert(data.message); // Success message from backend
        } else {
            alert(`Failed to upload: ${response.statusText}`);
        }
    } catch (error) {
        alert(`Error: ${error.message}`);
    }
};


export default UploadReceipt;
