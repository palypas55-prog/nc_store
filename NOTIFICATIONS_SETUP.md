# إعداد إشعارات NC Store على Facebook Messenger وTelegram

تم ضبط نظام الإشعارات ليُرسل الرسالة نفسها إلى القناتين بشكل مستقل: Facebook Messenger وTelegram. فشل قناة واحدة لا يمنع محاولة الإرسال إلى القناة الأخرى.

## 1) Facebook Messenger عبر CallMeBot
في Cloudflare Dashboard > Workers & Pages > مشروع NC Store > Settings > Variables and Secrets:

- أضف Secret باسم `CALLMEBOT_FACEBOOK_APIKEY`.
- القيمة: مفتاح Facebook Messenger الجديد من CallMeBot.
- لا تستخدم المفتاح الذي ظهر في لقطة الشاشة السابقة؛ ألغِه بكلمة `stop` وأنشئ مفتاحاً جديداً.

## 2) Telegram — اختر طريقة واحدة

### الطريقة الموصى بها: Telegram Bot API
أضف القيم التالية في Variables and Secrets:

- Secret: `TELEGRAM_BOT_TOKEN` = رمز البوت من BotFather.
- Variable أو Secret: `TELEGRAM_CHAT_ID` = رقم المحادثة/المجموعة التي تستقبل الإشعارات.

ابدأ محادثة مع البوت وأرسل `/start` أولاً. للحصول على chat ID، يمكن استخدام طريقة موثوقة من إعدادات البوت أو سجل تحديثاته.

### بديل: CallMeBot Telegram
إذا لم تستخدم Bot API، أضف:

- Variable: `CALLMEBOT_USER` = اسم مستخدم Telegram الذي فعّلت معه CallMeBot وأرسلت `/start`.

عند وجود إعدادات Bot API، يستخدمها النظام؛ وإذا لم تكن مكتملة، يجرب CallMeBot Telegram.

## 3) النشر والاختبار
1. احفظ المتغيرات والأسرار.
2. أعد نشر Worker.
3. افتح `admin/health` من مسار API الخاص بالمشروع للتحقق من ظهور `messenger: true` و`telegram: true`.
4. نفّذ طلباً تجريبياً وتأكد من وصول الإشعار إلى Messenger وTelegram.

## ما الذي يرسل الإشعارات؟
كل المواضع التي تستعمل نظام الإشعارات الموحد `notify`، بما فيها الطلبات الجديدة والتعديل والإلغاء والدعم والتنبيهات الإدارية، تحاول الإرسال إلى القناتين. كل قناة تعمل بشكل مستقل.

لا يحتوي هذا الملف على أي مفاتيح أو رموز سرية. لا تضعها داخل ملفات الموقع أو ترسلها في المحادثات.
