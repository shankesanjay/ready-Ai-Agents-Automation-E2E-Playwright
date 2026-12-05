import { mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import type {
  FullConfig,
  FullResult,
  Reporter,
  TestCase,
  TestResult
} from '@playwright/test/reporter';
import ExcelJS from 'exceljs';

type ExcelReporterOptions = {
  outputFile?: string;
};

type TestRecord = {
  title: string;
  file: string;
  status: string;
  durationMs: number;
  retry: number;
  error: string;
};

class ExcelReporter implements Reporter {
  private readonly outputFile: string;
  private readonly records: TestRecord[] = [];

  constructor(options: ExcelReporterOptions = {}) {
    this.outputFile = resolve(options.outputFile ?? 'reports/results.xlsx');
  }

  onBegin(_config: FullConfig): void {}

  onTestEnd(test: TestCase, result: TestResult): void {
    this.records.push({
      title: test.titlePath().join(' > '),
      file: test.location.file,
      status: result.status,
      durationMs: result.duration,
      retry: result.retry,
      error: result.error?.message ?? ''
    });
  }

  async onEnd(_result: FullResult): Promise<void> {
    await mkdir(dirname(this.outputFile), { recursive: true });

    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet('Test Results');
    worksheet.columns = [
      { header: 'Test', key: 'title', width: 52 },
      { header: 'File', key: 'file', width: 36 },
      { header: 'Status', key: 'status', width: 14 },
      { header: 'Duration (ms)', key: 'durationMs', width: 18 },
      { header: 'Retry', key: 'retry', width: 10 },
      { header: 'Error', key: 'error', width: 72 }
    ];
    worksheet.addRows(this.records);
    worksheet.getRow(1).font = { bold: true };
    worksheet.autoFilter = 'A1:F1';
    await workbook.xlsx.writeFile(this.outputFile);
  }
}

export default ExcelReporter;
