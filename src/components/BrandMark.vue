<script setup lang="ts">
import { computed } from 'vue'

/**
 * The reinihongo wordmark: レイ on one line, and 日本語 beside it turned 90°
 * (reading top to bottom, the glyphs lying on their side), scaled so the
 * turned line is exactly as tall as レイ.
 *
 * The glyphs are Noto Sans CJK JP outlines (SIL Open Font License 1.1), a
 * square-cut gothic that sits with the REINIHONGO capitals: レイ in Bold,
 * 日本語 in Black (it is drawn much smaller, so the heavier cut keeps the
 * strokes even). Baked to paths, so the mark costs no font request.
 *
 * Colour: the palette's primary, so the mark follows the palette picked in
 * the menu. `size` is the height in px; the width follows (W:H = 1844:784).
 * With a `label` the mark is an image of that name, otherwise decorative.
 */
const { size = 64, label } = defineProps<{ size?: number; label?: string }>()
const width = computed(() => Math.round((size * 1844) / 784))
</script>

<template>
  <svg
    class="brand-mark shrink-0"
    viewBox="0 0 1844 784"
    :width="width"
    :height="size"
    fill="currentColor"
    :role="label ? 'img' : undefined"
    :aria-label="label"
    :aria-hidden="label ? undefined : 'true'"
    focusable="false"
  >
    <path d="M0 707 87.1 782.2C108.2 768.4 128.4 762 141.2 757.4C357.6 686.8 547.4 577.7 673 427.3L607.9 323.7C490.6 466.7 286.1 584.1 136.6 627.2C136.6 557.5 136.6 252.2 136.6 150.4C136.6 114.6 140.3 81.6 145.8 45.8H1.8C7.3 72.4 11.9 115.5 11.9 150.4C11.9 252.2 11.9 578.6 11.9 647.4C11.9 668.5 11 684.1 0 707Z" />
    <path d="M743 387 800.8 502.5C913.6 469.5 1030.1 420 1124.5 370.5V663.9C1124.5 704.2 1120.8 762 1118.1 784H1263C1256.5 761.1 1254.7 704.2 1254.7 663.9V293.4C1343.7 234.7 1431.7 163.2 1501.4 94.4L1402.3 0C1342.7 72.4 1238.2 164.1 1143.8 222.8C1042 285.2 907.2 344.8 743 387Z" />
    <path d="M1697.4 41.4V156.1H1643.5V41.4ZM1737.2 41.4H1787.7V156.1H1737.2ZM1828.3 0H1584.7V41.4H1602.9V156.1H1584.7V199.5H1828.3Z M1843.8 353.9H1792.7V252.5H1751.8V330.7C1711.8 310.2 1674.7 278.2 1653.8 240.9C1645.7 250 1630.3 263.3 1620.3 270.2C1629.7 284.5 1641 298.1 1653.8 310.2H1625.3V353.9H1581.4V396.7H1625.3V438.4H1657.1C1643.3 451.4 1631.4 465.5 1621.4 480.7C1632.8 487.6 1649.6 501.9 1657.9 511.9C1678.3 474.3 1713.7 441.4 1751.8 420.5V498.9H1792.7V396.7H1843.8ZM1666.2 353.9V321.6C1680.3 333.4 1696 344.2 1712.9 353.9ZM1666.2 396.7H1713.7C1696.6 406.6 1680.5 417.7 1666.2 430.1Z M1756.2 534H1726.4V614.9H1756.2ZM1835.8 535.7H1806V615.5H1835.8ZM1717 534H1687.2V614.9H1717ZM1796.8 520.5H1765.6V625.2H1796.8ZM1687.7 642H1581.4V679.6H1590.8V726.8H1582.5V766H1687.7ZM1626.4 679.6H1652.1V726.8H1626.4ZM1733.6 622.1H1698.8V784H1733.6V760.8H1788.6V702.5L1803.2 704.7V773.8H1837.2V633.2H1803.2V665.8L1788.6 663.8V637.6H1754.9V658.6L1733.6 654.7ZM1754.9 697.3V722.4H1733.6V693.4ZM1677.2 532.9H1581.4V566.3H1591.3V617.4H1677.2ZM1646 566.3V583.4H1622.5V566.3Z" />
  </svg>
</template>

<style scoped>
.brand-mark {
  color: var(--color-primary);
}
</style>
