// "use client"

// import { FileText } from "lucide-react";

// import { useState, useRef } from "react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
// import { Input } from "@/components/ui/input"
// import { Label } from "@/components/ui/label"
// import { Progress } from "@/components/ui/progress"
// import { Badge } from "@/components/ui/badge"
// import {
//   FileText,
//   Upload,
//   Sparkles,
//   CheckCircle2,
//   AlertCircle,
//   TrendingUp,
//   Target,
//   BookOpen,
//   Star,
//   ArrowLeft,
//   ExternalLink,
//   Lightbulb,
//   Award,
//   RefreshCw
// } from "lucide-react"

// interface CVAnalysisResult {
//   cvSummary: string
//   strengths: string[]
//   areasToImprove: string[]
//   enhancementSuggestions: string[]
//   recommendedSkills: string[]
//   recommendedCourses: Record<string, string>
//   assessment: string
// }

// export default function CVAnalyzer() {
//   const [file, setFile] = useState<File | null>(null)
//   const [goals, setGoals] = useState("")
//   const [targetRole, setTargetRole] = useState("")
//   const [isAnalyzing, setIsAnalyzing] = useState(false)
//   const [analysisProgress, setAnalysisProgress] = useState(0)
//   const [result, setResult] = useState<CVAnalysisResult | null>(null)
//   const [error, setError] = useState("")
//   const fileInputRef = useRef<HTMLInputElement>(null)

//   const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const selectedFile = e.target.files?.[0]
//     if (selectedFile) {
//       if (selectedFile.type === "application/pdf" || selectedFile.name.endsWith(".pdf")) {
//         setFile(selectedFile)
//         setError("")
//       } else {
//         setError("Please upload a PDF file")
//         setFile(null)
//       }
//     }
//   }

//   const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//     const droppedFile = e.dataTransfer.files[0]
//     if (droppedFile) {
//       if (droppedFile.type === "application/pdf" || droppedFile.name.endsWith(".pdf")) {
//         setFile(droppedFile)
//         setError("")
//       } else {
//         setError("Please upload a PDF file")
//       }
//     }
//   }

//   const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault()
//   }

//   const analyzeCV = async () => {
//     if (!file) {
//       setError("Please upload a CV file")
//       return
//     }

//     setIsAnalyzing(true)
//     setError("")
//     setAnalysisProgress(0)

//     const progressInterval = setInterval(() => {
//       setAnalysisProgress((prev) => Math.min(prev + 10, 90))
//     }, 500)

//     try {
//       const authToken = typeof window !== 'undefined' ? localStorage.getItem("authToken") : null

//       if (!authToken) {
//         throw new Error("Authentication required. Please log in.")
//       }

//       const formData = new FormData()
//       formData.append("file", file)
//       formData.append("goals", goals)
//       formData.append("targetRole", targetRole)

//       const response = await fetch("https://personalai.runasp.net/api/Career/analyze-cv", {
//         method: "POST",
//         headers: {
//           "accept": "application/json",
//           "Authorization": `Bearer ${authToken}`
//         },
//         body: formData
//       })

//       if (response.status === 401) {
//         throw new Error("Unauthorized. Please log in again.")
//       }

//       if (!response.ok) {
//         throw new Error(`HTTP error! status: ${response.status}`)
//       }

//       const data = await response.json()
//       clearInterval(progressInterval)
//       setResult(data)
//       setAnalysisProgress(100)
//     } catch (err) {
//       clearInterval(progressInterval)
//       console.error("Error analyzing CV:", err)
//       setError(err instanceof Error ? err.message : "Failed to analyze CV. Please try again.")
//       setAnalysisProgress(100)
//     } finally {
//       setIsAnalyzing(false)
//     }
//   }

//   const resetForm = () => {
//     setFile(null)
//     setGoals("")
//     setTargetRole("")
//     setResult(null)
//     setError("")
//     setAnalysisProgress(0)
//     if (fileInputRef.current) {
//       fileInputRef.current.value = ""
//     }
//   }

