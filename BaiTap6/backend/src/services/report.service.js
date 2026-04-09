const path = require("path");
const { Readable } = require("stream");
const Report = require("../models/report.model");
const AppError = require("../utils/appError");
const workerPath = path.resolve(__dirname, "../workers/report.worker.js");

async function queueReportGeneration(report) {
  const { Worker } = require('worker_threads');
  const workerPath = path.resolve(__dirname, '../workers/report.worker.js');

  // Update to processing
  report.status = 'processing';
  await report.save();

  const worker = new Worker(workerPath, {
    workerData: {
      reportId: report._id,
      fromDate: report.fromDate,
      toDate: report.toDate
    }
  });

  worker.on('message', async (result) => {
    if (result.error) {
      report.status = 'failed';
      report.errorMessage = result.error;
    } else {
      report.status = 'completed';
      report.totalEntries = result.totalEntries;
      report.totalInspections = result.totalInspections;
      report.workerDurationMs = result.workerDurationMs;
    }
    await report.save();

    // Emit real domain event
    const { getIo } = require('../realtime/socket');
    const io = getIo();
    if (io) {
      io.emit('report.status_changed', { reportId: report._id.toString(), status: report.status });
    }

    worker.terminate();
  });

  worker.on('error', async (error) => {
    report.status = 'failed';
    report.errorMessage = error.message;
    await report.save();
    worker.terminate();
  });
}

function createCsvStream(report) {
  if (!report) {
    throw new AppError("Report is required", 400);
  }
  if (report.status !== 'completed') {
    throw new AppError(`Report must be completed. Current status: ${report.status}`, 400);
  }

  const headers = ['Report Title', 'Type', 'From Date', 'To Date', 'Total Entries', 'Total Inspections', 'Worker Duration (ms)', 'Generated At'];
  const dataRow = [
    report.title,
    report.type,
    report.fromDate.toISOString().split('T')[0],
    report.toDate.toISOString().split('T')[0],
    report.totalEntries,
    report.totalInspections,
    report.workerDurationMs || 0,
    new Date().toISOString().split('T')[0]
  ];

  const csvContent = [
    headers.join(','),
    dataRow.map(field => `"${String(field).replace(/"/g, '""')}"`).join(',')
  ].join('\\n');

  return Readable.from([csvContent], { encoding: 'utf8' });
}

module.exports = {
  queueReportGeneration,
  createCsvStream,
};

