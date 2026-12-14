/**
 * Systemic Z-Index Layer Registry
 * Prevents arbitrary z-index stacking collisions across fixed chrome, modals, and overlays.
 */
export const Z_LAYERS = {
  base: 0,
  stickyStage: 10,
  modalBackdrop: 40,
  modalDialog: 45,
  mobileMenuOverlay: 50,
  floatingNav: 55,
  grainOverlay: 60,
} as const;
