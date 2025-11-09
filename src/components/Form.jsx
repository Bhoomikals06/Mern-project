// // import React, { useState, useContext } from 'react';
// // import axios from 'axios';
// // // import { useNavigate } from 'react-router-dom'; // ❌ REMOVED: Redirection is unnecessary if both are on the same page
// // import { AuthContext } from '../context/AuthContext'; 

// // const Form = ({ setJobs }) => {
// //   const [title, setTitle] = useState('');
// //   const [description, setDescription] = useState('');
// //   const [company, setCompany] = useState('');
// //   const [lastDate, setLastDate] = useState('');
// //   const [loading, setLoading] = useState(false);
// //   const { user } = useContext(AuthContext); 
// //   // const navigate = useNavigate(); // ❌ REMOVED

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setLoading(true); // Start loading

// //     try {
// //       const config = {
// //         headers: {
// //           'Content-Type': 'application/json',
// //           Authorization: `Bearer ${localStorage.getItem('token')}`,
// //         },
// //       };

// //       // Post new job
// //       const { data } = await axios.post(
// //         'http://localhost:5000/api/jobs',
// //         { title, description, company, lastDate },
// //         config
// //       );

// //       // Instantly add the new job (data) to the job list via the parent's setter
// //       // This is what updates the JobPosted component since it shares the 'jobs' state.
// //       setJobs((prevJobs) => [data, ...prevJobs]); 

// //       // Clear input fields
// //       setTitle('');
// //       setDescription('');
// //       setCompany('');
// //       setLastDate('');
      
// //       // ❌ REMOVED REDIRECTION: 
// //       // navigate('/job-posted'); // This line was causing the issue by navigating away
// //       // If the Form and JobPosted are on the same page, the list updates automatically.

// //     } catch (error) {
// //       console.error('Error posting job:', error.response ? error.response.data : error.message);
// //       alert('Failed to post job. Please try again. Check console for details.');
// //     } finally {
// //         setLoading(false); // Stop loading
// //     }
// //   };

// //   return (
// //     <div className="bg-white p-6 rounded-lg shadow-xl mb-10">
// //       <h2 className="text-2xl font-bold mb-6 text-gray-800">Post a New Job</h2>

// //       <form onSubmit={handleSubmit}>
// //         {/* Job Title */}
// //         <div className="mb-4">
// //           <label className="block text-gray-700 mb-1 font-medium">Title</label>
// //           <input
// //             type="text"
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={title}
// //             onChange={(e) => setTitle(e.target.value)}
// //             required
// //           />
// //         </div>

// //         {/* Description */}
// //         <div className="mb-4">
// //           <label className="block text-gray-700 mb-1 font-medium">Description</label>
// //           <textarea
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             rows="4"
// //             value={description}
// //             onChange={(e) => setDescription(e.target.value)}
// //             required
// //           ></textarea>
// //         </div>

// //         {/* Company */}
// //         <div className="mb-4">
// //           <label className="block text-gray-700 mb-1 font-medium">Company</label>
// //           <input
// //             type="text"
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={company}
// //             onChange={(e) => setCompany(e.target.value)}
// //             required
// //           />
// //         </div>

// //         {/* Last Date */}
// //         <div className="mb-6">
// //           <label className="block text-gray-700 mb-1 font-medium">Last Date to Apply</label>
// //           <input
// //             type="date"
// //             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
// //             value={lastDate}
// //             onChange={(e) => setLastDate(e.target.value)}
// //             required
// //           />
// //         </div>

// //         <button
// //           type="submit"
// //           className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md disabled:bg-blue-400"
// //           disabled={loading} // Disable button while loading
// //         >
// //           {loading ? 'Posting...' : 'Post Job'}
// //         </button>
// //       </form>
// //     </div>
// //   );
// // };

// // export default Form;



// // components/Form.js

// import React, { useState, useContext } from 'react';
// import axios from 'axios';
// import { AuthContext } from '../context/AuthContext'; 

// const Form = ({ setJobs }) => {
//   const [title, setTitle] = useState('');
//   const [description, setDescription] = useState('');
//   const [company, setCompany] = useState('');
//   const [lastDate, setLastDate] = useState('');
//   const [loading, setLoading] = useState(false);
//   const { user } = useContext(AuthContext); 

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true); // Start loading

//     try {
//       const config = {
//         headers: {
//           'Content-Type': 'application/json',
//           Authorization: `Bearer ${localStorage.getItem('token')}`,
//         },
//       };

//       // Post new job
//       // Note: Data is now expected to be the job object directly (based on backend fix above)
//       const { data } = await axios.post(
//         'http://localhost:5000/api/jobs',
//         { title, description, company, lastDate },
//         config
//       );

//       // Instantly add the new job (data) to the job list via the parent's setter
//       setJobs((prevJobs) => [data, ...prevJobs]); 

//       // Clear input fields
//       setTitle('');
//       setDescription('');
//       setCompany('');
//       setLastDate('');
      
//     } catch (error) {
//       console.error('Error posting job:', error.response ? error.response.data : error.message);
//       alert('Failed to post job. Please try again. Check console for details.');
//     } finally {
//         setLoading(false); // Stop loading
//     }
//   };

//   return (
//     // ... rest of Form JSX (no changes needed here)
//     <div className="bg-white p-6 rounded-lg shadow-xl mb-10">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Post a New Job</h2>

//       <form onSubmit={handleSubmit}>
//         {/* Job Title */}
//         <div className="mb-4">
//           <label className="block text-gray-700 mb-1 font-medium">Title</label>
//           <input
//             type="text"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={title}
//             onChange={(e) => setTitle(e.target.value)}
//             required
//           />
//         </div>

