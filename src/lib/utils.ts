/**
 * @fileoverview Utility functions for ccusage
 * @author junetapa-juncheol
 */

import { homedir } from 'os';
import { join } from 'path';
import { existsSync, readFileSync } from 'fs';
import { ClaudeUsageData, ModelPricing } from '../types/index.js';

/**
 * Get the Claude data directory path
 */
export function getClaudeDataPath(): string {
  const defaultPath = join(homedir(), '.claude', 'projects');
  return defaultPath;
}

/**
 * Format number with Korean locale
 */
export function formatNumber(num: number, locale: string = 'ko-KR'): string {
  return new Intl.NumberFormat(locale).format(num);
}

/**
 * Format currency in USD with Korean locale
 */
export function formatCurrency(amount: number, locale: string = 'ko-KR'): string {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 6
  }).format(amount);
}

/**
 * Format date with Korean locale
 */
export function formatDate(date: Date | string, locale: string = 'ko-KR'): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString(locale, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  });
}

/**
 * Parse date string from various formats
 */
export function parseDate(dateStr: string): Date {
  // Support formats: YYYY-MM-DD, YYYYMMDD
  if (dateStr.length === 8) {
    const year = dateStr.substring(0, 4);
    const month = dateStr.substring(4, 6);
    const day = dateStr.substring(6, 8);
    return new Date(`${year}-${month}-${day}`);
  }
  return new Date(dateStr);
}

/**
 * Check if date is within range
 */
export function isDateInRange(date: Date, since?: string, until?: string): boolean {
  if (since && date < parseDate(since)) return false;
  if (until && date > parseDate(until)) return false;
  return true;
}

/**
 * Calculate cost based on token usage and model pricing
 */
export function calculateCost(
  data: ClaudeUsageData,
  pricing: ModelPricing
): number {
  const modelPricing = pricing[data.model];
  if (!modelPricing) {
    console.warn(`Unknown model: ${data.model}`);
    return 0;
  }

  let cost = 0;

  // Input tokens cost
  cost += data.input_tokens / modelPricing.input_tokens_per_dollar;

  // Output tokens cost
  cost += data.output_tokens / modelPricing.output_tokens_per_dollar;

  // Cache creation tokens cost
  if (data.cache_creation_tokens && modelPricing.cache_creation_tokens_per_dollar) {
    cost += data.cache_creation_tokens / modelPricing.cache_creation_tokens_per_dollar;
  }

  // Cache read tokens cost
  if (data.cache_read_tokens && modelPricing.cache_read_tokens_per_dollar) {
    cost += data.cache_read_tokens / modelPricing.cache_read_tokens_per_dollar;
  }

  return cost;
}

/**
 * Get default model pricing (hardcoded for offline use)
 */
export function getDefaultModelPricing(): ModelPricing {
  return {
    'claude-3-5-sonnet-20241022': {
      input_tokens_per_dollar: 333333, // $3 per million input tokens
      output_tokens_per_dollar: 66667,  // $15 per million output tokens
      cache_creation_tokens_per_dollar: 100000, // $10 per million cache creation tokens
      cache_read_tokens_per_dollar: 3333333     // $0.30 per million cache read tokens
    },
    'claude-3-5-haiku-20241022': {
      input_tokens_per_dollar: 4000000, // $0.25 per million input tokens
      output_tokens_per_dollar: 800000,  // $1.25 per million output tokens
    },
    'claude-3-opus-20240229': {
      input_tokens_per_dollar: 66667,   // $15 per million input tokens
      output_tokens_per_dollar: 13333   // $75 per million output tokens
    },
    'claude-sonnet-4-20250514': {
      input_tokens_per_dollar: 200000,  // $5 per million input tokens
      output_tokens_per_dollar: 40000   // $25 per million output tokens
    }
  };
}

/**
 * Load and parse JSONL file
 */
export function loadJsonlFile(filePath: string): ClaudeUsageData[] {
  if (!existsSync(filePath)) {
    throw new Error(`파일을 찾을 수 없습니다: ${filePath}`);
  }

  const content = readFileSync(filePath, 'utf8');
  const lines = content.trim().split('\n').filter(line => line.trim());

  return lines.map((line, index) => {
    try {
      return JSON.parse(line) as ClaudeUsageData;
    } catch (error) {
      throw new Error(`라인 ${index + 1}에서 JSON 파싱 오류: ${error}`);
    }
  });
}

/**
 * Group data by date
 */
export function groupByDate(data: ClaudeUsageData[], timezone: string = 'Asia/Seoul'): Map<string, ClaudeUsageData[]> {
  const groups = new Map<string, ClaudeUsageData[]>();

  data.forEach(item => {
    const date = new Date(item.timestamp);
    const dateStr = date.toLocaleDateString('ko-KR', {
      timeZone: timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });

    if (!groups.has(dateStr)) {
      groups.set(dateStr, []);
    }
    groups.get(dateStr)!.push(item);
  });

  return groups;
}

/**
 * Get unique values from array
 */
export function getUnique<T>(array: T[]): T[] {
  return [...new Set(array)];
}