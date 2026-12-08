export interface DisorderLocalizedText {
  en: string;
  ur: string;
}

export interface DisorderSymptom {
  title: DisorderLocalizedText;
  description: DisorderLocalizedText;
}

export interface DisorderStage {
  stageLabel: DisorderLocalizedText;
  description: DisorderLocalizedText;
}

export interface DisorderCause {
  category: DisorderLocalizedText;
  detail: DisorderLocalizedText;
}

export interface DisorderTreatment {
  therapyTitle: DisorderLocalizedText;
  therapyDetails: DisorderLocalizedText[];
  medicationNote: DisorderLocalizedText;
  homeSupportTips: DisorderLocalizedText[];
  whenToSeekUrgentHelp: DisorderLocalizedText;
}

export interface PsychologicalDisorder {
  id: string;
  shortName: DisorderLocalizedText;
  title: DisorderLocalizedText;
  subtitle: DisorderLocalizedText;
  categoryLabel: DisorderLocalizedText;
  /** 3 concise lines displayed on the homepage card */
  cardSummary: DisorderLocalizedText;
  /** Three unboxed inline facts shown at the top of the detail page */
  quickFacts: DisorderLocalizedText[];
  /** Bold lead + detailed plain-language explanation */
  whatIsLead: DisorderLocalizedText;
  whatIsBody: DisorderLocalizedText;
  /** Pattern / Cycle visualization matching the clinical progression loop */
  cycleTitle: DisorderLocalizedText;
  cycleSubtitle: DisorderLocalizedText;
  cycleSteps: DisorderLocalizedText[];
  /** Exactly 6 common signs & symptoms */
  symptoms: DisorderSymptom[];
  /** Progression across 3 clinical stages */
  stagesIntro: DisorderLocalizedText;
  stages: DisorderStage[];
  /** Causes & risk factors */
  causes: DisorderCause[];
  /** Common myth vs medical truth */
  mythVsFact: DisorderLocalizedText;
  /** Evidence-based therapies, doctor-prescribed meds, and family care */
  treatment: DisorderTreatment;
}

