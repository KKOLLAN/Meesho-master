const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {

  app.use(

    '/api',

    createProxyMiddleware({

      target: 'http://localhost:8761',

     
      changeOrigin: true,

      secure: false

    })

  );

};