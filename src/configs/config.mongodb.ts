interface AppConfig {
  port: number;
}

interface DbConfig {
  host: string;
  port: number;
  name: string;
}

interface Config {
  app: AppConfig;
  db: DbConfig;
}

const dev: Config = {
  app: {
    port: 2306,
  },
  db: {
    host: "localhost",
    port: 27017,
    name: "dev",
  },
};

const pro: Config = {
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

export default config;
