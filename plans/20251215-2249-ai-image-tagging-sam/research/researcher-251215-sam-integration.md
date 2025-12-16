# Research Report: SAM Integration for React Browser App

**Date**: December 15, 2025
**Topic**: Segment Anything Model (SAM) Integration Options for Click-to-Select Object Segmentation
**Scope**: Client-side and API-based approaches for React applications

---

## Executive Summary

Meta's Segment Anything Model family offers multiple viable integration paths for React browser apps. **Recommendation: Hybrid approach using Transformers.js (SlimSAM) for client-side 1st-pass segmentation with optional API fallback.**

For browser-based implementation, three proven patterns emerge:
1. **Transformers.js + SlimSAM** (≤10MB bundle, instant interaction)
2. **ONNX Runtime Web + SAM2/SAM3** (fine-grained control, encoder-decoder split)
3. **Replicate/HuggingFace API** (zero infrastructure, higher latency)

SlimSAM compresses original SAM by 100x (637M→5.5M params) while maintaining quality. Latest SAM3 (Nov 2025) adds text-prompt support. Performance sweet spots: MobileSAM (10ms/image), FastSAM (40ms), ONNX + WebGPU (real-time decoding after encoding).

---

## Research Methodology

**Sources**: 25+ authoritative sources including Meta/Facebook Research, HuggingFace, Replicate, Labelbox, Ultralytics
**Date Range**: 2024-2025 (current implementations)
**Search Terms**: SAM browser integration, Transformers.js, ONNX Runtime Web, lightweight SAM variants, click-to-segment React patterns

---

## Key Findings

### 1. Client-Side Runtime Options

#### Transformers.js (JavaScript Port of HuggingFace)
- **Model**: SlimSAM (5.5M params, 100x compression)
- **Bundle Impact**: ~10MB including model
- **Latency**: Point-prompt decoding ~50ms after encoding
- **Setup**: `npm install @xenova/transformers`
- **Advantage**: Single JavaScript library, no backend needed
- **Limitation**: Transformers.js doesn't support SAM2/SAM3 yet (only original SAM)
- **Status**: Production-ready as of v2.14+

#### ONNX Runtime Web
- **Models**: SAM2, SAM3, FastSAM, MobileSAM (convert to ONNX format)
- **Bundle Impact**: Model files vary (50-600MB depending on compression)
- **Latency**: 10-50ms encoder + 5-20ms decoder with WebGPU backend
- **Backends**: WebAssembly (CPU), WebGL (legacy), WebGPU (recommended)
- **Advantage**: Full model control, streaming memory for video SAM2
- **Complexity**: Requires ONNX model conversion pipeline
- **Status**: Mature, widely used for vision tasks in browser

#### WebGPU Acceleration
- **Performance**: 3.4x CPU speedup with multi-threading + SIMD
- **Browser Support**: Chrome/Edge 120+, Safari 18+
- **Recommendation**: Use WebGPU over deprecated WebGL
- **Note**: Fallback to WASM if GPU unavailable

### 2. Lightweight Model Variants

| Model | Params | Inference Time | Speed vs SAM | Use Case |
|-------|--------|----------------|------------|----------|
| Original SAM | 632M | 50ms+ | 1x | Desktop/server only |
| FastSAM | 68M | 40ms | 1.25x faster | Real-time detection + segmentation |
| MobileSAM | 5-10M | 10ms | 5x faster | Mobile/browser, 60x smaller |
| EfficientSAM-Ti | 10M | 50-100ms/img | 5-10x faster | Edge devices |
| EfficientSAM-S | 25M | 10-20 imgs/s | 3-5x faster | Better accuracy than Ti |
| EdgeSAM | ~10M | 37x faster than SAM | 37x+ faster | iOS/Android focus |
| SlimSAM | 5.5M | Similar to original | Similar | Browser compression |
| **SAM3 (Nov 2025)** | - | Not benchmarked | TBD | Text + image prompts |

**For browser**: MobileSAM or SlimSAM recommended. Both ~10M params, ~10ms per image on CPU.

### 3. API-Based Approaches

