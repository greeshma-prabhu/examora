import type { Job } from '@/constants/jobsData';

export type JobStatus = 'open' | 'upcoming' | 'closed' | 'unknown';

const DAY_IN_MILLISECONDS = 24 * 60 * 60 * 1000;

function parseLocalDate(value: string | null | undefined): Date | null {
  if (!value) return null;

  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);
  const date = new Date(year, month - 1, day);

  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }

  return date;
}

function dateOrdinal(date: Date): number {
  return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY_IN_MILLISECONDS;
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short' }).format(date);
}

export function getJobStatus(job: Job): { status: JobStatus; label: string } {
  const lastDate = parseLocalDate(job.last_date);
  if (!lastDate) return { status: 'unknown', label: 'Dates not confirmed' };

  const today = new Date();
  const todayOrdinal = dateOrdinal(today);
  const startDate = parseLocalDate(job.start_date);

  if (startDate && dateOrdinal(startDate) > todayOrdinal) {
    return { status: 'upcoming', label: `Opens ${formatDate(startDate)}` };
  }

  const daysLeft = dateOrdinal(lastDate) - todayOrdinal;
  if (daysLeft >= 0) {
    const label = daysLeft === 0
      ? 'Last day today'
      : `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} left`;
    return { status: 'open', label };
  }

  return { status: 'closed', label: `Closed ${formatDate(lastDate)}` };
}

export function isRealJob(job: Job): boolean {
  return job.source != null;
}

export function sortJobsByStatus(jobs: Job[]): Job[] {
  const statusOrder: Record<JobStatus, number> = {
    open: 0,
    upcoming: 1,
    unknown: 2,
    closed: 3,
  };

  return jobs
    .map((job, index) => ({ job, index }))
    .sort(({ job: first, index: firstIndex }, { job: second, index: secondIndex }) => {
      const firstIsSample = !isRealJob(first);
      const secondIsSample = !isRealJob(second);
      if (firstIsSample !== secondIsSample) return firstIsSample ? 1 : -1;
      if (firstIsSample) return firstIndex - secondIndex;

      const firstStatus = getJobStatus(first).status;
      const secondStatus = getJobStatus(second).status;
      const statusDifference = statusOrder[firstStatus] - statusOrder[secondStatus];
      if (statusDifference !== 0) return statusDifference;

      if (firstStatus === 'open' && first.last_date && second.last_date) {
        return first.last_date.localeCompare(second.last_date) || firstIndex - secondIndex;
      }
      if (firstStatus === 'closed' && first.last_date && second.last_date) {
        return second.last_date.localeCompare(first.last_date) || firstIndex - secondIndex;
      }
      return firstIndex - secondIndex;
    })
    .map(({ job }) => job);
}

export const JOB_STATUS_COLORS: Record<JobStatus, { backgroundColor: string; color: string }> = {
  open: { backgroundColor: '#EAF3DE', color: '#3B6D11' },
  upcoming: { backgroundColor: '#E8F1FC', color: '#185FA5' },
  closed: { backgroundColor: '#E8E8E8', color: '#555' },
  unknown: { backgroundColor: '#FAEEDA', color: '#854F0B' },
};
