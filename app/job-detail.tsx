import React, { useEffect, useState } from 'react';
import {
  StyleSheet,
  ScrollView,
  View,
  TouchableOpacity,
  SafeAreaView,
  Linking,
} from 'react-native';
import { useRouter, useLocalSearchParams, Stack } from 'expo-router';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { BrandColors } from '@/constants/theme';
import type { Job } from '@/constants/jobsData';
import { getJobStatus, isRealJob, JOB_STATUS_COLORS } from '@/lib/jobStatus';
import { supabase } from '@/lib/supabase';

export default function JobDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [noticeError, setNoticeError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchJob = async () => {
      const jobId = Number(id);
      if (!Number.isInteger(jobId)) {
        setError('Invalid job ID.');
        setLoading(false);
        return;
      }

      const { data, error: fetchError } = await supabase
        .from('jobs')
        .select('*')
        .eq('id', jobId)
        .single();

      if (!isMounted) return;

      if (fetchError) {
        setError(fetchError.message);
      } else {
        setJob(data);
      }
      setLoading(false);
    };

    fetchJob().catch((fetchError: unknown) => {
      if (!isMounted) return;
      setError(fetchError instanceof Error ? fetchError.message : 'Failed to load job.');
      setLoading(false);
    });

    return () => {
      isMounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>Loading...</ThemedText>
      </ThemedView>
    );
  }

  if (error || !job) {
    return (
      <ThemedView style={styles.container}>
        <ThemedText>{error ?? 'Job not found.'}</ThemedText>
      </ThemedView>
    );
  }

  const timeline = [
    { step: 'Notification Released', status: 'done' as const },
    { step: 'Applications Open', status: 'done' as const },
    { step: 'Admit Card', status: 'current' as const },
    { step: 'Exam Date', status: 'upcoming' as const },
    { step: 'Result', status: 'upcoming' as const },
  ];

  const getDotColor = (status: string) => {
    if (status === 'done') return '#3B6D11';
    if (status === 'current') return '#185FA5';
    return '#ccc';
  };

  const realJob = isRealJob(job);
  const jobStatus = realJob ? getJobStatus(job) : null;

  const openOfficialNotice = () => {
    if (!job.source_url) {
      setNoticeError('Official notice link is not available.');
      return;
    }

    Linking.openURL(job.source_url).catch((openError: unknown) => {
      setNoticeError(openError instanceof Error ? openError.message : 'Could not open the official notice.');
    });
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView style={styles.safeArea}>
        <ThemedView style={styles.container}>
          {/* HERO HEADER */}
        <View style={styles.heroHeader}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <ThemedText style={styles.backText}>← Back</ThemedText>
          </TouchableOpacity>
          
          <ThemedText style={styles.orgName}>{job.org}</ThemedText>
          <ThemedText style={styles.jobTitle}>{job.title}</ThemedText>

          {realJob && jobStatus ? (
            <View style={[styles.badgeHeader, { backgroundColor: JOB_STATUS_COLORS[jobStatus.status].backgroundColor }]}>
              <ThemedText style={[styles.badgeHeaderText, { color: JOB_STATUS_COLORS[jobStatus.status].color }]}>
                {jobStatus.label}
              </ThemedText>
            </View>
          ) : (
            <View style={styles.badgeRowHeader}>
              {job.posts != null && (
                <View style={styles.badgeHeader}>
                  <ThemedText style={styles.badgeHeaderText}>{job.posts} posts</ThemedText>
                </View>
              )}
              {job.deadline && (
                <View style={styles.badgeHeader}>
                  <ThemedText style={styles.badgeHeaderText}>Close {job.deadline}</ThemedText>
                </View>
              )}
            </View>
          )}
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={styles.scrollContent}>
          {realJob ? (
            <View style={styles.section}>
              <View style={styles.realJobDate}>
                <ThemedText style={styles.gridLabel}>Applications open</ThemedText>
                <ThemedText style={styles.gridValue}>{job.start_date ?? 'Not announced'}</ThemedText>
              </View>
              <View style={styles.realJobDate}>
                <ThemedText style={styles.gridLabel}>Last date</ThemedText>
                <ThemedText style={styles.gridValue}>{job.last_date ?? 'Not confirmed'}</ThemedText>
              </View>
              <TouchableOpacity style={styles.applyButton} onPress={openOfficialNotice}>
                <ThemedText style={styles.applyButtonText}>View official notice</ThemedText>
              </TouchableOpacity>
              {jobStatus?.status !== 'closed' && (
                <TouchableOpacity style={styles.reminderButton} onPress={openOfficialNotice}>
                  <ThemedText style={styles.reminderButtonText}>Apply Now</ThemedText>
                </TouchableOpacity>
              )}
              <ThemedText style={styles.sourceText}>
                Source: Staff Selection Commission (ssc.gov.in)
              </ThemedText>
              {noticeError && <ThemedText style={styles.noticeError}>{noticeError}</ThemedText>}
            </View>
          ) : (
            <>
          {/* AI SUMMARY CARD */}
          <View style={styles.aiCard}>
            <ThemedText style={styles.aiCardLabel}>✦ AI Summary</ThemedText>
            <ThemedText style={styles.aiCardText}>
              Graduate eligible. Age 18-32 years with OBC/SC/ST relaxation available. Multi-stage exam. Check official notification for full eligibility details.
            </ThemedText>
          </View>

          {/* KEY DETAILS */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Key Details</ThemedText>
            <View style={styles.gridContainer}>
              <View style={styles.gridCell}>
                <ThemedText style={styles.gridLabel}>Vacancies</ThemedText>
                <ThemedText style={styles.gridValue}>{job.posts}</ThemedText>
              </View>
              <View style={styles.gridCell}>
                <ThemedText style={styles.gridLabel}>Age Limit</ThemedText>
                <ThemedText style={styles.gridValue}>18-32 years</ThemedText>
              </View>
              <View style={styles.gridCell}>
                <ThemedText style={styles.gridLabel}>Qualification</ThemedText>
                <ThemedText style={styles.gridValue}>Any Graduate</ThemedText>
              </View>
              <View style={styles.gridCell}>
                <ThemedText style={styles.gridLabel}>Salary</ThemedText>
                <ThemedText style={styles.gridValue}>₹25,500 - ₹81,100</ThemedText>
              </View>
            </View>
          </View>

          {/* EXAM TIMELINE */}
          <View style={styles.section}>
            <ThemedText style={styles.sectionTitle}>Exam Timeline</ThemedText>
            <View style={styles.timelineContainer}>
              {timeline.map((item, index) => (
                <View key={index}>
                  <View style={styles.timelineStep}>
                    <View style={[
                      styles.timelineDot,
                      { backgroundColor: getDotColor(item.status) }
                    ]} />
                    <ThemedText style={styles.timelineText}>{item.step}</ThemedText>
                  </View>
                  {index < timeline.length - 1 && (
                    <View style={styles.timelineLine} />
                  )}
                </View>
              ))}
            </View>
          </View>

          {/* BOTTOM BUTTONS - Inside ScrollView but sticky effect handled with padding */}
          <View style={styles.buttonsContainer}>
            <TouchableOpacity style={styles.applyButton} onPress={() => {}}>
              <ThemedText style={styles.applyButtonText}>Apply Now</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.reminderButton} onPress={() => {}}>
              <ThemedText style={styles.reminderButtonText}>Save & Set Reminder</ThemedText>
            </TouchableOpacity>
          </View>
            </>
          )}
        </ScrollView>
        </ThemedView>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BrandColors.primaryDarkBlue,
  },
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  heroHeader: {
    backgroundColor: BrandColors.primaryDarkBlue,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
  },
  backButton: {
    marginBottom: 12,
  },
  backText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  orgName: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.7)',
    marginBottom: 4,
    fontWeight: '500',
  },
  jobTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 10,
    lineHeight: 26,
  },
  badgeRowHeader: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10,
  },
  badgeHeader: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeHeaderText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#fff',
  },
  realJobDate: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
    marginBottom: 10,
  },
  sourceText: {
    marginTop: 16,
    fontSize: 12,
    color: '#666',
  },
  noticeError: {
    marginTop: 8,
    fontSize: 12,
    color: '#A32D2D',
  },
  scrollContent: {
    flex: 1,
  },
  aiCard: {
    margin: 16,
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#eee',
  },
  aiCardLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: BrandColors.gold,
    marginBottom: 6,
  },
  aiCardText: {
    fontSize: 13,
    color: '#444',
    lineHeight: 20,
  },
  section: {
    marginHorizontal: 16,
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.primaryDarkBlue,
    marginBottom: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  gridCell: {
    width: '48%',
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    borderWidth: 1,
    borderColor: '#f0f0f0',
  },
  gridLabel: {
    fontSize: 11,
    color: '#999',
    marginBottom: 6,
    fontWeight: '500',
  },
  gridValue: {
    fontSize: 13,
    fontWeight: '700',
    color: BrandColors.primaryDarkBlue,
  },
  timelineContainer: {
    flexDirection: 'column',
  },
  timelineStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
  },
  timelineDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginTop: 2,
  },
  timelineLine: {
    width: 2,
    height: 16,
    backgroundColor: '#e0e0e0',
    marginLeft: 5,
    marginVertical: 2,
  },
  timelineText: {
    marginLeft: 12,
    fontSize: 13,
    color: '#333',
    fontWeight: '500',
  },
  buttonsContainer: {
    marginHorizontal: 16,
    marginVertical: 16,
  },
  applyButton: {
    width: '100%',
    backgroundColor: BrandColors.primaryDarkBlue,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
  },
  applyButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#fff',
  },
  reminderButton: {
    width: '100%',
    marginTop: 10,
    borderWidth: 1.5,
    borderColor: BrandColors.primaryDarkBlue,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    backgroundColor: 'transparent',
  },
  reminderButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: BrandColors.primaryDarkBlue,
  },
});
