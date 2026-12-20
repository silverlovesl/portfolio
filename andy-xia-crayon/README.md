# Andy Xia — 蜡笔时间线（Crayon Timeline）

蜡笔手绘 / 卡通风格的个人履历 Portfolio。单文件、零外部依赖、横滑时间线，支持中文 / English / 日本語。

## 文件

| 文件 | 说明 |
| --- | --- |
| `index.html` | 唯一交付文件，CSS / JS / SVG 涂鸦全部内联 |

## 交互

- 时间线 10 站：开场 → 7 段经历（2009 → 2025–）→ 技能背包 → 联系
- 手机：原生横向滑动 + `scroll-snap`；桌面：滚轮 / 鼠标拖动 / `←` `→` 键 / 底部路线圆点
- 中文 / English / 日本語 切换（`localStorage` 记忆，默认跟随浏览器语言）
- 窄屏且内容超出时在面板内纵向滚动，底部出现「向下滑动看更多」提示

## 地址

- https://silverlovesl.github.io/portfolio/andy-xia-crayon/

## 改内容

- 文案、时间线、技能、联系方式：`index.html` 里的 `DATA`（`zh` / `en` / `ja`）
- 配色 token 在 `:root`，每章强调色在 `DATA.*.chapters[].accent`
- 手绘涂鸦在 `DOODLE_PATHS` / `SKYLINE_SVG`
- 字体只用系统手写 / 圆体栈（Marker Felt、Chalkboard SE、HanziPen SC、Hiragino Maru Gothic ProN 等），不联网
