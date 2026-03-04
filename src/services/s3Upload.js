import S3 from 'react-aws-s3';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
// eslint-disable-next-line import/no-anonymous-default-export
export default async (dirName, file) => {
  const config = {
    bucketName: process.env.REACT_APP_BUCKET,
    dirName,
    region: process.env.REACT_APP_REGION,
    accessKeyId: process.env.REACT_APP_ACCESS_KEY,
    secretAccessKey: process.env.REACT_APP_SECRET_KEY,
  };
  const ReactS3Client = new S3(config);
  try {
    const res = await ReactS3Client.uploadFile(file, `hassan`);
    return res;
  } catch (err) {
    // eslint-disable-next-line no-console
    console.log(err);
    return null;
  }
};
