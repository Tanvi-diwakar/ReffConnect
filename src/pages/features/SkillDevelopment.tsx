import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  BookOpen, 
  PlayCircle, 
  CheckCircle, 
  Clock, 
  ArrowLeft, 
  Star,
  Target,
  TrendingUp,
  Award,
  Users,
  Calendar
} from "lucide-react";
import { Link } from "react-router-dom";

const SkillDevelopmentPage = () => {
  const [selectedTrack, setSelectedTrack] = useState("frontend");

  // Dummy learning tracks data
  const learningTracks = {
    frontend: {
      title: "Frontend Development",
      description: "Master modern frontend technologies",
      progress: 65,
      totalCourses: 8,
      completedCourses: 5,
      estimatedTime: "12 weeks",
      difficulty: "Intermediate",
      courses: [
        { id: 1, title: "HTML & CSS Fundamentals", duration: "4 hours", completed: true, rating: 4.8 },
        { id: 2, title: "JavaScript ES6+", duration: "6 hours", completed: true, rating: 4.9 },
        { id: 3, title: "React Basics", duration: "8 hours", completed: true, rating: 4.7 },
        { id: 4, title: "React Hooks & Context", duration: "5 hours", completed: true, rating: 4.8 },
        { id: 5, title: "State Management with Redux", duration: "6 hours", completed: true, rating: 4.6 },
        { id: 6, title: "TypeScript for React", duration: "7 hours", completed: false, current: true, rating: 4.9 },
        { id: 7, title: "Testing with Jest & RTL", duration: "5 hours", completed: false, rating: 4.7 },
        { id: 8, title: "Performance Optimization", duration: "4 hours", completed: false, rating: 4.8 }
      ]
    },
    backend: {
      title: "Backend Development",
      description: "Build scalable server-side applications",
      progress: 30,
      totalCourses: 10,
      completedCourses: 3,
      estimatedTime: "16 weeks",
      difficulty: "Advanced",
      courses: [
        { id: 1, title: "Node.js Fundamentals", duration: "6 hours", completed: true, rating: 4.7 },
        { id: 2, title: "Express.js Framework", duration: "5 hours", completed: true, rating: 4.8 },
        { id: 3, title: "Database Design", duration: "7 hours", completed: true, rating: 4.6 },
        { id: 4, title: "MongoDB & Mongoose", duration: "6 hours", completed: false, current: true, rating: 4.7 },
        { id: 5, title: "RESTful API Design", duration: "5 hours", completed: false, rating: 4.8 },
        { id: 6, title: "Authentication & Security", duration: "8 hours", completed: false, rating: 4.9 },
        { id: 7, title: "GraphQL Basics", duration: "6 hours", completed: false, rating: 4.5 },
        { id: 8, title: "Microservices Architecture", duration: "10 hours", completed: false, rating: 4.7 },
        { id: 9, title: "Docker & Containerization", duration: "7 hours", completed: false, rating: 4.8 },
        { id: 10, title: "Cloud Deployment", duration: "8 hours", completed: false, rating: 4.6 }
      ]
    },
    dataScience: {
      title: "Data Science",
      description: "Analyze data and build ML models",
      progress: 0,
      totalCourses: 12,
      completedCourses: 0,
      estimatedTime: "20 weeks",
      difficulty: "Advanced",
      courses: [
        { id: 1, title: "Python for Data Science", duration: "8 hours", completed: false, rating: 4.8 },
        { id: 2, title: "Statistics & Probability", duration: "10 hours", completed: false, rating: 4.7 },
        { id: 3, title: "Data Manipulation with Pandas", duration: "6 hours", completed: false, rating: 4.9 },
        { id: 4, title: "Data Visualization", duration: "5 hours", completed: false, rating: 4.6 },
        { id: 5, title: "Machine Learning Basics", duration: "12 hours", completed: false, rating: 4.8 },
        { id: 6, title: "Deep Learning with TensorFlow", duration: "15 hours", completed: false, rating: 4.7 }
      ]
    }
  };

  // Dummy milestones data
  const milestones = [
    {
      title: "Complete First Course",
      description: "Finish your first learning module",
      completed: true,
      completedDate: "2024-01-15",
      points: 50
    },
    {
      title: "Consistency Master",
      description: "Study for 7 consecutive days",
      completed: true,
      completedDate: "2024-01-22",
      points: 100
    },
    {
      title: "Frontend Basics",
      description: "Complete HTML, CSS, and JavaScript courses",
      completed: true,
      completedDate: "2024-02-05",
      points: 200
    },
    {
      title: "React Developer",
      description: "Master React fundamentals and hooks",
      completed: false,
      progress: 80,
      points: 300
    },
    {
      title: "Track Completion",
      description: "Complete an entire learning track",
      completed: false,
      progress: 65,
      points: 500
    }
  ];

  const currentTrack = learningTracks[selectedTrack];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Skill Development
          </h1>
          <p className="text-muted-foreground mt-2">
            Personalized learning roadmaps to accelerate your career growth
          </p>
        </div>

        <Tabs defaultValue="roadmap" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="roadmap">Learning Roadmap</TabsTrigger>
            <TabsTrigger value="progress">Progress Tracker</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
          </TabsList>

          {/* Learning Roadmap Tab */}
          <TabsContent value="roadmap" className="space-y-6">
            {/* Track Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Object.entries(learningTracks).map(([key, track]) => (
                <Card 
                  key={key}
                  className={`card-hover cursor-pointer transition-all ${
                    selectedTrack === key ? 'border-primary shadow-lg' : ''
                  }`}
                  onClick={() => setSelectedTrack(key)}
                >
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
                        selectedTrack === key ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                        <BookOpen className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-lg">{track.title}</h3>
                        <p className="text-sm text-muted-foreground">{track.description}</p>
                      </div>
                      <div className="space-y-2">
                        <Progress value={track.progress} className="h-2" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                          <span>{track.completedCourses}/{track.totalCourses} courses</span>
                          <span>{track.progress}% complete</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-center space-x-4 text-xs">
                        <div className="flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {track.estimatedTime}
                        </div>
                        <Badge variant="outline" className="text-xs">
                          {track.difficulty}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Selected Track Details */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>{currentTrack.title} Curriculum</span>
                  <Badge className="bg-primary text-primary-foreground">
                    {currentTrack.progress}% Complete
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {currentTrack.courses.map((course) => (
                    <div 
                      key={course.id}
                      className={`flex items-center space-x-4 p-4 rounded-lg border ${
                        course.completed ? 'bg-success/10 border-success/20' :
                        course.current ? 'bg-primary/10 border-primary/20' :
                        'bg-muted/50 border-muted'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        course.completed ? 'bg-success text-success-foreground' :
                        course.current ? 'bg-primary text-primary-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {course.completed ? (
                          <CheckCircle className="w-5 h-5" />
                        ) : course.current ? (
                          <PlayCircle className="w-5 h-5" />
                        ) : (
                          <BookOpen className="w-5 h-5" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-semibold">{course.title}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <div className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {course.duration}
                          </div>
                          <div className="flex items-center">
                            <Star className="w-3 h-3 mr-1 fill-current text-yellow-500" />
                            {course.rating}
                          </div>
                        </div>
                      </div>
                      
                      <div>
                        {course.completed ? (
                          <Badge className="bg-success text-success-foreground">Completed</Badge>
                        ) : course.current ? (
                          <Button size="sm" className="btn-primary">Continue</Button>
                        ) : (
                          <Button size="sm" variant="outline">Start</Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Progress Tracker Tab */}
          <TabsContent value="progress" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                  <div className="text-2xl font-bold">8</div>
                  <div className="text-sm text-muted-foreground">Courses Completed</div>
                </CardContent>
              </Card>
              
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <Clock className="w-8 h-8 text-success mx-auto mb-2" />
                  <div className="text-2xl font-bold">45h</div>
                  <div className="text-sm text-muted-foreground">Learning Time</div>
                </CardContent>
              </Card>
              
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <Target className="w-8 h-8 text-achievement mx-auto mb-2" />
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-muted-foreground">Skills Acquired</div>
                </CardContent>
              </Card>
              
              <Card className="card-hover">
                <CardContent className="p-6 text-center">
                  <Award className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                  <div className="text-2xl font-bold">5</div>
                  <div className="text-sm text-muted-foreground">Certificates Earned</div>
                </CardContent>
              </Card>
            </div>

            {/* Learning Streak */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 mr-2" />
                  Learning Streak
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="text-3xl font-bold text-achievement">12 days</div>
                    <div className="text-sm text-muted-foreground">Current streak</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl font-semibold">25 days</div>
                    <div className="text-sm text-muted-foreground">Longest streak</div>
                  </div>
                </div>
                
                {/* Weekly Progress */}
                <div className="grid grid-cols-7 gap-2">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                    <div key={day} className="text-center">
                      <div className="text-xs text-muted-foreground mb-1">{day}</div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs ${
                        index < 5 ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                        {index < 5 ? '✓' : '○'}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Study Time Chart */}
            <Card className="card-hover">
              <CardHeader>
                <CardTitle>Weekly Study Time</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { day: 'Monday', hours: 2.5 },
                    { day: 'Tuesday', hours: 1.5 },
                    { day: 'Wednesday', hours: 3 },
                    { day: 'Thursday', hours: 2 },
                    { day: 'Friday', hours: 1 },
                    { day: 'Saturday', hours: 4 },
                    { day: 'Sunday', hours: 2.5 }
                  ].map((data) => (
                    <div key={data.day} className="flex items-center space-x-4">
                      <div className="w-20 text-sm">{data.day}</div>
                      <div className="flex-1">
                        <div className="w-full bg-muted rounded-full h-3">
                          <div
                            className="bg-primary h-3 rounded-full"
                            style={{ width: `${(data.hours / 4) * 100}%` }}
                          />
                        </div>
                      </div>
                      <div className="w-16 text-sm text-right">{data.hours}h</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Milestones Tab */}
          <TabsContent value="milestones">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Award className="w-5 h-5 mr-2" />
                  Learning Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        milestone.completed ? 'bg-success text-success-foreground' : 'bg-muted text-muted-foreground'
                      }`}>
                        {milestone.completed ? (
                          <CheckCircle className="w-6 h-6" />
                        ) : (
                          <Target className="w-6 h-6" />
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-semibold">{milestone.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{milestone.description}</p>
                        
                        {milestone.completed ? (
                          <div className="flex items-center space-x-2">
                            <Badge className="bg-success text-success-foreground">
                              Completed
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(milestone.completedDate).toLocaleDateString()}
                            </span>
                            <Badge variant="outline" className="text-xs">
                              +{milestone.points} XP
                            </Badge>
                          </div>
                        ) : milestone.progress ? (
                          <div className="space-y-2">
                            <Progress value={milestone.progress} className="h-2" />
                            <div className="flex justify-between text-xs">
                              <span className="text-muted-foreground">{milestone.progress}% complete</span>
                              <span className="text-muted-foreground">+{milestone.points} XP</span>
                            </div>
                          </div>
                        ) : (
                          <Badge variant="outline">Locked</Badge>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default SkillDevelopmentPage;