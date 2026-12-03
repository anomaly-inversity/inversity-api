import { compareSync, hashSync } from "bcrypt";

const salt = 12;

export function passwordHash(value: string) {
  return hashSync(value, salt);
}

export function passwordVerify(value: string, hashValue: string) {
  return compareSync(value, hashValue);
}
