import preact from '@preact/preset-vite';
import { defineConfig } from 'wxt';

export default defineConfig({
  srcDir: 'src',
  manifestVersion: 3,
  manifest: {
    name: 'VIT-AP VTOP Helper',
    description:
      'Local-only dark mode, quick navigation, privacy mode, redesigned timetable, and attendance/CGPA calculators for VIT-AP VTOP.',
    permissions: ['storage'],
    host_permissions: ['https://vtop.vitap.ac.in/*'],
  },
  vite: () => ({
    plugins: [preact()],
  }),
});
