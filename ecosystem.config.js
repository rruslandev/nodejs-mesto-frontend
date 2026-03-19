/* eslint-disable import/no-commonjs, @typescript-eslint/no-require-imports */
const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '.env.deploy') })

const {
  DEPLOY_USER,
  DEPLOY_HOST,
  DEPLOY_PATH,
  DEPLOY_REPO,
  DEPLOY_REF = 'main',
} = process.env

module.exports = {
  apps: [],
  deploy: {
    production: {
      user: DEPLOY_USER,
      host: DEPLOY_HOST,
      ref: `origin/${DEPLOY_REF}`,
      repo: DEPLOY_REPO,
      path: DEPLOY_PATH,
      'pre-deploy-local': `scp .env ${DEPLOY_USER}@${DEPLOY_HOST}:${DEPLOY_PATH}/shared/.env`,
      'post-deploy': 'ln -nfs ../shared/.env .env 2>/dev/null || true && npm install && npm run build',
    },
  },
}
