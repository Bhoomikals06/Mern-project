// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { Routes, Route } from 'react-router-dom';
// // // // // import Sidebar from '../components/Sidebar';
// // // // // import Form from '../components/Form';
// // // // // import JobPosted from '../components/JobPosted';
// // // // // import Profile from '../components/Profile';
// // // // // import CustomerAnalysis from '../components/CustomerAnalysis';
// // // // // import axios from 'axios';

// // // // // const Dashboard = () => {
// // // // //   const [jobs, setJobs] = useState([]);

// // // // //   // Fetch all jobs initially
// // // // //   useEffect(() => {
// // // // //     const fetchJobs = async () => {
// // // // //       try {
// // // // //         const { data } = await axios.get('http://localhost:5000/api/jobs', {
// // // // //           headers: {
// // // // //             Authorization: `Bearer ${localStorage.getItem('token')}`,
// // // // //           },
// // // // //         });
// // // // //         // Sort jobs by creation date (optional, but helpful)
// // // // //         setJobs(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))); 
// // // // //       } catch (error) {
// // // // //         console.error('Error fetching jobs:', error.response?.data || error.message);
// // // // //       }
// // // // //     };

// // // // //     fetchJobs();
// // // // //   }, []); // Run once on component mount

// // // // //   return (
// // // // //     <div className="flex">
// // // // //       <Sidebar />
// // // // //       <div className="flex-1 p-6 bg-gray-50 min-h-screen">
// // // // //         <Routes>
// // // // //           {/* Default route is the Form */}
// // // // //           <Route path="/" element={<Form setJobs={setJobs} />} /> 
          
// // // // //           {/* Corrected paths to be relative (e.g., /dashboard/job-posted) */}
// // // // //           <Route path="/job-posted" element={<JobPosted jobs={jobs} />} />
// // // // //           <Route path="/profile" element={<Profile />} />
// // // // //           <Route path="/customer-analysis" element={<CustomerAnalysis />} />
// // // // //         </Routes>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // };

// // // // // export default Dashboard;


// // // // // pages/Dashboard.js

// // // // import React, { useState, useEffect } from 'react';
// // // // import { Routes, Route } from 'react-router-dom';
// // // // import Sidebar from '../components/Sidebar';
// // // // import Form from '../components/Form';
// // // // import JobPosted from '../components/JobPosted';
// // // // import Profile from '../components/Profile';
// // // // import CustomerAnalysis from '../components/CustomerAnalysis';
// // // // import axios from 'axios';

// // // // const Dashboard = () => {
// // // //   const [jobs, setJobs] = useState([]);

// // // //   // Fetch only the jobs posted by the logged-in user
// // // //   useEffect(() => {
// // // //     const fetchMyJobs = async () => {
// // // //       try {
// // // //         const token = localStorage.getItem('token');
// // // //         if (!token) return; // Guard clause

// // // //         // 👇 FIX: Use the 'my-jobs' endpoint to get only the user's posted jobs
// // // //         const { data } = await axios.get('http://localhost:5000/api/jobs/my-jobs', {
// // // //           headers: {
// // // //             Authorization: `Bearer ${token}`,
// // // //           },
// // // //         });
        
// // // //         // Data is already an array of jobs from the backend fix.
// // // //         setJobs(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))); 
// // // //       } catch (error) {
// // // //         console.error('Error fetching user\'s jobs:', error.response?.data || error.message);
// // // //       }
// // // //     };

// // // //     fetchMyJobs();
// // // //   }, []); // Run once on component mount

// // // //   return (
// // // //     <div className="flex">
// // // //       <Sidebar />
// // // //       <div className="flex-1 p-6 bg-gray-50 min-h-screen">
// // // //         <Routes>
// // // //           {/* Default route is the Form */}
// // // //           <Route path="/" element={<Form setJobs={setJobs} />} /> 
          
// // // //           {/* JobPosted now receives the state populated by /api/jobs/my-jobs */}
// // // //           <Route path="/job-posted" element={<JobPosted jobs={jobs} />} />
// // // //           <Route path="/profile" element={<Profile />} />
// // // //           <Route path="/customer-analysis" element={<CustomerAnalysis />} />
// // // //         </Routes>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // };

// // // // export default Dashboard;



// // // import React, { useState, useEffect } from 'react';
// // // import { Routes, Route, useNavigate } from 'react-router-dom'; // Import useNavigate
// // // import Sidebar from '../components/Sidebar';
// // // import Form from '../components/Form';
// // // import JobPosted from '../components/JobPosted';
// // // import Profile from '../components/Profile';
// // // import CustomerAnalysis from '../components/CustomerAnalysis';
// // // import axios from 'axios';

