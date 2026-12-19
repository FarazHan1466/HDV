import { S3Client, CreateMultipartUploadCommand, UploadPartCommand, CompleteMultipartUploadCommand, AbortMultipartUploadCommand } from '@aws-sdk/client-s3';

export function createVaultS3Client() {
  return new S3Client({
    region: process.env.S3_REGION || 'auto',
    endpoint: process.env.S3_ENDPOINT || undefined,
    forcePathStyle: process.env.S3_FORCE_PATH_STYLE === 'true',
    credentials: process.env.S3_ACCESS_KEY_ID ? {
      accessKeyId: process.env.S3_ACCESS_KEY_ID,
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || ''
    } : undefined
  });
}

export async function startMultipartUpload(client, { bucket, key, contentType }) {
  const cmd = new CreateMultipartUploadCommand({ Bucket: bucket, Key: key, ContentType: contentType || 'application/octet-stream' });
  return client.send(cmd);
}

export async function uploadMultipartPart(client, { bucket, key, uploadId, partNumber, body }) {
  const cmd = new UploadPartCommand({ Bucket: bucket, Key: key, UploadId: uploadId, PartNumber: partNumber, Body: body });
  return client.send(cmd);
}

export async function completeMultipartUpload(client, { bucket, key, uploadId, parts }) {
  const cmd = new CompleteMultipartUploadCommand({ Bucket: bucket, Key: key, UploadId: uploadId, MultipartUpload: { Parts: parts } });
  return client.send(cmd);
}

export async function abortMultipartUpload(client, { bucket, key, uploadId }) {
  const cmd = new AbortMultipartUploadCommand({ Bucket: bucket, Key: key, UploadId: uploadId });
  return client.send(cmd);
}
