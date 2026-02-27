import { Router } from "express";

import indexRoute from "./index.routes";
import userRoute from "./users/user.routes";
import authRoute from "./auth/auth.routes";

const apiRouter = Router();

apiRouter.use("/", indexRoute);
apiRouter.use("/auth", authRoute);
apiRouter.use("/users", userRoute);

export default apiRouter;
