export type CategoryKey = "image" | "audio" | "video" | "pdf";
export type WheelMode = "CONVERT" | "ACTIONS";
export type DistroKey = "ubuntu" | "fedora" | "arch";

export interface SampleFile {
  id: string;
  name: string;
  ext: string;
  size: string;
  category: CategoryKey;
  badge: string;
  defaultMode: WheelMode;
  convertSlices: readonly string[];
  actionSlices: readonly string[];
}

export const SAMPLE_FILES: readonly SampleFile[] = [
  {
    id: "product",
    name: "product_shot.png",
    ext: "PNG",
    size: "2.4 MB",
    category: "image",
    badge: "1 PNG",
    defaultMode: "CONVERT",
    convertSlices: ["WEBP", "JPG", "PNG", "AVIF", "ICO", "TIFF"],
    actionSlices: ["Remove BG", "OCR Text", "Compress", "To PDF", "Collage", "Strip EXIF"],
  },
  {
    id: "invoice",
    name: "invoice_scan.jpg",
    ext: "JPG",
    size: "1.1 MB",
    category: "image",
    badge: "1 JPG",
    defaultMode: "ACTIONS",
    convertSlices: ["WEBP", "JPG", "PNG", "AVIF", "ICO", "TIFF"],
    actionSlices: ["Remove BG", "OCR Text", "Compress", "To PDF", "Collage", "Strip EXIF"],
  },
  {
    id: "podcast",
    name: "podcast_raw.wav",
    ext: "WAV",
    size: "38.6 MB",
    category: "audio",
    badge: "1 WAV",
    defaultMode: "CONVERT",
    convertSlices: ["MP3", "FLAC", "OGG", "M4A", "WAV", "OPUS"],
    actionSlices: ["Compress 128k", "Normalize", "Trim Silence", "Mono Mix", "Extract Info", "Fade In/Out"],
  },
  {
    id: "lecture",
    name: "lecture_notes.pdf",
    ext: "PDF",
    size: "4.8 MB",
    category: "pdf",
    badge: "1 PDF",
    defaultMode: "ACTIONS",
    convertSlices: ["Merge PDFs", "Split Pages", "Extract Text", "Compress PDF", "Rotate 90°", "Metadata Info"],
    actionSlices: ["Merge PDFs", "Split Pages", "Extract Text", "Compress PDF", "Rotate 90°", "Metadata Info"],
  },
];

export const FORMATS_MATRIX: Record<
  CategoryKey,
  {
    label: string;
    extensions: string;
    supportsConvert: boolean;
    convert: readonly { name: string; note: string }[];
    actions: readonly { name: string; note: string }[];
  }
> = {
  image: {
    label: "Images",
    extensions: ".png, .jpg, .jpeg, .webp, .bmp, .tiff",
    supportsConvert: true,
    convert: [
      { name: "WEBP", note: "Modern web lossy/lossless" },
      { name: "JPG", note: "Flattens alpha cleanly" },
      { name: "PNG", note: "Lossless RGBA preservation" },
      { name: "AVIF", note: "High-efficiency compression" },
      { name: "ICO", note: "Multi-size desktop icons" },
      { name: "TIFF", note: "Deflate archival frames" },
    ],
    actions: [
      { name: "Remove BG", note: "Offline u2netp cutout" },
      { name: "OCR Text", note: "Saves .txt + clipboard" },
      { name: "Compress", note: "Smart quality reduction" },
      { name: "To PDF", note: "Combines 1+ images" },
      { name: "Collage", note: "Clean 1x2 / 2x2 grid" },
      { name: "Strip EXIF", note: "Removes camera metadata" },
    ],
  },
  audio: {
    label: "Audio",
    extensions: ".wav, .mp3, .flac, .ogg, .m4a, .opus",
    supportsConvert: true,
    convert: [
      { name: "MP3", note: "VBR libmp3lame high quality" },
      { name: "FLAC", note: "Lossless audio archive" },
      { name: "OGG", note: "Open Vorbis stream" },
      { name: "M4A", note: "AAC 192 kbps stereo" },
      { name: "WAV", note: "Uncompressed 16-bit PCM" },
      { name: "OPUS", note: "Low-latency 128 kbps" },
    ],
    actions: [
      { name: "Compress 128k", note: "Compact 128 kbps output" },
      { name: "Normalize", note: "EBU R128 loudnorm (-16 LUFS)" },
      { name: "Trim Silence", note: "Cuts leading & trailing gaps" },
      { name: "Mono Mix", note: "Downmixes to single channel" },
      { name: "Extract Info", note: "Exports ffprobe summary .txt" },
      { name: "Fade In/Out", note: "Smooth 1.5s volume ramps" },
    ],
  },
  video: {
    label: "Video",
    extensions: ".mp4, .mkv, .mov, .avi, .webm",
    supportsConvert: true,
    convert: [
      { name: "MP4", note: "H.264 + AAC faststart" },
      { name: "GIF", note: "Two-pass palettegen loop" },
      { name: "WEBM", note: "VP9 + Opus web video" },
      { name: "MP3 (Audio)", note: "Extracts audio track" },
      { name: "MKV", note: "Matroska container" },
      { name: "MOV", note: "QuickTime H.264 + AAC" },
    ],
    actions: [
      { name: "Compress H.264", note: "CRF 28 space saver" },
      { name: "720p Resize", note: "Scales height to <= 720px" },
      { name: "Mute Audio", note: "Stream copy without audio" },
      { name: "First Frame JPG", note: "Extracts frame 0 snapshot" },
      { name: "Speed 2x", note: "2x video + atempo audio" },
      { name: "Strip Metadata", note: "Fast stream-copy scrub" },
    ],
  },
  pdf: {
    label: "PDF",
    extensions: ".pdf",
    supportsConvert: false,
    convert: [],
    actions: [
      { name: "Merge PDFs", note: "Combines into merged_output.pdf" },
      { name: "Split Pages", note: "Individual page PDFs" },
      { name: "Extract Text", note: "Page-by-page .txt export" },
      { name: "Compress PDF", note: "Stream & object deduplication" },
      { name: "Rotate 90°", note: "Rotates every page clockwise" },
      { name: "Metadata Info", note: "Page size & metadata .txt" },
    ],
  },
};

