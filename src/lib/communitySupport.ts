/**
 * Community Support Task System
 * Alternative path verification for token gate (Saiyajin path)
 * Users must complete 1 full day of community support tasks
 */

import { generateUUID } from './utils';

export type TaskStatus = 'pending' | 'in_progress' | 'completed' | 'verified' | 'rejected';
export type TaskType = 'discord' | 'twitter' | 'github' | 'content' | 'translation' | 'moderation' | 'other';

export interface CommunityTask {
  id: string;
  type: TaskType;
  title: string;
  description: string;
  status: TaskStatus;
  assignedAt?: string;
  completedAt?: string;
  verifiedAt?: string;
  verifiedBy?: string; // Verifier wallet address or admin ID
  proof?: string; // Link or proof of completion
  rejectionReason?: string;
  points: number; // Points awarded for completion
}

export interface CommunitySupportSession {
  id: string;
  walletAddress: string;
  questId: string;
  startedAt: string;
  completedAt?: string;
  totalPoints: number;
  tasks: CommunityTask[];
  verified: boolean;
  verifiedAt?: string;
  verifiedBy?: string;
}

// Task templates for different types
export const TASK_TEMPLATES: Record<TaskType, Omit<CommunityTask, 'id' | 'status' | 'assignedAt'>> = {
  discord: {
    type: 'discord',
    title: 'Discord Community Support',
    description: 'Help answer questions in Discord, moderate discussions, or assist new members',
    points: 10,
  },
  twitter: {
    type: 'twitter',
    title: 'Twitter Engagement',
    description: 'Engage with community tweets, share content, or help spread awareness',
    points: 5,
  },
  github: {
    type: 'github',
    title: 'GitHub Contribution',
    description: 'Contribute code, documentation, or bug reports to the project',
    points: 15,
  },
  content: {
    type: 'content',
    title: 'Content Creation',
    description: 'Create educational content, tutorials, or community resources',
    points: 20,
  },
  translation: {
    type: 'translation',
    title: 'Translation Work',
    description: 'Translate content to help expand the community globally',
    points: 15,
  },
  moderation: {
    type: 'moderation',
    title: 'Community Moderation',
    description: 'Help moderate community spaces and maintain a positive environment',
    points: 10,
  },
  other: {
    type: 'other',
    title: 'Other Community Support',
    description: 'Other forms of community support and contribution',
    points: 10,
  },
};

// Minimum points required to complete alternative path (1 full day of work)
export const ALTERNATIVE_PATH_MIN_POINTS = 100; // Equivalent to 1 full day of community support

/**
 * Create a new community support session
 */
export function createCommunitySupportSession(
  walletAddress: string,
  questId: string
): CommunitySupportSession {
  return {
    id: generateUUID(),
    walletAddress,
    questId,
    startedAt: new Date().toISOString(),
    totalPoints: 0,
    tasks: [],
    verified: false,
  };
}

/**
 * Add a task to a community support session
 */
export function addTaskToSession(
  session: CommunitySupportSession,
  taskType: TaskType,
  title?: string,
  description?: string
): CommunitySupportSession {
  const template = TASK_TEMPLATES[taskType];
  const task: CommunityTask = {
    id: generateUUID(),
    type: taskType,
    title: title || template.title,
    description: description || template.description,
    status: 'pending',
    points: template.points,
  };

  return {
    ...session,
    tasks: [...session.tasks, task],
  };
}

/**
 * Start a task (mark as in_progress)
 */
export function startTask(
  session: CommunitySupportSession,
  taskId: string
): CommunitySupportSession {
  const updatedTasks = session.tasks.map(task => {
    if (task.id === taskId && task.status === 'pending') {
      return {
        ...task,
        status: 'in_progress',
        assignedAt: new Date().toISOString(),
      };
    }
    return task;
  });

  return {
    ...session,
    tasks: updatedTasks,
  };
}

/**
 * Complete a task (mark as completed, awaiting verification)
 */