// // // const API_BASE_URL = 'http://localhost:5000/api/jobs';

// // // const Dashboard = () => {
// // //   const [jobs, setJobs] = useState([]);
// // //   const [editingJob, setEditingJob] = useState(null); // State to hold job data for editing
// // //   const navigate = useNavigate(); // Hook for navigation

// // //   // --- Utility Function ---
// // //   const getAuthHeaders = () => ({
// // //     headers: {
// // //       Authorization: `Bearer ${localStorage.getItem('token')}`,
// // //     },
// // //   });

// // //   // --- Fetch Jobs Posted by User ---
// // //   const fetchMyJobs = async () => {
// // //     try {
// // //       const token = localStorage.getItem('token');
// // //       if (!token) return;

// // //       // Using the dedicated 'my-jobs' endpoint
// // //       const { data } = await axios.get(`${API_BASE_URL}/my-jobs`, getAuthHeaders());

// // //       setJobs(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
// // //     } catch (error) {
// // //       console.error("Error fetching user's jobs:", error.response?.data || error.message);
// // //     }
// // //   };

// // //   useEffect(() => {
// // //     fetchMyJobs();
// // //   }, []); // Run once on component mount

// // //   // --- DELETE Logic ---
// // //   const handleDelete = async (jobId) => {
// // //     if (!window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
// // //       return;
// // //     }

// // //     try {
// // //       await axios.delete(`${API_BASE_URL}/${jobId}`, getAuthHeaders());

// // //       // Update the local state to remove the deleted job
// // //       setJobs(jobs.filter(job => job._id !== jobId));
// // //       alert('Job deleted successfully!');
// // //     } catch (error) {
// // //       console.error('Error deleting job:', error);
// // //       alert('Failed to delete job. Check console for details.');
// // //     }
// // //   };

// // //   // --- EDIT Logic (Sets State and Navigates to Form) ---
// // //   const handleEdit = (job) => {
// // //     // 1. Set the job to be edited
// // //     setEditingJob(job);
// // //     // 2. Navigate to the form route (assuming it's at '/')
// // //     navigate('/');
// // //   };

// // //   // --- Handle New Post & Update Logic (Passed to Form) ---
// // //   const handleFormSubmission = (newOrUpdatedJob) => {
// // //     // If we're updating, replace the old job in the array
// // //     if (editingJob) {
// // //       setJobs(jobs.map(job => 
// // //         job._id === newOrUpdatedJob._id ? newOrUpdatedJob : job
// // //       ));
// // //       setEditingJob(null); // Clear editing state after update
// // //     } else {
// // //       // If we're posting a new job, add it to the top of the list
// // //       setJobs([newOrUpdatedJob, ...jobs]);
// // //     }
// // //   };

// // //   return (
// // //     <div className="flex">
// // //       <Sidebar />
// // //       <div className="flex-1 p-6 bg-gray-50 min-h-screen">
// // //         <Routes>
// // //           {/* Default route is the Form */}
// // //           <Route 
// // //             path="/" 
// // //             element={
// // //               <Form 
// // //                 onSubmissionSuccess={handleFormSubmission}
// // //                 editingJob={editingJob}
// // //                 setEditingJob={setEditingJob} // Allows Form to reset the state itself
// // //               />
// // //             } 
// // //           /> 
          
// // //           {/* JobPosted now receives the handlers */}
// // //           <Route 
// // //             path="/job-posted" 
// // //             element={
// // //               <JobPosted 
// // //                 jobs={jobs} 
// // //                 handleEdit={handleEdit}
// // //                 handleDelete={handleDelete}
// // //               />
// // //             } 
// // //           />
          
// // //           <Route path="/profile" element={<Profile />} />
// // //           <Route path="/customer-analysis" element={<CustomerAnalysis />} />
// // //         </Routes>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Dashboard;



// // // pages/Dashboard.js

// // import React, { useState, useEffect } from 'react';
// // import { Routes, Route, useNavigate } from 'react-router-dom';
// // import Sidebar from '../components/Sidebar';
// // import Form from '../components/Form';
// // import JobPosted from '../components/JobPosted';
// // import Profile from '../components/Profile';
// // import CustomerAnalysis from '../components/CustomerAnalysis';
// // import axios from 'axios';

// // const API_BASE_URL = 'http://localhost:5000/api/jobs';

// // const Dashboard = () => {
// //   const [jobs, setJobs] = useState([]);
// //   const [editingJob, setEditingJob] = useState(null); // State to hold job data for editing
// //   const navigate = useNavigate();

// //   // --- Utility Function ---
// //   const getAuthHeaders = () => ({
// //     headers: {
// //       Authorization: `Bearer ${localStorage.getItem('token')}`,
// //     },
// //   });

