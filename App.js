const http = require("http");

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  if (req.url === "/") {
   res.setHeader("Content-Form", "Form Input");
   
    
    return res.end();
  }
});

const Port = 3003;
server.listen(Port, () => {
  console.log("Server runing on the adderess http://localhost: ${Port}");
});
