import { z } from "zod";
import { schemaInvalid } from "./contracts";
import { invalidL04 } from "./l04-contracts";

export const laborMonth = z.string().regex(/^[1-9]\d{3}-(0[1-9]|1[0-2])$/);

export function invalidL05Schema(error: z.ZodError) {
  return invalidL04(schemaInvalid(error).issues.map((entry) => ({ ...entry, path: entry.path ?? "" })));
}
