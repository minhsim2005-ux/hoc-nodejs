import express from "express";
import configViewEngine from "./configs/viewEngine";
import initWebRouters from "./routes/web";
import bodyParser from "body-parser";
const app = express();

//config body-parser
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

//config view enfine
configViewEngine(app);

//init web router
initWebRouters(app);

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(">>> JWT  Backend is running on the port = " + PORT);
});
