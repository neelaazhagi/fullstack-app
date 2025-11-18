"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.scryptHash = scryptHash;
exports.verifyScryptHash = verifyScryptHash;
exports.base64url = base64url;
exports.signPayload = signPayload;
exports.verifyToken = verifyToken;
const crypto_1 = __importDefault(require("crypto"));
const util_1 = require("util");
const scrypt = (0, util_1.promisify)(crypto_1.default.scrypt);
async function scryptHash(password) {
    const salt = crypto_1.default.randomBytes(16).toString('hex');
    const derived = (await scrypt(password, salt, 64));
    return `${salt}:${derived.toString('hex')}`;
}
async function verifyScryptHash(password, stored) {
    const [salt, key] = stored.split(':');
    const derived = (await scrypt(password, salt, 64));
    return derived.toString('hex') === key;
}
function base64url(input) {
    return Buffer.from(input).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
}
function signPayload(payload, secret, expiresInSeconds = 900) {
    const header = { alg: 'HS256', typ: 'JWT' };
    const payloadWithExp = { ...payload, iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + expiresInSeconds };
    const headerB = base64url(JSON.stringify(header));
    const payloadB = base64url(JSON.stringify(payloadWithExp));
    const toSign = `${headerB}.${payloadB}`;
    const signature = crypto_1.default.createHmac('sha256', secret).update(toSign).digest('base64');
    const signatureB = signature.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    return `${toSign}.${signatureB}`;
}
function verifyToken(token, secret) {
    try {
        const [headerB, payloadB, sigB] = token.split('.');
        const toSign = `${headerB}.${payloadB}`;
        const expectedSig = crypto_1.default.createHmac('sha256', secret).update(toSign).digest('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
        if (expectedSig !== sigB)
            return { valid: false, reason: 'invalid signature' };
        const payload = JSON.parse(Buffer.from(payloadB.replace(/-/g, '+').replace(/_/g, '/'), 'base64').toString('utf8'));
        const now = Math.floor(Date.now() / 1000);
        if (payload.exp && now > payload.exp)
            return { valid: false, reason: 'token expired' };
        return { valid: true, payload };
    }
    catch (err) {
        return { valid: false, reason: 'malformed' };
    }
}
//# sourceMappingURL=jwt.util.js.map