import * as tf from '@tensorflow/tfjs';
import * as coco from '@tensorflow-models/coco-ssd';

export type Detector = coco.ObjectDetection;

export async function loadDetector() {
  await tf.ready();
  return coco.load();
}
