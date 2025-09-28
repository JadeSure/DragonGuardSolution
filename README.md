# dragonguard solutions

一个为澳洲中小企业设计的现代化、多语言 IT 咨询公司网站。基于 Next.js 14、TypeScript 和 Tailwind CSS 构建，具有强大的 SEO 优化、表单处理和国际化支持。

**A modern, multilingual IT consulting website designed for Australian SMBs. Built with Next.js 14, TypeScript, and Tailwind CSS, featuring strong SEO optimization, form handling, and internationalization support.**

## 🌟 特性 / Features

- ✅ **Next.js 14** with App Router and TypeScript
- ✅ **国际化支持** - 中文 (zh-CN) 和澳洲英语 (en-AU)
- ✅ **响应式设计** - 移动优先，支持所有设备
- ✅ **SEO 优化** - Meta tags、Open Graph、Twitter Cards、结构化数据
- ✅ **表单处理** - 带验证的联系表单，支持邮件发送
- ✅ **动画效果** - Framer Motion 驱动的流畅动画
- ✅ **无障碍** - WCAG 2.1 AA 标准合规
- ✅ **性能优化** - 针对 Lighthouse 分数优化
- ✅ **现代 UI** - shadcn/ui 组件库

## 🚀 快速开始 / Quick Start

### 环境要求 / Prerequisites

- Node.js 18+ 
- pnpm (推荐) / npm / yarn

### 本地开发 / Local Development

1. **克隆项目 / Clone the repository**
   ```bash
   git clone <repository-url>
   cd dragonguard
   ```

2. **安装依赖 / Install dependencies**
   ```bash
   pnpm install
   ```

3. **配置环境变量 / Setup environment variables**
   ```bash
   cp .env.example .env.local
   ```
   编辑 `.env.local` 填入必要的配置。

4. **启动开发服务器 / Start development server**
   ```bash
   pnpm dev
   ```