export const DISTRO_COMMANDS: Record<
  DistroKey,
  { label: string; sysCommand: string }
> = {
  ubuntu: {
    label: "Ubuntu / Mint / Debian",
    sysCommand: "sudo apt update && sudo apt install -y ffmpeg tesseract-ocr tesseract-ocr-eng tesseract-ocr-ara tesseract-ocr-fra",
  },
  fedora: {
    label: "Fedora",
    sysCommand: "sudo dnf install -y ffmpeg tesseract tesseract-langpack-eng",
  },
  arch: {
    label: "Arch Linux",
    sysCommand: "sudo pacman -S ffmpeg tesseract tesseract-data-eng",
  },
};

export function getSimulatedOutput(fileName: string, sliceLabel: string): {
  outputName: string;
  duration: string;
  extra?: string;
} {
  const dotIdx = fileName.lastIndexOf(".");
  const stem = dotIdx > 0 ? fileName.slice(0, dotIdx) : fileName;
  const ext = dotIdx > 0 ? fileName.slice(dotIdx).toLowerCase() : "";

  const formatExt: Record<string, string> = {
    WEBP: ".webp",
    JPG: ".jpg",
    PNG: ".png",
    AVIF: ".avif",
    ICO: ".ico",
    TIFF: ".tiff",
    MP3: ".mp3",
    FLAC: ".flac",
    OGG: ".ogg",
    M4A: ".m4a",
    WAV: ".wav",
    OPUS: ".opus",
    MP4: ".mp4",
    GIF: ".gif",
    WEBM: ".webm",
    "MP3 (Audio)": ".mp3",
    MKV: ".mkv",
    MOV: ".mov",
  };
  if (formatExt[sliceLabel]) {
    const outExt = formatExt[sliceLabel];
    const finalName = outExt === ext ? `${stem}_converted${outExt}` : `${stem}${outExt}`;
    return { outputName: finalName, duration: "0.2s" };
  }

  const actionMap: Record<string, { suffix: string; duration: string; extra?: string }> = {
    "Remove BG": { suffix: "_nobg.png", duration: "0.4s" },
    "OCR Text": { suffix: "_ocr.txt", duration: "0.3s", extra: "Copied to clipboard" },
    Compress: { suffix: `_compressed${ext}`, duration: "0.1s" },
    "To PDF": { suffix: ".pdf", duration: "0.2s" },
    Collage: { suffix: "_collage.png", duration: "0.2s" },
    "Strip EXIF": { suffix: `_no_exif${ext}`, duration: "0.1s" },
    "Compress 128k": { suffix: "_128k.mp3", duration: "0.5s" },
    Normalize: { suffix: `_normalized${ext}`, duration: "0.6s" },
    "Trim Silence": { suffix: `_trimmed${ext}`, duration: "0.4s" },
    "Mono Mix": { suffix: `_mono${ext}`, duration: "0.3s" },
    "Extract Info": { suffix: "_info.txt", duration: "0.1s" },
    "Fade In/Out": { suffix: `_faded${ext}`, duration: "0.4s" },
    "Merge PDFs": { suffix: "_merged.pdf", duration: "0.2s" },
    "Split Pages": { suffix: "_page_001.pdf", duration: "0.2s" },
    "Extract Text": { suffix: "_text.txt", duration: "0.2s" },
    "Compress PDF": { suffix: "_compressed.pdf", duration: "0.3s" },
    "Rotate 90°": { suffix: "_rotated.pdf", duration: "0.1s" },
    "Metadata Info": { suffix: "_info.txt", duration: "0.1s" },
  };
  const info = actionMap[sliceLabel] ?? { suffix: "_done", duration: "0.2s" };
  return {
    outputName: sliceLabel === "Merge PDFs" ? "merged_output.pdf" : `${stem}${info.suffix}`,
    duration: info.duration,
    extra: info.extra,
  };
}
