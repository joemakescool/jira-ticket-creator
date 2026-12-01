/**
 * Constants for JiraTicketCreator
 * Centralized configuration for reusability
 */

import { CheckSquare, FileText, Bug, Zap, Upload, TrendingUp, AlertCircle, AlertTriangle, Flame, Layout, LayoutGrid, AlignLeft, AlignJustify, Code2, Briefcase, User, ListChecks, Activity, HelpCircle, Table2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { RefinementStyle, CommentType } from '../../types/ticket';

export const COMMON_LABELS = [
  'frontend', 'backend', 'api', 'database', 'security', 'performance',
  'ui', 'ux', 'testing', 'documentation', 'refactor', 'hotfix',
  'feature', 'improvement', 'tech-debt', 'integration', 'mobile',
  'web', 'authentication', 'authorization', 'deployment', 'monitoring'
] as const;

export interface TicketTypeConfig {
  value: 'Task' | 'Story' | 'Bug' | 'Spike' | 'Epic';
  icon: LucideIcon;
  color: string;
}

/**
 * Shared selection tokens.
 *
 * "Selected" is expressed with one accent (blue) everywhere — chips, segmented
 * controls, and cards, in both steps. Previously Type used blue, Priority amber,
 * Template purple and Writing Style indigo, so users had no reliable signal for
 * what "selected" looked like, and amber on Medium priority read as a warning.
 *
 * Category identity (Bug is red, Critical is red, Low is green) is preserved by
 * tinting the chip's *icon* instead of the whole chip — see SEMANTIC_ICON_COLORS.
 */
export const SELECTION_STYLES = {
  selected:
    'bg-blue-50 border-blue-600 text-blue-800 shadow-md shadow-blue-500/20 dark:bg-blue-500/25 dark:border-blue-400 dark:text-blue-100',
  unselected:
    'bg-white/20 border-white/40 text-slate-700 hover:border-white/70 hover:bg-white/30 dark:bg-slate-800/20 dark:border-slate-600 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-700/30',
} as const;

/** Category tints, applied to icons only — never to the selected background. */
export const SEMANTIC_ICON_COLORS: Record<string, string> = {
  // Ticket types
  Task: 'text-blue-600 dark:text-blue-400',
  Story: 'text-emerald-600 dark:text-emerald-400',
  Bug: 'text-red-600 dark:text-red-400',
  Spike: 'text-violet-600 dark:text-violet-400',
  Epic: 'text-orange-600 dark:text-orange-400',
  // Priorities
  Low: 'text-emerald-600 dark:text-emerald-400',
  Medium: 'text-slate-600 dark:text-slate-400',
  High: 'text-orange-600 dark:text-orange-400',
  Critical: 'text-red-600 dark:text-red-400',
};

export const TICKET_TYPES: TicketTypeConfig[] = [
  { value: 'Task', icon: CheckSquare, color: 'blue' },
  { value: 'Story', icon: FileText, color: 'green' },
  { value: 'Bug', icon: Bug, color: 'red' },
  { value: 'Spike', icon: Zap, color: 'purple' },
  { value: 'Epic', icon: Upload, color: 'orange' }
];

export interface PriorityConfig {
  name: 'Low' | 'Medium' | 'High' | 'Critical';
  icon: LucideIcon;
  color: string;
}

export const PRIORITIES: PriorityConfig[] = [
  { name: 'Low', icon: TrendingUp, color: 'green' },
  { name: 'Medium', icon: AlertCircle, color: 'yellow' },
  { name: 'High', icon: AlertTriangle, color: 'orange' },
  { name: 'Critical', icon: Flame, color: 'red' }
];

export interface TemplateConfig {
  name: 'Basic' | 'Detailed';
  icon: LucideIcon;
  description: string;
}

export const TEMPLATES: TemplateConfig[] = [
  { name: 'Basic', icon: Layout, description: 'Simple & concise' },
  { name: 'Detailed', icon: LayoutGrid, description: 'Comprehensive details' }
];

export interface WritingStyleConfig {
  value: RefinementStyle;
  label: string;
  icon: LucideIcon;
  description: string;
  example: string;
}

export const PRIMARY_WRITING_STYLES: WritingStyleConfig[] = [
  {
    value: 'concise',
    label: 'Concise',
    icon: AlignLeft,
    description: 'Brief and to the point',
    example: 'Fix password reset link expiration.\nLinks expire immediately after being sent.\nExpected: links valid for 24 hours.',
  },
  {
    value: 'technical',
    label: 'Technical',
    icon: Code2,
    description: 'Implementation-focused with technical details',
    example: 'Issue: PasswordResetToken.expiry set to\nDateTime.now() instead of\nDateTime.now().addHours(24) in\nAuthService.generateResetToken().',
  },
  {
    value: 'user-story',
    label: 'User Story',
    icon: User,
    description: 'As a [role], I want [feature], so that [benefit]',
    example: 'As a user, I want password reset links to\nremain valid for 24 hours, so that I can\nreset my password without rushing.',
  },
];

export const SECONDARY_WRITING_STYLES: WritingStyleConfig[] = [
  {
    value: 'detailed',
    label: 'Detailed',
    icon: AlignJustify,
    description: 'Thorough with edge cases',
    example: 'Context: Password reset is critical flow.\nProblem: No self-service recovery path.\nProposed: Email-based reset with\ntime-limited tokens and rate limiting.',
  },
  {
    value: 'business',
    label: 'Business',
    icon: Briefcase,
    description: 'Customer impact & ROI focus',
    example: 'Impact: Password reset failures account for\n23% of support tickets ($4.2K/month).\nSuccess: Reduce support tickets by 40%.',
  },
  {
    value: 'acceptance',
    label: 'Criteria',
    icon: ListChecks,
    description: 'Heavy on acceptance criteria',
    example: '- [ ] Valid email receives reset link in 30s\n- [ ] Invalid email shows generic message\n- [ ] Link expires after 24h\n- [ ] Used link cannot be reused',
  },
];

export const WRITING_STYLES: WritingStyleConfig[] = [...PRIMARY_WRITING_STYLES, ...SECONDARY_WRITING_STYLES];

// Adaptive form field hints per ticket type
export interface TicketTypeHint {
  placeholder: string;
  hint: string;
  structuredPrompts?: { label: string; placeholder: string }[];
}

export const TICKET_TYPE_HINTS: Record<string, TicketTypeHint> = {
  Task: {
    placeholder: 'Describe the task to be completed...',
    hint: '',
  },
  Bug: {
    placeholder: 'Describe the bug you encountered...',
    hint: 'Consider including steps to reproduce, expected behavior, and actual behavior.',
    structuredPrompts: [
      { label: 'Steps to Reproduce', placeholder: '1. Go to...\n2. Click on...\n3. Observe...' },
      { label: 'Expected Behavior', placeholder: 'What should happen?' },
      { label: 'Actual Behavior', placeholder: 'What actually happens?' },
    ],
  },
  Story: {
    placeholder: "Describe the feature from the user's perspective...",
    hint: '',
    structuredPrompts: [
      { label: 'As a', placeholder: 'type of user' },
      { label: 'I want', placeholder: 'some feature or capability' },
      { label: 'So that', placeholder: 'some benefit or value' },
    ],
  },
  Epic: {
    placeholder: 'Describe the high-level initiative...',
    hint: 'Consider describing the high-level goal, scope, and key deliverables.',
  },
  Spike: {
    placeholder: 'Describe what you need to investigate...',
    hint: 'What question or uncertainty are you investigating? What\'s the timebox?',
  },
};

export interface CommentTypeConfig {
  value: CommentType;
  label: string;
  icon: LucideIcon;
  description: string;
  placeholder: string;
}

export const COMMENT_TYPE_OPTIONS: CommentTypeConfig[] = [
  {
    value: 'status-update',
    label: 'Status update',
    icon: Activity,
    description: "What's done, what's next, any risks",
    placeholder:
      'e.g. fixed token expiry bug, PR #412 up for review. still need QA on staging. might slip to thurs if review is slow',
  },
  {
    value: 'question',
    label: 'Question',
    icon: HelpCircle,
    description: 'Ask for missing details or a decision',
    placeholder:
      'e.g. does the 24h expiry apply to SSO users too? and should old links show an error page or redirect to login?',
  },
  {
    value: 'detailed',
    label: 'Detailed',
    icon: Table2,
    description: 'Long-form write-up with tables, headings, and structure',
    placeholder:
      'e.g. load test results before/after the caching change: p50 120ms -> 40ms, p99 800ms -> 150ms, error rate 2% -> 0.1%. tested on staging with 500 concurrent users. next step is rolling out to prod behind a feature flag',
  },
];

export const DRAFT_SAVE_DELAY = 2000;
export const TITLE_GENERATION_DELAY = 1000;
export const MIN_DESCRIPTION_FOR_TITLE = 20;
