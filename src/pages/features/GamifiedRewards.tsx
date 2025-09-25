import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Award, 
  Trophy, 
  Star, 
  Target, 
  ArrowLeft, 
  Crown, 
  Medal,
  Gift,
  TrendingUp,
  Users,
  Zap
} from "lucide-react";
import { Link } from "react-router-dom";

const GamifiedRewardsPage = () => {
  const [currentLevel] = useState(7);
  const [currentXP] = useState(3450);
  const [nextLevelXP] = useState(4000);

  // Dummy achievements data
  const achievements = [
    {
      id: 1,
      title: "First Application",
      description: "Submit your first job application",
      icon: Target,
      points: 100,
      earned: true,
      earnedDate: "2024-01-15",
      category: "Getting Started"
    },
    {
      id: 2,
      title: "Profile Perfectionist",
      description: "Complete 100% of your profile",
      icon: Star,
      points: 150,
      earned: true,
      earnedDate: "2024-01-20",
      category: "Profile"
    },
    {
      id: 3,
      title: "Job Hunter",
      description: "Apply to 10 jobs",
      icon: Award,
      points: 250,
      earned: true,
      earnedDate: "2024-02-01",
      category: "Applications"
    },
    {
      id: 4,
      title: "Interview Ace",
      description: "Complete 5 interviews",
      icon: Trophy,
      points: 300,
      earned: false,
      progress: 3,
      total: 5,
      category: "Interviews"
    },
    {
      id: 5,
      title: "Skill Master",
      description: "Complete 3 skill courses",
      icon: Crown,
      points: 400,
      earned: false,
      progress: 1,
      total: 3,
      category: "Learning"
    },
    {
      id: 6,
      title: "Network Builder",
      description: "Connect with 20 alumni",
      icon: Users,
      points: 200,
      earned: false,
      progress: 8,
      total: 20,
      category: "Networking"
    }
  ];

  // Dummy leaderboard data
  const leaderboard = [
    { rank: 1, name: "Alex Chen", points: 8500, level: 12, avatar: "AC" },
    { rank: 2, name: "Sarah Johnson", points: 7200, level: 11, avatar: "SJ" },
    { rank: 3, name: "Mike Rodriguez", points: 6800, level: 10, avatar: "MR" },
    { rank: 4, name: "Emily Davis", points: 5900, level: 9, avatar: "ED" },
    { rank: 5, name: "You", points: 3450, level: 7, avatar: "YU", isCurrentUser: true },
    { rank: 6, name: "John Smith", points: 3200, level: 7, avatar: "JS" },
    { rank: 7, name: "Lisa Wang", points: 2800, level: 6, avatar: "LW" }
  ];

  // Dummy milestones data
  const milestones = [
    { title: "Career Explorer", level: 1, points: 500, completed: true },
    { title: "Application Master", level: 3, points: 1500, completed: true },
    { title: "Interview Pro", level: 5, points: 2500, completed: true },
    { title: "Skill Specialist", level: 7, points: 4000, completed: false, current: true },
    { title: "Network Champion", level: 10, points: 6000, completed: false },
    { title: "Career Guru", level: 15, points: 10000, completed: false }
  ];

  const earnedAchievements = achievements.filter(a => a.earned);
  const availableAchievements = achievements.filter(a => !a.earned);

  const progressPercentage = (currentXP / nextLevelXP) * 100;

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Gamified Rewards
          </h1>
          <p className="text-muted-foreground mt-2">
            Track your progress, earn badges, and climb the leaderboard
          </p>
        </div>

        {/* Level Progress */}
        <Card className="card-hover mb-8 bg-gradient-primary text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                  <Crown className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold">Level {currentLevel}</h2>
                  <p className="text-white/80">Career Specialist</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-3xl font-bold">{currentXP.toLocaleString()}</div>
                <div className="text-white/80">Total Points</div>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-white/80">
                <span>Progress to Level {currentLevel + 1}</span>
                <span>{currentXP} / {nextLevelXP} XP</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-3">
                <div
                  className="bg-white h-3 rounded-full transition-all duration-500"
                  style={{ width: `${progressPercentage}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="achievements" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          {/* Achievements Tab */}
          <TabsContent value="achievements" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Earned Achievements */}
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Trophy className="w-5 h-5 mr-2 text-achievement" />
                    Earned Achievements ({earnedAchievements.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {earnedAchievements.map((achievement) => {
                    const IconComponent = achievement.icon;
                    return (
                      <div key={achievement.id} className="flex items-center space-x-4 p-3 bg-success/10 rounded-lg border border-success/20">
                        <div className="w-12 h-12 bg-success/20 rounded-full flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-success" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              +{achievement.points} XP
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              Earned {new Date(achievement.earnedDate).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>

              {/* Available Achievements */}
              <Card className="card-hover">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Target className="w-5 h-5 mr-2 text-primary" />
                    Available Achievements ({availableAchievements.length})
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {availableAchievements.map((achievement) => {
                    const IconComponent = achievement.icon;
                    return (
                      <div key={achievement.id} className="flex items-center space-x-4 p-3 bg-muted/50 rounded-lg">
                        <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center">
                          <IconComponent className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold">{achievement.title}</h4>
                          <p className="text-sm text-muted-foreground">{achievement.description}</p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              +{achievement.points} XP
                            </Badge>
                            {achievement.progress !== undefined && (
                              <div className="flex items-center space-x-2">
                                <Progress 
                                  value={(achievement.progress / achievement.total) * 100} 
                                  className="w-20 h-2" 
                                />
                                <span className="text-xs text-muted-foreground">
                                  {achievement.progress}/{achievement.total}
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Leaderboard Tab */}
          <TabsContent value="leaderboard">
            <Card className="card-hover">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2" />
                  Global Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((user) => (
                    <div 
                      key={user.rank} 
                      className={`flex items-center space-x-4 p-4 rounded-lg ${
                        user.isCurrentUser ? 'bg-primary/10 border border-primary/20' : 'bg-muted/50'
                      }`}
                    >
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        user.rank === 1 ? 'bg-yellow-500 text-white' :
                        user.rank === 2 ? 'bg-gray-400 text-white' :
                        user.rank === 3 ? 'bg-amber-600 text-white' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {user.rank <= 3 ? (
                          <Medal className="w-4 h-4" />
                        ) : (
                          <span className="text-sm font-bold">{user.rank}</span>
                        )}
                      </div>
                      
                      <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold">
                        {user.avatar}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h4 className={`font-semibold ${user.isCurrentUser ? 'text-primary' : ''}`}>
                            {user.name}
                          </h4>
                          {user.isCurrentUser && (
                            <Badge variant="secondary" className="text-xs">You</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">Level {user.level}</p>
                      </div>
                      
                      <div className="text-right">
                        <div className="font-bold text-lg">{user.points.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">points</div>
                      </div>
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
                  <Star className="w-5 h-5 mr-2" />
                  Career Journey Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {milestones.map((milestone, index) => (
                    <div key={index} className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                        milestone.completed ? 'bg-success text-success-foreground' :
                        milestone.current ? 'bg-primary text-primary-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {milestone.completed ? (
                          <Trophy className="w-6 h-6" />
                        ) : (
                          <span className="font-bold">{milestone.level}</span>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <h4 className={`font-semibold ${milestone.current ? 'text-primary' : ''}`}>
                          {milestone.title}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          Level {milestone.level} • {milestone.points.toLocaleString()} points
                        </p>
                      </div>
                      
                      <div>
                        {milestone.completed ? (
                          <Badge className="bg-success text-success-foreground">Completed</Badge>
                        ) : milestone.current ? (
                          <Badge className="bg-primary text-primary-foreground">Current</Badge>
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

          {/* Rewards Tab */}
          <TabsContent value="rewards">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Premium Resume Template", cost: 500, available: true, type: "Template" },
                { title: "1-on-1 Career Coaching", cost: 1000, available: true, type: "Coaching" },
                { title: "LinkedIn Profile Review", cost: 750, available: false, type: "Review" },
                { title: "Interview Preparation Kit", cost: 600, available: true, type: "Resources" },
                { title: "Job Alert Premium", cost: 400, available: true, type: "Service" },
                { title: "Career Assessment Report", cost: 800, available: false, type: "Assessment" }
              ].map((reward, index) => (
                <Card key={index} className="card-hover">
                  <CardContent className="p-6">
                    <div className="text-center space-y-4">
                      <div className="w-16 h-16 bg-gradient-achievement rounded-full flex items-center justify-center mx-auto">
                        <Gift className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold">{reward.title}</h3>
                        <Badge variant="outline" className="mt-1">{reward.type}</Badge>
                      </div>
                      <div className="text-2xl font-bold text-achievement">
                        {reward.cost} <span className="text-sm font-normal">XP</span>
                      </div>
                      <Button 
                        className={reward.available ? "btn-achievement w-full" : "w-full"} 
                        variant={reward.available ? "default" : "secondary"}
                        disabled={!reward.available || currentXP < reward.cost}
                      >
                        {!reward.available ? "Coming Soon" : 
                         currentXP < reward.cost ? "Not Enough XP" : "Redeem"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default GamifiedRewardsPage;