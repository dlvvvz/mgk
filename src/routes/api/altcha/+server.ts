import type { RequestHandler } from './$types';
import { json } from "@sveltejs/kit";
// @ts-ignore
import { randomInt } from 'node:crypto';
import { createChallenge, solveChallenge, verifySolution } from 'altcha-lib';
import { deriveKey } from 'altcha-lib/algorithms/pbkdf2';

const HMAC_SIGNATURE_SECRET = 'secret.key';
const HMAC_KEY_SIGNATURE_SECRET = 'different.secret.key';


export const GET: RequestHandler = async ({})  =>{
    const challenge = await createChallenge({
        algorithm: 'PBKDF2/SHA-256',
        cost: 5000,
        counter: randomInt(5_000, 10_000), // Deterministic mode; use random integer from selected range
        deriveKey,
        expiresAt: new Date(Date.now() + 600_000), // expires in 10 minutes
        hmacSignatureSecret: HMAC_SIGNATURE_SECRET,
        hmacKeySignatureSecret: HMAC_KEY_SIGNATURE_SECRET,
    });
    return json(challenge);
}