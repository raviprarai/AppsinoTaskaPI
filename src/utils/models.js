import mongoose from "mongoose";

const createModel = (name, schema) => {
  return mongoose.model(name, schema);
};

export default createModel;
