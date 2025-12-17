/** @type {import("prettier").Config} */
module.exports = {
  // 基础规则
  printWidth: 20, // 每行最大字符数
  tabWidth: 2, // 缩进空格数
  useTabs: false, // 使用空格而非制表符
  singleQuote: true, // 单引号（适配 React/TS 习惯）
  semi: true, // 语句末尾加分号
  trailingComma: 'es5', // 尾逗号（ES5 兼容模式：对象/数组最后一项加逗号）
  bracketSpacing: true, // 对象字面量括号两侧加空格（{ a: 1 } 而非 {a:1}）
  bracketSameLine: false, // JSX 标签闭合符不换行（React 推荐）
  arrowParens: 'avoid', // 箭头函数单个参数省略括号（(x) => x → x => x）
  endOfLine: 'lf', // 换行符（LF，适配 Linux/macOS/Windows 跨平台）
  embeddedLanguageFormatting: 'auto', // 自动格式化嵌入的代码（如 MD 中的代码块）

  // 插件配置（需提前安装对应插件）
  plugins: [
    require.resolve('prettier-plugin-tailwindcss'), // 自动排序 Tailwind 类名（核心）
    require.resolve('@trivago/prettier-plugin-sort-imports'), // 排序 import 语句（可选）
  ],

  // 插件规则
  tailwindConfig: './tailwind.config.ts', // 指定 Tailwind 配置文件路径
  importOrder: [
    // 排序 import 规则（可选）
    '^react$',
    '^next/(.*)$',
    '<THIRD_PARTY_MODULES>', // 第三方库
    '^@/components/(.*)$', // 本地组件
    '^@/lib/(.*)$', // 本地工具库
    '^@/app/(.*)$', // App Router 路径
    '^[./]', // 相对路径
  ],
  importOrderSeparation: true, // 不同分组间空行
  importOrderSortSpecifiers: true, // 排序 import 内的 specifiers

  // 忽略格式化的文件（也可单独创建 .prettierignore）
  overrides: [
    {
      files: ['*.md', '*.mdx'],
      options: {
        printWidth: 80, // 文档类文件每行字符数更少
      },
    },
    {
      files: ['*.json', '*.yml'],
      options: {
        tabWidth: 2,
      },
    },
  ],
};