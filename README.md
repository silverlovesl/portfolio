# portfolio

多作品集静态站。GitHub Pages 从 `main` 根目录原样发布，无构建步骤。

站点：<https://silverlovesl.github.io/portfolio/>

| 路径 | 说明 |
| --- | --- |
| `andy-xia/` | 星海航线 · 3D 交互履历（中 / 英 / 日），入口 `andy-xia/index.html` |
| `andy-xia-crayon/` | 蜡笔时间线 · 手绘风横滑履历（中 / 英 / 日），入口 `andy-xia-crayon/index.html` |
| `index.html` | 落地页，列出所有作品集 |
| `.nojekyll` | 关闭 Jekyll，HTML/JS/CSS 不被 Liquid 处理 |

## 发布配置（一次性）

仓库 **Settings → Pages → Build and deployment → Source = Deploy from a branch**，分支 `main`，目录 `/ (root)`。
之后推 `main` 即发布：

- 落地页 `https://silverlovesl.github.io/portfolio/`
- 单个作品集 `https://silverlovesl.github.io/portfolio/andy-xia/`
- 蜡笔时间线 `https://silverlovesl.github.io/portfolio/andy-xia-crayon/`

## 新增一个作品集

1. 新建子目录（如 `foo/`），把该作品集的 `index.html` 与资源放进去；所有链接保持相对路径，子目录层级不影响加载。
2. 在根 `index.html` 的 `<ul>` 里加一条 `<li><a href="./foo/">…</a></li>`。
3. 推 `main`。

子目录彼此独立：改一个作品集不会影响其他目录。

## 本地预览

```bash
python3 -m http.server 8793
# 落地页 http://127.0.0.1:8793/
# 履历   http://127.0.0.1:8793/andy-xia/
```
