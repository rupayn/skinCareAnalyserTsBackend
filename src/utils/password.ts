import { envs } from "@/config";
import bcrypt from "bcryptjs";
const salt = bcrypt.genSaltSync(envs.SALT as number);
export const getHash = (data: string): string => bcrypt.hashSync(data, salt);

export const checkHash = ({ raw, hash }: { raw: string; hash: string }): boolean =>
  bcrypt.compareSync(raw, hash);
