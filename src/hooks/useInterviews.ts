import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useGameification } from '@/hooks/useGameification';
import { useNotifications } from '@/hooks/useNotifications';

export interface Interview {
  id: string;
  applicationId: string;
  jobTitle: string;
  company: string;
  type: 'phone' | 'video' | 'onsite' | 'technical';
  status: 'scheduled' | 'ongoing' | 'completed' | 'cancelled';
  scheduledAt: Date;
  duration: number; // in minutes
  notes?: string;
  feedback?: string;
  result?: 'passed' | 'failed' | 'pending';
  round: number;
}

export const useInterviews = () => {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { trackAction } = useGameification();
  const { addNotification } = useNotifications();

  // Initialize with dummy interview data
  useEffect(() => {
    if (user) {
      const dummyInterviews: Interview[] = [
        {
          id: '1',
          applicationId: 'app1',
          jobTitle: 'Frontend Developer',
          company: 'TechNova',
          type: 'video',
          status: 'completed',
          scheduledAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          duration: 45,
          notes: 'Technical interview focusing on React and JavaScript',
          feedback: 'Good knowledge of React hooks and state management',
          result: 'passed',
          round: 1
        },
        {
          id: '2',
          applicationId: 'app2',
          jobTitle: 'Backend Engineer',
          company: 'InnoSoft',
          type: 'technical',
          status: 'scheduled',
          scheduledAt: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
          duration: 60,
          notes: 'System design and coding interview',
          round: 2
        },
        {
          id: '3',
          applicationId: 'app1',
          jobTitle: 'Frontend Developer',
          company: 'TechNova',
          type: 'onsite',
          status: 'scheduled',
          scheduledAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          duration: 120,
          notes: 'Final round with team and manager',
          round: 3
        }
      ];
      
      setInterviews(dummyInterviews);
    }
  }, [user]);

  const scheduleInterview = (
    applicationId: string,
    jobTitle: string,
    company: string,
    interviewData: Partial<Interview>
  ) => {
    const newInterview: Interview = {
      id: Date.now().toString(),
      applicationId,
      jobTitle,
      company,
      type: interviewData.type || 'video',
      status: 'scheduled',
      scheduledAt: interviewData.scheduledAt || new Date(Date.now() + 24 * 60 * 60 * 1000),
      duration: interviewData.duration || 45,
      notes: interviewData.notes,
      round: interviewData.round || 1
    };

    setInterviews(prev => [...prev, newInterview]);
    
    addNotification({
      title: 'Interview Scheduled!',
      message: `Your ${newInterview.type} interview with ${company} has been scheduled.`,
      type: 'info'
    });
  };

  const completeInterview = (interviewId: string, result: 'passed' | 'failed', feedback?: string) => {
    setInterviews(prev =>
      prev.map(interview =>
        interview.id === interviewId
          ? {
              ...interview,
              status: 'completed' as const,
              result,
              feedback
            }
          : interview
      )
    );

    const interview = interviews.find(i => i.id === interviewId);
    if (interview && result === 'passed') {
      trackAction('interview_completed');
      
      addNotification({
        title: 'Interview Completed!',
        message: `Great job! You passed the ${interview.type} interview at ${interview.company}.`,
        type: 'success'
      });
    }
  };

  const updateInterviewStatus = (interviewId: string, status: Interview['status']) => {
    setInterviews(prev =>
      prev.map(interview =>
        interview.id === interviewId ? { ...interview, status } : interview
      )
    );
  };

  const getInterviewsByStatus = (status: Interview['status']) => {
    return interviews.filter(interview => interview.status === status);
  };

  const getUpcomingInterviews = () => {
    return interviews
      .filter(interview => interview.status === 'scheduled' && interview.scheduledAt > new Date())
      .sort((a, b) => a.scheduledAt.getTime() - b.scheduledAt.getTime());
  };

  const getInterviewStats = () => {
    return {
      total: interviews.length,
      scheduled: interviews.filter(i => i.status === 'scheduled').length,
      completed: interviews.filter(i => i.status === 'completed').length,
      passed: interviews.filter(i => i.result === 'passed').length
    };
  };

  return {
    interviews,
    loading,
    scheduleInterview,
    completeInterview,
    updateInterviewStatus,
    getInterviewsByStatus,
    getUpcomingInterviews,
    getInterviewStats
  };
};