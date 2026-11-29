const { sumRequestHandler } = require("./sum");

const requestHandler = (req, res) => {
  console.log(req.url, req.method);
  if (req.url === "/") {
    res.setHeader("Contebt-type", "text/html");
    res.write(`
        <html lang="en">
             <head>
                 <title>Practice set</title>
             </head>
             <body>
                 <h1>Welcome To Calculater</h1>
                 <a href="/calculator">Go To Calcutater</a>
             </body>
         </html>
`);
    return res.end();
  } else if (req.url.toLowerCase() === "/calculator") {
    res.setHeader("Contebt-type", "text/html");
    res.write(`
        <html lang="en">
             <head>
                 <title>Practice set</title>
             </head>
             <body>
                <h1>Here is the Calcolator</h1>
                <form action="/calculate-result" method="POST">
                    <input type="text"  placeholder="enter first num" name="first">
                    <input type="text"  placeholder="enter second num" name="seconed">
                    <input type="submit" value="Sum">
                </form> 
             </body>
         </html>
`);
    return res.end();
  } else if (
    req.url.toLowerCase() === "/calculate-result" &&
    req.method === "POST"
  ) {
    return sumRequestHandler(req, res);
  }

  res.setHeader("Contebt-type", "text/html");
  res.write(`
        <html lang="en">
             <head>
                 <title>Practice set</title>
             </head>
             <body>
                 <h1>404 Page Does Not Exist</h1>
                 <a href="/">Go To Home</a>
             </body>
         </html>
`);
  return res.end();
};

exports.requestHandler = requestHandler;
