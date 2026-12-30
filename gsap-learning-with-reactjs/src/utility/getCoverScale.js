export const getCoverScale = (element) => {
  const width = window.innerWidth;
  const height = window.innerHeight;

  const scaleX = width / element.offsetWidth;
  const scaleY = height / element.offsetHeight;

  return Math.max(scaleX, scaleY) * 1.2;
};