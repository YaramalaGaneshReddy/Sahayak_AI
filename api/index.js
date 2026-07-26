const app = require('../backend/dist/index').default || require('../backend/dist/index');

module.exports = (req, res) => {
  return app(req, res);
};
