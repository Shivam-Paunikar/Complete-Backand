const sumRequestHandler = (req, res) => {
  console.log("In sum request handler", req.url);
  const body = [];
  req.on("data", (chunk) => {
    body.push(chunk);
  });
  req.on("end", () => {
    const bodyStr = Buffer.concat(body).toString();
    const params = new URLSearchParams(bodyStr);
    const bodyObj = Object.fromEntries(params);
    console.log(bodyObj);
    const result = Number(bodyObj.first) + Number(bodyObj.seconed);
    console.log(result);
    res.setHeader("Contebt-type", "text/html");
    res.write(`
        <html lang="en">
             <head>
                 <title>Practice set</title>
             </head>
             <body>
                 <h1>Your Sum Is ${result}</h1>
             </body>
         </html>
`);
    return res.end();
  });
};

exports.sumRequestHandler = sumRequestHandler;
