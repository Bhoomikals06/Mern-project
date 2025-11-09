// import React from 'react';

// const JobPosted = ({ jobs }) => {
//   return (
//     <div className="mt-10">
//       <h2 className="text-2xl font-bold mb-6 text-gray-800">Jobs You Posted</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//         {jobs.length === 0 ? (
//           <p className="text-gray-500 italic">No jobs posted yet. Use the form above to add one!</p>
//         ) : (
//           jobs.map((job) => (
//             <div
//               key={job._id}
//               className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between hover:shadow-xl transition duration-300"
//             >
//               <div>
//                 <h3 className="text-xl font-bold text-blue-600 mb-1">{job.title}</h3>
//                 <p className="text-gray-700 font-semibold mb-2">{job.company}</p>
//                 <p className="text-gray-600 text-sm mb-4 line-clamp-3">{job.description}</p>
//               </div>
//               <div className="pt-2 border-t border-gray-100">
//                 <p className="text-xs text-gray-500 mt-2">
//                   **Last Date:** {new Date(job.lastDate).toLocaleDateString()}
//                 </p>
//               </div>
//             </div>
//           ))
//         )}
//       </div>
//     </div>
//   );
// };

// export default JobPosted;



import React from 'react';

const JobPosted = ({ jobs, handleEdit, handleDelete }) => {
  return (
    <div className="mt-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Jobs You Posted</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {jobs.length === 0 ? (
          <p className="text-gray-500 italic">No jobs posted yet. Use the form above to add one!</p>
        ) : (
          jobs.map((job) => (
            <div
              key={job._id}
              className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 flex flex-col justify-between hover:shadow-xl transition duration-300"
            >
              <div>
                <h3 className="text-xl font-bold text-blue-600 mb-1">{job.title}</h3>
                <p className="text-gray-700 font-semibold mb-2">{job.company}</p>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{job.description}</p>
              </div>
              <div className="pt-2 border-t border-gray-100">
                <p className="text-xs text-gray-500">
                  **Last Date:** {new Date(job.lastDate).toLocaleDateString()}
                </p>
                {/* --- Action Buttons --- */}
                <div className="flex justify-end space-x-2 mt-4">
                  <button
                    onClick={() => handleEdit(job)}
                    className="px-3 py-1 text-sm font-medium text-white bg-indigo-500 rounded-lg hover:bg-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition duration-150"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(job._id)}
                    className="px-3 py-1 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition duration-150"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default JobPosted;