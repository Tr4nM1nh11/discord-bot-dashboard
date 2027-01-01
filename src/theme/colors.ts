export const colors = {
  brand: {
    100: '#FDF0CC',
    200: '#F7D070',
    300: '#E0A526',
    400: '#9A6700',
    500: '#845800',
    600: '#6E4900',
    700: '#573A00',
    800: '#3F2A00',
    900: '#281B00',
  },
  brandAlpha: {
    500: '#E0A5269c',
    100: '#E0A5262d',
  },
  secondaryGray: {
    100: '#F5EEF3',
    200: '#ECE2EA',
    300: '#FBF7FA',
    400: '#E8DCE5',
    500: '#9A8896',
    600: '#B5A3B1',
    700: '#7D6A79',
    800: '#6E5B6A',
    900: '#241822',
  },
  red: {
    500: '#EE5D50',
    600: '#E31A1A',
  },
  blue: {
    50: '#EFF4FB',
    500: '#3965FF',
  },
  orange: {
    100: '#FFF6DA',
    500: '#FFB547',
  },
  green: {
    100: '#E6FAF5',
    500: '#01B574',
  },
  navy: {
    50: '#F6E8F0',
    100: '#E8C5D8',
    200: '#D39AB9',
    300: '#A66389',
    400: '#783B5E',
    500: '#582544',
    600: '#3B1A2E',
    700: '#291221',
    800: '#1B0D17',
    900: '#10080E',
  },
  gray: {
    100: '#FDFBFC',
  },
};
export const light = {
  globalBg: 'secondaryGray.300',
  brand: 'brand.500',
  textColorPrimary: 'secondaryGray.900',
  textColorSecondary: 'gray.600',
  cardBg: 'white',
  shadow: '14px 17px 40px 4px rgba(112, 144, 176, 0.18)',
};

export const dark = {
  globalBg: 'navy.900',
  brand: 'brand.400',
  textColorPrimary: 'white',
  textColorSecondary: 'gray.300',
  cardBg: 'navy.800',
  shadow: '14px 17px 40px 4px rgba(2, 4, 6, 0.06)',
};

/** Màu bán trong suốt (nền mờ). Đổi tông thì sửa ở đây cùng với `brand` và `navy`. */
export const glass = {
  cardLight: 'rgba(255, 255, 255, 0.82)',
  cardDark: 'rgba(17, 35, 61, 0.78)',
  navDark: 'rgba(17, 35, 61, 0.88)',
  overlayLight: 'rgba(244, 247, 254, 0.45)',
  overlayDark: 'rgba(8, 18, 36, 0.66)',
};