import { Sequelize } from 'sequelize';
import { readFileSync } from 'node:fs';

const config = JSON.parse(
    readFileSync(new URL('./config.json', import.meta.url), 'utf8')
).development;

const sequelize = new Sequelize(
    config.database,
    config.username,
    config.password,
    {
        host: config.host,
        dialect: config.dialect,
        dialectOptions: config.dialectOptions
    }
);

export default sequelize;