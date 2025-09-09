// أوامر بوت البولبول 🐧
// المطور: بلال الزفتاوي - 01019239586

const axios = require('axios');
const ytdl = require('@distube/ytdl-core');
const YoutubeSearchApi = require('youtube-search-api');
const { MessageMedia } = require('whatsapp-web.js');
const config = require('./config');

class Commands {
    constructor() {
        // نظام التحذيرات للكلمات المحظورة
        this.userWarnings = new Map();
        this.bannedWords = [
            'كسمك', 'متناك', 'معرص', 'علق', 'زاني', 'متقحبن', 'لبوه', 'ببيتناك', 'بتتناك', 'ناك', 'نيك', 'متاخد', 'اللبوه', 'سكس', 'كسك', 'كسها', 'عرص', 'احبه', 'خول', 'معرس', 'قحبه', 'ابن الوسخه', 'منيوك', 'ابن الكلب', 'ابن المتناكه', 'طيز', 'شرموط', 'شرموطه'
        ];
        
        // ألعاب تيك تاك تو النشطة
        this.activeGames = new Map();
        // انتظار اختيار نوع اللعبة
        this.waitingForGameMode = new Map();
        
        this.commands = {
            'اوامر': this.showCommands.bind(this),
            'الاوامر': this.showCommands.bind(this),
            'فيديو': this.downloadVideo.bind(this),
            'صورة': this.getImage.bind(this),
            'صوره': this.getImage.bind(this),
            'معلومات': this.getBotInfo.bind(this),
            'بحث': this.searchYoutube.bind(this),
            'ساعة': this.getTime.bind(this),
            'تاريخ': this.getDate.bind(this),
            'نكتة': this.getJoke.bind(this),
            'دعاء': this.getPrayer.bind(this),
            'طقس': this.getWeather.bind(this),
            'حكمة': this.getWisdom.bind(this),
            'مساعدة': this.getHelp.bind(this),
            'ping': this.ping.bind(this),
            'منشن': this.mentionAll.bind(this),
            'ترحيب': this.welcomeMessage.bind(this),
            'حجر_ورقة_مقص': this.rockPaperScissors.bind(this),
            'حظ': this.luckGame.bind(this),
            'رقم': this.guessNumber.bind(this),
            'سؤال': this.askQuestion.bind(this),
            'عملة': this.coinFlip.bind(this),
            'تيك_تاك_تو': this.ticTacToe.bind(this)
        };
    }

    // عرض قائمة الأوامر
    async showCommands(client, msg) {
        const commandsList = `
*بوت البولبول* 🐧

📋 *قائمة الأوامر المتاحة:*

🎵 *أوامر الوسائط:*
• .فيديو [اسم الفيديو] - البحث عن فيديو في يوتيوب مع الرابط
• .صورة أو .صوره [وصف الصورة] - جلب صورة من الإنترنت
• .بحث [كلمة البحث] - البحث في يوتيوب

⏰ *أوامر الوقت والتاريخ:*
• .ساعة - عرض الوقت الحالي
• .تاريخ - عرض التاريخ الحالي

🎭 *أوامر الترفيه:*
• .نكتة - نكتة عشوائية
• .حكمة - حكمة أو مقولة ملهمة

🕌 *أوامر دينية:*
• .دعاء - دعاء عشوائي

🌤️ *أوامر أخرى:*
• .طقس [اسم المدينة] - حالة الطقس
• .معلومات - معلومات عن البوت
• .مساعدة - مساعدة عامة
• .ping - اختبار سرعة الاستجابة

🎮 *أوامر الألعاب:*
• .حجر_ورقة_مقص [اختيارك] - لعبة حجر ورقة مقص
• .تيك_تاك_تو [رقم الخانة] - لعبة تيك تاك تو
• .حظ - اختبر حظك اليوم
• .رقم - لعبة تخمين الرقم
• .سؤال [سؤالك] - اسأل البوت سؤال نعم/لا
• .عملة - رمي عملة (صورة أو كتابة)

👥 *أوامر الجروب:*
• .منشن - منشن لجميع الأعضاء
• .ترحيب - رسالة ترحيب

━━━━━━━━━━━━━━━━━━━

💻 *المطور:* بلال الزفتاوي
📱 *التواصل:* 01019239586
🔗 *نسخة البوت:* 1.0.0

*ملاحظة:* جميع الأوامر تبدأ بنقطة (.)
        `;
        
        await msg.reply(commandsList);
    }

    // تحميل فيديو من يوتيوب  
    async downloadVideo(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("❌ يرجى كتابة اسم الفيديو\nمثال: .فيديو جراند 5");
            return;
        }

        const searchQuery = args.join(' ');
        await msg.reply("🔍 جاري البحث عن الفيديو...");