// //   // --- Fetch Jobs Posted by User ---
// //   const fetchMyJobs = async () => {
// //     // ... (Existing implementation)
// //     try {
// //       const token = localStorage.getItem('token');
// //       if (!token) return;
// //       const { data } = await axios.get(`${API_BASE_URL}/my-jobs`, getAuthHeaders());
// //       setJobs(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
// //     } catch (error) {
// //       console.error("Error fetching user's jobs:", error.response?.data || error.message);
// //     }
// //   };

// //   useEffect(() => {
// //     fetchMyJobs();
// //   }, []); 

// //   // --- DELETE Logic ---
// //   const handleDelete = async (jobId) => {
// //     // ... (Existing implementation)
// //     if (!window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
// //       return;
// //     }
// //     try {
// //       await axios.delete(`${API_BASE_URL}/${jobId}`, getAuthHeaders());
// //       setJobs(jobs.filter(job => job._id !== jobId));
// //       alert('Job deleted successfully!');
// //     } catch (error) {
// //       console.error('Error deleting job:', error);
// //       alert('Failed to delete job. Check console for details.');
// //     }
// //   };

// //   // --- EDIT Logic (Sets State and Navigates to Form) ---
// //   const handleEdit = (jobId) => {
// //     // 1. Find the full job object from the local state
// //     const jobToEdit = jobs.find(job => job._id === jobId);
    
// //     if (jobToEdit) {
// //       // 2. Set the job to be edited, which triggers the form pre-fill (in Form.js useEffect)
// //       setEditingJob(jobToEdit);
// //       // 3. Navigate to the form route ('/')
// //       navigate('/'); 
// //     } else {
// //       alert('Job not found!');
// //     }
// //   };

// //   // --- Handle New Post & Update Logic (Passed to Form) ---
// //   const handleFormSubmission = (newOrUpdatedJob) => {
// //     // If we're updating, replace the old job in the array
// //     if (editingJob) {
// //       setJobs(jobs.map(job => 
// //         job._id === newOrUpdatedJob._id ? newOrUpdatedJob : job
// //       ));
// //       setEditingJob(null); // Clearing editingJob is now handled in Form.js, but keeping here as fallback
// //     } else {
// //       // If we're posting a new job, add it to the top of the list
// //       setJobs([newOrUpdatedJob, ...jobs]);
// //     }
// //   };

// //   return (
// //     <div className="flex">
// //       <Sidebar />
// //       <div className="flex-1 p-6 bg-gray-50 min-h-screen">
// //         <Routes>
// //           {/* Default route is the Form */}
// //           <Route 
// //             path="/" 
// //             element={
// //               <Form 
// //                 onSubmissionSuccess={handleFormSubmission}
// //                 editingJob={editingJob}
// //                 setEditingJob={setEditingJob} 
// //               />
// //             } 
// //           /> 
          
// //           {/* JobPosted now receives the handlers, passing the full job object on edit */}
// //           <Route 
// //             path="/job-posted" 
// //             element={
// //               <JobPosted 
// //                 jobs={jobs} 
// //                 handleEdit={handleEdit}
// //                 handleDelete={handleDelete}
// //               />
// //             } 
// //           />
          
// //           <Route path="/profile" element={<Profile />} />
// //           <Route path="/customer-analysis" element={<CustomerAnalysis />} />
// //         </Routes>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Dashboard;




// // pages/Dashboard.js

// import React, { useState, useEffect } from 'react';
// import { Routes, Route, useNavigate } from 'react-router-dom';
// import Sidebar from '../components/Sidebar';
// import Form from '../components/Form';
// import JobPosted from '../components/JobPosted';
// import Profile from '../components/Profile';
// import CustomerAnalysis from '../components/CustomerAnalysis';
// import axios from 'axios';
// import UpdateForm from '../components/UpdateForm';

// const API_BASE_URL = 'http://localhost:5000/api/jobs';

// const Dashboard = () => {
//   const [jobs, setJobs] = useState([]);
//   const [editingJob, setEditingJob] = useState(null); // State to hold job data for editing
//   const navigate = useNavigate(); 

//   // --- Utility Function ---
//   const getAuthHeaders = () => ({
//     headers: {
//       Authorization: `Bearer ${localStorage.getItem('token')}`,
//       'Content-Type': 'application/json', // Ensure JSON content type for PUT/POST
//     },
//   });

//   // --- Fetch Jobs Posted by User ---
//   const fetchMyJobs = async () => {
//     try {
//       const token = localStorage.getItem('token');
//       if (!token) return;

//       const { data } = await axios.get(`${API_BASE_URL}/my-jobs`, getAuthHeaders());

//       setJobs(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
//     } catch (error) {
//       console.error("Error fetching user's jobs:", error.response?.data || error.message);
//     }
//   };

