import { defineConfig } from 'allure';

export default defineConfig({
  name: 'Self-handling Auto project',
  output: './allure-report',
  plugins: { awesome: { options: { singleFile: true } } },
});
