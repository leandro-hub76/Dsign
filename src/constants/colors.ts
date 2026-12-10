// Paleta modo claro. Todos los colores de la app viven aquí (nunca en los componentes).
export const lightColors = {
  background: '#FFFFFF',
  card: '#F2F4EA',
  primary: '#4F5D39',
  primarySoft: '#9BA463',
  text: '#333B27',
  border: '#4ADE80',

  // Texto sobre botones primarios (Button, pestaña activa, etc.)
  onPrimary: '#FFFFFF',
  // Texto e iconos sobre tarjetas de curso (courseCard) y píldoras
  textMuted: '#FFFFFF',
  textMutedSoft: '#F2F4EA',
  textSecondary: '#626A55',

  // Tarjetas de cursos, píldoras y contenedores verdes
  courseCard: '#4F5D39',
  // Campos de formulario
  field: '#AAB09F',

  tabBarBackground: '#FFFFFF',
  tabBarBorder: 'transparent',
  tabBarActiveBackground: '#4F5D39',
  tabBarActiveIcon: '#FFFFFF',
  tabBarInactiveIcon: '#4F5D39',

  track: '#E6E8DC',
  progressTrack: '#D4D2BD',
  progressFill: '#9BA463',
  segmentActive: '#9BA463',

  success: '#4ADE80',
  successSoft: '#EDF8EF',
  error: '#EF4444',
  errorSoft: '#FDEEEE',
  gold: '#D4B13A',
  locked: '#2F3A20',
  pill: '#8C8C8C',
  danger: '#B80000',
  divider: '#B9BBAE',
  sand: '#D4D2BD',
  shadow: '#333B27',
};

export type Colors = typeof lightColors;

// Paleta modo oscuro
export const darkColors: Colors = {
  background: '#151914',
  card: '#272F25',
  primary: '#C7D698',
  primarySoft: '#6F8250',
  text: '#F1F4E9',
  border: '#455240',

  onPrimary: '#222B17',
  textMuted: '#F1F4E9',
  textMutedSoft: '#C0CBB7',
  textSecondary: '#C0CBB7',

  courseCard: '#35422E',
  field: '#2B3428',

  tabBarBackground: '#242C22',
  tabBarBorder: '#455240',
  tabBarActiveBackground: '#304438',
  tabBarActiveIcon: '#86E9AA',
  tabBarInactiveIcon: '#C0CBB7',

  track: '#455240',
  progressTrack: '#455240',
  progressFill: '#C7D698',
  segmentActive: '#C7D698',

  success: '#86E9AA',
  successSoft: '#203C2D',
  error: '#FFA49E',
  errorSoft: '#442D2B',
  gold: '#D4B13A',
  locked: '#455240',
  pill: '#455240',
  danger: '#903E3A',
  divider: '#455240',
  sand: '#C0CBB7',
  shadow: '#000000',
};
