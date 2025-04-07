import dotenv from "dotenv";

dotenv.config();

const Configs = {
  app: {
    port: process.env.PORT || 3000
  },
};

export default Configs;