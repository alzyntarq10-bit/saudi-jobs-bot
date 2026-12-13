
function formatJob(job) {
  if (!job.title || !job.url) {
    return null;
  }

  const title = String(job.title).trim();
  const url = String(job.url).trim();

  if (!url.startsWith("https://")) {
    return null;
  }

  const source = String(job.company || "")
    .replace(/^المصدر:\s*/i, "")
    .trim();

  const city = job.city
    ? `📍 الموقع: ${job.city}\n`
    : "";

  const app = "https://t.me/SaudiJobsSA_bot?startapp";

  const isNews =
    url.includes("news.google.com") ||
    job.type?.includes("خبر توظيف");

  return `🇸🇦 فرصة وظيفية جديدة

📌 ${title}

${source ? `📰 المصدر: ${source}\n` : ""}${city}
${isNews ? "⚠️ خبر توظيف، تحقق من الشروط قبل التقديم.\n" : ""}
📲 تصفح الوظائف عبر تطبيق وظائف السعودية:
${app}

🔗 رابط تفاصيل هذه الوظيفة:
${url}

📢 شارك الوظائف مع أصدقائك.

#وظائف_السعودية
#توظيف`;
}

module.exports = { formatJob };
