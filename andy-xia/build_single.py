#!/usr/bin/env python3
"""Inline the CSS/JS into one self-contained index.html."""
import re, pathlib

here = pathlib.Path(__file__).parent

html = (here / "index.html").read_text(encoding="utf-8")
css = (here / "styles.css").read_text(encoding="utf-8")
i18n = (here / "i18n.js").read_text(encoding="utf-8")
app = (here / "app.js").read_text(encoding="utf-8")
scene = (here / "scene.js").read_text(encoding="utf-8")

# protect any accidental </script> inside JS strings
def safe(js):
    return js.replace("</script>", "<\\/script>")

html = html.replace(
    '<link rel="stylesheet" href="styles.css">',
    "<style>\n" + css + "\n</style>",
)

block = (
    '<script src="https://unpkg.com/three@0.160.0/build/three.min.js"></script>\n'
    '<script src="i18n.js"></script>\n'
    '<script src="app.js"></script>\n'
    '<script src="scene.js"></script>'
)

inline = (
    '<script src="https://unpkg.com/three@0.160.0/build/three.min.js"></script>\n'
    "<script>\n" + safe(i18n) + "\n</script>\n"
    "<script>\n(function(){\n" + safe(app) + "\n})();\n</script>\n"
    "<script>\n" + safe(scene) + "\n</script>"
)

assert block in html, "script block not found in index.html"
html = html.replace(block, inline)

out = here / "andy-xia-portfolio.html"
out.write_text(html, encoding="utf-8")
kb = len(html.encode("utf-8")) / 1024
print(f"wrote {out.name}  ({kb:.0f} KB)")
