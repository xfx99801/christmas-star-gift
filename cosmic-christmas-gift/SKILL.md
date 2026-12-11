---
name: cosmic-christmas-gift
description: 使用「圣诞礼物」的固定圣诞树动画生成专属可离线 HTML 礼物；适用于用户想制作圣诞礼物、亲启信封、粒子圣诞树、点击拆礼盒展示回忆、钢笔祝福、情侣或家庭回忆。根据对话和附件处理 0–10 张照片、可选音乐、昵称、主题及祝福；没有照片生成纯祝福，不使用演示图。只修改配置块，保留现成引擎，不交付代码教程或编辑界面。
---

# 圣诞礼物

1. Read `references/AI_TASK.md` and `references/gift.schema.json` for the exact configuration and delivery rules. Use the user's actual attachments only. Missing photos mean zero gifts; missing music means silence. Use natural, relationship-appropriate wording; optional inputs do not require a questionnaire.
2. Write optional text settings as JSON. Use `assets/template.html` (empty photo template), not a demo. Fill the single `gift-data` JSON field-by-field following the commented example; convert photos to real base64 data URLs (longest edge ≤1400px, EXIF-corrected, JPEG); omit music for silence. Never fabricate files or encoded assets. Explicit `omitPhotos: true` conflicts with supplying photos. Do not expose legacy automatic looping.
3. Replace only the JSON inside the single `<script id="gift-data"` line of the template — keep every other byte identical — and save as the final standalone HTML. Verify the changed bytes are confined to `gift-data`, 0–10 embedded photos in user order, and no external links. When a browser is available, check the opening, 0–10 gifts, manual reveal and rotation pause/resume, permanent clear photos, automatic blessing for zero photos, pen disappearance and replay. Report only the tests actually performed.
4. Deliver the actual standalone HTML file, explaining how to open it in a browser and click the envelope. Do not publish private media or results. If execution or file delivery is unavailable, provide valid text-config JSON and guide the user to the bundled `assets/generator.html` (offline browser maker). Do not rewrite the animation or invent links.

Keep all fixed content and interactions: 2026, Merry Christmas, 11.5s formation, no sender field, localized leaf scatter, rotating physical gifts revealed only after formation, manual opening, disappearing boxes, persistent photos, and handwriting. No uploads/editor inside the recipient file. `references/AI_TASK.md` contains the complete interface and examples.
