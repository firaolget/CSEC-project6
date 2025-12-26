const home = (req, res) => {
  res.json({
    message: "Welcome to my Express MVC backend"
  });
};

const about = (req, res) => {
  res.json({
    about: "This is a simple Express.js backend using MVC pattern"
  });
};

const contact = (req, res) => {
  res.json({
    contact: "Email: fgetu90@gmail.com"
  });
};

const time = (req, res) => {
  res.json({
    time: new Date().toLocaleString()
  });
};

const echo = (req, res) => {
  const data = req.body;

//   if (!data || Object.keys(data).length === 0) {
//     return res.status(400).json({
//       error: "No JSON data provided"
//     });
//   }

  res.json({
    received: data
  });
};

module.exports = {
  home,
  about,
  contact,
  time,
  echo
};
