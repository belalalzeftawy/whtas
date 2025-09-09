// بوت البولبول 🐧 - بوت واتساب شامل بالعربية
// المطور: بلال الزفتاوي - 01019239586

const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const fs = require('fs');
const config = require('./config');
const Commands = require('./commands');

// إنشاء عميل واتساب
const client = new Client({
    authStrategy: new LocalAuth({
        clientId: "bot-albalabl",
        dataPath: "./session"
    }),
    puppeteer: config.session.puppeteerOptions
});

// إنشاء مثيل من الأوامر
const commands = new Commands();

// متغير لتتبع حالة الاتصال
let isReady = false;

// عند توليد QR Code
client.on('qr', (qr) => {
    console.log('\n🔗 امسح الكود التالي لربط حسابك بالبوت:');
    console.log('\nبوت البولبول 🐧');
    console.log('👨‍💻 المطور: بلال الزفتاوي');
    console.log('📱 التواصل: 01019239586\n');
    
    qrcode.generate(qr, { small: true });
    
    console.log('\n📝 تعليمات:');
    console.log('1. افتح واتساب على هاتفك');
    console.log('2. اذهب إلى الإعدادات > الأجهزة المربوطة');
    console.log('3. اضغط على "ربط جهاز"');
    console.log('4. امسح الكود أعلاه\n');
});

// عند نجاح المصادقة
client.on('authenticated', () => {
    console.log('✅ تم التحقق من الهوية بنجاح!');
});

// عند فشل المصادقة
client.on('auth_failure', (msg) => {
    console.error('❌ فشل في التحقق من الهوية:', msg);
});

// عند الاتصال
client.on('loading_screen', (percent, message) => {
    console.log(`⏳ جاري التحميل... ${percent}% - ${message}`);
});

// عند جاهزية البوت
client.on('ready', () => {
    isReady = true;
    console.log('\n🎉 بوت البولبول جاهز للعمل! 🐧');
    console.log('═══════════════════════════════════════');
    console.log('اسم البوت: ' + config.botInfo.name);
    console.log('📱 رقم البوت: ' + client.info.wid.user);
    console.log('👨‍💻 المطور: ' + config.botInfo.developer);
    console.log('📞 التواصل: ' + config.botInfo.phone);
    console.log('═══════════════════════════════════════');
    console.log('💡 البوت يستمع الآن للرسائل...\n');
});

// عند قطع الاتصال
client.on('disconnected', (reason) => {
    isReady = false;
    console.log('⚠️ تم قطع الاتصال:', reason);
    console.log('🔄 محاولة إعادة الاتصال...');
});

