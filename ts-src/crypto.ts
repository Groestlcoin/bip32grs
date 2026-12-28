import { hmac } from 'hashes-grs/hmac';
import { ripemd160 } from 'hashes-grs/ripemd160';
import { sha256 } from 'hashes-grs/sha256';
import { sha512 } from 'hashes-grs/sha512';

export function hash160(buffer: Uint8Array): Uint8Array {
  return ripemd160(sha256(buffer));
}

export function hmacSHA512(key: Uint8Array, data: Uint8Array): Uint8Array {
  return hmac(sha512, key, data);
}
