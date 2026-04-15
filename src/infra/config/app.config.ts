export default () => ({
  app: {
    name: process.env.APP_NAME,
    env: process.env.NODE_ENV, // Environment mode (dev, prod, test)
    port: Number(process.env.PORT), // Server port
    defaultVersion: process.env.DEFAULT_VERSION,
  },
});