5. **访问网站 / Visit the website**
   打开 [http://localhost:3000](http://localhost:3000)

## 📁 项目结构 / Project Structure

```
dragonguard/
├── app/                          # Next.js App Router
│   ├── [locale]/                 # 国际化路由
│   │   ├── layout.tsx           # 本地化布局
│   │   ├── page.tsx             # 首页
│   │   ├── privacy/             # 隐私政策页面
│   │   └── terms/               # 服务条款页面
│   ├── api/                     # API 路由
│   │   └── contact/             # 联系表单 API
│   ├── og/                      # 动态 OG 图片生成
│   ├── globals.css              # 全局样式
│   ├── layout.tsx               # 根布局
│   ├── robots.ts                # 机器人协议
│   └── sitemap.ts               # 站点地图
├── components/                   # React 组件
│   ├── forms/                   # 表单组件
│   ├── layout/                  # 布局组件
│   ├── sections/                # 页面段落组件
│   └── ui/                      # 基础 UI 组件 (shadcn/ui)
├── hooks/                       # React Hooks
├── lib/                         # 工具库
│   ├── analytics.ts             # Google Analytics
│   ├── i18n.ts                  # 国际化配置
│   ├── mail.ts                  # 邮件发送
│   ├── rate-limit.ts            # 请求限流
│   ├── schema.ts                # JSON-LD 结构化数据
│   ├── seo.ts                   # SEO 配置
│   ├── utils.ts                 # 通用工具
│   └── validations.ts           # 表单验证
├── messages/                    # 国际化消息文件
│   ├── en.json                  # 英文
│   └── zh.json                  # 中文
├── public/                      # 静态资源
├── middleware.ts                # Next.js 中间件
├── next.config.js               # Next.js 配置
├── next-sitemap.config.js       # 站点地图配置
└── tailwind.config.ts           # Tailwind CSS 配置
```

## 🔧 环境变量配置 / Environment Variables

| 变量名 | 描述 | 必需 | 默认值 |
|--------|------|------|--------|
| `NEXT_PUBLIC_SITE_NAME` | 网站名称 | ❌ | dragonguard solutions |
| `NEXT_PUBLIC_SITE_URL` | 网站完整 URL | ✅ | - |
| `NEXT_PUBLIC_DEFAULT_LOCALE` | 默认语言 | ❌ | zh |
| `NEXT_PUBLIC_GA_ID` | Google Analytics ID | ❌ | - |
| `EMAIL_TO` | 接收联系表单的邮箱 | ✅ | tremedous.shawn.wang@outlook.com |
| `RESEND_API_KEY` | Resend API 密钥 | ❌ | - |
| `SMTP_HOST` | SMTP 服务器地址 | ❌ | - |
| `SMTP_PORT` | SMTP 端口 | ❌ | 587 |
| `SMTP_USER` | SMTP 用户名 | ❌ | - |
| `SMTP_PASS` | SMTP 密码 | ❌ | - |
| `SMTP_SECURE` | 是否使用 SSL | ❌ | false |

### 邮件配置说明 / Email Configuration

系统支持两种邮件发送方式：

1. **Resend** (推荐) - 设置 `RESEND_API_KEY`
2. **SMTP** (备用) - 设置 SMTP 相关变量

如果 Resend 失败，系统会自动回退到 SMTP。

## 📧 邮件服务设置 / Email Service Setup

### 方式一：Resend (推荐)

1. 注册 [Resend](https://resend.com/) 账号
2. 获取 API Key
3. 设置环境变量：
   ```bash
   RESEND_API_KEY=your_resend_api_key
   ```

### 方式二：SMTP

支持任何 SMTP 服务，如 Gmail、Outlook、SendGrid 等：

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_SECURE=false
```

## 🚀 部署到 Vercel / Deploy to Vercel

### 自动部署 / Automatic Deployment

1. **推送到 GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **连接 Vercel**
   - 访问 [Vercel](https://vercel.com/)
   - 导入 GitHub 仓库
   - Vercel 会自动检测 Next.js 项目

3. **配置环境变量**
   在 Vercel 项目设置中添加环境变量：
   ```
   NEXT_PUBLIC_SITE_URL=https://your-domain.com
   EMAIL_TO=tremedous.shawn.wang@outlook.com
   RESEND_API_KEY=your_resend_api_key
   NEXT_PUBLIC_GA_ID=your_ga_id (可选)
   ```

4. **自定义域名**
   - 在 Vercel 项目设置中添加自定义域名
   - 配置 DNS 记录指向 Vercel

### 手动部署 / Manual Deployment

```bash
# 构建项目
pnpm build

# 部署到 Vercel
npx vercel --prod
```

## 🔍 SEO 功能 / SEO Features

- ✅ **Meta Tags** - 自动生成标题、描述、关键词
- ✅ **Open Graph** - 社交媒体分享优化
- ✅ **Twitter Cards** - Twitter 分享优化
- ✅ **结构化数据** - JSON-LD 格式的 Schema.org 标记
- ✅ **站点地图** - 自动生成 sitemap.xml
- ✅ **Robots.txt** - 搜索引擎爬虫指引
- ✅ **多语言 hreflang** - 国际化 SEO 标记
- ✅ **动态 OG 图片** - 自动生成社交分享图片

## 🎨 自定义 / Customization

### 品牌颜色 / Brand Colors

在 `tailwind.config.ts` 中修改品牌颜色：

```typescript
colors: {
  brand: {
    dark: "#0B1220",      // 深色背景
    light: "#F8FAFC",     // 浅色背景
    accent: "#06B6D4",    // 品牌高光色
  },
}
```

### 内容更新 / Content Updates

1. **文案修改** - 编辑 `messages/zh.json` 和 `messages/en.json`
2. **客户 Logo** - 替换 `components/sections/clients.tsx` 中的客户信息
3. **案例研究** - 更新 `components/sections/cases.tsx`
4. **服务介绍** - 修改 `components/sections/services.tsx`

### 添加新页面 / Adding New Pages

1. 在 `app/[locale]/` 下创建新页面
2. 更新导航菜单 `components/layout/header.tsx`
3. 添加国际化文本到 `messages/` 文件

## 📊 性能优化 / Performance Optimization

### 目标指标 / Target Metrics

- **Lighthouse Performance**: ≥ 90
- **SEO**: ≥ 95
- **Best Practices**: ≥ 90
- **Accessibility**: ≥ 90

### 优化策略 / Optimization Strategies

- ✅ **图片优化** - next/image 自动优化
- ✅ **字体优化** - next/font 预加载
- ✅ **代码分割** - 自动路由级别分割
- ✅ **懒加载** - 交互观察器实现
- ✅ **压缩** - 自动 Gzip/Brotli 压缩

## 🛠 可用脚本 / Available Scripts

```bash
# 开发
pnpm dev          # 启动开发服务器
pnpm build        # 构建生产版本
pnpm start        # 启动生产服务器
pnpm lint         # 代码检查
pnpm typecheck    # TypeScript 类型检查
```

## 🧪 测试清单 / Testing Checklist

### 功能测试 / Functional Testing

- [ ] 表单提交成功
- [ ] 邮件接收正常
- [ ] 语言切换工作
- [ ] 导航菜单响应
- [ ] 所有链接可用

### 性能测试 / Performance Testing

- [ ] Lighthouse 分数 ≥ 90
- [ ] 移动端加载 < 3s
- [ ] CLS < 0.1
- [ ] LCP < 2.5s

### SEO 测试 / SEO Testing

- [ ] Meta tags 正确
- [ ] Open Graph 预览正常
- [ ] 结构化数据有效
- [ ] Sitemap 可访问
- [ ] Robots.txt 正确

### 兼容性测试 / Compatibility Testing

- [ ] Chrome (最新版本)
- [ ] Firefox (最新版本)
- [ ] Safari (最新版本)
- [ ] Edge (最新版本)
- [ ] 移动端 Safari/Chrome

## 🐛 故障排除 / Troubleshooting

### 常见问题 / Common Issues

**Q: 表单提交失败**
A: 检查环境变量配置，确保邮件服务设置正确

**Q: 图片不显示**
A: 确保图片文件在 `public/` 目录下，检查文件路径

**Q: 多语言不工作**
A: 检查 `middleware.ts` 配置和消息文件

**Q: Lighthouse 分数低**
A: 检查图片优化、字体加载、JavaScript 包大小

### 调试模式 / Debug Mode

```bash
# 启用详细日志
DEBUG=* pnpm dev

# 检查构建输出
pnpm build --debug
```

## 📚 技术栈 / Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Internationalization**: next-intl
- **Email**: Resend + Nodemailer
- **Analytics**: Google Analytics 4
- **Deployment**: Vercel

## 📄 许可证 / License

此项目仅供 dragonguard solutions 使用。

**This project is proprietary to dragonguard solutions.**

## 📞 技术支持 / Technical Support

如需技术支持，请联系：tremedous.shawn.wang@outlook.com

**For technical support, contact: tremedous.shawn.wang@outlook.com**

---

**dragonguard solutions** - 为澳洲中小企业提供更快、更省的 IT 解决方案 🚀