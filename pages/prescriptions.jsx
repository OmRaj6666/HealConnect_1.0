// pages/prescriptions.js
import React, { useState } from 'react';
import Head from 'next/head';

export default function Prescriptions() {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [extractedMeds, setExtractedMeds] = useState([]);
  
  // Sample prescription data
  const [prescriptions, setPrescriptions] = useState([
    {
      id: 1,
      medication: 'Amoxicillin',
      dosage: '500mg',
      frequency: 'Three times daily',
      prescriber: 'Dr. Sarah Johnson',
      date: '2023-10-15',
      status: 'Active',
      refills: 2
    },
    {
      id: 2,
      medication: 'Lisinopril',
      dosage: '10mg',
      frequency: 'Once daily',
      prescriber: 'Dr. Michael Chen',
      date: '2023-09-22',
      status: 'Active',
      refills: 1
    },
    {
      id: 3,
      medication: 'Metformin',
      dosage: '850mg',
      frequency: 'Twice daily',
      prescriber: 'Dr. Emily Rodriguez',
      date: '2023-08-05',
      status: 'Completed',
      refills: 0
    },
    {
      id: 4,
      medication: 'Atorvastatin',
      dosage: '20mg',
      frequency: 'Once daily',
      prescriber: 'Dr. James Wilson',
      date: '2023-11-10',
      status: 'Active',
      refills: 3
    }
  ]);

  // Handle file upload
  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type === 'application/pdf') {
      setUploadedFile(file);
    } else {
      alert('Please upload a PDF file');
    }
  };

  // Process prescription using Gemini API (simulated)
  const processPrescription = () => {
    if (!uploadedFile) {
      alert('Please upload a prescription PDF first');
      return;
    }
    
    setIsProcessing(true);
    
    // Simulate API call to Gemini for medicine extraction
    setTimeout(() => {
      const newMeds = [
        {
          id: Date.now(),
          medication: 'Omeprazole',
          dosage: '20mg',
          frequency: 'Once daily',
          quantity: 30,
          prescriber: 'Dr. Sarah Johnson',
          date: '2023-11-20',
          status: 'New',
          refills: 1
        },
        {
          id: Date.now() + 1,
          medication: 'Metoprolol',
          dosage: '25mg',
          frequency: 'Twice daily',
          quantity: 60,
          prescriber: 'Dr. Sarah Johnson',
          date: '2023-11-20',
          status: 'New',
          refills: 2
        }
      ];
      
      setExtractedMeds(newMeds);
      setIsProcessing(false);
    }, 2000);
  };

  // Add extracted medicines to prescriptions
  const addExtractedMeds = () => {
    setPrescriptions([...prescriptions, ...extractedMeds]);
    setExtractedMeds([]);
    setUploadedFile(null);
  };

  // Order medicine through TrueMeds
  const orderMedicine = (medication) => {
    // Encode medication for URL
    const encodedMed = encodeURIComponent(medication);
    window.open(`https://www.truemeds.in/search?q=${encodedMed}`, '_blank');
  };

  return (
    <>
      <Head>
        <title>My Prescriptions</title>
        <meta name="description" content="Manage your prescriptions" />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </Head>
      
      <div className="prescriptions-container">
        <div className="prescriptions-header">
          <h1><i className="fas fa-prescription"></i> My Prescriptions</h1>
          <p>View and manage your current medications</p>
        </div>

        {/* Upload Section */}
        <div className="upload-section">
          <h2><i className="fas fa-file-upload"></i> Upload Prescription</h2>
          <div className="upload-area">
            <input 
              type="file" 
              id="prescription-upload" 
              accept=".pdf" 
              onChange={handleFileUpload}
              style={{display: 'none'}}
            />
            <label htmlFor="prescription-upload" className="upload-btn">
              <i className="fas fa-cloud-upload-alt"></i>
              {uploadedFile ? uploadedFile.name : 'Choose PDF File'}
            </label>
            <button 
              className="process-btn" 
              onClick={processPrescription}
              disabled={!uploadedFile || isProcessing}
            >
              {isProcessing ? 'Processing...' : 'Extract Medicines'}
            </button>
          </div>
        </div>

        {/* Extracted Medicines */}
        {extractedMeds.length > 0 && (
          <div className="extracted-section">
            <h2><i className="fas fa-pills"></i> Extracted Medicines</h2>
            <p>We found these medicines in your prescription:</p>
            <div className="prescriptions-grid">
              {extractedMeds.map((med) => (
                <div key={med.id} className="prescription-card new-med">
                  <h3>{med.medication} <span className="new-badge">New</span></h3>
                  <div className="prescription-info">
                    <p><i className="fas fa-syringe"></i> <strong>Dosage:</strong> {med.dosage}</p>
                    <p><i className="fas fa-clock"></i> <strong>Frequency:</strong> {med.frequency}</p>
                    <p><i className="fas fa-capsules"></i> <strong>Quantity:</strong> {med.quantity}</p>
                    <p><i className="fas fa-user-md"></i> <strong>Prescriber:</strong> {med.prescriber}</p>
                    <p><i className="fas fa-calendar"></i> <strong>Date:</strong> {med.date}</p>
                  </div>
                  <div className="action-buttons">
                    <button 
                      className="btn btn-order"
                      onClick={() => orderMedicine(med.medication)}
                    >
                      <i className="fas fa-shopping-cart"></i> Order on TrueMeds
                    </button>
                    <button 
                      className="btn btn-add"
                      onClick={addExtractedMeds}
                    >
                      <i className="fas fa-plus"></i> Add to List
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Prescriptions List */}
        <div className="prescriptions-content">
          <h2><i className="fas fa-list"></i> My Medication List</h2>
          <div className="prescriptions-grid">
            {prescriptions.map((prescription) => (
              <div key={prescription.id} className="prescription-card">
                <h3>{prescription.medication}</h3>
                <div className="prescription-info">
                  <p><i className="fas fa-syringe"></i> <strong>Dosage:</strong> {prescription.dosage}</p>
                  <p><i className="fas fa-clock"></i> <strong>Frequency:</strong> {prescription.frequency}</p>
                  <p><i className="fas fa-user-md"></i> <strong>Prescriber:</strong> {prescription.prescriber}</p>
                  <p><i className="fas fa-calendar"></i> <strong>Date:</strong> {prescription.date}</p>
                  <p>
                    <i className="fas fa-status"></i> <strong>Status:</strong> 
                    <span className={`status status-${prescription.status.toLowerCase()}`}>
                      {prescription.status}
                    </span>
                  </p>
                  <p><i className="fas fa-pills"></i> <strong>Refills:</strong> {prescription.refills}</p>
                </div>
                <div className="action-buttons">
                  <button 
                    className="btn btn-refill"
                    onClick={() => orderMedicine(prescription.medication)}
                  >
                    <i className="fas fa-shopping-cart"></i> Order Refill
                  </button>
                  <button className="btn btn-details">View Details</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .prescriptions-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 20px;
        }

        .prescriptions-header {
          text-align: center;
          margin-bottom: 30px;
          padding: 20px;
          background: linear-gradient(135deg, #1a75bc 0%, #0a4299 100%);
          color: white;
          border-radius: 10px;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .prescriptions-header h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
        }

        .prescriptions-header p {
          font-size: 1.1rem;
          opacity: 0.9;
        }

        .upload-section, .extracted-section {
          background: white;
          border-radius: 10px;
          padding: 20px;
          margin-bottom: 30px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
        }

        .upload-section h2, .extracted-section h2 {
          color: #1a75bc;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
        }

        .upload-section h2 i, .extracted-section h2 i {
          margin-right: 10px;
        }

        .upload-area {
          display: flex;
          gap: 15px;
          align-items: center;
          flex-wrap: wrap;
        }

        .upload-btn {
          padding: 12px 20px;
          background: #f0f7fd;
          border: 2px dashed #1a75bc;
          border-radius: 8px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          transition: all 0.3s;
        }

        .upload-btn:hover {
          background: #e0effd;
        }

        .process-btn {
          padding: 12px 20px;
          background: #1a75bc;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
          transition: background-color 0.3s;
        }

        .process-btn:hover:not(:disabled) {
          background: #0a4299;
        }

        .process-btn:disabled {
          background: #ccc;
          cursor: not-allowed;
        }

        .prescriptions-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 20px;
          margin-bottom: 30px;
        }

        .prescription-card {
          background: white;
          border-radius: 10px;
          padding: 20px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
          position: relative;
        }

        .prescription-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.12);
        }

        .prescription-card.new-med {
          border-left: 4px solid #0b8c56;
        }

        .new-badge {
          background: #0b8c56;
          color: white;
          font-size: 0.7rem;
          padding: 3px 8px;
          border-radius: 12px;
          margin-left: 10px;
        }

        .prescription-card h3 {
          color: #1a75bc;
          margin-bottom: 15px;
          padding-bottom: 10px;
          border-bottom: 2px solid #e6f2ff;
        }

        .prescription-info {
          margin-bottom: 15px;
        }

        .prescription-info p {
          margin-bottom: 8px;
          display: flex;
          align-items: center;
        }

        .prescription-info i {
          margin-right: 10px;
          color: #1a75bc;
          width: 20px;
        }

        .status {
          display: inline-block;
          padding: 5px 12px;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-left: 8px;
        }

        .status-active {
          background-color: #e6f7ee;
          color: #0b8c56;
        }

        .status-completed {
          background-color: #f2f2f2;
          color: #666;
        }

        .action-buttons {
          display: flex;
          justify-content: space-between;
          margin-top: 20px;
        }

        .btn {
          padding: 8px 16px;
          border: none;
          border-radius: 5px;
          cursor: pointer;
          font-weight: 600;
          transition: background-color 0.3s;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .btn-refill {
          background-color: #1a75bc;
          color: white;
        }

        .btn-refill:hover {
          background-color: #0a4299;
        }

        .btn-details {
          background-color: #f0f7fd;
          color: #1a75bc;
          border: 1px solid #1a75bc;
        }

        .btn-details:hover {
          background-color: #e0effd;
        }

        .btn-order {
          background-color: #ff6b35;
          color: white;
        }

        .btn-order:hover {
          background-color: #e85a2a;
        }

        .btn-add {
          background-color: #0b8c56;
          color: white;
        }

        .btn-add:hover {
          background-color: #096e44;
        }

        @media (max-width: 768px) {
          .prescriptions-grid {
            grid-template-columns: 1fr;
          }
          
          .upload-area {
            flex-direction: column;
            align-items: stretch;
          }
          
          .action-buttons {
            flex-direction: column;
            gap: 10px;
          }
          
          .btn {
            justify-content: center;
          }
        }
      `}</style>
    </>
  );
}