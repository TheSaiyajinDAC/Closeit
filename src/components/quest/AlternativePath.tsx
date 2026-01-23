import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { TOKEN_GATE_CONFIG } from '@/lib/quest';
import {
  CommunitySupportSession,
  TaskType,
  TASK_TEMPLATES,
  ALTERNATIVE_PATH_MIN_POINTS,
  getProgressPercentage,
  getTimeRemaining,
  isAlternativePathComplete,
} from '@/lib/communitySupport';

interface AlternativePathProps {
  session: CommunitySupportSession | null;
  onStart: () => void;
  onAddTask: (type: TaskType, title?: string, description?: string) => void;
  onComplete: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export function AlternativePath({
  session,
  onStart,
  onAddTask,
  onComplete,
  disabled = false,
  isLoading = false,
}: AlternativePathProps) {
  const [selectedTaskType, setSelectedTaskType] = useState<TaskType>('discord');
  const [customTitle, setCustomTitle] = useState('');
  const [customDescription, setCustomDescription] = useState('');

  if (!session) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto scroll-card p-8 sm:p-12"
      >
        <div className="text-center mb-8">
          <motion.span
            className="text-5xl sm:text-6xl mb-4 block"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            ⚔️
          </motion.span>
          <h2 className="font-display text-2xl sm:text-3xl tracking-wider mb-3">
            The Saiyajin Path
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base mb-2">
            Prove your commitment through community support.
          </p>
          <p className="text-xs text-muted-foreground font-script italic mb-6">
            "Time & effort can replace capital"
          </p>
          <p className="text-sm text-muted-foreground mb-6">
            Complete {TOKEN_GATE_CONFIG.alternativePathDays} full day of community support tasks
            ({ALTERNATIVE_PATH_MIN_POINTS} points required)
          </p>
        </div>

        <Button
          onClick={onStart}
          disabled={disabled || isLoading}
          className="w-full font-display tracking-wider"
          size="lg"
        >
          {isLoading ? 'Starting...' : 'Begin Community Support'}
        </Button>
      </motion.div>
    );
  }

  const progress = getProgressPercentage(session);
  const timeRemaining = getTimeRemaining(session);
  const isComplete = isAlternativePathComplete(session);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-2xl mx-auto scroll-card p-8 sm:p-12"
    >
      <div className="text-center mb-8">
        <motion.span
          className="text-5xl sm:text-6xl mb-4 block"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          ⚔️
        </motion.span>
        <h2 className="font-display text-2xl sm:text-3xl tracking-wider mb-3">
          Community Support Progress
        </h2>
        <p className="text-muted-foreground text-sm sm:text-base mb-4">
          {session.totalPoints} / {ALTERNATIVE_PATH_MIN_POINTS} points
        </p>

        {/* Progress Bar */}
        <div className="mb-6">
          <Progress value={progress} className="h-2 mb-2" />
          <p className="text-xs text-muted-foreground">
            {progress}% Complete
          </p>
        </div>

        {/* Time Remaining */}
        <div className="mb-6 p-4 bg-background/50 rounded-lg">
          <p className="text-xs text-muted-foreground mb-2">Time Remaining</p>
          <p className="font-display text-lg">
            {timeRemaining.hours}h {timeRemaining.minutes}m {timeRemaining.seconds}s
          </p>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4 mb-8">
        <h3 className="font-display text-lg tracking-wider mb-4">Your Tasks</h3>
        {session.tasks.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-8">
            No tasks yet. Add your first task below.
          </p>
        ) : (
          session.tasks.map((task) => (
            <motion.div
              key={task.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                'p-4 border border-border rounded-lg',
                task.status === 'verified' && 'bg-primary/5 border-primary/30',
                task.status === 'rejected' && 'bg-destructive/5 border-destructive/30'
              )}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h4 className="font-display text-sm tracking-wider mb-1">
                    {task.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-2">
                    {task.description}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className={cn(
                      'text-xs px-2 py-1 rounded',
                      task.status === 'verified' && 'bg-primary/20 text-primary',
                      task.status === 'completed' && 'bg-muted text-muted-foreground',
                      task.status === 'in_progress' && 'bg-blue-500/20 text-blue-500',
                      task.status === 'rejected' && 'bg-destructive/20 text-destructive',
                      task.status === 'pending' && 'bg-muted/50 text-muted-foreground'
                    )}>
                      {task.status}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {task.points} points
                    </span>
                  </div>
                </div>
              </div>
              {task.proof && (
                <p className="text-xs text-muted-foreground mt-2">
                  Proof: {task.proof}
                </p>
              )}
              {task.rejectionReason && (
                <p className="text-xs text-destructive mt-2">
                  Rejected: {task.rejectionReason}
                </p>
              )}
            </motion.div>
          ))
        )}
      </div>

      {/* Add Task Form */}
      {!isComplete && (
        <div className="border-t border-border/30 pt-6">
          <h3 className="font-display text-lg tracking-wider mb-4">Add Task</h3>
          
          <div className="space-y-4">
            <div>
              <label className="text-xs text-muted-foreground mb-2 block">
                Task Type
              </label>
              <select
                value={selectedTaskType}
                onChange={(e) => setSelectedTaskType(e.target.value as TaskType)}
                className="w-full p-2 border border-border rounded-lg bg-background"
              >
                {Object.keys(TASK_TEMPLATES).map((type) => (
                  <option key={type} value={type}>
                    {TASK_TEMPLATES[type as TaskType].title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-2 block">
                Custom Title (optional)
              </label>
              <input
                type="text"
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={TASK_TEMPLATES[selectedTaskType].title}
                className="w-full p-2 border border-border rounded-lg bg-background"
              />
            </div>

            <div>
              <label className="text-xs text-muted-foreground mb-2 block">
                Custom Description (optional)
              </label>
              <textarea
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                placeholder={TASK_TEMPLATES[selectedTaskType].description}
                rows={3}
                className="w-full p-2 border border-border rounded-lg bg-background"
              />
            </div>

            <Button
              onClick={() => {
                onAddTask(
                  selectedTaskType,
                  customTitle || undefined,
                  customDescription || undefined
                );
                setCustomTitle('');
                setCustomDescription('');
              }}
              disabled={disabled || isLoading}
              variant="outline"
              className="w-full font-display tracking-wider"
            >
              Add Task
            </Button>
          </div>
        </div>
      )}

      {/* Complete Button */}
      {isComplete && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-border/30 pt-6"
        >
          <p className="text-sm text-muted-foreground mb-4 text-center">
            You've completed the community support requirement!
          </p>
          <Button
            onClick={onComplete}
            disabled={disabled || isLoading}
            className="w-full font-display tracking-wider"
            size="lg"
          >
            {isLoading ? 'Processing...' : 'Complete Alternative Path'}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}
