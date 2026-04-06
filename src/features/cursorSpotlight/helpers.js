export function getRelativeMousePosition(event) {
  const rect = event.currentTarget.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
}

export function buildClipPath(isActive, radius, position) {
  if (!isActive) {
    return "circle(0px at -9999px -9999px)";
  }

  return `circle(${radius}px at ${position.x}px ${position.y}px)`;
}
