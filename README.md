# Christmas-tree · 3D 粉金星河圣诞树
一个纯前端单文件实现的交互式 3D 圣诞树网页，支持鼠标/触控旋转缩放、散开星空粒子特效、随机节日祝福卡、八音盒背景音乐以及摄像头手势控制，适合直接部署到 GitHub Pages 分享给朋友。

功能特性
3D 粉金星河圣诞树：基于 Three.js 与自定义 GLSL 粒子着色器构建，包含螺旋星光树体、地面漩涡星盘与 7000 颗全屏闪烁微粒。
散开星空模式：点击「散开星空」按钮或张开手掌，可将圣诞树粒子瞬间散开成环绕星海；再次点击或握拳即可聚拢复原。
节日祝福卡：内置 6 张动态生成的节日祝福卡，支持点击按钮或手势捏合抽取。
八音盒音乐：纯 Web Audio API 合成的圣诞旋律，无需外部音频文件。
摄像头手势交互：集成 MediaPipe Hands，支持张手散开、握拳聚拢、捏合抽卡（全程在本地浏览器运行，不上传任何画面）。
快速使用
本地预览
直接用浏览器打开 index.html，或在项目目录启动任意静态服务器：

python3 -m http.server 8080
注：如需体验摄像头手势功能，请通过 localhost 或 HTTPS（如 GitHub Pages）访问。

部署到 GitHub Pages
将本仓库中的 index.html、README.md、LICENSE 上传至你的 GitHub 仓库根目录。
打开仓库的 Settings → Pages。
在 Source 中选择 Deploy from a branch，分支选择 main（/ (root)），保存后即可获得公开访问链接。
开源协议
本项目基于 MIT License 开源
