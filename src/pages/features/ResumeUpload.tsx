import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, CheckCircle, AlertCircle, ArrowLeft, Download } from "lucide-react";
import { Link } from "react-router-dom";

const ResumeUploadPage = () => {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  // Dummy analysis data
  const analysisData = {
    score: 78,
    keywords: ["JavaScript", "React", "TypeScript", "Node.js", "MongoDB"],
    missingSkills: ["Docker", "AWS", "Kubernetes", "GraphQL"],
    suggestions: [
      "Add more quantifiable achievements",
      "Include specific project outcomes",
      "Mention team leadership experience",
      "Add relevant certifications"
    ],
    sections: {
      contact: { present: true, score: 100 },
      summary: { present: true, score: 85 },
      experience: { present: true, score: 75 },
      education: { present: true, score: 90 },
      skills: { present: true, score: 65 },
      projects: { present: false, score: 0 }
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadedFile(file);
      setIsAnalyzing(true);
      // Simulate analysis delay
      setTimeout(() => {
        setIsAnalyzing(false);
        setAnalysisComplete(true);
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Smart Resume Upload
          </h1>
          <p className="text-muted-foreground mt-2">
            Upload your resume for AI-powered analysis and improvement suggestions
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <Card className="card-hover">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                Upload Resume
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="resume-upload"
                />
                <label htmlFor="resume-upload" className="cursor-pointer">
                  <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">Drop your resume here or click to browse</p>
                  <p className="text-sm text-muted-foreground">Supports PDF, DOC, DOCX files up to 10MB</p>
                </label>
              </div>

              {uploadedFile && (
                <div className="mt-4 p-4 bg-accent rounded-lg">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 mr-2" />
                      <span className="text-sm font-medium">{uploadedFile.name}</span>
                    </div>
                    <Badge variant="secondary">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</Badge>
                  </div>
                </div>
              )}

              {isAnalyzing && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Analyzing resume...</span>
                    <span className="text-sm text-muted-foreground">This may take a few moments</span>
                  </div>
                  <Progress value={65} className="progress-glow" />
                </div>
              )}
            </CardContent>
          </Card>

          {/* Analysis Results */}
          {analysisComplete && (
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Analysis Results</span>
                  <div className="flex items-center">
                    <span className="text-2xl font-bold text-success mr-2">{analysisData.score}/100</span>
                    <Badge variant={analysisData.score >= 80 ? "default" : "secondary"}>
                      {analysisData.score >= 80 ? "Excellent" : analysisData.score >= 60 ? "Good" : "Needs Improvement"}
                    </Badge>
                  </div>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {/* Score Breakdown */}
                  <div>
                    <h4 className="font-medium mb-3">Section Analysis</h4>
                    <div className="space-y-2">
                      {Object.entries(analysisData.sections).map(([section, data]) => (
                        <div key={section} className="flex items-center justify-between">
                          <div className="flex items-center">
                            {data.present ? (
                              <CheckCircle className="w-4 h-4 text-success mr-2" />
                            ) : (
                              <AlertCircle className="w-4 h-4 text-destructive mr-2" />
                            )}
                            <span className="capitalize text-sm">{section}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-medium mr-2">{data.score}%</span>
                            <div className="w-16 h-2 bg-muted rounded-full">
                              <div
                                className="h-full bg-primary rounded-full"
                                style={{ width: `${data.score}%` }}
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Keywords Found */}
                  <div>
                    <h4 className="font-medium mb-3">Keywords Found</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisData.keywords.map((keyword) => (
                        <Badge key={keyword} className="bg-success/10 text-success border-success/20">
                          {keyword}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Missing Skills */}
                  <div>
                    <h4 className="font-medium mb-3">Recommended Skills to Add</h4>
                    <div className="flex flex-wrap gap-2">
                      {analysisData.missingSkills.map((skill) => (
                        <Badge key={skill} variant="outline" className="border-achievement/50 text-achievement">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Improvement Suggestions */}
        {analysisComplete && (
          <Card className="card-hover mt-8">
            <CardHeader>
              <CardTitle>Improvement Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {analysisData.suggestions.map((suggestion, index) => (
                  <div key={index} className="flex items-start space-x-3 p-4 bg-accent/50 rounded-lg">
                    <div className="w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                    <p className="text-sm">{suggestion}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-4 mt-6">
                <Button className="btn-primary">
                  <Download className="w-4 h-4 mr-2" />
                  Download Optimized Resume
                </Button>
                <Button variant="outline">
                  View Detailed Report
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default ResumeUploadPage;