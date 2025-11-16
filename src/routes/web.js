import express from "express";
import homeController from "../controller/homeController";
import { home } from "nodemon/lib/utils";

const router = express.Router();
/**
 * @param {*} app : express app
 */
const handleHelloWorld = (req, res) => {
  return res.send("Hello World");
};
const initWebRouters = (app) => {
  //path, handler
  router.get("/", homeController.handleHelloWorld);
  router.post("/users/create-user", homeController.handleCreateNewUser);
  router.get("/user", homeController.handleUserPage);
  return app.use("/", router);
};
export default initWebRouters;
