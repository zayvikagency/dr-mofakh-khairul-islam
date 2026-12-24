(function () {
  "use strict";

  var WA_SERIAL = '8801762412079';
  var STORAGE_KEY = 'mki_serial_records_v1';
  var currentLang = localStorage.getItem('mki_lang') === 'en' ? 'en' : 'bn';

  var DAY_KEYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  var WEEK_ROWS = [
    { key: 'Mon', bn: 'সোমবার', en: 'Monday', bnTime: 'বিকাল ৪:৩০ – রাত ৯:০০', enTime: '4:30 PM – 9:00 PM', open: true },
    { key: 'Tue', bn: 'মঙ্গলবার', en: 'Tuesday', bnTime: 'বিকাল ৪:৩০ – রাত ৯:০০', enTime: '4:30 PM – 9:00 PM', open: true },
    { key: 'Wed', bn: 'বুধবার', en: 'Wednesday', bnTime: 'বিকাল ৪:৩০ – রাত ৯:০০', enTime: '4:30 PM – 9:00 PM', open: true },
    { key: 'Thu', bn: 'বৃহস্পতিবার', en: 'Thursday', bnTime: 'বিকাল ৪:৩০ – রাত ৯:০০', enTime: '4:30 PM – 9:00 PM', open: true },
    { key: 'Fri', bn: 'শুক্রবার', en: 'Friday', bnTime: 'সকাল ১০:০০ – বিকাল ৫:০০', enTime: '10:00 AM – 5:00 PM', open: true },
    { key: 'Sat', bn: 'শনিবার', en: 'Saturday', bnTime: 'বন্ধ', enTime: 'Closed', open: false },
    { key: 'Sun', bn: 'রবিবার', en: 'Sunday', bnTime: 'বন্ধ', enTime: 'Closed', open: false }
  ];

  var TEXT = {
    bn: {
      demoBar: 'ডেমো ওয়েবসাইট — ক্লায়েন্ট প্রিভিউ',
      demoContact: 'তথ্য আপডেট করতে যোগাযোগ: ০১৬৩১-২৯৩৫০৫',
      langBtn: 'English',
      brandName: 'ডাঃ মোঃ মোফাখ খাইরুল ইসলাম',
      brandSub: 'নবজাতক, শিশু ও কিশোর রোগ বিশেষজ্ঞ • পাবনা',
      navSchedule: 'সময়সূচি',
      navServices: 'চিকিৎসা',
      navAbout: 'পরিচিতি',
      navSerial: 'সিরিয়াল',
      navChamber: 'চেম্বার',
      navBlog: 'ব্লগ',
      blogKicker: 'শিশু স্বাস্থ্য ব্লগ',
      blogTitle: 'অভিভাবকদের জন্য শিশু স্বাস্থ্য পরামর্শ',
      blogSub: 'নবজাতক, জ্বর-সর্দি-কাশি, ডায়রিয়া ও টিকা বিষয়ে সহজ বাংলায় প্রয়োজনীয় তথ্য।',
      blogAllBtn: 'সবগুলো স্বাস্থ্য ব্লগ পড়ুন →',
      headerCta: 'সিরিয়াল নিন',
      docName: 'ডাঃ মোঃ মোফাখ খাইরুল ইসলাম',
      docSpecialty: 'নবজাতক, শিশু ও কিশোর রোগ বিশেষজ্ঞ',
      docDegrees: 'এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (শিশু), এমসিপিএস (শিশু)',
      docPosition: 'রেজিস্ট্রার, রাজশাহী মেডিকেল কলেজ হাসপাতাল, রাজশাহী',
      docBmdc: 'BMDC রেজিঃ নং: A-71429',
      heroBookBtn: 'অনলাইনে সিরিয়াল নিন',
      heroCallBtn: 'কল করুন (০১৭১৩-২২৮২১৬)',
      heroNote: 'চেম্বার: রুম নং ২২০, শিমলা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টার, থানা মোড়, পাবনা।',
      schKicker: 'সময়সূচি ও পরামর্শ ফি',
      schTitle: 'সাপ্তাহিক রোগী দেখার সময় ও ফি',
      schSub: 'সোম থেকে বৃহস্পতি বিকাল ৪:৩০ ও শুক্রবার সকাল ১০টা থেকে চেম্বার খোলা থাকে।',
      thDay: 'বার',
      thTime: 'সময়',
      thStatus: 'অবস্থা',
      feeNewLabel: 'নতুন রোগী (পরামর্শ ফি)',
      feeOldLabel: 'পুরাতন রোগী (ফলোআপ ফি)',
      condKicker: 'শিশু স্বাস্থ্য পরামর্শ',
      condTitle: 'কোন সমস্যায় দেখাবেন',
      condSub: 'নবজাতক থেকে কিশোর বয়স পর্যন্ত সাধারণ ও জটিল শিশু স্বাস্থ্য সমস্যায় মূল্যায়ন ও পরামর্শ দেওয়া হয়।',
      c1t: 'নবজাতকের যত্ন ও জন্ডিস',
      c1d: 'জন্মের পর নবজাতকের জন্ডিস, ওজন, দুধ খাওয়ার অসুবিধা ও নাভির যত্ন পরীক্ষা করে পরামর্শ দেওয়া হয়।',
      c2t: 'জ্বর-সর্দি-কাশি ও নিউমোনিয়া',
      c2d: 'শিশুর দীর্ঘস্থায়ী জ্বর, সর্দি-কাশি, শ্বাসকষ্ট ও নিউমোনিয়ার লক্ষণ মূল্যায়ন ও চিকিৎসা নির্দেশনা।',
      c3t: 'ডায়রিয়া ও পেটের সমস্যা',
      c3d: 'পাতলা পায়খানা, বমি, পানিশূন্যতা ও পেট ব্যথার কারণ দেখে প্রয়োজনীয় স্যালাইন ও ব্যবস্থাপত্র দেওয়া হয়।',
      c4t: 'হাঁপানি ও অ্যালার্জি',
      c4d: 'শ্বাসকষ্ট, ধুলা-ঠান্ডায় হাঁপানি এবং ত্বকের অ্যালার্জি ও র‍্যাশ সম্পর্কে নিয়মিত পর্যবেক্ষণ ও পরামর্শ।',
      c5t: 'শিশুর বৃদ্ধি ও পুষ্টি',
      c5d: 'বয়স অনুযায়ী ওজন ও উচ্চতা পর্যবেক্ষণ, খাদ্যাভ্যাস ও প্রয়োজনীয় পুষ্টি বিষয়ে অভিভাবকদের পরামর্শ।',
      c6t: 'টিকা ও নিয়মিত চেকআপ',
      c6d: 'শিশুর ইপিআই ও অতিরিক্ত টিকার সময়সূচি যাচাই এবং বয়সভেদে নিয়মিত স্বাস্থ্য পরীক্ষা।',
      abtKicker: 'ডাক্তার পরিচিতি',
      abtTitle: 'সংক্ষিপ্ত পরিচিতি ও অভিজ্ঞতা',
      abtP1: 'ডাঃ মোঃ মোফাখ খাইরুল ইসলাম এমবিবিএস, বিসিএস (স্বাস্থ্য), এফসিপিএস (শিশু) এবং এমসিপিএস (শিশু) ডিগ্রিধারী একজন নবজাতক, শিশু ও কিশোর রোগ বিশেষজ্ঞ (BMDC রেজিঃ নং: A-71429)। তিনি বর্তমানে রাজশাহী মেডিকেল কলেজ হাসপাতাল, রাজশাহীতে রেজিস্ট্রার হিসেবে কর্মরত আছেন।',
      abtP2: 'পাবনায় নিয়মিত চেম্বারে তিনি নবজাতক থেকে শুরু করে কিশোর বয়স পর্যন্ত শিশুদের সাধারণ অসুস্থতা, শ্বাসতন্ত্র, পরিপাকতন্ত্র এবং বৃদ্ধি ও টিকা সংক্রান্ত বিষয়ে চিকিৎসা পরামর্শ প্রদান করেন।',
      bvKicker: 'অভিভাবকদের প্রস্তুতি',
      bvTitle: 'চেম্বারে আসার আগে',
      bvSub: 'পরামর্শের সময় নির্ভুল ইতিহাস বুঝতে নিচের বিষয়গুলো সাথে রাখুন:',
      bv1: 'আগের প্রেসক্রিপশন ও রিপোর্ট',
      bv2: 'টিকা কার্ড',
      bv3: 'শিশুর ওজন জানা থাকলে লিখে আনুন',
      bv4: 'সিরিয়ালের সময়ের ১৫ মিনিট আগে আসুন',
      serKicker: 'অনলাইন অ্যাপয়েন্টমেন্ট',
      serTitle: 'অনলাইনে সিরিয়াল নিন ও যাচাই করুন',
      serSub: 'ফরমটি পূরণ করলে ডেমো টোকেন নম্বর তৈরি হবে এবং WhatsApp-এ (01762-412079) তথ্য পাঠাতে পারবেন।',
      lblDate: 'তারিখ নির্বাচন করুন (শুধু সোম–শুক্র) *',
      lblChild: 'শিশুর নাম *',
      lblAge: 'বয়স *',
      unitMonth: 'মাস',
      unitYear: 'বছর',
      lblGuardian: 'অভিভাবকের নাম *',
      lblPhone: 'মোবাইল নম্বর *',
      lblVisit: 'রোগীর ধরন *',
      visitNew: 'নতুন রোগী (৳৭০০)',
      visitOld: 'পুরাতন রোগী (৳৫০০)',
      lblProblem: 'সমস্যার সংক্ষেপ (ঐচ্ছিক)',
      btnSerialSubmit: 'টোকেন নিন ও WhatsApp-এ পাঠান',
      lkpTitle: 'সিরিয়াল যাচাই করুন',
      lkpDesc: 'সিরিয়াল নেওয়ার সময় ব্যবহৃত মোবাইল নম্বর দিয়ে এই ব্রাউজারে সংরক্ষিত টোকেন দেখুন।',
      btnLookup: 'খুঁজুন',
      tipKicker: 'দৈনন্দিন যত্ন',
      tipTitle: 'অভিভাবকদের জন্য ছোট পরামর্শ',
      tip1t: 'হাত ধোয়া',
      tip1d: 'শিশুকে খাওয়ানোর আগে ও বাইরে থেকে ফিরে সাবান ও পরিষ্কার পানিতে হাত ধোয়ার অভ্যাস গড়ে তুলুন।',
      tip2t: 'পর্যাপ্ত পানি ও বুকের দুধ',
      tip2d: 'জ্বর বা পাতলা পায়খানার সময় বয়স উপযোগী পানি ও ৬ মাস পর্যন্ত শুধু বুকের দুধ চালিয়ে যান।',
      tip3t: 'নিয়মিত টিকা',
      tip3d: 'জাতীয় ইপিআই সময়সূচি অনুযায়ী সময়মতো শিশুর সব নির্ধারিত টিকা সম্পন্ন করুন।',
      tipCaution: 'যেকোনো সমস্যায় নিজে ওষুধ না দিয়ে চিকিৎসকের পরামর্শ নিন।',
      faqKicker: 'সাধারণ জিজ্ঞাসা',
      faqTitle: 'অভিভাবকদের সাধারণ প্রশ্ন ও উত্তর',
      q1: 'কীভাবে সিরিয়াল নেব?',
      a1: 'উপরের অনলাইন ফরম থেকে সোমবার থেকে শুক্রবারের মধ্যে তারিখ বাছাই করে শিশুর ও অভিভাবকের তথ্য দিন এবং WhatsApp-এ পাঠান। সরাসরি ফোনে সিরিয়াল নিতে 01713-228216, 01713-228218, 01713-228228 বা 01767-613344 নম্বরে কল করতে পারেন।',
      q2: 'চেম্বারে আসার সময় কী সাথে আনব?',
      a2: 'শিশুর আগের কোনো প্রেসক্রিপশন, টিকা কার্ড এবং পূর্ববর্তী কোনো পরীক্ষা-নিরীক্ষার রিপোর্ট থাকলে সাথে নিয়ে আসুন।',
      q3: 'শুক্রবারে কখন রোগী দেখা হয়?',
      a3: 'প্রতি শুক্রবার সকাল ১০:০০টা থেকে বিকাল ৫:০০টা পর্যন্ত শিমলা হাসপাতাল এন্ড ডায়াগনস্টিক সেন্টারের রুম নং ২২০-এ রোগী দেখা হয়।',
      q4: 'জরুরি অবস্থায় কী করব?',
      a4: 'শিশুর তীব্র শ্বাসকষ্ট, খিঁচুনি, অজ্ঞান হওয়া বা যেকোনো জরুরি অবস্থায় অনলাইন সিরিয়ালের জন্য অপেক্ষা না করে দ্রুত নিকটস্থ হাসপাতালের জরুরি বিভাগে নিয়ে যান।',
      chmKicker: 'চেম্বার ও যোগাযোগ',
      chmTitle: 'চেম্বারের ঠিকানা ও ফোন নম্বর',
      onlyShimlaNote: 'পাবনায় বর্তমানে শুধুমাত্র শিমলা হাসপাতালেই নিয়মিত রোগী দেখেন।',
      chamberPlaceholder: 'চেম্বারের ছবি এখানে বসবে',
      mapBtn: 'Google Maps-এ দেখুন',
      photoCredit: 'ছবি: Pexels / Unsplash',
      ftrCredit: 'ডিজাইন ও ডেভলপড বাই',
      stickyCall: 'কল',
      stickyWa: 'WhatsApp',
      stickySer: 'সিরিয়াল'
    },
    en: {
      demoBar: 'Demo Website — Client Preview',
      demoContact: 'To update details: 01631-293505',
      langBtn: 'বাংলা',
      brandName: 'Dr. Md. Mofakh Khairul Islam',
      brandSub: 'Newborn, Child & Adolescent Specialist • Pabna',
      navSchedule: 'Schedule',
      navServices: 'Care Areas',
      navAbout: 'About',
      navSerial: 'Serial',
      navChamber: 'Chamber',
      navBlog: 'Blog',
      blogKicker: 'Child Health Blog',
      blogTitle: 'Parenting & Pediatric Health Guides',
      blogSub: 'Practical articles in Bangla on newborn jaundice, fever, ORS for diarrhea, and vaccinations.',
      blogAllBtn: 'Read All Articles →',
      headerCta: 'Book Serial',
      docName: 'Dr. Md. Mofakh Khairul Islam',
      docSpecialty: 'Newborn, Child & Adolescent Disease Specialist',
      docDegrees: 'MBBS, BCS (Health), FCPS (Pediatrics), MCPS (Pediatrics)',
      docPosition: 'Registrar, Rajshahi Medical College Hospital, Rajshahi',
      docBmdc: 'BMDC Reg No: A-71429',
      heroBookBtn: 'Book Online Serial',
      heroCallBtn: 'Call Now (01713-228216)',
      heroNote: 'Chamber: Room 220, Shimla Hospital & Diagnostic Center, Thana More, Pabna.',
      schKicker: 'Chamber Hours & Fee',
      schTitle: 'Weekly Schedule & Consultation Fee',
      schSub: 'Open Monday–Thursday from 4:30 PM and Friday from 10:00 AM.',
      thDay: 'Day',
      thTime: 'Time',
      thStatus: 'Status',
      feeNewLabel: 'New Patient Fee',
      feeOldLabel: 'Follow-up Patient Fee',
      condKicker: 'Pediatric Care',
      condTitle: 'When to Consult',
      condSub: 'Clinical assessment and guidance for newborns, children, and adolescents across common health concerns.',
      c1t: 'Newborn Care & Jaundice',
      c1d: 'Assessment and guidance on newborn jaundice, feeding difficulties, weight gain, and umbilical cord care.',
      c2t: 'Fever, Cold, Cough & Pneumonia',
      c2d: 'Evaluation of persistent fever, cough, breathing difficulty, and respiratory tract symptoms.',
      c3t: 'Diarrhea & Stomach Issues',
      c3d: 'Evaluation of loose stools, vomiting, dehydration signs, and abdominal discomfort with hydration advice.',
      c4t: 'Asthma & Allergies',
      c4d: 'Ongoing assessment and management plans for childhood wheezing, dust-triggered asthma, and skin allergies.',
      c5t: 'Child Growth & Nutrition',
      c5d: 'Height and weight tracking against age milestones with practical feeding and nutrition guidance for parents.',
      c6t: 'Vaccination & Routine Checkup',
      c6d: 'Reviewing EPI and optional immunization schedules along with routine developmental health checkups.',
      abtKicker: 'Doctor Profile',
      abtTitle: 'About Dr. Md. Mofakh Khairul Islam',
      abtP1: 'Dr. Md. Mofakh Khairul Islam holds MBBS, BCS (Health), FCPS (Pediatrics), and MCPS (Pediatrics) qualifications (BMDC Reg: A-71429). He is currently serving as Registrar at Rajshahi Medical College Hospital, Rajshahi.',
      abtP2: 'At his chamber in Pabna, he provides clinical consultations for newborns, infants, children, and adolescents covering acute illnesses, respiratory and digestive concerns, growth monitoring, and immunization guidance.',
      bvKicker: 'Parent Preparation',
      bvTitle: 'Before Visiting the Chamber',
      bvSub: 'Keep these items ready for a smoother, more accurate consultation:',
      bv1: 'Previous prescriptions and lab reports',
      bv2: 'Child’s vaccination card',
      bv3: 'Note the child’s weight if recently measured',
      bv4: 'Arrive 15 minutes before your serial time',
      serKicker: 'Online Appointment',
      serTitle: 'Request Online Serial & Verify Token',
      serSub: 'Submitting the form generates a demo token and prepares your WhatsApp message to 01762-412079.',
      lblDate: 'Select Date (Mon–Fri Only) *',
      lblChild: 'Child’s Name *',
      lblAge: 'Age *',
      unitMonth: 'Months',
      unitYear: 'Years',
      lblGuardian: 'Guardian’s Name *',
      lblPhone: 'Mobile Number *',
      lblVisit: 'Visit Type *',
      visitNew: 'New Patient (৳700)',
      visitOld: 'Follow-up (৳500)',
      lblProblem: 'Brief Note / Symptoms (Optional)',
      btnSerialSubmit: 'Get Token & Send to WhatsApp',
      lkpTitle: 'Verify Serial Token',
      lkpDesc: 'Enter the mobile number used during booking to check saved demo tokens in this browser.',
      btnLookup: 'Check',
      tipKicker: 'Daily Child Care',
      tipTitle: 'Short Tips for Parents',
      tip1t: 'Handwashing',
      tip1d: 'Wash hands with soap and clean water before feeding children and after coming home from outside.',
      tip2t: 'Water & Breastfeeding',
      tip2d: 'Ensure age-appropriate clean fluids during fever or loose stools, and exclusive breastfeeding for the first 6 months.',
      tip3t: 'Timely Immunization',
      tip3d: 'Keep up with every scheduled dose in the national EPI vaccination timetable.',
      tipCaution: 'Always consult a qualified physician instead of self-medicating for any concern.',
      faqKicker: 'FAQ',
      faqTitle: 'Frequently Asked Questions',
      q1: 'How do I book a serial?',
      a1: 'Pick an open date (Monday–Friday) in the form above, enter child and guardian details, and send via WhatsApp. You can also call 01713-228216, 01713-228218, 01713-228228, or 01767-613344.',
      q2: 'What should I bring to the chamber?',
      a2: 'Please bring previous prescriptions, the child’s vaccination card, and any earlier lab reports.',
      q3: 'What are Friday hours?',
      a3: 'Every Friday from 10:00 AM to 5:00 PM at Room 220, Shimla Hospital & Diagnostic Center, Pabna.',
      q4: 'What should I do in an emergency?',
      a4: 'For severe breathing trouble, seizures, or any emergency, do not wait for an online serial — go directly to the nearest hospital emergency department.',
      chmKicker: 'Chamber & Contacts',
      chmTitle: 'Chamber Address & Phone Numbers',
      onlyShimlaNote: 'Currently sees regular patients in Pabna only at Shimla Hospital.',
      chamberPlaceholder: 'Chamber photo will be placed here',
      mapBtn: 'Open in Google Maps',
      photoCredit: 'Photos: Pexels / Unsplash',
      ftrCredit: 'Design & Developed by',
      stickyCall: 'Call',
      stickyWa: 'WhatsApp',
      stickySer: 'Serial'
    }
  };

  function getDhakaParts(dateObj) {
    var d = dateObj || new Date();
    try {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Dhaka',
        weekday: 'short',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      var parts = fmt.formatToParts(d);
      var out = {};
      parts.forEach(function (p) { out[p.type] = p.value; });
      return {
        weekday: out.weekday,
        ymd: out.year + '-' + out.month + '-' + out.day,
        hour: parseInt(out.hour, 10)
      };
    } catch (e) {
      var b = new Date(d.getTime() + 6 * 3600 * 1000);
      return {
        weekday: DAY_KEYS[b.getUTCDay()],
        ymd: b.toISOString().slice(0, 10),
        hour: b.getUTCHours()
      };
    }
  }

  function getSlotForDateStr(dateStr) {
    if (!dateStr) return null;
    var parts = dateStr.split('-');
    if (parts.length !== 3) return null;
    var dt = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    var dow = dt.getUTCDay();
    if (dow >= 1 && dow <= 4) {
      return {
        open: true,
        bnDay: ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'][dow],
        enDay: DAY_KEYS[dow],
        bnSlot: 'বিকাল ৪:৩০ – রাত ৯:০০',
        enSlot: '4:30 PM – 9:00 PM'
      };
    }
    if (dow === 5) {
      return {
        open: true,
        bnDay: 'শুক্রবার',
        enDay: 'Friday',
        bnSlot: 'সকাল ১০:০০ – বিকাল ৫:০০',
        enSlot: '10:00 AM – 5:00 PM'
      };
    }
    return {
      open: false,
      bnDay: dow === 6 ? 'শনিবার' : 'রবিবার',
      enDay: dow === 6 ? 'Saturday' : 'Sunday',
      bnSlot: 'বন্ধ',
      enSlot: 'Closed'
    };
  }

  function findNextOpenDate(startYmd) {
    var parts = startYmd.split('-');
    var cursor = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    for (var i = 0; i < 8; i++) {
      var candidate = cursor.toISOString().slice(0, 10);
      var info = getSlotForDateStr(candidate);
      if (info && info.open) return candidate;
      cursor.setUTCDate(cursor.getUTCDate() + 1);
    }
    return startYmd;
  }

  function normalizePhone(raw) {
    var map = { '০': '0', '১': '1', '২': '2', '৩': '3', '৪': '4', '৫': '5', '৬': '6', '৭': '7', '৮': '8', '৯': '9' };
    var normalized = String(raw || '').replace(/[০-৯]/g, function (c) { return map[c]; }).replace(/\D+/g, '');
    if (normalized.length === 13 && normalized.indexOf('880') === 0) {
      normalized = '0' + normalized.slice(3);
    }
    return normalized;
  }

  function toBanglaDigits(str) {
    var b = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(str).replace(/\d/g, function (d) { return b[+d]; });
  }

  function loadRecords() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveRecords(list) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function renderSchedule(dhaka) {
    var tbody = document.getElementById('schedule-tbody');
    if (!tbody) return;
    tbody.textContent = '';
    var isEn = currentLang === 'en';
    WEEK_ROWS.forEach(function (row) {
      var tr = document.createElement('tr');
      if (row.key === dhaka.weekday) tr.className = 'is-today';

      var tdDay = document.createElement('td');
      tdDay.textContent = isEn ? row.en : row.bn;
      if (row.key === dhaka.weekday) {
        var tag = document.createElement('span');
        tag.className = 'today-tag';
        tag.textContent = isEn ? 'Today' : 'আজ';
        tdDay.appendChild(tag);
      }

      var tdTime = document.createElement('td');
      tdTime.className = 'num';
      tdTime.textContent = isEn ? row.enTime : row.bnTime;

      var tdStat = document.createElement('td');
      tdStat.className = row.open ? 'badge-open' : 'badge-closed';
      tdStat.textContent = row.open ? (isEn ? 'Open' : 'খোলা') : (isEn ? 'Closed' : 'বন্ধ');

      tr.appendChild(tdDay);
      tr.appendChild(tdTime);
      tr.appendChild(tdStat);
      tbody.appendChild(tr);
    });
  }

  function renderHeroStatus(dhaka) {
    var pill = document.getElementById('hero-status-pill');
    var txt = document.getElementById('hero-status-text');
    if (!pill || !txt) return;

    var day = dhaka.weekday;
    var isEn = currentLang === 'en';
    pill.classList.remove('is-open', 'is-closed');

    if (day === 'Sat' || day === 'Sun') {
      pill.classList.add('is-closed');
      txt.textContent = isEn ? 'Chamber Closed Today (Opens Mon 4:30 PM)' : 'আজ চেম্বার বন্ধ';
    } else if (day === 'Fri') {
      pill.classList.add('is-open');
      txt.textContent = isEn ? 'Chamber Open Today • From 10:00 AM' : 'আজ চেম্বার খোলা • সকাল ১০:০০ থেকে';
    } else {
      pill.classList.add('is-open');
      txt.textContent = isEn ? 'Chamber Open Today • From 4:30 PM' : 'আজ চেম্বার খোলা • বিকাল ৪:৩০ থেকে';
    }
  }

  function updateSlotPreview() {
    var dateInp = document.getElementById('f-date');
    var preview = document.getElementById('slot-preview');
    if (!dateInp || !preview) return;
    var info = getSlotForDateStr(dateInp.value);
    var isEn = currentLang === 'en';
    preview.classList.remove('is-warn');

    if (!info) {
      preview.textContent = isEn ? 'Select a date to see chamber time slot.' : 'তারিখ নির্বাচন করলে রোগী দেখার সময় দেখাবে।';
      return;
    }
    if (!info.open) {
      preview.classList.add('is-warn');
      preview.textContent = isEn
        ? info.enDay + ': Chamber Closed. Please select Monday–Friday.'
        : info.bnDay + ': চেম্বার বন্ধ থাকে। দয়া করে সোম থেকে শুক্রবারের তারিখ বাছাই করুন।';
      return;
    }
    preview.textContent = isEn
      ? 'Time Slot (' + info.enDay + '): ' + info.enSlot
      : 'নির্ধারিত সময় (' + info.bnDay + '): ' + info.bnSlot;
  }

  function applyLanguage() {
    document.documentElement.lang = currentLang;
    var t = TEXT[currentLang];
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (t[k] !== undefined) el.textContent = t[k];
    });
    var dhaka = getDhakaParts();
    renderHeroStatus(dhaka);
    renderSchedule(dhaka);
    updateSlotPreview();
  }

  function init() {
    var dhaka = getDhakaParts();
    var dateInp = document.getElementById('f-date');
    if (dateInp) {
      dateInp.min = dhaka.ymd;
      dateInp.value = findNextOpenDate(dhaka.ymd);
      dateInp.addEventListener('change', updateSlotPreview);
    }

    var menuBtn = document.getElementById('menu-toggle');
    var mobNav = document.getElementById('mobile-nav');
    if (menuBtn && mobNav) {
      menuBtn.addEventListener('click', function () {
        var open = mobNav.hidden;
        mobNav.hidden = !open;
        menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      mobNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobNav.hidden = true;
          menuBtn.setAttribute('aria-expanded', 'false');
        });
      });
    }

    document.getElementById('lang-toggle')?.addEventListener('click', function () {
      currentLang = currentLang === 'bn' ? 'en' : 'bn';
      localStorage.setItem('mki_lang', currentLang);
      applyLanguage();
    });

    var form = document.getElementById('serial-form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var err = document.getElementById('form-error');
        var tokenCard = document.getElementById('token-card');
        err.hidden = true;
        tokenCard.hidden = true;

        var isEn = currentLang === 'en';
        var dateVal = dateInp.value;
        var slotInfo = getSlotForDateStr(dateVal);
        var childName = (document.getElementById('f-child').value || '').trim();
        var ageVal = (document.getElementById('f-age').value || '').trim();
        var ageUnit = document.getElementById('f-age-unit').value;
        var guardianName = (document.getElementById('f-guardian').value || '').trim();
        var phoneRaw = (document.getElementById('f-phone').value || '').trim();
        var phoneNorm = normalizePhone(phoneRaw);
        var problem = (document.getElementById('f-problem').value || '').trim();
        var visitEl = form.querySelector('input[name="visitType"]:checked');
        var visitType = visitEl ? visitEl.value : 'new';

        if (!dateVal || dateVal < dhaka.ymd || !slotInfo || !slotInfo.open) {
          err.textContent = isEn
            ? 'Please choose a valid upcoming date between Monday and Friday.'
            : 'দয়া করে সোমবার থেকে শুক্রবারের মধ্যে আজ বা পরবর্তী বৈধ তারিখ নির্বাচন করুন।';
          err.hidden = false;
          return;
        }
        if (childName.length < 2 || !ageVal || guardianName.length < 2 || phoneNorm.length < 10) {
          err.textContent = isEn
            ? 'Please enter child’s name, age, guardian’s name, and a valid mobile number.'
            : 'অনুগ্রহ করে শিশুর নাম, বয়স, অভিভাবকের নাম ও সঠিক মোবাইল নম্বর পূরণ করুন।';
          err.hidden = false;
          return;
        }

        var records = loadRecords();
        var dateCount = records.filter(function (r) { return r.date === dateVal; }).length + 1;
        var seqStr = (dateCount < 10 ? '0' : '') + String(dateCount);
        var tokenCode = 'MKI-' + dateVal.replace(/-/g, '').slice(4) + '-' + seqStr;
        var feeStr = visitType === 'old' ? '৳৫০০ (পুরাতন রোগী)' : '৳৭০০ (নতুন রোগী)';
        var unitLabel = ageUnit === 'month' ? (isEn ? 'Months' : 'মাস') : (isEn ? 'Years' : 'বছর');
        var ageFull = ageVal + ' ' + unitLabel;

        var rec = {
          token: tokenCode,
          date: dateVal,
          dayBn: slotInfo.bnDay,
          slotBn: slotInfo.bnSlot,
          child: childName,
          age: ageFull,
          guardian: guardianName,
          phone: phoneNorm,
          visit: feeStr,
          problem: problem
        };
        records.push(rec);
        saveRecords(records);

        tokenCard.textContent = '';
        var h = document.createElement('strong');
        h.textContent = isEn ? 'Demo Serial Token Issued' : 'সিরিয়াল টোকেন নিশ্চিত হয়েছে (ডেমো)';
        var tk = document.createElement('div');
        tk.className = 'token-number num';
        tk.textContent = (isEn ? 'Token: ' : 'টোকেন নং: ') + tokenCode;
        var det = document.createElement('div');
        det.textContent = (isEn
          ? 'Child: ' + childName + ' • Date: ' + dateVal + ' (' + slotInfo.enSlot + ') • Fee: ' + (visitType === 'old' ? '৳500' : '৳700')
          : 'শিশু: ' + childName + ' • তারিখ: ' + toBanglaDigits(dateVal) + ' (' + slotInfo.bnSlot + ') • ফি: ' + feeStr);
        var note = document.createElement('small');
        note.style.display = 'block';
        note.style.marginTop = '6px';
        note.textContent = isEn
          ? 'WhatsApp (01762-412079) is opening with your prefilled serial details.'
          : 'বিস্তারিত তথ্যসহ WhatsApp (01762-412079) খোলা হচ্ছে...';

        tokenCard.appendChild(h);
        tokenCard.appendChild(tk);
        tokenCard.appendChild(det);
        tokenCard.appendChild(note);
        tokenCard.hidden = false;

        var waLines = [
          'আসসালামু আলাইকুম, ডাঃ মোঃ মোফাখ খাইরুল ইসলাম স্যারের সিরিয়াল নিতে চাই।',
          'টোকেন নং: ' + tokenCode,
          'তারিখ: ' + dateVal + ' (' + slotInfo.bnDay + ')',
          'সময়: ' + slotInfo.bnSlot,
          'শিশুর নাম: ' + childName,
          'বয়স: ' + ageFull,
          'অভিভাবকের নাম: ' + guardianName,
          'মোবাইল: ' + phoneNorm,
          'রোগীর ধরন: ' + feeStr
        ];
        if (problem) waLines.push('সমস্যা: ' + problem);

        var waUrl = 'https://wa.me/' + WA_SERIAL + '?text=' + encodeURIComponent(waLines.join('\n'));
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      });
    }

    var lookupForm = document.getElementById('lookup-form');
    if (lookupForm) {
      lookupForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var q = normalizePhone(document.getElementById('lkp-phone').value);
        var box = document.getElementById('lookup-result');
        var isEn = currentLang === 'en';
        box.textContent = '';

        if (q.length < 10) {
          box.textContent = isEn ? 'Please enter the full 11-digit mobile number.' : 'অনুগ্রহ করে সম্পূর্ণ মোবাইল নম্বর দিন।';
          box.hidden = false;
          return;
        }
        var matches = loadRecords().filter(function (r) { return r.phone === q; });
        if (!matches.length) {
          box.textContent = isEn ? 'No saved serial found for this mobile number in this browser.' : 'এই ব্রাউজারে উক্ত মোবাইল নম্বরে কোনো সিরিয়াল পাওয়া যায়নি।';
          box.hidden = false;
          return;
        }
        matches.slice().reverse().forEach(function (m) {
          var item = document.createElement('div');
          item.className = 'lookup-entry';
          var title = document.createElement('strong');
          title.textContent = m.token + ' — ' + m.child + ' (' + m.age + ')';
          var sub = document.createElement('div');
          sub.textContent = m.date + ' (' + m.dayBn + ', ' + m.slotBn + ') • ' + m.visit;
          item.appendChild(title);
          item.appendChild(sub);
          box.appendChild(item);
        });
        box.hidden = false;
      });
    }

    var bFilters = document.querySelectorAll('[data-blog-filter]');
    if (bFilters.length) {
      bFilters.forEach(function (btn) {
        btn.addEventListener('click', function () {
          var cat = btn.getAttribute('data-blog-filter');
          bFilters.forEach(function (b) { b.classList.toggle('is-active', b === btn); });
          document.querySelectorAll('[data-blog-cat]').forEach(function (card) {
            card.hidden = !(cat === 'all' || card.getAttribute('data-blog-cat') === cat);
          });
        });
      });
    }

    applyLanguage();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
