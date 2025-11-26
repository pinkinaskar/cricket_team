const { Sequelize } = require('sequelize');
const { Connector } = require('@google-cloud/cloud-sql-connector'); // Install this package



async function connectToCloudSQL() {
  const connector = new Connector();
  const clientOpts = await connector.getOptions({
    instanceConnectionName: 'theta-shuttle-479404-v2:us-central1:pinki', //process.env.INSTANCE_CONNECTION_NAME, // e.g., 'project-id:region:instance-name'
    authType: 'IAM' // Or 'PASSWORD' if you prefer built-in authentication
  });

  const conn = new Sequelize(
    'team_new',
    'pinki',
    'Pinki@123', // Only required if authType is 'PASSWORD'
    {
      dialect: 'mysql',
      host: clientOpts.host,
      port: clientOpts.port,
      dialectOptions: {
        socketPath: clientOpts.socketPath, // Required if connecting via Unix socket
        ssl: clientOpts.ssl
      },
      // Other Sequelize options like pool, logging, etc.
    }
  );

  try {
    await conn.authenticate();
    console.log('Connection to Cloud SQL has been established successfully.');
    return conn;
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    throw error;
  }
}

const sequelize = await connectToCloudSQL();
module.exports  = sequelize;
