import { useState, useCallback } from 'react';
import { useProfile } from '@/hooks/useProfile';
import { useNotifications } from '@/hooks/useNotifications';

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  points: number;
  condition: (stats: UserStats) => boolean;
  progress: (stats: UserStats) => number;
}

export interface UserStats {
  profileCompletion: number;
  applications: number;
  interviews: number;
  referrals: number;
  skillAssessments: number;
  jobsSecured: number;
  resumeUploaded: boolean;
}

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_application',
    name: 'First Application',
    description: 'Submit your first job application',
    icon: '🎯',
    points: 50,
    condition: (stats) => stats.applications >= 1,
    progress: (stats) => Math.min(stats.applications, 1) * 100
  },
  {
    id: 'profile_complete',
    name: 'Profile Complete',
    description: 'Complete 100% of your profile',
    icon: '✅',
    points: 100,
    condition: (stats) => stats.profileCompletion >= 100,
    progress: (stats) => stats.profileCompletion
  },
  {
    id: 'skill_master',
    name: 'Skill Master',
    description: 'Complete 5 skill assessments',
    icon: '🎓',
    points: 150,
    condition: (stats) => stats.skillAssessments >= 5,
    progress: (stats) => Math.min(stats.skillAssessments / 5 * 100, 100)
  },
  {
    id: 'referral_received',
    name: 'Referral Received',
    description: 'Receive your first referral',
    icon: '🤝',
    points: 75,
    condition: (stats) => stats.referrals >= 1,
    progress: (stats) => Math.min(stats.referrals, 1) * 100
  },
  {
    id: 'interview_ace',
    name: 'Interview Ace',
    description: 'Complete 3 interviews successfully',
    icon: '👔',
    points: 200,
    condition: (stats) => stats.interviews >= 3,
    progress: (stats) => Math.min(stats.interviews / 3 * 100, 100)
  },
  {
    id: 'job_secured',
    name: 'Job Secured',
    description: 'Successfully land your first job',
    icon: '🎉',
    points: 500,
    condition: (stats) => stats.jobsSecured >= 1,
    progress: (stats) => Math.min(stats.jobsSecured, 1) * 100
  }
];

export const useGameification = () => {
  const { profile, updateProfile } = useProfile();
  const { addNotification } = useNotifications();
  const [userStats, setUserStats] = useState<UserStats>({
    profileCompletion: 0,
    applications: 0,
    interviews: 0,
    referrals: 0,
    skillAssessments: 0,
    jobsSecured: 0,
    resumeUploaded: false
  });

  const calculateLevel = (xp: number): number => {
    return Math.floor(xp / 100) + 1;
  };

  const checkAchievements = useCallback((newStats: UserStats) => {
    const currentPoints = profile?.points || 0;
    let earnedPoints = 0;

    ACHIEVEMENTS.forEach(achievement => {
      const wasEarned = achievement.condition(userStats);
      const isEarned = achievement.condition(newStats);
      
      if (!wasEarned && isEarned) {
        earnedPoints += achievement.points;
        addNotification({
          title: 'Achievement Unlocked!',
          message: `You earned "${achievement.name}" and ${achievement.points} XP!`,
          type: 'achievement',
          data: { achievement }
        });
      }
    });

    if (earnedPoints > 0) {
      const newTotalPoints = currentPoints + earnedPoints;
      const newLevel = calculateLevel(newTotalPoints);
      
      updateProfile({
        points: newTotalPoints,
        level: newLevel
      });

      if (newLevel > (profile?.level || 1)) {
        addNotification({
          title: 'Level Up!',
          message: `Congratulations! You reached Level ${newLevel}!`,
          type: 'success'
        });
      }
    }
  }, [profile, userStats, updateProfile, addNotification]);

  const updateStats = (newStats: Partial<UserStats>) => {
    const updatedStats = { ...userStats, ...newStats };
    setUserStats(updatedStats);
    checkAchievements(updatedStats);
  };

  const trackAction = (action: string, data?: any) => {
    switch (action) {
      case 'application_submitted':
        updateStats({ applications: userStats.applications + 1 });
        break;
      case 'interview_completed':
        updateStats({ interviews: userStats.interviews + 1 });
        break;
      case 'referral_received':
        updateStats({ referrals: userStats.referrals + 1 });
        break;
      case 'skill_assessment_completed':
        updateStats({ skillAssessments: userStats.skillAssessments + 1 });
        break;
      case 'job_secured':
        updateStats({ jobsSecured: userStats.jobsSecured + 1 });
        break;
      case 'resume_uploaded':
        updateStats({ resumeUploaded: true });
        break;
      case 'profile_updated':
        if (data?.profileCompletion !== undefined) {
          updateStats({ profileCompletion: data.profileCompletion });
        }
        break;
    }
  };

  const getAchievementProgress = (achievementId: string): number => {
    const achievement = ACHIEVEMENTS.find(a => a.id === achievementId);
    return achievement ? achievement.progress(userStats) : 0;
  };

  const getUnlockedAchievements = (): Achievement[] => {
    return ACHIEVEMENTS.filter(achievement => achievement.condition(userStats));
  };

  return {
    achievements: ACHIEVEMENTS,
    userStats,
    trackAction,
    getAchievementProgress,
    getUnlockedAchievements,
    currentLevel: profile?.level || 1,
    currentXP: profile?.points || 0,
    nextLevelXP: ((profile?.level || 1) * 100)
  };
};