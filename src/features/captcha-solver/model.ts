// MIT License - Copyright (c) 2026 vitapmate contributors
// Embedded linear classifier loader derived from vitap-mate (rust/vtop-proto/src/captcha.rs).
import { CAPTCHA_MODEL_BASE64 } from './modelData';

export { CAPTCHA_MODEL_BASE64 } from './modelData';

export const CAPTCHA_LABELS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
export const CAPTCHA_WIDTH = 200;
export const CAPTCHA_HEIGHT = 40;
export const CAPTCHA_INPUTS = 528;
export const EXPECTED_MODEL_BYTES =
  (CAPTCHA_INPUTS + 1) * CAPTCHA_LABELS.length * 4;

export interface CaptchaModel {
  readonly weights: Float32Array;
  readonly biases: Float32Array;
}

let cachedModel: CaptchaModel | null = null;

/**
 * Decode standard or unpadded base64 ASCII into raw bytes.
 * Mirrors vitap-mate's strict `decode_base64` validation (optional trailing `=`/`==`,
 * non-zero leftover bit guard, rejects invalid characters).
 */
export function decodeBase64Bytes(encoded: string): Uint8Array | null {
  let body = encoded;
  if (body.endsWith('==')) {
    body = body.slice(0, -2);
  } else if (body.endsWith('=')) {
    body = body.slice(0, -1);
  }

  const out: number[] = [];
  let acc = 0;
  let bits = 0;

  for (let i = 0; i < body.length; i += 1) {
    const code = body.charCodeAt(i);
    let value = -1;
    if (code >= 65 && code <= 90) {
      value = code - 65;
    } else if (code >= 97 && code <= 122) {
      value = code - 71;
    } else if (code >= 48 && code <= 57) {
      value = code + 4;
    } else if (code === 43) {
      value = 62;
    } else if (code === 47) {
      value = 63;
    } else {
      return null;
    }

    acc = (acc << 6) | value;
    bits += 6;
    if (bits >= 8) {
      bits -= 8;
      out.push((acc >>> bits) & 0xff);
    }
  }

  if (bits >= 6 || (acc & ((1 << bits) - 1)) !== 0) {
    return null;
  }

  return new Uint8Array(out);
}

/**
 * Parse little-endian IEEE-754 float32 weights `(528 x 32)` and biases `(32)`.
 */
export function parseCaptchaModelBytes(bytes: Uint8Array): CaptchaModel {
  if (bytes.byteLength !== EXPECTED_MODEL_BYTES) {
    throw new Error(
      `Invalid CAPTCHA model byte length: expected ${EXPECTED_MODEL_BYTES}, got ${bytes.byteLength}`,
    );
  }

  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const weightCount = CAPTCHA_INPUTS * CAPTCHA_LABELS.length;
  const biasCount = CAPTCHA_LABELS.length;
  const weights = new Float32Array(weightCount);
  const biases = new Float32Array(biasCount);

  for (let i = 0; i < weightCount; i += 1) {
    weights[i] = view.getFloat32(i * 4, true);
  }
  const biasOffset = weightCount * 4;
  for (let i = 0; i < biasCount; i += 1) {
    biases[i] = view.getFloat32(biasOffset + i * 4, true);
  }

  return { weights, biases };
}

/** Return the lazily decoded embedded CAPTCHA linear model. */
export function getEmbeddedCaptchaModel(): CaptchaModel {
  if (!cachedModel) {
    const bytes = decodeBase64Bytes(CAPTCHA_MODEL_BASE64);
    if (!bytes) {
      throw new Error('Embedded CAPTCHA model payload is corrupted');
    }
    cachedModel = parseCaptchaModelBytes(bytes);
  }
  return cachedModel;
}
