import { Service } from "electrodb";
import { User } from "@/db/models/user";
import { EmailReservation } from "@/db/models/emailReservation";

export const UserService = new Service({
  user: User,
  emailReservation: EmailReservation,
});
