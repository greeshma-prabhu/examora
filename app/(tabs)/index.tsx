import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  TouchableOpacity,
  Linking,
} from 'react-native';
import { useRouter } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BrandColors } from '@/constants/theme';
import type { Job } from '@/constants/jobsData';
import { getJobStatus, isRealJob, JOB_STATUS_COLORS, sortJobsByStatus } from '@/lib/jobStatus';
import { supabase } from '@/lib/supabase';

const CATEGORIES = ['All', 'SSC', 'Banking', 'UPSC', 'Railways'];

type NoticeKind = 'admit_card' | 'answer_key' | 'result' | 'advisory';

interface Notice {
  id: number;
  headline: string;
  kind: NoticeKind;
  published_at: string;
  pdf_url: string | null;
}

const NOTICE_KIND_STYLES: Record<NoticeKind, { label: string; backgroundColor: string; color: string }> = {
  admit_card: { label: 'Admit card', backgroundColor: '#E8F1FC', color: '#185FA5' },
  answer_key: { label: 'Answer key', backgroundColor: '#F1EAFE', color: '#6941C6' },
  result: { label: 'Result', backgroundColor: '#EAF3DE', color: '#3B6D11' },
  advisory: { label: 'Notice', backgroundColor: '#FAEEDA', color: '#854F0B' },
};

