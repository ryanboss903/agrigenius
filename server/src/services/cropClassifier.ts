import * as ort from "onnxruntime-node";
import path from "node:path";
import { existsSync, readFileSync } from "node:fs";
import sharp from "sharp";

const MEAN = [0.485, 0.456, 0.406];
const STD = [0.229, 0.224, 0.225];

function resolveModelFile(relPath: string): string {
  const candidates = [
    path.join(process.cwd(), relPath),
    path.join(process.cwd(), "server", relPath),
    path.join(__dirname, "..", "..", relPath),
    path.join(__dirname, "..", "..", "..", relPath),
  ];
  for (const candidate of candidates) {
    if (existsSync(candidate)) return candidate;
  }
  return path.join(process.cwd(), relPath);
}

let session: ort.InferenceSession | null = null;
async function getSession(): Promise<ort.InferenceSession> {
  if (!session) {
    const modelPath = resolveModelFile("ml/models/crop_classifier/crop_classifier.onnx");
    session = await ort.InferenceSession.create(modelPath);
  }
  return session;
}

export type RankedPrediction = { label: string; crop: string; condition: string; prob: number };

export async function classifyCropPhoto(buffer: Buffer): Promise<{
  top: RankedPrediction;
  runnerUp: RankedPrediction | null;
  ranked: RankedPrediction[];
}> {
  const labelsPath = resolveModelFile("ml/models/crop_classifier/labels.json");
  const LABELS: string[] = JSON.parse(readFileSync(labelsPath, "utf-8"));

  // HWC uint8 RGB 224*224*3 -> CHW float32 normalized
  const { data } = await sharp(buffer)
    .resize(224, 224)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const float = new Float32Array(3 * 224 * 224);
  for (let i = 0; i < 224 * 224; i++) {
    for (let c = 0; c < 3; c++) {
      const v = data[i * 3 + c] / 255;
      float[c * 224 * 224 + i] = (v - MEAN[c]) / STD[c];
    }
  }

  const tensor = new ort.Tensor("float32", float, [1, 3, 224, 224]);
  const sess = await getSession();
  const output = await sess.run({ [sess.inputNames[0]]: tensor });
  const logits = Array.from(output[sess.outputNames[0]].data as Float32Array);
  const max = Math.max(...logits);
  const exps = logits.map((l) => Math.exp(l - max));
  const sum = exps.reduce((a, b) => a + b, 0);
  const probs = exps.map((e) => e / sum);

  const ranked: RankedPrediction[] = LABELS.map((label, i) => {
    const [cropRaw, conditionRaw] = label.split("___");
    return {
      label,
      crop: cropRaw.replace(/_/g, " ").replace(",  bell", " bell").replace(", bell", " bell"),
      condition: (conditionRaw ?? "unknown").replace(/_/g, " ").trim(),
      prob: probs[i],
    };
  }).sort((a, b) => b.prob - a.prob);

  return { top: ranked[0], runnerUp: ranked[1] ?? null, ranked: ranked.slice(0, 5) };
}
