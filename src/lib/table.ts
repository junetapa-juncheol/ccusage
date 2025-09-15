/**
 * @fileoverview Table formatting utilities for ccusage
 * @author junetapa-juncheol
 */

import Table from 'cli-table3';
import colors from 'picocolors';
import { FormattedTableRow } from '../types/index.js';

/**
 * Create a formatted table for terminal output
 */
export function createTable(options: {
  head: string[];
  colWidths?: number[];
  style?: 'compact' | 'full';
  colors?: boolean;
}): Table.Table {
  const { head, colWidths, style = 'full', colors: useColors = true } = options;

  const tableOptions: Table.TableConstructorOptions = {
    head: useColors ? head.map(h => colors.cyan(colors.bold(h))) : head,
    style: {
      head: [],
      border: useColors ? ['gray'] : [],
      'padding-left': style === 'compact' ? 1 : 2,
      'padding-right': style === 'compact' ? 1 : 2
    }
  };

  if (colWidths) {
    tableOptions.colWidths = colWidths;
  }

  return new Table(tableOptions);
}

/**
 * Format table row with colors and formatting
 */
export function formatTableRow(
  row: FormattedTableRow,
  options: {
    colors?: boolean;
    highlightValues?: boolean;
  } = {}
): (string | number)[] {
  const { colors: useColors = true, highlightValues = true } = options;

  return Object.values(row).map(value => {
    if (typeof value === 'number') {
      return useColors && highlightValues
        ? colors.green(value.toLocaleString('ko-KR'))
        : value.toLocaleString('ko-KR');
    }

    if (typeof value === 'string') {
      // Highlight currency values
      if (value.startsWith('$')) {
        return useColors && highlightValues ? colors.yellow(value) : value;
      }

      // Highlight model names
      if (value.includes('claude')) {
        return useColors && highlightValues ? colors.blue(value) : value;
      }

      return value;
    }

    return String(value);
  });
}

/**
 * Create summary table
 */
export function createSummaryTable(data: {
  totalTokens: number;
  totalCost: number;
  modelsUsed: string[];
  dateRange?: string;
}): Table.Table {
  const table = createTable({
    head: ['항목', '값']
  });

  table.push(
    ['총 토큰 수', colors.green(data.totalTokens.toLocaleString('ko-KR'))],
    ['총 비용', colors.yellow(`$${data.totalCost.toFixed(6)}`)],
    ['사용된 모델', colors.blue(data.modelsUsed.join(', '))],
  );

  if (data.dateRange) {
    table.push(['기간', data.dateRange]);
  }

  return table;
}

/**
 * Get terminal width for responsive tables
 */
export function getTerminalWidth(): number {
  return process.stdout.columns || 100;
}

/**
 * Determine if table should use compact mode
 */
export function shouldUseCompactMode(force?: boolean): boolean {
  if (force !== undefined) return force;
  return getTerminalWidth() < 100;
}

/**
 * Truncate text to fit column width
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + '...';
}

/**
 * Format duration in minutes to human readable format
 */
export function formatDuration(minutes: number): string {
  if (minutes < 60) {
    return `${Math.round(minutes)}분`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = Math.round(minutes % 60);

  if (hours < 24) {
    return remainingMinutes > 0
      ? `${hours}시간 ${remainingMinutes}분`
      : `${hours}시간`;
  }

  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;

  return remainingHours > 0
    ? `${days}일 ${remainingHours}시간`
    : `${days}일`;
}

/**
 * Create progress bar for live monitoring
 */
export function createProgressBar(
  current: number,
  total: number,
  width: number = 20
): string {
  const percentage = Math.min(current / total, 1);
  const filled = Math.round(width * percentage);
  const empty = width - filled;

  const bar = colors.green('█'.repeat(filled)) + colors.gray('░'.repeat(empty));
  const percent = colors.cyan(`${(percentage * 100).toFixed(1)}%`);

  return `${bar} ${percent}`;
}