//   useEffect(() => {
//     fetchMyJobs();
//   }, []); 

//   // --- DELETE Logic ---
//   const handleDelete = async (jobId) => {
//     if (!window.confirm('Are you sure you want to delete this job? This action cannot be undone.')) {
//       return;
//     }

//     try {
//       await axios.delete(`${API_BASE_URL}/${jobId}`, getAuthHeaders());

//       // Update the local state to remove the deleted job
//       setJobs(jobs.filter(job => job._id !== jobId));
//       alert('Job deleted successfully!');
//     } catch (error) {
//       console.error('Error deleting job:', error);
//       alert('Failed to delete job. Check console for details.');
//     }
//   };

//   // --- EDIT Logic (Sets State and Navigates to Form) ---
//   // The job object is passed directly from JobPosted
//   const handleEdit = (jobToEdit) => { 
//     if (!jobToEdit || !jobToEdit._id) {
//         console.error('Cannot edit: Job object is missing ID.', jobToEdit);
//         return;
//     }
    
//     // 1. Set the job object to be edited
//     setEditingJob(jobToEdit);
    
//     // 2. Navigate to the form route
//     // navigate('/');

//     navigate('/update-job', { state: { job: jobToEdit } });
//   };

//   // --- Handle New Post & Update Logic (Passed to Form) ---
//   const handleFormSubmission = (newOrUpdatedJob) => {
//     // If we were editing, replace the old job in the array
//     if (editingJob) {
//       setJobs(jobs.map(job => 
//         job._id === newOrUpdatedJob._id ? newOrUpdatedJob : job
//       ));
//       setEditingJob(null); // Clear editing state after update
//     } else {
//       // If posting a new job, add it to the list
//       setJobs([newOrUpdatedJob, ...jobs]);
//     }
//   };

//   return (
//     <div className="flex">
//       <Sidebar />
//       <div className="flex-1 p-6 bg-gray-50 min-h-screen">
//         <Routes>
//           {/* Form route handles both posting and editing */}
//           <Route 
//             path="/" 
//             element={
//               <Form 
//                 onSubmissionSuccess={handleFormSubmission}
//                 editingJob={editingJob}
//                 setEditingJob={setEditingJob} 
//               />
//             } 
//           /> 
          
//           {/* JobPosted now receives the handlers */}
//           <Route 
//             path="/job-posted" 
//             element={
//               <JobPosted 
//                 jobs={jobs} 
//                 handleEdit={handleEdit}
//                 handleDelete={handleDelete}
//               />
//             } 
//           />
          
//           <Route path="/profile" element={<Profile />} />
//           <Route path="/customer-analysis" element={<CustomerAnalysis />} />
//   <Route path="/update-job" element={<UpdateForm />} />
//         </Routes>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;



// pages/Dashboard.js
import React, { useState, useEffect } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Form from '../components/Form';
import JobPosted from '../components/JobPosted';
import Profile from '../components/Profile';
import CustomerAnalysis from '../components/CustomerAnalysis';
// import UpdateForm from '../components/UpdateForm';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api/jobs';

const Dashboard = () => {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  const getAuthHeaders = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`,
      'Content-Type': 'application/json',
    },
  });

  // Fetch jobs posted by the logged-in user
  const fetchMyJobs = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const { data } = await axios.get(`${API_BASE_URL}/my-jobs`, getAuthHeaders());
      setJobs(data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)));
    } catch (error) {
      console.error("Error fetching user's jobs:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchMyJobs();
  }, []);

  // Delete a job
  const handleDelete = async (jobId) => {
    if (!window.confirm('Are you sure you want to delete this job?')) return;
    try {
      await axios.delete(`${API_BASE_URL}/${jobId}`, getAuthHeaders());
      setJobs(jobs.filter(job => job._id !== jobId));
      alert('Job deleted successfully!');
    } catch (error) {
      console.error('Error deleting job:', error);
      alert('Failed to delete job.');
    }
  };

  // Edit job → navigate to UpdateForm with job data
  const handleEdit = (job) => {
    navigate('/update-job', { state: { job } });
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-50 min-h-screen">
        <Routes>
          <Route path="/" element={<Form />} />
          <Route
            path="/job-posted"
            element={<JobPosted jobs={jobs} handleEdit={handleEdit} handleDelete={handleDelete} />}
          />
          <Route path="/profile" element={<Profile />} />
          <Route path="/customer-analysis" element={<CustomerAnalysis />} />
          {/* <Route path="/update-job" element={<UpdateForm fetchMyJobs={fetchMyJobs} />} /> */}
        </Routes>
      </div>
    </div>
  );
};

export default Dashboard;
