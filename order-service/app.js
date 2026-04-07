const express = require('express');
const axios = require('axios');
const app = express();

app.get('/', async (req, res) => {
  const user = await axios.get('http://user-service:3001');
  res.send("Order Service + " + user.data);
});

app.listen(3003, () => console.log("Order service on 3003"));