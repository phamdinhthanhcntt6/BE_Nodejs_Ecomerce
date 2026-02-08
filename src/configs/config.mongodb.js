const dev = {
  app: {
    port: 2306,
  },
  db: {
    host: "localhost",
    port: 27017,
    name: "dev",
  },
};

const pro = {
  app: {
    port: 2306,
  },
  db: {
    host: "localhost",
    port: 27017,
    name: "pro",
  },
};

const config = { dev, pro };

module.exports = config;
