import { AnimatePresence, motion } from 'motion/react';
import {
  COLORS,
  PRESET_DESIGNS,
  type ColorId,
  type DesignPosition,
  type GarmentSize,
} from '../data/catalog';
import type { CustomDesignPayload, DesignSource } from '../utils/vendingLogic';
import { getPlacementLabel } from '../utils/vendingLogic';

interface GarmentPreviewStageProps {
  garmentName: string;
  cutStyle: 'regular' | 'oversize';
  colorId: ColorId;
  size: GarmentSize;
  showDesign: boolean;
  designSource?: DesignSource;
  presetId?: string;
  customDesign?: CustomDesignPayload | null;
  designPos?: DesignPosition;
  designScale?: number;
  compact?: boolean;
}

function renderTshirtSilhouette(
  cutStyle: 'regular' | 'oversize',
  hex: string,
  stroke: string,
  isDark: boolean,
  isBackView: boolean
) {
  const seam = isDark ? 'rgba(255,255,255,0.16)' : 'rgba(29,29,31,0.12)';
  const isOversize = cutStyle === 'oversize';
  const sleeveOuterX = isOversize ? 22 : 34;
  const sleeveBottomX = isOversize ? 44 : 52;
  const sleeveBottomY = isOversize ? 150 : 138;
  const bodyLeft = isOversize ? 72 : 78;
  const bodyRight = isOversize ? 208 : 202;

  return (
    <svg
      viewBox="0 0 280 300"
      className="h-full w-full drop-shadow-[0_18px_28px_rgba(29,29,31,0.12)]"
      aria-hidden="true"
    >
      <path
        d={`M104,44 Q140,${isBackView ? 54 : 68} 176,44 L${280 - sleeveOuterX},82 L${280 - sleeveBottomX},${sleeveBottomY} L${bodyRight},124 L${bodyRight},268 L${bodyLeft},268 L${bodyLeft},124 L${sleeveBottomX},${sleeveBottomY} L${sleeveOuterX},82 Z`}
        fill={hex}
        stroke={stroke}
        strokeWidth="2.2"
        strokeLinejoin="round"
        style={{ transition: 'fill 260ms cubic-bezier(0.22, 1, 0.36, 1), stroke 260ms cubic-bezier(0.22, 1, 0.36, 1), d 260ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      />
      <path
        d={`M104,44 Q140,${isBackView ? 56 : 74} 176,44`}
        fill="none"
        stroke={seam}
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <line
        x1={bodyLeft + 2}
        y1="256"
        x2={bodyRight - 2}
        y2="256"
        stroke={seam}
        strokeWidth="1.2"
        strokeDasharray="3 3"
      />
      <path d={`M${bodyLeft},124 L${bodyLeft - 6},84`} fill="none" stroke={seam} strokeWidth="1.2" />
      <path d={`M${bodyRight},124 L${bodyRight + 6},84`} fill="none" stroke={seam} strokeWidth="1.2" />
    </svg>
  );
}

export function GarmentPreviewStage({
  garmentName,
  cutStyle,
  colorId,
  size,
  showDesign,
  designSource = 'preset',
  presetId = PRESET_DESIGNS[0].id,
  customDesign = null,
  designPos = 'center',
  designScale = 100,
  compact = false,
}: GarmentPreviewStageProps) {
  const color = COLORS.find((c) => c.id === colorId) ?? COLORS[0];
  const preset = PRESET_DESIGNS.find((p) => p.id === presetId) ?? PRESET_DESIGNS[0];

  const isBackView = showDesign && designPos === 'back';
  const showCustom = showDesign && designSource === 'custom' && Boolean(customDesign?.imageData);
  const showPreset = showDesign && designSource === 'preset';
  const hasVisibleDesign = showCustom || showPreset;

  const baseSizePx = designPos === 'pocket' ? 40 : compact ? 84 : 96;
  const renderedPx = Math.round(baseSizePx * (designScale / 100));

  let topPercent = '49%';
  let leftPercent = '50%';
  if (designPos === 'pocket') {
    topPercent = '37%';
    leftPercent = '60%';
  } else if (designPos === 'back') {
    topPercent = '46%';
    leftPercent = '50%';
  }

  const designKey = showCustom ? `custom-${customDesign?.uploadedAt ?? 'img'}` : `preset-${preset.id}`;

  return (
    <div className={compact ? 'space-y-2.5' : 'space-y-3'} data-testid="garment-preview-stage">
      <div
        className={`relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/85 bg-gradient-to-br from-white/75 via-white/45 to-[#E6ECF5]/60 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_4px_16px_-6px_rgba(15,23,42,0.06)] ${
          compact ? 'h-[208px]' : 'h-[244px]'
        }`}
      >
        {/* Subtle studio pedestal floor reflection */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 h-6 w-48 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.09)_0%,transparent_72%)]"
        />

        <motion.div
          key={isBackView ? 'back-view' : 'front-view'}
          initial={{ opacity: 0.85, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className={`relative flex items-center justify-center ${
            compact ? 'h-[190px] w-[182px]' : 'h-[220px] w-[210px]'
          }`}
        >
          {renderTshirtSilhouette(cutStyle, color.hex, color.stroke, color.isDark, isBackView)}

          <AnimatePresence mode="wait">
            {hasVisibleDesign && (
              <div
                className="pointer-events-none absolute"
                style={{
                  width: `${renderedPx}px`,
                  height: `${renderedPx}px`,
                  top: topPercent,
                  left: leftPercent,
                  transform: 'translate(-50%, -50%)',
                }}
                data-testid="design-overlay"
              >
                <motion.div
                  key={`${designKey}-${designPos}`}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  className="flex h-full w-full items-center justify-center"
                >
                  {showCustom && customDesign ? (
                    <img
                      src={customDesign.imageData}
                      alt={customDesign.title || 'Desain Customer'}
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full rounded object-contain drop-shadow-sm"
                    />
                  ) : (
                    <div
                      className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                      dangerouslySetInnerHTML={{ __html: preset.svg }}
                    />
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </motion.div>

        <span className="absolute bottom-3 left-3.5 text-xs font-medium text-[#6E6E73]">
          {isBackView ? 'Tampak Belakang' : 'Tampak Depan'}
        </span>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
        <span className="font-medium text-[#1D1D1F]">
          {garmentName} · {color.name} · {size}
        </span>
        <span className="font-mono tabular-nums text-[#6E6E73]">
          {showDesign ? `${getPlacementLabel(designPos)} · ${designScale}%` : 'Kaos Polos'}
        </span>
      </div>
    </div>
  );
}
