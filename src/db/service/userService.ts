import { Service } from "electrodb";
import { User } from "@/db/models/user";
import { EmailReservation } from "@/db/models/emailReservation";
import { Session } from "@/db/models/session";

export const UserService = new Service({
  user: User,
  emailReservation: EmailReservation,
  session: Session,
});
