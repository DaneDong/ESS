# 项目说明

外贸独立站，面向海外 B2B 买家。

## 技术栈
- Astro（静态输出），Tailwind CSS
- 部署：Cloudflare Pages，push 到 main 自动部署
- 表单：functions/api/contact.js，使用 Resend 发邮件 + Turnstile 防垃圾

## 目录约定
- 页面：src/pages/
- 文章：src/content/articles/*.md（frontmatter 字段见 src/content.config.ts）
- 产品：src/content/products/*.md
- 公共组件：src/components/

## 工作规则
- 每次改动后运行 `npm run build` 和 `npm run lint`，失败必须修复后再汇报
- 不要提交任何密钥，环境变量统一用 `env.XXX` 读取
- 不要修改 functions/ 之外的后端逻辑
- 每个页面必须有唯一的 title、description、一个 H1
- 改动完成后用中文简要汇报：改了哪些文件、为什么、如何验证
- 不确定的需求先提问，不要自行假设业务信息（公司名、产品参数、联系方式等）

## 禁止事项
- 不编造产品参数、认证、客户案例
- 不删除已有文章，除非明确要求