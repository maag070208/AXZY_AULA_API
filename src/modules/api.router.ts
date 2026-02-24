import { Router } from "express";

import indexRoute from "./index.routes";
import userRoute from "./users/user.routes";
import { locationRoutes } from "./locations/location.routes";
import { tireRoutes } from "./tires/tire.routes";
import { serviceRoutes } from "./services/service.routes";
import { settingsRoutes } from "./settings/settings.routes";
import { cashRegisterRoutes } from "./cash-register/cash-register.routes";
import { saleRoutes } from "./sales/sales.routes";

const apiRouter = Router();

apiRouter.use("/", indexRoute);
apiRouter.use("/users", userRoute);
apiRouter.use("/locations", locationRoutes);
apiRouter.use("/tires", tireRoutes);
apiRouter.use("/services", serviceRoutes);
apiRouter.use("/settings", settingsRoutes);
apiRouter.use("/cash-register", cashRegisterRoutes);
apiRouter.use("/sales", saleRoutes);

export default apiRouter;
