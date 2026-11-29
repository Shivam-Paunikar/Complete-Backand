const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  console.log(req.url, req.method, req.headers);

  if (req.url === "/") {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Shivam coding</title></head>");
    res.write("<body><h1>Enter Your Deails:</h1>");
    res.write("<form action='/sumbit-details' method='POST' >");
    res.write(
      '<input tyoe="text" name="username" placeholder="Enter Your Name"  />',
    );
    res.write("<br>");
    res.write('<label for="male">Male</label>');
    res.write('<input type="radio" id="male" name="gender" value="male" ');
    res.write('<label for="female">Female</label>');
    res.write('<input type="radio" id="female" name="gender" value="female" ');
    res.write("<br>");
    res.write('<br><button tpye="submit">Sumbit</button>');
    res.write("</form>");
    res.write("</body>");
    res.write("</html>");
    return res.end();
  } else if (
    req.url.toLowerCase() === "/sumbit-details" &&
    req.method == "POST"
  ) {
    fs.writeFileSync("user.txt", "Shivam paunikar");
    res.statusCode = 302;
    res.setHeader("Location", "/");
  }

  res.setHeader("Content-Type", "text/html");
  res.write("<html>");
  res.write("<head><title>Shivam coding</title></head>");
  res.write("<body><h1>Code / Terminate / Run</h1></body>");
  res.write("</html>");
  res.end();
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
