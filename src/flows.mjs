// The automation demo and the bot demo. [arabic, hebrew, english]
export const flows = [
  { name: ['موعد من واتساب', 'תור מוואטסאפ', 'A booking from WhatsApp'], steps: [
    [['واتساب', 'וואטסאפ', 'WhatsApp'], ['«بدي موعد بكرا الصبح»', '״אפשר תור מחר בבוקר?״', '“A booking tomorrow morning?”']],
    [['ذكاء اصطناعي', 'AI', 'AI'], ['بفهم اليوم والساعة', 'מבין את היום והשעה', 'Understands the day and hour']],
    [['تقويم جوجل', 'יומן גוגל', 'Google Calendar'], ['بكرا 10:15، محجوز', 'מחר 10:15, תפוס', 'Tomorrow 10:15, booked']],
    [['واتساب', 'וואטסאפ', 'WhatsApp'], ['«موعدك تثبّت»', '״התור נקבע״', '“Your booking is set”']]] },
  { name: ['فاتورة من الإيميل', 'חשבונית מהמייל', 'An invoice by email'], steps: [
    [['Gmail', 'Gmail', 'Gmail'], ['وصلت فاتورة', 'הגיעה חשבונית', 'An invoice arrives']],
    [['ذكاء اصطناعي', 'AI', 'AI'], ['بقرأ المورّد والمبلغ', 'קורא את הספק והסכום', 'Reads the supplier and amount']],
    [['Google Sheets', 'Google Sheets', 'Google Sheets'], ['سطر جديد: ‎₪1,240', 'שורה חדשה: ‎₪1,240', 'New row: ₪1,240']],
    [['Google Drive', 'Google Drive', 'Google Drive'], ['الملف بمجلد الشهر', 'הקובץ בתיקיית החודש', 'The file is in this month’s folder']]] },
  { name: ['طلب من المتجر', 'הזמנה מהחנות', 'An order from the store'], steps: [
    [['المتجر', 'החנות', 'The store'], ['طلب جديد، قطعتين', 'הזמנה חדשה, 2 פריטים', 'A new order, two items']],
    [['المخزون', 'המלאי', 'Stock'], ['نزل من 12 لـ10', 'ירד מ-12 ל-10', 'Down from 12 to 10']],
    [['التجهيز', 'ההכנה', 'Packing'], ['الطلب انطبع', 'ההזמנה הודפסה', 'The order printed']],
    [['الزبون', 'הלקוח', 'The customer'], ['«طلبك بالطريق»', '״ההזמנה בדרך״', '“Your order is on the way”']]] },
  { name: ['زبون زعلان بجوجل', 'לקוח לא מרוצה בגוגל', 'An unhappy Google review'], steps: [
    [['تقييم جوجل', 'ביקורת בגוגל', 'Google review'], ['«الأكل زاكي، بس تأخّر»', '״טעים, אבל הגיע מאוחר״', '“Tasty, but it came late”']],
    [['ذكاء اصطناعي', 'AI', 'AI'], ['بكتب مسودة رد', 'כותב טיוטת תשובה', 'Writes a draft reply']],
    [['إنت', 'אתם', 'You'], ['بتقرأ وبتوافق', 'קוראים ומאשרים', 'Read and approve']],
    [['تقييم جوجل', 'ביקורת בגוגל', 'Google review'], ['الرد نزل', 'התשובה פורסמה', 'The reply is posted']]] },
];

export const bot = [
  [['شو بتقدروا تعملولي؟', 'מה אפשר לעשות בשבילי?', 'What can you do for me?'], ['موقع، تطبيق، نظام إدارة، بوت، أوتوميشن، تصميم وفيديو. احكيلي شو مصلحتك، وبقلّك من وين نبدأ.', 'אתר, אפליקציה, מערכת ניהול, בוט, אוטומציות, עיצוב ווידאו. ספרו לי מה העסק, ואגיד מאיפה להתחיל.', 'A site, an app, an admin system, a bot, automations, design and video. Tell me what your business is and I will say where to start.']],
  [['عندي مطعم، شو بناسبني؟', 'יש לי מסעדה, מה מתאים לי?', 'I have a restaurant. What fits?'], ['أكثر إشي بفيد مطعم: منيو إلكتروني من QR، وبوت بستلم الطلب بالواتساب، وطباعة بالمطبخ.', 'מה שהכי עוזר למסעדה: תפריט דיגיטלי מ-QR, בוט שמקבל הזמנות בוואטסאפ והדפסה במטבח.', 'What helps a restaurant most: a QR menu, a bot that takes WhatsApp orders, and printing in the kitchen.']],
  [['قديش بكلّف؟', 'כמה זה עולה?', 'How much does it cost?'], ['حسب شو محتاج. بنحكي 10 دقايق، وبعدها بوصلك سعر مكتوب قبل ما نبدأ.', 'תלוי מה צריך. מדברים 10 דקות, ואז מקבלים מחיר כתוב לפני שמתחילים.', 'It depends on what you need. We talk for 10 minutes, then you get a written price before we start.']],
  [['بتشتغلوا بالعبري؟', 'אתם עובדים גם בערבית?', 'Do you work in Arabic and Hebrew?'], ['آه. عربي، عبري وإنجليزي. نفس الموقع بالثلاث لغات إذا بدك.', 'כן. ערבית, עברית ואנגלית. אותו אתר בשלוש שפות, אם צריך.', 'Yes. Arabic, Hebrew and English. The same site in all three if you want.']],
  [['بدي أحكي مع إنسان', 'אני רוצה לדבר עם בן אדם', 'I want to talk to a person'], ['أكيد. عمر بجاوبك بالواتساب.', 'בשמחה. עומר עונה בוואטסאפ.', 'Sure. Omar answers on WhatsApp.'], 1],
];
