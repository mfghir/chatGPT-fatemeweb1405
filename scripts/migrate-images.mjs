
import { put } from '@vercel/blob';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({ input: stdin, output: stdout });

const LIMIT = 3;
const REPORT_PATH = path.resolve('scripts/migrate-report.json');

async function main() {
  try {
    if (!process.env.VERCEL_OIDC_TOKEN || !process.env.BLOB_STORE_ID) {
      throw new Error('OIDC token or Blob Store ID is missing.');
    }

    const dbPath = await rl.question(
      'Enter the full path to new-personal-api/db.json:\n'
    );

    const resolvedPath = path.resolve(dbPath.trim());

    const original = JSON.parse(
      await fs.readFile(resolvedPath, 'utf8')
    );
    
    const projects = original.PortfoliosData;
    
    if (!Array.isArray(projects)) {
      throw new Error(
        'PortfoliosData must be an array. Check db.json structure.'
      );
    }
    
    const validProjects = projects.filter(
      item =>
        item &&
        typeof item === 'object' &&
        typeof item.imgUrl === 'string' &&
        item.imgUrl.startsWith('https://')
    );
    
    console.log(`Total projects: ${projects.length}`);
    console.log(`Projects with valid image URLs: ${validProjects.length}`);
    console.log(`Testing only ${LIMIT} images.`);

    console.log(`Found ${projects.length} images.`);
    console.log(`Testing only ${LIMIT} images.`);

    const results = [];

    for (const project of validProjects.slice(0, LIMIT)) {
      try {
        console.log(`\nProcessing: ${project.title || project.id}`);

        const response = await fetch(project.imgUrl);

        if (!response.ok) {
          throw new Error(`Download failed: HTTP ${response.status}`);
        }

        const sourceBuffer = Buffer.from(await response.arrayBuffer());

        const webpBuffer = await sharp(sourceBuffer)
          .rotate()
          .webp({ quality: 85 })
          .toBuffer();

        const filename = `portfolio/${project.id}.webp`;

        const blob = await put(filename, webpBuffer, {
          access: 'public',
          contentType: 'image/webp',
          addRandomSuffix: true,
        });

        const check = await fetch(blob.url, { method: 'HEAD' });

        if (!check.ok) {
          throw new Error(`Blob verification failed: HTTP ${check.status}`);
        }

        results.push({
          id: project.id,
          title: project.title,
          originalUrl: project.imgUrl,
          newUrl: blob.url,
          originalSize: sourceBuffer.length,
          newSize: webpBuffer.length,
          status: 'success',
        });

        console.log('Uploaded:', blob.url);
      } catch (error) {
        results.push({
          id: project.id,
          title: project.title,
          originalUrl: project.imgUrl,
          status: 'failed',
          error: error.message,
        });

        console.error('Failed:', error.message);
      }
    }

    await fs.writeFile(
      REPORT_PATH,
      JSON.stringify(results, null, 2),
      'utf8'
    );

    console.log('\nMigration test completed.');
    console.log(`Report saved to: ${REPORT_PATH}`);
    console.log(
      `Success: ${results.filter(x => x.status === 'success').length}`
    );
    console.log(
      `Failed: ${results.filter(x => x.status === 'failed').length}`
    );
  } finally {
    rl.close();
  }
}

main().catch(error => {
  console.error('\nMigration stopped:', error.message);
  process.exitCode = 1;
});
