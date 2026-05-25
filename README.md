# 番茄钟 (Pomodoro Timer)

一款简洁美观的番茄钟桌面应用，帮助你专注于工作，合理安排休息。

![Electron](https://img.shields.io/badge/Electron-29+-47848F?style=for-the-badge&logo=electron&logoColor=white)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

## 功能特性

- ⏱️ 25分钟工作 / 5分钟休息倒计时
- ▶️ 开始、暂停、重置控制
- 🎨 工作模式(红色)和休息模式(绿色)切换
- 📊 圆形进度条实时显示
- ✨ 完成番茄数统计
- 🔔 计时结束系统通知提醒

## 技术栈

- **Electron** - 跨平台桌面应用框架
- **React 18** - UI 框架
- **TypeScript** - 类型安全
- **Vite** - 快速构建工具
- **Tailwind CSS** - 样式框架

## 安装运行

### 环境要求

- Node.js 18+
- npm 或 yarn

### 安装依赖

由于 Electron 二进制文件下载需要网络加速，建议使用中国镜像：

```bash
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm install
```

### 开发模式

**方式一：手动启动（推荐）**

需要两个终端：

```bash
# 终端1 - 启动 Vite 开发服务器
npm run dev

# 终端2 - 编译 Electron 主进程并启动应用
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm start
```

**方式二：一键启动（需先确保依赖已安装）**

```bash
# 同时启动 Vite 和 Electron
ELECTRON_MIRROR=https://npmmirror.com/mirrors/electron/ npm run electron:dev
```

### 打包发布

```bash
# 构建生产版本
npm run build

# 打包桌面应用（生成 .dmg / .exe）
npm run electron:build
```

## 项目结构

```
pomodoro/
├── electron/           # Electron 主进程
│   └── main.ts
├── src/
│   ├── components/
│   │   └── Timer.tsx   # 计时器核心组件
│   ├── App.tsx         # 根组件
│   ├── main.tsx        # React 入口
│   └── index.css       # 全局样式
├── preload.js          # 预加载脚本（IPC 通信）
├── package.json
└── vite.config.ts
```

## 后续开发计划

### 阶段一：基础增强
- [ ] 自定义工作时间（可调整 15-45 分钟）
- [ ] 自定义休息时间（可调整 3-15 分钟）
- [ ] 添加设置界面
- [ ] 保存用户偏好配置

### 阶段二：任务管理
- [ ] 任务列表功能
- [ ] 为任务分配番茄钟
- [ ] 任务完成统计
- [ ] 任务分类/标签

### 阶段三：数据统计
- [ ] 每日/每周/每月统计报表
- [ ] 专注时间可视化图表
- [ ] 连续工作天数记录
- [ ] 数据导出功能

### 阶段四：进阶功能
- [ ] 番茄钟声音提醒
- [ ] 托盘图标及快捷操作
- [ ] 屏幕遮罩/专注模式
- [ ] 番茄钟暂停提醒
- [ ] 团队协作功能

### 阶段五：多平台优化
- [ ] Windows 平台优化
- [ ] Linux 平台优化
- [ ] 移动端适配
- [ ] 云同步功能

## License

MIT
