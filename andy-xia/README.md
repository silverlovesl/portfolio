# Andy Xia — 3D Portfolio（星海航线）

一个滚动驱动的 Three.js 个人作品集：相机沿一条光轨前进，7 个简历章节各对应轨道上的一个发光节点，
滚动到某章时相机正好停在那个节点前面。

## 文件

| 文件 | 说明 |
| --- | --- |
| `andy-xia-portfolio.html` | **交付文件**。单文件自包含（CSS/JS 已内联，仅 three.js 走 CDN），双击即开 |
| `index.html` | 开发用入口，引用下面几个拆分文件 |
| `styles.css` | 设计系统与所有响应式规则 |
| `i18n.js` | 中/英/日三语文案 + 3D 场景的节点与相机坐标 |
| `app.js` | DOM 渲染、语言切换、滚动进度与章节高亮 |
| `scene.js` | Three.js 场景（星场、光轨、节点、终点光环） |
| `build_single.py` | 把拆分文件内联成单文件，改完代码后跑 `python3 build_single.py` |

## 本地预览

```bash
python3 -m http.server 8791
# http://127.0.0.1:8791/index.html
```

单文件版直接双击 `andy-xia-portfolio.html` 也能跑（已验证 `file://` 下 WebGL 正常）。

## 发布

本目录是 `silverlovesl/portfolio` 仓库里的一个作品集子目录，随仓库根目录一起发布：

- Pages：**Settings → Pages → Source = Deploy from a branch → `main` / (root)**（根目录 `.nojekyll` 关闭 Jekyll）
- 地址：`https://silverlovesl.github.io/portfolio/andy-xia/`，落地页在 `../index.html`
- `index.html` 全部使用相对路径，放在任何子目录层级都能直接打开，无需改链接

## 改内容

- 文案 / 时间线 / 项目：`i18n.js` 里的 `data.zh / data.en / data.ja`
- 3D 节点位置：同文件 `NODES`（每章一个）
- 相机轨道：由 `NODES` 自动派生，改节点即可，无需手调
- 配色：`styles.css` 顶部 `:root` 变量，每章强调色在 `i18n.js` 的 `ACC`

改完执行 `python3 build_single.py` 重新生成交付文件。

## 对齐约定

时间线是独立容器 `#timeline-doc`（不是 `.sec`），所以它必须自己带
`padding: … var(--pad-x)`，否则章节会贴死屏幕左边缘，而 About / Skills /
Work / Contact 都是缩进的 —— 这是之前"02 / Timeline 对不齐"的根因。

章节内所有元素的左边界由 `.chapter-inner` 的 padding 统一给出，
`topInset` 42px、`h3Inset` 133px、胶囊与标题间距 16px、末尾 `.tags` 前
间距 22px，七章完全一致（含带 `.callout` 的章节）。

相机进度用「章节区间」而非整页比例，且 `anchors` 必须用
`getBoundingClientRect().top + scrollY` 测量 —— `offsetTop` 是相对
`#timeline-doc` 的（会读出 294 而非真实的 2466），曾导致第 5 章之后
`camProg` 提前饱和为 1、相机卡在终点不动。

## 已验证

- 三语切换（zh / en / ja）无残留、无报错
- 六类区块左边界统一：桌面 101px / 手机 20px
- 七章节点在所有尺寸下均落在画面内，相机单调前进不卡死
- 无横向溢出、无文字裁切
- WebGL 不可用时自动降级为 CSS 渐变背景
- `prefers-reduced-motion` 下停止动画
