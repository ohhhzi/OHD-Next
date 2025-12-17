// tailwind.d.ts
import type { Config } from 'tailwindcss';
import type { DaisyUIConfig } from 'daisyui';

// 扩展 Tailwind 的 Config 类型，添加 daisyui 字段
declare module 'tailwindcss' {
    interface Config {
        
    daisyui?: DaisyUIConfig;
  }
}