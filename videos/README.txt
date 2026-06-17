REAL USE CASES — VIDEOS
=======================

Drop your video files into this folder using these exact names. Each one
maps to one card in the "Real Use Cases" section (left to right):

  use-case-1.mp4   ->  "Multiple Systems. One Tool."
  use-case-2.mp4   ->  "Pay Per Use"
  use-case-3.mp4   ->  "Expert-Level Diagnostics. Made Simple."
  use-case-4.mp4   ->  "Diagnose Faster. Keep Trucks Moving."
  use-case-5.mp4   ->  "Expert Diagnostics. Without the Learning Curve."
  use-case-6.mp4   ->  "Clear Reports. Faster Decisions."

NOTES
-----
- Format: MP4 (H.264 + AAC) plays everywhere. You can also add .webm —
  just add another <source> line in index.html for that card.
- Until a file exists, the card shows its POSTER image (the original
  Figma still) and the play button. As soon as the matching .mp4 is in
  this folder, clicking the play button plays it inline with controls.
- Recommended aspect ratio: portrait ~302x520 (the card shape). Other
  ratios still work — the video is cropped to "cover" the card.
- To change a poster image, edit the `poster="assets/imgImageX.png"`
  attribute on that card's <video> in index.html.
