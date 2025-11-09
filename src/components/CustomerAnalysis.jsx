import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const CustomerAnalysis = () => {
  const [jobData, setJobData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
        },
      };
      const { data } = await axios.get('http://localhost:5000/api/jobs/my-jobs', config);
      console.log('Jobs data received:', data);
      
      // Handle both array and object responses
      const jobsArray = Array.isArray(data) ? data : data.jobs || [];
      
      const formattedData = jobsArray.map(job => ({
        name: job.title || 'Untitled Job',
        applications: job.applications ? job.applications.length : 0,
      }));
      setJobData(formattedData);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      setError(err.response?.data?.message || 'Failed to load job data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  if (loading) {
    return (
      <div>
        <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Customer Analysis</h2>
        <button
          onClick={fetchJobs}
          disabled={loading}
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
        >
          {loading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Loading...
            </>
          ) : (
            <>
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </>
          )}
        </button>
      </div>
        <div className="flex justify-center items-center h-96">
          <p className="text-gray-500">Loading job data...</p>
        </div>
      </div>
    );
  }
  

  if (error) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Customer Analysis</h2>
        <div className="flex justify-center items-center h-96">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    );
  }

  if (jobData.length === 0) {
    return (
      <div>
        <h2 className="text-2xl font-bold mb-6">Customer Analysis</h2>
        <div className="flex justify-center items-center h-96">
          <div className="text-center">
            <p className="text-gray-500 mb-2">No job data available.</p>
            <p className="text-sm text-gray-400">Please post some jobs first to see analytics.</p>
            <button
              onClick={fetchJobs}
              className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Customer Analysis</h2>
      <ResponsiveContainer width="100%" height={400}>
        <BarChart data={jobData} margin={{ top: 20, right: 30, left: 20, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="name" 
            angle={-45}
            textAnchor="end"
            height={100}
            interval={0}
          />
          <YAxis label={{ value: 'Number of Applications', angle: -90, position: 'insideLeft' }} />
          <Tooltip 
            formatter={(value) => [value, 'Applications']}
            labelFormatter={(label) => `Job: ${label}`}
          />
          <Legend />
          <Bar dataKey="applications" fill="#3b82f6" name="Applications" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CustomerAnalysis;