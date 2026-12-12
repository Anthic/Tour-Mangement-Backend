import { NextFunction, Request, Response, Router } from "express";
import { AuthController } from "./auth.controller";
import { checkAuth } from "../../middlewares/checkAuth";
import { UserRole } from "../Users/user.interface";
import passport from "passport";

const router = Router();

router.post("/login", AuthController.credentialLogin);
router.post("/refresh-token", AuthController.getNewAccessToken);
router.post(
  "/change-password",
  checkAuth(...Object.values(UserRole)),
  AuthController.changePassword
);
router.post(
  "/set-password",
  checkAuth(...Object.values(UserRole)),
  AuthController.setPassword
);
router.post("/logout", AuthController.logout);
router.post(
  "/reset-password",
  checkAuth(...Object.values(UserRole)),
  AuthController.resetPassword
);
router.post("/forgot-password", AuthController.forgotPassword);
router.get(
  "/google",

  async (req: Request, res: Response, next: NextFunction) => {
    const redirect = req.query.redirect || "/";
    passport.authenticate("google", {
      scope: ["profile", "email"],
      state: redirect as string,
    })(req, res, next);
  }
);

router.get(
  "/google/callback",
  passport.authenticate("google", { failureRedirect: "/login" }),
  AuthController.googleCallbackController
);

export const AuthRoute = router;
