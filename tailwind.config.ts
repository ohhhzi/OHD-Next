import type { Config } from 'tailwindcss';
import defaultTheme from 'tailwindcss/defaultTheme';


const config: Config = {
  // 覆盖/扩展 Tailwind 核心预设（适配 Next.js 无额外重置）
  presets: [],
  // 关键：配置 Next.js 所有使用 Tailwind 类的文件路径
  content: [
    // App Router 路径（Next.js 13+ 主流）
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx,mdx}',
    // Pages Router 路径（兼容旧版）
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}', // 若项目有 src 目录
    // 第三方组件/库路径（可选）
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  // 暗黑模式：基于 class 切换（Next.js 推荐方案）
  darkMode: 'class',
  // 自定义主题（贴合 Next.js 设计体系）
  theme: {
    // 移除默认断点，自定义适配 Next.js 响应式设计
    screens: {
      sm: '640px', // 移动端横屏
      md: '768px', // 平板竖屏
      lg: '1024px', // 平板横屏/小屏桌面
      xl: '1280px', // 标准桌面
      '2xl': '1536px', // 大屏桌面
      '3xl': '1920px', // 4K 屏（扩展）
    },
    // 继承默认主题并扩展
    extend: {
      // 自定义字体：优先 Next.js 推荐的 Inter 字体（需在 layout.tsx 引入）
      fontFamily: {
        sans: [
          'Inter',
          'system-ui',
          '-apple-system',
          'BlinkMacSystemFont',
          'Segoe UI',
          'Roboto',
          'Helvetica Neue',
          'Arial',
          'sans-serif',
          ...defaultTheme.fontFamily.sans,
        ],
        mono: [
          'JetBrains Mono',
          'Menlo',
          'Monaco',
          'Consolas',
          'monospace',
          ...defaultTheme.fontFamily.mono,
        ],
        poppins:'var(--font-poppins)',
        roboto:'var(--font-roboto)',
      },
      // 自定义颜色：适配 Next.js 暗黑模式自动切换
      colors: {
        // 主色调（Next.js 品牌蓝）
        next: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6', // 核心主色
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        // 中性色（适配 Next.js 页面背景）
        neutral: {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },
      // 自定义动画（适配 Next.js 页面过渡）
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
      // 自定义间距（适配 Next.js 容器布局）
      spacing: {
        'container': 'max(1280px, 100vw - 2rem)', // 响应式容器宽度
      },
    },
  },
  // 插件配置（Next.js 常用）
  plugins: [
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    require("daisyui")
  ],
  daisyui: {
    themes:["light","dark","cupcake"]
  }
};

export default config;