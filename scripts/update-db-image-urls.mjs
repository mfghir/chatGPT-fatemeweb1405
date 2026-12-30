
import fs from 'node:fs/promises';
import path from 'node:path';

const DB_PATH = 'D:\\0- new personal api\\db.json';

const REPORT_PATH = path.resolve(
  'scripts/migrate-report.json'
);

async function main() {
  console.log('Reading migration report...');

  const report = JSON.parse(
    await fs.readFile(REPORT_PATH, 'utf8')
  );

  if (
    report.totalLocalImages !== 172 ||
    report.successfulUploads !== 172 ||
    report.failedUploads !== 0 ||
    report.totalProjects !== 128 ||
    report.successfulProjects !== 128 ||
    report.failedProjects !== 0
  ) {
    throw new Error('Migration report validation failed.');
  }

  const original = JSON.parse(
    await fs.readFile(DB_PATH, 'utf8')
  );

  const projects = original.PortfoliosData;

  if (!Array.isArray(projects)) {
    throw new Error('Invalid database structure.');
  }

  const validProjects = projects.filter(
    item =>
      item &&
      typeof item === 'object' &&
      typeof item.imgUrl === 'string'
  );

  if (validProjects.length !== 128) {
    throw new Error(
      `Expected 128 projects, found ${validProjects.length}.`
    );
  }

  const reportProjects = report.projects;

  if (
    !Array.isArray(reportProjects) ||
    reportProjects.length !== 128
  ) {
    throw new Error('Invalid project migration report.');
  }

  const reportMap = new Map();

  for (const item of reportProjects) {
    const id = String(item.id);

    if (reportMap.has(id)) {
      throw new Error(`Duplicate project ID in report: ${id}`);
    }

    if (
      item.status !== 'success' ||
      !item.newUrl ||
      !item.originalUrl ||
      !item.localFilename
    ) {
      throw new Error(
        `Invalid migration data for project ${id}`
      );
    }

    const url = new URL(item.newUrl);

    if (
      url.protocol !== 'https:' ||
      url.hostname !==
        'kklvbeoyjizfi4iu.public.blob.vercel-storage.com'
    ) {
      throw new Error(`Invalid Blob URL for project ${id}`);
    }

    reportMap.set(id, item);
  }

  console.log('Validating project mappings...');

  let updated = 0;

  for (const project of validProjects) {
    const id = String(project.id);
    const migration = reportMap.get(id);

    if (!migration) {
      throw new Error(`Missing report entry for project ${id}`);
    }

    if (project.imgUrl !== migration.originalUrl) {
      throw new Error(
        `Original URL mismatch for project ${id}: ${project.title}`
      );
    }

    project.imgUrl = migration.newUrl;
    updated++;
  }

  if (updated !== 128 || reportMap.size !== 128) {
    throw new Error('Project count validation failed.');
  }

  const output = JSON.stringify(original, null, 2);

  // Validate generated JSON before writing
  const verification = JSON.parse(output);

  if (verification.PortfoliosData.length !== projects.length) {
    throw new Error('Database structure changed unexpectedly.');
  }

  const timestamp = new Date()
    .toISOString()
    .replace(/[:.]/g, '-');

  const backupPath =
    `${DB_PATH}.backup-${timestamp}`;

  const tempPath =
    `${DB_PATH}.tmp`;

  // Create backup before modifying the original
  await fs.copyFile(DB_PATH, backupPath);

  // Write to temporary file first
  await fs.writeFile(tempPath, output, 'utf8');

  // Replace original database
  await fs.rename(tempPath, DB_PATH);

  console.log('\n========== DATABASE UPDATE ==========');
  console.log(`Updated projects: ${updated}`);
  console.log('Failed projects: 0');
  console.log(`Backup created: ${backupPath}`);
  console.log('Database updated successfully.');
}

main().catch(error => {
  console.error('\nUpdate stopped:', error.message);
  process.exitCode = 1;
});
