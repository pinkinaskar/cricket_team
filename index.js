const express =  require("express");
const cors = require("cors");
const app = express();
const port = 3000;
const userRoute = require('./routers/user');


app.use(cors());

app.use('/user', userRoute );

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});