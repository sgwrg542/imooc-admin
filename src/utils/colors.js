function getLuminance (hexColor) {
  let hex = hexColor.replace('#', '')
  // 兼容简写 #fff 格式
  if (hex.length === 3) {
    hex = hex.split('').map(c => c + c).join('')
  }
  let r = parseInt(hex.substring(0, 2), 16) / 255
  let g = parseInt(hex.substring(2, 4), 16) / 255
  let b = parseInt(hex.substring(4, 6), 16) / 255

  r = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4)
  g = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4)
  b = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4)

  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function getContrastTextColor (bgHex) {
  const lum = getLuminance(bgHex)
  // WCAG标准阈值
  return lum > 0.179 ? '#000000' : '#ffffff'
}
