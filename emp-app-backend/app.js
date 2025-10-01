const express = require('express');
require('dotenv').config();
require('./db/connection');
const cors=require('cors');
const loginRoute = require('./routes/loginRoutes');   
const empRoute = require('./routes/empRoutes');   
const PORT = process.env.PORT || 5000;
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// mount routers (they should export router instances)
app.use('/user', loginRoute);
app.use('/emp', empRoute);

app.listen(PORT, () => {
  console.log(`${PORT} is up and running`);
});
