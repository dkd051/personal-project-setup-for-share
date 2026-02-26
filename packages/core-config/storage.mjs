/**
 * S3 호환 스토리지 설정을 반환
 * @param {string} appCode - 앱 식별 코드 (S3 prefix로 사용)
 */
export function getStorageConfig(appCode) {
  return {
    bucket: process.env.S3_BUCKET || "",
    endpoint: process.env.S3_ENDPOINT || "",
    credentials: {
      accessKeyId: process.env.S3_ACCESS_KEY_ID || "",
      secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || "",
    },
    region: "auto",
    prefix: appCode,
  };
}
