import crypto from "crypto";

const ITERATIONS = 100000;
const KEY_LENGTH = 64;
const DIGEST = "sha512";

export function generateSalt(): string {
  return crypto.randomBytes(16).toString("hex");
}

export function hashPassword(password: string, salt: string): string {
  const pepper = process.env.PASSWORD_PEPPER;

  if (!pepper) {
    throw new Error("PASSWORD_PEPPER is not configured");
  }

  return crypto
    .pbkdf2Sync(password + pepper, salt, ITERATIONS, KEY_LENGTH, DIGEST)
    .toString("hex");
}

export function verifyPassword(
  password: string,
  salt: string,
  storedHash: string
): boolean {
  const computedHash = hashPassword(password, salt);

  return crypto.timingSafeEqual(
    Buffer.from(computedHash, "hex"),
    Buffer.from(storedHash, "hex")
  );
}