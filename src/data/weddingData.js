
export const weddingData = {
  bismillah: 'بسم الله الرحمن الرحيم',

  quranVerse:
    'ومن آياته أن خلق لكم من أنفسكم أزواجاً لتسكنوا إليها وجعل بينكم مودة ورحمة',

  couple: {
    groomFull: 'الأستاذ كريم',
    brideFull: 'الأستاذه روان',
    groomShort: 'كريم',
    brideShort: 'روان',
  },

  opening: {
    buttonLabel: 'افتح دعوة الفرح',
    sealText: 'K & R',
  },

  hero: {
    subtitle: 'بكل الحب والسعادة نتشرف بدعوتكم لمشاركتنا أجمل لحظات العمر',
    mainDateLabel: 'الجمعة ٤ ديسمبر ٢٠٢٦ — من الساعة 8 إلى 11 مساءً',
  },

  // December 4, 2026 at 8:00 PM (Egypt Standard Time UTC+2)
  weddingDateISO: '2026-12-04T20:00:00+02:00',

  events: [
    {
      id: 'wedding',
      title: 'حفل الزفاف',
      date: 'الجمعة 4 ديسمبر 2026',
      time: 'من الساعة 8 مساءً إلى 11 مساءً',
      location: 'قاعة ريتاج - بسيباط',
      icon: 'celebration',
      accent: 'gold',
    },
  ],

  venue: {
    name: 'قاعة ريتاج',
    city: 'بسيباط',
    address: 'طريق شرشابة - مدخل ميت النور',
    buttonLabel: 'عرض الموقع على الخريطة',
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      'قاعة ريتاج بسيباط طريق شرشابة مدخل ميت النور'
    )}`,
  },

  families: {
    title: 'أفراح عائلات سعده وسيد أحمد',

    list: [
      'عائلات سعده',
      'عائلات سيد أحمد',
    ],

    groomFather: 'الحاج أشرف عبد الرحيم سعده',

    invitationNote:
      'يشرفون بدعوة سيادتكم والعائلة الكريمة لحضور حفل زفاف، وذلك بمشيئة الله تعالى.',

    familyMembers: [
      'الحاج / عبد اللطيف المتولي سيد أحمد',
      'المستشار / سيد أحمد السعيد سيد أحمد',
      'الأستاذ / صبري محمود سيد أحمد',
      'الأستاذ / محمد محمود سيد أحمد',
      'الأستاذ / السيد محمود سيد أحمد',
      'الشيخ / أيمن محمود سيد أحمد',
      'الدكتور / محمود محمد سيد أحمد',
      'الكابتن / محسن رضا المصري',
      'الكابتن / فؤاد رضا المصري',
    ],

    congratulations: {
      groomRelatives: [
        'صبري الحضري',
        'فتحي الحضري',
        'بدير البوهي',
      ],

      brideSiblings: [
        'أحمد',
        'محمد',
        'يوسف',
        'عبد الله',
        'عبد الرحمن',
      ],
    },
  },

  footer: {
    giftMessage: 'وجودكم هو أجمل هدية لنا.',
    blessing: 'بارك الله لنا وبارك علينا وجمع بيننا في خير.',
    coupleSignature: 'كريم ♥ روان',
  },

  audio: {
    src: '/music/wedding-music.mp3',
    fallbackNote: 'استمتعوا بأجواء الفرح مع موسيقانا.',
  },
};
