# Vue Admin System

一个功能全面的Vue 3管理系统模板，基于最新技术栈构建。

## 🚀 技术栈

- **Vue 3** - 渐进式JavaScript框架
- **TypeScript** - JavaScript的超集，提供类型支持
- **Vite** - 下一代前端构建工具
- **Vue Router** - Vue.js官方路由管理器
- **Pinia** - Vue的状态管理库
- **Element Plus** - 基于Vue 3的组件库
- **Tailwind CSS** - 实用优先的CSS框架
- **Axios** - 基于Promise的HTTP库
- **ESLint + Prettier** - 代码规范和格式化

## ✨ 特性

- 🎨 现代化的管理后台界面设计
- 📱 响应式设计，支持移动端
- 🔑 完整的用户管理功能
- 📊 数据可视化仪表盘
- 🎯 TypeScript全面支持
- 🎪 组件化开发
- 🌓 支持暗黑模式
- 📦 开箱即用的项目配置

## 📁 项目结构

```
vue-project/
├── public/                  # 静态资源
├── src/
│   ├── api/                 # API接口定义
│   ├── assets/              # 静态资源
│   ├── components/          # 公共组件
│   ├── plugins/             # 插件配置
│   ├── router/              # 路由配置
│   ├── stores/              # Pinia状态管理
│   ├── utils/               # 工具函数
│   ├── views/               # 页面组件
│   ├── App.vue              # 根组件
│   └── main.ts              # 应用入口
├── .env.development         # 开发环境配置
├── .env.production          # 生产环境配置
├── tailwind.config.js       # Tailwind配置
├── postcss.config.js        # PostCSS配置
├── vite.config.ts           # Vite配置
└── package.json             # 依赖配置
```

## 📄 页面功能

### 🏠 首页
- 欢迎界面
- 快速导航

### 📊 仪表盘
- 数据统计卡片
- 访问量趋势图表
- 用户分析
- 最近活动时间线
- 快速操作面板

### 👥 用户管理
- 用户列表展示
- 搜索和筛选
- 用户信息的增删改查
- 分页功能
- 批量操作

## 🛠️ 开发指南

### 环境要求

- Node.js >= 18.0.0
- npm >= 8.0.0

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 代码检查

```bash
npm run lint
```

### 代码格式化

```bash
npm run format
```

### 类型检查

```bash
npm run type-check
```

## 🌐 环境变量

项目支持多环境配置：

- `.env.development` - 开发环境
- `.env.production` - 生产环境

主要配置项：
- `VITE_API_BASE_URL` - API基础地址
- `VITE_APP_TITLE` - 应用标题
- `VITE_USE_MOCK` - 是否使用Mock数据

## 📦 核心依赖

### 生产依赖
- vue: Vue 3核心库
- vue-router: 路由管理
- pinia: 状态管理
- element-plus: UI组件库
- axios: HTTP请求库

### 开发依赖
- vite: 构建工具
- typescript: 类型支持
- tailwindcss: CSS框架
- eslint: 代码检查
- prettier: 代码格式化

## 🎯 使用建议

1. **组件开发**: 优先使用Element Plus组件，配合Tailwind CSS进行样式调整
2. **状态管理**: 使用Pinia进行全局状态管理，简单状态可使用Vue 3的Composition API
3. **API管理**: 统一在`api/`目录下管理接口，使用TypeScript定义接口类型
4. **路由配置**: 支持懒加载，按需引入页面组件
5. **样式方案**: Tailwind CSS + Element Plus的组合，既有设计规范又保持灵活性

## 🤝 贡献指南

1. Fork本仓库
2. 创建功能分支: `git checkout -b feature/new-feature`
3. 提交更改: `git commit -m 'Add some feature'`
4. 推送分支: `git push origin feature/new-feature`
5. 提交Pull Request

## 📄 许可证

MIT License
