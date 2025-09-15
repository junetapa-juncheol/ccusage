/**
 * @fileoverview Daily usage report command
 * @author junetapa-juncheol
 */

import { Command } from 'commander';
import { consola } from 'consola';
import { join } from 'path';
import { existsSync } from 'fs';
import {
  getClaudeDataPath,
  loadJsonlFile,
  groupByDate,
  isDateInRange,
  formatCurrency,
  formatNumber,
  getDefaultModelPricing,
  calculateCost,
  getUnique
} from '../lib/utils.js';
import { createTable, formatTableRow, createSummaryTable } from '../lib/table.js';
import { CliOptions, DailyReport, ClaudeUsageData } from '../types/index.js';

export const dailyCommand = new Command('daily')
  .description('일별 토큰 사용량 및 비용 리포트')
  .option('--since <date>', '시작 날짜 (YYYY-MM-DD 또는 YYYYMMDD)')
  .option('--until <date>', '종료 날짜 (YYYY-MM-DD 또는 YYYYMMDD)')
  .option('--json', 'JSON 형식으로 출력')
  .option('--breakdown', '모델별 비용 분석 표시')
  .option('--instances', '프로젝트/인스턴스별 그룹핑')
  .option('--project <name>', '특정 프로젝트로 필터')
  .option('--compact', '컴팩트 테이블 모드 강제 사용')
  .action(async (options: CliOptions) => {
    try {
      consola.start('일별 사용량 리포트를 생성하는 중...');

      const dataPath = getClaudeDataPath();
      if (!existsSync(dataPath)) {
        consola.error(`Claude 데이터 디렉토리를 찾을 수 없습니다: ${dataPath}`);
        process.exit(1);
      }

      // Load usage data
      const usageFilePath = join(dataPath, 'usage.jsonl');
      if (!existsSync(usageFilePath)) {
        consola.error(`사용량 파일을 찾을 수 없습니다: ${usageFilePath}`);
        process.exit(1);
      }

      const rawData = loadJsonlFile(usageFilePath);
      consola.info(`${rawData.length}개의 사용량 기록을 로드했습니다.`);

      // Filter data
      let filteredData = rawData.filter(item => {
        const date = new Date(item.timestamp);

        // Date range filter
        if (!isDateInRange(date, options.since, options.until)) {
          return false;
        }

        // Project filter
        if (options.project && item.project_name !== options.project) {
          return false;
        }

        return true;
      });

      if (filteredData.length === 0) {
        consola.warn('필터 조건에 맞는 데이터가 없습니다.');
        return;
      }

      // Group by date
      const dailyGroups = groupByDate(filteredData, 'Asia/Seoul');
      const pricing = getDefaultModelPricing();

      // Generate daily reports
      const dailyReports: DailyReport[] = [];

      for (const [dateStr, dayData] of dailyGroups) {
        const report: DailyReport = {
          date: dateStr,
          total_tokens: 0,
          input_tokens: 0,
          output_tokens: 0,
          cache_creation_tokens: 0,
          cache_read_tokens: 0,
          total_cost: 0,
          models_used: [],
          sessions: 0
        };

        const uniqueSessions = new Set<string>();
        const uniqueModels = new Set<string>();

        dayData.forEach(item => {
          report.input_tokens += item.input_tokens;
          report.output_tokens += item.output_tokens;
          report.cache_creation_tokens += item.cache_creation_tokens || 0;
          report.cache_read_tokens += item.cache_read_tokens || 0;
          report.total_cost += calculateCost(item, pricing);

          uniqueSessions.add(item.session_id);
          uniqueModels.add(item.model);
        });

        report.total_tokens = report.input_tokens + report.output_tokens +
                             report.cache_creation_tokens + report.cache_read_tokens;
        report.sessions = uniqueSessions.size;
        report.models_used = Array.from(uniqueModels);

        dailyReports.push(report);
      }

      // Sort by date
      dailyReports.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

      if (options.json) {
        console.log(JSON.stringify(dailyReports, null, 2));
        return;
      }

      // Create and display table
      const table = createTable({
        head: ['날짜', '총 토큰', '입력', '출력', '캐시 생성', '캐시 읽기', '비용 (USD)', '모델', '세션'],
        style: options.compact ? 'compact' : 'full'
      });

      dailyReports.forEach(report => {
        const row = formatTableRow({
          date: report.date,
          total_tokens: report.total_tokens,
          input_tokens: report.input_tokens,
          output_tokens: report.output_tokens,
          cache_creation: report.cache_creation_tokens,
          cache_read: report.cache_read_tokens,
          cost: formatCurrency(report.total_cost),
          models: report.models_used.join(', '),
          sessions: report.sessions
        });

        table.push(row);
      });

      console.log('\\n📊 일별 사용량 리포트\\n');
      console.log(table.toString());

      // Summary
      const totalTokens = dailyReports.reduce((sum, r) => sum + r.total_tokens, 0);
      const totalCost = dailyReports.reduce((sum, r) => sum + r.total_cost, 0);
      const allModels = getUnique(dailyReports.flatMap(r => r.models_used));

      const summaryTable = createSummaryTable({
        totalTokens,
        totalCost,
        modelsUsed: allModels,
        dateRange: dailyReports.length > 0
          ? `${dailyReports[0].date} ~ ${dailyReports[dailyReports.length - 1].date}`
          : undefined
      });

      console.log('\\n📈 요약\\n');
      console.log(summaryTable.toString());

      consola.success(`일별 리포트 생성 완료 (${dailyReports.length}일간 데이터)`);

    } catch (error) {
      consola.error('일별 리포트 생성 중 오류:', error);
      process.exit(1);
    }
  });