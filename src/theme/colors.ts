export const colors = {
  brand: {
    100: '#FFE4F0',
    200: '#FFB3D4',
    300: '#FF70B0',
    400: '#FF4F9A',
    500: '#EC3A86',
    600: '#C9256D',
    700: '#9E1753',
    800: '#6E0D38',
    900: '#420520',
  },
  brandAlpha: {
    500: '#FF4F9A9C',
    100: '#FF4F9A29',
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
  overlayLight: 'rgba(244, 247, 254, 0.78)',
  overlayDark: 'rgba(8, 18, 36, 0.66)',
};