
import { put } from '@vercel/blob';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({ input: stdin, output: stdout });

const REPORT_PATH = path.resolve('scripts/migrate-report.json');
const EXPECTED_IMAGES = 172;

// نگاشت تصاویر تکراری به پروژه‌های صحیح
const SPECIAL_PROJECT_FILES = {
  '129': 'react22.png',
  '221': 'react22-2.png',
  '214': 'react23.png',
  '222': 'react23-2.png',
};

function getOriginalFilename(url) {
  try {
    return path.basename(new URL(url).pathname);
  } catch {
    return null;
  }
}

function safeFilename(filename) {
  return filename
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '-');
}

async function main() {
  try {
    if (!process.env.VERCEL_OIDC_TOKEN || !process.env.BLOB_STORE_ID) {
      throw new Error('Vercel Blob credentials are missing.');
    }

    const folderInput = await rl.question(
      'Enter the full path to the downloaded images folder:\n'
    );

    const imageFolder = path.resolve(folderInput.trim());

    const dbInput = await rl.question(
      '\nEnter the full path to new-personal-api/db.json:\n'
    );

    const dbPath = path.resolve(dbInput.trim());

    const original = JSON.parse(
      await fs.readFile(dbPath, 'utf8')
    );

    const projects = original.PortfoliosData;

    if (!Array.isArray(projects)) {
      throw new Error('PortfoliosData is not an array.');
    }

    const files = (await fs.readdir(imageFolder))
      .filter(file => /\.(png|jpe?g|webp)$/i.test(file))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    console.log(`\nFound ${files.length} local images.`);

    if (files.length !== EXPECTED_IMAGES) {
      throw new Error(
        `Expected ${EXPECTED_IMAGES} images, found ${files.length}. Upload stopped.`
      );
    }

    const fileMap = new Map(
      files.map(file => [file.toLowerCase(), file])
    );

    const assetResults = [];
    const failedAssets = [];
    const uploadedUrls = new Map();

    console.log('\nStarting image uploads...\n');

    // Upload all 172 local images
    for (let i = 0; i < files.length; i++) {
      const filename = files[i];

      try {
        const localPath = path.join(imageFolder, filename);
        const sourceBuffer = await fs.readFile(localPath);

        const webpBuffer = await sharp(sourceBuffer)
          .rotate()
          .webp({ quality: 85 })
          .toBuffer();

        const originalExtension = path.extname(filename)
          .replace('.', '')
          .toLowerCase();

        const blobPath =
          `portfolio-assets/${String(i + 1).padStart(3, '0')}-` +
          `${safeFilename(filename)}-${originalExtension}.webp`;

        const blob = await put(blobPath, webpBuffer, {
          access: 'public',
          contentType: 'image/webp',
          addRandomSuffix: false,
          allowOverwrite: true,
        });

        const verification = await fetch(blob.url, {
          method: 'HEAD',
        });

        if (!verification.ok) {
          throw new Error(
            `Blob verification failed: HTTP ${verification.status}`
          );
        }

        uploadedUrls.set(filename.toLowerCase(), blob.url);

        assetResults.push({
          filename,
          url: blob.url,
          originalSize: sourceBuffer.length,
          uploadedSize: webpBuffer.length,
          status: 'success',
        });

        console.log(
          `[${i + 1}/${files.length}] Uploaded: ${filename}`
        );

      } catch (error) {
        failedAssets.push({
          filename,
          error: error.message,
        });

        console.error(
          `[${i + 1}/${files.length}] FAILED: ${filename}`,
          error.message
        );
      }
    }

    // Match uploaded images to database projects
    const projectResults = [];

    for (const project of projects) {
      if (
        !project ||
        typeof project !== 'object' ||
        typeof project.imgUrl !== 'string'
      ) {
        continue;
      }

      const projectId = String(project.id);

      const originalFilename = SPECIAL_PROJECT_FILES[projectId]
        || getOriginalFilename(project.imgUrl);

      const localFilename = originalFilename
        ? fileMap.get(originalFilename.toLowerCase())
        : null;

      const blobUrl = localFilename
        ? uploadedUrls.get(localFilename.toLowerCase())
        : null;

      projectResults.push({
        id: project.id,
        title: project.title,
        originalUrl: project.imgUrl,
        localFilename: localFilename || null,
        newUrl: blobUrl || null,
        status: blobUrl ? 'success' : 'failed',
      });
    }

    const report = {
      createdAt: new Date().toISOString(),
      totalLocalImages: files.length,
      successfulUploads: assetResults.length,
      failedUploads: failedAssets.length,
      totalProjects: projectResults.length,
      successfulProjects: projectResults.filter(
        item => item.status === 'success'
      ).length,
      failedProjects: projectResults.filter(
        item => item.status === 'failed'
      ).length,
      assets: assetResults,
      failedAssets,
      projects: projectResults,
    };

    await fs.writeFile(
      REPORT_PATH,
      JSON.stringify(report, null, 2),
      'utf8'
    );

    console.log('\n========== UPLOAD SUMMARY ==========');
    console.log(`Total local images: ${files.length}`);
    console.log(`Successful uploads: ${assetResults.length}`);
    console.log(`Failed uploads: ${failedAssets.length}`);
    console.log(`Matched projects: ${report.successfulProjects}`);
    console.log(`Unmatched projects: ${report.failedProjects}`);
    console.log(`Report: ${REPORT_PATH}`);

    console.log('\nIMPORTANT: Original db.json was NOT modified.');

    if (failedAssets.length > 0 || report.failedProjects > 0) {
      console.log('\nSome items need attention before database migration.');
    } else {
      console.log('\nAll uploads and project matches completed successfully.');
    }

  } finally {
    rl.close();
  }
}

main().catch(error => {
  console.error('\nMigration stopped:', error.message);
  process.exitCode = 1;
});