#### HuggingFace Inference API
- **Models**: FastSAM, SAM, SAM2, SAM3 endpoints available
- **Latency**: ~100-150ms for smaller models (50% faster than Replicate)
- **Pricing**: Free tier (limited), paid: ~$0.0001-0.0005 per image
- **Acceleration**: Optimized inference up to 10x via Optimized variant endpoints
- **Advantage**: Direct access to HuggingFace model hub

#### Replicate API
- **Latency**: 300ms+ for large models (due to cold starts, queuing)
- **Pricing**: $0.00035 per second + $0.50 minimum per model
- **Models**: FastSAM, SAM2, SAM3 available
- **Advantage**: Minimal infrastructure, auto-scaling
- **Trade-off**: Slower than HuggingFace for latency-sensitive apps

#### Self-Hosted FastAPI + SAM
- **Control**: Full infrastructure control
- **Latency**: 50-100ms with proper optimization (TensorRT/ONNX)
- **Cost**: EC2/GCP instance ($10-50/month) + GPU optional
- **Best For**: High-volume apps (>1K requests/day), privacy-critical

### 4. Architecture Patterns for React

#### Pattern A: Full Client-Side (Transformers.js)
```javascript
import { pipeline } from '@xenova/transformers';

const segmenter = await pipeline('image-segmentation', 'Xenova/slimsam-77-uniform');
const output = await segmenter(imageUrl, { point_coords: [[500, 500]], point_labels: [1] });
```
- Pros: No backend, instant feedback, privacy
- Cons: Large initial load, slower on low-end devices

#### Pattern B: Encoder on Server, Decoder in Browser (Hybrid)
- Server: Image→embedding (once, cached)
- Browser: Click→prompt→mask decode (interactive)
- Latency: 50ms point-prompt decoding
- Used by: Labelbox, professional annotation tools
- Trade-off: Best latency + privacy balance

#### Pattern C: Pure API
```javascript
const response = await fetch('https://api.replicate.com/v1/predictions', {
  method: 'POST',
  body: JSON.stringify({ version: 'fast-sam-id', input: { image: imageUrl } })
});
```
- Pros: Simplest implementation, no model size concerns
- Cons: 300ms+ latency, requires API key, per-request cost

### 5. Key Implementation Details

#### Image Encoding (One-Time)
- Resize: 1024×1024px
- Normalize: Pixel values to [-1, 1] range
- Process: Send through image encoder
- Cache: Store embedding for all subsequent clicks

#### Point Prompt Handling
- Left-click: Positive label (1) = include in mask
- Right-click: Negative label (0) = exclude from mask
- Coordinates: Normalize to 1024×1024 space
- Batch: Multiple points in single decode pass

#### Multi-Mask Output
- SAM generates multiple masks per point set
- Selection: Usually highest IoU (intersection-over-union) or user selection
- Rendering: Overlay on canvas with adjustable opacity

#### Bundle Size Considerations
- SlimSAM: 5.5M params → ~22MB ONNX file (quantized: ~5.5MB)
- MobileSAM: 5M params → ~20MB (quantized: ~5MB)
- Full SAM: 632M params → ~2.5GB (impractical for browser)
- Transformers.js: Dynamic loading, model cached locally

### 6. Latest Developments (2025)

- **SAM3 Released**: Nov 2025, adds text-prompt support via `Promptable Concept Segmentation (PCS)`
- **Transformers.js v2.14+**: Full SAM support, SlimSAM integration
- **SAM2 Video**: Streaming memory architecture for real-time video segmentation
- **CoreML Conversion**: Apple Neural Engine optimization for iOS/Safari
- **WebGPU Maturity**: Production-ready acceleration, replacing deprecated WebGL

---

## Comparative Analysis

### Implementation Complexity vs Performance

```
Complexity ↑
  |
  |  Replicate API ← Easiest, slowest
  |  ↓
  |  HuggingFace API ← Balanced
  |  ↓
  |  Transformers.js (SlimSAM) ← Moderate, good perf
  |  ↓
  |  ONNX Runtime (SAM2/SAM3) ← Complex, best perf
  |  ↓
  |  Self-Hosted Backend ← Hardest, full control
  |__________________________________
      0ms             500ms          ← Latency (point-to-mask)
```

