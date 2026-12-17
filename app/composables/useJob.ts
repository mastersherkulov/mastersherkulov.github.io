import type { Employer, Position, Project } from '#shared/types/profile'

export interface Job extends Position {
  employer: string
  country: string
}

/** Positions of all employers as one career path, in the order of the profile. */
export function listJobs(employers: Employer[]): Job[] {
  return employers.flatMap(({ name, country, positions }) =>
    positions.map(position => ({ ...position, employer: name, country })))
}

/** Texts shown for a job, with its tasks split by whether the portfolio has a page about them. */
export function useJob(job: Job, projects: Project[]) {
  const today = useToday()
  const { startDate, endDate, skills } = job
  // A task that only names a technology is already among the skills.
  const tasks = job.tasks.filter(task => skills.every(({ name }) => name !== task))

  return {
    period: formatPeriod(formatMonthYear(startDate), endDate && formatMonthYear(endDate)),
    duration: formatDuration(startDate, endDate ?? today.value),
    builtProjects: tasks
      .map(task => findTaskProject(task, projects))
      .filter(project => project !== undefined),
    otherTasks: tasks.filter(task => !findTaskProject(task, projects)),
  }
}
