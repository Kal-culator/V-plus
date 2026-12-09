/**
 * Offline VTOP Image CAPTCHA Solver.
 *
 * Derived from vitap-mate (`rust/vtop-proto/src/captcha.rs`), licensed under the MIT License:
 * Copyright (c) 2026 vitapmate contributors
 * See THIRD_PARTY_NOTICES.md for the complete MIT license notice.
 */
import {
  CAPTCHA_LABELS,
  type CaptchaModel,
  getEmbeddedCaptchaModel,
} from './model';
import {
  decodeDataUrlToRgb,
  extractRgbFromImageElement,
  saturationBlocks,
  thresholdBlock,
} from './preprocess';

const JPEG_DATA_URL_RE = /^data:image\/jpe?g;base64,/i;

function scoreBlock(bits: Uint8Array, model: CaptchaModel): number {
  const labelCount = CAPTCHA_LABELS.length;
  const output = new Float32Array(model.biases);

  for (let i = 0; i < bits.length; i += 1) {
    if ((bits[i] ?? 0) === 0) {
      continue;
    }
    const rowOffset = i * labelCount;
    for (let j = 0; j < labelCount; j += 1) {
      output[j] = Math.fround(
        (output[j] ?? 0) + (model.weights[rowOffset + j] ?? 0),
      );
    }
  }

  let bestIndex = 0;
  let bestScore = output[0] ?? -Infinity;
  for (let j = 1; j < labelCount; j += 1) {
    const score = output[j] ?? -Infinity;
    if (score > bestScore) {
      bestScore = score;
      bestIndex = j;
    }
  }
  return bestIndex;
}

/**
 * Predict the 6-character VTOP CAPTCHA code directly from a 200x40 interleaved RGB buffer.
 */
export function solveRgbPixels(
  rgb: Uint8Array,
  width: number,
  height: number,
  model: CaptchaModel = getEmbeddedCaptchaModel(),
): string {
  const blocks = saturationBlocks(rgb, width, height);
  let output = '';
  for (const block of blocks) {
    const bits = thresholdBlock(block);
    const labelIndex = scoreBlock(bits, model);
    output += CAPTCHA_LABELS[labelIndex] ?? '';
  }
  return output;
}

/**
 * Decode and solve a VTOP baseline JPEG `data:image/...;base64,` URL purely offline.
 */
export function solveDataUrl(
  dataUrl: string,
  model: CaptchaModel = getEmbeddedCaptchaModel(),
): string {
  const image = decodeDataUrlToRgb(dataUrl);
  return solveRgbPixels(image.rgb, image.width, image.height, model);
}

/**
 * Solve a loaded VTOP CAPTCHA `<img>` element.
 * Uses the exact baseline JPEG decoder on JPEG data URLs to prevent browser canvas
 * color-management rounding drift, falling back to an offscreen 2D canvas for non-JPEG images.
 */
export function solveImageElement(
  img: HTMLImageElement,
  model: CaptchaModel = getEmbeddedCaptchaModel(),
): string {
  if (!img.complete || img.naturalWidth <= 0 || img.naturalHeight <= 0) {
    throw new Error('CAPTCHA image has not finished loading');
  }
  const src = img.currentSrc || img.src || '';
  if (JPEG_DATA_URL_RE.test(src)) {
    return solveDataUrl(src, model);
  }
  const extracted = extractRgbFromImageElement(img);
  return solveRgbPixels(
    extracted.rgb,
    extracted.width,
    extracted.height,
    model,
  );
}
