export const THEME = {
  colors: {
    brand: {
      primary: '#0f172a',
      secondary: '#64748b',
      background: '#ffffff',
      surface: '#f8fafc',
    },
    accent: {
      primary: '#637df1',
      hover: '#465de8',
      light: '#ebf0fe',
    },
    status: {
      success: '#10b981',
      error: '#ef4444',
      warning: '#f59e0b',
    }
  },
  animations: {
    transition: { type: "spring", stiffness: 300, damping: 30 },
    hover: { scale: 1.02, transition: { type: "spring", stiffness: 400, damping: 10 } },
    tap: { scale: 0.98 },
  }
};
