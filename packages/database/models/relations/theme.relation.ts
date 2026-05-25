import { relations } from "drizzle-orm";
import { themesTable } from "../form/theme";
import { usersTable } from "../auth/user";
import { formsTable } from "../form/form";

export const themesRelations = relations(themesTable, ({ one, many }) => ({
  user: one(usersTable, {
    fields: [themesTable.userId],
    references: [usersTable.id],
  }),
  forms: many(formsTable),
}));