//   // Upload Form
//   if (!result) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4 md:p-6 lg:p-8">
//         <div className="max-w-4xl mx-auto">
//           {/* Header */}
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center gap-3 mb-4">
//               <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl">
//                 <FileText className="w-8 h-8 text-white" />
//               </div>
//               <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                 CV Analyzer
//               </h1>
//             </div>
//             <p className="text-slate-600 dark:text-slate-400 text-xl">
//               Get AI-powered insights to improve your CV
//             </p>
//           </div>

//           {/* Back Button */}
//           <div className="mb-6">
//             <Button
//               onClick={() => window.location.href = "/analysis"}
//               variant="ghost"
//               className="gap-2"
//             >
//               <ArrowLeft className="w-4 h-4" />
//               Back to Analysis
//             </Button>
//           </div>

//           {/* Upload Card */}
//           <Card className="border-2 shadow-2xl backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
//             <CardHeader>
//               <CardTitle className="text-2xl">Upload Your CV</CardTitle>
//               <CardDescription className="text-base">
//                 Upload your CV in PDF format and provide some context for better analysis
//               </CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-6">
//               {/* File Upload */}
//               <div>
//                 <Label htmlFor="cv-upload" className="text-base mb-3 block">
//                   CV File (PDF) *
//                 </Label>
//                 <div
//                   onDrop={handleDrop}
//                   onDragOver={handleDragOver}
//                   className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
//                     file
//                       ? "border-green-500 bg-green-500/10"
//                       : "border-slate-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 bg-slate-50 dark:bg-slate-800/50"
//                   }`}
//                 >
//                   <input
//                     ref={fileInputRef}
//                     id="cv-upload"
//                     type="file"
//                     accept=".pdf"
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   {file ? (
//                     <div className="space-y-3">
//                       <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
//                       <p className="font-semibold text-lg">{file.name}</p>
//                       <p className="text-sm text-slate-600 dark:text-slate-400">
//                         {(file.size / 1024 / 1024).toFixed(2)} MB
//                       </p>
//                       <Button
//                         onClick={() => fileInputRef.current?.click()}
//                         variant="outline"
//                         size="sm"
//                       >
//                         Change File
//                       </Button>
//                     </div>
//                   ) : (
//                     <div className="space-y-3">
//                       <Upload className="w-12 h-12 text-slate-400 mx-auto" />
//                       <div>
//                         <p className="font-semibold text-lg mb-1">
//                           Drop your CV here or click to browse
//                         </p>
//                         <p className="text-sm text-slate-600 dark:text-slate-400">
//                           PDF files only, max 10MB
//                         </p>
//                       </div>
//                       <Button
//                         onClick={() => fileInputRef.current?.click()}
//                         variant="outline"
//                       >
//                         Select File
//                       </Button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               {/* Goals Input */}
//               <div>
//                 <Label htmlFor="goals" className="text-base">
//                   Your Career Goals (Optional)
//                 </Label>
//                 <Input
//                   id="goals"
//                   placeholder="e.g., Become a senior software engineer, transition to management..."
//                   value={goals}
//                   onChange={(e) => setGoals(e.target.value)}
//                   className="mt-2"
//                 />
//               </div>

//               {/* Target Role Input */}
//               <div>
//                 <Label htmlFor="targetRole" className="text-base">
//                   Target Role (Optional)
//                 </Label>
//                 <Input
//                   id="targetRole"
//                   placeholder="e.g., Full Stack Developer, Data Scientist, Product Manager..."
//                   value={targetRole}
//                   onChange={(e) => setTargetRole(e.target.value)}
//                   className="mt-2"
//                 />
//               </div>

//               {/* Error Message */}
//               {error && (
//                 <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/30 rounded-lg">
//                   <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 shrink-0" />
//                   <p className="text-sm text-red-900 dark:text-red-200">{error}</p>
//                 </div>
//               )}

//               {/* Analyze Button */}
//               {!isAnalyzing ? (
//                 <Button
//                   onClick={analyzeCV}
//                   disabled={!file}
//                   className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white text-lg py-6"
//                 >
//                   <Sparkles className="w-5 h-5 mr-2" />
//                   Analyze CV
//                 </Button>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="text-center">
//                     <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center animate-pulse">
//                       <Sparkles className="w-8 h-8 text-white" />
//                     </div>
//                     <p className="text-lg font-semibold mb-2">Analyzing Your CV...</p>
//                     <p className="text-sm text-slate-600 dark:text-slate-400">
//                       AI is reviewing your qualifications and experience
//                     </p>
//                   </div>
//                   <Progress value={analysisProgress} className="h-3" />
//                   <p className="text-center text-sm font-medium text-blue-600">
//                     {analysisProgress}% Complete
//                   </p>
//                 </div>
//               )}
//             </CardContent>
//           </Card>
//         </div>
//       </div>
//     )
//   }

//   // Results View
//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 p-4 md:p-6 lg:p-8">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center gap-3 mb-4">
//             <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl">
//               <Award className="w-8 h-8 text-white" />
//             </div>
//             <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
//               CV Analysis Results
//             </h1>
//           </div>
//           <p className="text-slate-600 dark:text-slate-400 text-xl">
//             Here's what we found in your CV
//           </p>
//         </div>

//         <div className="space-y-6">
//           {/* CV Summary */}
//           <Card className="border-2 shadow-xl backdrop-blur-sm bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-2xl">
//                 <FileText className="w-6 h-6 text-blue-600" />
//                 CV Summary
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
//                 {result.cvSummary}
//               </p>
//             </CardContent>
//           </Card>

//           {/* Strengths and Areas to Improve */}
//           <div className="grid md:grid-cols-2 gap-6">
//             <Card className="border-2 shadow-xl backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <Star className="w-5 h-5 text-emerald-500" />
//                   Your Strengths
//                 </CardTitle>
//                 <CardDescription>What stands out in your CV</CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-3">
//                 {result.strengths.map((strength, index) => (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20"
//                   >
//                     <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
//                     <p className="text-sm leading-relaxed">{strength}</p>
//                   </div>
//                 ))}
//               </CardContent>
//             </Card>

//             <Card className="border-2 shadow-xl backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
//               <CardHeader>
//                 <CardTitle className="flex items-center gap-2">
//                   <TrendingUp className="w-5 h-5 text-amber-500" />
//                   Areas to Improve
//                 </CardTitle>
//                 <CardDescription>Opportunities for enhancement</CardDescription>
//               </CardHeader>
//               <CardContent className="space-y-3">
//                 {result.areasToImprove.map((area, index) => (
//                   <div
//                     key={index}
//                     className="flex items-start gap-3 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20"
//                   >
//                     <Target className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
//                     <p className="text-sm leading-relaxed">{area}</p>
//                   </div>
//                 ))}
//               </CardContent>
//             </Card>
//           </div>

//           {/* Enhancement Suggestions */}
//           <Card className="border-2 shadow-xl backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Lightbulb className="w-5 h-5 text-blue-600" />
//                 Enhancement Suggestions
//               </CardTitle>
//               <CardDescription>Actionable steps to improve your CV</CardDescription>
//             </CardHeader>
//             <CardContent className="space-y-3">
//               {result.enhancementSuggestions.map((suggestion, index) => (
//                 <div
//                   key={index}
//                   className="flex items-start gap-3 p-4 rounded-lg bg-blue-500/10 border border-blue-500/20"
//                 >
//                   <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold">
//                     {index + 1}
//                   </div>
//                   <p className="text-sm leading-relaxed pt-1">{suggestion}</p>
//                 </div>
//               ))}
//             </CardContent>
//           </Card>

//           {/* Recommended Skills */}
//           <Card className="border-2 shadow-xl backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <Target className="w-5 h-5 text-purple-600" />
//                 Recommended Skills to Add
//               </CardTitle>
//               <CardDescription>Skills that would strengthen your profile</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="flex flex-wrap gap-2">
//                 {result.recommendedSkills.map((skill, index) => (
//                   <Badge
//                     key={index}
//                     className="bg-purple-500/20 text-purple-700 dark:text-purple-300 border-purple-500/30 px-4 py-2 text-sm"
//                   >
//                     {skill}
//                   </Badge>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Recommended Courses */}
//           <Card className="border-2 shadow-xl backdrop-blur-sm bg-white/95 dark:bg-slate-900/95">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2">
//                 <BookOpen className="w-5 h-5 text-blue-600" />
//                 Recommended Courses
//               </CardTitle>
//               <CardDescription>Learning resources to boost your skills</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <div className="grid md:grid-cols-2 gap-4">
//                 {Object.entries(result.recommendedCourses).map(([title, link], index) => (
//                   <Card
//                     key={index}
//                     className="group hover:shadow-lg transition-all duration-300 border-2 hover:border-blue-500/50"
//                   >
//                     <CardContent className="pt-6">
//                       <div className="flex items-start gap-3 mb-3">
//                         <div className="text-2xl">🎓</div>
//                         <div className="flex-1">
//                           <h4 className="font-semibold text-base leading-tight mb-3">
//                             {title}
//                           </h4>
//                           <Button
//                             variant="ghost"
//                             size="sm"
//                             className="w-full justify-between group-hover:bg-blue-500/10"
//                             onClick={() => window.open(link, "_blank")}
//                           >
//                             <span>View Course</span>
//                             <ExternalLink className="w-4 h-4" />
//                           </Button>
//                         </div>
//                       </div>
//                     </CardContent>
//                   </Card>
//                 ))}
//               </div>
//             </CardContent>
//           </Card>

//           {/* Overall Assessment */}
//           <Card className="border-2 shadow-xl backdrop-blur-sm bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border-indigo-500/20">
//             <CardHeader>
//               <CardTitle className="flex items-center gap-2 text-2xl">
//                 <Award className="w-6 h-6 text-indigo-600" />
//                 Overall Assessment
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
//                 {result.assessment}
//               </p>
//             </CardContent>
//           </Card>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <Button
//               onClick={resetForm}
//               size="lg"
//               variant="outline"
//               className="flex-1"
//             >
//               <RefreshCw className="w-5 h-5 mr-2" />
//               Analyze Another CV
//             </Button>
//             <Button
//               onClick={() => window.location.href = "/analysis"}
//               size="lg"
//               className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white"
//             >
//               <ArrowLeft className="w-5 h-5 mr-2" />
//               Back to Analysis
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

////////////////////////
// export default function CVAnalyzer() {
//   const [file, setFile] = useState(null);
//   const [goals, setGoals] = useState('');
//   const [targetRole, setTargetRole] = useState('');
//   const [trackId, setTrackId] = useState('');
//   const [isAnalyzing, setIsAnalyzing] = useState(false);
//   const [analysisProgress, setAnalysisProgress] = useState(0);
//   const [result, setResult] = useState(null);
//   const [error, setError] = useState('');
//   const [selectedSkills, setSelectedSkills] = useState(new Set());
//   const [showQuiz, setShowQuiz] = useState(false);
//   const [completedSkills, setCompletedSkills] = useState(new Set());
//   const fileInputRef = useRef(null);

//   const handleFileChange = (e) => {
//     const selectedFile = e.target.files?.[0];
//     if (selectedFile) {
//       if (selectedFile.type === 'application/pdf' || selectedFile.name.endsWith('.pdf')) {
//         setFile(selectedFile);
//         setError('');
//       } else {
//         setError('Please upload a PDF file');
//         setFile(null);
//       }
//     }
//   };

//   const analyzeCV = async () => {
//     if (!file) {
//       setError('Please upload a CV file');
//       return;
//     }

//     if (!trackId) {
//       setError('Please select a track');
//       return;
//     }

//     setIsAnalyzing(true);
//     setError('');
//     setAnalysisProgress(0);

//     const progressInterval = setInterval(() => {
//       setAnalysisProgress((prev) => Math.min(prev + 10, 90));
//     }, 500);

//     try {
//       const authToken = getAuthToken();
//       if (!authToken) throw new Error('Authentication required. Please log in.');

//       const formData = new FormData();
//       formData.append('file', file);
//       if (goals) formData.append('goals', goals);
//       if (targetRole) formData.append('targetRole', targetRole);
//       formData.append('trackId', parseInt(trackId));

//       const response = await fetch(`${API_BASE_URL}/api/Career/analyze-cv`, {
//         method: 'POST',
//         headers: {
//           'accept': 'application/json',
//           'Authorization': `Bearer ${authToken}`
//         },
//         body: formData
//       });

//       if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

//       const data = await response.json();
//       clearInterval(progressInterval);
//       setResult(data);
//       setAnalysisProgress(100);
//     } catch (err) {
//       clearInterval(progressInterval);
//       console.error('Error analyzing CV:', err);
//       setError(err instanceof Error ? err.message : 'Failed to analyze CV. Please try again.');
//     } finally {
//       setIsAnalyzing(false);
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
//       setTimeout(() => setError(''), 3000);
//       return;
//     }
//     setError(''); // Clear any errors
//     setShowQuiz(true); // This should show the quiz in the SAME component
//   };

//   const handleQuizComplete = (completedSkillNames) => {
//     // Mark skills as completed
//     setCompletedSkills(new Set([...completedSkills, ...completedSkillNames]));
//     setShowQuiz(false);
//     setSelectedSkills(new Set());
//     setError('');
    
//     // Show success message
//     const successMsg = `Great job! You've completed the quiz for: ${completedSkillNames.join(', ')}. These skills have been marked as completed.`;
//     setError(successMsg);
//     setTimeout(() => setError(''), 5000);
//   };

//   const resetForm = () => {
//     setFile(null);
//     setGoals('');
//     setTargetRole('');
//     setTrackId('');
//     setResult(null);
//     setError('');
//     setAnalysisProgress(0);
//     setSelectedSkills(new Set());
//     setCompletedSkills(new Set());
//     setShowQuiz(false);
//     if (fileInputRef.current) fileInputRef.current.value = '';
//   };

//   // Show Quiz View
//   if (showQuiz && result) {
//     return (
//       <QuizComponent
//         selectedSkills={Array.from(selectedSkills)}
//         skillsData={result.skillGapReport?.missingSkills || []}
//         onComplete={handleQuizComplete}
//         cvDocumentId={result.cvDocumentId}
//       />
//     );
//   }

//   // Upload Form
//   if (!result) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
//         <div className="max-w-4xl mx-auto">
//           <div className="text-center mb-8">
//             <div className="inline-flex items-center gap-3 mb-4">
//               <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl">
//                 <FileText className="w-8 h-8 text-white" />
//               </div>
//               <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
//                 CV Analyzer
//               </h1>
//             </div>
//             <p className="text-gray-600 text-xl">Get AI-powered insights to improve your CV</p>
//           </div>

//           <div className="bg-white rounded-lg shadow-2xl p-8 border-2">
//             <h2 className="text-2xl font-bold mb-2">Upload Your CVVVVV</h2>
//             <p className="text-gray-600 mb-6">Upload your CV in PDF format and provide some context for better analysis</p>

//             <div className="space-y-6">
//               <div>
//                 <label className="block text-sm font-semibold mb-3">CV File (PDF) *</label>
//                 <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
//                   file ? 'border-green-500 bg-green-50' : 'border-gray-300 hover:border-blue-500 bg-gray-50'
//                 }`}>
//                   <input
//                     ref={fileInputRef}
//                     type="file"
//                     accept=".pdf"
//                     onChange={handleFileChange}
//                     className="hidden"
//                   />
//                   {file ? (
//                     <div className="space-y-3">
//                       <CheckCircle2 className="w-12 h-12 text-green-600 mx-auto" />
//                       <p className="font-semibold text-lg">{file.name}</p>
//                       <p className="text-sm text-gray-600">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
//                       <button
//                         onClick={() => fileInputRef.current?.click()}
//                         className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg text-sm"
//                       >
//                         Change File
//                       </button>
//                     </div>
//                   ) : (
//                     <div className="space-y-3">
//                       <Upload className="w-12 h-12 text-gray-400 mx-auto" />
//                       <p className="font-semibold text-lg mb-1">Drop your CV here or click to browse</p>
//                       <p className="text-sm text-gray-600">PDF files only, max 10MB</p>
//                       <button
//                         onClick={() => fileInputRef.current?.click()}
//                         className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg"
//                       >
//                         Select File
//                       </button>
//                     </div>
//                   )}
//                 </div>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-2">Track *</label>
//                 <select
//                   value={trackId}
//                   onChange={(e) => setTrackId(e.target.value)}
//                   className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                 >
//                   <option value="">Select a track...</option>
//                   <option value="4">Front-End & Cross-Platform Development</option>
//                   <option value="5">MEARN Stack</option>
//                 </select>
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-2">Career Goals (Optional)</label>
//                 <input
//                   type="text"
//                   placeholder="e.g., Become a senior software engineer..."
//                   value={goals}
//                   onChange={(e) => setGoals(e.target.value)}
//                   className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                 />
//               </div>

//               <div>
//                 <label className="block text-sm font-semibold mb-2">Target Role (Optional)</label>
//                 <input
//                   type="text"
//                   placeholder="e.g., Full Stack Developer..."
//                   value={targetRole}
//                   onChange={(e) => setTargetRole(e.target.value)}
//                   className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
//                 />
//               </div>

//               {error && (
//                 <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
//                   {error}
//                 </div>
//               )}

//               {!isAnalyzing ? (
//                 <button
//                   onClick={analyzeCV}
//                   disabled={!file || !trackId}
//                   className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-3 rounded-lg transition flex items-center justify-center gap-2"
//                 >
//                   <Sparkles size={20} />
//                   Analyze CV
//                 </button>
//               ) : (
//                 <div className="space-y-4">
//                   <div className="text-center">
//                     <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center animate-pulse">
//                       <Sparkles className="w-8 h-8 text-white" />
//                     </div>
//                     <p className="text-lg font-semibold mb-2">Analyzing Your CV...</p>
//                   </div>
//                   <div className="w-full bg-gray-200 rounded-full h-3">
//                     <div
//                       className="bg-gradient-to-r from-blue-600 to-purple-600 h-3 rounded-full transition-all"
//                       style={{ width: `${analysisProgress}%` }}
//                     />
//                   </div>
//                   <p className="text-center text-sm font-medium text-blue-600">{analysisProgress}% Complete</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   // Results View
//   const filteredMissingSkills = result?.skillGapReport?.missingSkills?.filter(
//     skill => !completedSkills.has(skill.skillName)
//   ) || [];

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-6">
//       <div className="max-w-6xl mx-auto">
//         <div className="text-center mb-8">
//           <div className="inline-flex items-center gap-3 mb-4">
//             <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-2xl">
//               <Award className="w-8 h-8 text-white" />
//             </div>
//             <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
//               CV Analysis Results
//             </h1>
//           </div>
//           <p className="text-gray-600 text-xl">Here's what we found in your CV</p>
//         </div>

//         <div className="space-y-6">
//           {/* Success Message */}
//           {error && (
//             <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg">
//               {error}
//             </div>
//           )}

//           {/* CV Summary */}
//           <div className="bg-gradient-to-br from-blue-500/10 via-indigo-500/10 to-purple-500/10 rounded-lg shadow-xl p-6 border-2">
//             <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
//               <FileText className="text-blue-600" size={24} />
//               CV Summary
//             </h2>
//             <p className="text-base leading-relaxed text-gray-700">{result.cvSummary}</p>
//           </div>

//           {/* Strengths and Areas to Improve */}
//           <div className="grid md:grid-cols-2 gap-6">
//             <div className="bg-white rounded-lg shadow-xl p-6 border-2">
//               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <Star className="text-emerald-500" size={20} />
//                 Your Strengths
//               </h2>
//               <div className="space-y-3">
//                 {result.strengths.map((strength, index) => (
//                   <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-emerald-50 border border-emerald-200">
//                     <CheckCircle2 className="text-emerald-600 shrink-0 mt-0.5" size={20} />
//                     <p className="text-sm leading-relaxed">{strength}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-white rounded-lg shadow-xl p-6 border-2">
//               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <TrendingUp className="text-amber-500" size={20} />
//                 Areas to Improve
//               </h2>
//               <div className="space-y-3">
//                 {result.areasToImprove.map((area, index) => (
//                   <div key={index} className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
//                     <Target className="text-amber-600 shrink-0 mt-0.5" size={20} />
//                     <p className="text-sm leading-relaxed">{area}</p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Enhancement Suggestions */}
//           <div className="bg-white rounded-lg shadow-xl p-6 border-2">
//             <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//               <Lightbulb className="text-blue-600" size={20} />
//               Enhancement Suggestions
//             </h2>
//             <div className="space-y-3">
//               {result.enhancementSuggestions.map((suggestion, index) => (
//                 <div key={index} className="flex items-start gap-3 p-4 rounded-lg bg-blue-50 border border-blue-200">
//                   <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 font-bold text-sm">
//                     {index + 1}
//                   </div>
//                   <p className="text-sm leading-relaxed pt-1">{suggestion}</p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Recommended Skills */}
//           <div className="bg-white rounded-lg shadow-xl p-6 border-2">
//             <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//               <Target className="text-purple-600" size={20} />
//               Recommended Skills to Add
//             </h2>
//             <div className="flex flex-wrap gap-2">
//               {result.recommendedSkills.map((skill, index) => (
//                 <span key={index} className="bg-purple-100 text-purple-700 border border-purple-300 px-4 py-2 rounded-full text-sm font-semibold">
//                   {skill}
//                 </span>
//               ))}
//             </div>
//           </div>

//           {/* Skill Gap Report */}
//           {result.skillGapReport && (
//             <div className="bg-white rounded-lg shadow-xl p-6 border-2">
//               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <BookOpen className="text-indigo-600" size={20} />
//                 Skill Gap Analysis
//               </h2>
              
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
//                 <div className="bg-indigo-50 rounded-lg p-4 text-center border border-indigo-200">
//                   <p className="text-gray-600 text-sm mb-2">Skills Covered</p>
//                   <p className="text-3xl font-bold text-indigo-600">{result.skillGapReport.coveragePercentage}%</p>
//                 </div>
//                 <div className="bg-blue-50 rounded-lg p-4 text-center border border-blue-200">
//                   <p className="text-gray-600 text-sm mb-2">Your Skills</p>
//                   <p className="text-3xl font-bold text-blue-600">
//                     {result.skillGapReport.studentHasSkills}/{result.skillGapReport.totalRequiredSkills}
//                   </p>
//                 </div>
//                 <div className="bg-orange-50 rounded-lg p-4 text-center border border-orange-200">
//                   <p className="text-gray-600 text-sm mb-2">Missing Skills</p>
//                   <p className="text-3xl font-bold text-orange-600">{filteredMissingSkills.length}</p>
//                 </div>
//               </div>

//               {filteredMissingSkills.length > 0 && (
//                 <div>
//                   <h3 className="text-lg font-semibold mb-3">
//                     Missing Skills {completedSkills.size > 0 && `(${completedSkills.size} completed)`}
//                   </h3>
//                   <div className="space-y-3 mb-6">
//                     {filteredMissingSkills.map((skill, i) => (
//                       <div key={i} className="bg-gray-50 border-2 border-gray-200 rounded-lg p-4">
//                         <div className="flex justify-between items-start gap-4">
//                           <div className="flex-1">
//                             <div className="flex items-center gap-3 mb-2">
//                               <input
//                                 type="checkbox"
//                                 id={`skill-${i}`}
//                                 checked={selectedSkills.has(skill.skillName)}
//                                 onChange={() => handleSkillToggle(skill.skillName)}
//                                 className="w-5 h-5 rounded border-gray-300 text-indigo-600 cursor-pointer"
//                               />
//                               <label htmlFor={`skill-${i}`} className="flex-1 cursor-pointer">
//                                 <p className="font-semibold text-gray-900">{skill.skillName}</p>
//                               </label>
//                             </div>
//                             <p className="text-sm text-gray-600 ml-8">
//                               Level: <span className="font-semibold capitalize">{skill.skillLevel}</span>
//                             </p>
//                           </div>
//                           {skill.isRequired && (
//                             <span className="bg-red-100 text-red-800 text-xs px-2 py-1 rounded shrink-0">Required</span>
//                           )}
//                         </div>
//                         {skill.recommendedResources && skill.recommendedResources.length > 0 && (
//                           <div className="mt-3 pt-3 border-t ml-8">
//                             {skill.recommendedResources.map((resource, j) => (
//                               <a
//                                 key={j}
//                                 href={resource.videoUrl}
//                                 target="_blank"
//                                 rel="noopener noreferrer"
//                                 className="text-indigo-600 hover:text-indigo-800 text-sm block mb-1"
//                               >
//                                 📚 {resource.title} ({resource.durationMinutes} mins)
//                               </a>
//                             ))}
//                           </div>
//                         )}
//                       </div>
//                     ))}
//                   </div>

//                   {/* Generate Quiz Button */}
//                   <div className="flex gap-3">
//                     <button
//                       onClick={handleGenerateQuiz}
//                       disabled={selectedSkills.size === 0}
//                       className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
//                     >
//                       <Brain size={20} />
//                       Generate Quiz ({selectedSkills.size} selected)
//                     </button>
//                     {selectedSkills.size > 0 && (
//                       <button
//                         onClick={() => setSelectedSkills(new Set())}
//                         className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-6 rounded-lg transition"
//                       >
//                         Clear Selection
//                       </button>
//                     )}
//                   </div>
//                 </div>
//               )}

//               {/* Completed Skills Display */}
//               {completedSkills.size > 0 && (
//                 <div className="mt-6 p-4 bg-green-50 border-2 border-green-200 rounded-lg">
//                   <h3 className="text-lg font-semibold mb-3 text-green-800 flex items-center gap-2">
//                     <CheckCircle2 size={20} />
//                     Completed Skills
//                   </h3>
//                   <div className="flex flex-wrap gap-2">
//                     {Array.from(completedSkills).map((skillName, i) => (
//                       <span key={i} className="bg-green-200 text-green-800 px-3 py-1 rounded-full text-sm font-semibold">
//                         ✓ {skillName}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Recommended Courses */}
//           {result.recommendedCourses && Object.keys(result.recommendedCourses).length > 0 && (
//             <div className="bg-white rounded-lg shadow-xl p-6 border-2">
//               <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
//                 <BookOpen className="text-blue-600" size={20} />
//                 Recommended Courses
//               </h2>
//               <div className="grid md:grid-cols-2 gap-4">
//                 {Object.entries(result.recommendedCourses).map(([title, link], index) => (
//                   <div key={index} className="group hover:shadow-lg transition-all duration-300 border-2 rounded-lg p-4 hover:border-blue-500">
//                     <div className="flex items-start gap-3 mb-3">
//                       <div className="text-2xl">🎓</div>
//                       <div className="flex-1">
//                         <h4 className="font-semibold text-base leading-tight mb-3">{title}</h4>
//                         <button
//                           onClick={() => window.open(link, '_blank')}
//                           className="w-full bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-semibold flex items-center justify-between"
//                         >
//                           <span>View Course</span>
//                           <ExternalLink size={16} />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}

//           {/* Overall Assessment */}
//           <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-lg shadow-xl p-6 border-2 border-indigo-200">
//             <h2 className="text-2xl font-bold mb-3 flex items-center gap-2">
//               <Award className="text-indigo-600" size={24} />
//               Overall Assessment
//             </h2>
//             <p className="text-base leading-relaxed text-gray-700">{result.assessment}</p>
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row gap-4">
//             <button
//               onClick={resetForm}
//               className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
//             >
//               <RefreshCw size={20} />
//               Analyze Another CV
//             </button>
//             <button
//               onClick={() => window.location.href = '/analysis'}
//               className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-3 px-6 rounded-lg transition flex items-center justify-center gap-2"
//             >
//               <ArrowLeft size={20} />
//               Back to Analysis
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }