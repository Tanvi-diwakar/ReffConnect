import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Share2, 
  Copy, 
  Users, 
  Gift, 
  TrendingUp, 
  CheckCircle, 
  Clock, 
  ExternalLink,
  Link as LinkIcon
} from 'lucide-react';
import { useReferrals } from '@/hooks/useReferrals';

const ReferralSystem = () => {
  const [referralCodeInput, setReferralCodeInput] = useState('');
  const { 
    referrals, 
    userReferralCode, 
    loading, 
    useReferralCode, 
    getReferralStats, 
    shareReferral 
  } = useReferrals();
  
  const stats = getReferralStats();

  const copyReferralCode = () => {
    navigator.clipboard.writeText(userReferralCode);
  };

  const handleUseReferral = () => {
    if (referralCodeInput.trim()) {
      useReferralCode(referralCodeInput.trim());
      setReferralCodeInput('');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'used': return 'bg-success text-success-foreground';
      case 'pending': return 'bg-warning text-warning-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="space-y-6">
      {/* Referral Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold">{stats.total}</p>
                <p className="text-sm text-muted-foreground">Total Referrals</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-success/10 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-success">{stats.used}</p>
                <p className="text-sm text-muted-foreground">Successful</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-warning/10 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-warning">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">Pending</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-achievement/10 rounded-lg flex items-center justify-center">
                <Gift className="w-5 h-5 text-achievement" />
              </div>
              <div>
                <p className="text-2xl font-bold text-achievement">{stats.totalRewards}</p>
                <p className="text-sm text-muted-foreground">Points Earned</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Your Referral Code */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Share2 className="w-5 h-5" />
              Your Referral Code
            </CardTitle>
            <CardDescription>
              Share this code with friends to help them get job referrals
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-accent rounded-lg border-2 border-dashed border-primary/20">
              <div className="flex items-center justify-between">
                <span className="text-lg font-mono font-bold text-primary">
                  {userReferralCode}
                </span>
                <Button variant="outline" size="sm" onClick={copyReferralCode}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <p className="text-sm text-muted-foreground">
              When someone uses your referral code, you both earn bonus points!
            </p>
          </CardContent>
        </Card>

        {/* Use Referral Code */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <LinkIcon className="w-5 h-5" />
              Use Referral Code
            </CardTitle>
            <CardDescription>
              Enter a referral code to get priority application status
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="Enter referral code..."
                value={referralCodeInput}
                onChange={(e) => setReferralCodeInput(e.target.value)}
                className="flex-1"
              />
              <Button 
                onClick={handleUseReferral}
                disabled={!referralCodeInput.trim() || loading}
              >
                Apply
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Referral codes give you higher priority for job applications and bonus points.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Referral History */}
      <Card>
        <CardHeader>
          <CardTitle>Referral History</CardTitle>
          <CardDescription>
            Track your referral performance and earnings
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {referrals.length > 0 ? (
              referrals.map((referral) => (
                <div
                  key={referral.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h4 className="font-medium">{referral.jobTitle}</h4>
                      <Badge className={getStatusColor(referral.status)}>
                        {referral.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {referral.company} • Created {referral.createdAt.toLocaleDateString()}
                      {referral.usedAt && ` • Used ${referral.usedAt.toLocaleDateString()}`}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-xs text-achievement font-medium">
                        +{referral.rewardAmount} points
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {referral.status === 'pending' && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => shareReferral(referral)}
                      >
                        <Share2 className="w-4 h-4 mr-1" />
                        Share
                      </Button>
                    )}
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No referrals yet. Start by sharing job opportunities!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default ReferralSystem;