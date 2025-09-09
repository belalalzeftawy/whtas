// إعدادات بوت البولبول 🐧
// المطور: بلال الزفتاوي - 01019239586

const config = {
    // معلومات البوت
    botInfo: {
        name: "بوت البولبول 🐧",
        version: "1.0.0",
        developer: "بلال الزفتاوي",
        phone: "01019239586"
    },

    // إعدادات الجلسة
    session: {
        sessionPath: "./session.json",
        puppeteerOptions: {
            headless: true,
            executablePath: '/nix/store/qa9cnw4v5xkxyip6mb9kxqfq1z4x2dx1-chromium-138.0.7204.100/bin/chromium',
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox',
                '--disable-dev-shm-usage',
                '--disable-accelerated-2d-canvas',
                '--no-first-run',
                '--no-zygote',
                '--single-process',
                '--disable-gpu',
                '--disable-web-security',
                '--disable-features=VizDisplayCompositor',
                '--user-data-dir=/tmp/chrome-user-data',
                '--disable-background-timer-throttling',
                '--disable-renderer-backgrounding',
                '--disable-backgrounding-occluded-windows'
            ]
        }
    },

    // رمز الأوامر
    commandPrefix: ".",

    // رسائل النظام
    messages: {
        welcome: "🎉 مرحباً بك في بوت البولبول!\n\nلمشاهدة قائمة الأوامر، اكتب: .اوامر",
        unknownCommand: "❌ أمر غير معروف! اكتب .اوامر لمشاهدة القائمة الكاملة",
        processing: "⏳ جاري المعالجة...",
        error: "❌ حدث خطأ، حاول مرة أخرى",
        notFound: "❌ لم أجد ما تبحث عنه"
    },

    // APIs (يمكنك إضافة مفاتيح API هنا)
    apis: {
        unsplashAccessKey: process.env.UNSPLASH_ACCESS_KEY || null,
        youtubeApiKey: process.env.YOUTUBE_API_KEY || null
    }
};

module.exports = config;