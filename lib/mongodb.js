import mongoose from "mongoose";

const connectionString = `mongodb://${process.env.MONGO_DB_USERNAME}:${process.env.MONGO_DB_PASSWORD}@ac-vafv60l-shard-00-00.khinxnf.mongodb.net:27017,ac-vafv60l-shard-00-01.khinxnf.mongodb.net:27017,ac-vafv60l-shard-00-02.khinxnf.mongodb.net:27017/?ssl=true&replicaSet=atlas-wywdl3-shard-0&authSource=admin&appName=Cluster0`;

//`mongodb://${process.env.MONGO_DB_USERNAME}:${process.env.MONGO_DB_PASSWORD}@ac-k6hkkzd-shard-00-00.8tqv9sb.mongodb.net:27017,ac-k6hkkzd-shard-00-01.8tqv9sb.mongodb.net:27017,ac-k6hkkzd-shard-00-02.8tqv9sb.mongodb.net:27017/?ssl=true&replicaSet=atlas-qgwa91-shard-0&authSource=admin&appName=Cluster0`;
// const connectionString = process.env.MONGODB_URI;

if (!connectionString) {
  throw new Error("Please provide a valid connection string");
}

const connectToDatabase = async () => {
  if (mongoose.connection?.readyState >= 1) {
    // console.log("---- Already connected to MongoDB ----");
    return;
  }

  try {
    console.log("---- Connecting to MongoDB ----");
    await mongoose.connect(connectionString);
  } catch (error) {
    console.error("Error connecting to MongoDB", error);
  }
};

export default connectToDatabase;
