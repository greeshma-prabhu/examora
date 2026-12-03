import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  View,
  Text,
} from 'react-native';
import { useRouter } from 'expo-router';
import type { Job } from '@/constants/jobsData';
import { getJobStatus, isRealJob, JOB_STATUS_COLORS, sortJobsByStatus } from '@/lib/jobStatus';
import { supabase } from '@/lib/supabase';


const CATEGORIES = ['All', 'SSC', 'Banking', 'UPSC', 'Railways', 'Defence', 'State PSC', 'Teaching', 'Police', 'PSU', 'Post Office'];

export default function JobsScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeStatus, setActiveStatus] = useState<'All' | 'Open' | 'Closed'>('All');
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchJobs = async () => {
      const { data, error: fetchError } = await supabase
        .from('jobs')
        .select('*')
        .order('id');

      if (!isMounted) return;

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setAllJobs(data ?? []);
      }
      setLoading(false);
    };

    fetchJobs().catch((fetchError: unknown) => {
      if (!isMounted) return;
      setError(fetchError instanceof Error ? fetchError.message : 'Failed to load jobs.');
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const sortedJobs = sortJobsByStatus(allJobs);
  const filteredJobs = sortedJobs.filter(job => {
    const matchesCategory = activeCategory === 'All' || job.category === activeCategory;
    const selectedStatus = activeStatus === 'Open' ? 'open' : 'closed';
    const matchesStatus = activeStatus === 'All'
      || (isRealJob(job) && getJobStatus(job).status === selectedStatus);
    return matchesCategory && matchesStatus;
  });

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>All Jobs</Text>
        <View style={styles.searchPlaceholder}>
          <Text style={styles.searchText}>🔍 Search jobs, exams, states...</Text>
        </View>
      </View>

      {/* CHIPS - fixed, not scrollable vertically */}
      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
        >
          {CATEGORIES.map(cat => (
            <TouchableOpacity
              key={cat}
              onPress={() => setActiveCategory(cat)}
              style={[
                styles.chip,
                activeCategory === cat && styles.chipActive,
              ]}
            >
              <Text
                style={[
                  styles.chipText,
                  activeCategory === cat && styles.chipTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.statusFilters}>
        {(['All', 'Open', 'Closed'] as const).map(status => (
          <TouchableOpacity
            key={status}
            onPress={() => setActiveStatus(status)}
            style={[styles.statusFilter, activeStatus === status && styles.statusFilterActive]}
          >
            <Text style={[styles.statusFilterText, activeStatus === status && styles.statusFilterTextActive]}>
              {status}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* RESULTS COUNT ROW */}
      <View style={styles.resultsRow}>
        <Text style={styles.resultsCount}>
          {loading ? 'Loading...' : error ? error : `${filteredJobs.length} jobs found`}
        </Text>
        <Text style={styles.sortButton}>Sort ▾</Text>
      </View>

      {/* JOBS LIST - only this scrolls */}
      <ScrollView style={styles.jobsList} showsVerticalScrollIndicator={false}>
        {!loading && !error && filteredJobs.map(job => (
          <TouchableOpacity
            key={job.id}
            onPress={() => router.push({ pathname: '/job-detail', params: { id: job.id.toString() } })}
            style={styles.jobCard}
          >
            <Text style={styles.orgName}>{job.org}</Text>
            <Text style={styles.jobTitle}>{job.title}</Text>
            <View style={styles.badgeRow}>
              {isRealJob(job) ? (
                <View style={[styles.badge, { backgroundColor: JOB_STATUS_COLORS[getJobStatus(job).status].backgroundColor }]}>
                  <Text style={{ fontSize: 11, color: JOB_STATUS_COLORS[getJobStatus(job).status].color, fontWeight: '500' }}>
                    {getJobStatus(job).label}
                  </Text>
                </View>
              ) : (
                <>
                  <View
                    style={[
                      styles.badge,
                      { backgroundColor: job.eligible ? '#EAF3DE' : '#FAEEDA' },
                    ]}
                  >
                    <Text
                      style={{
                        fontSize: 11,
                        color: job.eligible ? '#3B6D11' : '#854F0B',
                        fontWeight: '500',
                      }}
                    >
                      {job.eligible ? 'Eligible' : 'Check Eligibility'}
                    </Text>
                  </View>
                  {job.posts != null && (
                    <View style={[styles.badge, { backgroundColor: '#f0f0f0' }]}>
                      <Text style={{ fontSize: 11, color: '#555', fontWeight: '500' }}>
                        {job.posts} posts
                      </Text>
                    </View>
                  )}
                  {job.deadline && (
                    <View style={[styles.badge, { backgroundColor: '#FCEBEB' }]}>
                      <Text style={{ fontSize: 11, color: '#A32D2D', fontWeight: '500' }}>
                        Closes {job.deadline}
                      </Text>
                    </View>
                  )}
                  <View style={[styles.badge, { backgroundColor: '#E8E8E8' }]}>
                    <Text style={{ fontSize: 11, color: '#777', fontWeight: '500' }}>Sample</Text>
                  </View>
                </>
              )}
              {isRealJob(job) && job.posts != null && (
                <View style={[styles.badge, { backgroundColor: '#f0f0f0' }]}>
                  <Text style={{ fontSize: 11, color: '#555', fontWeight: '500' }}>
                    {job.posts} posts
                  </Text>
                </View>
              )}
            </View>
          </TouchableOpacity>
        ))}
        <View style={styles.spacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#1A2C5B',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 16,
  },
  headerTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 10,
  },
  searchPlaceholder: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchText: {
    color: 'rgba(255, 255, 255, 0.7)',
    fontSize: 13,
    fontWeight: '500',
  },
  chipsWrapper: {
    backgroundColor: 'white',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderBottomWidth: 0.5,
    borderBottomColor: '#eee',
  },
  statusFilters: {
    flexDirection: 'row',
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingBottom: 10,
    gap: 8,
  },
  statusFilter: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
  },
  statusFilterActive: {
    backgroundColor: '#1A2C5B',
  },
  statusFilterText: {
    color: '#555',
    fontSize: 13,
    fontWeight: '400',
  },
  statusFilterTextActive: {
    color: 'white',
    fontWeight: '600',
  },
  chip: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    marginRight: 8,
  },
  chipActive: {
    backgroundColor: '#1A2C5B',
  },
  chipText: {
    color: '#555',
    fontSize: 13,
    fontWeight: '400',
  },
  chipTextActive: {
    color: 'white',
    fontWeight: '600',
  },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  resultsCount: {
    fontSize: 12,
    color: '#888',
    fontWeight: '400',
  },
  sortButton: {
    fontSize: 12,
    color: '#1A2C5B',
    fontWeight: '500',
  },
  jobsList: {
    flex: 1,
    paddingHorizontal: 16,
  },
  jobCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 10,
    borderLeftWidth: 3,
    borderLeftColor: '#F5A623',
  },
  orgName: {
    fontSize: 11,
    color: '#888',
    marginBottom: 3,
    fontWeight: '500',
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1a1a1a',
    marginBottom: 8,
    lineHeight: 20,
  },
  badgeRow: {
    flexDirection: 'row',
    gap: 6,
    flexWrap: 'wrap',
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  spacer: {
    height: 20,
  },
});
