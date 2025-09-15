# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2025-01-15

### Added

- Initial implementation of ccusage Korean version
- Basic CLI framework with commander.js
- Daily usage report command with Korean localization
- Table formatting utilities with color support
- Comprehensive TypeScript type definitions
- Korean timezone (Asia/Seoul) and locale (ko-KR) support
- MIT license and detailed README documentation

### Features

- 📊 Daily usage reports with token count and cost analysis
- 🎨 Beautiful colored table output
- 🌍 Korean language support (ko-KR locale)
- ⏰ Asia/Seoul timezone support
- 💰 USD cost calculations with Korean number formatting
- 🔍 Date range filtering (--since, --until)
- 📄 JSON output support
- 📦 TypeScript support with full type definitions

### Technical Details

- Built with TypeScript and modern ES modules
- CLI interface using commander.js
- Table formatting with cli-table3 and picocolors
- Logging with consola for better UX
- Follows semantic versioning

### Planned Features (Coming Soon)

- 📅 Monthly aggregated reports
- 💬 Session-based usage reports
- ⏰ 5-hour billing blocks tracking
- 📈 Real-time monitoring mode
- 🤖 Model-specific cost breakdown
- 📁 Project/instance filtering

---

Inspired by [ryoppippi/ccusage](https://github.com/ryoppippi/ccusage).