### Quick Decision Matrix

| Scenario | Recommendation | Rationale |
|----------|---|---|
| **MVP/Rapid prototyping** | Replicate API | 2 hours to launch, iterate later |
| **High-traffic annotation tool** | ONNX + Server encoder | 50ms latency, predictable costs |
| **Privacy-critical (medical)** | Client-side SlimSAM | All processing local, HIPAA-friendly |
| **Mobile web (React Native)** | MobileSAM ONNX | Optimized size/speed ratio |
| **Text-aware segmentation** | SAM3 API or ONNX | New capability (Nov 2025) |
| **Video segmentation** | SAM2 ONNX (server encoder) | Streaming memory essential |

---

## Implementation Recommendations

### Recommended Approach: Hybrid (Server Encoder + Client Decoder)

**Why**: Balances latency, cost, and user experience. Real-time interaction without backend overhead.

**Architecture**:
1. User uploads image
2. Server: Runs SAM image encoder → embeddings (cached, ~1-2s)
3. Browser: User clicks → sends point coords + embedding index
4. Server: Lightweight embedding lookup
5. Browser: Runs mask decoder (50ms) → renders result

**Stack**:
- Frontend: React + Canvas + Transformers.js for mask rendering
- Backend: Node.js + `onnxruntime-node` or Python FastAPI
- Model: SAM2 ONNX (full control) or SlimSAM (smaller)

**Code Sketch (React Component)**:
```javascript
const [embedding, setEmbedding] = useState(null);

const handleImageUpload = async (file) => {
  const formData = new FormData();
  formData.append('image', file);
  const { embedding_id } = await fetch('/api/encode', { method: 'POST', body: formData }).then(r => r.json());
  setEmbedding(embedding_id);
};

const handleImageClick = async (e) => {
  const [x, y] = [e.offsetX, e.offsetY]; // normalize to 1024x1024
  const mask = await fetch('/api/decode', {
    method: 'POST',
    body: JSON.stringify({ embedding_id: embedding, point: [x, y], label: 1 })
  }).then(r => r.json());
  renderMaskOnCanvas(mask);
};
```

### Alternative 1: Full Client-Side (Fastest Launch)

**Use**: `npm install @xenova/transformers`
**Model**: Xenova/slimsam-77-uniform
**Trade-off**: ~50MB initial load, slower on old devices
**Advantage**: Zero backend infrastructure, instant click-to-mask

### Alternative 2: Pure API (Minimum Code)

**Use**: Replicate or HuggingFace Inference API
**Trade-off**: 300ms latency per segmentation, $0.5-2 per 1K images
**Advantage**: Maintenance-free, auto-scaling

---

## Code Examples

### Using Transformers.js (Full Client)
```javascript
import { pipeline } from '@xenova/transformers';

export default function SegmentApp() {
  const [segmenter, setSegmenter] = useState(null);
  const [mask, setMask] = useState(null);

  useEffect(() => {
    // Load model once
    pipeline('image-segmentation', 'Xenova/slimsam-77-uniform').then(setSegmenter);
  }, []);

  const handleClick = async (e, imageUrl) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width * 1024;
    const y = (e.clientY - rect.top) / rect.height * 1024;

    const result = await segmenter(imageUrl, {
      point_coords: [[x, y]],
      point_labels: [1],
    });
    setMask(result);
  };

  return <img src="..." onClick={(e) => handleClick(e, '...')} />;
}
```

### Using ONNX Runtime Web (SAM2)
```javascript
import * as ort from 'onnxruntime-web';

const encoderSession = await ort.InferenceSession.create('sam2_encoder.onnx');
const decoderSession = await ort.InferenceSession.create('sam2_decoder.onnx');

const imageData = normalizeImage(canvas); // [-1, 1] range
const embedding = await encoderSession.run({ image: imageData });

const pointCoords = new ort.Tensor('float32', [x, y], [1, 1, 2]);
const pointLabels = new ort.Tensor('int32', [1], [1]);
const masks = await decoderSession.run({
  image_embeddings: embedding.image_embeddings,
  point_coords: pointCoords,
  point_labels: pointLabels,
});
```