        try {
            const searchResults = await YoutubeSearchApi.GetListByKeyword(searchQuery, false, 1);
            
            if (!searchResults.items || searchResults.items.length === 0) {
                await msg.reply("❌ لم أجد أي فيديو بهذا الاسم");
                return;
            }

            const video = searchResults.items[0];
            const videoUrl = `https://www.youtube.com/watch?v=${video.id}`;
            
            // بدلاً من التحميل المباشر، نرسل معلومات مفصلة ورابط مع thumbnail
            const videoInfo = `
🎬 *${video.title}*

📺 *القناة:* ${video.channelTitle}
⏱️ *المدة:* ${video.length ? video.length.simpleText : 'غير محدد'}
👀 *المشاهدات:* ${video.viewCount ? video.viewCount.simpleText : 'غير محدد'}
📅 *تاريخ النشر:* ${video.publishTime || 'غير محدد'}

🔗 *الرابط:* ${videoUrl}

🔗 يمكنك استخدام الرابط لمشاهدة الفيديو
            `;

            // محاولة إرسال thumbnail الفيديو
            try {
                const thumbnailUrl = video.thumbnail.thumbnails[video.thumbnail.thumbnails.length - 1].url;
                const thumbnailResponse = await axios.get(thumbnailUrl, { 
                    responseType: 'arraybuffer',
                    timeout: 10000 
                });
                
                const thumbnailMedia = new MessageMedia(
                    'image/jpeg', 
                    Buffer.from(thumbnailResponse.data).toString('base64'),
                    `${video.title}_thumbnail.jpg`
                );
                
                await msg.reply(thumbnailMedia, undefined, { caption: videoInfo });
                console.log(`✅ تم إرسال معلومات الفيديو مع الصورة المصغرة: ${video.title}`);
                
            } catch (thumbnailError) {
                // إذا فشل في جلب الصورة المصغرة، أرسل النص فقط
                await msg.reply(videoInfo);
                console.log(`✅ تم إرسال معلومات الفيديو: ${video.title}`);
            }
            
        } catch (error) {
            console.error('خطأ في البحث عن الفيديو:', error);
            
            // رسالة خطأ مع اقتراحات
            const errorMessage = `❌ حدث خطأ أثناء البحث عن الفيديو "${searchQuery}"\n\n💡 جرب:\n• استخدام كلمات بحث أبسط\n• البحث باللغة الإنجليزية\n• مثال: .فيديو football أو .فيديو music`;
            
            await msg.reply(errorMessage);
        }
    }

    // جلب صورة من الإنترنت
    async getImage(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("❌ يرجى كتابة وصف الصورة\nمثال: .صورة قطة أو .صوره كرة قدم");
            return;
        }

        const searchQuery = args.join(' ');
        await msg.reply("🖼️ جاري البحث عن الصورة...");

        try {
            // استخدام Unsplash API للحصول على صور عالية الجودة
            let imageUrl = null;
            let photographer = null;
            let description = searchQuery;

            try {
                const response = await axios.get(`https://api.unsplash.com/search/photos`, {
                    params: {
                        query: searchQuery,
                        per_page: 1,
                        orientation: 'landscape'
                    },
                    headers: {
                        'Authorization': config.apis.unsplashAccessKey ? 
                            `Client-ID ${config.apis.unsplashAccessKey}` : 
                            'Client-ID demo-key'
                    }
                });

                if (response.data.results && response.data.results.length > 0) {
                    const image = response.data.results[0];
                    imageUrl = image.urls.regular;
                    photographer = image.user.name;
                    description = image.description || image.alt_description || searchQuery;
                }
            } catch (unsplashError) {
                console.log('Unsplash API غير متاح، استخدام مصدر بديل...');
            }

            // إذا لم تنجح Unsplash، استخدم مصدر بديل
            if (!imageUrl) {
                // استخدام Lorem Picsum كمصدر بديل للصور
                const width = 800;
                const height = 600;
                imageUrl = `https://picsum.photos/${width}/${height}?random=${Date.now()}`;
                photographer = 'Lorem Picsum';
            }

            await msg.reply("📥 جاري تحميل الصورة...");

            // تحميل الصورة
            const imageResponse = await axios.get(imageUrl, { 
                responseType: 'arraybuffer',
                timeout: 30000,
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
                }
            });

            // التحقق من حجم الصورة (الواتساب يدعم حتى 5MB للصور)
            if (imageResponse.data.length > 5 * 1024 * 1024) {
                await msg.reply(`❌ حجم الصورة كبير جداً (${(imageResponse.data.length / 1024 / 1024).toFixed(1)}MB)\n📱 الحد الأقصى: 5MB`);
                return;
            }

            // تحديد نوع الصورة
            const contentType = imageResponse.headers['content-type'] || 'image/jpeg';
            let fileExtension = 'jpg';
            if (contentType.includes('png')) fileExtension = 'png';
            else if (contentType.includes('gif')) fileExtension = 'gif';
            else if (contentType.includes('webp')) fileExtension = 'webp';

            // إنشاء رسالة وسائط
            const media = new MessageMedia(
                contentType, 
                Buffer.from(imageResponse.data).toString('base64'),
                `${searchQuery.replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, '_')}.${fileExtension}`
            );
            
            // إرسال الصورة مع معلومات
            const caption = photographer ? 
                `📸 *${description}*\n📷 المصور: ${photographer}` : 
                `📸 *${description}*`;
            
            await msg.reply(media, undefined, { caption });
            
            console.log(`✅ تم إرسال الصورة: ${searchQuery}`);
            
        } catch (error) {
            console.error('خطأ في جلب الصورة:', error);
            
            // رسالة خطأ مع اقتراح بديل
            const fallbackMessage = `❌ حدث خطأ أثناء جلب الصورة "${searchQuery}"\n\n💡 جرب:\n• استخدام كلمات أبسط\n• البحث باللغة الإنجليزية\n• مثال: .صورة car أو .صوره طبيعة`;
            
            await msg.reply(fallbackMessage);
        }
    }

    // معلومات البوت
    async getBotInfo(client, msg) {
        const info = `
🤖 *معلومات البوت*

📱 *الاسم:* ${config.botInfo.name}
🔢 *الإصدار:* ${config.botInfo.version}
👨‍💻 *المطور:* ${config.botInfo.developer}
📞 *التواصل:* ${config.botInfo.phone}

⚡ *الحالة:* يعمل بشكل طبيعي
🕐 *وقت التشغيل:* ${this.getUptime()}

💡 *مميزات البوت:*
• تحميل الفيديوهات من يوتيوب
• البحث عن الصور
• أوامر ترفيهية ومفيدة
• دعم كامل للغة العربية

🔗 *للحصول على قائمة الأوامر:* .اوامر
        `;
        
        await msg.reply(info);
    }

    // البحث في يوتيوب
    async searchYoutube(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("❌ يرجى كتابة كلمة البحث\nمثال: .بحث أغاني عربية");
            return;
        }

        const searchQuery = args.join(' ');
        await msg.reply("🔍 جاري البحث...");

        try {
            const searchResults = await YoutubeSearchApi.GetListByKeyword(searchQuery, false, 5);
            
            if (!searchResults.items || searchResults.items.length === 0) {
                await msg.reply("❌ لم أجد أي نتائج");
                return;
            }

            let resultText = `🔍 *نتائج البحث عن:* ${searchQuery}\n\n`;
            
            searchResults.items.slice(0, 5).forEach((video, index) => {
                resultText += `${index + 1}️⃣ *${video.title}*\n`;
                resultText += `📺 ${video.channelTitle}\n`;
                resultText += `⏱️ ${video.length ? video.length.simpleText : 'مباشر'}\n`;
                resultText += `🔗 https://www.youtube.com/watch?v=${video.id}\n\n`;
            });

            await msg.reply(resultText);
            
        } catch (error) {
            console.error('خطأ في البحث:', error);
            await msg.reply("❌ حدث خطأ أثناء البحث");
        }
    }

    // الوقت الحالي
    async getTime(client, msg) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ar-EG', {
            timeZone: 'Africa/Cairo',
            hour12: true
        });
        
        await msg.reply(`🕐 *الوقت الحالي:* ${timeString}`);
    }

    // التاريخ الحالي
    async getDate(client, msg) {
        const now = new Date();
        const dateString = now.toLocaleDateString('ar-EG', {
            timeZone: 'Africa/Cairo',
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        await msg.reply(`📅 *التاريخ اليوم:* ${dateString}`);
    }

    // نكتة عشوائية
    async getJoke(client, msg) {
        const jokes = [
            "ليه الدجاجة عبرت الشارع؟ عشان تشوف الجهة التانية! 😂",
            "إيه الفرق بين التمساح والكمبيوتر؟ التمساح يعض والكمبيوتر يتعلق! 😄",
            "واحد قال لصاحبه: انا حلمت إني أكلت مارشميلو عملاق، قام صاحبه قاله: وماله؟ قاله: ماشفتش المخدة! 🤣",
            "ليه القطة دايماً نظيفة؟ عشان عندها لسان! 😹",
            "إيه اللي يدور حوالين البيت ومايدخلوش؟ السور! 😁"
        ];
        
        const randomJoke = jokes[Math.floor(Math.random() * jokes.length)];
        await msg.reply(`😂 *نكتة اليوم:*\n\n${randomJoke}`);
    }

    // دعاء عشوائي
    async getPrayer(client, msg) {
        const prayers = [
            "اللهم أعنا على ذكرك وشكرك وحسن عبادتك 🤲",
            "ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار 🤲",
            "اللهم اغفر لنا ذنوبنا وإسرافنا في أمرنا 🤲",
            "اللهم أصلح لنا ديننا ودنيانا وآخرتنا 🤲",
            "حسبنا الله ونعم الوكيل 🤲"
        ];
        
        const randomPrayer = prayers[Math.floor(Math.random() * prayers.length)];
        await msg.reply(`🤲 *دعاء:*\n\n${randomPrayer}`);
    }

    // حالة الطقس (مبسطة)
    async getWeather(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("❌ يرجى كتابة اسم المدينة\nمثال: .طقس القاهرة");
            return;
        }

        const city = args.join(' ');
        await msg.reply(`🌤️ *حالة الطقس في ${city}:*\n\nعذراً، خدمة الطقس غير متوفرة حالياً.\nيمكنك متابعة حالة الطقس من تطبيقات الطقس المختصة.`);
    }

    // حكمة عشوائية
    async getWisdom(client, msg) {
        const wisdoms = [
            "العلم نور والجهل ظلام 💡",
            "من جد وجد ومن زرع حصد 🌱",
            "الصبر مفتاح الفرج 🗝️",
            "خير الناس أنفعهم للناس 🤝",
            "اطلبوا العلم من المهد إلى اللحد 📚"
        ];
        
        const randomWisdom = wisdoms[Math.floor(Math.random() * wisdoms.length)];
        await msg.reply(`💎 *حكمة اليوم:*\n\n${randomWisdom}`);
    }

    // مساعدة عامة
    async getHelp(client, msg) {
        const helpText = `
❓ *مساعدة بوت البولبول*

🔧 *كيفية استخدام البوت:*
• جميع الأوامر تبدأ بنقطة (.)
• اكتب .اوامر لمشاهدة جميع الأوامر
• البوت يدعم اللغة العربية بالكامل

📱 *أمثلة على الاستخدام:*
• .فيديو أغنية مشهورة
• .صورة منظر طبيعي
• .بحث كورة القدم

⚠️ *ملاحظات مهمة:*
• تأكد من كتابة الأوامر بشكل صحيح
• بعض الأوامر قد تحتاج وقت للمعالجة
• في حالة وجود مشكلة، تواصل مع المطور

📞 *للدعم التقني:* 01019239586
        `;
        
        await msg.reply(helpText);
    }

    // اختبار سرعة الاستجابة
    async ping(client, msg) {
        const start = Date.now();
        const reply = await msg.reply("🏓 Pong!");
        const end = Date.now();
        const responseTime = end - start;
        
        await reply.edit(`🏓 Pong!\n⚡ وقت الاستجابة: ${responseTime}ms`);
    }

    // منشن جميع الأعضاء
    async mentionAll(client, msg) {
        const chat = await msg.getChat();
        
        if (!chat.isGroup) {
            await msg.reply("❌ هذا الأمر يعمل في الجروبات فقط");
            return;
        }

        let mentions = [];
        let text = "📢 *تنبيه لجميع الأعضاء:*\n\n";
        
        for (let participant of chat.participants) {
            mentions.push(participant.id._serialized);
            text += `@${participant.id.user} `;
        }
        
        await msg.reply(text, undefined, { mentions });
    }

    // رسالة ترحيب
    async welcomeMessage(client, msg) {
        const welcomeText = `
🎉 *أهلاً وسهلاً بكم في بوت البولبول!* 🐧

🔥 *مميزات البوت:*
• تحميل الفيديوهات من يوتيوب
• البحث عن الصور
• أوامر ترفيهية ومفيدة
• دعم كامل للغة العربية

🚀 *ابدأ الآن:*
اكتب .اوامر لمشاهدة جميع الأوامر المتاحة

💻 *المطور:* بلال الزفتاوي
📱 *للتواصل:* 01019239586
        `;
        
        await msg.reply(welcomeText);
    }

    // لعبة حجر ورقة مقص
    async rockPaperScissors(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("🎮 *لعبة حجر ورقة مقص*\n\n🎯 استخدم: .حجر_ورقة_مقص [اختيارك]\n\n🪨 الخيارات المتاحة:\n• حجر\n• ورقة\n• مقص\n\n📝 مثال: .حجر_ورقة_مقص حجر");
            return;
        }

        const userChoice = args[0].toLowerCase();
        const validChoices = ['حجر', 'ورقة', 'مقص'];
        
        if (!validChoices.includes(userChoice)) {
            await msg.reply("❌ اختيار غير صحيح!\n\n🎯 الخيارات المتاحة: حجر، ورقة، مقص");
            return;
        }

        const botChoices = ['حجر', 'ورقة', 'مقص'];
        const botChoice = botChoices[Math.floor(Math.random() * botChoices.length)];
        
        let result = '';
        let emoji = '';
        
        if (userChoice === botChoice) {
            result = 'تعادل!';
            emoji = '🤝';
        } else if (
            (userChoice === 'حجر' && botChoice === 'مقص') ||
            (userChoice === 'ورقة' && botChoice === 'حجر') ||
            (userChoice === 'مقص' && botChoice === 'ورقة')
        ) {
            result = 'فزت!';
            emoji = '🎉';
        } else {
            result = 'خسرت!';
            emoji = '😅';
        }

        const gameResult = `
🎮 *لعبة حجر ورقة مقص*

👤 *اختيارك:* ${userChoice}
🤖 *اختياري:* ${botChoice}

${emoji} *النتيجة:* ${result}

🔄 العب مرة أخرى بكتابة .حجر_ورقة_مقص [اختيارك]
        `;
        
        await msg.reply(gameResult);
    }

    // لعبة الحظ
    async luckGame(client, msg) {
        const luckPercentage = Math.floor(Math.random() * 101);
        let luckMessage = '';
        let emoji = '';
        
        if (luckPercentage >= 90) {
            luckMessage = 'حظك رائع جداً اليوم! ✨';
            emoji = '🌟';
        } else if (luckPercentage >= 70) {
            luckMessage = 'حظك جيد اليوم! 😊';
            emoji = '🍀';
        } else if (luckPercentage >= 50) {
            luckMessage = 'حظك عادي اليوم 😐';
            emoji = '🎲';
        } else if (luckPercentage >= 30) {
            luckMessage = 'حظك ضعيف قليلاً اليوم 😔';
            emoji = '🌧️';
        } else {
            luckMessage = 'حظك سيء اليوم، لكن غداً أفضل! 💪';
            emoji = '⛈️';
        }

        const luckResult = `
🔮 *اختبار الحظ*

${emoji} *نسبة حظك اليوم:* ${luckPercentage}%

💫 ${luckMessage}

🔄 جرب مرة أخرى غداً!
        `;
        
        await msg.reply(luckResult);
    }

    // لعبة تخمين الرقم
    async guessNumber(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("🎯 *لعبة تخمين الرقم*\n\n🎮 استخدم: .رقم [رقم من 1 إلى 10]\n\n📝 مثال: .رقم 7");
            return;
        }

        const userGuess = parseInt(args[0]);
        
        if (isNaN(userGuess) || userGuess < 1 || userGuess > 10) {
            await msg.reply("❌ يرجى إدخال رقم صحيح من 1 إلى 10");
            return;
        }

        const randomNumber = Math.floor(Math.random() * 10) + 1;
        let result = '';
        let emoji = '';
        
        if (userGuess === randomNumber) {
            result = 'مبروك! خمنت الرقم الصحيح! 🎉';
            emoji = '🏆';
        } else {
            result = `للأسف، لم تخمن الرقم الصحيح 😔`;
            emoji = '🎯';
        }

        const gameResult = `
🎯 *لعبة تخمين الرقم*

🤔 *تخمينك:* ${userGuess}
🎲 *الرقم الصحيح:* ${randomNumber}

${emoji} ${result}

🔄 جرب مرة أخرى!
        `;
        
        await msg.reply(gameResult);
    }

    // سؤال نعم أو لا
    async askQuestion(client, msg, args) {
        if (!args || args.length === 0) {
            await msg.reply("❓ *اسأل البوت*\n\n🎯 استخدم: .سؤال [سؤالك]\n\n📝 مثال: .سؤال هل سأنجح في الامتحان؟");
            return;
        }

        const question = args.join(' ');
        const answers = [
            'نعم بالتأكيد! ✅',
            'لا، للأسف ❌',
            'ربما 🤔',
            'نعم، ولكن بشروط 📝',
            'لا أعتقد ذلك 🤷‍♂️',
            'بالتأكيد نعم! 💯',
            'مستحيل! 🚫',
            'نعم، في المستقبل القريب ⏰',
            'لا، لكن جرب مرة أخرى 🔄',
            'نعم، إذا عملت بجد 💪',
            'الظروف غير مناسبة الآن ⌛',
            'نعم، ولكن اصبر قليلاً 🕐'
        ];
        
        const randomAnswer = answers[Math.floor(Math.random() * answers.length)];
        
        const result = `
❓ *سؤالك:* ${question}

🔮 *إجابة البوت:* ${randomAnswer}

*ملاحظة:* هذه مجرد لعبة للتسلية! 😄
        `;
        
        await msg.reply(result);
    }

    // رمي عملة
    async coinFlip(client, msg) {
        const outcomes = ['صورة', 'كتابة'];
        const result = outcomes[Math.floor(Math.random() * outcomes.length)];
        const emoji = result === 'صورة' ? '🖼️' : '✍️';
        
        const flipResult = `
🪙 *رمي العملة*

${emoji} *النتيجة:* ${result}

🔄 ارمِ مرة أخرى بكتابة .عملة
        `;
        
        await msg.reply(flipResult);
    }

    // لعبة تيك تاك تو
    async ticTacToe(client, msg, args) {
        const chatId = msg.from;
        
        // إذا لم يتم تمرير معاملات، اعرض خيارات اللعبة
        if (!args || args.length === 0) {
            // تحقق من وجود لعبة نشطة
            if (this.activeGames.has(chatId)) {
                const game = this.activeGames.get(chatId);
                await msg.reply(this.displayTicTacToeBoard(game) + this.getTicTacToeStatus(game));
                return;
            }
            
            // عرض خيارات اللعبة
            const modeSelection = `
🎯 *لعبة تيك تاك تو*

🎮 *اختر نوع اللعبة:*

🤖 *1 - اللعب ضد البوت*
👥 *2 - اللعب ضد لاعب آخر*

📝 *للاختيار:* ارد على هذه الرسالة بالرقم (1 أو 2)
            `;
            
            this.waitingForGameMode.set(chatId, true);
            await msg.reply(modeSelection);
            return;
        }

        // إذا تم تمرير معامل واحد، قد يكون اختيار نوع اللعبة أو حركة في اللعبة
        const input = args[0];
        
        // إذا كان المستخدم ينتظر اختيار نوع اللعبة
        if (this.waitingForGameMode.has(chatId)) {
            if (input === '1') {
                // لعب ضد البوت
                this.startNewGame(chatId, 'bot', msg.author || msg.from);
                this.waitingForGameMode.delete(chatId);
                
                const game = this.activeGames.get(chatId);
                const startMessage = `
🎯 *تيك تاك تو ضد البوت*

${this.displayTicTacToeBoard(game)}

🎮 *كيفية اللعب:*
• ارد على رسالة اللوحة برقم الخانة (1-9)
• أنت ❌ والبوت ⭕

🚀 *دورك! اختر خانة:*
                `;
                
                await msg.reply(startMessage);
                return;
            } else if (input === '2') {
                const chat = await msg.getChat();
                if (!chat.isGroup) {
                    await msg.reply("❌ اللعب ضد لاعب آخر متاح فقط في الجروبات!\n\n🎮 جرب اللعب ضد البوت بدلاً من ذلك.");
                    this.waitingForGameMode.delete(chatId);
                    return;
                }
                
                // لعب ضد لاعب آخر
                this.startNewGame(chatId, 'player', msg.author || msg.from);
                this.waitingForGameMode.delete(chatId);
                
                const game = this.activeGames.get(chatId);
                const startMessage = `
🎯 *تيك تاك تو - لاعب ضد لاعب*

${this.displayTicTacToeBoard(game)}

🎮 *كيفية اللعب:*
• ارد على رسالة اللوحة برقم الخانة (1-9)
• اللاعب الأول ❌ واللاعب الثاني ⭕

👤 *دور اللاعب الأول:* @${(await client.getContactById(game.player1)).number}
                `;
                
                await msg.reply(startMessage, undefined, { mentions: [game.player1] });
                return;
            } else {
                await msg.reply("❌ يرجى الرد بـ 1 أو 2 فقط");
                return;
            }
        }

        // إذا وصلنا هنا، فهذا يعني أن المستخدم يلعب حركة
        await this.handleTicTacToeMove(client, msg, parseInt(input));
    }

    // بدء لعبة جديدة
    startNewGame(chatId, mode, player1Id) {
        const newGame = {
            board: Array(9).fill(' '),
            mode: mode, // 'bot' أو 'player'
            currentPlayer: 'X',
            gameOver: false,
            winner: null,
            player1: player1Id,
            player2: mode === 'bot' ? 'bot' : null,
            turn: player1Id
        };
        this.activeGames.set(chatId, newGame);
    }

    // معالجة حركة في اللعبة
    async handleTicTacToeMove(client, msg, position) {
        const chatId = msg.from;
        
        // التحقق من وجود لعبة نشطة
        if (!this.activeGames.has(chatId)) {
            await msg.reply("❌ لا توجد لعبة نشطة!\n\n🎮 ابدأ لعبة جديدة بكتابة: .تيك_تاك_تو");
            return;
        }

        const game = this.activeGames.get(chatId);
        const playerId = msg.author || msg.from;
        
        // التحقق من انتهاء اللعبة
        if (game.gameOver) {
            await msg.reply("🔚 اللعبة انتهت!\n\n🎮 ابدأ لعبة جديدة بكتابة: .تيك_تاك_تو");
            return;
        }

        // التحقق من صحة رقم الخانة
        if (isNaN(position) || position < 1 || position > 9) {
            await msg.reply("❌ يرجى إدخال رقم صحيح من 1 إلى 9");
            return;
        }

        // في نمط اللاعب ضد اللاعب، التحقق من الدور
        if (game.mode === 'player') {
            if (game.turn !== playerId) {
                if (game.player2 === null && playerId !== game.player1) {
                    // لاعب جديد ينضم للعبة
                    game.player2 = playerId;
                } else if (game.player2 !== null && game.turn !== playerId) {
                    await msg.reply("❌ ليس دورك! انتظر دورك.");
                    return;
                }
            }
        } else if (game.mode === 'bot' && playerId !== game.player1) {
            await msg.reply("❌ هذه ليست لعبتك!");
            return;
        }

        // التحقق من أن الخانة فارغة
        const index = position - 1;
        if (game.board[index] !== ' ') {
            await msg.reply("❌ هذه الخانة محجوزة بالفعل!\n\n" + this.displayTicTacToeBoard(game));
            return;
        }

        // تحرك اللاعب
        game.board[index] = game.currentPlayer;
        
        // فحص الفوز أو التعادل
        const gameStatus = this.checkTicTacToeWin(game.board);
        
        if (gameStatus.winner || gameStatus.tie) {
            game.gameOver = true;
            game.winner = gameStatus.winner;
            this.activeGames.delete(chatId);
            
            let resultMessage = `🎯 *لعبة تيك تاك تو*\n\n${this.displayTicTacToeBoard(game)}\n\n`;
            
            if (gameStatus.tie) {
                resultMessage += '🤝 تعادل!';
            } else if (game.mode === 'bot') {
                resultMessage += gameStatus.winner === 'X' ? '🎉 مبروك! فزت!' : '😅 البوت فاز!';
            } else {
                const winnerId = gameStatus.winner === 'X' ? game.player1 : game.player2;
                const winnerContact = await client.getContactById(winnerId);
                resultMessage += `🎉 مبروك @${winnerContact.number} فزت!`;
            }
            
            resultMessage += '\n\n🔄 العب مرة أخرى: .تيك_تاك_تو';
            
            if (game.mode === 'player' && !gameStatus.tie) {
                const winnerId = gameStatus.winner === 'X' ? game.player1 : game.player2;
                await msg.reply(resultMessage, undefined, { mentions: [winnerId] });
            } else {
                await msg.reply(resultMessage);
            }
            return;
        }

        // تبديل اللاعب
        if (game.mode === 'bot') {
            // تحرك البوت
            const botMove = this.getBotTicTacToeMove(game.board);
            game.board[botMove] = 'O';
            
            const botGameStatus = this.checkTicTacToeWin(game.board);
            
            if (botGameStatus.winner || botGameStatus.tie) {
                game.gameOver = true;
                game.winner = botGameStatus.winner;
                this.activeGames.delete(chatId);
                
                let endMessage = `🎯 *لعبة تيك تاك تو*\n\n${this.displayTicTacToeBoard(game)}\n\n`;
                endMessage += botGameStatus.tie ? '🤝 تعادل!' : 
                            botGameStatus.winner === 'X' ? '🎉 مبروك! فزت!' : '😅 البوت فاز!';
                endMessage += '\n\n🔄 العب مرة أخرى: .تيك_تاك_تو';
                
                await msg.reply(endMessage);
            } else {
                const continueMessage = `🎯 *لعبة تيك تاك تو*\n\n${this.displayTicTacToeBoard(game)}\n\n🎮 دورك! ارد برقم الخانة (1-9)`;
                await msg.reply(continueMessage);
            }
        } else {
            // نمط لاعب ضد لاعب
            game.currentPlayer = game.currentPlayer === 'X' ? 'O' : 'X';
            game.turn = game.currentPlayer === 'X' ? game.player1 : game.player2;
            
            if (game.player2 === null) {
                const waitingMessage = `🎯 *لعبة تيك تاك تو*\n\n${this.displayTicTacToeBoard(game)}\n\n⏳ في انتظار لاعب ثانٍ...\n\n💡 أي شخص يمكنه الانضمام بالرد على هذه الرسالة برقم خانة`;
                await msg.reply(waitingMessage);
            } else {
                const nextPlayerContact = await client.getContactById(game.turn);
                const continueMessage = `🎯 *لعبة تيك تاك تو*\n\n${this.displayTicTacToeBoard(game)}\n\n🎮 دور @${nextPlayerContact.number} - ارد برقم الخانة (1-9)`;
                await msg.reply(continueMessage, undefined, { mentions: [game.turn] });
            }
        }
    }

    // عرض لوحة تيك تاك تو
    displayTicTacToeBoard(game) {
        const board = game.board;
        const display = board.map((cell, index) => {
            if (cell === 'X') return '❌';
            if (cell === 'O') return '⭕';
            return `${index + 1}️⃣`;
        });

        return `${display[0]} ${display[1]} ${display[2]}\n${display[3]} ${display[4]} ${display[5]}\n${display[6]} ${display[7]} ${display[8]}`;
    }

    // حالة اللعبة
    getTicTacToeStatus(game) {
        if (game.mode === 'bot') {
            return '\n\n🎮 دورك! ارد برقم الخانة (1-9)';
        } else {
            if (game.player2 === null) {
                return '\n\n⏳ في انتظار لاعب ثانٍ...';
            } else {
                return `\n\n🎮 دور اللاعب ${game.currentPlayer}`;
            }
        }
    }

    // فحص الفوز في تيك تاك تو
    checkTicTacToeWin(board) {
        const winPatterns = [
            [0, 1, 2], [3, 4, 5], [6, 7, 8], // صفوف
            [0, 3, 6], [1, 4, 7], [2, 5, 8], // أعمدة
            [0, 4, 8], [2, 4, 6] // أقطار
        ];

        // فحص الفوز
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (board[a] !== ' ' && board[a] === board[b] && board[b] === board[c]) {
                return { winner: board[a], tie: false };
            }
        }

        // فحص التعادل
        if (!board.includes(' ')) {
            return { winner: null, tie: true };
        }

        return { winner: null, tie: false };
    }

    // حركة البوت الذكية في تيك تاك تو
    getBotTicTacToeMove(board) {
        // استراتيجية البوت:
        // 1. إذا كان يمكن الفوز، افعل ذلك
        // 2. إذا كان اللاعب يمكن أن يفوز، امنعه
        // 3. العب في المركز إذا كان فارغًا
        // 4. العب في الزوايا
        // 5. العب في أي مكان متاح

        const availableMoves = [];
        for (let i = 0; i < board.length; i++) {
            if (board[i] === ' ') {
                availableMoves.push(i);
            }
        }

        // فحص إذا كان البوت يمكن أن يفوز
        for (const move of availableMoves) {
            const testBoard = [...board];
            testBoard[move] = 'O';
            if (this.checkTicTacToeWin(testBoard).winner === 'O') {
                return move;
            }
        }

        // فحص إذا كان يجب منع اللاعب من الفوز
        for (const move of availableMoves) {
            const testBoard = [...board];
            testBoard[move] = 'X';
            if (this.checkTicTacToeWin(testBoard).winner === 'X') {
                return move;
            }
        }

        // اللعب في المركز
        if (board[4] === ' ') {
            return 4;
        }

        // اللعب في الزوايا
        const corners = [0, 2, 6, 8];
        const availableCorners = corners.filter(corner => board[corner] === ' ');
        if (availableCorners.length > 0) {
            return availableCorners[Math.floor(Math.random() * availableCorners.length)];
        }

        // أي حركة متاحة
        return availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }

    // فحص الكلمات المحظورة
    async checkBannedWords(client, msg) {
        const chat = await msg.getChat();
        if (!chat.isGroup) return false;

        const messageText = msg.body.toLowerCase();
        const containsBannedWord = this.bannedWords.some(word => messageText.includes(word));
        
        if (containsBannedWord) {
            const userId = msg.from;
            const userWarnings = this.userWarnings.get(userId) || 0;
            const newWarningCount = userWarnings + 1;
            
            this.userWarnings.set(userId, newWarningCount);
            
            if (newWarningCount >= 5) {
                try {
                    await chat.removeParticipants([msg.author || msg.from]);
                    await msg.reply(`🚫 تم طرد العضو من الجروب بسبب تجاوز الحد الأقصى للتحذيرات (5 تحذيرات)`);
                    this.userWarnings.delete(userId);
                } catch (error) {
                    console.error('خطأ في طرد العضو:', error);
                    await msg.reply(`❌ لا أملك صلاحية طرد الأعضاء في هذا الجروب`);
                }
            } else {
                const contact = await msg.getContact();
                const warningMessage = `
⚠️ *تحذير ${newWarningCount}/5*

@${contact.number} تم رصد استخدامك لكلمات غير لائقة.

🚨 *عدد التحذيرات:* ${newWarningCount} من 5
⛔ *عند الوصول لـ 5 تحذيرات سيتم طردك من الجروب*

🙏 يرجى الالتزام بآداب المحادثة
                `;
                
                await msg.reply(warningMessage, undefined, { mentions: [msg.author || msg.from] });
            }
            
            // حذف الرسالة إذا كان البوت أدمن
            try {
                await msg.delete(true);
            } catch (error) {
                console.log('لا يمكن حذف الرسالة - البوت ليس أدمن');
            }
            
            return true;
        }
        
        return false;
    }

    // حساب وقت التشغيل
    getUptime() {
        const uptime = process.uptime();
        const hours = Math.floor(uptime / 3600);
        const minutes = Math.floor((uptime % 3600) / 60);
        const seconds = Math.floor(uptime % 60);
        
        return `${hours}س ${minutes}د ${seconds}ث`;
    }

    // تنفيذ الأمر
    async executeCommand(client, msg, command, args) {
        if (this.commands[command]) {
            try {
                await this.commands[command](client, msg, args);
            } catch (error) {
                console.error(`خطأ في تنفيذ الأمر ${command}:`, error);
                await msg.reply(config.messages.error);
            }
        } else {
            await msg.reply(config.messages.unknownCommand);
        }
    }
}

module.exports = Commands;