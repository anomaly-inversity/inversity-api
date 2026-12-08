import { compare, hashSync } from "bcrypt";

export const password = {
  salt: 12,
  hash(value: string) {
    return hashSync(value, this.salt);
  },
  verify(value: string, hashValue: string) {
    return compare(value, hashValue);
  },
};
