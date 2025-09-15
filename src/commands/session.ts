/**
 * @fileoverview Session usage report command
 * @author junetapa-juncheol
 */

import { Command } from 'commander';
import { consola } from 'consola';
import { createTable, createSummaryTable } from '../lib/table.js';
import { CliOptions } from '../types/index.js';

export const sessionCommand = new Command('session')
  .description('세션별 토큰 사용량 및 비용 리포트')
  .option('--json', 'JSON 형식으로 출력')
  .option('--compact', '컴팩트 테이블 모드 강제 사용')
  .action(async (options: CliOptions) => {
    try {
      consola.info('세션별 리포트 기능은 현재 개발 중입니다.');
      console.log('🚧 이 기능은 향후 버전에서 제공될 예정입니다.');
    } catch (error) {
      consola.error('세션별 리포트 생성 중 오류:', error);
      process.exit(1);
    }
  });