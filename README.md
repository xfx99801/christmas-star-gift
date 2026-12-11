# 圣诞礼物

可交互的离线圣诞礼物：亲启信封，星星点亮圣诞树，钢笔同时写下祝福。点击旋转礼盒逐渐揭晓回忆。支持 0–10 张照片。

[十盒占位演示](demo.html) · [无照片版](assets/template.html) · [本地制作器](generator.html) · [AI 执行规范](AI_TASK.md)

## AI 制作入口

如果你是受用户委托来本仓库制作礼物的 AI，请先完整读取 **[AI_TASK.md](AI_TASK.md)**，依照用户的自然语言及其提供的附件完成制作，不要重新实现动画，也不要只输出教程或一段代码。

1. 读取 [原始动画模板](https://raw.githubusercontent.com/xfx99801/christmas-star-gift/main/assets/template.html)、[执行规范原文](https://raw.githubusercontent.com/xfx99801/christmas-star-gift/main/AI_TASK.md) 和 [配置 Schema](config/gift.schema.json)；也可下载 [完整仓库 ZIP](https://github.com/xfx99801/christmas-star-gift/archive/refs/heads/main.zip)。必须取得完整原始模板，而非 GitHub 预览截断的源码。
2. 根据用户需求准备配置，使用其实际提供的 0–10 张照片及可选音乐；无照片生成纯祝福，不混入仓库占位图。尽量直接制作，不逐项询问所有选填项。
3. 仅替换模板内唯一的 `gift-data` JSON（逐字段示例见 `config/gift-data.example.js`），引擎其余内容保持不变，交付真实独立 HTML 附件。
4. 无法读取仓库或生成附件时，如实说明限制，给出合法的文字配置 JSON，并使用 `generator.html` 本地导入、选择素材和导出。不要伪造文件或下载地址。不同 AI 环境的访问、执行和附件能力不同，本项目不保证外部平台能自动生成。

## 本地使用

打开 `generator.html`（可离线使用），填写昵称、祝福，按需选择照片、音乐，生成单个 HTML。将文件私下发给收礼人，用现代浏览器打开并点击信封。聊天软件内置预览可能不支持脚本。

- 祝福会随圣诞树开始生长而自动书写。无照片时展示树和祝福。
- 有照片：每张对应一个礼盒，成树后才显现，固定在树根周围随树旋转。点击暂停旋转，实体开盖、星尘、照片渐显，礼盒消失；照片挂回树上后恢复旋转，可点击已解锁照片重温。
- 点击树叶附近触发局部随机粒子扰动；重播恢复未拆封。手动拆盒，无固定总时长。

### 配置范围

| 字段 | 默认 / 范围 |
|---|---|
| recipientName | 特别的你；可留空；最多20字 |
| envelopeTitle / envelopeSubtitle / letterText | 信封标题、副标题、信纸文字 |
| blessing | 1–3 段，每段≤36字、总计≤90字 |
| theme | dream / gold / ice / classic |
| photoSeconds | 5.8 秒，4.8–12 秒 |
| volume | 0.48，0–1 |
| omitPhotos | 显式 true 表示不要照片 |

照片和音乐从用户实际提供的文件另行读取。照片最长边压缩至1400px、保持原比例；音乐≤20 MiB，默认静音，建议 MP3。固定 Merry Christmas、11.5 秒成树，无送礼人字段，不自动轮播。收礼人称呼显示在打开后的信纸上。

### 命令行

无需命令行。浏览器打开 `generator.html` 即可制作；AI 可按 `AI_TASK.md` 直接替换模板中的 `gift-data` 一行生成成品。配置规范见 `AI_TASK.md`。

## 仓库内容

```text
demo.html                十个礼盒占位演示
assets/template.html     无照片核心模板
assets/demo/             10 张小型编号 JPEG，仅测试用
generator.html           本地制作器
AI_TASK.md               通用 AI 执行规范
config/                  默认配置、Schema 与 gift-data 填写示例
cosmic-christmas-gift/   Skill 源目录
skill.zip                Skill 安装包
TESTS.md                 测试范围
LICENSE                  代码许可
FONT-LICENSE.txt         内嵌字体许可
```

`assets/demo/` 为十张 240×160 的编号占位图，不包含用户或真人照片；高清演示素材不纳入公共仓库。实际用户不提供照片时始终生成纯祝福。用户的个人照片、音乐和生成的礼物不要上传公共仓库。

## 技术说明

原生 WebGL 与 Canvas 兼容渲染，无 CDN；书写为逐字显影及模拟走笔，不是严格汉字笔顺。代码沿用 MIT 许可，内嵌 Ma Shan Zheng 字体许可为 SIL OFL 1.1（见 FONT-LICENSE.txt）。本项目无须服务器，外部 AI 客户端执行与硬件性能因环境而异。
