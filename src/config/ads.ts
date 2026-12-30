/**
 * Adsterra Slot Configuration
 *
 * Paste your Adsterra banner/script HTML snippets into the `htmlCode` strings below
 * when ready for production monetization.
 *
 * Compliance rules enforced by <AdSlot />:
 * - No popunders, no social bar, no sticky/floating overlays, no fake download buttons.
 * - Clearly labeled "Advertisement" with reserved min-height to prevent layout shift (CLS).
 * - Lazy-loaded only when scrolled near the viewport.
 * - Gracefully hidden in production builds whenever `htmlCode` is empty.
 */

export type AdSlotId = 'leaderboardHero' | 'inContentResults' | 'sidebarGuide' | 'leaderboardFaq';

export interface AdSlotConfig {
  id: AdSlotId;
  label: string;
  dimensionsLabel: string;
  minHeightPx: number;
  maxWidthClass: string;
  /**
   * Paste your verified Adsterra <script> / <div> snippet here.
   * Keep empty ('') until your Adsterra zone is approved.
   */
  htmlCode: string;
}

export const AD_SLOTS: Record<AdSlotId, AdSlotConfig> = {
  leaderboardHero: {
    id: 'leaderboardHero',
    label: 'Leaderboard Banner (Below Intro)',
    dimensionsLabel: '728 × 90 Responsive',
    minHeightPx: 90,
    maxWidthClass: 'max-w-[728px]',
    htmlCode: '',
  },
  inContentResults: {
    id: 'inContentResults',
    label: 'In-Content Banner (After Results)',
    dimensionsLabel: '300 × 250 Medium Rectangle',
    minHeightPx: 250,
    maxWidthClass: 'max-w-[336px]',
    htmlCode: `<script type="text/javascript">atOptions = {'key' : '5473461eefde410b125dde4d83a63db5', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {}};</script><script type="text/javascript" src="//bauval.org/22/5473461eefde410b125dde4d83a63db5"></script>`,
  },
  sidebarGuide: {
    id: 'sidebarGuide',
    label: 'Desktop Sidebar (Editorial Guide)',
    dimensionsLabel: '300 × 600 Half Page',
    minHeightPx: 600,
    maxWidthClass: 'max-w-[300px]',
    htmlCode: '',
  },
  leaderboardFaq: {
    id: 'leaderboardFaq',
    label: 'Footer Leaderboard (After FAQ)',
    dimensionsLabel: '728 × 90 Responsive',
    minHeightPx: 90,
    maxWidthClass: 'max-w-[728px]',
    htmlCode: '',
  },
};
