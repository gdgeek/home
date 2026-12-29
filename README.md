# 多品牌 AR 创作平台官网

同一个 Vue 应用提供星扣、夏鼎、夏鼎 × Rokid、Rokid AR 和 XR UGC 五套首页。域名选择和 Docker 品牌锁定逻辑见 `src/config/brandProvider.ts`。

## 技术栈

- **框架**: Vue 3 (Composition API)
- **语言**: TypeScript
- **UI 组件**: Element Plus
- **构建工具**: Vite
- **样式**: SCSS
- **HTTP 客户端**: Axios

## 项目结构

```
src/
├── assets/           # 静态资源
│   ├── images/       # 图片资源
│   └── styles/       # 全局样式和变量
├── components/       # 组件
│   ├── common/       # 通用组件 (卡片、弹窗等)
│   ├── home/         # 多品牌导航、首屏、功能展示、画廊和页脚
│   └── sections/     # 页面区块组件
├── composables/      # 组合式函数
├── services/         # API 服务
├── types/            # TypeScript 类型定义
└── views/            # 页面视图
```

## 快速开始

### 环境要求

- Node.js >= 18
- npm >= 9

### 安装依赖

```bash
npm install
```

### 配置环境变量

```bash
cp .env.example .env
```

编辑 `.env` 文件，配置以下变量：

| 变量 | 说明 |
|------|------|
| `VITE_WORDPRESS_API_URL` | WordPress REST API 地址，用于获取新闻内容 |
| `VITE_BACKEND_API_URL` | 后端 API 地址，用于获取平台基础配置 |

Docker 运行时后端代理使用 `APP_API_N_URL`：

| 变量 | 说明 |
|------|------|
| `APP_API_1_URL` / `APP_API_N_URL` | 主后端 API 上游地址；容器内前端统一请求同源 `/api/`，由 Nginx 负责分流与 failover |
| `APP_API_1_WEIGHT` / `APP_API_N_WEIGHT` | 可选权重；未配置时平均分配 |
| `APP_AUTH_1_URL` / `APP_AUTH_N_URL` | 统一认证服务上游地址；容器内前端统一请求同源 `/api-auth/`，由 Nginx 负责分流与 failover |
| `APP_AUTH_1_WEIGHT` / `APP_AUTH_N_WEIGHT` | 可选权重；未配置时平均分配 |
| `AUTH_PROVIDER` | 登录服务选择；默认 `legacy` 继续走 `/api/`，设为 `identity` 后登录走 `/api-auth/` |
| `APP_RESOLVER` | 可选 DNS resolver；默认 `8.8.8.8 223.5.5.5` |
| `API_URL` | 兼容旧部署，等同于 `APP_API_1_URL` |
| `BACKUP_API_URL` | 兼容旧部署，等同于 `APP_API_2_URL` |
| `AUTH_API_URL` | 兼容旧部署，等同于 `APP_AUTH_1_URL` |

### 启动开发服务器

```bash
npm run dev
```

开发服务器默认使用 5173 端口。未锁定 `BRAND_ID` 时，可直接打开下列页面。

| 品牌 | 本地预览 | 展示内容 |
|------|------|------|
| XR UGC | [xrugc](http://localhost:5173/?brand=xrugc&lang=en-US) | 场景轮播、语言切换、[开发日志](http://localhost:5173/devlog?brand=xrugc&lang=zh-CN) |
| 星扣智能 | [xingkou](http://localhost:5173/?brand=xingkou) | 自然、天文与历史立体书 |
| 夏鼎科技 | [xiading-macau](http://localhost:5173/?brand=xiading-macau) | 澳门城市水彩、教育实践与比赛 |
| 夏鼎 × Rokid | [xiading-rokid](http://localhost:5173/?brand=xiading-rokid) | 联合品牌、硬件和课堂应用 |
| Rokid AR | [mrpp](http://localhost:5173/?brand=mrpp) | 职业实训、设备图库、深浅主题 |

通用组件位于 `src/components/home/`，品牌样式见 `src/assets/styles/home.scss`。调整首页标题与行动按钮时，单语品牌修改 `src/config/brandRegistry.ts`，XR UGC 修改 `src/i18n/locales/` 中各语言的 `xrugc.hero`。首屏标题的换行分别用 `\n` 和 `{br}`。品牌插图存放在 `public/art/`，产品截图继续使用 `public/images/` 中的原图。

### 构建生产版本

```bash
npm run build
```

构建产物输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

## Docker 部署

项目包含 Docker Compose 配置，可一键启动 WordPress + MySQL 作为内容管理后端。

当 `BRAND_ID` 留空时，`xiading.cc`、`xiading.hxgxonline.com` 及其子域名都使用夏鼎 × Rokid 联合品牌。
已有的 `BRAND_ID=xiading` 和 `/?brand=xiading` 继续指向 `xiading-rokid`。澳门城市课堂独立版使用 `/?brand=xiading-macau` 或 `BRAND_ID=xiading-macau`。容器中显式锁定的品牌优先于链接与域名。

```bash
# 启动服务
docker-compose up -d

# 停止服务
docker-compose down
```

WordPress 管理后台: http://localhost:8080/wp-admin

## 开发说明

### 路径别名

项目配置了 `@` 别名指向 `src/` 目录：

```typescript
import { useNews } from '@/composables/useNews'
```

### 组件自动导入

Element Plus 组件和 Vue API 已配置自动导入，无需手动 import：

```vue
<template>
  <el-button type="primary">按钮</el-button>
</template>
```

### SCSS 变量

全局 SCSS 变量在所有组件中自动可用：

```scss
.my-class {
  color: $primary-color;
}
```

## 开发环境说明

- **Node 版本**: 推荐使用 Node.js 18 LTS（例如 18.18+），避免使用过旧版本。
- **包管理器**: 本地可通过 npm 运行脚本。Docker 使用 pnpm 9.15.0 和 `pnpm-lock.yaml`，更新依赖时需同步锁文件。
- **常用命令**:
  - 安装依赖：`npm install`
  - 本地开发：`npm run dev`
  - 生产构建：`npm run build`
  - 本地预览构建产物：`npm run preview`

## License

Private
