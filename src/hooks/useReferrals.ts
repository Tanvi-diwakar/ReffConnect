import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useGameification } from '@/hooks/useGameification';
import { useNotifications } from '@/hooks/useNotifications';

export interface Referral {
  id: string;
  code: string;
  referrerId: string;
  referredUserId?: string;
  status: 'pending' | 'used' | 'rewarded';
  jobId?: string;
  jobTitle?: string;
  company?: string;
  createdAt: Date;
  usedAt?: Date;
  rewardAmount: number;
}

export const useReferrals = () => {
  const [referrals, setReferrals] = useState<Referral[]>([]);
  const [userReferralCode, setUserReferralCode] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { trackAction } = useGameification();
  const { addNotification } = useNotifications();

  // Generate referral code for user
  useEffect(() => {
    if (user) {
      const code = `REF${user.id.substring(0, 8).toUpperCase()}`;
      setUserReferralCode(code);
      
      // Initialize with dummy referral data
      const dummyReferrals: Referral[] = [
        {
          id: '1',
          code: code,
          referrerId: user.id,
          status: 'used',
          jobId: 'job1',
          jobTitle: 'Frontend Developer',
          company: 'TechCorp',
          createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          usedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
          rewardAmount: 100,
          referredUserId: 'dummy-user-1'
        },
        {
          id: '2',
          code: code,
          referrerId: user.id,
          status: 'pending',
          jobId: 'job2',
          jobTitle: 'Backend Engineer',
          company: 'InnoSoft',
          createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
          rewardAmount: 150
        }
      ];
      
      setReferrals(dummyReferrals);
    }
  }, [user]);

  const generateReferral = (jobId: string, jobTitle: string, company: string) => {
    if (!user) return;

    const newReferral: Referral = {
      id: Date.now().toString(),
      code: `${userReferralCode}-${Date.now()}`,
      referrerId: user.id,
      status: 'pending',
      jobId,
      jobTitle,
      company,
      createdAt: new Date(),
      rewardAmount: Math.floor(Math.random() * 100) + 50 // Random reward between 50-150
    };

    setReferrals(prev => [newReferral, ...prev]);
    
    addNotification({
      title: 'Referral Link Generated',
      message: `Your referral link for ${jobTitle} at ${company} is ready to share!`,
      type: 'success'
    });

    return newReferral;
  };

  const useReferralCode = (code: string) => {
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const referral = referrals.find(r => r.code === code && r.status === 'pending');
      
      if (referral) {
        const updatedReferral = {
          ...referral,
          status: 'used' as const,
          usedAt: new Date(),
          referredUserId: user?.id || 'current-user'
        };
        
        setReferrals(prev =>
          prev.map(r => r.id === referral.id ? updatedReferral : r)
        );
        
        trackAction('referral_received');
        
        addNotification({
          title: 'Referral Applied!',
          message: `Successfully applied referral for ${referral.jobTitle}`,
          type: 'success'
        });
      } else {
        addNotification({
          title: 'Invalid Referral',
          message: 'The referral code is invalid or has already been used',
          type: 'warning'
        });
      }
      
      setLoading(false);
    }, 1000);
  };

  const getUserReferrals = () => {
    return referrals.filter(r => r.referrerId === user?.id);
  };

  const getReferralStats = () => {
    const userRefs = getUserReferrals();
    return {
      total: userRefs.length,
      used: userRefs.filter(r => r.status === 'used').length,
      pending: userRefs.filter(r => r.status === 'pending').length,
      totalRewards: userRefs
        .filter(r => r.status === 'used')
        .reduce((sum, r) => sum + r.rewardAmount, 0)
    };
  };

  const shareReferral = (referral: Referral) => {
    const shareUrl = `${window.location.origin}/referral?code=${referral.code}`;
    const shareText = `Check out this ${referral.jobTitle} position at ${referral.company}! Apply using my referral: ${shareUrl}`;
    
    if (navigator.share) {
      navigator.share({
        title: `Job Referral: ${referral.jobTitle}`,
        text: shareText,
        url: shareUrl
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText).then(() => {
        addNotification({
          title: 'Referral Link Copied',
          message: 'Referral link has been copied to your clipboard',
          type: 'info'
        });
      });
    }
  };

  return {
    referrals: getUserReferrals(),
    userReferralCode,
    loading,
    generateReferral,
    useReferralCode,
    getReferralStats,
    shareReferral
  };
};