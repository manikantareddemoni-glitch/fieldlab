export const SKY_LIGHT_BLUE_PALETTE = {
  id: 'light-blue',
  name: 'Crisp Sky Light Blue',
  accent1: '#0284C7',
  accent1Dark: '#38BDF8',
  accent2: '#0EA5E9',
  accent2Dark: '#0EA5E9',
  accent3: '#38BDF8',
  accent3Dark: '#7DD3FC',
  hueStart: 196,
  hueSpan: 14,
}

export function resolvePalette(darkMode) {
  return {
    ...SKY_LIGHT_BLUE_PALETTE,
    primary: darkMode ? SKY_LIGHT_BLUE_PALETTE.accent1Dark : SKY_LIGHT_BLUE_PALETTE.accent1,
    secondary: darkMode ? SKY_LIGHT_BLUE_PALETTE.accent2Dark : SKY_LIGHT_BLUE_PALETTE.accent2,
    tertiary: darkMode ? SKY_LIGHT_BLUE_PALETTE.accent3Dark : SKY_LIGHT_BLUE_PALETTE.accent3,
  }
}