export default function HomeScreen() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState('All');
  const [allJobs, setAllJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [noticesLoading, setNoticesLoading] = useState(true);
  const [noticesError, setNoticesError] = useState<string | null>(null);
  const [noticeOpenError, setNoticeOpenError] = useState<string | null>(null);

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

  useEffect(() => {
    let isMounted = true;

    const fetchNotices = async () => {
      const { data, error: fetchError } = await supabase
        .from('notices')
        .select('id, headline, kind, published_at, pdf_url')
        .in('kind', ['admit_card', 'answer_key', 'result', 'advisory'])
        .order('published_at', { ascending: false })
        .limit(15);

      if (!isMounted) return;

      if (fetchError) {
        setNoticesError('Could not load latest updates.');
      } else {
        setNotices(data ?? []);
      }
      setNoticesLoading(false);
    };

    fetchNotices().catch(() => {
      if (!isMounted) return;
      setNoticesError('Could not load latest updates.');
      setNoticesLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, []);

  const sortedJobs = sortJobsByStatus(allJobs);
  const filteredJobs = activeCategory === 'All'
    ? sortedJobs
    : sortedJobs.filter(job => job.category === activeCategory);
  const openJobsCount = allJobs.filter(job => isRealJob(job) && getJobStatus(job).status === 'open').length;

  console.log(`Filtered jobs for ${activeCategory}:`, filteredJobs.length);

  const openNotice = async (pdfUrl: string) => {
    try {
      await Linking.openURL(pdfUrl);
    } catch {
      setNoticeOpenError('Could not open update.');
    }
  };

  const JobCard = ({ job }: { job: Job }) => (
    <ThemedView style={styles.jobCardInner}>
      <ThemedText style={styles.orgName}>{job.org}</ThemedText>
      <ThemedText style={styles.jobTitle}>{job.title}</ThemedText>
      <View style={styles.badgeRow}>
        {isRealJob(job) ? (
          <>
            <View style={[styles.badge, { backgroundColor: JOB_STATUS_COLORS[getJobStatus(job).status].backgroundColor }]}>
              <ThemedText style={[styles.badgeText, { color: JOB_STATUS_COLORS[getJobStatus(job).status].color }]}>
                {getJobStatus(job).label}
              </ThemedText>
            </View>
            {job.posts != null && (
              <View style={[styles.badge, { backgroundColor: '#E8E8E8' }]}>
                <ThemedText style={[styles.badgeText, { color: '#333' }]}>{job.posts} posts</ThemedText>
              </View>
            )}
          </>
        ) : (
          <>
            <View style={[
              styles.badge,
              job.eligible
                ? { backgroundColor: '#EAF3DE' }
                : { backgroundColor: '#FAEEDA' }
            ]}>
              <ThemedText style={[
                styles.badgeText,
                job.eligible
                  ? { color: '#3B6D11' }
                  : { color: '#854F0B' }
              ]}>
                {job.eligible ? 'Eligible' : 'Check Eligibility'}
              </ThemedText>
            </View>
            {job.posts != null && (
              <View style={[styles.badge, { backgroundColor: '#E8E8E8' }]}>
                <ThemedText style={[styles.badgeText, { color: '#333' }]}>{job.posts} posts</ThemedText>
              </View>
            )}
            {job.deadline && (
              <View style={[styles.badge, { backgroundColor: '#FCEBEB' }]}>
                <ThemedText style={[styles.badgeText, { color: '#A32D2D' }]}>Closes {job.deadline}</ThemedText>
              </View>
            )}
            <View style={[styles.badge, { backgroundColor: '#E8E8E8' }]}>
              <ThemedText style={[styles.badgeText, { color: '#777' }]}>Sample</ThemedText>
            </View>
          </>
        )}
      </View>
    </ThemedView>
  );

  return (
    <ThemedView style={styles.container}>
      <View style={styles.header}>
        <ThemedText style={styles.headerTitle}>Examora</ThemedText>
        <ThemedText style={styles.headerGreeting}>Welcome 👋</ThemedText>
        <ThemedText style={styles.headerSubtitle}>Find your dream government job</ThemedText>
      </View>

      <View style={styles.aiBanner}>
        <View style={styles.aiLabelRow}>
          <ThemedText style={styles.aiLabel}>Today</ThemedText>
        </View>
        <ThemedText style={styles.aiText}>
          {loading ? 'Loading...' : error ? error : openJobsCount === 0 ? 'No open jobs right now' : `${openJobsCount} jobs open now`}
        </ThemedText>
      </View>

      <View style={styles.chipsWrapper}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          scrollEventThrottle={16}
          style={styles.chipsScroll}
          contentContainerStyle={styles.chipsContainer}
        >
          {CATEGORIES.map(category => (
            <TouchableOpacity
              key={category}
              style={[
                styles.chip,
                activeCategory === category && styles.chipActive,
              ]}
              onPress={() => setActiveCategory(category)}
            >
              <ThemedText
                style={[
                  styles.chipText,
                  activeCategory === category && styles.chipTextActive,
                ]}
              >
                {category}
              </ThemedText>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ThemedText style={styles.sectionTitle}>LATEST JOBS</ThemedText>

      <ScrollView style={styles.jobsList} showsVerticalScrollIndicator={false}>
        {loading ? <ThemedText>Loading...</ThemedText> : error ? <ThemedText>{error}</ThemedText> : filteredJobs.map((job, index) => (
          <TouchableOpacity
            key={job.id}
            style={index === 0 ? styles.jobCardFirst : styles.jobCard}
            onPress={() => router.push({ pathname: '/job-detail', params: { id: job.id.toString() } })}
            activeOpacity={0.7}
          >
            <JobCard job={job} />
          </TouchableOpacity>
        ))}
        <View style={styles.spacer} />

        <ThemedText style={styles.sectionTitle}>LATEST UPDATES</ThemedText>
        {noticesLoading ? (
          <ThemedText>Loading...</ThemedText>
        ) : noticesError ? (
          <ThemedText>{noticesError}</ThemedText>
        ) : (
          notices.map(notice => {
            const kindStyle = NOTICE_KIND_STYLES[notice.kind];
            const pdfUrl = notice.pdf_url;
            const cardContent = (
              <ThemedView style={styles.jobCardInner}>
                <View style={[styles.badge, { backgroundColor: kindStyle.backgroundColor }]}>
                  <ThemedText style={[styles.badgeText, { color: kindStyle.color }]}>
                    {kindStyle.label}
                  </ThemedText>
                </View>
                <ThemedText style={styles.jobTitle}>
                  {notice.headline.replace(/\s+/g, ' ').trim()}
                </ThemedText>
                <ThemedText style={styles.noticeDate}>
                  {new Intl.DateTimeFormat('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  }).format(new Date(notice.published_at))}
                </ThemedText>
                <ThemedText style={styles.noticeSource}>Staff Selection Commission</ThemedText>
              </ThemedView>
            );

            return pdfUrl ? (
              <TouchableOpacity
                key={notice.id}
                style={styles.jobCard}
                onPress={() => openNotice(pdfUrl)}
                activeOpacity={0.7}
              >
                {cardContent}
              </TouchableOpacity>
            ) : (
              <View key={notice.id} style={styles.jobCard}>
                {cardContent}
              </View>
            );
          })
        )}
        {noticeOpenError && <ThemedText>{noticeOpenError}</ThemedText>}
        <View style={styles.spacer} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: BrandColors.primaryDarkBlue,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 14,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 2,
  },
  headerGreeting: {
    fontSize: 13,
    fontWeight: '500',
    color: '#e0e0e0',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 12,
    color: '#b0b0b0',
    fontWeight: '400',
  },
  aiBanner: {
    margin: 16,
    padding: 14,
    backgroundColor: BrandColors.primaryDarkBlue,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  aiLabelRow: {
    marginBottom: 8,
  },
  aiLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.gold,
    letterSpacing: 0.5,
  },
  aiText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#fff',
    lineHeight: 20,
  },
  chipsWrapper: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  chipsScroll: {
    height: 50,
    overflow: 'hidden',
  },
  chipsContainer: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    flexShrink: 0,
    height: 32,
    paddingHorizontal: 14,
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  chipActive: {
    backgroundColor: BrandColors.accentBlue,
    borderColor: BrandColors.accentBlue,
  },
  chipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  chipTextActive: {
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: '600',
    color: '#999',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginTop: 0,
    marginLeft: 16,
    textTransform: 'uppercase',
  },
  jobsList: {
    paddingHorizontal: 16,
    paddingTop: 0,
  },
  jobCard: {
    marginBottom: 10,
  },
  jobCardFirst: {
    marginBottom: 10,
    marginTop: 12,
  },
  jobCardInner: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: BrandColors.gold,
  },
  orgName: {
    fontSize: 12,
    color: '#999',
    marginBottom: 6,
    fontWeight: '500',
  },
  jobTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.primaryDarkBlue,
    marginBottom: 10,
    lineHeight: 20,
  },
  noticeDate: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
  },
  noticeSource: {
    fontSize: 12,
    color: '#999',
  },
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginTop: 0,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  badgeEligible: {
    backgroundColor: '#e8f5e9',
  },
  badgeCheck: {
    backgroundColor: '#fff3e0',
  },
  badgePosts: {
    backgroundColor: '#e0e0e0',
  },
  badgeDeadline: {
    backgroundColor: '#ffebee',
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    color: BrandColors.primaryDarkBlue,
  },
  spacer: {
    height: 20,
  },
});
