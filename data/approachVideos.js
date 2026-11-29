/** Fichiers dans public/video/ — un par pilier */
function publicVideoPath(filename) {
  return `/video/${encodeURIComponent(filename)}`;
}

export const HOME_APPROACH_VIDEOS = [
  {
    labelKey: "footer.pillarBody",
    hintKey: "footer.pillarBodyHint",
    icon: "fa-heart-pulse",
    videoSrc: publicVideoPath("Corps .mp4"),
  },
  {
    labelKey: "footer.pillarMind",
    hintKey: "footer.pillarMindHint",
    icon: "fa-brain",
    videoSrc: publicVideoPath("Esprit.mp4"),
  },
  {
    labelKey: "footer.pillarBalance",
    hintKey: "footer.pillarBalanceHint",
    icon: "fa-scale-balanced",
    videoSrc: publicVideoPath("_ÉQUILIBRE.mp4"),
  },
  {
    labelKey: "footer.pillarConfidence",
    hintKey: "footer.pillarConfidenceHint",
    icon: "fa-star",
    videoSrc: publicVideoPath("confiance.mp4"),
  },
];