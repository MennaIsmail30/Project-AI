



// import React, { useState } from 'react';
// import { Upload, CheckCircle, AlertCircle, BookOpen, TrendingUp, Award, Loader, ArrowRight } from 'lucide-react';

// export default function CVAnalysisDashboard() {
//   const [mode, setMode] = useState(null); // 'cv' or 'survey'
//   const [file, setFile] = useState(null);
//   const [goals, setGoals] = useState('');
//   const [targetRole, setTargetRole] = useState('');
//   const [trackId, setTrackId] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [response, setResponse] = useState(null);
//   const [error, setError] = useState(null);

//   const API_BASE_URL = 'https://personalai.runasp.net';
  
//   const getAuthToken = () => {
//     if (typeof window !== 'undefined') {
//       return localStorage.getItem('authToken');
//     }
//     return null;
//   };

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       if (!file) {
//         throw new Error('Please select a CV file first');
//       }

//       const token = getAuthToken();
      
//       if (!token) {
//         throw new Error('No authentication token found. Please login first.');
//       }

//       console.log('Token found:', token.substring(0, 20) + '...');
//       console.log('File:', file.name, file.size);

//       const formData = new FormData();
//       formData.append('file', file);
      
//       if (goals) {
//         formData.append('goals', goals);
//       }
//       if (targetRole) {
//         formData.append('targetRole', targetRole);
//       }
//       if (trackId) {
//         formData.append('trackId', parseInt(trackId));
//       }

//       console.log('Sending request to:', `${API_BASE_URL}/api/Career/analyze-cv`);

//       const res = await fetch(`${API_BASE_URL}/api/Career/analyze-cv`, {
//         method: 'POST',
//         body: formData,
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       console.log('Response status:', res.status);
//       const responseText = await res.text();
//       console.log('Response:', responseText);

//       if (!res.ok) {
//         throw new Error(`API Error: ${res.status} - ${responseText}`);
//       }

//       const data = JSON.parse(responseText);
//       setResponse(data);
//       setFile(null);
//       setGoals('');
//       setTargetRole('');
//       setTrackId('');
//     } catch (err) {
//       const errorMsg = err instanceof Error ? err.message : 'Unknown error occurred';
//       setError(`Failed to analyze CV: ${errorMsg}`);
//       console.error('Full error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleReset = () => {
//     setResponse(null);
//     setError(null);
//     setFile(null);
//     setGoals('');
//     setTargetRole('');
//     setTrackId('');
//     setMode(null);
//   };

//   const handleSurveyClick = () => {
//     window.location.href = '/ProfileSetup';
//   };

//   // LAYER 1: Choose between CV or Survey
//   if (!mode) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//         <div className="max-w-6xl mx-auto">
//           {/* Header */}
//           <div className="mb-12 text-center">
//             <h1 className="text-4xl font-bold text-gray-900 mb-3">Career Analysis Dashboard</h1>
//             <p className="text-xl text-gray-600">Choose how you want to proceed with your career analysis</p>
//           </div>

//           {/* Choice Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//             {/* CV Analysis Card */}
//             <div
//               onClick={() => setMode('cv')}
//               className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-indigo-600"
//             >
//               <div className="flex items-center justify-center mb-6">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center">
//                   <Upload className="text-white" size={32} />
//                 </div>
//               </div>
//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Upload Your CV</h2>
//               <p className="text-gray-600 text-center mb-6">
//                 Already have a CV? Upload it and we'll provide detailed analysis and recommendations for your career growth.
//               </p>
//               <div className="space-y-3 mb-6">
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Instant feedback on your CV</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Skill gap analysis</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Recommended resources</span>
//                 </div>
//               </div>
//               <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
//                 Continue with CV
//                 <ArrowRight size={20} />
//               </button>
//             </div>

//             {/* Survey Card */}
//             <div
//               onClick={handleSurveyClick}
//               className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-purple-600"
//             >
//               <div className="flex items-center justify-center mb-6">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
//                   <BookOpen className="text-white" size={32} />
//                 </div>
//               </div>
//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Take a Survey</h2>
//               <p className="text-gray-600 text-center mb-6">
//                 Don't have a CV yet? Answer some quick questions about yourself and we'll suggest the perfect career path for you.
//               </p>
//               <div className="space-y-3 mb-6">
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Personalized career recommendations</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Learning path tailored to you</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>10 quick questions</span>
//                 </div>
//               </div>
//               <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
//                 Start Survey
//                 <ArrowRight size={20} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // LAYER 2: CV Upload Form
//   if (mode === 'cv') {
//     if (response) {
//       return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//           <div className="max-w-6xl mx-auto">
//             <div className="space-y-6">
//               {/* Reset Button */}
//               <div className="flex justify-between items-center">
//                 <h1 className="text-3xl font-bold text-gray-900">CV Analysis Results</h1>
//                 <button
//                   onClick={handleReset}
//                   className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition"
//                 >
//                   ← Back to Choose
//                 </button>
//               </div>

//               {/* Summary */}
//               <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-600">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-3">CV Summary</h2>
//                 <p className="text-gray-700">{response.cvSummary}</p>
//               </div>

//               {/* Overall Assessment */}
//               {response.assessment && (
//                 <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg shadow-lg p-6 border-l-4 border-green-600">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-3">Assessment</h2>
//                   <p className="text-gray-700">{response.assessment}</p>
//                 </div>
//               )}

//               {/* Strengths */}
//               {response.strengths && response.strengths.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-lg p-6">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                     <CheckCircle className="text-green-600" size={28} />
//                     Strengths
//                   </h2>
//                   <ul className="space-y-3">
//                     {response.strengths.map((strength, i) => (
//                       <li key={i} className="flex gap-3 text-gray-700">
//                         <span className="text-green-600 font-bold text-lg">✓</span>
//                         <span>{strength}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Areas to Improve */}
//               {response.areasToImprove && response.areasToImprove.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-lg p-6">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                     <AlertCircle className="text-orange-600" size={28} />
//                     Areas to Improve
//                   </h2>
//                   <ul className="space-y-3">
//                     {response.areasToImprove.map((area, i) => (
//                       <li key={i} className="flex gap-3 text-gray-700">
//                         <span className="text-orange-600 font-bold text-lg">⚠</span>
//                         <span>{area}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Enhancement Suggestions */}
//               {response.enhancementSuggestions && response.enhancementSuggestions.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-lg p-6">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                     <TrendingUp className="text-blue-600" size={28} />
//                     Enhancement Suggestions
//                   </h2>
//                   <ul className="space-y-3">
//                     {response.enhancementSuggestions.map((suggestion, i) => (
//                       <li key={i} className="flex gap-3 text-gray-700">
//                         <span className="text-blue-600 font-bold">→</span>
//                         <span>{suggestion}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//                {/* Recommended Skills */}
//             {response.recommendedSkills && response.recommendedSkills.length > 0 && (
//               <div className="bg-white rounded-lg shadow-lg p-6">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                   <Award className="text-purple-600" size={28} />
//                   Recommended Skills to Learn
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                   {response.recommendedSkills.map((skill, i) => (
//                     <div key={i} className="bg-purple-50 border border-purple-200 rounded-lg p-3">
//                       <p className="text-gray-700 font-semibold">{skill}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Skill Gap Report */}
//             {response.skillGapReport && (
//               <div className="bg-white rounded-lg shadow-lg p-6">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                   <BookOpen className="text-indigo-600" size={28} />
//                   Skill Gap Analysis
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                   <div className="bg-indigo-50 rounded-lg p-4 text-center">
//                     <p className="text-gray-600 text-sm mb-2">Skills Covered</p>
//                     <p className="text-3xl font-bold text-indigo-600">{response.skillGapReport.coveragePercentage}%</p>
//                   </div>
//                   <div className="bg-blue-50 rounded-lg p-4 text-center">
//                     <p className="text-gray-600 text-sm mb-2">Your Skills</p>
//                     <p className="text-3xl font-bold text-blue-600">{response.skillGapReport.studentHasSkills}/{response.skillGapReport.totalRequiredSkills}</p>
//                   </div>
//                   <div className="bg-orange-50 rounded-lg p-4 text-center">
//                     <p className="text-gray-600 text-sm mb-2">Missing Skills</p>
//                     <p className="text-3xl font-bold text-orange-600">{response.skillGapReport.totalRequiredSkills - response.skillGapReport.studentHasSkills}</p>
//                   </div>
//                 </div>

//                 {response.skillGapReport.missingSkills && response.skillGapReport.missingSkills.length > 0 && (
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-900 mb-3">Missing Skills</h3>
//                     <div className="space-y-3">
//                       {response.skillGapReport.missingSkills.map((skill, i) => (
//                         <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
//                           <div className="flex justify-between items-start">
//                             <div>
//                               <p className="font-semibold text-gray-900">{skill.skillName}</p>
//                               <p className="text-sm text-gray-600">
//                                 Level: <span className="font-semibold capitalize">{skill.skillLevel}</span>
//                               </p>
//                             </div>
//                             {skill.isRequired && (
//                               <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded">Required</span>
//                             )}
//                           </div>
//                           {skill.recommendedResources && skill.recommendedResources.length > 0 && (
//                             <div className="mt-3 pt-3 border-t">
//                               {skill.recommendedResources.map((resource, j) => (
//                                 <a
//                                   key={j}
//                                   href={resource.videoUrl}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                   className="text-indigo-600 hover:text-indigo-800 text-sm block"
//                                 >
//                                   📚 {resource.title} ({resource.durationMinutes} mins)
//                                 </a>
//                               ))}
//                             </div>
//                           )}
//                         </div>
//                       ))}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Recommended Courses */}
//             {response.recommendedCourses && Object.keys(response.recommendedCourses).length > 0 && (
//               <div className="bg-white rounded-lg shadow-lg p-6">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Courses</h2>
//                 <div className="space-y-3">
//                   {Object.entries(response.recommendedCourses).map(([courseName, courseUrl], i) => (
//                     <a
//                       key={i}
//                       href={courseUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="block bg-indigo-50 border border-indigo-200 rounded-lg p-4 hover:bg-indigo-100 transition"
//                     >
//                       <p className="font-semibold text-indigo-900">{courseName}</p>
//                       <p className="text-sm text-indigo-700 mt-1">{courseUrl}</p>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             )}
//             </div>
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//         <div className="max-w-4xl mx-auto">
//           {/* Header */}
//           <div className="mb-8">
//             <button
//               onClick={handleReset}
//               className="mb-4 text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-2"
//             >
//               ← Back
//             </button>
//             <h1 className="text-4xl font-bold text-gray-900 mb-2">Upload Your CV</h1>
//             <p className="text-gray-600">Submit your CV for comprehensive career analysis and feedback</p>
//           </div>

//           {/* Upload Form */}
//           <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
//             <div className="space-y-6">
//               {/* File Upload */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-3">
//                   Upload CV File *
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="file"
//                     onChange={handleFileChange}
//                     accept=".pdf,.doc,.docx,.txt"
//                     className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer border border-gray-300 rounded-lg p-3"
//                   />
//                 </div>
//                 {file && <p className="text-sm text-green-600 mt-2">✓ {file.name} selected</p>}
//               </div>

//               {/* Goals */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Career Goals (Optional)</label>
//                 <textarea
//                   value={goals}
//                   onChange={(e) => setGoals(e.target.value)}
//                   placeholder="e.g., Become a Senior Full Stack Developer..."
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                   rows="3"
//                 />
//               </div>

//               {/* Target Role */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Target Role (Optional)</label>
//                 <input
//                   type="text"
//                   value={targetRole}
//                   onChange={(e) => setTargetRole(e.target.value)}
//                   placeholder="e.g., Full Stack Developer, Lead Developer..."
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               {/* Track */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Track (Optional)</label>
//                 <select
//                   value={trackId}
//                   onChange={(e) => setTrackId(e.target.value)}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white cursor-pointer"
//                 >
//                   <option value="">Select a track...</option>
//                   <option value="5">MEARN Stack</option>
//                   <option value="4">Front-end Development</option>
//                 </select>
//               </div>

//               {error && (
//                 <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
//                   {error}
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 onClick={handleSubmit}
//                 disabled={loading || !file}
//                 className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer"
//               >
//                 {loading ? (
//                   <>
//                     <Loader size={20} className="animate-spin" />
//                     Analyzing CV...
//                   </>
//                 ) : (
//                   <>
//                     <Upload size={20} />
//                     Analyze CV
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return null;
// }
//////////////////////////////
// "use client"

// import React, { useState } from 'react';
// import { Upload, CheckCircle, AlertCircle, BookOpen, TrendingUp, Award, Loader, ArrowRight, Check } from 'lucide-react';

// export default function CVAnalysisDashboard() {
//   const [mode, setMode] = useState(null); // 'cv' or 'survey'
//   const [file, setFile] = useState(null);
//   const [goals, setGoals] = useState('');
//   const [targetRole, setTargetRole] = useState('');
//   const [trackId, setTrackId] = useState('');
//   const [loading, setLoading] = useState(false);
//   const [response, setResponse] = useState(null);
//   const [error, setError] = useState(null);
//   const [selectedSkills, setSelectedSkills] = useState(new Set());

//   const API_BASE_URL = 'https://personalai.runasp.net';
  
//   const getAuthToken = () => {
//     if (typeof window !== 'undefined') {
//       return localStorage.getItem('authToken');
//     }
//     return null;
//   };

//   const handleFileChange = (e) => {
//     setFile(e.target.files[0]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError(null);

//     try {
//       if (!file) {
//         throw new Error('Please select a CV file first');
//       }

//       const token = getAuthToken();
      
//       if (!token) {
//         throw new Error('No authentication token found. Please login first.');
//       }

//       console.log('Token found:', token.substring(0, 20) + '...');
//       console.log('File:', file.name, file.size);

//       const formData = new FormData();
//       formData.append('file', file);
      
//       if (goals) {
//         formData.append('goals', goals);
//       }
//       if (targetRole) {
//         formData.append('targetRole', targetRole);
//       }
//       if (trackId) {
//         formData.append('trackId', parseInt(trackId));
//       }

//       console.log('Sending request to:', `${API_BASE_URL}/api/Career/analyze-cv`);

//       const res = await fetch(`${API_BASE_URL}/api/Career/analyze-cv`, {
//         method: 'POST',
//         body: formData,
//         headers: {
//           'Authorization': `Bearer ${token}`
//         }
//       });

//       console.log('Response status:', res.status);
//       const responseText = await res.text();
//       console.log('Response:', responseText);

//       if (!res.ok) {
//         throw new Error(`API Error: ${res.status} - ${responseText}`);
//       }

//       const data = JSON.parse(responseText);
//       setResponse(data);
//       setFile(null);
//       setGoals('');
//       setTargetRole('');
//       setTrackId('');
//       setSelectedSkills(new Set());
//     } catch (err) {
//       const errorMsg = err instanceof Error ? err.message : 'Unknown error occurred';
//       setError(`Failed to analyze CV: ${errorMsg}`);
//       console.error('Full error:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleSkillToggle = (skillName) => {
//     const newSelected = new Set(selectedSkills);
//     if (newSelected.has(skillName)) {
//       newSelected.delete(skillName);
//     } else {
//       newSelected.add(skillName);
//     }
//     setSelectedSkills(newSelected);
//   };

//   const handleGenerateQuiz = () => {
//     if (selectedSkills.size === 0) {
//       setError('Please select at least one skill to generate a quiz');
//       return;
//     }

//     // Convert selected skills to comma-separated string and pass to quiz page
//     const skillsList = Array.from(selectedSkills).join(', ');
//     window.location.href = `/project?topic=${encodeURIComponent(skillsList)}`;
//   };

//   const handleReset = () => {
//     setResponse(null);
//     setError(null);
//     setFile(null);
//     setGoals('');
//     setTargetRole('');
//     setTrackId('');
//     setMode(null);
//     setSelectedSkills(new Set());
//   };

//   const handleSurveyClick = () => {
//     window.location.href = '/ProfileSetup';
//   };

//   // LAYER 1: Choose between CV or Survey
//   if (!mode) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//         <div className="max-w-6xl mx-auto">
//           {/* Header */}
//           <div className="mb-12 text-center">
//             <h1 className="text-4xl font-bold text-gray-900 mb-3">Career Analysis Dashboard</h1>
//             <p className="text-xl text-gray-600">Choose how you want to proceed with your career analysis</p>
//           </div>

//           {/* Choice Cards */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
//             {/* CV Analysis Card */}
//             <div
//               onClick={() => setMode('cv')}
//               className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-indigo-600"
//             >
//               <div className="flex items-center justify-center mb-6">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center">
//                   <Upload className="text-white" size={32} />
//                 </div>
//               </div>
//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Upload Your CV</h2>
//               <p className="text-gray-600 text-center mb-6">
//                 Already have a CV? Upload it and we'll provide detailed analysis and recommendations for your career growth.
//               </p>
//               <div className="space-y-3 mb-6">
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Instant feedback on your CV</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Skill gap analysis</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Recommended resources</span>
//                 </div>
//               </div>
//               <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
//                 Continue with CV
//                 <ArrowRight size={20} />
//               </button>
//             </div>

//             {/* Survey Card */}
//             <div
//               onClick={handleSurveyClick}
//               className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-purple-600"
//             >
//               <div className="flex items-center justify-center mb-6">
//                 <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
//                   <BookOpen className="text-white" size={32} />
//                 </div>
//               </div>
//               <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Take a Survey</h2>
//               <p className="text-gray-600 text-center mb-6">
//                 Don't have a CV yet? Answer some quick questions about yourself and we'll suggest the perfect career path for you.
//               </p>
//               <div className="space-y-3 mb-6">
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Personalized career recommendations</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>Learning path tailored to you</span>
//                 </div>
//                 <div className="flex items-center gap-2 text-gray-700">
//                   <CheckCircle size={20} className="text-green-600" />
//                   <span>10 quick questions</span>
//                 </div>
//               </div>
//               <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
//                 Start Survey
//                 <ArrowRight size={20} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // LAYER 2: CV Upload Form
//   if (mode === 'cv') {
//     if (response) {
//       return (
//         <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//           <div className="max-w-6xl mx-auto">
//             <div className="space-y-6">
//               {/* Reset Button */}
//               <div className="flex justify-between items-center">
//                 <h1 className="text-3xl font-bold text-gray-900">CV Analysis Results</h1>
//                 <button
//                   onClick={handleReset}
//                   className="bg-gray-600 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded-lg transition"
//                 >
//                   ← Back to Choose
//                 </button>
//               </div>

//               {/* Summary */}
//               <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-indigo-600">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-3">CV Summary</h2>
//                 <p className="text-gray-700">{response.cvSummary}</p>
//               </div>

//               {/* Overall Assessment */}
//               {response.assessment && (
//                 <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg shadow-lg p-6 border-l-4 border-green-600">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-3">Assessment</h2>
//                   <p className="text-gray-700">{response.assessment}</p>
//                 </div>
//               )}

//               {/* Strengths */}
//               {response.strengths && response.strengths.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-lg p-6">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                     <CheckCircle className="text-green-600" size={28} />
//                     Strengths
//                   </h2>
//                   <ul className="space-y-3">
//                     {response.strengths.map((strength, i) => (
//                       <li key={i} className="flex gap-3 text-gray-700">
//                         <span className="text-green-600 font-bold text-lg">✓</span>
//                         <span>{strength}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Areas to Improve */}
//               {response.areasToImprove && response.areasToImprove.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-lg p-6">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                     <AlertCircle className="text-orange-600" size={28} />
//                     Areas to Improve
//                   </h2>
//                   <ul className="space-y-3">
//                     {response.areasToImprove.map((area, i) => (
//                       <li key={i} className="flex gap-3 text-gray-700">
//                         <span className="text-orange-600 font-bold text-lg">⚠</span>
//                         <span>{area}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//               {/* Enhancement Suggestions */}
//               {response.enhancementSuggestions && response.enhancementSuggestions.length > 0 && (
//                 <div className="bg-white rounded-lg shadow-lg p-6">
//                   <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                     <TrendingUp className="text-blue-600" size={28} />
//                     Enhancement Suggestions
//                   </h2>
//                   <ul className="space-y-3">
//                     {response.enhancementSuggestions.map((suggestion, i) => (
//                       <li key={i} className="flex gap-3 text-gray-700">
//                         <span className="text-blue-600 font-bold">→</span>
//                         <span>{suggestion}</span>
//                       </li>
//                     ))}
//                   </ul>
//                 </div>
//               )}

//                {/* Recommended Skills */}
//             {response.recommendedSkills && response.recommendedSkills.length > 0 && (
//               <div className="bg-white rounded-lg shadow-lg p-6">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                   <Award className="text-purple-600" size={28} />
//                   Recommended Skills to Learn
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                   {response.recommendedSkills.map((skill, i) => (
//                     <div key={i} className="bg-purple-50 border border-purple-200 rounded-lg p-3">
//                       <p className="text-gray-700 font-semibold">{skill}</p>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             )}

//             {/* Skill Gap Report */}
//             {response.skillGapReport && (
//               <div className="bg-white rounded-lg shadow-lg p-6">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
//                   <BookOpen className="text-indigo-600" size={28} />
//                   Skill Gap Analysis
//                 </h2>
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                   <div className="bg-indigo-50 rounded-lg p-4 text-center">
//                     <p className="text-gray-600 text-sm mb-2">Skills Covered</p>
//                     <p className="text-3xl font-bold text-indigo-600">{response.skillGapReport.coveragePercentage}%</p>
//                   </div>
//                   <div className="bg-blue-50 rounded-lg p-4 text-center">
//                     <p className="text-gray-600 text-sm mb-2">Your Skills</p>
//                     <p className="text-3xl font-bold text-blue-600">{response.skillGapReport.studentHasSkills}/{response.skillGapReport.totalRequiredSkills}</p>
//                   </div>
//                   <div className="bg-orange-50 rounded-lg p-4 text-center">
//                     <p className="text-gray-600 text-sm mb-2">Missing Skills</p>
//                     <p className="text-3xl font-bold text-orange-600">{response.skillGapReport.totalRequiredSkills - response.skillGapReport.studentHasSkills}</p>
//                   </div>
//                 </div>

//                 {response.skillGapReport.missingSkills && response.skillGapReport.missingSkills.length > 0 && (
//                   <div>
//                     <h3 className="text-lg font-semibold text-gray-900 mb-3">Missing Skills</h3>
//                     <div className="space-y-3 mb-6">
//                       {response.skillGapReport.missingSkills.map((skill, i) => (
//                         <div key={i} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
//                           <div className="flex justify-between items-start gap-4">
//                             <div className="flex-1">
//                               <div className="flex items-center gap-3 mb-2">
//                                 <input
//                                   type="checkbox"
//                                   id={`skill-${i}`}
//                                   checked={selectedSkills.has(skill.skillName)}
//                                   onChange={() => handleSkillToggle(skill.skillName)}
//                                   className="w-5 h-5 rounded border-gray-300 text-indigo-600 cursor-pointer"
//                                 />
//                                 <label htmlFor={`skill-${i}`} className="flex-1 cursor-pointer">
//                                   <p className="font-semibold text-gray-900">{skill.skillName}</p>
//                                 </label>
//                               </div>
//                               <p className="text-sm text-gray-600 ml-8">
//                                 Level: <span className="font-semibold capitalize">{skill.skillLevel}</span>
//                               </p>
//                             </div>
//                             {skill.isRequired && (
//                               <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded shrink-0">Required</span>
//                             )}
//                           </div>
//                           {skill.recommendedResources && skill.recommendedResources.length > 0 && (
//                             <div className="mt-3 pt-3 border-t ml-8">
//                               {skill.recommendedResources.map((resource, j) => (
//                                 <a
//                                   key={j}
//                                   href={resource.videoUrl}
//                                   target="_blank"
//                                   rel="noopener noreferrer"
//                                   className="text-indigo-600 hover:text-indigo-800 text-sm block"
//                                 >
//                                   📚 {resource.title} ({resource.durationMinutes} mins)
//                                 </a>
//                               ))}
//                             </div>
//                           )}
//                         </div>
//                       ))}
//                     </div>

//                     {/* Generate Quiz Button */}
//                     <div className="flex gap-3">
//                       <button
//                         onClick={handleGenerateQuiz}
//                         disabled={selectedSkills.size === 0}
//                         className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
//                       >
//                         <Check size={20} />
//                         Generate Quiz ({selectedSkills.size} selected)
//                       </button>
//                       {selectedSkills.size > 0 && (
//                         <button
//                           onClick={() => setSelectedSkills(new Set())}
//                           className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-lg transition"
//                         >
//                           Clear Selection
//                         </button>
//                       )}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             )}

//             {/* Recommended Courses */}
//             {response.recommendedCourses && Object.keys(response.recommendedCourses).length > 0 && (
//               <div className="bg-white rounded-lg shadow-lg p-6">
//                 <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Courses</h2>
//                 <div className="space-y-3">
//                   {Object.entries(response.recommendedCourses).map(([courseName, courseUrl], i) => (
//                     <a
//                       key={i}
//                       href={courseUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="block bg-indigo-50 border border-indigo-200 rounded-lg p-4 hover:bg-indigo-100 transition"
//                     >
//                       <p className="font-semibold text-indigo-900">{courseName}</p>
//                       <p className="text-sm text-indigo-700 mt-1">{courseUrl}</p>
//                     </a>
//                   ))}
//                 </div>
//               </div>
//             )}
//             </div>
//           </div>
//         </div>
//       );
//     }

//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
//         <div className="max-w-4xl mx-auto">
//           {/* Header */}
//           <div className="mb-8">
//             <button
//               onClick={handleReset}
//               className="mb-4 text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-2"
//             >
//               ← Back
//             </button>
//             <h1 className="text-4xl font-bold text-gray-900 mb-2">Upload Your CV</h1>
//             <p className="text-gray-600">Submit your CV for comprehensive career analysis and feedback</p>
//           </div>

//           {/* Upload Form */}
//           <div className="bg-white rounded-lg shadow-lg p-8 mb-6">
//             <div className="space-y-6">
//               {/* File Upload */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-3">
//                   Upload CV File *
//                 </label>
//                 <div className="relative">
//                   <input
//                     type="file"
//                     onChange={handleFileChange}
//                     accept=".pdf,.doc,.docx,.txt"
//                     className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer border border-gray-300 rounded-lg p-3"
//                   />
//                 </div>
//                 {file && <p className="text-sm text-green-600 mt-2">✓ {file.name} selected</p>}
//               </div>

//               {/* Goals */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Career Goals (Optional)</label>
//                 <textarea
//                   value={goals}
//                   onChange={(e) => setGoals(e.target.value)}
//                   placeholder="e.g., Become a Senior Full Stack Developer..."
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                   rows="3"
//                 />
//               </div>

//               {/* Target Role */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Target Role (Optional)</label>
//                 <input
//                   type="text"
//                   value={targetRole}
//                   onChange={(e) => setTargetRole(e.target.value)}
//                   placeholder="e.g., Full Stack Developer, Lead Developer..."
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 />
//               </div>

//               {/* Track */}
//               <div>
//                 <label className="block text-sm font-semibold text-gray-700 mb-2">Track (Optional)</label>
//                 <select
//                   value={trackId}
//                   onChange={(e) => setTrackId(e.target.value)}
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white cursor-pointer"
//                 >
//                   <option value="">Select a track...</option>
//                   <option value="5">MEARN Stack</option>
//                   <option value="4">Front-end Development</option>
//                 </select>
//               </div>

//               {error && (
//                 <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
//                   {error}
//                 </div>
//               )}

//               {/* Submit Button */}
//               <button
//                 onClick={handleSubmit}
//                 disabled={loading || !file}
//                 className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2 cursor-pointer"
//               >
//                 {loading ? (
//                   <>
//                     <Loader size={20} className="animate-spin" />
//                     Analyzing CV...
//                   </>
//                 ) : (
//                   <>
//                     <Upload size={20} />
//                     Analyze CV
//                   </>
//                 )}
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return null;
// }


//////////////====
"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import {
  Upload,
  CheckCircle,
  BookOpen,
  TrendingUp,
  Award,
  ArrowRight,
  FileText,
  Star,
  Target,
  Lightbulb,
  Brain,
  RefreshCw,
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Sparkles,
} from "lucide-react"
import  ProjectWorkspace  from "@/components/project-workspace"

export default function CVAnalysisDashboard() {
  const [mode, setMode] = useState<"cv" | "survey" | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [goals, setGoals] = useState("")
  const [targetRole, setTargetRole] = useState("")
  const [trackId, setTrackId] = useState("")
  const [loading, setLoading] = useState(false)
  const [analysisProgress, setAnalysisProgress] = useState(0)
  const [response, setResponse] = useState<any>(null)
  const [error, setError] = useState<string | null>(null)
  const [selectedSkills, setSelectedSkills] = useState<Set<string>>(new Set())
  const [showQuiz, setShowQuiz] = useState(false)
  const [completedSkills, setCompletedSkills] = useState<Set<string>>(new Set())
  const fileInputRef = useRef<HTMLInputElement>(null)

  // useEffect(() => {
  //   try {
  //     const raw = localStorage.getItem("lastCvAnalysis")
  //     if (raw) {
  //       const parsed = JSON.parse(raw)
  //       if (parsed) {
  //         setResponse(parsed)
  //         setMode("cv")
  //       }
  //     }
  //   } catch (e) {
  //     // ignore
  //   }
  // }, [])
useEffect(() => {
    try {
      const raw = localStorage.getItem("lastCvAnalysis")
      const completedSkillsRaw = localStorage.getItem("completedSkills")
      
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed) {
          setResponse(parsed)
          setMode("cv")
          
          // Load completed skills
          if (completedSkillsRaw) {
            try {
              const completedSkillsArray = JSON.parse(completedSkillsRaw)
              setCompletedSkills(new Set(completedSkillsArray))
            } catch (e) {
              // ignore
            }
          }
        }
      }
    } catch (e) {
      // ignore
    }
  }, [])
  const API_BASE_URL = "https://personalai.runasp.net"

  const getAuthToken = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("authToken")
    }
    return null
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      if (selectedFile.type === "application/pdf" || selectedFile.name.endsWith(".pdf")) {
        setFile(selectedFile)
        setError(null)
      } else {
        setError("Please upload a PDF file")
        setFile(null)
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setAnalysisProgress(0)

    // Start progress animation
    const progressInterval = setInterval(() => {
      setAnalysisProgress((prev) => Math.min(prev + 10, 90))
    }, 500)

    try {
      if (!file) {
        throw new Error("Please select a CV file first")
      }

      if (!trackId) {
        throw new Error("Please select a track")
      }

      const tokenRaw = getAuthToken()
      if (!tokenRaw) {
        throw new Error("No authentication token found. Please login first.")
      }

      // Sanitize token in case it was stored with extra quotes
      const token = tokenRaw.replace(/^\"|\"$/g, "").trim()

      const formData = new FormData()
      formData.append("file", file)

      if (goals) {
        formData.append("goals", goals)
      }
      if (targetRole) {
        formData.append("targetRole", targetRole)
      }
      // Ensure trackId is sent as number if possible
      if (trackId) formData.append("trackId", String(parseInt(trackId) || trackId))

      // Attach userId if available (some API endpoints require it)
      try {
        const userId = typeof window !== "undefined" ? localStorage.getItem("userId") : null
        if (userId) formData.append("userId", userId)
      } catch (e) {
        // ignore
      }

      const res = await fetch(`${API_BASE_URL}/api/Career/analyze-cv`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`,
          accept: "application/json",
        },
      })

      const responseText = await res.text()

      if (!res.ok) {
        if (res.status === 401) {
          // Clear auth and provide actionable message
          try {
            localStorage.removeItem("authToken")
            localStorage.removeItem("isAuthenticated")
            localStorage.removeItem("userId")
          } catch (e) {}
          throw new Error(
            `Authentication failed (401). Please sign in again.`,
          )
        }
        throw new Error(`API Error: ${res.status} - ${responseText}`)
      }

      const data = JSON.parse(responseText)
      clearInterval(progressInterval)
      setResponse(data)
      try {
        localStorage.setItem("lastCvAnalysis", JSON.stringify(data))
      } catch (e) {
        // ignore
      }
      setAnalysisProgress(100)
      setFile(null)
      setGoals("")
      setTargetRole("")
      setTrackId("")
      setSelectedSkills(new Set())
      if (fileInputRef.current) fileInputRef.current.value = ""
    } catch (err) {
      clearInterval(progressInterval)
      const errorMsg = err instanceof Error ? err.message : "Unknown error occurred"
      setError(`Failed to analyze CV: ${errorMsg}`)
      console.error("Full error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleSkillToggle = (skillName: string) => {
    const newSelected = new Set(selectedSkills)
    if (newSelected.has(skillName)) {
      newSelected.delete(skillName)
    } else {
      newSelected.add(skillName)
    }
    setSelectedSkills(newSelected)
  }

  const handleGenerateQuiz = () => {
    if (selectedSkills.size === 0) {
      setError("Please select at least one skill to generate a quiz")
      setTimeout(() => setError(null), 3000)
      return
    }
    setError(null)
    setShowQuiz(true)
  }

  const handleQuizComplete = (completedSkillNames: string[]) => {
    setCompletedSkills(new Set([...completedSkills, ...completedSkillNames]))
    setShowQuiz(false)
    setSelectedSkills(new Set())
    setError(
      `Great job! You've completed the quiz for: ${completedSkillNames.join(", ")}. These skills have been marked as completed.`,
    )
    setTimeout(() => setError(null), 5000)
  }

  const handleReset = () => {
    setResponse(null)
    setError(null)
    setFile(null)
    setGoals("")
    setTargetRole("")
    setTrackId("")
    setMode(null)
    setSelectedSkills(new Set())
    setCompletedSkills(new Set())
    setShowQuiz(false)
    setAnalysisProgress(0)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const handleSurveyClick = () => {
    window.location.href = "/ProfileSetup"
  }

  if (showQuiz && response) {
    return (
      <ProjectWorkspace
        selectedSkills={Array.from(selectedSkills)}
        skillsData={response.skillGapReport?.missingSkills || []}
        onComplete={handleQuizComplete}
        cvDocumentId={response.cvDocumentId}
      />
    )
  }

  // LAYER 1: Choose between CV or Survey
  if (!mode) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-3">Career Analysis Dashboard</h1>
            <p className="text-xl text-gray-600">Choose how you want to proceed with your career analysis</p>
          </div>

          {/* Choice Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* CV Analysis Card */}
            <div
              onClick={() => setMode("cv")}
              className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-indigo-600"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-indigo-600 to-blue-600 flex items-center justify-center">
                  <Upload className="text-white" size={32} />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Upload Your CV</h2>
              <p className="text-gray-600 text-center mb-6">
                Already have a CV? Upload it and we'll provide detailed analysis and recommendations for your career
                growth.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Instant feedback on your CV</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Skill gap analysis</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Recommended resources</span>
                </div>
              </div>
              <button className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
                Continue with CV
                <ArrowRight size={20} />
              </button>
            </div>

            {/* Survey Card */}
            <div
              onClick={handleSurveyClick}
              className="bg-white rounded-2xl shadow-lg p-8 cursor-pointer hover:shadow-2xl hover:scale-105 transition-all duration-300 border-2 border-transparent hover:border-purple-600"
            >
              <div className="flex items-center justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center">
                  <BookOpen className="text-white" size={32} />
                </div>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3 text-center">Take a Survey</h2>
              <p className="text-gray-600 text-center mb-6">
                Don't have a CV yet? Answer some quick questions about yourself and we'll suggest the perfect career
                path for you.
              </p>
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Personalized career recommendations</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>Learning path tailored to you</span>
                </div>
                <div className="flex items-center gap-2 text-gray-700">
                  <CheckCircle size={20} className="text-green-600" />
                  <span>10 quick questions</span>
                </div>
              </div>
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2">
                Start Survey
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // LAYER 2: CV Upload Form and Results
  if (mode === "cv") {
    const filteredMissingSkills =
      response?.skillGapReport?.missingSkills?.filter((skill: any) => !completedSkills.has(skill.skillName)) || []

    // Results View
    if (response) {
      return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-8">
              <div className="inline-flex items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  CV Analysis Results
                </h1>
              </div>
              <p className="text-gray-600 text-xl">Here's what we found in your CV</p>
            </div>

            <div className="space-y-6">
              {/* Success/Error Message */}
              {error && (
                <div
                  className={`px-4 py-3 rounded-lg ${
                    error.includes("Great job")
                      ? "bg-green-50 border border-green-200 text-green-700"
                      : "bg-red-50 border border-red-200 text-red-700"
                  }`}
                >
                  {error}
                </div>
              )}

              {/* CV Summary */}
              <div className="bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 rounded-lg shadow-xl p-6 border-2">
                <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
                  <FileText className="text-blue-600" size={24} />
                  CV Summary
                </h2>
                <p className="text-base leading-relaxed text-gray-700">{response.cvSummary}</p>
              </div>

              {/* Overall Assessment */}
              {response.assessment && (
                <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-lg shadow-xl p-6 border-2 border-indigo-200">
                  <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
                    <Award className="text-indigo-600" size={24} />
                    Overall Assessment
                  </h2>
                  <p className="text-base leading-relaxed text-gray-700">{response.assessment}</p>
                </div>
              )}

              {/* Strengths and Areas to Improve */}
              <div className="grid md:grid-cols-2 gap-6">
                {/* Strengths */}
                {response.strengths && response.strengths.length > 0 && (
                  <div className="bg-white rounded-lg shadow-xl p-6 border-2">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <Star className="text-emerald-500" size={20} />
                      Your Strengths
                    </h2>
                    <div className="space-y-3">
                      {response.strengths.map((strength: string, index: number) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200"
                        >
                          <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} />
                          <p className="text-sm leading-relaxed">{strength}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Areas to Improve */}
                {response.areasToImprove && response.areasToImprove.length > 0 && (
                  <div className="bg-white rounded-lg shadow-xl p-6 border-2">
                    <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                      <TrendingUp className="text-amber-500" size={20} />
                      Areas to Improve
                    </h2>
                    <div className="space-y-3">
                      {response.areasToImprove.map((area: string, index: number) => (
                        <div
                          key={index}
                          className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200"
                        >
                          <Target className="text-amber-600 shrink-0 mt-0.5" size={20} />
                          <p className="text-sm leading-relaxed">{area}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Enhancement Suggestions */}
              {response.enhancementSuggestions && response.enhancementSuggestions.length > 0 && (
                <div className="bg-white rounded-lg shadow-xl p-6 border-2">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Lightbulb className="text-blue-600" size={20} />
                    Enhancement Suggestions
                  </h2>
                  <div className="space-y-3">
                    {response.enhancementSuggestions.map((suggestion: string, index: number) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200"
                      >
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold text-sm">
                          {index + 1}
                        </div>
                        <p className="text-sm leading-relaxed pt-1">{suggestion}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Recommended Skills */}
              {response.recommendedSkills && response.recommendedSkills.length > 0 && (
                <div className="bg-white rounded-lg shadow-xl p-6 border-2">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Target className="text-purple-600" size={20} />
                    Recommended Skills to Add
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {response.recommendedSkills.map((skill: string, index: number) => (
                      <span
                        key={index}
                        className="bg-purple-100 text-purple-700 border border-purple-300 px-4 py-2 rounded-full text-sm font-semibold"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Skill Gap Report */}
              {response.skillGapReport && (
                <div className="bg-white rounded-lg shadow-xl p-6 border-2">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="text-indigo-600" size={20} />
                    Skill Gap Analysis
                  </h2>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-indigo-50 rounded-lg p-4 text-center border border-indigo-200">
                      <p className="text-gray-600 text-sm mb-2">Skills Covered</p>
                      <p className="text-3xl font-bold text-indigo-600">
                        {response.skillGapReport.coveragePercentage}%
                      </p>
                    </div>
                    <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
                      <p className="text-gray-600 text-sm mb-2">Your Skills</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {response.skillGapReport.studentHasSkills}/{response.skillGapReport.totalRequiredSkills}
                      </p>
                    </div>
                    <div className="bg-orange-50 rounded-lg p-4 text-center border border-orange-200">
                      <p className="text-gray-600 text-sm mb-2">Missing Skills</p>
                      <p className="text-3xl font-bold text-orange-600">{filteredMissingSkills.length}</p>
                    </div>
                  </div>

                  {filteredMissingSkills.length > 0 && (
                    <div>
                      <h3 className="text-lg font-semibold mb-3">
                        Missing Skills {completedSkills.size > 0 && `(${completedSkills.size} completed)`}
                      </h3>
                      <div className="space-y-3 mb-6">
                        {filteredMissingSkills.map((skill: any, i: number) => (
                          <div key={i} className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
                            <div className="flex justify-between items-start gap-4">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <input
                                    type="checkbox"
                                    id={`skill-${i}`}
                                    checked={selectedSkills.has(skill.skillName)}
                                    onChange={() => handleSkillToggle(skill.skillName)}
                                    className="w-5 h-5 rounded border-gray-300 text-indigo-600 cursor-pointer"
                                  />
                                  <label htmlFor={`skill-${i}`} className="flex-1 cursor-pointer">
                                    <p className="font-semibold text-gray-900">{skill.skillName}</p>
                                  </label>
                                </div>
                                <p className="text-sm text-gray-600 ml-8">
                                  Level: <span className="font-semibold capitalize">{skill.skillLevel}</span>
                                </p>
                              </div>
                              {skill.isRequired && (
                                <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded shrink-0">
                                  Required
                                </span>
                              )}
                            </div>
                            {skill.recommendedResources && skill.recommendedResources.length > 0 && (
                              <div className="mt-3 pt-3 border-t ml-8">
                                {skill.recommendedResources.map((resource: any, j: number) => (
                                  <a
                                    key={j}
                                    href={resource.videoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-indigo-600 hover:text-indigo-800 text-sm block mb-1"
                                  >
                                    📚 {resource.title} ({resource.durationMinutes} mins)
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Generate Quiz Button */}
                      <div className="flex gap-3">
                        <button
                          onClick={handleGenerateQuiz}
                          disabled={selectedSkills.size === 0}
                          className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                        >
                          <Brain size={20} />
                          Generate Quiz ({selectedSkills.size} selected)
                        </button>
                        {selectedSkills.size > 0 && (
                          <button
                            onClick={() => setSelectedSkills(new Set())}
                            className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-lg transition"
                          >
                            Clear Selection
                          </button>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Completed Skills Display */}
                  {completedSkills.size > 0 && (
                    <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
                      <h3 className="text-lg font-semibold mb-3 text-green-800 flex items-center gap-2">
                        <CheckCircle2 size={20} />
                        Completed Skills
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {Array.from(completedSkills).map((skillName, i) => (
                          <span
                            key={i}
                            className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-semibold"
                          >
                            ✓ {skillName}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Recommended Courses */}
              {response.recommendedCourses && Object.keys(response.recommendedCourses).length > 0 && (
                <div className="bg-white rounded-lg shadow-xl p-6 border-2">
                  <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="text-blue-600" size={20} />
                    Recommended Courses
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    {Object.entries(response.recommendedCourses).map(([title, link], index) => (
                      <div
                        key={index}
                        className="group hover:shadow-lg transition-all duration-300 border-2 rounded-lg p-4 hover:border-blue-500"
                      >
                        <div className="flex items-start gap-3 mb-3">
                          <div className="text-2xl">🎓</div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-base leading-tight mb-3">{title}</h4>
                            <button
                              onClick={() => window.open(link as string, "_blank")}
                              className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold flex items-center justify-between"
                            >
                              <span>View Course</span>
                              <ExternalLink size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => {
                    setResponse(null)
                    setSelectedSkills(new Set())
                    setCompletedSkills(new Set())
                    setAnalysisProgress(0)
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <RefreshCw size={20} />
                  Analyze Another CV
                </button>
                <button
                  onClick={handleReset}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <ArrowLeft size={20} />
                  Back to Dashboard
                </button>
              </div>
            </div>
          </div>
        </div>
      )
    }

    // Upload Form
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl">
                <FileText className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                CV Analyzer
              </h1>
            </div>
            <p className="text-gray-600 text-xl">Get AI-powered insights to improve your CV</p>
          </div>

          <div className="bg-white rounded-lg shadow-2xl p-8 border-2">
            <div className="flex justify-between items-center mb-6">
              <div>
                <h2 className="text-2xl font-bold mb-2">Upload Your CV</h2>
                <p className="text-gray-600">
                  Upload your CV in PDF format and provide some context for better analysis
                </p>
              </div>
              <button
                onClick={handleReset}
                className="text-indigo-600 hover:text-indigo-800 font-semibold flex items-center gap-2"
              >
                ← Back
              </button>
            </div>

            <div className="space-y-6">
              {/* File Upload */}
              <div>
                <label className="block text-sm font-semibold mb-3">CV File (PDF) *</label>
                <div
                  className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                    file ? "border-green-500 bg-green-50" : "border-gray-300 hover:border-blue-500 bg-gray-50"
                  }`}
                >
                  <input ref={fileInputRef} type="file" accept=".pdf" onChange={handleFileChange} className="hidden" />
                  {file ? (
                    <div className="space-y-3">
                      <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
                      <p className="font-semibold text-lg">{file.name}</p>
                      <p className="text-sm text-gray-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm"
                      >
                        Change File
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                      <p className="font-semibold text-lg mb-1">Drop your CV here or click to browse</p>
                      <p className="text-sm text-gray-600">PDF files only, max 10MB</p>
                      <button
                        onClick={() => fileInputRef.current?.click()}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
                      >
                        Select File
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Track Selection */}
              <div>
                <label className="block text-sm font-semibold mb-2">Track *</label>
                <select
                  value={trackId}
                  onChange={(e) => setTrackId(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 bg-white cursor-pointer"
                >
                  <option value="">Select a track...</option>
                  <option value="4">Front-End & Cross-Platform Development</option>
                  <option value="5">MEARN Stack</option>
                </select>
              </div>

              {/* Goals */}
              <div>
                <label className="block text-sm font-semibold mb-2">Career Goals (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Become a senior software engineer..."
                  value={goals}
                  onChange={(e) => setGoals(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Target Role */}
              <div>
                <label className="block text-sm font-semibold mb-2">Target Role (Optional)</label>
                <input
                  type="text"
                  placeholder="e.g., Full Stack Developer..."
                  value={targetRole}
                  onChange={(e) => setTargetRole(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">{error}</div>
              )}

              {/* Submit Button with Progress */}
              {!loading ? (
                <button
                  onClick={handleSubmit}
                  disabled={!file || !trackId}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
                >
                  <Sparkles size={20} />
                  Analyze CV
                </button>
              ) : (
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center animate-pulse">
                      <Sparkles className="w-8 h-8 text-white" />
                    </div>
                    <p className="text-lg font-semibold mb-2">Analyzing Your CV...</p>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div
                      className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all"
                      style={{ width: `${analysisProgress}%` }}
                    />
                  </div>
                  <p className="text-center text-sm font-medium text-blue-600">{analysisProgress}% Complete</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}
