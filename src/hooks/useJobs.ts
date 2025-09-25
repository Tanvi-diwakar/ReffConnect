import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { dummyJobs } from '@/data/jobsData';

export interface Job {
  id: string;
  title: string;
  company: string;
  description?: string;
  requirements?: string[];
  skills_required?: string[];
  location?: string;
  job_type?: string;
  salary_range?: string;
  posted_by?: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export const useJobs = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchJobs = async (filters?: {
    search?: string;
    skills?: string[];
    jobType?: string;
  }) => {
    try {
      // Use dummy data for now, but also try to fetch from Supabase
      let allJobs = [...dummyJobs];
      
      // Try to fetch from Supabase and merge with dummy data
      try {
        let query = supabase
          .from('jobs')
          .select('*')
          .eq('is_active', true)
          .order('created_at', { ascending: false });

        const { data } = await query;
        if (data && data.length > 0) {
          // Merge real data with dummy data, removing duplicates
          const realJobIds = data.map(job => job.id);
          const filteredDummyJobs = dummyJobs.filter(job => !realJobIds.includes(job.id));
          allJobs = [...data, ...filteredDummyJobs];
        }
      } catch (supabaseError) {
        console.log('Using dummy data as fallback');
      }

      let filteredJobs = allJobs;

      // Apply search filter
      if (filters?.search) {
        const searchLower = filters.search.toLowerCase();
        filteredJobs = filteredJobs.filter(job => 
          job.title.toLowerCase().includes(searchLower) ||
          job.company.toLowerCase().includes(searchLower) ||
          job.description?.toLowerCase().includes(searchLower)
        );
      }

      // Apply job type filter
      if (filters?.jobType && filters.jobType !== 'all') {
        filteredJobs = filteredJobs.filter(job => job.job_type === filters.jobType);
      }

      // Apply skills filter
      if (filters?.skills && filters.skills.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.skills_required?.some(skill => 
            filters.skills!.some(filterSkill => 
              skill.toLowerCase().includes(filterSkill.toLowerCase())
            )
          )
        );
      }

      setJobs(filteredJobs);
    } catch (error) {
      console.error('Error fetching jobs:', error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to load jobs.",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return {
    jobs,
    loading,
    fetchJobs,
  };
};