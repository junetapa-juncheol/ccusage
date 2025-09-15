/**
 * @fileoverview Type definitions for ccusage
 * @author junetapa-juncheol
 */

export interface ClaudeUsageData {
  timestamp: string;
  session_id: string;
  project_name?: string;
  model: string;
  input_tokens: number;
  output_tokens: number;
  cache_creation_tokens?: number;
  cache_read_tokens?: number;
  cost_usd: number;
}

export interface DailyReport {
  date: string;
  total_tokens: number;
  input_tokens: number;
  output_tokens: number;
  cache_creation_tokens: number;
  cache_read_tokens: number;
  total_cost: number;
  models_used: string[];
  sessions: number;
}

export interface MonthlyReport {
  month: string;
  daily_reports: DailyReport[];
  total_tokens: number;
  total_cost: number;
  models_used: string[];
  total_sessions: number;
}

export interface SessionReport {
  session_id: string;
  start_time: string;
  end_time: string;
  duration_minutes: number;
  total_tokens: number;
  total_cost: number;
  models_used: string[];
  project_name?: string;
}

export interface BlockReport {
  block_start: string;
  block_end: string;
  sessions: SessionReport[];
  total_tokens: number;
  total_cost: number;
  is_active: boolean;
}

export interface CliOptions {
  debug?: boolean;
  json?: boolean;
  since?: string;
  until?: string;
  breakdown?: boolean;
  instances?: boolean;
  project?: string;
  locale?: string;
  timezone?: string;
  compact?: boolean;
  live?: boolean;
  offline?: boolean;
}

export interface ModelPricing {
  [model: string]: {
    input_tokens_per_dollar: number;
    output_tokens_per_dollar: number;
    cache_creation_tokens_per_dollar?: number;
    cache_read_tokens_per_dollar?: number;
  };
}

export interface FormattedTableRow {
  [key: string]: string | number;
}