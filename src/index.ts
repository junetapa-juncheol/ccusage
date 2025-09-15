#!/usr/bin/env node

/**
 * @fileoverview Main entry point for ccusage CLI tool (Korean version)
 *
 * This is the main entry point for the ccusage command-line interface tool.
 * It provides analysis of Claude Code usage data from local JSONL files
 * with Korean language support and localization.
 *
 * @module index
 * @author junetapa-juncheol
 * @version 1.0.0
 */

import { program } from 'commander';
import { consola } from 'consola';
import { dailyCommand, monthlyCommand, sessionCommand, blocksCommand } from './commands/index.js';
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const packageJson = JSON.parse(readFileSync(join(__dirname, '../package.json'), 'utf8'));

// 프로그램 기본 설정
program
  .name('ccusage')
  .description('Claude Code 토큰 사용량 및 비용 분석 도구')
  .version(packageJson.version);

// 기본 옵션들
program
  .option('--debug', '디버그 모드 활성화')
  .option('--locale <locale>', '언어 설정 (ko-KR, en-US)', 'ko-KR')
  .option('--timezone <timezone>', '시간대 설정', 'Asia/Seoul');

// 명령어 등록
program.addCommand(dailyCommand);
program.addCommand(monthlyCommand);
program.addCommand(sessionCommand);
program.addCommand(blocksCommand);

// 기본 명령어 설정 (daily)
program
  .action(() => {
    consola.info('기본 명령어: daily 리포트를 실행합니다...');
    program.help();
  });

// 에러 핸들링
program.exitOverride();

try {
  program.parse();
} catch (err) {
  if (err instanceof Error) {
    consola.error('명령어 실행 중 오류가 발생했습니다:', err.message);
  }
  process.exit(1);
}