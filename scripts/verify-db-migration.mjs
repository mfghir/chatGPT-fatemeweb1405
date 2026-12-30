
import fs from 'node:fs/promises';
import assert from 'node:assert/strict';

const DB_PATH = 'D:\\0- new personal api\\db.json';

const BACKUP_PATH =
  'D:\\0- new personal api\\db.json.backup-2026-12-29T18-12-15-461Z';

const REPORT_PATH = './scripts/migrate-report.json';

async function readJson(file) {
  return JSON.parse(await fs.readFile(file, 'utf8'));
}

function withoutImageUrls(data) {
  const copy = structuredClone(data);

  for (const project of copy.PortfoliosData) {
    if (project && typeof project === 'object') {
      delete project.imgUrl;
    }
  }

  return copy;
}

async function main() {
  const original = await readJson(BACKUP_PATH);
  const updated = await readJson(DB_PATH);
  const report = await readJson(REPORT_PATH);

  // Check that every field except imgUrl is unchanged.
  assert.deepStrictEqual(
    withoutImageUrls(updated),
    withoutImageUrls(original),
    'Other database data has changed!'
  );

  const originalProjects = new Map(
    original.PortfoliosData
      .filter(p => p && typeof p.imgUrl === 'string')
      .map(p => [String(p.id), p])
  );

  const updatedProjects = new Map(
    updated.PortfoliosData
      .filter(p => p && typeof p.imgUrl === 'string')
      .map(p => [String(p.id), p])
  );

  const reportProjects = new Map(
    report.projects.map(p => [String(p.id), p])
  );

  assert.equal(originalProjects.size, 128);
  assert.equal(updatedProjects.size, 128);
  assert.equal(reportProjects.size, 128);

  for (const [id, oldProject] of originalProjects) {
    const newProject = updatedProjects.get(id);
    const migration = reportProjects.get(id);

    assert.ok(newProject, `Missing project ${id}`);
    assert.ok(migration, `Missing report entry ${id}`);

    assert.equal(
      migration.originalUrl,
      oldProject.imgUrl,
      `Original URL mismatch: ${id}`
    );

    assert.equal(
      newProject.imgUrl,
      migration.newUrl,
      `New URL mismatch: ${id}`
    );

    assert.ok(
      newProject.imgUrl.startsWith(
        'https://kklvbeoyjizfi4iu.public.blob.vercel-storage.com/'
      ),
      `Invalid Blob URL: ${id}`
    );
  }

  console.log('\n========== VALIDATION PASSED ==========');
  console.log('All 128 image URLs match the migration report.');
  console.log('All other database fields are unchanged.');
  console.log('Original empty record is preserved.');
  console.log('Database structure is unchanged.');
}

main().catch(error => {
  console.error('\nVALIDATION FAILED:', error.message);
  process.exitCode = 1;
});
