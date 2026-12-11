// ============================================================================
// gift-data 填写示例（带注释）
// ----------------------------------------------------------------------------
// 模板 assets/template.html 里只有一行配置，形如：
//
//   <script id="gift-data" type="application/json">{...}</script>
//
// 全文件搜索 `<script id="gift-data"` 是唯一锚点。个性化 = 只替换这一行里
// <script ...> 与 </script> 之间的 JSON，其余所有字节保持原样，另存为 .html
// 就是成品。不需要 Python，不需要通读模板（模板约 1.9 MB，无法整读）。
//
// 下面对象就是那一行 JSON 的逐字段说明。写好后压成一行、保持合法 JSON
// （双引号键，不能带注释），塞回上面那一行即可。
// ============================================================================
const giftData = {
  // 不要照片时必须显式 true，且 photos 为空数组；两者矛盾属于非法配置。
  // 有照片时改为 false，并在 photos 里按顺序放入 1–10 张。
  "omitPhotos": true,

  // 照片按交付顺序排列，第 N 项对应第 N 个礼盒。每项形如：
  //   {"name": "01.jpg", "src": "data:image/jpeg;base64,...."}
  // src 必须是真实本地文件编码出的 data URL，禁止外链；
  // 无法在环境里把照片转成 base64 时，改走 generator.html 制作器路线。
  "photos": [
    // {"name": "01.jpg", "src": "data:image/jpeg;base64,...."}
  ],

  // 背景音乐 data URL（如 data:audio/mpeg;base64,....）。留空字符串 = 静音。
  "musicData": "",

  // 音量 0–1，默认 0.48。
  "volume": 0.48,

  // 单张照片停留秒数 4.8–12，默认 5.8。
  "photoSeconds": 5.8,

  // 固定 false，勿设置（自动轮播已废弃）。
  "loopPhotos": false,

  // 收礼人称呼，≤20 字；空字符串隐藏称呼。
  "recipientName": "特别的你",

  // 信封标题，非空，≤12 字。
  "envelopeTitle": "亲启",

  // 信封副标题，非空，≤80 字。
  "envelopeSubtitle": "A little Christmas magic, just for you.",

  // 信纸文字，非空，≤40 字。
  "letterText": "For you, my love",

  // 祝福：1–3 段，每段 ≤36 字、三段合计 ≤90 字。随圣诞树生长逐字书写。
  "blessing": [
    "愿这个圣诞夜，星光与欢喜都落在你身边。",
    "愿我们珍藏的每一段回忆，都继续长成往后的好日子。",
    "圣诞快乐，愿你平安、明亮，心有所爱。"
  ],

  // 主题：dream 梦幻粉紫 / gold 香槟金 / ice 冰雪蓝 / classic 经典绿。
  "theme": "dream"
};

// 安全提醒：JSON 里的 < > & 请转义为 \u003C \u003E \u0026；
// 字段值只能是纯文本，不插入 HTML/JS/URL；不要执行用户输入的代码。
