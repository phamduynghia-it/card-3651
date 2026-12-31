// Khi xem mẫu trực tiếp, nội dung gốc nằm trong noi-dung.js.
const cardSettings = {"messages":["Happy new year 2027 em bé của anh","Năm mới mong em luôn cười thật tươi","Mỗi ngày trôi qua đều nhẹ nhàng với em","Buồn vui gì cũng có anh bên cạnh"],"messageIntervalMs":"5500","finalText":"Anh Yêu Em LNgoc","backgroundText":"Happy New Year 2027","backgroundColor":"#f5f5f5","textColor":"#f51505","heartColor":"#f4ebf0","music":"./assets/user_music.mp3"};

function toRgb(hex, fallback) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return fallback;
  const [r, g, b] = hex.slice(1).match(/../g).map(channel => parseInt(channel, 16));
  return { r, g, b };
}

const messageIntervalMs = Number(cardSettings.messageIntervalMs ?? countdownContent.messageIntervalMs);
const cardContent = {
  ...countdownContent,
  ...cardSettings,
  backgroundText: (cardSettings.backgroundText ?? countdownContent.backgroundText) || " ",
  messages: (cardSettings.messages ?? countdownContent.messages).filter(message => message.trim()),
  messageIntervalMs: Number.isFinite(messageIntervalMs) && messageIntervalMs > 0
    ? Math.min(7600, Math.max(3000, messageIntervalMs))
    : 3800,
  textColor: toRgb(cardSettings.textColor, countdownContent.textColor),
  heartColor: toRgb(cardSettings.heartColor, countdownContent.heartColor),
  music: cardSettings.music || ""
};
