// dependencies
const http = require('http');

// app object - module scaffolding
const app = {}

// configuration
app.config={
  port: 3000,
}

// create server
app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(app.config.port, () => {
    console.log(`listening to ${app.config.port} port`)
  })
}

// handle request response
app.handleReqRes = (req, res) => {
  // response handler
  res.end("hello world")
}

// start the server
app.createServer()
