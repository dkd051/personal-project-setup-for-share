import sharp from "sharp";
import path from "path";
import { fileURLToPath } from "url";
import { buildConfig } from "payload";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { s3Storage } from "@payloadcms/storage-s3";
import { getDbConfig, getStorageConfig } from "@mingyu-universe/core-config";
import { Users } from "./collections/Users";
import { Media } from "./collections/Media";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const APP_CODE = "template-web";
const db = getDbConfig();
const storage = getStorageConfig(APP_CODE);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  collections: [Users, Media],
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: db.connectionString,
    },
  }),
  editor: lexicalEditor(),
  plugins: [
    s3Storage({
      collections: {
        media: {
          prefix: storage.prefix,
        },
      },
      bucket: storage.bucket,
      config: {
        endpoint: storage.endpoint,
        credentials: storage.credentials,
        region: storage.region,
      },
    }),
  ],
  sharp,
});
