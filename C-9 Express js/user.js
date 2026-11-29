const fs = require("fs");
const { json } = require("stream/consumers");

const userRequestHandler = (req, res) => {
  console.log(req.url, req.method);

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
    const body = [];
    req.on("data", (chunk) => {
      console.log(chunk);
      body.push(chunk);
    });
    req.on("end", () => {
      const fullBody = Buffer.concat(body).toString();
      console.log(fullBody);
      const params = new URLSearchParams(fullBody);
      // const bodyObject = {};
      // for (const [key, val] of params.entries()) {
      //   bodyObject[key] = val;
      // }
      const bodyObject = Object.fromEntries(params);
      console.log(bodyObject);
      fs.writeFile("user.txt", JSON.stringify(bodyObject), (error) => {
        console.log("Data written succesfully ");
        res.statusCode = 302;
        res.setHeader("Location", "/");
        return res.end();
      });
    });
  } else {
    res.setHeader("Content-Type", "text/html");
    res.write("<html>");
    res.write("<head><title>Shivam coding</title></head>");
    res.write("<body><h1>Code / Terminate / Run</h1></body>");
    res.write("</html>");
    res.end();
  }
};

module.exports = userRequestHandler;
