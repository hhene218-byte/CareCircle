# 健康圈 CareCircle 分诊导航

一个用于演示的就医前分诊 Web App MVP，包含症状分诊、科室推荐、急症风险提示、就诊摘要和匿名经验社区。

当前界面已融合新版 Stitch 设计风格：薄荷绿主色、玻璃卡片、实时交互评估、症状搜索、可能原因分析、专业图文场景、案例经验借鉴、药品科普和患者社区互动。网站 Logo 使用中英双语，其余界面文案统一中文。

## 本地打开

直接打开 `index.html` 即可使用。

## 本地服务

如果浏览器对 PWA 或 Service Worker 有限制，可以用 PowerShell 启动本地服务：

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\serve.ps1 -Port 4173
```

然后访问：

```text
http://127.0.0.1:4173/
```

## 医疗边界

这个 MVP 只做就医方向参考，不提供诊断、处方或替代医生建议。后续接入真实用户、医院挂号或药品信息前，应先补充医学审核、内容审核、隐私合规和风控机制。
