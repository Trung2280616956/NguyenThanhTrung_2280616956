const path = require("path");
const { Readable } = require("stream");
const { Worker } = require("worker_threads");
const AppError = require("../utils/appError");
const workerPath = path.resolve(__dirname, "../workers/report.worker.js");
const { domainEvents, DOMAIN_EVENTS } = require("../events/domainEvents");
const Report = require("../models/report.model");

async function queueReportGeneration(report) {
  report.status = "processing";
  await report.save();
  domainEvents.emit(DOMAIN_EVENTS.REPORT_STATUS_CHANGED, { reportId: String(report._id), status: report.status });

  const worker = new Worker(workerPath, {
    workerData: { fromDate: report.fromDate, toDate: report.toDate },
  });

  worker.on("message", async (data) => {
    try {
      const currentReport = await Report.findById(report._id);
      if (!currentReport) return;

      if (data.error) {
        currentReport.status = "failed";
        currentReport.errorMessage = data.error;
      } else {
        currentReport.status = "completed";
        currentReport.totalEntries = data.totalEntries;
        currentReport.totalInspections = data.totalInspections;
        currentReport.workerDurationMs = data.workerDurationMs || 0;
      }
      await currentReport.save();
      domainEvents.emit(DOMAIN_EVENTS.REPORT_STATUS_CHANGED, { reportId: String(currentReport._id), status: currentReport.status });
    } catch (err) {
      console.error("Error updating report from worker", err);
    }
  });

  worker.on("error", async (err) => {
    try {
      const currentReport = await Report.findById(report._id);
      if (currentReport) {
        currentReport.status = "failed";
        currentReport.errorMessage = err.message || "Worker error";
        await currentReport.save();
        domainEvents.emit(DOMAIN_EVENTS.REPORT_STATUS_CHANGED, { reportId: String(currentReport._id), status: currentReport.status });
      }
    } catch (error) {
      console.error("Worker error handling failed", error);
    }
  });
}

function createCsvStream(report) {
  if (!report) {
    throw new AppError("Report is required", 400);
  }

  const header = "reportId,title,type,status,totalEntries,totalInspections,fromDate,toDate\n";
  const row = `${report._id},"${report.title}","${report.type}","${report.status}",${report.totalEntries || 0},${report.totalInspections || 0},"${report.fromDate.toISOString()}","${report.toDate.toISOString()}"\n`;

  return Readable.from([header, row], { encoding: "utf8" });
}

module.exports = {
  queueReportGeneration,
  createCsvStream,
};