//         {/* Description */}
//         <div className="mb-4">
//           <label className="block text-gray-700 mb-1 font-medium">Description</label>
//           <textarea
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             rows="4"
//             value={description}
//             onChange={(e) => setDescription(e.target.value)}
//             required
//           ></textarea>
//         </div>

//         {/* Company */}
//         <div className="mb-4">
//           <label className="block text-gray-700 mb-1 font-medium">Company</label>
//           <input
//             type="text"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={company}
//             onChange={(e) => setCompany(e.target.value)}
//             required
//           />
//         </div>

//         {/* Last Date */}
//         <div className="mb-6">
//           <label className="block text-gray-700 mb-1 font-medium">Last Date to Apply</label>
//           <input
//             type="date"
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={lastDate}
//             onChange={(e) => setLastDate(e.target.value)}
//             required
//           />
//         </div>

//         <button
//           type="submit"
//           className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md disabled:bg-blue-400"
//           disabled={loading} // Disable button while loading
//         >
//           {loading ? 'Posting...' : 'Post Job'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Form;



// components/Form.js

import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext'; 

// Props received from Dashboard.js:
// - onSubmissionSuccess: Function to update the jobs array in the parent state
// - editingJob: The job object to edit (or null/undefined)
// - setEditingJob: Function to clear the editing state in the parent
const Form = ({ onSubmissionSuccess, editingJob, setEditingJob }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [company, setCompany] = useState('');
  const [lastDate, setLastDate] = useState('');
  const [loading, setLoading] = useState(false);
  const { user } = useContext(AuthContext); 

  // --- useEffect to Initialize Form for Editing ---
  useEffect(() => {
    if (editingJob) {
      // 1. Pre-fill the form fields with the editing job's data
      setTitle(editingJob.title || '');
      setDescription(editingJob.description || '');
      setCompany(editingJob.company || '');
      
      // 2. Format the Date for the input type="date" (YYYY-MM-DD)
      const formattedDate = editingJob.lastDate 
        ? new Date(editingJob.lastDate).toISOString().split('T')[0] 
        : '';
      setLastDate(formattedDate);
    } else {
      // Clear the form if we switch back to posting a new job
      setTitle('');
      setDescription('');
      setCompany('');
      setLastDate('');
    }
  }, [editingJob]); // Re-run whenever the job being edited changes

  // --- Utility Function ---
  const getAuthHeaders = () => ({
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('token')}`,
    },
  });

  // --- Submission Handler ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const jobData = { title, description, company, lastDate };
    
    // Determine API URL and Method
    const API_URL = editingJob 
      ? `http://localhost:5000/api/jobs/${editingJob._id}` // PUT endpoint
      : 'http://localhost:5000/api/jobs'; // POST endpoint
    
    const method = editingJob ? 'put' : 'post';
    const successMessage = editingJob ? 'Job updated successfully!' : 'Job posted successfully!';

    try {
      let response;
      if (method === 'post') {
        response = await axios.post(API_URL, jobData, getAuthHeaders());
      } else {
        response = await axios.put(API_URL, jobData, getAuthHeaders());
      }
      
      const newOrUpdatedJob = response.data;

      // Call the parent handler to update the list state
      onSubmissionSuccess(newOrUpdatedJob); 

      // Clear the form after successful submission
      setTitle('');
      setDescription('');
      setCompany('');
      setLastDate('');
      
      // If we were editing, reset the parent editing state
      if (editingJob) {
        setEditingJob(null);
      }

      alert(successMessage);

    } catch (error) {
      console.error('Submission error:', error.response ? error.response.data : error.message);
      alert(`Failed to ${editingJob ? 'update' : 'post'} job. Check console.`);
    } finally {
        setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-xl mb-10">
      {/* Dynamic Title based on editing state */}
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        {editingJob ? 'Edit Job Posting' : 'Post a New Job'}
      </h2>
      {editingJob && (
        <p className="text-sm text-blue-500 mb-4">
          You are editing **{editingJob.title}**. Click 'Post Job' (will update) to save changes.
        </p>
      )}

      <form onSubmit={handleSubmit}>
        {/* Form Fields (Title, Description, Company, Last Date) remain the same */}
        
        {/* Job Title */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Title</label>
          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={title} onChange={(e) => setTitle(e.target.value)} required />
        </div>

        {/* Description */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Description</label>
          <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" rows="4" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
        </div>

        {/* Company */}
        <div className="mb-4">
          <label className="block text-gray-700 mb-1 font-medium">Company</label>
          <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={company} onChange={(e) => setCompany(e.target.value)} required />
        </div>

        {/* Last Date */}
        <div className="mb-6">
          <label className="block text-gray-700 mb-1 font-medium">Last Date to Apply</label>
          <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" value={lastDate} onChange={(e) => setLastDate(e.target.value)} required />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition duration-200 shadow-md disabled:bg-blue-400"
          disabled={loading}
        >
          {loading ? (editingJob ? 'Updating...' : 'Posting...') : (editingJob ? 'Update Job' : 'Post Job')}
        </button>
        
        {/* Cancel Button (Only visible during editing) */}
        {editingJob && (
          <button
            type="button"
            onClick={() => setEditingJob(null)}
            className="w-full mt-3 bg-gray-500 text-white py-2 px-4 rounded-lg font-semibold hover:bg-gray-600 transition duration-200"
          >
            Cancel Edit
          </button>
        )}

      </form>
    </div>
  );
};

export default Form;