// عند استقبال رسالة
client.on('message', async (msg) => {
    try {
        // تجاهل الرسائل من البوت نفسه
        if (msg.fromMe) return;

        // تجاهل رسائل المجموعات إذا لم تكن موجهة للبوت
        if (msg.from.includes('@g.us') && !msg.mentionedIds.includes(client.info.wid._serialized)) {
            // التحقق من الأوامر فقط
            if (!msg.body.startsWith(config.commandPrefix)) return;
        }

        // طباعة معلومات الرسالة في الكونسول
        const contact = await msg.getContact();
        const chat = await msg.getChat();
        const chatType = chat.isGroup ? 'مجموعة' : 'خاص';
        
        console.log('📨 رسالة جديدة:');
        console.log(`👤 من: ${contact.name || contact.pushname || msg.from}`);
        console.log(`💬 نوع: ${chatType}`);
        console.log(`📝 المحتوى: ${msg.body}`);
        console.log('─────────────────────');

        // فحص الكلمات المحظورة في الجروبات أولاً
        const bannedWordDetected = await commands.checkBannedWords(client, msg);
        if (bannedWordDetected) {
            return; // إنهاء المعالجة إذا تم رصد كلمة محظورة
        }

        // التحقق من الردود على رسائل تيك تاك تو
        if (msg.hasQuotedMsg) {
            const quotedMsg = await msg.getQuotedMessage();
            if (quotedMsg.fromMe && (quotedMsg.body.includes('تيك تاك تو') || quotedMsg.body.includes('اختر نوع اللعبة') || quotedMsg.body.includes('دورك') || quotedMsg.body.includes('دور'))) {
                const input = msg.body.trim();
                
                // التحقق من اختيار نوع اللعبة
                if (quotedMsg.body.includes('اختر نوع اللعبة')) {
                    await commands.executeCommand(client, msg, 'تيك_تاك_تو', [input]);
                    return;
                }
                
                // التحقق من حركة في اللعبة
                if (quotedMsg.body.includes('تيك تاك تو') || quotedMsg.body.includes('دورك') || quotedMsg.body.includes('دور')) {
                    const position = parseInt(input);
                    if (!isNaN(position) && position >= 1 && position <= 9) {
                        await commands.handleTicTacToeMove(client, msg, position);
                        return;
                    }
                }
            }
        }

        // التحقق من الأوامر
        if (msg.body.startsWith(config.commandPrefix)) {
            const args = msg.body.slice(config.commandPrefix.length).trim().split(/ +/);
            const command = args.shift().toLowerCase();

            console.log(`🔧 تنفيذ الأمر: ${command}`);
            console.log(`📋 المعاملات: ${args.join(' ')}`);

            // تنفيذ الأمر
            await commands.executeCommand(client, msg, command, args);
        }
        // الرد على الرسائل العادية في الدردشات الخاصة
        else if (!chat.isGroup) {
            // رسائل الترحيب والمساعدة للمستخدمين الجدد
            const greetings = ['السلام عليكم', 'أهلا', 'مرحبا', 'هاي', 'هلو', 'مساء الخير', 'صباح الخير'];
            const isGreeting = greetings.some(greeting => msg.body.includes(greeting));
            
            if (isGreeting) {
                await msg.reply(`${config.messages.welcome}\n\n🔹 للحصول على قائمة الأوامر، اكتب: .اوامر`);
            }
        }

    } catch (error) {
        console.error('❌ خطأ في معالجة الرسالة:', error);
        
        try {
            await msg.reply(config.messages.error);
        } catch (replyError) {
            console.error('❌ خطأ في إرسال رسالة الخطأ:', replyError);
        }
    }
});

// معالجة إضافة عضو جديد للمجموعة
client.on('group_join', async (notification) => {
    try {
        const chat = await notification.getChat();
        const contact = await notification.getContact();
        
        const welcomeMessage = `
🎉 *مرحباً ${contact.name || contact.pushname}!*

أهلاً بك في *${chat.name}* 

🤖 أنا بوت البولبول، مساعدك الذكي!

🔹 لمشاهدة قائمة الأوامر: .اوامر
🔹 للمساعدة: .مساعدة

💻 المطور: ${config.botInfo.developer}
📱 التواصل: ${config.botInfo.phone}
        `;
        
        await client.sendMessage(chat.id._serialized, welcomeMessage);
        console.log(`👋 تم ترحيب عضو جديد: ${contact.name || contact.pushname}`);
        
    } catch (error) {
        console.error('❌ خطأ في رسالة الترحيب:', error);
    }
});

// معالجة الأخطاء العامة
process.on('unhandledRejection', (reason, promise) => {
    console.error('❌ خطأ غير مُعالج:', reason);
});

process.on('uncaughtException', (error) => {
    console.error('❌ استثناء غير مُعالج:', error);
});

// إيقاف البوت بشكل صحيح عند إغلاق التطبيق
process.on('SIGINT', async () => {
    console.log('\n⏹️ جاري إيقاف البوت...');
    
    try {
        await client.destroy();
        console.log('✅ تم إيقاف البوت بنجاح');
        process.exit(0);
    } catch (error) {
        console.error('❌ خطأ في إيقاف البوت:', error);
        process.exit(1);
    }
});

// وظيفة للتحقق من حالة البوت
function checkBotStatus() {
    if (isReady) {
        console.log('✅ البوت يعمل بشكل طبيعي');
    } else {
        console.log('⚠️ البوت غير متصل');
    }
}

// فحص دوري لحالة البوت (كل 30 دقيقة)
setInterval(checkBotStatus, 30 * 60 * 1000);

// بدء تشغيل البوت
console.log('🚀 جاري تشغيل بوت البولبول...');
console.log('══════════════════════════════════════');
console.log('اسم البوت: ' + config.botInfo.name);
console.log('📦 الإصدار: ' + config.botInfo.version);
console.log('👨‍💻 المطور: ' + config.botInfo.developer);
console.log('📱 التواصل: ' + config.botInfo.phone);
console.log('══════════════════════════════════════\n');

client.initialize();