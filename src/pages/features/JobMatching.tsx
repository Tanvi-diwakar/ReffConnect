import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Search, 
  MapPin, 
  Building, 
  Clock, 
  Star, 
  ArrowLeft, 
  Filter,
  Heart,
  ExternalLink,
  DollarSign
} from "lucide-react";
import { Link } from "react-router-dom";

const JobMatchingPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedJobType, setSelectedJobType] = useState("");

  // Dummy job data
  const jobs = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "Tech Innovators Inc",
      location: "San Francisco, CA",
      type: "Full-time",
      experience: "Senior",
      salary: "$120k - $150k",
      matchScore: 95,
      description: "Build amazing user experiences with React and TypeScript",
      skills: ["React", "TypeScript", "JavaScript", "CSS", "Node.js"],
      posted: "2 days ago",
      applicants: 47,
      isBookmarked: false
    },
    {
      id: 2,
      title: "Full Stack Developer",
      company: "StartupXYZ",
      location: "Remote",
      type: "Full-time",
      experience: "Mid-level",
      salary: "$90k - $120k",
      matchScore: 88,
      description: "Join our growing team to build scalable web applications",
      skills: ["React", "Node.js", "MongoDB", "Express", "AWS"],
      posted: "1 week ago",
      applicants: 23,
      isBookmarked: true
    },
    {
      id: 3,
      title: "React Developer",
      company: "Digital Solutions Ltd",
      location: "New York, NY",
      type: "Contract",
      experience: "Mid-level",
      salary: "$80 - $100/hr",
      matchScore: 82,
      description: "Work on cutting-edge React applications for enterprise clients",
      skills: ["React", "Redux", "JavaScript", "HTML", "CSS"],
      posted: "3 days ago",
      applicants: 31,
      isBookmarked: false
    },
    {
      id: 4,
      title: "Junior Software Engineer",
      company: "Growth Corp",
      location: "Austin, TX",
      type: "Full-time",
      experience: "Entry-level",
      salary: "$65k - $80k",
      matchScore: 75,
      description: "Perfect opportunity for new graduates to grow their skills",
      skills: ["JavaScript", "Python", "Git", "HTML", "CSS"],
      posted: "5 days ago",
      applicants: 89,
      isBookmarked: false
    }
  ];

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = !selectedLocation || job.location.includes(selectedLocation);
    const matchesExperience = !selectedExperience || job.experience === selectedExperience;
    const matchesJobType = !selectedJobType || job.type === selectedJobType;
    
    return matchesSearch && matchesLocation && matchesExperience && matchesJobType;
  });

  const getMatchColor = (score: number) => {
    if (score >= 90) return "text-success";
    if (score >= 80) return "text-achievement";
    return "text-muted-foreground";
  };

  const getMatchBadge = (score: number) => {
    if (score >= 90) return "Excellent Match";
    if (score >= 80) return "Good Match";
    return "Fair Match";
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
            Intelligent Job Matching
          </h1>
          <p className="text-muted-foreground mt-2">
            Find your perfect job match with AI-powered recommendations
          </p>
        </div>

        {/* Filters */}
        <Card className="card-hover mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Filter className="w-5 h-5 mr-2" />
              Search & Filters
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-3 text-muted-foreground" />
                <Input
                  placeholder="Search jobs or companies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
              
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Locations</SelectItem>
                  <SelectItem value="San Francisco">San Francisco, CA</SelectItem>
                  <SelectItem value="Remote">Remote</SelectItem>
                  <SelectItem value="New York">New York, NY</SelectItem>
                  <SelectItem value="Austin">Austin, TX</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedExperience} onValueChange={setSelectedExperience}>
                <SelectTrigger>
                  <SelectValue placeholder="Experience Level" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Levels</SelectItem>
                  <SelectItem value="Entry-level">Entry Level</SelectItem>
                  <SelectItem value="Mid-level">Mid Level</SelectItem>
                  <SelectItem value="Senior">Senior</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedJobType} onValueChange={setSelectedJobType}>
                <SelectTrigger>
                  <SelectValue placeholder="Job Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">All Types</SelectItem>
                  <SelectItem value="Full-time">Full-time</SelectItem>
                  <SelectItem value="Part-time">Part-time</SelectItem>
                  <SelectItem value="Contract">Contract</SelectItem>
                  <SelectItem value="Internship">Internship</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Job Results */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              {filteredJobs.length} Jobs Found
            </h2>
            <Badge variant="secondary" className="px-3 py-1">
              Sorted by Match Score
            </Badge>
          </div>

          {filteredJobs.map((job) => (
            <Card key={job.id} className="card-hover border-l-4 border-l-primary">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="text-xl font-semibold text-foreground hover:text-primary cursor-pointer">
                          {job.title}
                        </h3>
                        <div className="flex items-center space-x-4 text-muted-foreground mt-1">
                          <div className="flex items-center">
                            <Building className="w-4 h-4 mr-1" />
                            {job.company}
                          </div>
                          <div className="flex items-center">
                            <MapPin className="w-4 h-4 mr-1" />
                            {job.location}
                          </div>
                          <div className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            {job.posted}
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <Heart className={`w-4 h-4 ${job.isBookmarked ? 'fill-current text-destructive' : ''}`} />
                      </Button>
                    </div>

                    <p className="text-muted-foreground mb-4">{job.description}</p>

                    <div className="flex flex-wrap gap-2 mb-4">
                      {job.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                      <div className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {job.salary}
                      </div>
                      <span>{job.type}</span>
                      <span>{job.experience}</span>
                      <span>{job.applicants} applicants</span>
                    </div>
                  </div>

                  <div className="lg:text-right space-y-3">
                    <div className="text-center lg:text-right">
                      <div className={`text-2xl font-bold ${getMatchColor(job.matchScore)}`}>
                        {job.matchScore}%
                      </div>
                      <Badge variant={job.matchScore >= 90 ? "default" : "secondary"} className="text-xs">
                        <Star className="w-3 h-3 mr-1" />
                        {getMatchBadge(job.matchScore)}
                      </Badge>
                    </div>

                    <div className="flex flex-col space-y-2">
                      <Button className="btn-primary">
                        Apply Now
                      </Button>
                      <Button variant="outline" size="sm">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredJobs.length === 0 && (
          <Card className="text-center py-12">
            <CardContent>
              <Search className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium mb-2">No jobs found</h3>
              <p className="text-muted-foreground">
                Try adjusting your search criteria or filters
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default JobMatchingPage;