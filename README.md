# Apple Glass Theme for DeepSeek Harness

![icon](icon.svg)

蓝白苹果玻璃拟态主题，为 **DeepSeek Harness (DSH) Web GUI** 提供一套通透、克制的浅色界面，并附带深色模式。主题是纯客户端的主题插件，不修改 DSH 服务端代码，也不改变会话、认证或工具行为。

> 已适配 **DSH `0.2.2-rc.5`**。这是社区主题，与 Apple Inc. 无关联。

## 特性

- **蓝白玻璃质感**：浅蓝渐变画布、径向光斑、磨砂侧栏/顶栏/输入区，28px 面板圆角。
- **深浅双主题**：浅色为蓝白玻璃；深色为深海蓝玻璃，随 DSH 的 `data-ds-dark-theme` 自动切换。
- **克制的透明层级**：菜单、设置、对话框、插件市场吸顶搜索区和卡片使用不透明或高不透明度表面，滚动时不会出现内容穿透。
- **品牌位适配**：支持展开侧栏的完整校名组合标识，以及折叠侧栏的圆形徽标；深色模式自动反白。
- **单文件客户端**：`client.js` 自包含，不依赖构建步骤；通过 `ctx.theme.overrideTokens()` 与一段全局样式注入实现。
- **可替换品牌**：附带 `scripts/embed-brand.mjs`，替换 `assets/*.png` 后一条命令重新嵌入，无需手工改 base64。

## 安装

### 从 GitHub 安装（推荐）

```bash
dsh plugin --profile web add github:Sleep06/apple-glass-theme
dsh web
```

仓库所属 GitHub 用户名为 `Sleep06`。仓库保留包名 `@local/apple-glass-theme` 以兼容已有 profile；GitHub 安装不依赖 npm 发布，包名中的 `@local` 不会影响使用。`dsh plugin` 会把声明了 `dsh.bundle` 的包自动追加到该 profile 的 `dsh.profile.bundles`；安装后重启 `dsh web`，刷新页面即可看到主题。

需要可复现的版本时，固定到某个提交：

```bash
dsh plugin --profile web add github:Sleep06/apple-glass-theme#<commit-sha>
```

### 从本地目录安装

```bash
git clone https://github.com/Sleep06/apple-glass-theme.git
dsh plugin --profile web add ./apple-glass-theme
dsh web
```

### 安装后检查

- `dsh plugin --profile web list` 中应出现 `@local/apple-glass-theme`。
- profile 的 `dsh.profile.bundles` 中应出现 `@local/apple-glass-theme`。
- 页面加载后，DevTools 中能看到 `aglass-` 前缀的类名和蓝色渐变背景。

如果页面仍是默认主题，先完全重启 `dsh web`，再强制刷新浏览器缓存。

### 卸载

```bash
dsh plugin --profile web remove @local/apple-glass-theme
dsh web
```

如果 profile 的 `dsh.profile.bundles` 里仍保留 `@local/apple-glass-theme`，手动删除该条目后再重启。

## 自定义

### 颜色与质感

主题的样式集中在 `client.js` 的 `const css = \`...\`` 中，设计 token 的覆盖在同一个文件里。常用入口：

- 浅色画布：`body` / `#root` 的背景渐变。
- 深色变体：`body[data-ds-dark-theme]` 下的规则。
- 面板圆角、模糊半径、边框高光：`--aglass-*` 变量。
- 插件市场吸顶区：`--dshm-sticky-bg` / `--dshm-stuck-bg`。

改完后无需构建，重启 `dsh web` 或刷新页面即可。

### 替换品牌标识

1. 用同名文件替换 `assets/brand-lockup.png`（展开侧栏的完整标识）和 `assets/brand-emblem.png`（折叠侧栏的方形徽标）。
2. 重新嵌入：

```bash
node scripts/embed-brand.mjs
```

3. 刷新页面。`client.js` 中的 `BRAND_LOCKUP` / `BRAND_EMBLEM` 会被更新为新的 data URL。

> 只替换 `assets/*.png` 而不运行脚本，界面不会变化：运行时读取的是 `client.js` 中嵌入的 data URL。

当前仓库中的示例品牌为福州职业技术学院（Fuzhou Polytechnic University）标识，仅用于演示。部署到其他组织时请替换为自己的品牌，并确认拥有相应素材的使用权。

## 兼容性

| 项目 | 说明 |
| --- | --- |
| DSH | `>=0.2.2-rc.5 <0.3.0`（在 `0.2.2-rc.5` 上验证） |
| 平台 | DSH Web GUI（`dsh.client.platform: web`） |
| 服务端改动 | 无；`index.js` 是空操作 |
| 构建 | 无；`client.js` 直接加载 |

主题依赖 DSH 的客户端主题 token 和 `settings.launcher` / `sidebar.brand.*` 插槽。DSH 大版本升级后如出现样式失效，优先检查这些 token/插槽是否改名。

## 项目结构

```text
apple-glass-theme/
├── package.json           # DSH bundle/client 元数据
├── cordis.patch.yml       # 将主题插入 profile
├── index.js               # 空操作 Host 入口
├── client.js              # 主题样式、品牌位、客户端逻辑
├── icon.svg               # 插件图标
├── locale/                # 中英文插件描述
├── assets/
│   ├── brand-lockup.png   # 展开侧栏品牌
│   └── brand-emblem.png   # 折叠侧栏徽标
├── scripts/
│   └── embed-brand.mjs    # 将 PNG 重新嵌入 client.js
├── .github/workflows/     # 语法检查
├── LICENSE
└── NOTICE.md
```

## 开发

```bash
npm run check
```

该命令只做 `node --check` 语法校验，不需要安装依赖。GitHub Actions 会在 push / PR 时运行同一检查。

## English

A blue-and-white, Apple-inspired glassmorphism theme for the DeepSeek Harness Web GUI. It is a client-only DSH bundle: no server code, no build step.

Install from GitHub:

```bash
dsh plugin --profile web add github:Sleep06/apple-glass-theme
dsh web
```

Repository: [github.com/Sleep06/apple-glass-theme](https://github.com/Sleep06/apple-glass-theme). Tested with DSH `0.2.2-rc.5`. See `NOTICE.md` for brand-asset attribution.

## License

Code is released under the [MIT License](LICENSE). Brand artwork in `assets/` is excluded from the MIT grant; see [NOTICE.md](NOTICE.md).