export function completeTask(
  session: CommunitySupportSession,
  taskId: string,
  proof?: string
): CommunitySupportSession {
  const updatedTasks = session.tasks.map(task => {
    if (task.id === taskId && task.status === 'in_progress') {
      return {
        ...task,
        status: 'completed',
        completedAt: new Date().toISOString(),
        proof,
      };
    }
    return task;
  });

  // Calculate total points
  const totalPoints = updatedTasks
    .filter(t => t.status === 'completed' || t.status === 'verified')
    .reduce((sum, t) => sum + t.points, 0);

  return {
    ...session,
    tasks: updatedTasks,
    totalPoints,
  };
}

/**
 * Verify a task (admin/verifier action)
 */
export function verifyTask(
  session: CommunitySupportSession,
  taskId: string,
  verifiedBy: string
): CommunitySupportSession {
  const updatedTasks = session.tasks.map(task => {
    if (task.id === taskId && task.status === 'completed') {
      return {
        ...task,
        status: 'verified',
        verifiedAt: new Date().toISOString(),
        verifiedBy,
      };
    }
    return task;
  });

  // Calculate total points
  const totalPoints = updatedTasks
    .filter(t => t.status === 'verified')
    .reduce((sum, t) => sum + t.points, 0);

  // Check if alternative path is complete
  const verified = totalPoints >= ALTERNATIVE_PATH_MIN_POINTS;

  return {
    ...session,
    tasks: updatedTasks,
    totalPoints,
    verified,
    verifiedAt: verified ? new Date().toISOString() : session.verifiedAt,
    verifiedBy: verified ? verifiedBy : session.verifiedBy,
    completedAt: verified ? new Date().toISOString() : session.completedAt,
  };
}

/**
 * Reject a task
 */
export function rejectTask(
  session: CommunitySupportSession,
  taskId: string,
  verifiedBy: string,
  reason: string
): CommunitySupportSession {
  const updatedTasks = session.tasks.map(task => {
    if (task.id === taskId && task.status === 'completed') {
      return {
        ...task,
        status: 'rejected',
        verifiedBy,
        rejectionReason: reason,
      };
    }
    return task;
  });

  // Recalculate total points (exclude rejected tasks)
  const totalPoints = updatedTasks
    .filter(t => t.status === 'verified')
    .reduce((sum, t) => sum + t.points, 0);

  return {
    ...session,
    tasks: updatedTasks,
    totalPoints,
    verified: totalPoints >= ALTERNATIVE_PATH_MIN_POINTS,
  };
}

/**
 * Check if alternative path is complete
 */
export function isAlternativePathComplete(session: CommunitySupportSession): boolean {
  return session.verified && session.totalPoints >= ALTERNATIVE_PATH_MIN_POINTS;
}

/**
 * Get progress percentage
 */
export function getProgressPercentage(session: CommunitySupportSession): number {
  return Math.min(100, Math.round((session.totalPoints / ALTERNATIVE_PATH_MIN_POINTS) * 100));
}

/**
 * Get time remaining estimate (1 full day = 24 hours)
 */
export function getTimeRemaining(session: CommunitySupportSession): {
  hours: number;
  minutes: number;
  seconds: number;
} {
  const startedAt = new Date(session.startedAt).getTime();
  const now = Date.now();
  const elapsed = now - startedAt;
  const oneDayMs = 24 * 60 * 60 * 1000;
  const remaining = Math.max(0, oneDayMs - elapsed);

  const hours = Math.floor(remaining / (1000 * 60 * 60));
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000);

  return { hours, minutes, seconds };
}

/**
 * Check if session has expired (more than 1 day)
 */
export function hasSessionExpired(session: CommunitySupportSession): boolean {
  const startedAt = new Date(session.startedAt).getTime();
  const now = Date.now();
  const oneDayMs = 24 * 60 * 60 * 1000;
  return now - startedAt > oneDayMs;
}
