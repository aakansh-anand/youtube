import dotenv from "dotenv";
dotenv.config();

const mongoUri =
  process.env.MONGO_URI ||
  process.env.MONGO_URI_CONTAINER ||
  process.env.MONGO_URI_HOST;

if (!mongoUri) {
  throw new Error(
    "MongoDB connection string is not defined in environment variables.",
  );
}
const config = {
  MONGO_URI: mongoUri,
};

export default config;