export const PSYCHOLOGICAL_DISORDERS_DATA: PsychologicalDisorder[] = [
  {
    id: 'ocd',
    shortName: {
      en: 'OCD',
      ur: 'او سی ڈی (OCD)'
    },
    title: {
      en: 'Obsessive-Compulsive Disorder (OCD)',
      ur: 'وسواسی جبری عارضہ (OCD)'
    },
    subtitle: {
      en: 'Obsessive thoughts & repetitive urges',
      ur: 'بار بار آنے والے پریشان کن خیالات اور دہرائے جانے والے اعمال'
    },
    categoryLabel: {
      en: 'Anxiety & Compulsive Loop',
      ur: 'اضطراب اور جبری عادات'
    },
    cardSummary: {
      en: 'Unwanted, stressful thoughts keep popping into the mind, creating strong urges to wash, check, or repeat actions for temporary relief. Over time these rituals consume hours each day, yet OCD is a treatable brain condition.',
      ur: 'ذہن میں نہ چاہتے ہوئے بھی بار بار پریشان کن خیالات آتے ہیں جن کے سکون کے لیے انسان ہاتھ دھونے، تالے چیک کرنے یا عمل دہرانے پر مجبور ہو جاتا ہے۔ یہ کمزوری نہیں بلکہ ایک قابلِ علاج دماغی کیفیت ہے۔'
    },
    quickFacts: [
      { en: 'Affects 1–3% of people', ur: 'تقریباً 1 سے 3 فیصد افراد متاثر' },
      { en: 'Highly treatable', ur: 'مکمل اور مؤثر علاج ممکن' },
      { en: 'Not a character flaw', ur: 'کردار یا ایمان کی کمزوری نہیں' }
    ],
    whatIsLead: {
      en: 'Obsessive-Compulsive Disorder (OCD) is a treatable medical condition in which the mind gets trapped in a loop of unwanted thoughts (obsessions) and repetitive behaviors (compulsions) performed to relieve distress.',
      ur: 'وسواسی جبری عارضہ (OCD) ایک طبی کیفیت ہے جس میں انسان کا دماغ غیر اختیاری پریشان کن خیالات (وسوسوں) اور ان سے پیدا ہونے والی بے چینی کم کرنے کے لیے بار بار کیے جانے والے اعمال (جبری عادات) کے چکر میں پھنس جاتا ہے۔'
    },
    whatIsBody: {
      en: 'Obsessions arrive uninvited and feel hard to switch off, even when the person knows they are exaggerated or illogical. Compulsions — such as excessive hand-washing, re-checking locks or gas stoves, arranging objects until they feel "just right," or silent mental counting and reassurance-seeking — bring relief that lasts only minutes, teaching the brain to repeat the loop. OCD affects 1–3% of men and women equally and commonly starts in the teens or early twenties. It is not fussiness or weak willpower; it involves overactive alarm circuitry in the brain.',
      ur: 'وسوسے بن بلائے مہمان کی طرح ذہن میں آتے ہیں اور مریض چاہ کر بھی انہیں روک نہیں پاتا، حالانکہ وہ خود جانتا ہے کہ یہ خدشات غیر منطقی ہیں۔ ان سے گھبرا کر انسان بار بار ہاتھ دھوتا ہے، گیس یا تالے چیک کرتا ہے، چیزوں کو بالکل سیدھ میں رکھتا ہے یا دل ہی دل میں گنتی اور تسلی تلاش کرتا ہے۔ اس سے صرف چند منٹ کا عارضی سکون ملتا ہے، اور دماغ اس عادت کو مزید پختہ کر لیتا ہے۔ یہ مرض دماغ کے خوف اور الرٹ نظام میں بے ضابطگی کی وجہ سے ہوتا ہے۔'
    },
    cycleTitle: {
      en: 'The OCD Loop — Why It Keeps Growing',
      ur: 'او سی ڈی کا چکر — یہ کیفیت کیوں بڑھتی جاتی ہے'
    },
    cycleSubtitle: {
      en: 'Temporary relief after a ritual trains the brain to send stronger alarms next time.',
      ur: 'کسی عمل کے بعد ملنے والا عارضی سکون دماغ کو اگلی بار مزید شدید وسوسہ بھیجنے کا سگنل دیتا ہے۔'
    },
    cycleSteps: [
      { en: 'Trigger', ur: 'محرک (Trigger)' },
      { en: 'Obsession', ur: 'وسوسہ اور خوف' },
      { en: 'Anxiety spike', ur: 'شدید گھبراہٹ' },
      { en: 'Compulsion', ur: 'جبری عمل دہرانا' },
      { en: 'Brief relief', ur: 'چند منٹ کا سکون' },
      { en: 'Loop repeats', ur: 'چکر دوبارہ شروع' }
    ],
    symptoms: [
      {
        title: { en: 'Contamination fears & washing', ur: 'گندگی کا خوف اور بار بار دھونا' },
        description: {
          en: 'Excessive hand-washing, long showers, or avoiding public places, doorknobs, or hospitals — far beyond normal hygiene.',
          ur: 'ضرورت سے کہیں زیادہ ہاتھ دھونا، گھنٹوں نہانا، یا دروازوں کے ہینڈل اور عوامی جگہوں کو چھونے سے شدید گریز کرنا۔'
        }
      },
      {
        title: { en: 'Checking rituals', ur: 'بار بار چیک کرنے کی عادت' },
        description: {
          en: 'Re-checking door locks, the gas cylinder, stove knobs, switches, or sent messages dozens of times because doubt returns seconds later.',
          ur: 'تالے، گیس سلنڈر، چولہے کے بٹن یا بھیجے گئے میسج کو درجنوں بار چیک کرنا کیونکہ چند سیکنڈ بعد پھر شک ہونے لگتا ہے۔'
        }
      },
      {
        title: { en: 'Symmetry & ordering', ur: 'ترتیب اور برابری کا جنون' },
        description: {
          en: 'Arranging items until they feel "just right," counting steps, or restarting tasks from zero if interrupted mid-way.',
          ur: 'چیزوں کو بالکل متوازن ترتیب میں رکھنا، قدم گننا یا درمیان میں ٹوٹنے پر کام کو دوبارہ صفر سے شروع کرنا۔'
        }
      },
      {
        title: { en: 'Intrusive taboo thoughts', ur: 'ناپسندیدہ اور خوفناک خیالات' },
        description: {
          en: 'Distressing mental images of harm, religious blasphemy, or mistakes that the person hates — having the thought does not mean wanting it.',
          ur: 'نقصان، مذہبی یا اخلاقی وسوسوں کے اچانک خیالات جن سے انسان خود سخت نفرت اور گھبراہٹ محسوس کرتا ہے۔'
        }
      },
      {
        title: { en: 'Reassurance & mental rituals', ur: 'بار بار تسلی مانگنا اور ذہنی گنتی' },
        description: {
          en: 'Repeatedly asking family "Are you sure I am fine?" or silently repeating phrases, prayers, or memories to cancel out anxiety.',
          ur: 'گھر والوں سے بار بار یقین دہانی مانگنا یا ذہن میں خاص الفاظ اور دعائیں دہرا کر خوف کو مٹانے کی کوشش کرنا۔'
        }
      },
      {
        title: { en: 'Time loss & daily distress', ur: 'وقت کا ضیاع اور روزمرہ زندگی متاثر' },
        description: {
          en: 'Rituals and avoidance take up more than one hour every day and interfere with school, work, relationships, and sleep.',
          ur: 'ان عادات میں روزانہ ایک گھنٹے سے زیادہ وقت لگنا اور تعلیم، ملازمت، رشتوں اور نیند کا بری طرح متاثر ہونا۔'
        }
      }
    ],
    stagesIntro: {
      en: 'OCD rarely appears overnight. Without treatment it often tightens slowly across three broad severity stages:',
      ur: 'او سی ڈی عموماً ایک دم شدید نہیں ہوتا بلکہ علاج نہ ہونے پر تین مراحل میں آہستہ آہستہ زندگی پر حاوی ہو سکتا ہے:'
    },
    stages: [
      {
        stageLabel: { en: 'Stage 1 — Mild (early)', ur: 'مرحلہ 1 — ابتدائی اور ہلکی شدت' },
        description: {
          en: 'Occasional intrusive doubts and checking rituals taking under one hour a day. The person still manages daily duties, and family may simply call them "too careful" or "fussy." Treatment is fastest at this stage.',
          ur: 'کبھی کبھار آنے والے وسوسے اور عادات جو دن میں ایک گھنٹے سے کم وقت لیتی ہیں۔ روزمرہ کام چلتے رہتے ہیں اور لوگ اسے محض احتیاط سمجھتے ہیں۔ اس مرحلے پر علاج سب سے آسان ہوتا ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 2 — Moderate', ur: 'مرحلہ 2 — درمیانی شدت' },
        description: {
          en: 'Rituals consume 1 to 3 hours daily. The person starts avoiding triggers, arrives late to school or office, experiences raw skin from washing, and feels constant mental exhaustion.',
          ur: 'وسوسے اور اعمال روزانہ 1 سے 3 گھنٹے کھا جاتے ہیں۔ مریض جگہوں سے کتراتا ہے، دفتر یا اسکول سے لیٹ ہوتا ہے اور مسلسل ذہنی تھکن محسوس کرتا ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 3 — Severe', ur: 'مرحلہ 3 — شدید مرحلہ' },
        description: {
          en: 'Obsessions feel nearly nonstop, taking over 3–8 hours daily. Normal work, prayers, leaving the house, or family life breaks down without structured psychiatric care and therapy.',
          ur: 'وسوسے تقریباً ہر وقت ذہن پر سوار رہتے ہیں اور دن کا بڑا حصہ ضائع ہو جاتا ہے۔ باقاعدہ ماہرِ نفسیات کے علاج کے بغیر گھریلو اور عملی زندگی مفلوج ہو سکتی ہے۔'
        }
      }
    ],
    causes: [
      {
        category: { en: 'Brain Circuitry & Serotonin', ur: 'دماغی سرکٹ اور کیمیائی توازن' },
        detail: {
          en: 'Overactive communication between the brain’s error-detection center (orbitofrontal cortex) and habit center (basal ganglia), alongside serotonin signaling differences, keeps the "something is wrong" alarm switched on.',
          ur: 'دماغ کے خوف اور عادت والے حصوں میں غیر معمولی سرگرمی اور سیروٹونن کیمیکل کا عدم توازن خطرے کا الارم مسلسل آن رکھتا ہے۔'
        }
      },
      {
        category: { en: 'Genetics & Family Tendency', ur: 'موروثی اور خاندانی رجحان' },
        detail: {
          en: 'Having a parent or sibling with OCD or an anxiety disorder increases vulnerability, though lifestyle and stress shape whether it develops.',
          ur: 'اگر خاندان میں کسی قریبی رشتے دار کو او سی ڈی یا اینگزائٹی ہو تو اس کا امکان بڑھ جاتا ہے، تاہم ماحول بھی اہم کردار ادا کرتا ہے۔'
        }
      },
      {
        category: { en: 'Stress, Trauma & Major Transitions', ur: 'شدید ذہنی دباؤ یا صدمہ' },
        detail: {
          en: 'Illness fears, childbirth, academic pressure, bereavement, or harsh childhood criticism can trigger dormant OCD patterns.',
          ur: 'بیماری کا خوف، زچگی کے بعد کا دباؤ، امتحانات، کسی پیارے کی وفات یا سخت تنقید اس کیفیت کو ابھار سکتی ہے۔'
        }
      }
    ],
    mythVsFact: {
      en: 'Myth vs Fact: OCD is NOT "liking a neat room" and intrusive religious/harm thoughts are NOT sins—medical guidelines confirm these are involuntary symptoms.',
      ur: 'حقیقت: او سی ڈی کا مطلب صرف صفائی پسند ہونا نہیں، اور نہ ہی غیر اختیاری مذہبی یا منفی وسوسے گناہ ہیں؛ یہ دماغی علامات ہیں جن کا علاج ممکن ہے۔'
    },
    treatment: {
      therapyTitle: {
        en: 'Exposure & Response Prevention (ERP) & CBT',
        ur: 'ای آر پی (ERP) اور سی بی ٹی (CBT) تھراپی'
      },
      therapyDetails: [
        {
          en: 'ERP is the gold-standard psychological therapy: a trained therapist helps the person face small triggers gradually while resisting the compulsion so the brain learns anxiety fades naturally.',
          ur: 'ای آر پی (Exposure & Response Prevention) دنیا بھر میں سب سے کامیاب علاج ہے جس میں ماہر کی نگرانی میں خوف کا سامنا کر کے بار بار عمل کرنے کی عادت آہستہ آہستہ چھوڑی جاتی ہے۔'
        },
        {
          en: 'Cognitive Behavioral Therapy (CBT) helps reframe catastrophic "what-if" thoughts into balanced, realistic thinking.',
          ur: 'سی بی ٹی (CBT) کے ذریعے خوفناک اور غیر حقیقی خدشات کو پرکھنے اور ذہن کو پرسکون رکھنے کی تربیت دی جاتی ہے۔'
        }
      ],
      medicationNote: {
        en: 'For moderate-to-severe OCD, qualified psychiatrists frequently prescribe SSRIs (Selective Serotonin Reuptake Inhibitors) tailored over 8–12 weeks. Never start, stop, or adjust doses without a psychiatrist.',
        ur: 'درمیانے یا شدید او سی ڈی میں ماہرِ نفسیات سیروٹونن متوازن کرنے والی محفوظ ادویات (SSRIs) تجویز کر سکتے ہیں۔ ڈاکٹر کے مشورے کے بغیر دوا ہرگز شروع یا بند نہ کریں۔'
      },
      homeSupportTips: [
        {
          en: 'Family members should stay loving and calm without participating in reassurance rituals ("yes I checked the lock 10 times").',
          ur: 'گھر والے پیار اور صبر سے کام لیں، لیکن بار بار تالے یا صفائی کی جھوٹی تسلی دینے کے چکر میں شریک نہ ہوں۔'
        },
        {
          en: 'Delay the urge by 5 minutes first—small pauses weaken compulsive habits week by week.',
          ur: 'فوراً عمل کرنے کے بجائے پہلے صرف 5 منٹ انتظار کرنے کی مشق کریں؛ چھوٹا وقفہ عادت کی طاقت توڑتا ہے۔'
        },
        {
          en: 'Protect regular sleep and cut back excess caffeine, which amplifies nervous restlessness.',
          ur: 'نیند پوری رکھیں اور چائے یا کافی کی زیادتی کم کریں کیونکہ کیفین بے چینی بڑھاتی ہے۔'
        }
      ],
      whenToSeekUrgentHelp: {
        en: 'Consult a psychiatrist promptly if rituals take over 1 hour daily, cause raw skin/infections, prevent leaving home, or cause feelings of hopelessness.',
        ur: 'اگر وسوسے روزانہ 1 گھنٹے سے زیادہ وقت لیں، جلد خراب ہو جائے، گھر سے نکلنا مشکل ہو یا شدید مایوسی طاری ہو تو فوراً ماہرِ نفسیات سے رجوع کریں۔'
      }
    }
  },
  {
    id: 'autism',
    shortName: {
      en: 'Autism (ASD)',
      ur: 'آٹزم (Autism)'
    },
    title: {
      en: 'Autism Spectrum Disorder (ASD)',
      ur: 'آٹزم اسپیکٹرم ڈس آرڈر (Autism)'
    },
    subtitle: {
      en: 'Neurodevelopmental differences in communication & sensory processing',
      ur: 'گفتگو، سماجی میل جول اور حسی ادراک کا مختلف دماغی انداز'
    },
    categoryLabel: {
      en: 'Neurodevelopmental Profile',
      ur: 'نشوونما سے متعلق کیفیت'
    },
    cardSummary: {
      en: 'A lifelong neurodevelopmental difference affecting how a person communicates, connects socially, and experiences sound, light, and routines. Early speech, occupational, and family support builds strong independence.',
      ur: 'یہ پیدائشی دماغی فرق ہے جو بچے یا فرد کے بولنے، سماجی میل جول اور آواز و روشنی محسوس کرنے کے انداز کو متاثر کرتا ہے۔ بروقت اسپیچ اور آکوپیشنل تھراپی سے بہترین بہتری آتی ہے۔'
    },
    quickFacts: [
      { en: '1 in ~100 children globally', ur: 'دنیا بھر میں تقریباً ہر 100 میں سے 1 بچہ' },
      { en: 'Early support transforms outcomes', ur: 'ابتدائی تھراپی سے شاندار بہتری' },
      { en: 'A spectrum of unique strengths', ur: 'ہر فرد کی منفرد صلاحیتیں' }
    ],
    whatIsLead: {
      en: 'Autism Spectrum Disorder (ASD) is a neurodevelopmental condition present from early childhood that shapes how the brain processes social cues, language, sensory input, and focused interests.',
      ur: 'آٹزم اسپیکٹرم ڈس آرڈر (ASD) بچپن ہی سے موجود ایک اعصابی و نشوونما کی کیفیت ہے جس میں دماغ سماجی اشاروں، زبان، آوازوں اور معمولات کو مختلف انداز میں سمجھتا ہے۔'
    },
    whatIsBody: {
      en: 'The word "spectrum" means no two autistic people are identical. Some children speak later or use non-verbal gestures and assistive communication, while others speak fluently yet find eye contact, sarcasm, or noisy crowds exhausting. Many autistic individuals possess remarkable memory, honesty, visual focus, and deep skill in specific subjects. Autism is NOT a behavioral failure or caused by parenting; supportive environments allow autistic children and adults to thrive.',
      ur: 'اسپیکٹرم کا مطلب ہے کہ ہر متاثرہ فرد مختلف ہوتا ہے۔ کچھ بچے دیر سے بولتے ہیں یا اشاروں سے بات سمجھاتے ہیں، جبکہ کچھ روانی سے بولتے ہیں لیکن آنکھ ملا کر بات کرنا یا شور والی جگہوں پر بیٹھنا ان کے لیے مشکل ہوتا ہے۔ بہت سے آٹسٹک افراد میں حیرت انگیز یادداشت، سچائی اور خاص مضامین میں گہری مہارت پائی جاتی ہے۔'
    },
    cycleTitle: {
      en: 'The Sensory & Overload Cycle — Why Meltdowns Happen',
      ur: 'حسی دباؤ (Sensory Overload) کا چکر — جھنجھلاہٹ کیوں ہوتی ہے'
    },
    cycleSubtitle: {
      en: 'Meltdowns are brain overload responses to loud sounds, bright lights, or sudden routine changes—not "bad behavior."',
      ur: 'بچے کا رونا یا چیخنا بدتمیزی نہیں بلکہ تیز آواز، روشنی یا اچانک تبدیلی سے دماغ کے تھک جانے کا ردعمل ہے۔'
    },
    cycleSteps: [
      { en: 'Sensory trigger', ur: 'تیز آواز یا تبدیلی' },
      { en: 'Brain overload', ur: 'دماغ پر دباؤ' },
      { en: 'Rising stress', ur: 'بے چینی میں اضافہ' },
      { en: 'Meltdown / Shutdown', ur: 'رونا یا بالکل خاموشی' },
      { en: 'Quiet space', ur: 'پرسکون ماحول' },
      { en: 'Calm recovery', ur: 'دوبارہ بحالی' }
    ],
    symptoms: [
      {
        title: { en: 'Delayed speech or unique talking style', ur: 'بولنے میں تاخیر یا منفرد انداز' },
        description: {
          en: 'Late first words, repeating heard phrases (echolalia), or preferring gestures and picture cards over spoken sentences.',
          ur: 'دیر سے بولنا شروع کرنا، سنے ہوئے جملے دہرانا یا الفاظ کے بجائے ہاتھ پکڑ کر اشاروں سے بات سمجھانا۔'
        }
      },
      {
        title: { en: 'Different social & eye contact cues', ur: 'آنکھ نہ ملانا اور سماجی فاصلہ' },
        description: {
          en: 'Avoiding direct eye contact, preferring solo play alongside peers, or not responding when their name is called.',
          ur: 'آنکھوں میں آنکھیں ڈال کر بات نہ کرنا، نام پکارنے پر توجہ نہ دینا یا دوسرے بچوں کے بجائے اکیلے کھیلنا۔'
        }
      },
      {
        title: { en: 'Strong preference for routine', ur: 'معمولات میں سختی اور تبدیلی پر الجھن' },
        description: {
          en: 'Feeling deeply upset if a daily route, meal plate, or bedtime routine changes unexpectedly.',
          ur: 'روزمرہ کے راستے، برتن یا سونے کے وقت میں ذرا سی تبدیلی پر شدید بے چین ہو جانا۔'
        }
      },
      {
        title: { en: 'Sensory sensitivity', ur: 'آواز، روشنی یا کپڑوں سے حساسیت' },
        description: {
          en: 'Covering ears for blender/traffic noise, disliking itchy shirt tags, or seeking soothing movement like rocking or spinning.',
          ur: 'میکسر یا ٹریفک کے شور پر کان بند کر لینا، خاص کپڑے یا کھانے کی بناوٹ پسند نہ کرنا، یا جھولنا۔'
        }
      },
      {
        title: { en: 'Focused, deep special interests', ur: 'کسی ایک چیز میں گہری دلچسپی' },
        description: {
          en: 'Lining up toy cars precisely, memorizing timetables/maps, or talking passionately for hours about trains, space, or numbers.',
          ur: 'کھلونوں کو ایک قطار میں لگانا یا نمبرز، نقشوں، گاڑیوں یا کسی ایک موضوع پر غیر معمولی مہارت اور لگن رکھنا۔'
        }
      },
      {
        title: { en: 'Self-regulating movements (Stimming)', ur: 'ہاتھ ہلانا یا خود کو پرسکون کرنا' },
        description: {
          en: 'Hand-flapping, tiptoe walking, or humming when excited or stressed—natural ways the nervous system balances itself.',
          ur: 'خوشی یا گھبراہٹ میں ہاتھ پھڑپھڑانا، پنجوں کے بل چلنا یا گنگنانا—یہ اعصابی نظام کو متوازن رکھنے کا قدرتی طریقہ ہے۔'
        }
      }
    ],
    stagesIntro: {
      en: 'Autism is not a progressive illness that worsens like an infection; doctors describe three support levels based on how much daily assistance helps the person thrive:',
      ur: 'آٹزم کوئی بڑھنے والی بیماری نہیں بلکہ اس کی تین سطحیں اس بنیاد پر طے کی جاتی ہیں کہ فرد کو روزمرہ کاموں میں کتنی مدد درکار ہے:'
    },
    stages: [
      {
        stageLabel: { en: 'Level 1 — Mild Support Needed', ur: 'سطح 1 — ہلکی مدد درکار' },
        description: {
          en: 'The individual speaks in full sentences and learns independently, yet struggles with subtle social rules, small talk, sensory crowds, or sudden schedule changes.',
          ur: 'فرد مکمل جملوں میں بات کرتا ہے اور پڑھ لکھ سکتا ہے، لیکن سماجی اشارے سمجھنے، نئے لوگوں سے گھلنے ملنے یا اچانک تبدیلی میں مشکل پیش آتی ہے۔'
        }
      },
      {
        stageLabel: { en: 'Level 2 — Substantial Support Needed', ur: 'سطح 2 — درمیانی اور باقاعدہ مدد' },
        description: {
          en: 'Clear communication delays, noticeable repetitive habits, and sensory overwhelm require structured school accommodations, speech therapy, and occupational therapy.',
          ur: 'گفتگو اور سماجی میل جول میں واضح دقت ہوتی ہے؛ بچے کو باقاعدہ اسپیچ تھراپی، آکوپیشنل تھراپی اور اسکول میں خصوصی توجہ کی ضرورت ہوتی ہے۔'
        }
      },
      {
        stageLabel: { en: 'Level 3 — Very Substantial Support Needed', ur: 'سطح 3 — مکمل اور خصوصی نگہداشت' },
        description: {
          en: 'Minimal verbal speech or severe sensory distress makes daily transitions very challenging; dedicated one-on-one behavioral, sensory, and communication aids provide safety and growth.',
          ur: 'بول چال بہت محدود ہوتی ہے اور حسی دباؤ زیادہ ہوتا ہے؛ مستقل نگہداشت، اشاراتی زبان یا کارڈز اور خصوصی تربیتی پروگرام زندگی آسان بناتے ہیں۔'
        }
      }
    ],
    causes: [
      {
        category: { en: 'Genetic Blueprint', ur: 'جینیاتی اور پیدائشی عوامل' },
        detail: {
          en: 'Hundreds of natural genetic variations guide how brain synapses connect before birth; autism often runs softly within families.',
          ur: 'پیدائش سے قبل دماغ کے عصبی رابطے بننے کے دوران قدرتی جینیاتی فرق سب سے بڑا سائنسی سبب مانا جاتا ہے۔'
        }
      },
      {
        category: { en: 'Early Brain Wiring Differences', ur: 'ابتدائی دماغی ساخت کا فرق' },
        detail: {
          en: 'Neuroimaging shows autistic brains process sensory details deeply while coordinating social-communication networks differently.',
          ur: 'تحقیق سے ثابت ہے کہ آٹسٹک دماغ آوازوں اور مناظر کی باریکیوں کو عام دماغ کے مقابلے میں زیادہ گہرائی سے محسوس کرتا ہے۔'
        }
      },
      {
        category: { en: 'Prenatal Developmental Factors', ur: 'پیدائش سے پہلے کے طبی عوامل' },
        detail: {
          en: 'Very premature birth, extremely low birth weight, or advanced parental age can slightly raise likelihood alongside genetics.',
          ur: 'وقت سے بہت پہلے پیدائش یا پیدائشی پیچیدگیاں جینیاتی عوامل کے ساتھ مل کر امکان بڑھا سکتی ہیں۔'
        }
      }
    ],
    mythVsFact: {
      en: 'Myth vs Fact: Childhood vaccines, screen time, or "cold parenting" do NOT cause autism—WHO confirms autism is neurodevelopmental and never a parent’s fault.',
      ur: 'حقیقت: بچوں کے حفاظتی ٹیکے (Vaccines)، موبائل اسکرین یا والدین کا رویہ آٹزم کی وجہ نہیں ہیں؛ عالمی ادارہ صحت کے مطابق یہ پیدائشی اعصابی فرق ہے۔'
    },
    treatment: {
      therapyTitle: {
        en: 'Early Developmental, Speech & Occupational Therapy',
        ur: 'اسپیچ، آکوپیشنل اور بیہیویئر تھراپی'
      },
      therapyDetails: [
        {
          en: 'Speech-Language Therapy & Picture Exchange (PECS) build expressive communication—both spoken words and visual aids.',
          ur: 'اسپیچ تھراپی اور تصویری کارڈز (PECS) بچے کو اپنی ضرورت بیان کرنے اور بات چیت سیکھنے میں مدد دیتے ہیں۔'
        },
        {
          en: 'Occupational & Sensory Integration Therapy improves fine motor skills (holding pencils, buttoning shirts) and calms sensory overload.',
          ur: 'آکوپیشنل تھراپی ہاتھوں کی مہارت (لکھنا، کپڑے پہننا) بہتر بناتی ہے اور شور یا روشنی کی حساسیت کو متوازن کرتی ہے۔'
        }
      ],
      medicationNote: {
        en: 'There is no "pill that cures autism," and none is needed for core traits. Pediatric neurologists or psychiatrists may occasionally prescribe safe medications only for severe sleep issues, intense anxiety, or co-occurring ADHD.',
        ur: 'آٹزم کی کوئی مخصوص گولی نہیں ہوتی کیونکہ یہ بیماری نہیں ہے۔ البتہ شدید نیند کی کمی، چڑچڑاپن یا ساتھ موجود ADHD کے لیے ماہر ڈاکٹر مخصوص دوا تجویز کر سکتا ہے۔'
      },
      homeSupportTips: [
        {
          en: 'Use visual daily schedules (picture charts) so your child knows what comes next without surprise stress.',
          ur: 'گھر میں تصویری ٹائم ٹیبل لگائیں تاکہ بچے کو معلوم ہو کہ اگلا کام کیا ہے اور اچانک تبدیلی سے پریشانی نہ ہو۔'
        },
        {
          en: 'Give clear, short instructions one step at a time and offer a calm corner with soft lighting during loud gatherings.',
          ur: 'ایک وقت میں ایک سادہ بات کہیں اور شادی یا مہمانوں کے شور میں بچے کے لیے ایک پرسکون کمرہ یا ہیڈفون مہیا رکھیں۔'
        },
        {
          en: 'Celebrate their strengths—join in their favorite interest to build trust and warm connection.',
          ur: 'بچے کی خامیوں کے بجائے اس کی دلچسپیوں میں شامل ہو کر کھیلیں، اس سے اعتماد اور تعلق مضبوط ہوتا ہے۔'
        }
      ],
      whenToSeekUrgentHelp: {
        en: 'Consult a developmental pediatrician early if a child has no babbling by 12 months, no single words by 16 months, avoids eye contact, or loses previously learned words.',
        ur: 'اگر بچہ 12 ماہ تک آوازیں نہ نکالے، 16 ماہ تک ایک لفظ نہ بولے، آنکھ نہ ملائے یا سیکھے ہوئے الفاظ بھول جائے تو فوراً چائلڈ اسپیشلسٹ سے معائنہ کروائیں۔'
      }
    }
  },
  {
    id: 'adhd',
    shortName: {
      en: 'ADHD',
      ur: 'اے ڈی ایچ ڈی (ADHD)'
    },
    title: {
      en: 'Attention-Deficit/Hyperactivity Disorder (ADHD)',
      ur: 'توجہ کی کمی اور بے چینی کا عارضہ (ADHD)'
    },
    subtitle: {
      en: 'Executive function, focus & impulse regulation',
      ur: 'توجہ برقرار رکھنے، وقت کے انتظام اور جلد بازی پر قابو کی دشواری'
    },
    categoryLabel: {
      en: 'Focus & Impulse Regulation',
      ur: 'توجہ اور توانائی کا نظام'
    },
    cardSummary: {
      en: 'An executive-function condition affecting attention control, time management, restlessness, and impulsive decisions in both children and adults. Behavioral structure, coaching, and medical care unlock lasting focus.',
      ur: 'یہ دماغ کے اس نظام کا عارضہ ہے جو توجہ مرکوز رکھنے، وقت کی پابندی اور جلد بازی پر قابو پانے کا کام کرتا ہے۔ یہ بچوں اور بڑوں دونوں میں ہوتا ہے اور درست علاج سے مکمل سنبھالا جا سکتا ہے۔'
    },
    quickFacts: [
      { en: 'Affects ~5% of children, ~3% adults', ur: 'تقریباً 5% بچوں اور 3% بڑوں میں موجود' },
      { en: 'Not laziness or low intelligence', ur: 'سستی یا کم عقلی نہیں' },
      { en: 'Structured support works', ur: 'منظم طریقہ علاج نہایت کامیاب' }
    ],
    whatIsLead: {
      en: 'ADHD is a neurodevelopmental difference in the brain’s self-management system ("executive function"), making it hard to sustain attention on routine tasks, organize steps, or pause before acting.',
      ur: 'اے ڈی ایچ ڈی (ADHD) دماغ کے انتظامی نظام کا ایک اعصابی فرق ہے جس کی وجہ سے معمول کے کاموں پر توجہ ٹکانا، ترتیب بنانا یا سوچ سمجھ کر فوری قدم روکنا مشکل ہو جاتا ہے۔'
    },
    whatIsBody: {
      en: 'People with ADHD do not lack attention—their brain actually craves stimulation, so they may "hyperfocus" for hours on exciting hobbies while struggling to finish a 10-minute homework page or bill payment. It appears in three ways: mainly inattentive (often missed in girls and quiet students), mainly hyperactive-impulsive, or combined. With understanding, practical timers, and proper treatment, individuals with ADHD excel creatively and professionally.',
      ur: 'اے ڈی ایچ ڈی والے افراد میں توجہ کی کمی نہیں بلکہ توجہ کو قابو میں رکھنے کی دشواری ہوتی ہے؛ وہ اپنی پسند کے کام پر گھنٹوں مگن (Hyperfocus) رہ سکتے ہیں لیکن بورنگ کام 5 منٹ میں چھوڑ دیتے ہیں۔ خاموش رہنے والے بچوں اور لڑکیوں میں اکثر اس کی تشخیص دیر سے ہوتی ہے۔ درست رہنمائی سے یہ افراد غیر معمولی تخلیقی صلاحیتیں دکھاتے ہیں۔'
    },
    cycleTitle: {
      en: 'The ADHD Overwhelm Cycle — Why Tasks Pile Up',
      ur: 'اے ڈی ایچ ڈی کا چکر — کام کیوں ادھورے رہ جاتے ہیں'
    },
    cycleSubtitle: {
      en: 'Low dopamine on routine tasks delays starting until last-minute urgency takes over.',
      ur: 'عام کاموں میں دماغی تحریک کی کمی کام کو ٹالتی رہتی ہے یہاں تک کہ آخری وقت کا دباؤ آن پہنچے۔'
    },
    cycleSteps: [
      { en: 'Large task', ur: 'بڑا یا بوجھل کام' },
      { en: 'Brain overwhelm', ur: 'ذہنی الجھن' },
      { en: 'Distraction / Delay', ur: 'توجہ بھٹکنا / ٹالنا' },
      { en: 'Deadline panic', ur: 'آخری وقت کا دباؤ' },
      { en: 'Guilt & burnout', ur: 'پچھتاوا اور تھکن' },
      { en: 'Cycle repeats', ur: 'عادت دوبارہ دہرانا' }
    ],
    symptoms: [
      {
        title: { en: 'Easily distracted or forgetful', ur: 'توجہ جلدی ہٹ جانا اور بھول جانا' },
        description: {
          en: 'Starting three tasks and finishing none, losing keys/notebooks, or zoning out mid-conversation even when trying to listen.',
          ur: 'ایک ساتھ کئی کام شروع کر کے ادھورے چھوڑ دینا، چابیاں یا کاپیاں کھو دینا یا بات سنتے سنتے خیالوں میں کھو جانا۔'
        }
      },
      {
        title: { en: 'Time blindness & procrastination', ur: 'وقت کا اندازہ نہ رہنا اور ٹال مٹول' },
        description: {
          en: 'Underestimating how long chores take, struggling to start routine tasks until the very last hour, and feeling overwhelmed by clutter.',
          ur: 'کام کے وقت کا غلط اندازہ لگانا، آسان کاموں کو آخری لمحے تک ٹالنا اور بکھری ہوئی چیزیں سمیٹنے میں الجھن محسوس کرنا۔'
        }
      },
      {
        title: { en: 'Physical restlessness or fidgeting', ur: 'جسمانی بے قراری اور ٹک کر نہ بیٹھنا' },
        description: {
          en: 'Tapping feet, squirming in a classroom seat, or feeling like an internal motor is always running in adults.',
          ur: 'کرسی پر بیٹھے ہوئے پیر ہلاتے رہنا، بار بار اٹھ کر گھومنا یا بڑوں میں اندرونی بے چینی محسوس ہونا۔'
        }
      },
      {
        title: { en: 'Impulsive speaking or choices', ur: 'بغیر سوچے بولنا یا جلد بازی' },
        description: {
          en: 'Blurting out answers before the question finishes, interrupting friends, impulse spending, or taking sudden risks.',
          ur: 'سوال پورا ہونے سے پہلے جواب بول دینا، دوسروں کی بات کاٹنا یا نتیجہ سوچے بغیر فوری فیصلہ کر لینا۔'
        }
      },
      {
        title: { en: 'Emotional sensitivity & quick frustration', ur: 'جذباتی حساسیت اور جلدی جھنجھلاہٹ' },
        description: {
          en: 'Mood swings, sharp frustration at minor delays, or intense hurt from perceived criticism.',
          ur: 'چھوٹی سی ناکامی یا انتظار پر جلدی غصہ آ جانا، یا ذرا سی تنقید پر گہرا دل برداشتہ ہو جانا۔'
        }
      },
      {
        title: { en: 'Hyperfocus on exciting interests', ur: 'پسندیدہ کاموں میں بے حد مگن ہو جانا' },
        description: {
          en: 'Becoming so absorbed in gaming, art, or coding that meals and sleep are forgotten, confusing parents who think "they focus fine!"',
          ur: 'کھیل، موبائل یا کسی دلچسپ کام میں اس قدر ڈوب جانا کہ کھانے اور نیند کا ہوش نہ رہے۔'
        }
      }
    ],
    stagesIntro: {
      en: 'ADHD challenges shift across life stages as responsibilities grow from school desks to adult careers:',
      ur: 'عمر اور ذمہ داریوں میں اضافے کے ساتھ اے ڈی ایچ ڈی کی علامات مختلف انداز میں سامنے آتی ہیں:'
    },
    stages: [
      {
        stageLabel: { en: 'Stage 1 — Early Childhood (Ages 4–11)', ur: 'مرحلہ 1 — بچپن (4 سے 11 سال)' },
        description: {
          en: 'Often noticed first at school: incomplete classwork, daydreaming, climbing furniture, forgetting pencils daily, and needing repeated gentle reminders.',
          ur: 'اسکول میں کاپی ادھوری چھوڑنا، چیزیں روز گم کرنا، کلاس میں ٹک کر نہ بیٹھنا اور بار بار توجہ دلانے کی ضرورت پڑنا۔'
        }
      },
      {
        stageLabel: { en: 'Stage 2 — Teen & University Years', ur: 'مرحلہ 2 — نوجوانی اور کالج کا دور' },
        description: {
          en: 'Physical hyperactivity often turns into inner restlessness; exam cramming, missed deadlines, sleep inversion, and self-criticism become noticeable.',
          ur: 'جسمانی بھاگ دوڑ کم ہو کر اندرونی بے چینی بن جاتی ہے؛ امتحانات کی تیاری آخری رات تک لٹکنا، نیند بگڑنا اور خود پر تنقید بڑھ جاتی ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 3 — Untreated Adult Burnout', ur: 'مرحلہ 3 — بالغ عمر اور ذہنی تھکن' },
        description: {
          en: 'Juggling jobs, finances, and family can trigger chronic anxiety, job switching, or relationship strain until proper evaluation brings clarity and relief.',
          ur: 'ملازمت، گھریلو حساب کتاب اور ذمہ داریاں نبھانے میں مسلسل مشکلات سے شدید ذہنی تھکن یا ڈپریشن ہو سکتا ہے، جو تشخیص کے بعد سنبھل جاتا ہے۔'
        }
      }
    ],
    causes: [
      {
        category: { en: 'Dopamine & Norepinephrine Regulation', ur: 'ڈوپامین اور توجہ والے کیمیکلز' },
        detail: {
          en: 'Brain imaging shows slight maturation delays in the prefrontal cortex (planning center) and lower baseline dopamine signaling for low-interest tasks.',
          ur: 'دماغ کے اگلے حصے (Prefrontal Cortex) میں ڈوپامین کی ترسیل کا فرق منصوبہ بندی اور توجہ روکنے کی صلاحیت کو متاثر کرتا ہے۔'
        }
      },
      {
        category: { en: 'Strong Heritability', ur: 'موروثی انتقال' },
        detail: {
          en: 'ADHD is one of the most genetic conditions—around 70–80% of risk comes from inherited genes; often a parent discovers they have it when their child is evaluated.',
          ur: 'اے ڈی ایچ ڈی کا تقریباً 70 سے 80 فیصد تعلق وراثتی جینز سے ہوتا ہے؛ اکثر بچے کے معائنے پر والدین کو اپنی بچپن کی علامات بھی سمجھ آ جاتی ہیں۔'
        }
      },
      {
        category: { en: 'Early Neurological Stressors', ur: 'پیدائشی یا ابتدائی ماحولیاتی اثرات' },
        detail: {
          en: 'Premature birth, low birth weight, prenatal smoke exposure, or early childhood lead exposure can contribute.',
          ur: 'قبل از وقت پیدائش، پیدائشی وزن میں کمی یا سیسے (Lead) اور دھوئیں کے اثرات علامات میں اضافہ کر سکتے ہیں۔'
        }
      }
    ],
    mythVsFact: {
      en: 'Myth vs Fact: ADHD is NOT caused by eating sugar or strictness lacking at home—discipline punishments worsen shame, whereas structured routines build real skill.',
      ur: 'حقیقت: میٹھا کھانے یا ماں باپ کے لاڈ پیار سے اے ڈی ایچ ڈی نہیں ہوتا؛ ڈانٹ ڈپٹ کے بجائے منظم ٹائم ٹیبل اور علاج بچے کو کامیاب بناتا ہے۔'
    },
    treatment: {
      therapyTitle: {
        en: 'Behavioral Therapy, Parent Training & Executive Coaching',
        ur: 'بیہیویئر تھراپی، پیرنٹ ٹریننگ اور ٹائم مینجمنٹ'
      },
      therapyDetails: [
        {
          en: 'For children under 6, Parent Behavior Management Training is first-line—teaching calm, immediate rewards and short visual steps.',
          ur: 'چھوٹے بچوں میں والدین کی تربیت سب سے پہلا علاج ہے، جس میں سادہ ہدایات اور چھوٹی کامیابیوں پر حوصلہ افزائی سکھائی جاتی ہے۔'
        },
        {
          en: 'For teens and adults, CBT for ADHD develops external checklists, Pomodoro focus blocks, and emotional pause habits.',
          ur: 'بڑوں کے لیے سی بی ٹی تھراپی میں 15-20 منٹ کے فوکس ٹائمر، چیک لسٹ اور کام کو چھوٹے حصوں میں بانٹنے کی عملی مشق کروائی جاتی ہے۔'
        }
      ],
      medicationNote: {
        en: 'Safe, doctor-monitored stimulant or non-stimulant medications prescribed by a psychiatrist or pediatric neurologist normalize dopamine focus pathways for 70–80% of patients when needed.',
        ur: 'ضرورت پڑنے پر ماہرِ نفسیات یا چائلڈ نیورولوجسٹ محفوظ ادویات تجویز کرتے ہیں جو 70 سے 80 فیصد مریضوں میں توجہ بہتر کر دیتی ہیں۔ بغیر ڈاکٹر کے مشورے دوا نہ لیں۔'
      },
      homeSupportTips: [
        {
          en: 'Break homework or office projects into 15-minute visible chunks with a kitchen timer and a 5-minute movement break.',
          ur: 'بڑے کام کو 15 منٹ کے چھوٹے حصوں میں بانٹیں، ٹائمر لگائیں اور ہر حصے کے بعد 5 منٹ ہلکی چہل قدمی کریں۔'
        },
        {
          en: 'Keep keys, schoolbags, and medicines in one fixed "launch pad" basket right next to the front door.',
          ur: 'چابیاں، اسکول بیگ اور ضروری چیزیں رکھنے کے لیے دروازے کے پاس ایک مستقل جگہ یا باسکٹ مقرر کریں۔'
        },
        {
          en: 'Daily physical play or brisk exercise for 30 minutes naturally boosts dopamine and improves sleep.',
          ur: 'روزانہ 30 منٹ کی کھیل کود یا تیز چہل قدمی قدرتی طور پر توجہ بڑھاتی اور نیند بہتر کرتی ہے۔'
        }
      ],
      whenToSeekUrgentHelp: {
        en: 'Seek a specialist evaluation if attention or impulsivity causes failing grades, frequent accidents, severe anger, or low self-esteem lasting over 6 months.',
        ur: 'اگر 6 ماہ سے زیادہ عرصے تک توجہ کی کمی سے پڑھائی، نوکری، گھریلو سکون یا خود اعتمادی بری طرح متاثر ہو رہی ہو تو ماہر سے مشورہ کریں۔'
      }
    }
  },
  {
    id: 'schizophrenia',
    shortName: {
      en: 'Schizophrenia',
      ur: 'شیزوفرینیا (Schizophrenia)'
    },
    title: {
      en: 'Schizophrenia',
      ur: 'شیزوفرینیا (Schizophrenia)'
    },
    subtitle: {
      en: 'Distorted perception, beliefs & thought clarity',
      ur: 'ادراک، خیالات اور حقیقت کے احساس میں خلل کا طبی عارضہ'
    },
    categoryLabel: {
      en: 'Psychotic Spectrum Disorder',
      ur: 'شدید دماغی و ادراکی عارضہ'
    },
    cardSummary: {
      en: 'A serious but treatable brain illness that blurs what is real and unreal, causing voices, false suspicions, or confused speech. Consistent psychiatric medicine and compassionate family care help patients rebuild stability.',
      ur: 'یہ ایک سنجیدہ مگر قابلِ علاج دماغی مرض ہے جس میں حقیقت اور وہم کا فرق دھندلا جاتا ہے اور غیر موجود آوازیں یا بے بنیاد شک پیدا ہو سکتے ہیں۔ باقاعدہ دوا اور خاندان کے تعاون سے مریض نارمل زندگی گزار سکتا ہے۔'
    },
    quickFacts: [
      { en: 'Affects ~1 in 300 people', ur: 'دنیا میں تقریباً 300 میں سے 1 فرد' },
      { en: 'Medical brain condition', ur: 'مکمل طبی اور دماغی مرض' },
      { en: 'Early treatment prevents relapse', ur: 'بروقت علاج سے دورے رک جاتے ہیں' }
    ],
    whatIsLead: {
      en: 'Schizophrenia is a chronic, treatable brain disorder that changes how a person perceives reality, organizes thoughts, expresses emotions, and relates to others.',
      ur: 'شیزوفرینیا ایک طویل مدتی مگر قابلِ علاج دماغی عارضہ ہے جو فرد کے حقیقت کو سمجھنے، سوچنے، بولنے اور جذبات کے اظہار کے نظام کو متاثر کرتا ہے۔'
    },
    whatIsBody: {
      en: 'Contrary to popular myths, schizophrenia does NOT mean "split personality" and patients are rarely violent—they are far more likely to feel frightened or withdraw from others. During active episodes, the brain misprocesses sensory signals, creating hallucinations (hearing voices when nobody is speaking) or delusions (unshakeable false beliefs, like feeling watched or harmed). With continuous antipsychotic medicine and family support, many patients live stable, meaningful lives.',
      ur: 'عام غلط فہمی کے برعکس اس کا مطلب "دوہری شخصیت" نہیں ہوتا اور نہ ہی مریض عموماً پرتشدد ہوتے ہیں، بلکہ وہ خود خوف اور الجھن کا شکار رہتے ہیں۔ بیماری کی شدت میں دماغ آوازیں سن سکتا ہے (Hallucinations) یا کسی سازش کا پختہ مگر غلط یقین (Delusions) کر لیتا ہے۔ جدید ادویات کے باقاعدہ استعمال سے علامات پر مکمل قابو پایا جا سکتا ہے۔'
    },
    cycleTitle: {
      en: 'The Relapse & Recovery Cycle — Why Continuity Matters',
      ur: 'بیماری لوٹنے اور سنبھلنے کا چکر — مسلسل علاج کیوں ضروری ہے'
    },
    cycleSubtitle: {
      en: 'Stopping medicines as soon as symptoms fade is the #1 reason episodes return; steady care breaks the cycle.',
      ur: 'طبیعت بہتر ہوتے ہی دوا چھوڑ دینا مرض کے دوبارہ لوٹ آنے کی سب سے بڑی وجہ ہے؛ باقاعدہ علاج اس چکر کو توڑتا ہے۔'
    },
    cycleSteps: [
      { en: 'Stress / Missed meds', ur: 'دوا چھوڑنا یا ذہنی دباؤ' },
      { en: 'Sleep drops', ur: 'نیند کا بگڑنا' },
      { en: 'Suspicion grows', ur: 'شک اور خوف بڑھنا' },
      { en: 'Voices / Delusions', ur: 'آوازیں یا وہم' },
      { en: 'Psychiatric care', ur: 'ڈاکٹر اور دوا کی بحالی' },
      { en: 'Stable recovery', ur: 'پرسکون اور مستحکم زندگی' }
    ],
    symptoms: [
      {
        title: { en: 'Hallucinations (hearing voices)', ur: 'غیر موجود آوازیں سننا یا مناظر دیکھنا' },
        description: {
          en: 'Hearing voices commenting, arguing, or commanding clearly when no one is in the room—experienced as completely real to the patient.',
          ur: 'تنہائی میں واضح آوازیں سنائی دینا جو باتیں کر رہی ہوں یا حکم دے رہی ہوں؛ مریض کو یہ بالکل حقیقی لگتی ہیں۔'
        }
      },
      {
        title: { en: 'Fixed false beliefs (Delusions)', ur: 'بے بنیاد شک یا غلط یقین (وہم)' },
        description: {
          en: 'Believing cameras are tracking them, food is poisoned, or strangers on TV are sending secret messages despite clear proof otherwise.',
          ur: 'ثبوت نہ ہونے کے باوجود پختہ یقین کر لینا کہ کوئی تعاقب کر رہا ہے، کھانے میں کچھ ملایا گیا ہے یا کوئی جادو ٹونا کر رہا ہے۔'
        }
      },
      {
        title: { en: 'Disorganized speech & thoughts', ur: 'بے ربط گفتگو اور الجھے خیالات' },
        description: {
          en: 'Jumping suddenly between unrelated topics, speaking in fragmented sentences, or struggling to answer simple questions clearly.',
          ur: 'بات کرتے ہوئے اچانک موضوع بدل دینا، جملوں کا آپس میں ربط نہ رہنا یا سادہ سوال کا واضح جواب نہ دے پانا۔'
        }
      },
      {
        title: { en: 'Social withdrawal & low drive', ur: 'تنہائی پسندی اور دلچسپی ختم ہونا' },
        description: {
          en: 'Locking oneself in a room, neglecting showering or daily hygiene, and losing motivation for work, study, or hobbies.',
          ur: 'خود کو کمرے میں بند کر لینا، نہانے دھونے یا صاف ستھرا رہنے میں دلچسپی ختم ہو جانا اور ہر کام سے کنارہ کشی۔'
        }
      },
      {
        title: { en: 'Blunted facial emotion', ur: 'جذبات کا اظہار کم ہو جانا' },
        description: {
          en: 'Speaking in a flat tone with little facial expression or seeming disconnected even during happy or sad family events.',
          ur: 'آواز کا بے تاثر ہو جانا اور خوشی یا غم کے موقع پر بھی چہرے پر کوئی جذباتی تاثر نظر نہ آنا۔'
        }
      },
      {
        title: { en: 'Memory & attention difficulties', ur: 'یادداشت اور توجہ کی کمزوری' },
        description: {
          en: 'Trouble concentrating on reading, following multi-step instructions, or making everyday practical decisions.',
          ur: 'پڑھنے، لمبی ہدایات یاد رکھنے یا روزمرہ کے سادہ فیصلے کرنے میں واضح دشواری محسوس ہونا۔'
        }
      }
    ],
    stagesIntro: {
      en: 'Schizophrenia typically unfolds across three phases; recognizing early warning signs helps start treatment before a full crisis:',
      ur: 'شیزوفرینیا عموماً تین مراحل سے گزرتا ہے؛ ابتدائی علامات کی پہچان بڑے بحران سے پہلے علاج شروع کرنے میں مدد دیتی ہے:'
    },
    stages: [
      {
        stageLabel: { en: 'Stage 1 — Prodromal (Early Warning Phase)', ur: 'مرحلہ 1 — ابتدائی علامات کا دور' },
        description: {
          en: 'Months of quiet changes: slipping grades, sleepless nights, unusual irritability, pulling away from friends, and vague suspicious thoughts.',
          ur: 'تعلیمی یا دفتری کارکردگی گرنا، راتوں کو جاگنا، بلاوجہ چڑچڑاپن، دوستوں سے دوری اور ہلکے سے عجیب خیالات آنا۔'
        }
      },
      {
        stageLabel: { en: 'Stage 2 — Active (Acute Phase)', ur: 'مرحلہ 2 — شدید اور فعال مرحلہ' },
        description: {
          en: 'Clear hallucinations, strong delusions, or confused speech emerge. Prompt psychiatric treatment—and sometimes brief hospital care—is vital to stabilize safely.',
          ur: 'واضح آوازیں سنائی دینا، پختہ شک و شبہات اور بے ربط باتیں سامنے آنا۔ اس مرحلے پر فوری ماہرِ نفسیات کا علاج اور ضرورت پڑنے پر ہسپتال میں داخلہ ضروری ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 3 — Residual & Recovery Maintenance', ur: 'مرحلہ 3 — بحالی اور استحکام کا مرحلہ' },
        description: {
          en: 'Voices and delusions quiet down with medication; therapy and supportive routines help rebuild sleep, hygiene, and steady work or family roles.',
          ur: 'ادویات سے آوازیں اور وہم ختم یا کم ہو جاتے ہیں؛ تھراپی اور خاندان کی مدد سے مریض دوبارہ روزمرہ معمولات اور ذمہ داریاں سنبھالتا ہے۔'
        }
      }
    ],
    causes: [
      {
        category: { en: 'Brain Neurotransmitters (Dopamine & Glutamate)', ur: 'دماغی کیمیکلز کا عدم توازن' },
        detail: {
          en: 'Excess dopamine signaling in perception pathways causes ordinary sounds or coincidences to feel overly urgent, loud, or threatening.',
          ur: 'دماغ میں ڈوپامین اور گلوٹامیٹ کیمیکلز کی بے ضابطگی عام باتوں کو بھی غیر معمولی، خوفناک یا آوازوں کی شکل میں محسوس کرواتی ہے۔'
        }
      },
      {
        category: { en: 'Genetic Vulnerability', ur: 'جینیاتی استعداد' },
        detail: {
          en: 'Risk rises when a close blood relative has a psychotic disorder, though most people with a gene predisposition never develop schizophrenia without triggers.',
          ur: 'خاندان میں موجودگی سے خطرہ بڑھتا ہے، لیکن صرف جینیاتی رجحان ہی کافی نہیں بلکہ دیگر عوامل بھی مل کر اثر انداز ہوتے ہیں۔'
        }
      },
      {
        category: { en: 'Severe Stress & Substance Triggers', ur: 'شدید دباؤ اور نشہ آور اشیاء' },
        detail: {
          en: 'Early trauma, birth complications, viral infections before birth, and especially heavy cannabis (charas/weed) or methamphetamine use in youth can trigger episodes.',
          ur: 'پیدائش کے وقت آکسیجن کی کمی، بچپن کا شدید صدمہ اور خاص طور پر نوجوانی میں چرس یا آئس کا نشہ بیماری کو بھڑکا سکتا ہے۔'
        }
      }
    ],
    mythVsFact: {
      en: 'Myth vs Fact: Hallucinations and unusual behavior are NOT "black magic (kala jadu) or jinn possession"—delaying psychiatric care for harsh rituals wastes precious brain recovery time.',
      ur: 'حقیقت: آوازیں آنا یا عجیب رویہ "جادو ٹونے یا جنات کا اثر" نہیں بلکہ ایک باقاعدہ دماغی مرض ہے؛ ٹوٹکوں میں وقت ضائع کرنے سے علاج مشکل ہو جاتا ہے۔'
    },
    treatment: {
      therapyTitle: {
        en: 'Antipsychotic Therapy, CBTp & Family Psychoeducation',
        ur: 'جدید ادویات، تھراپی اور خاندانی رہنمائی'
      },
      therapyDetails: [
        {
          en: 'Cognitive Behavioral Therapy for Psychosis (CBTp) teaches practical reality-checking and stress-reduction tools without arguing harshly against the patient’s beliefs.',
          ur: 'سی بی ٹی (CBTp) کے ذریعے مریض سے بحث کیے بغیر اسے حقیقت پرکھنے اور خوف کم کرنے کے پرسکون طریقے سکھائے جاتے ہیں۔'
        },
        {
          en: 'Family Psychoeducation empowers families worldwide to spot early sleep loss and support gentle daily routines instead of criticism.',
          ur: 'خاندانی آگاہی پروگرام گھر والوں کو سکھاتے ہیں کہ تنقید کے بجائے نرمی سے نیند اور دوا کا خیال رکھ کر دورے کو کیسے روکا جائے۔'
        }
      ],
      medicationNote: {
        en: 'Doctor-prescribed antipsychotic medications (oral tablets or monthly long-acting injections for reliable adherence) are the cornerstone of recovery—never stop them abruptly without psychiatrist supervision.',
        ur: 'ماہرِ نفسیات کی تجویز کردہ اینٹی سائکوٹک ادویات (یا ماہانہ انجیکشن) اس مرض کے علاج کی بنیاد ہیں۔ علامات ختم ہونے کے بعد بھی ڈاکٹر کے مشورے کے بغیر دوا بند نہ کریں۔'
      },
      homeSupportTips: [
        {
          en: 'Speak calmly and validate their feelings ("I see you feel scared right now") rather than shouting or mocking delusions.',
          ur: 'مریض کے وہم کا مذاق اڑانے یا چیخنے کے بجائے نرمی سے اس کے خوف کو سمجھیں اور پرسکون ماحول دیں۔'
        },
        {
          en: 'Use a weekly pillbox or phone alarm so doses are never skipped, and completely avoid cannabis, tobacco excess, or alcohol.',
          ur: 'دوا ناغہ نہ ہونے کے لیے ہفتہ وار باکس یا الارم لگائیں، اور چرس یا دیگر نشوں سے مکمل پرہیز کروائیں۔'
        },
        {
          en: 'Protect a fixed sleep window (10 PM – 6 AM), since two sleepless nights often warn of a relapse.',
          ur: 'نیند کا وقت مقرر رکھیں کیونکہ مسلسل دو تین راتیں جاگنا مرض کے لوٹ آنے کی ابتدائی نشانی ہو سکتا ہے۔'
        }
      ],
      whenToSeekUrgentHelp: {
        en: 'Seek immediate hospital psychiatric emergency care if the person stops eating/sleeping for days, hears voices commanding self-harm or harm to others, or wanders away unsafely.',
        ur: 'اگر مریض کئی دن سے سوئے یا کھائے نہیں، نقصان پہنچانے والی آوازیں سنے یا گھر سے بھاگنے لگے تو فوراً قریبی ہسپتال کے شعبہ نفسیات یا ایمرجنسی لے جائیں۔'
      }
    }
  },
  {
    id: 'depression',
    shortName: {
      en: 'Depression',
      ur: 'شدید ڈپریشن (Depression)'
    },
    title: {
      en: 'Major Depressive Disorder (Depression)',
      ur: 'شدید ڈپریشن اور اداسی کا عارضہ (Depression)'
    },
    subtitle: {
      en: 'Persistent low mood, exhaustion & loss of interest',
      ur: 'مسلسل اداسی، شدید تھکن اور زندگی میں دلچسپی کا خاتمہ'
    },
    categoryLabel: {
      en: 'Mood & Energy Disorder',
      ur: 'مزاج اور توانائی کا عارضہ'
    },
    cardSummary: {
      en: 'Far deeper than ordinary sadness, clinical depression drains energy, sleep, appetite, and hope for weeks at a time. Combined therapy, lifestyle rhythm, and medical care help most people recover completely.',
      ur: 'یہ عام اداسی سے کہیں بڑھ کر ایک طبی مرض ہے جو ہفتوں تک توانائی، نیند، بھوک اور خوشی کے احساس کو ختم کر دیتا ہے۔ تھراپی، روزمرہ معمولات اور طبی علاج سے مکمل صحت یابی ممکن ہے۔'
    },
    quickFacts: [
      { en: 'Affects ~1 in 5 people in lifetime', ur: 'زندگی میں ہر 5 میں سے 1 فرد متاثر' },
      { en: 'Physical & emotional illness', ur: 'جسمانی اور جذباتی دونوں اثرات' },
      { en: 'Over 80% improve with care', ur: '80 فیصد سے زائد مریض بہتر ہوتے ہیں' }
    ],
    whatIsLead: {
      en: 'Major Depressive Disorder is a medical mood disorder lasting at least two weeks that affects how you feel, think, sleep, eat, and carry out everyday activities.',
      ur: 'شدید ڈپریشن ایک باقاعدہ طبی کیفیت ہے جو کم از کم دو ہفتے یا اس سے زیادہ جاری رہتی ہے اور انسان کے جذبات، سوچ، نیند، بھوک اور روزمرہ کام کرنے کی طاقت کو متاثر کرتی ہے۔'
    },
    whatIsBody: {
      en: 'Everyone feels sad after a loss or tough day, and that sadness lifts naturally. Clinical depression is different: a heavy cloud settles over brain chemistry, making even brushing teeth or replying to family feel exhausting. In Pakistan, depression frequently shows up as unexplained body aches, chest heaviness, headaches, or stomach trouble rather than tears alone. You cannot simply "cheer up" out of a broken leg—similarly, depression deserves compassionate medical care.',
      ur: 'عام غم یا مشکل وقت کی اداسی کچھ دنوں میں کم ہو جاتی ہے، لیکن ڈپریشن میں دماغی کیمیکلز متاثر ہونے کی وجہ سے چھوٹے کام جیسے نہانا یا بات کرنا بھی پہاڑ لگتے ہیں۔ پاکستان میں اکثر مریض رونے کے بجائے جسم میں مسلسل درد، سر بھاری رہنے یا معدے کی خرابی کی شکایت لے کر آتے ہیں۔ جس طرح ٹوٹی ہڈی کو علاج چاہیے، اسی طرح ڈپریشن بھی علاج سے ٹھیک ہوتا ہے۔'
    },
    cycleTitle: {
      en: 'The Depression Spiral — Why Inactivity Feeds Low Mood',
      ur: 'ڈپریشن کا چکر — تنہائی اور سستی اداسی کو کیوں بڑھاتی ہے'
    },
    cycleSubtitle: {
      en: 'Pulling away from friends and sunlight removes the brain’s natural mood fuel; gentle small steps reverse the spiral.',
      ur: 'دوستوں، دھوپ اور معمول سے کٹ جانے سے دماغ کو ملنے والی قدرتی توانائی رک جاتی ہے؛ چھوٹے قدم اس چکر کو الٹا کر دیتے ہیں۔'
    },
    cycleSteps: [
      { en: 'Low mood / Fatigue', ur: 'اداسی اور تھکن' },
      { en: 'Pulling away', ur: 'لوگوں سے دوری' },
      { en: 'Stopped hobbies', ur: 'کام اور شوق ترک کرنا' },
      { en: 'Harsh guilt', ur: 'خود کو کوسنا' },
      { en: 'Worse sleep', ur: 'نیند کی خرابی' },
      { en: 'Deeper slump', ur: 'مزید مایوسی' }
    ],
    symptoms: [
      {
        title: { en: 'Persistent sadness or emptiness', ur: 'مسلسل اداسی یا اندرونی خالی پن' },
        description: {
          en: 'Feeling heavy, tearful, hopeless, or unusually irritable most of the day for two weeks or longer.',
          ur: 'دو ہفتوں یا اس سے زائد عرصے تک دن کے بیشتر حصے میں دل بوجھل رہنا، بے وجہ رونا آنا یا چڑچڑاپن محسوس ہونا۔'
        }
      },
      {
        title: { en: 'Loss of joy (Anhedonia)', ur: 'خوشی کے کاموں میں دلچسپی ختم ہونا' },
        description: {
          en: 'Hobbies, favorite meals, family gatherings, or cricket/music no longer spark pleasure or interest.',
          ur: 'پسندیدہ کھانوں، شوق، دوستوں کی محفل یا خاندانی تقریبات میں بھی کوئی خوشی محسوس نہ ہونا۔'
        }
      },
      {
        title: { en: 'Sleep & appetite shifts', ur: 'نیند اور بھوک میں بڑی تبدیلی' },
        description: {
          en: 'Waking at 3–4 AM unable to sleep again (or sleeping 12+ hours), alongside sharp weight loss or comfort overeating.',
          ur: 'رات کو آنکھ کھل جانا اور نیند نہ آنا یا بہت زیادہ سونا، اور بھوک بالکل ختم ہو جانا یا وزن میں غیر معمولی تبدیلی۔'
        }
      },
      {
        title: { en: 'Severe fatigue & slow movement', ur: 'شدید جسمانی تھکاوٹ اور سستی' },
        description: {
          en: 'Waking up already exhausted and feeling physical heaviness in arms and legs even without heavy exertion.',
          ur: 'بغیر کسی مشقت کے جسم ٹوٹا ہوا محسوس ہونا اور صبح بستر سے اٹھنا بے حد مشکل لگنا۔'
        }
      },
      {
        title: { en: 'Guilt & worthlessness thoughts', ur: 'بے وجہ جرم اور خود پر تنقید' },
        description: {
          en: 'Replaying past mistakes endlessly, feeling like a burden to family, or doubting every personal decision.',
          ur: 'پرانی غلطیوں پر خود کو کوستے رہنا، خود کو گھر والوں پر بوجھ سمجھنا یا خود اعتمادی کھو دینا۔'
        }
      },
      {
        title: { en: 'Unexplained aches & dark thoughts', ur: 'جسمانی درد اور مایوسی کے خیالات' },
        description: {
          en: 'Chronic headaches, backache, brain fog, or thoughts that life is not worth living (requires immediate care).',
          ur: 'بلاوجہ سر یا کمر درد، توجہ نہ لگنا، یا زندگی سے بیزاری کے خیالات آنا (ایسی صورت میں فوری مدد لیں)۔'
        }
      }
    ],
    stagesIntro: {
      en: 'Clinicians assess depression severity based on symptom count and how deeply daily life is affected:',
      ur: 'ماہرینِ صحت روزمرہ زندگی پر اثر کی بنیاد پر ڈپریشن کی شدت کو تین درجات میں بیان کرتے ہیں:'
    },
    stages: [
      {
        stageLabel: { en: 'Stage 1 — Mild Depression', ur: 'مرحلہ 1 — ہلکا ڈپریشن' },
        description: {
          en: 'Low mood and tiredness linger for weeks, yet the person still attends classes or work with extra effort. Daily walking, sunlight, and counseling often reverse it without medication.',
          ur: 'اداسی اور تھکن محسوس ہوتی ہے لیکن انسان ہمت کر کے نوکری یا پڑھائی جاری رکھتا ہے۔ چہل قدمی، دھوپ اور مشاورت سے اکثر دوا کے بغیر بہتری آ جاتی ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 2 — Moderate Depression', ur: 'مرحلہ 2 — درمیانہ ڈپریشن' },
        description: {
          en: 'Concentration drops, sick days increase, sleep breaks down, and social isolation starts. Structured CBT therapy and/or doctor-prescribed antidepressants are strongly effective.',
          ur: 'توجہ اور نیند متاثر ہوتی ہے، کام سے چھٹیاں بڑھتی ہیں اور انسان الگ تھلگ رہنے لگتا ہے۔ سی بی ٹی تھراپی اور ڈاکٹر کی تجویز کردہ دوا بہت مؤثر رہتی ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 3 — Severe Depression', ur: 'مرحلہ 3 — شدید ڈپریشن' },
        description: {
          en: 'Daily self-care stops, intense hopelessness or self-harm thoughts appear, and medical evaluation is urgently needed—recovery is very real with prompt clinical care.',
          ur: 'روزمرہ معمولات رک جاتے ہیں اور شدید مایوسی یا خود کو نقصان پہنچانے کے خیالات آ سکتے ہیں۔ فوری طبی مدد سے مریض مکمل سنبھل سکتا ہے۔'
        }
      }
    ],
    causes: [
      {
        category: { en: 'Brain Chemistry & Stress Hormones', ur: 'دماغی کیمیکلز اور تناؤ کے ہارمونز' },
        detail: {
          en: 'Prolonged elevated cortisol shrinks resilience in mood pathways while serotonin, norepinephrine, and dopamine signaling dips.',
          ur: 'مسلسل ذہنی دباؤ سے کارٹیسول ہارمون بڑھتا ہے اور خوشی و توانائی دینے والے کیمیکلز (سیروٹونن، ڈوپامین) کمزور پڑ جاتے ہیں۔'
        }
      },
      {
        category: { en: 'Medical, Thyroid & Vitamin Triggers', ur: 'جسمانی بیماریاں اور وٹامنز کی کمی' },
        detail: {
          en: 'Low thyroid (hypothyroidism), severe Vitamin D/B12 deficiency, anemia, diabetes, and post-pregnancy hormonal shifts frequently trigger or mimic depression.',
          ur: 'تھائیرائیڈ کی خرابی، وٹامن ڈی یا بی 12 کی شدید کمی، خون کی کمی اور زچگی کے بعد ہارمونل تبدیلیاں ڈپریشن پیدا کر سکتی ہیں۔'
        }
      },
      {
        category: { en: 'Life Losses & Chronic Pressure', ur: 'جذباتی صدمے اور معاشی دباؤ' },
        detail: {
          en: 'Bereavement, unemployment, loneliness, chronic family conflict, or caregiving burnout can overload emotional coping.',
          ur: 'کسی عزیز کی وفات، بے روزگاری، تنہائی، گھریلو ناچاقی یا لمبی بیماری کی تیمارداری ذہن کو تھکا دیتی ہے۔'
        }
      }
    ],
    mythVsFact: {
      en: 'Myth vs Fact: Depression is NOT ingratitude or weak faith—even devout, hardworking, successful people experience biochemical depression and heal with medical treatment.',
      ur: 'حقیقت: ڈپریشن ناشکری یا ایمان کی کمزوری نہیں ہے؛ نہایت محنتی اور باعمل لوگ بھی اس طبی مرض کا شکار ہو سکتے ہیں اور علاج سے ٹھیک ہو جاتے ہیں۔'
    },
    treatment: {
      therapyTitle: {
        en: 'Behavioral Activation, CBT & Medical Checkup',
        ur: 'بیہیویئرل ایکٹیویشن، سی بی ٹی اور طبی معائنہ'
      },
      therapyDetails: [
        {
          en: 'Behavioral Activation schedules tiny, achievable daily wins (a 10-minute morning walk, tea with one trusted friend) BEFORE motivation returns—action creates mood.',
          ur: 'بیہیویئرل ایکٹیویشن میں موڈ آنے کا انتظار کیے بغیر روزانہ ایک چھوٹا کام (مثلاً 10 منٹ کی دھوپ میں واک) کرنے سے دماغ دوبارہ متحرک ہوتا ہے۔'
        },
        {
          en: 'First check basic labs (Thyroid TSH, Vitamin D, B12, CBC) alongside CBT counseling to rule out treatable physical drains.',
          ur: 'تھراپی کے ساتھ خون کے بنیادی ٹیسٹ (تھائیرائیڈ، وٹامن ڈی، بی 12، خون کی کمی) ضرور کروائیں تاکہ جسمانی وجہ بھی دور ہو سکے۔'
        }
      ],
      medicationNote: {
        en: 'Modern doctor-prescribed antidepressants are non-addictive and gently restore brain signaling over 3–6 weeks. Continue for the full doctor-advised course (usually 6–9 months) even after feeling better.',
        ur: 'ڈاکٹر کی تجویز کردہ جدید ادویات نشہ آور نہیں ہوتیں اور 3 سے 6 ہفتوں میں دماغی توازن بحال کرتی ہیں۔ بہتری آنے کے بعد بھی ڈاکٹر کے مشورے کے بغیر دوا نہ چھوڑیں۔'
      },
      homeSupportTips: [
        {
          en: 'Get 15 minutes of morning sunlight daily to reset serotonin and nighttime melatonin sleep hormones.',
          ur: 'روزانہ صبح 15 منٹ دھوپ میں بیٹھیں؛ یہ قدرتی طور پر مزاج اور رات کی نیند بہتر بناتی ہے۔'
        },
        {
          en: 'Avoid making major life decisions (quitting jobs, ending relationships) while in a severe depressive dip.',
          ur: 'شدید اداسی کے دور میں ملازمت یا رشتوں سے متعلق بڑے فیصلے وقتی طور پر مؤخر کر دیں۔'
        },
        {
          en: 'Listen without lecturing ("Why are you sad? Look at what you have")—presence and gentle meals help most.',
          ur: 'مریض کو طعنے یا لمبی نصیحتیں دینے کے بجائے خاموشی سے اس کی بات سنیں اور ساتھ بیٹھیں۔'
        }
      ],
      whenToSeekUrgentHelp: {
        en: 'URGENT: If anyone expresses suicidal thoughts, self-harm urges, or says "everyone would be better off without me," do not leave them alone—call your local crisis or emergency helpline immediately (988 in US/Canada, NHS 111 in UK, 112 in Europe, 13 11 14 in Australia, 1122, or go to the nearest ER).',
        ur: 'فوری انتباہ: اگر کوئی خودکشی یا خود کو نقصان پہنچانے کی بات کرے تو اسے اکیلا نہ چھوڑیں؛ فوراً اپنے ملک کی ایمرجنسی یا ذہنی صحت ہیلپ لائن (988 / 999 / 112 / 1122) پر کال کریں یا قریبی ہسپتال کی ایمرجنسی سے رابطہ کریں۔'
      }
    }
  },
  {
    id: 'gad',
    shortName: {
      en: 'Anxiety (GAD)',
      ur: 'مسلسل گھبراہٹ (GAD)'
    },
    title: {
      en: 'Generalized Anxiety Disorder (GAD)',
      ur: 'مسلسل گھبراہٹ اور تشویش کا عارضہ (GAD)'
    },
    subtitle: {
      en: 'Uncontrollable worry, racing heart & muscle tension',
      ur: 'ہر وقت کا بے قابو خوف، دل کی دھڑکن تیز رہنا اور اعصابی تناؤ'
    },
    categoryLabel: {
      en: 'Chronic Worry & Panic',
      ur: 'تشویش اور اعصابی دباؤ'
    },
    cardSummary: {
      en: 'An overactive fight-or-flight alarm that locks the mind into endless "what-if" worries about health, family, or work, causing chest tightness, dizziness, and insomnia. Breathing, CBT, and medical support restore calm.',
      ur: 'اس میں دماغ کا خطرے والا نظام ہر وقت آن رہتا ہے اور صحت، گھر یا مستقبل کے حوالے سے نہ رکنے والی فکریں، دل کی تیز دھڑکن اور نیند کی کمی پیدا کرتا ہے۔ تھراپی اور علاج سے مکمل سکون ملتا ہے۔'
    },
    quickFacts: [
      { en: 'Very common in youth & adults', ur: 'نوجوانوں اور بڑوں میں عام کیفیت' },
      { en: 'Feels physical (heart & stomach)', ur: 'جسمانی علامات (دل اور معدے پر اثر)' },
      { en: 'Calming tools retrain the brain', ur: 'مشق اور علاج سے دماغ پرسکون' }
    ],
    whatIsLead: {
      en: 'Generalized Anxiety Disorder (GAD) is an anxiety condition marked by persistent, hard-to-control worry lasting 6 months or more, accompanied by physical tension and fatigue.',
      ur: 'جنرلائزڈ اینگزائٹی ڈس آرڈر (GAD) ایک ایسی طبی کیفیت ہے جس میں انسان کم از کم 6 ماہ یا اس سے زیادہ عرصے تک روزمرہ معاملات کے بارے میں بے قابو فکر، خوف اور جسمانی تناؤ کا شکار رہتا ہے۔'
    },
    whatIsBody: {
      en: 'Anxiety is normal before an exam or medical test—it keeps us alert. In GAD, however, the brain’s danger alarm never shuts off even when things are calm, jumping from worry about money to health to family safety. Because anxiety triggers adrenaline, sufferers frequently feel heart palpitations, stomach churning, dizziness, or neck stiffness and fear a heart attack—even when ECGs are normal. Rewiring that alarm is very achievable.',
      ur: 'امتحان یا خطرے سے پہلے ہلکی گھبراہٹ فطری ہے۔ مگر GAD میں خطرے کا الارم پرسکون ماحول میں بھی بند نہیں ہوتا اور دماغ ہر وقت "اگر کچھ برا ہو گیا تو؟" کے خدشات میں الجھا رہتا ہے۔ ایڈرینالین کی وجہ سے دل گھبرانا، سانس پھولنا، چکر آنا یا پٹھوں میں کھنچاؤ محسوس ہوتا ہے جبکہ دل کی رپورٹ بالکل نارمل ہوتی ہے۔'
    },
    cycleTitle: {
      en: 'The Worry-Avoidance Loop — Why Fear Stays Loud',
      ur: 'خوف اور گریز کا چکر — گھبراہٹ کیوں برقرار رہتی ہے'
    },
    cycleSubtitle: {
      en: 'Avoiding situations feels safe in the moment but convinces the brain that ordinary life is dangerous.',
      ur: 'خوف والی جگہوں یا کاموں سے کترا جانا وقتی راحت تو دیتا ہے لیکن دماغ کو یقین دلا دیتا ہے کہ خطرہ واقعی بڑا ہے۔'
    },
    cycleSteps: [
      { en: '"What-if" thought', ur: 'خوفناک خیال آنا' },
      { en: 'Adrenaline surge', ur: 'دل کی دھڑکن تیز' },
      { en: 'Body sensations', ur: 'چکر یا سینے میں دباؤ' },
      { en: 'Catastrophic fear', ur: 'کسی بڑی مصیبت کا ڈر' },
      { en: 'Avoidance / Reassurance', ur: 'بھاگنا یا بار بار چیک کرنا' },
      { en: 'Alarm stays high', ur: 'دماغ کا ڈر برقرار' }
    ],
    symptoms: [
      {
        title: { en: 'Nonstop "what-if" overthinking', ur: 'لگاتار منفی سوچ اور خدشات' },
        description: {
          en: 'Jumping rapidly from one worst-case scenario to the next—health, bills, safety of loved ones—unable to switch off.',
          ur: 'بلاوجہ بدترین انجام سوچتے رہنا—کبھی اپنی صحت کا خوف، کبھی گھر والوں یا مستقبل کی پریشانی، اور ذہن کا نہ رکنا۔'
        }
      },
      {
        title: { en: 'Racing heart & shortness of breath', ur: 'دل کی تیز دھڑکن اور سانس اکھڑنا' },
        description: {
          en: 'Sudden adrenaline rushes causing pounding heartbeat, sweaty palms, lump in the throat, or chest tightness.',
          ur: 'اچانک دل زور سے دھڑکنا، گلے میں پھندا سا لگنا، پسینہ آنا یا سینے پر بوجھ محسوس ہونا۔'
        }
      },
      {
        title: { en: 'Neck, shoulder & jaw tension', ur: 'گردن، کندھوں اور جبڑوں میں کھنچاؤ' },
        description: {
          en: 'Holding muscles tight all day without noticing, leading to tension headaches, jaw clenching, and evening exhaustion.',
          ur: 'سارا دن جسم کے پٹھے اکڑے رہنا، جس کی وجہ سے سر میں درد، کندھوں کا بوجھ اور شام تک نڈھال ہو جانا۔'
        }
      },
      {
        title: { en: 'Stomach distress (Gut-Brain link)', ur: 'معدے میں گڑبڑ اور متلی' },
        description: {
          en: 'Nausea, acidity, butterflies, or sudden IBS bowel urgency before stressful meetings, travel, or mornings.',
          ur: 'پریشانی کے وقت معدے میں تیزابیت، مروڑ، متلی یا بار بار واش روم جانے کی حاجت محسوس ہونا۔'
        }
      },
      {
        title: { en: 'Restless sleep & racing mind at night', ur: 'رات کو نیند نہ آنا اور خیالات کا ہجوم' },
        description: {
          en: 'Lying exhausted in bed while the brain replays every small worry from the day and plans tomorrow’s disasters.',
          ur: 'تھکن کے باوجود بستر پر لیٹتے ہی دن بھر کی فکریں اور کل کے خدشات دماغ میں چلنے لگنا۔'
        }
      },
      {
        title: { en: 'Irritability & feeling "on edge"', ur: 'بے قراری اور جلدی غصہ آ جانا' },
        description: {
          en: 'Startling easily at sudden sounds, struggling to sit calmly, and snapping at family because nervous energy is maxed out.',
          ur: 'ذرا سی آواز پر چونک جانا، پرسکون نہ بیٹھ پانا اور اعصابی تھکاوٹ کے باعث گھر والوں پر جھنجھلا جانا۔'
        }
      }
    ],
    stagesIntro: {
      en: 'Untreated anxiety often builds gradually from situational stress into widespread physical exhaustion:',
      ur: 'اگر بروقت توجہ نہ دی جائے تو تشویش ہلکی فکر سے بڑھ کر پورے جسم کی تھکاوٹ میں بدل سکتی ہے:'
    },
    stages: [
      {
        stageLabel: { en: 'Stage 1 — Mild Situational Stress', ur: 'مرحلہ 1 — ابتدائی ذہنی دباؤ' },
        description: {
          en: 'Frequent overthinking around work, exams, or family duties, mild evening tension, yet normal daily routine remains intact.',
          ur: 'کام یا گھریلو مسائل کی زیادہ فکر رہتی ہے، شام کو کچھ تھکن ہوتی ہے مگر روزمرہ کے کام معمول کے مطابق چلتے ہیں۔'
        }
      },
      {
        stageLabel: { en: 'Stage 2 — Moderate Chronic Anxiety', ur: 'مرحلہ 2 — درمیانی اور مسلسل تشویش' },
        description: {
          en: 'Worry feels uncontrollable most days; insomnia, stomach upset, avoidance of crowds or driving, and frequent doctor visits for normal heart tests occur.',
          ur: 'تقریباً ہر روز بے قابو فکریں گھیرے رکھتی ہیں؛ نیند اور معدہ خراب رہتا ہے اور انسان بھیڑ یا سفر سے کترانے لگتا ہے۔'
        }
      },
      {
        stageLabel: { en: 'Stage 3 — Severe Anxiety & Panic Loops', ur: 'مرحلہ 3 — شدید گھبراہٹ اور پینک اٹیک' },
        description: {
          en: 'Recurring panic surges, fear of leaving safe spaces, and exhaustion lead to secondary low mood—prompt CBT and medical treatment bring rapid relief.',
          ur: 'بار بار شدید گھبراہٹ کے دورے (Panic Attacks) پڑتے ہیں اور گھر سے نکلنے میں بھی خوف آتا ہے۔ باقاعدہ تھراپی اور دوا سے جلد سکون ملتا ہے۔'
        }
      }
    ],
    causes: [
      {
        category: { en: 'Overactive Amygdala (Brain Alarm)', ur: 'دماغ کے خوف والے حصے کی حساسیت' },
        detail: {
          en: 'The brain’s threat-detection center fires faster than the rational prefrontal cortex can reassure it, keeping adrenaline elevated.',
          ur: 'دماغ کا خطرہ بھانپنے والا حصہ (Amygdala) غیر معمولی طور پر متحرک ہو جاتا ہے اور جسم میں ایڈرینالین خارج کرتا رہتا ہے۔'
        }
      },
      {
        category: { en: 'Genetics & Learned Vigilance', ur: 'موروثی اور سیکھا ہوا خوف' },
        detail: {
          en: 'Growing up in an anxious or unpredictable household—combined with inherited sensitivity—teaches the nervous system to stay constantly on guard.',
          ur: 'موروثی رجحان یا بچپن میں غیر یقینی اور فکرمند ماحول میں پرورش پانے سے اعصابی نظام ہر وقت چوکنا رہنے کا عادی ہو جاتا ہے۔'
        }
      },
      {
        category: { en: 'Lifestyle & Medical Amplifiers', ur: 'طرزِ زندگی اور جسمانی محرکات' },
        detail: {
          en: 'Excess strong chai/coffee, sleep deprivation, thyroid overactivity, anemia, and relentless financial or caregiving stress fuel anxiety.',
          ur: 'تیز چائے یا کافی کی زیادتی، نیند کی کمی، تھائیرائیڈ کی تیزی اور معاشی یا گھریلو دباؤ گھبراہٹ کو ہوا دیتے ہیں۔'
        }
      }
    ],
    mythVsFact: {
      en: 'Myth vs Fact: Racing heartbeats during an anxiety surge feel scary, yet anxiety alone does NOT cause a heart attack—controlled slow exhalation activates the vagus nerve in minutes.',
      ur: 'حقیقت: گھبراہٹ میں دل تیز دھڑکنا ڈراؤنا ضرور لگتا ہے مگر محض اینگزائٹی سے دل کا دورہ نہیں پڑتا؛ سانس آہستہ باہر چھوڑنے سے چند منٹ میں دھڑکن نارمل ہو جاتی ہے۔'
    },
    treatment: {
      therapyTitle: {
        en: 'CBT, Vagus-Nerve Breathing & Scheduled Worry Time',
        ur: 'سی بی ٹی (CBT)، گہری سانس اور اعصابی سکون کی مشق'
      },
      therapyDetails: [
        {
          en: 'Cognitive Behavioral Therapy (CBT) teaches how to separate real problems (solvable today) from hypothetical "what-ifs," reducing avoidance step by step.',
          ur: 'سی بی ٹی تھراپی میں حقیقی مسائل اور محض خیالی خدشات میں فرق کرنا اور خوف کا آہستہ آہستہ سامنا کرنا سکھایا جاتا ہے۔'
        },
        {
          en: '4-6 Slow Breathing (inhale 4 seconds, exhale slowly for 6 seconds) immediately signals the heart and brain that the emergency has passed.',
          ur: '4 سیکنڈ ناک سے سانس اندر لے کر 6 سیکنڈ میں منہ سے آہستہ باہر نکالنا دل کی دھڑکن اور اعصاب کو فوری پرسکون کرتا ہے۔'
        }
      ],
      medicationNote: {
        en: 'For persistent GAD, psychiatrists may prescribe safe daily SSRIs/SNRIs (non-habit-forming) rather than relying long-term on sleeping pills or benzodiazepines. Always follow physician guidance.',
        ur: 'مسلسل تشویش میں ڈاکٹر نشہ آور نیند کی گولیوں کے بجائے محفوظ روزانہ کی ادویات (SSRIs) تجویز کرتے ہیں جو عادت ڈالے بغیر مستقل سکون دیتی ہیں۔'
      },
      homeSupportTips: [
        {
          en: 'Cut down caffeine (strong chai, coffee, energy drinks) after 2 PM and hydrate steadily.',
          ur: 'دوپہر 2 بجے کے بعد تیز چائے، کافی یا انرجی ڈرنکس سے پرہیز کریں۔'
        },
        {
          en: 'Try the "5-4-3-2-1 Grounding" trick during panic: name 5 things you see, 4 you touch, 3 you hear—bringing the mind back to the safe room.',
          ur: 'شدید گھبراہٹ میں کمرے کی 5 چیزیں دیکھیں، 4 کو چھوئیں اور 3 آوازیں سنیں؛ اس سے دماغ فوراً حال میں واپس آ جاتا ہے۔'
        },
        {
          en: 'Put phones away 45 minutes before bed—late-night distressing news spikes morning anxiety.',
          ur: 'سونے سے 45 منٹ پہلے موبائل اور بری خبریں دیکھنا بند کر دیں تاکہ دماغ آرام سے سو سکے۔'
        }
      ],
      whenToSeekUrgentHelp: {
        en: 'Always get a medical checkup for brand-new chest pain or shortness of breath to rule out heart/lung issues; consult a mental health specialist once worry disrupts sleep or work for over 2–4 weeks.',
        ur: 'سینے میں نئے درد یا سانس کی تکلیف پر پہلے جسمانی معائنہ ضرور کروائیں، اور اگر گھبراہٹ 2 سے 4 ہفتے تک نیند یا کام متاثر کرے تو ماہرِ نفسیات سے ملیں۔'
      }
    }
  }
];