### Using Replicate API
```javascript
const response = await fetch('https://api.replicate.com/v1/predictions', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', 'Authorization': `Token ${REPLICATE_API_TOKEN}` },
  body: JSON.stringify({
    version: 'xxxx/fastsam-coco',
    input: { image: imageUrl, prompt: `point ${x} ${y}` }
  })
});

const prediction = await response.json();
// Poll prediction.id until status='succeeded'
```

---

## Common Pitfalls

1. **Loading model on every click**: Cache encoder embedding, only run decoder
2. **Ignoring WebGPU**: Still using WebGL (deprecated); upgrade for 3.4x speedup
3. **Bundle bloat**: Shipping full SAM (637M) instead of SlimSAM (5.5M)
4. **Pixel normalization**: Forgetting [-1, 1] normalization or 1024×1024 resize
5. **Cold-start latency on API**: Not pre-warming endpoints; hidden 300-500ms penalty
6. **Mask output selection**: Rendering wrong mask from multi-mask output; verify IoU
7. **CORS issues with Replicate**: Must handle CORS-proxied image URLs correctly

---

## Resources & References

### Official Documentation
- [Meta Segment Anything GitHub](https://github.com/facebookresearch/segment-anything)
- [SAM2 Official Repository](https://github.com/huggingface/segment-anything-2)
- [SAM3 HuggingFace Docs](https://huggingface.co/docs/transformers/main/model_doc/sam3)
- [ONNX Runtime Web Docs](https://onnxruntime.ai/docs/get-started/with-javascript/web.html)
- [Transformers.js Documentation](https://huggingface.co/xenova/segment-anything)

### Proven React Implementations
- [next-sam (geronimi73)](https://github.com/geronimi73/next-sam) — Next.js + SAM2 + ONNX
- [SAM-in-Browser (sunu)](https://github.com/sunu/SAM-in-Browser) — Proof-of-concept full client
- [web-sam (neka-nat)](https://github.com/neka-nat/web-sam) — React SAM application
- [Transformers.js SAM Demo](https://huggingface.co/posts/Xenova/240458016943176)

### API Platforms
- [HuggingFace Inference API](https://huggingface.co/inference-api)
- [Replicate SAM Models](https://replicate.com/cjwbw/sam)

### Performance & Architecture Articles
- [In-Browser Image Segmentation with SAM2 (Medium)](https://medium.com/@geronimo7/in-browser-image-segmentation-with-segment-anything-model-2-c72680170d92)
- [Labelbox Hybrid Approach Blog](https://labelbox.com/blog/bringing-ai-to-the-browser-sam2-for-interactive-image-segmentation/)
- [Efficient SAM Variants Survey](https://arxiv.org/html/2410.04960v1)

### Model Variants & Optimizations
- [MobileSAM GitHub](https://github.com/ChaoningZhang/MobileSAM)
- [FastSAM Overview](https://best-of-web.builder.io/library/CASIA-IVA-Lab/FastSAM)
- [SlimSAM (100x compression)](https://huggingface.co/Xenova/slimsam-77-uniform)

---

## Next Steps (Implementation Phase)

1. **Prototype Selection** (2-4 hours): Spin up quick Transformers.js demo with SlimSAM; measure latency on target device
2. **Load Testing**: Benchmark bundle size, cold-start performance, and memory usage
3. **User Testing**: Validate click-to-segment UX; collect feedback on latency perception (50ms is imperceptible)
4. **Scaling Decision**: If >1K req/day, evaluate hybrid or API approach; if <100/day, full client-side sufficient
5. **Model Selection**: Confirm SAM2 vs SAM3 based on text-prompt requirements

---

## Unresolved Questions

1. **SAM3 browser readiness**: No Transformers.js support yet; ONNX pathway unclear. Recommend monitoring HuggingFace releases.
2. **Quantization impact**: How much quality loss with 8-bit quantized models vs FP32? Needs empirical testing on target use case.
3. **Video SAM2 memory**: Streaming memory architecture in browser = untested. Server-side encoder likely required for video.
4. **Mobile Safari WebGPU**: Full spec parity with Chrome/Edge? Check compatibility matrix before committing.
