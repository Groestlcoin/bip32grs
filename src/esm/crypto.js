import { hmac } from 'hashes-grs/hmac';
import { ripemd160 } from 'hashes-grs/ripemd160';
import { sha256 } from 'hashes-grs/sha256';
import { sha512 } from 'hashes-grs/sha512';
export function hash160(buffer) {
    return ripemd160(sha256(buffer));
}
export function hmacSHA512(key, data) {
    return hmac(sha512, key, data);
}
