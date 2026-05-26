import UserService from "./user";
import SessionService from "./session";
import ThemeService from "./theme";
import FieldService from "./field";
import FormService from "./form";
import FormAnalyticsService from "./analytics";

export const sessionService = new SessionService();
export const userService = new UserService(sessionService);
export const themeService = new ThemeService();
export const fieldService = new FieldService();
export const formService = new FormService(fieldService, themeService);
export const formAnalyticsService = new FormAnalyticsService(formService);