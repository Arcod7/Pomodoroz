export default function getColor(i: number, NUM_ITEMS: number) {
  const multiplier = 255 / (NUM_ITEMS - 1);
  const colorVal = i * multiplier;
  return `rgb(${255 - colorVal}, ${Math.abs(128 - colorVal)}, ${colorVal} )`;
}
