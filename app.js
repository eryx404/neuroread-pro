const SUPABASE_URL = 'https://ymnamxmkpmsyvyiyydny.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_q-PGsbkBbfAacYQ8s_PbBA_8wN4sjoS';
const GOOGLE_CLIENT_ID = '656834291064-sc980nss21f5ll4m66ukn97l87aehmev.apps.googleusercontent.com';

const STORAGE_LOGS_KEY = 'neuroread_real_logs_v2';
const STORAGE_USER_KEY = 'neuroread_user_v2';
const STORAGE_PROFILES_KEY = 'neuroread_profiles_v2';
const STORAGE_ACCOUNTS_KEY = 'neuroread_local_accounts_v2';
const STORAGE_MESSAGES_KEY = 'neuroread_messages_v2';
const STORAGE_LANG_KEY = 'neuroread_lang_v2';
const STORAGE_SOUND_KEY = 'neuroread_sound_v2';
const STORAGE_THEME_KEY = 'neuroread_theme_v2';
const STORAGE_BADGES_KEY = 'neuroread_badges_v2';

const DAILY_GOAL_TARGET = 3;

const AVATAR_EMOJIS = [
  '🦊', '🐺', '🦁', '🐼', '🦉', '🐉', '🦄', '🐱', '🧠', '🚀',
  '⚡', '🔥', '👑', '🎯', '💻', '🎧', '📚', '🌌', '🤖', '👾'
];

const LEVELS = [
  { num: 1, code: 'L1', title: 'Junior Reader', minXp: 0 },
  { num: 2, code: 'L2', title: 'Active Reader', minXp: 250 },
  { num: 3, code: 'L3', title: 'Speed Reader', minXp: 500 },
  { num: 4, code: 'L4', title: 'Neuro Master', minXp: 750 },
  { num: 5, code: 'L5', title: 'Cyber Scholar', minXp: 1000 },
  { num: 6, code: 'L6', title: 'Grandmaster', minXp: 1250 }
];

const WEEK_DAYS = {
  kz: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жк'],
  ru: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
  en: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
};

const I18N = {
  kz: {
    tab_rsvp: 'RSVP Spritz',
    tab_schulte: 'Шульте кестесі',
    tab_tachisto: 'Көру & Тахисто',
    tab_pacer: 'Метроном & Пейсер',
    tab_diagnostic: 'WPM Диагностика',
    tab_analytics: 'Аналитика',
    tab_chat: 'Чат',
    tab_profile: 'Профиль',
    btn_warmup: 'Нейро-қыздырыну',
    rsvp_title: 'RSVP (Spritz) Жылдам оқу',
    rsvp_subtitle: 'Көзді орталық қызыл ORP нүктесінде ұстап, сөздерді бірден қабылдаңыз.',
    rsvp_speed_label: 'Оқу жылдамдығы',
    rsvp_start: 'Бастау (Бос орын)',
    rsvp_stop: 'Тоқтату (Бос орын)',
    rsvp_chunk_label: 'Сөз үлесі & Фокус',
    rsvp_chunk_1: '1 сөз',
    rsvp_chunk_2: '2 сөз',
    rsvp_chunk_3: '3 сөз',
    rsvp_orp_opt: 'Қызыл ORP фокусын бөлектеу',
    rsvp_punct_opt: 'Тыныс белгілерінде кідіру',
    rsvp_library_label: 'Информатика мәтіндер қоры',
    rsvp_paste_btn: 'Мәтін қою',
    rsvp_file_btn: 'Файл (.txt / .pdf)',
    rsvp_words_unit: 'сөз',
    rsvp_done_toast: 'RSVP жаттығуы аяқталды! +25 XP',
    rsvp_zen_enter: 'Zen Mode',
    rsvp_zen_exit: 'Шығу (Esc)',
    pdf_loaded_toast: 'PDF сәтті жүктелді ({n} сөз)',
    pdf_error_toast: 'PDF файлынан мәтін оқу мүмкін болмады',
    pacer_imported_label: 'Жүктелген құжат',
    schulte_target_label: 'ІЗДЕЛЕТІН ЭЛЕМЕНТ',
    schulte_time_label: 'УАҚЫТ',
    schulte_errors_label: 'ҚАТЕЛЕР',
    schulte_mode_numbers: 'Сандар',
    schulte_mode_gorbov: 'Горбов (Қыз/Қара)',
    schulte_mode_letters: 'Инфо-Код (A-Z)',
    schulte_new_btn: 'Жаңа кесте',
    schulte_red: 'Қызыл',
    schulte_black: 'Қара',
    schulte_done_title: 'Кесте сәтті аяқталды!',
    schulte_done_toast: 'Шульте кестесі аяқталды! +30 XP',
    tachisto_title: 'Көру жады & Тахистоскоп',
    tachisto_subtitle: 'Қысқа жарқ ету кезінде сандар немесе информатика терминдерін есте сақтап енгізіңіз.',
    tachisto_round_lbl: 'Раунд',
    tachisto_acc_lbl: 'Дәлдік',
    tachisto_mode_lbl: 'Жаттығу түрі',
    tachisto_mode_nums: 'Сандар',
    tachisto_mode_terms: 'IT терминдер',
    tachisto_speed_lbl: 'Көрсету уақыты',
    tachisto_len_lbl: 'Күрделілік (сан ұзындығы)',
    tachisto_ready_hint: 'Бастау үшін «Көрсету» батырмасын басыңыз',
    tachisto_input_ph: 'Көрген мәнді енгізіңіз...',
    tachisto_flash_btn: 'Көрсету',
    tachisto_check_btn: 'Тексеру',
    tachisto_correct: 'Дұрыс!',
    tachisto_wrong: 'Қате. Дұрыс жауап:',
    tachisto_session_done: 'Тахистоскоп сессиясы аяқталды! +20 XP',
    tachisto_digits_unit: 'таңба',
    pacer_metro_title: 'Ритмдік Метроном (Web Audio)',
    pacer_metro_desc: 'Іштей дауыстап оқуды (субвокализацияны) басуға арналған дыбыстық ырғақ.',
    pacer_metro_start: 'Метрономды қосу',
    pacer_metro_stop: 'Метрономды өшіру',
    pacer_sync_opt: 'Пейсермен бірге ырғақ қосу',
    pacer_opt_title: 'Оптикалық Пейсер',
    pacer_opt_desc: 'Белсенді жолмен бірге көзді төмен қарай бірқалыпты жылжытыңыз.',
    pacer_start: 'Пейсерді бастау',
    pacer_stop: 'Пейсерді тоқтату',
    pacer_line_unit: 'Жол',
    pacer_done_toast: 'Оптикалық пейсер аяқталды! +20 XP',
    diag_title: 'WPM & ERS Диагностикасы',
    diag_subtitle: 'Мәтінді уақытқа оқып, 5 бақылау сұрағы арқылы тиімді оқу жылдамдығын (ERS) анықтаңыз.',
    diag_start_btn: 'Диагностиканы бастау',
    diag_done_btn: 'Оқып болдым',
    diag_quiz_heading: 'Түсінуді тексеру (5 сұрақ)',
    diag_submit_btn: 'Нәтижені есептеу',
    diag_wpm_unit: 'сөз / мин',
    diag_comp_label: 'Түсіну %',
    diag_cert_btn: 'Сертификатты жүктеу (PNG)',
    diag_retake_btn: 'Қайта тапсыру',
    diag_analytics_btn: 'Аналитиканы ашу',
    diag_answer_all: 'Барлық 5 сұраққа жауап беріңіз',
    diag_saved_toast: 'Диагностика нәтижесі сақталды! +50 XP',
    diag_level_1: '1-деңгей — Базалық',
    diag_level_2: '2-деңгей — Орташа',
    diag_level_3: '3-деңгей — Күрделі',
    cert_presented: 'ОСЫ СЕРТИФИКАТ ТАБЫСТАЛАДЫ',
    cert_level_label: 'ДЕҢГЕЙ',
    cert_date_label: 'КҮНІ',
    cert_downloaded_toast: 'PNG сертификаты сәтті жүктелді',
    ach_title: 'Жетістіктер (Achievements)',
    ach_subtitle: 'Күнделікті жаттығып, барлық нейро-белгішелерді ашыңыз.',
    daily_goal_label: 'Күнделікті мақсат',
    streak_days_unit: 'күн қатарынан',
    streak_card_title: 'Күнделікті «От» (Daily Fire Streak)',
    streak_week_title: 'Апталық белсенділік (7 күн)',
    streak_ignited_toast: 'От жанды! {n} күн қатарынан!',
    streak_warn_today: 'Отты сақтап қалу үшін бүгін 1 жаттығу жасаңыз',
    streak_done_today: 'Бүгінгі от жанды! Күнделікті үздіксіз серия сақталды.',
    streak_tier_0: 'От әлі жанбады',
    streak_tier_1: 'Ұшқын от (1–2 күн)',
    streak_tier_2: 'Жарқын қызыл от (3–6 күн)',
    streak_tier_3: 'Кибер-от (7–29 күн)',
    streak_tier_4: 'Аңыз от (30+ күн)',
    badge_unlocked_toast: 'Жаңа жетістік ашылды:',
    badge_first_step_title: 'Алғашқы қадам',
    badge_first_step_desc: 'Кемінде 1 жаттығуды сәтті аяқтау',
    badge_speed_master_title: 'Жылдамдық шебері',
    badge_speed_master_desc: 'Оқу жылдамдығы WPM >= 300 жету',
    badge_deep_comp_title: 'Терең түсіну',
    badge_deep_comp_desc: 'Диагностикада 100% дұрыс жауап беру',
    badge_ers_300_title: '300+ ERS',
    badge_ers_300_desc: 'Тиімді жылдамдық ERS >= 300 жинау',
    badge_schulte_sniper_title: 'Шульте снайпері',
    badge_schulte_sniper_desc: '5×5 кестені 35 сек-тан тез, 0 қатемен өту',
    badge_steady_reader_title: 'Тұрақты оқырман',
    badge_steady_reader_desc: 'Кемінде 5 жаттығу сессиясын аяқтау',
    theme_cyber: 'Cyber Dark',
    theme_slate: 'Deep Slate',
    theme_sepia: 'Warm Sepia',
    theme_changed_toast: 'Тақырып ауыстырылды:',
    stat_total_logs: 'Барлық жазба саны',
    stat_unique_users: 'Тіркелген қолданушылар',
    stat_avg_ers: 'Орташа ERS',
    stat_best_ers: 'Ең үздік нәтиже',
    podium_title: 'ТОП-3 Көшбасшылар Подиумы',
    podium_empty: 'Нақты рейтинг көріну үшін WPM Диагностикасын тапсырыңыз',
    chart_title: 'Сіздің жеке ERS өсу динамикаңыз',
    chart_empty: 'Нәтижелер динамикасы көріну үшін WPM Диагностикасын тапсырыңыз',
    chart_single: 'Сызық пайда болуы үшін тағы бір рет тест тапсырыңыз',
    activity_title: 'Нақты қолданушылар белсенділігі (Real-Time Activity)',
    search_ph: 'Есім бойынша іздеу...',
    btn_refresh: 'Жаңарту',
    btn_csv: 'CSV Жүктеу',
    col_user: 'Қолданушы',
    col_module: 'Әрекет / Модуль',
    col_time_device: 'Уақыты & Құрылғысы',
    col_level_xp: 'Деңгей & XP',
    col_comp: 'Түсіну %',
    col_result: 'Нәтиже (WPM / ERS)',
    table_empty: 'Белсенділік жазбалары әлі жоқ',
    directory_title: 'Бірегей қолданушылар тізімі (User Directory)',
    directory_empty: 'Қолданушылар тізімі бос',
    directory_sessions: 'жаттығу',
    btn_write_dm: 'Хат жазу',
    btn_json: 'JSON Сақтау',
    btn_clear_cache: 'Кэшті тазалау',
    clear_confirm: 'Жергілікті кэштегі барлық жазбаларды өшіруді растайсыз ба?',
    cache_cleared: 'Жергілікті кэш тазаланды',
    refreshed_toast: 'Аналитика деректері жаңартылды',
    csv_exported: 'CSV файлы жүктелді',
    json_exported: 'JSON файлы сақталды',
    warmup_title: 'Нейро-қыздырыну & Көз гимнастикасы',
    warmup_tab_eyes: 'Көз гимнастикасы',
    warmup_tab_fingers: 'Саусақ жаттығуы',
    warmup_tab_brain: 'Зейін фокусы',
    warmup_complete_btn: 'Жаттығуды аяқтау',
    warmup_done_toast: 'Нейро-қыздырыну аяқталды! +15 XP',
    warmup_missing_video: 'Бейнефайл табылмады. Файлды мына жолға орналастырыңыз:',
    warmup_desc_eyes: 'Басыңызды қимылдатпай, көзбен көлденең, тік және сегіздік (∞) бағытта 30–45 секунд баяу қозғалыстар жасаңыз. Соңында көзді 5 секунд жұмып демалдырыңыз.',
    warmup_desc_fingers: 'Екі қолдың саусақтарын кезекпен «сақина» және «қайшы-жұдырық» комбинациясында үйлестіре қимылдатыңыз. Бұл мидың екі жарты шарын белсендіреді.',
    warmup_desc_brain: 'Терең дем алып (4 сек), демді ұстап (4 сек), баяу шығарыңыз (4 сек). Перифериялық көру өрісін кеңейтіп, орталық нүктеге 1 минут шоғырланыңыз.',
    auth_subtitle: 'Прогресті сақтау, чат және рейтинг үшін жүйеге кіріңіз',
    auth_tab_signin: 'Кіру',
    auth_tab_signup: 'Тіркелу',
    auth_name_label: 'Аты-жөніңіз',
    auth_email_label: 'Электрондық пошта (Email)',
    auth_pass_label: 'Құпиясөз',
    auth_pass_min: 'Құпиясөз (6+ таңба)',
    auth_pass_confirm: 'Құпиясөзді растау',
    auth_pick_avatar: 'Бастапқы аватар таңдаңыз',
    auth_signin_btn: 'Кіру',
    auth_signup_btn: 'Тіркелу',
    auth_google_btn: 'Google арқылы кіру',
    auth_or: 'немесе',
    auth_try_guest: 'Қонақ ретінде байқап көру',
    auth_guest_ph: 'Қонақ Оқушы',
    auth_guest_go: 'Кіру',
    auth_google_setup: 'Google OAuth үшін app.js ішіне SUPABASE немесе GOOGLE_CLIENT_ID кілтін енгізіңіз',
    auth_welcome: 'Қош келдіңіз,',
    auth_logout_toast: 'Жүйеден шықтыңыз',
    auth_err_fields: 'Барлық міндетті өрістерді толтырыңыз',
    auth_err_email: 'Дұрыс электрондық пошта мекенжайын енгізіңіз',
    auth_err_pass_len: 'Құпиясөз кемінде 6 таңбадан тұруы тиіс',
    auth_err_pass_match: 'Құпиясөздер сәйкес келмейді',
    auth_err_exists: 'Бұл email бойынша аккаунт бұрыннан тіркелген',
    auth_err_invalid: 'Email немесе құпиясөз қате',
    auth_confirm_email: 'Тіркелу сәтті өтті! Поштаңызға келген растау сілтемесін басыңыз.',
    profile_rec_ers: 'Ең жоғары ERS',
    profile_rec_wpm: 'Ең жоғары WPM',
    profile_rec_sessions: 'Жалпы жаттығу',
    profile_rec_streak: 'Рекордтық От',
    profile_next_xp: 'Келесі деңгейге дейін: {n} XP қалды',
    profile_max_level: 'Ең жоғарғы деңгейге жеттіңіз!',
    profile_roadmap_title: 'Деңгейлер жолы (Level Roadmap L1–L6)',
    profile_roadmap_unlocked: 'Ашылды',
    profile_roadmap_locked: 'Алда',
    profile_edit_title: 'Аккаунтты редакциялау және Аватар',
    profile_name_label: 'Аты-жөніңіз',
    profile_bio_label: 'Мәртебе / Био',
    profile_bio_ph: 'Мақсатым: 500 WPM',
    profile_bio_empty: 'Мәртебе орнатылмаған',
    profile_avatar_label: 'Аватар таңдау (20 эмодзи)',
    profile_use_google: 'Google фотосы',
    profile_use_initials: 'Инициалдар',
    profile_save_btn: 'Өзгерістерді сақтау',
    profile_saved_toast: 'Профиль сәтті жаңартылды',
    profile_pass_title: 'Құпиясөзді өзгерту',
    profile_old_pass: 'Қазіргі құпиясөз',
    profile_new_pass: 'Жаңа құпиясөз (кемінде 6 таңба)',
    profile_confirm_pass: 'Жаңа құпиясөзді растау',
    profile_pass_btn: 'Құпиясөзді жаңарту',
    profile_pass_updated: 'Құпиясөз сәтті жаңартылды',
    profile_pass_wrong_old: 'Қазіргі құпиясөз дұрыс емес',
    profile_pass_guest_err: 'Қонақ режимінде құпиясөз жоқ. Email арқылы тіркеліңіз.',
    chat_rooms_title: 'Чаттар',
    chat_global_title: 'Ортақ чат (NeuroRead Community)',
    chat_global_sub: 'Барлық оқушылар мен студенттер арнасы',
    chat_dm_heading: 'Қолданушылар (Жеке чат)',
    chat_user_search_ph: 'Қолданушы іздеу...',
    chat_share_result: 'Нәтижемді бөлісу',
    chat_send_btn: 'Жіберу',
    chat_input_ph: 'Хабарлама жазыңыз...',
    chat_empty_room: 'Бұл чатта әлі хабарлама жоқ. Алғашқы болып жазыңыз!',
    chat_no_users: 'Басқа қолданушылар әлі тіркелмеген',
    chat_dm_sub: 'Жеке хабарлама (Direct Message)',
    chat_online_now: 'Онлайн',
    chat_shared_prefix: 'Менің нәтижем',
    chat_back_btn: 'Артқа',
    mob_nav_rsvp: 'RSVP',
    mob_nav_schulte: 'Шульте',
    mob_nav_practice: 'Жаттығу',
    mob_sheet_title: 'Жаттығу модульдері',
    mob_desc_tachisto: 'Көру жады мен лезде тану',
    mob_desc_pacer: 'Ритмдік метроном және оптикалық пейсер',
    mob_desc_diag: 'Жылдамдық, түсіну % және PNG сертификат',
    mobile_logout: 'Шығу',
    paste_modal_title: 'Жеке мәтін енгізу',
    paste_ph: 'Оқуға арналған мәтінді осында қойыңыз...',
    btn_cancel: 'Болдырмау',
    btn_apply: 'Қолдану',
    custom_text_loaded: 'Жеке мәтін жүктелді',
    file_loaded: 'Файл сәтті жүктелді',
    level_up_toast: 'Жаңа деңгей! Құттықтаймыз:'
  },
  ru: {
    tab_rsvp: 'RSVP Spritz',
    tab_schulte: 'Таблица Шульте',
    tab_tachisto: 'Зрение & Тахисто',
    tab_pacer: 'Метроном & Пейсер',
    tab_diagnostic: 'WPM Диагностика',
    tab_analytics: 'Аналитика',
    tab_chat: 'Чат',
    tab_profile: 'Профиль',
    btn_warmup: 'Нейро-разминка',
    rsvp_title: 'RSVP (Spritz) Скорочтение',
    rsvp_subtitle: 'Удерживайте взгляд на красной точке ORP и воспринимайте слова целиком.',
    rsvp_speed_label: 'Скорость чтения',
    rsvp_start: 'Старт (Пробел)',
    rsvp_stop: 'Пауза (Пробел)',
    rsvp_chunk_label: 'Порция слов & Фокус',
    rsvp_chunk_1: '1 слово',
    rsvp_chunk_2: '2 слова',
    rsvp_chunk_3: '3 слова',
    rsvp_orp_opt: 'Выделять красный фокус ORP',
    rsvp_punct_opt: 'Паузы на знаках препинания',
    rsvp_library_label: 'Библиотека текстов по информатике',
    rsvp_paste_btn: 'Вставить текст',
    rsvp_file_btn: 'Файл (.txt / .pdf)',
    rsvp_words_unit: 'слов',
    rsvp_done_toast: 'Тренировка RSVP завершена! +25 XP',
    rsvp_zen_enter: 'Zen Mode',
    rsvp_zen_exit: 'Выход (Esc)',
    pdf_loaded_toast: 'PDF успешно загружен ({n} слов)',
    pdf_error_toast: 'Не удалось извлечь текст из PDF файла',
    pacer_imported_label: 'Загруженный документ',
    schulte_target_label: 'ИСКОМЫЙ ЭЛЕМЕНТ',
    schulte_time_label: 'ВРЕМЯ',
    schulte_errors_label: 'ОШИБКИ',
    schulte_mode_numbers: 'Числа',
    schulte_mode_gorbov: 'Горбов (Красн/Черн)',
    schulte_mode_letters: 'Инфо-Код (A-Z)',
    schulte_new_btn: 'Новая таблица',
    schulte_red: 'Красн.',
    schulte_black: 'Черн.',
    schulte_done_title: 'Таблица успешно пройдена!',
    schulte_done_toast: 'Таблица Шульте пройдена! +30 XP',
    tachisto_title: 'Зрительная память & Тахистоскоп',
    tachisto_subtitle: 'Запоминайте числа или IT-термины за короткую вспышку и вводите ответ.',
    tachisto_round_lbl: 'Раунд',
    tachisto_acc_lbl: 'Точность',
    tachisto_mode_lbl: 'Тип тренировки',
    tachisto_mode_nums: 'Числа',
    tachisto_mode_terms: 'IT термины',
    tachisto_speed_lbl: 'Время экспозиции',
    tachisto_len_lbl: 'Сложность (длина числа)',
    tachisto_ready_hint: 'Нажмите «Показать», чтобы начать раунд',
    tachisto_input_ph: 'Введите увиденное...',
    tachisto_flash_btn: 'Показать',
    tachisto_check_btn: 'Проверить',
    tachisto_correct: 'Верно!',
    tachisto_wrong: 'Ошибка. Правильный ответ:',
    tachisto_session_done: 'Сессия тахистоскопа завершена! +20 XP',
    tachisto_digits_unit: 'цифр',
    pacer_metro_title: 'Ритмический Метроном (Web Audio)',
    pacer_metro_desc: 'Звуковой ритм для подавления субвокализации при чтении.',
    pacer_metro_start: 'Включить метроном',
    pacer_metro_stop: 'Выключить метроном',
    pacer_sync_opt: 'Синхронизировать ритм с пейсером',
    pacer_opt_title: 'Оптический Пейсер',
    pacer_opt_desc: 'Плавно ведите взгляд вниз вслед за подсвеченной строкой.',
    pacer_start: 'Запустить пейсер',
    pacer_stop: 'Остановить пейсер',
    pacer_line_unit: 'Строка',
    pacer_done_toast: 'Оптический пейсер завершён! +20 XP',
    diag_title: 'Диагностика WPM & ERS',
    diag_subtitle: 'Прочитайте текст на время и ответьте на 5 вопросов для расчёта ERS.',
    diag_start_btn: 'Начать диагностику',
    diag_done_btn: 'Я дочитал(а)',
    diag_quiz_heading: 'Проверка понимания (5 вопросов)',
    diag_submit_btn: 'Рассчитать результат',
    diag_wpm_unit: 'слов / мин',
    diag_comp_label: 'Понимание %',
    diag_cert_btn: 'Скачать сертификат (PNG)',
    diag_retake_btn: 'Пройти снова',
    diag_analytics_btn: 'Открыть аналитику',
    diag_answer_all: 'Ответьте на все 5 вопросов',
    diag_saved_toast: 'Результат диагностики сохранён! +50 XP',
    diag_level_1: 'Уровень 1 — Базовый',
    diag_level_2: 'Уровень 2 — Средний',
    diag_level_3: 'Уровень 3 — Продвинутый',
    cert_presented: 'НАСТОЯЩИЙ СЕРТИФИКАТ ПОДТВЕРЖДАЕТ ДОСТИЖЕНИЕ',
    cert_level_label: 'УРОВЕНЬ',
    cert_date_label: 'ДАТА',
    cert_downloaded_toast: 'PNG сертификат успешно скачан',
    ach_title: 'Достижения (Achievements)',
    ach_subtitle: 'Тренируйтесь ежедневно и откройте все нейро-награды.',
    daily_goal_label: 'Дневная цель',
    streak_days_unit: 'дн. подряд',
    streak_card_title: 'Ежедневный «Огонёк» (Daily Fire Streak)',
    streak_week_title: 'Недельная активность (7 дней)',
    streak_ignited_toast: 'Огонёк зажёгся! {n} дн. подряд!',
    streak_warn_today: 'Выполните 1 тренировку сегодня, чтобы сохранить огонёк',
    streak_done_today: 'Сегодняшний огонёк горит! Непрерывная серия сохранена.',
    streak_tier_0: 'Огонёк ещё не зажжён',
    streak_tier_1: 'Искра (1–2 дня)',
    streak_tier_2: 'Яркий огонь (3–6 дней)',
    streak_tier_3: 'Кибер-огонь (7–29 дней)',
    streak_tier_4: 'Легендарный огонь (30+ дней)',
    badge_unlocked_toast: 'Открыто достижение:',
    badge_first_step_title: 'Первый шаг',
    badge_first_step_desc: 'Завершите минимум 1 тренировку',
    badge_speed_master_title: 'Мастер скорости',
    badge_speed_master_desc: 'Достигните скорости чтения WPM >= 300',
    badge_deep_comp_title: 'Глубокое понимание',
    badge_deep_comp_desc: 'Ответьте на 100% вопросов диагностики верно',
    badge_ers_300_title: '300+ ERS',
    badge_ers_300_desc: 'Наберите эффективную скорость ERS >= 300',
    badge_schulte_sniper_title: 'Снайпер Шульте',
    badge_schulte_sniper_desc: 'Таблица 5×5 быстрее 35 сек и без ошибок',
    badge_steady_reader_title: 'Постоянный читатель',
    badge_steady_reader_desc: 'Завершите не менее 5 тренировочных сессий',
    theme_cyber: 'Cyber Dark',
    theme_slate: 'Deep Slate',
    theme_sepia: 'Warm Sepia',
    theme_changed_toast: 'Тема изменена:',
    stat_total_logs: 'Всего записей',
    stat_unique_users: 'Пользователи',
    stat_avg_ers: 'Средний ERS',
    stat_best_ers: 'Лучший результат',
    podium_title: 'ТОП-3 Подиум Лидеров',
    podium_empty: 'Пройдите WPM Диагностику, чтобы попасть в живой рейтинг',
    chart_title: 'Ваша личная динамика роста ERS',
    chart_empty: 'Пройдите WPM Диагностику, чтобы увидеть динамику результатов',
    chart_single: 'Пройдите тест ещё раз, чтобы построить линию прогресса',
    activity_title: 'Активность пользователей (Real-Time Activity)',
    search_ph: 'Поиск по имени...',
    btn_refresh: 'Обновить',
    btn_csv: 'Скачать CSV',
    col_user: 'Пользователь',
    col_module: 'Действие / Модуль',
    col_time_device: 'Время & Устройство',
    col_level_xp: 'Уровень & XP',
    col_comp: 'Понимание %',
    col_result: 'Результат (WPM / ERS)',
    table_empty: 'Записей активности пока нет',
    directory_title: 'Список уникальных пользователей (User Directory)',
    directory_empty: 'Список пользователей пуст',
    directory_sessions: 'сессий',
    btn_write_dm: 'Написать',
    btn_json: 'Сохранить JSON',
    btn_clear_cache: 'Очистить кэш',
    clear_confirm: 'Удалить все записи из локального кэша?',
    cache_cleared: 'Локальный кэш очищен',
    refreshed_toast: 'Данные аналитики обновлены',
    csv_exported: 'CSV файл загружен',
    json_exported: 'JSON файл сохранён',
    warmup_title: 'Нейро-разминка & Гимнастика для глаз',
    warmup_tab_eyes: 'Гимнастика глаз',
    warmup_tab_fingers: 'Разминка пальцев',
    warmup_tab_brain: 'Фокус внимания',
    warmup_complete_btn: 'Завершить упражнение',
    warmup_done_toast: 'Нейро-разминка завершена! +15 XP',
    warmup_missing_video: 'Видеофайл не найден. Поместите файл по пути:',
    warmup_desc_eyes: 'Не двигая головой, плавно переводите взгляд влево-вправо, вверх-вниз и по траектории восьмёрки (∞) 30–45 секунд. В конце закройте глаза на 5 секунд.',
    warmup_desc_fingers: 'Выполняйте синхронные и асинхронные переключения пальцев обеих рук для активации межполушарных нейронных связей.',
    warmup_desc_brain: 'Выполните квадратное дыхание (4–4–4 сек) и удерживайте концентрацию на центральной точке, расширяя периферическое зрение.',
    auth_subtitle: 'Войдите для сохранения прогресса, чата и участия в рейтинге',
    auth_tab_signin: 'Вход',
    auth_tab_signup: 'Регистрация',
    auth_name_label: 'Ваше имя',
    auth_email_label: 'Электронная почта (Email)',
    auth_pass_label: 'Пароль',
    auth_pass_min: 'Пароль (от 6 символов)',
    auth_pass_confirm: 'Подтвердите пароль',
    auth_pick_avatar: 'Выберите начальный аватар',
    auth_signin_btn: 'Войти',
    auth_signup_btn: 'Создать аккаунт',
    auth_google_btn: 'Войти через Google',
    auth_or: 'или',
    auth_try_guest: 'Попробовать как гость',
    auth_guest_ph: 'Гость Ученик',
    auth_guest_go: 'Войти',
    auth_google_setup: 'Для Google OAuth укажите SUPABASE или GOOGLE_CLIENT_ID в файле app.js',
    auth_welcome: 'Добро пожаловать,',
    auth_logout_toast: 'Вы вышли из аккаунта',
    auth_err_fields: 'Заполните все обязательные поля',
    auth_err_email: 'Введите корректный адрес электронной почты',
    auth_err_pass_len: 'Пароль должен содержать минимум 6 символов',
    auth_err_pass_match: 'Пароли не совпадают',
    auth_err_exists: 'Аккаунт с таким email уже зарегистрирован',
    auth_err_invalid: 'Неверный email или пароль',
    auth_confirm_email: 'Регистрация успешна! Подтвердите почту по ссылке из письма.',
    profile_rec_ers: 'Лучший ERS',
    profile_rec_wpm: 'Лучший WPM',
    profile_rec_sessions: 'Всего сессий',
    profile_rec_streak: 'Рекордный Огонёк',
    profile_next_xp: 'До следующего уровня: осталось {n} XP',
    profile_max_level: 'Достигнут максимальный уровень!',
    profile_roadmap_title: 'Карта уровней (Level Roadmap L1–L6)',
    profile_roadmap_unlocked: 'Открыто',
    profile_roadmap_locked: 'Впереди',
    profile_edit_title: 'Редактирование аккаунта и Аватар',
    profile_name_label: 'Отображаемое имя',
    profile_bio_label: 'Статус / Био',
    profile_bio_ph: 'Цель: 500 WPM',
    profile_bio_empty: 'Статус не задан',
    profile_avatar_label: 'Выбор аватара (20 эмодзи)',
    profile_use_google: 'Фото Google',
    profile_use_initials: 'Инициалы',
    profile_save_btn: 'Сохранить изменения',
    profile_saved_toast: 'Профиль успешно обновлён',
    profile_pass_title: 'Сменить пароль',
    profile_old_pass: 'Текущий пароль',
    profile_new_pass: 'Новый пароль (от 6 символов)',
    profile_confirm_pass: 'Подтвердите новый пароль',
    profile_pass_btn: 'Обновить пароль',
    profile_pass_updated: 'Пароль успешно обновлён',
    profile_pass_wrong_old: 'Текущий пароль указан неверно',
    profile_pass_guest_err: 'В гостевом режиме пароля нет. Зарегистрируйтесь по Email.',
    chat_rooms_title: 'Чаты',
    chat_global_title: 'Общий чат (NeuroRead Community)',
    chat_global_sub: 'Общий канал для всех участников',
    chat_dm_heading: 'Пользователи (Личный чат)',
    chat_user_search_ph: 'Поиск пользователя...',
    chat_share_result: 'Поделиться результатом',
    chat_send_btn: 'Отправить',
    chat_input_ph: 'Напишите сообщение...',
    chat_empty_room: 'В этом чате пока нет сообщений. Напишите первым!',
    chat_no_users: 'Другие пользователи пока не зарегистрированы',
    chat_dm_sub: 'Личные сообщения (Direct Message)',
    chat_online_now: 'В сети',
    chat_shared_prefix: 'Мой результат',
    chat_back_btn: 'Назад',
    mob_nav_rsvp: 'RSVP',
    mob_nav_schulte: 'Шульте',
    mob_nav_practice: 'Тренинг',
    mob_sheet_title: 'Модули тренировок',
    mob_desc_tachisto: 'Зрительная память и вспышки',
    mob_desc_pacer: 'Ритмический метроном и пейсер',
    mob_desc_diag: 'Скорость, понимание % и PNG сертификат',
    mobile_logout: 'Выход',
    paste_modal_title: 'Вставить свой текст',
    paste_ph: 'Вставьте текст для скорочтения...',
    btn_cancel: 'Отмена',
    btn_apply: 'Применить',
    custom_text_loaded: 'Пользовательский текст загружен',
    file_loaded: 'Файл успешно загружен',
    level_up_toast: 'Новый уровень! Поздравляем:'
  },
  en: {
    tab_rsvp: 'RSVP Spritz',
    tab_schulte: 'Schulte Table',
    tab_tachisto: 'Vision & Tachisto',
    tab_pacer: 'Metronome & Pacer',
    tab_diagnostic: 'WPM Diagnostic',
    tab_analytics: 'Analytics',
    tab_chat: 'Chat',
    tab_profile: 'Profile',
    btn_warmup: 'Neuro-Warmup',
    rsvp_title: 'RSVP (Spritz) Speed Reading',
    rsvp_subtitle: 'Keep your eyes locked on the red ORP anchor and absorb words effortlessly.',
    rsvp_speed_label: 'Reading Speed',
    rsvp_start: 'Start (Space)',
    rsvp_stop: 'Pause (Space)',
    rsvp_chunk_label: 'Word Chunk & Focus',
    rsvp_chunk_1: '1 word',
    rsvp_chunk_2: '2 words',
    rsvp_chunk_3: '3 words',
    rsvp_orp_opt: 'Highlight red ORP focus',
    rsvp_punct_opt: 'Pause on punctuation',
    rsvp_library_label: 'Computer Science Library',
    rsvp_paste_btn: 'Paste Text',
    rsvp_file_btn: 'File (.txt / .pdf)',
    rsvp_words_unit: 'words',
    rsvp_done_toast: 'RSVP session completed! +25 XP',
    rsvp_zen_enter: 'Zen Mode',
    rsvp_zen_exit: 'Exit (Esc)',
    pdf_loaded_toast: 'PDF loaded successfully ({n} words)',
    pdf_error_toast: 'Could not extract readable text from PDF',
    pacer_imported_label: 'Imported Document',
    schulte_target_label: 'TARGET ITEM',
    schulte_time_label: 'TIME',
    schulte_errors_label: 'ERRORS',
    schulte_mode_numbers: 'Numbers',
    schulte_mode_gorbov: 'Gorbov (Red/Black)',
    schulte_mode_letters: 'Info-Code (A-Z)',
    schulte_new_btn: 'New Grid',
    schulte_red: 'Red',
    schulte_black: 'Black',
    schulte_done_title: 'Grid completed!',
    schulte_done_toast: 'Schulte table completed! +30 XP',
    tachisto_title: 'Visual Memory & Tachistoscope',
    tachisto_subtitle: 'Recognize flashed numbers or CS terms in milliseconds and type what you saw.',
    tachisto_round_lbl: 'Round',
    tachisto_acc_lbl: 'Accuracy',
    tachisto_mode_lbl: 'Training Mode',
    tachisto_mode_nums: 'Numbers',
    tachisto_mode_terms: 'IT Terms',
    tachisto_speed_lbl: 'Flash Exposure',
    tachisto_len_lbl: 'Difficulty (Digits)',
    tachisto_ready_hint: 'Press "Flash" to begin the round',
    tachisto_input_ph: 'Type what you saw...',
    tachisto_flash_btn: 'Flash',
    tachisto_check_btn: 'Check',
    tachisto_correct: 'Correct!',
    tachisto_wrong: 'Missed. Expected:',
    tachisto_session_done: 'Tachistoscope set completed! +20 XP',
    tachisto_digits_unit: 'digits',
    pacer_metro_title: 'Rhythmic Metronome (Web Audio)',
    pacer_metro_desc: 'Auditory beat engineered to suppress subvocalization during reading.',
    pacer_metro_start: 'Start Metronome',
    pacer_metro_stop: 'Stop Metronome',
    pacer_sync_opt: 'Sync beat with optical pacer',
    pacer_opt_title: 'Optical Pacer',
    pacer_opt_desc: 'Track the highlighted active line smoothly from top to bottom.',
    pacer_start: 'Start Pacer',
    pacer_stop: 'Stop Pacer',
    pacer_line_unit: 'Line',
    pacer_done_toast: 'Optical pacer completed! +20 XP',
    diag_title: 'WPM & ERS Diagnostic',
    diag_subtitle: 'Read the timed passage and answer 5 comprehension questions to compute your ERS.',
    diag_start_btn: 'Start Diagnostic',
    diag_done_btn: 'Finished Reading',
    diag_quiz_heading: 'Comprehension Check (5 Questions)',
    diag_submit_btn: 'Calculate Score',
    diag_wpm_unit: 'words / min',
    diag_comp_label: 'Comprehension %',
    diag_cert_btn: 'Download Certificate (PNG)',
    diag_retake_btn: 'Retake Test',
    diag_analytics_btn: 'Open Analytics',
    diag_answer_all: 'Please answer all 5 questions',
    diag_saved_toast: 'Diagnostic saved! +50 XP',
    diag_level_1: 'Level 1 — Foundation',
    diag_level_2: 'Level 2 — Intermediate',
    diag_level_3: 'Level 3 — Advanced',
    cert_presented: 'THIS CERTIFICATE IS PROUDLY PRESENTED TO',
    cert_level_label: 'LEVEL',
    cert_date_label: 'DATE',
    cert_downloaded_toast: 'PNG certificate downloaded',
    ach_title: 'Achievements',
    ach_subtitle: 'Train daily and unlock all six neuro-reading badges.',
    daily_goal_label: 'Daily Goal',
    streak_days_unit: 'day streak',
    streak_card_title: 'Daily Fire Streak',
    streak_week_title: 'Weekly Activity (7 Days)',
    streak_ignited_toast: 'Flame ignited! {n} days in a row!',
    streak_warn_today: 'Complete 1 exercise today to keep your fire streak alive',
    streak_done_today: 'Today’s flame is lit! Your daily streak is safe.',
    streak_tier_0: 'Flame not lit yet',
    streak_tier_1: 'Spark Flame (1–2 days)',
    streak_tier_2: 'Blazing Red Flame (3–6 days)',
    streak_tier_3: 'Cyber Violet Flame (7–29 days)',
    streak_tier_4: 'Legendary Flame (30+ days)',
    badge_unlocked_toast: 'Achievement unlocked:',
    badge_first_step_title: 'First Step',
    badge_first_step_desc: 'Complete at least 1 training session',
    badge_speed_master_title: 'Speed Master',
    badge_speed_master_desc: 'Reach a reading speed of WPM >= 300',
    badge_deep_comp_title: 'Deep Comprehension',
    badge_deep_comp_desc: 'Score 100% accuracy in WPM Diagnostic',
    badge_ers_300_title: '300+ ERS',
    badge_ers_300_desc: 'Achieve Effective Reading Speed >= 300',
    badge_schulte_sniper_title: 'Schulte Sniper',
    badge_schulte_sniper_desc: 'Finish 5×5 table under 35s with 0 errors',
    badge_steady_reader_title: 'Steady Reader',
    badge_steady_reader_desc: 'Complete at least 5 training sessions',
    theme_cyber: 'Cyber Dark',
    theme_slate: 'Deep Slate',
    theme_sepia: 'Warm Sepia',
    theme_changed_toast: 'Theme switched:',
    stat_total_logs: 'Total Logs',
    stat_unique_users: 'Registered Users',
    stat_avg_ers: 'Average ERS',
    stat_best_ers: 'Best Result',
    podium_title: 'TOP-3 Leaders Podium',
    podium_empty: 'Complete a WPM Diagnostic to appear on the Live Leaderboard',
    chart_title: 'Your Personal ERS Growth Trend',
    chart_empty: 'Take a WPM Diagnostic to view your ERS progression chart',
    chart_single: 'Take the diagnostic once more to plot a trend line',
    activity_title: 'Real-Time User Activity',
    search_ph: 'Search by name...',
    btn_refresh: 'Refresh',
    btn_csv: 'Export CSV',
    col_user: 'User',
    col_module: 'Action / Module',
    col_time_device: 'Time & Device',
    col_level_xp: 'Level & XP',
    col_comp: 'Comp %',
    col_result: 'Result (WPM / ERS)',
    table_empty: 'No activity logs yet',
    directory_title: 'Unique Users Directory',
    directory_empty: 'No users recorded yet',
    directory_sessions: 'sessions',
    btn_write_dm: 'Message',
    btn_json: 'Save JSON',
    btn_clear_cache: 'Clear Cache',
    clear_confirm: 'Clear all records stored in local cache?',
    cache_cleared: 'Local cache cleared',
    refreshed_toast: 'Analytics refreshed',
    csv_exported: 'CSV exported',
    json_exported: 'JSON exported',
    warmup_title: 'Neuro-Warmup & Eye Gymnastics',
    warmup_tab_eyes: 'Eye Gymnastics',
    warmup_tab_fingers: 'Finger Drill',
    warmup_tab_brain: 'Focus Drill',
    warmup_complete_btn: 'Complete Exercise',
    warmup_done_toast: 'Neuro-warmup completed! +15 XP',
    warmup_missing_video: 'Video file not found. Place the MP4 at:',
    warmup_desc_eyes: 'Keep your head still and move your eyes horizontally, vertically, and in a smooth figure-eight (∞) for 30–45 seconds, then rest with closed eyes for 5 seconds.',
    warmup_desc_fingers: 'Alternate coordinated finger patterns with both hands to stimulate inter-hemispheric neural readiness before speed reading.',
    warmup_desc_brain: 'Practice box breathing (4s inhale, 4s hold, 4s exhale) while softening gaze onto a single center point to expand peripheral vision.',
    auth_subtitle: 'Sign in to save XP progress, chat, and join the live leaderboard',
    auth_tab_signin: 'Sign In',
    auth_tab_signup: 'Sign Up',
    auth_name_label: 'Full Name',
    auth_email_label: 'Email Address',
    auth_pass_label: 'Password',
    auth_pass_min: 'Password (6+ chars)',
    auth_pass_confirm: 'Confirm Password',
    auth_pick_avatar: 'Choose starter avatar',
    auth_signin_btn: 'Sign In',
    auth_signup_btn: 'Create Account',
    auth_google_btn: 'Sign in with Google',
    auth_or: 'or',
    auth_try_guest: 'Try as Guest',
    auth_guest_ph: 'Guest Learner',
    auth_guest_go: 'Enter',
    auth_google_setup: 'Set SUPABASE or GOOGLE_CLIENT_ID in app.js to enable Google OAuth',
    auth_welcome: 'Welcome,',
    auth_logout_toast: 'Signed out successfully',
    auth_err_fields: 'Please fill in all required fields',
    auth_err_email: 'Please enter a valid email address',
    auth_err_pass_len: 'Password must be at least 6 characters',
    auth_err_pass_match: 'Passwords do not match',
    auth_err_exists: 'An account with this email already exists',
    auth_err_invalid: 'Invalid email or password',
    auth_confirm_email: 'Account created! Please check your email to confirm.',
    profile_rec_ers: 'Best ERS',
    profile_rec_wpm: 'Best WPM',
    profile_rec_sessions: 'Total Sessions',
    profile_rec_streak: 'Record Flame',
    profile_next_xp: 'Next level in {n} XP',
    profile_max_level: 'Maximum level achieved!',
    profile_roadmap_title: 'Level Roadmap (L1–L6)',
    profile_roadmap_unlocked: 'Unlocked',
    profile_roadmap_locked: 'Upcoming',
    profile_edit_title: 'Edit Account & Avatar',
    profile_name_label: 'Display Name',
    profile_bio_label: 'Status / Bio',
    profile_bio_ph: 'Goal: 500 WPM',
    profile_bio_empty: 'No status set yet',
    profile_avatar_label: 'Select Avatar (20 Emojis)',
    profile_use_google: 'Google Photo',
    profile_use_initials: 'Initials',
    profile_save_btn: 'Save Changes',
    profile_saved_toast: 'Profile updated successfully',
    profile_pass_title: 'Change Password',
    profile_old_pass: 'Current Password',
    profile_new_pass: 'New Password (6+ chars)',
    profile_confirm_pass: 'Confirm New Password',
    profile_pass_btn: 'Update Password',
    profile_pass_updated: 'Password updated successfully',
    profile_pass_wrong_old: 'Current password is incorrect',
    profile_pass_guest_err: 'Guest accounts have no password. Register with Email.',
    chat_rooms_title: 'Chats',
    chat_global_title: 'Community Chat (NeuroRead)',
    chat_global_sub: 'Public channel for all learners & students',
    chat_dm_heading: 'Users (Direct Message)',
    chat_user_search_ph: 'Search users...',
    chat_share_result: 'Share My Score',
    chat_send_btn: 'Send',
    chat_input_ph: 'Write a message...',
    chat_empty_room: 'No messages here yet. Start the conversation!',
    chat_no_users: 'No other registered users yet',
    chat_dm_sub: 'Direct Message',
    chat_online_now: 'Online',
    chat_shared_prefix: 'My Score',
    chat_back_btn: 'Back',
    mob_nav_rsvp: 'RSVP',
    mob_nav_schulte: 'Schulte',
    mob_nav_practice: 'Train',
    mob_sheet_title: 'Training Modules',
    mob_desc_tachisto: 'Visual memory & flash drills',
    mob_desc_pacer: 'Rhythmic metronome & optical pacer',
    mob_desc_diag: 'Speed, comprehension % & PNG certificate',
    mobile_logout: 'Sign Out',
    paste_modal_title: 'Paste Custom Text',
    paste_ph: 'Paste your reading text here...',
    btn_cancel: 'Cancel',
    btn_apply: 'Apply',
    custom_text_loaded: 'Custom text loaded',
    file_loaded: 'Text file loaded',
    level_up_toast: 'Level Up! Congratulations:'
  }
};

const CS_LIBRARY = {
  kz: [
    {
      id: 'db',
      title: 'Деректер қоры, Реляциялық модель & SQL',
      text: 'Реляциялық деректер қоры ақпаратты өзара байланысқан кестелер түрінде сақтайды. Әр кесте жолдардан және бағандардан тұрады, ал бастапқы кілт әрбір жазбаны бірегей анықтайды. Сыртқы кілттер кестелер арасындағы сілтемелік тұтастықты қамтамасыз етеді. Құрылымдалған сұраныс тілі SQL деректерді іздеуге, сүзуге, біріктіруге және жаңартуға мүмкіндік береді. Индекстер миллиондаған жазба ішінен қажетті ақпаратты миллисекунд ішінде табуға көмектеседі. Нормализация процесі деректердің қайталануын азайтып, аномалиялардың алдын алады. Транзакциялар ACID қағидаларына сүйеніп, жүйе істен шыққан жағдайда да деректердің сенімді сақталуына кепілдік береді.'
    },
    {
      id: 'algo',
      title: 'Алгоритмдер және күрделілік',
      text: 'Алгоритм — белгілі бір есепті шешуге бағытталған нақты әрі аяқталатын қадамдар тізбегі. Бағдарламалау тәжірибесінде алгоритмнің тиімділігі уақыттық және жадтық күрделілік арқылы бағаланады. Үлкен О нотациясы кіріс деректер көлемі өскен сайын орындалу уақытының қалай өзгеретінін сипаттайды. Екілік іздеу сұрыпталған массивте логарифмдік күрделілікпен жұмыс істейді, бұл сызықтық іздеуден әлдеқайда жылдам. Динамикалық бағдарламалау күрделі есепті кіші бөліктерге бөліп, аралық нәтижелерді жадта сақтау арқылы қайта есептеуді болдырмайды. Граф алгоритмдері навигация, маршруттау және әлеуметтік желілерді талдау саласында кеңінен қолданылады.'
    },
    {
      id: 'ai',
      title: 'Жасанды интеллект негіздері',
      text: 'Жасанды интеллект компьютерлік жүйелерге деректерден үйренуге, заңдылықтарды тануға және күрделі шешімдер қабылдауға мүмкіндік береді. Машиналық оқыту бағытталған, бағытталмаған және бекіту арқылы оқыту әдістеріне бөлінеді. Терең нейрондық желілер көпқабатты математикалық түрлендірулер көмегімен бейнені, дауысты және табиғи тілді жоғары дәлдікпен өңдейді. Трансформер архитектурасы зейін механизмін қолданып, үлкен мәтіндердегі контекстік байланыстарды тиімді меңгереді. Заманауи жасанды интеллект медициналық диагностикада, білім беру тренажерлерінде және ғылыми зерттеулерді жеделдетуде шешуші рөл атқарады.'
    },
    {
      id: 'cyber',
      title: 'Киберқауіпсіздік',
      text: 'Киберқауіпсіздік ақпараттық жүйелерді, желілерді және жеке деректерді рұқсатсыз қол жеткізуден қорғауға бағытталған. Негізгі қорғаныс моделі құпиялылық, тұтастық және қолжетімділік қағидаттарына негізделеді. Шифрлау алгоритмдері деректерді тасымалдау және сақтау кезінде бөгде тұлғалардың оқуынан сақтайды. Көпфакторлы аутентификация құпиясөз ұрланған жағдайда да аккаунтқа кіруге тосқауыл қояды. Фишинг шабуылдары көбіне адам факторына сүйенетіндіктен, цифрлық гигиена мен күдікті сілтемелерді тексеру аса маңызды. Тұрақты жаңартулар мен резервтік көшірмелер жүйенің төзімділігін арттырады.'
    },
    {
      id: 'net',
      title: 'Желілік хаттамалар',
      text: 'Желілік хаттамалар компьютерлер мен серверлер арасындағы деректер алмасу ережелерін белгілейді. TCP хаттамасы пакеттердің толық әрі дұрыс ретпен жетуін бақылайды, ал UDP бейнеқоңырау мен ойындар сияқты жылдамдық маңызды қызметтерде қолданылады. IP мекенжайы желідегі әрбір құрылғыны сәйкестендіріп, пакеттерді дұрыс бағыттауға мүмкіндік береді. DNS жүйесі адамға түсінікті домен атауларын сандық IP мекенжайларға түрлендіреді. HTTPS хаттамасы TLS шифрлауын қолданып, браузер мен веб-сервер арасындағы байланысты қауіпсіз етеді.'
    }
  ],
  ru: [
    {
      id: 'db',
      title: 'Базы данных, Реляционная модель и SQL',
      text: 'Реляционная база данных хранит информацию в виде взаимосвязанных таблиц. Каждая таблица состоит из строк и столбцов, а первичный ключ однозначно идентифицирует любую запись. Внешние ключи поддерживают ссылочную целостность между таблицами. Язык структурированных запросов SQL позволяет фильтровать, объединять, агрегировать и обновлять данные. Индексы ускоряют поиск нужных строк среди миллионов записей до долей миллисекунды. Нормализация устраняет избыточность и предотвращает аномалии обновления. Транзакции следуют принципам ACID, гарантируя надёжность данных даже при сбоях оборудования.'
    },
    {
      id: 'algo',
      title: 'Алгоритмы и сложность',
      text: 'Алгоритм представляет собой точную последовательность шагов для решения вычислительной задачи. На практике качество алгоритма оценивают по временной и пространственной сложности. Асимптотическая нотация Big-O описывает скорость роста вычислений при увеличении объёма входных данных. Бинарный поиск в отсортированном массиве работает за логарифмическое время, существенно опережая линейный перебор. Динамическое программирование разбивает сложную задачу на подзадачи и сохраняет промежуточные результаты в памяти. Алгоритмы на графах лежат в основе навигации, сетевой маршрутизации и рекомендательных систем.'
    },
    {
      id: 'ai',
      title: 'Основы искусственного интеллекта',
      text: 'Искусственный интеллект позволяет вычислительным системам обучаться на данных, выявлять скрытые закономерности и принимать решения. Машинное обучение включает обучение с учителем, без учителя и обучение с подкреплением. Глубокие нейронные сети применяют многослойные преобразования для распознавания изображений, речи и текста. Архитектура трансформеров использует механизм внимания, эффективно связывая контекст на больших расстояниях. Сегодня технологии искусственного интеллекта ускоряют медицинскую диагностику, персонализируют обучение и автоматизируют сложный инженерный анализ.'
    },
    {
      id: 'cyber',
      title: 'Кибербезопасность',
      text: 'Кибербезопасность охватывает методы защиты информационных систем, сетей и персональных данных от несанкционированного доступа. Фундаментальная модель строится на триаде конфиденциальности, целостности и доступности. Современные криптографические алгоритмы шифруют данные как при передаче, так и при хранении. Многофакторная аутентификация защищает учётную запись даже в случае компрометации пароля. Поскольку фишинг использует психологические приёмы, цифровая гигиена и проверка доменов критически важны. Регулярные обновления и резервные копии снижают риски простоев и потерь.'
    },
    {
      id: 'net',
      title: 'Сетевые протоколы',
      text: 'Сетевые протоколы задают строгие правила обмена пакетами между компьютерами и серверами. Протокол TCP гарантирует целостность и правильный порядок доставки данных, тогда как UDP выбирают для видеосвязи и потоковых сервисов с минимальной задержкой. IP-адресация обеспечивает уникальную идентификацию узлов и маршрутизацию трафика через интернет. Система DNS преобразует понятные человеку доменные имена в числовые адреса серверов. Протокол HTTPS поверх TLS защищает соединение между браузером и веб-приложением от перехвата и подмены.'
    }
  ],
  en: [
    {
      id: 'db',
      title: 'Databases, Relational Model & SQL',
      text: 'A relational database organizes information into structured tables connected by logical keys. Each table consists of rows and columns, where a primary key uniquely identifies every record. Foreign keys enforce referential integrity across related entities. Structured Query Language enables engineers to filter, join, aggregate, and update data with precision. Indexes accelerate lookups across millions of rows down to milliseconds. Normalization removes unnecessary duplication and prevents update anomalies. Transactions uphold ACID guarantees so critical records remain consistent even during unexpected hardware failures.'
    },
    {
      id: 'algo',
      title: 'Algorithms & Complexity',
      text: 'An algorithm is a finite, unambiguous sequence of steps engineered to solve a computational problem. Software engineers evaluate efficiency through time complexity and memory consumption. Big-O notation characterizes how execution cost scales as input size grows. Binary search inspects sorted arrays in logarithmic time, dramatically outperforming linear scans. Dynamic programming decomposes overlapping subproblems and caches intermediate answers to eliminate redundant work. Graph algorithms power route planning, network packet delivery, dependency resolution, and modern social network analytics.'
    },
    {
      id: 'ai',
      title: 'Foundations of Artificial Intelligence',
      text: 'Artificial intelligence empowers software systems to learn from examples, uncover statistical patterns, and make informed predictions. Machine learning spans supervised training, unsupervised clustering, and reinforcement learning through feedback signals. Deep neural networks stack nonlinear layers to interpret images, speech, and natural language with remarkable accuracy. Transformer architectures rely on self-attention mechanisms to model long-range context across entire documents. Today intelligent systems accelerate medical imaging, personalize adaptive learning tools, and streamline scientific discovery worldwide.'
    },
    {
      id: 'cyber',
      title: 'Cybersecurity',
      text: 'Cybersecurity protects computer networks, applications, and personal records from unauthorized intrusion or disruption. Security engineering revolves around confidentiality, integrity, and availability. Strong encryption algorithms safeguard sensitive information both in transit and at rest. Multi-factor authentication blocks account takeover even when passwords leak in external breaches. Because phishing targets human attention rather than software bugs, verifying URLs and practicing digital hygiene remain essential. Timely security patches and isolated backups preserve resilience against ransomware and outages.'
    },
    {
      id: 'net',
      title: 'Network Protocols',
      text: 'Network protocols define standardized rules governing how computers format, transmit, and verify packets across the internet. TCP ensures reliable, ordered delivery with automatic retransmission, whereas UDP prioritizes low latency for live video calls and online games. IP addresses uniquely identify hosts and guide routers across global backbones. The Domain Name System translates memorable hostnames into numerical network addresses within milliseconds. HTTPS wraps web traffic inside TLS encryption, protecting browsers and servers against eavesdropping and tampering.'
    }
  ]
};

const DIAGNOSTIC_DATA = {
  kz: [
    {
      level: 1,
      title: 'Ақпараттық дәуірдегі жылдам оқу және ми икемділігі',
      text: 'Заманауи цифрлық әлемде адам күн сайын мыңдаған сөзден тұратын жаңалықтарды, оқу материалдарын және техникалық нұсқаулықтарды оқиды. Дәстүрлі оқу кезінде көптеген адамдар әр сөзді іштей дауыстап оқиды, бұл құбылыс субвокализация деп аталады. Субвокализация оқу жылдамдығын шамамен минутына екі жүз сөз деңгейінде шектеп тастайды, өйткені сөйлеу аппараты көру жүйесіне қарағанда әлдеқайда баяу жұмыс істейді. Тағы бір кедергі — регрессия, яғни көздің оқылған сөздерге еріксіз қайта оралуы. Нейробиологиялық зерттеулер адам миының нейропластикалық қабілеті жоғары екенін дәлелдеді. Күніне небәрі он бес минут бойы Шульте кестесі мен RSVP технологиясын қолданып жаттығу арқылы перифериялық көру өрісін едәуір кеңейтуге болады. Нәтижесінде көз бір тоқтағанда бір сөз емес, тұтас мағыналық топты қабылдай бастайды. Алайда жылдамдық жалғыз мақсат болмауы тиіс. Тиімді оқу көрсеткіші ERS жылдамдық пен мәтінді түсіну пайызының көбейтіндісі ретінде есептеледі. Сондықтан шын мәнінде нәтижелі оқырман мәтінді тез шолып қана қоймай, оның басты идеясы мен фактілерін дәл есте сақтайды.',
      questions: [
        { q: 'Әр сөзді іштей дауыстап оқу құбылысы қалай аталады?', options: ['Регрессия', 'Субвокализация', 'Периферия', 'Транзакция'], answer: 1 },
        { q: 'Субвокализация оқу жылдамдығын шамамен қай деңгейде шектейді?', options: ['100 сөз/мин', '200 сөз/мин', '450 сөз/мин', '600 сөз/мин'], answer: 1 },
        { q: 'Регрессия дегеніміз не?', options: ['Көздің оқылған сөздерге қайта оралуы', 'Мәтінді дауыстап оқу', 'Жад көлемінің өсуі', 'Тыныс белгісінде тоқтау'], answer: 0 },
        { q: 'Перифериялық көруді кеңейту үшін күніне қанша минут жаттығу ұсынылады?', options: ['5 минут', '15 минут', '45 минут', '60 минут'], answer: 1 },
        { q: 'ERS көрсеткіші қалай есептеледі?', options: ['WPM + Түсіну %', 'WPM / Түсіну %', 'Жылдамдық пен түсіну пайызының көбейтіндісі', 'Тек оқу уақыты бойынша'], answer: 2 }
      ]
    },
    {
      level: 2,
      title: 'Бұлттық есептеулер және заманауи веб-архитектура',
      text: 'Бұлттық есептеулер соңғы онжылдықта бағдарламалық жасақтаманы әзірлеу мен орналастыру тәсілін түбегейлі өзгертті. Бұрын компаниялар өз серверлерін сатып алып, оларды салқындату мен қызмет көрсетуге үлкен қаржы жұмсайтын. Бүгінде инфрақұрылым, платформа және бағдарламалық жасақтама бұлттық қызмет ретінде сұраныс бойынша беріледі. Мұндай тәсіл шағын стартаптарға да миллиондаған қолданушыға қызмет көрсететін жүйелерді санаулы минутта іске қосуға жол ашты. Заманауи статикалық SPA қосымшалары контент жеткізу желісі CDN арқылы әлемнің әр түкпіріндегі серверлерге таратылады. Қолданушы сайтты ашқанда файлдар географиялық тұрғыдан ең жақын түйіннен жүктеледі, бұл кідірісті айтарлықтай азайтады. Деректерді нақты уақытта сақтау үшін бұлттық реляциялық деректер қорлары мен Row Level Security қауіпсіздік саясаттары қолданылады. Сонымен қатар микросервистік архитектура жүйені тәуелсіз модульдерге бөлуге мүмкіндік береді. Егер бір модульге жүктеме артса, автоматты масштабтау тек сол бөліктің ресурсын кеңейтіп, бүкіл қосымшаның үздіксіз жұмысын сақтайды.',
      questions: [
        { q: 'CDN желісі SPA қосымшасының жылдамдығын қалай арттырады?', options: ['Файлдарды ең жақын географиялық түйіннен жүктейді', 'JavaScript кодын өшіреді', 'Деректер қорын жояды', 'Браузер кэшін шектейді'], answer: 0 },
        { q: 'Бұлттық есептеулерге дейін компаниялар қандай шығынға тап болды?', options: ['Тек домен сатып алу', 'Өз серверлерін сатып алу, салқындату және қызмет көрсету', 'Интернетті өшіру', 'Кодты қағазға басу'], answer: 1 },
        { q: 'Деректер қорындағы қауіпсіздікті басқару үшін мәтінде не аталған?', options: ['Local Proxy', 'Row Level Security', 'Static Routing', 'Binary Search'], answer: 1 },
        { q: 'Микросервистік архитектураның негізгі артықшылығы қандай?', options: ['Жүйені тәуелсіз модульдерге бөлу', 'Барлық кодты бір файлда ұстау', 'Интернетсіз сервер жасау', 'Деректерді шифрламау'], answer: 0 },
        { q: 'Бір модульге жүктеме артқанда автоматты масштабтау не істейді?', options: ['Бүкіл сайтты өшіреді', 'Тек сол бөліктің ресурсын кеңейтеді', 'Қолданушыларды бұғаттайды', 'Ескі деректерді өшіреді'], answer: 1 }
      ]
    },
    {
      level: 3,
      title: 'Кванталық есептеулер мен криптографияның болашағы',
      text: 'Классикалық компьютерлер ақпаратты нөл немесе бір күйінде ғана бола алатын биттер арқылы өңдейді. Ал кванттық компьютерлер суперпозиция қасиетіне ие кубиттерге сүйенеді, яғни бір кубит өлшенгенге дейін нөл мен бірдің сызықтық комбинациясында бола алады. Бірнеше кубит өзара кванттық шырмалу күйіне түскенде, есептеу кеңістігі экспоненциалды түрде ұлғаяды. Бұл ерекшелік химиялық молекулаларды модельдеуде, күрделі логистикалық оңтайландыруда және жаңа материалдар жасауда бұрын-соңды болмаған мүмкіндіктер ашады. Дегенмен кванттық революция ақпараттық қауіпсіздікке елеулі сынақ әкеледі. Шор алгоритмі жеткілікті қуатты кванттық компьютерде үлкен сандарды жай көбейткіштерге тез жіктей алады, ал бұл бүгінгі RSA асимметриялық шифрлауының негізін осал етеді. Осы қауіптің алдын алу үшін криптографтар посткванттық криптография стандарттарын әзірлеп жатыр. Жаңа алгоритмдер көпөлшемді торлар математикасына негізделіп, классикалық және кванттық шабуылдардың екеуіне де төтеп беруге бағытталған. Сондықтан болашақ инженерлер қауіпсіз жүйе құруда криптографиялық икемділікті басты талап ретінде қарастырады.',
      questions: [
        { q: 'Кубиттің классикалық биттен басты айырмашылығы неде?', options: ['Тек нөл күйінде болады', 'Суперпозиция арқылы нөл мен бірдің комбинациясында бола алады', 'Электр тогын қажет етпейді', 'Тек мәтін сақтайды'], answer: 1 },
        { q: 'Кванттық шырмалу есептеу кеңістігіне қалай әсер етеді?', options: ['Сызықтық азайтады', 'Өзгеріссіз қалдырады', 'Экспоненциалды түрде ұлғайтады', 'Тек екі есе арттырады'], answer: 2 },
        { q: 'RSA шифрлауына қай кванттық алгоритм қауіп төндіреді?', options: ['Дейкстра алгоритмі', 'Шор алгоритмі', 'Фишер–Йетс алгоритмі', 'Сорттау алгоритмі'], answer: 1 },
        { q: 'Посткванттық криптографияның жаңа алгоритмдері неге негізделген?', options: ['Көпөлшемді торлар математикасына', 'Қарапайым парольдерге', 'Екілік іздеуге', 'HTML тегтеріне'], answer: 0 },
        { q: 'Болашақ инженерлер үшін мәтінде аталған басты талап қандай?', options: ['Криптографиялық икемділік', 'Дизайн түсі', 'Сервер салмағы', 'Тек офлайн жұмыс'], answer: 0 }
      ]
    }
  ],
  ru: [
    {
      level: 1,
      title: 'Скорочтение и нейропластичность в цифровую эпоху',
      text: 'В современном цифровом мире человек ежедневно сталкивается с огромными потоками новостей, учебных материалов и технической документации. При традиционном чтении большинство людей проговаривают каждое слово про себя, и это явление называется субвокализацией. Субвокализация ограничивает скорость чтения примерно двумястами словами в минуту, поскольку речевой аппарат работает значительно медленнее зрительной коры мозга. Вторым серьёзным препятствием выступает регрессия, то есть непроизвольный возврат взгляда к уже прочитанным фрагментам строки. Исследования нейробиологов подтверждают высокую нейропластичность человеческого мозга в любом возрасте. Всего пятнадцать минут ежедневных упражнений с таблицами Шульте и технологией RSVP заметно расширяют периферическое поле зрения. В результате за одну фиксацию глаз начинает охватывать не отдельное слово, а целую смысловую группу. Однако сама по себе скорость не должна становиться единственной целью. Эффективная скорость чтения ERS рассчитывается как произведение скорости WPM на процент понимания текста. Поэтому по-настоящему сильный читатель не просто быстро просматривает страницы, но и точно запоминает ключевые идеи, логику и факты.',
      questions: [
        { q: 'Как называется внутреннее проговаривание слов при чтении?', options: ['Регрессия', 'Субвокализация', 'Фиксация', 'Индексация'], answer: 1 },
        { q: 'На каком примерном уровне субвокализация ограничивает скорость чтения?', options: ['100 слов/мин', '200 слов/мин', '450 слов/мин', '700 слов/мин'], answer: 1 },
        { q: 'Что такое регрессия в контексте чтения?', options: ['Возврат взгляда к уже прочитанным словам', 'Чтение вслух', 'Увеличение словарного запаса', 'Пауза на точке'], answer: 0 },
        { q: 'Сколько минут ежедневных тренировок упомянуто для расширения периферического зрения?', options: ['5 минут', '15 минут', '40 минут', '90 минут'], answer: 1 },
        { q: 'Как вычисляется показатель ERS?', options: ['WPM плюс понимание', 'WPM разделить на время', 'Произведение WPM и процента понимания', 'Количество прочитанных страниц'], answer: 2 }
      ]
    },
    {
      level: 2,
      title: 'Облачные вычисления и современная веб-архитектура',
      text: 'За последнее десятилетие облачные вычисления радикально изменили способы создания, тестирования и запуска программного обеспечения. Раньше организациям приходилось закупать собственные физические серверы, обеспечивать их охлаждение, резервное питание и круглосуточное обслуживание. Сегодня вычислительные мощности, платформы и базы данных предоставляются по запросу как масштабируемые облачные сервисы. Такой подход позволил даже небольшим командам запускать приложения для миллионов пользователей за считанные минуты. Современные статические SPA-приложения распространяются через сети доставки контента CDN по серверам на разных континентах. Когда пользователь открывает веб-страницу, файлы загружаются с географически ближайшего узла, что резко снижает сетевую задержку. Для хранения данных в реальном времени применяются облачные реляционные базы данных с политиками безопасности Row Level Security. Кроме того, микросервисная архитектура позволяет разделить крупную систему на независимые модули. Если нагрузка на один из сервисов внезапно возрастает, автоматическое масштабирование выделяет дополнительные ресурсы именно этому модулю, сохраняя стабильность всей платформы.',
      questions: [
        { q: 'За счёт чего CDN ускоряет загрузку SPA-приложения?', options: ['Загружает файлы с географически ближайшего узла', 'Отключает CSS стили', 'Сжимает экран пользователя', 'Удаляет кэш браузера'], answer: 0 },
        { q: 'Какие затраты требовались компаниям до перехода в облако?', options: ['Покупка, охлаждение и обслуживание собственных серверов', 'Только регистрация домена', 'Печать исходного кода', 'Отключение интернета'], answer: 0 },
        { q: 'Какой механизм безопасности баз данных упоминается в тексте?', options: ['Static DNS', 'Row Level Security', 'Plain Text Auth', 'Manual Sync'], answer: 1 },
        { q: 'В чём преимущество микросервисной архитектуры?', options: ['Разделение системы на независимые модули', 'Объединение всего кода в один скрипт', 'Отказ от баз данных', 'Работа без браузера'], answer: 0 },
        { q: 'Что делает автоматическое масштабирование при росте нагрузки на один модуль?', options: ['Перезагружает весь сайт', 'Выделяет ресурсы именно этому модулю', 'Блокирует новых пользователей', 'Удаляет старые записи'], answer: 1 }
      ]
    },
    {
      level: 3,
      title: 'Квантовые вычисления и будущее криптографии',
      text: 'Классические компьютеры обрабатывают информацию с помощью битов, каждый из которых в конкретный момент находится либо в состоянии нуля, либо единицы. Квантовые компьютеры опираются на кубиты, обладающие свойством суперпозиции: до момента измерения кубит способен представлять линейную комбинацию обоих базовых состояний одновременно. Когда несколько кубитов связываются через квантовую запутанность, объём вычислительного пространства растёт экспоненциально. Эта особенность открывает прорывные перспективы в моделировании молекул для фармацевтики, сложной логистической оптимизации и проектировании новых материалов. Однако квантовая революция несёт серьёзный вызов для информационной безопасности. Алгоритм Шора на достаточно мощном квантовом процессоре способен быстро раскладывать огромные целые числа на простые множители, что ставит под угрозу стойкость классического шифрования RSA. Чтобы опередить этот риск, криптографы разрабатывают стандарты постквантовой криптографии. Новые схемы опираются на математику многомерных решёток и рассчитаны на защиту как от классических, так и от квантовых атак. Поэтому криптографическая гибкость становится обязательным требованием для инженеров защищённых систем будущего.',
      questions: [
        { q: 'Чем кубит принципиально отличается от классического бита?', options: ['Может хранить только ноль', 'Находится в суперпозиции нуля и единицы до измерения', 'Не требует алгоритмов', 'Работает только в браузере'], answer: 1 },
        { q: 'Как квантовая запутанность влияет на вычислительное пространство?', options: ['Уменьшает его вдвое', 'Не меняет размер', 'Увеличивает экспоненциально', 'Делает его линейным'], answer: 2 },
        { q: 'Какой алгоритм угрожает классическому шифрованию RSA?', options: ['Алгоритм Дейкстры', 'Алгоритм Шора', 'Сортировка слиянием', 'Хеширование'], answer: 1 },
        { q: 'На какой математической основе строятся упомянутые постквантовые алгоритмы?', options: ['Многомерные решётки', 'Простые таблицы умножения', 'Линейный поиск', 'Регулярные выражения'], answer: 0 },
        { q: 'Какое требование названо обязательным для инженеров защищённых систем будущего?', options: ['Криптографическая гибкость', 'Минимальный размер шрифта', 'Локальное хранение на дисках', 'Отказ от сетей'], answer: 0 }
      ]
    }
  ],
  en: [
    {
      level: 1,
      title: 'Speed Reading and Neuroplasticity in the Digital Age',
      text: 'In the modern digital era, learners and engineers process thousands of words every day across technical documentation, research articles, and instant messages. During traditional reading, most people silently pronounce every word inside their head, a habit known as subvocalization. Subvocalization caps reading speed near two hundred words per minute because vocal motor pathways move far more slowly than visual processing. Another common bottleneck is regression, the unconscious habit of flicking the eyes backward to re-read words already seen. Neuroscience research confirms that the human brain retains strong neuroplasticity throughout life. Just fifteen minutes of daily practice with Schulte tables and RSVP drills can noticeably widen peripheral vision. Over time, each eye fixation captures meaningful phrase chunks instead of single isolated words. Yet raw speed should never be pursued in isolation. Effective Reading Speed, abbreviated as ERS, multiplies words per minute by comprehension percentage. Truly proficient readers therefore combine brisk visual pacing with accurate retention of core ideas, arguments, and factual details.',
      questions: [
        { q: 'What is the habit of silently pronouncing words while reading called?', options: ['Regression', 'Subvocalization', 'Fixation', 'Tokenization'], answer: 1 },
        { q: 'Roughly where does subvocalization cap reading speed?', options: ['100 WPM', '200 WPM', '450 WPM', '700 WPM'], answer: 1 },
        { q: 'What does regression refer to in reading?', options: ['Eyes jumping backward to re-read words', 'Reading aloud in class', 'Expanding vocabulary', 'Pausing at punctuation'], answer: 0 },
        { q: 'How many minutes of daily practice are recommended in the passage?', options: ['5 minutes', '15 minutes', '45 minutes', '60 minutes'], answer: 1 },
        { q: 'How is Effective Reading Speed (ERS) calculated?', options: ['WPM plus comprehension', 'WPM divided by seconds', 'WPM multiplied by comprehension percentage', 'Word count divided by errors'], answer: 2 }
      ]
    },
    {
      level: 2,
      title: 'Cloud Computing and Modern Web Architecture',
      text: 'Over the past decade, cloud computing has fundamentally reshaped how engineering teams build, deploy, and scale software. Previously, organizations had to purchase physical servers upfront, maintain dedicated cooling infrastructure, and manage hardware failures on site. Today, compute nodes, managed platforms, and databases are provisioned on demand as elastic cloud services. This shift allows even small student teams to launch responsive applications for global audiences within minutes. Modern static single-page applications are distributed across Content Delivery Networks located on multiple continents. When someone opens a site, static assets stream from the geographically nearest edge node, dramatically reducing latency. For real-time data synchronization, cloud relational databases pair structured queries with Row Level Security policies that enforce safe access rules. In addition, microservice architectures partition large products into independent modules. Whenever traffic spikes on a single feature, automatic scaling expands capacity solely for that service while keeping the wider application stable and responsive.',
      questions: [
        { q: 'How does a Content Delivery Network lower latency for SPA apps?', options: ['Serves assets from the nearest geographic edge node', 'Removes JavaScript from pages', 'Disables browser caching', 'Compresses database tables'], answer: 0 },
        { q: 'What burden did organizations face before cloud computing?', options: ['Buying, cooling, and maintaining physical servers', 'Only registering domain names', 'Printing source files', 'Avoiding web browsers'], answer: 0 },
        { q: 'Which database access mechanism is highlighted in the passage?', options: ['Static Routing', 'Row Level Security', 'Local Cookies', 'Manual Backups'], answer: 1 },
        { q: 'What is the core benefit of microservice architectures?', options: ['Partitioning products into independent modules', 'Putting all code into one file', 'Eliminating network requests', 'Running without databases'], answer: 0 },
        { q: 'What happens during a traffic spike under automatic scaling?', options: ['The entire site shuts down', 'Capacity expands solely for the busy service', 'New logins are blocked', 'Older logs are erased'], answer: 1 }
      ]
    },
    {
      level: 3,
      title: 'Quantum Computing and the Future of Cryptography',
      text: 'Classical computers process information using binary bits that occupy strictly one state at any instant, either zero or one. Quantum computers instead harness qubits capable of superposition, meaning a qubit represents a linear combination of both zero and one prior to measurement. When multiple qubits become linked through quantum entanglement, the computational state space grows exponentially with each added qubit. This property unlocks transformative potential for simulating molecular chemistry, solving dense logistics optimization problems, and discovering novel materials. Yet quantum progress also introduces a profound challenge for global cybersecurity. On a sufficiently large fault-tolerant quantum machine, Shor’s algorithm can factor enormous integers rapidly, undermining the mathematical foundation of widely deployed RSA public-key encryption. To prepare ahead of this transition, cryptographers are standardizing post-quantum cryptography schemes. Leading candidates rely on multidimensional lattice mathematics engineered to resist both classical supercomputers and quantum adversaries. Consequently, cryptographic agility has become an indispensable architectural requirement for next-generation secure software.',
      questions: [
        { q: 'How does a qubit differ fundamentally from a classical bit?', options: ['It stores only zeros', 'It can exist in a superposition of zero and one before measurement', 'It requires no algorithms', 'It only speeds up text display'], answer: 1 },
        { q: 'How does entanglement affect the computational state space?', options: ['Shrinks it linearly', 'Leaves it unchanged', 'Expands it exponentially', 'Caps it at two states'], answer: 2 },
        { q: 'Which quantum algorithm threatens RSA public-key encryption?', options: ['Dijkstra’s algorithm', 'Shor’s algorithm', 'Merge sort', 'Binary search'], answer: 1 },
        { q: 'What mathematical area underpins the mentioned post-quantum schemes?', options: ['Multidimensional lattices', 'Basic multiplication tables', 'Regular expressions', 'Linear arrays'], answer: 0 },
        { q: 'What architectural requirement is called indispensable for future secure software?', options: ['Cryptographic agility', 'Single-file HTML', 'Offline databases', 'Fixed screen size'], answer: 0 }
      ]
    }
  ]
};

const TACHISTO_TERMS = [
  'ALGORITHM', 'DATABASE', 'COMPILER', 'PROTOCOL', 'RECURSION',
  'ENCRYPTION', 'FIREWALL', 'LATENCY', 'KERNEL', 'SQL JOIN',
  'API TOKEN', 'BINARY', 'ENDPOINT', 'FRAMEWORK', 'HASH MAP',
  'INDEXING', 'JSON DATA', 'NEURAL NET', 'OAUTH 2.0', 'POINTER',
  'QUANTUM', 'RUNTIME', 'SANDBOX', 'TCP/IP', 'UNICODE',
  'VIRTUAL', 'WEBHOOK', 'BIG-O(N)', 'CLOUD CDN', 'ASYNC/AWAIT'
];

const WARMUP_VIDEOS = {
  eyes: { src: 'videos/eyes.mp4', descKey: 'warmup_desc_eyes' },
  fingers: { src: 'videos/fingers.mp4', descKey: 'warmup_desc_fingers' },
  brain: { src: 'videos/brain.mp4', descKey: 'warmup_desc_brain' }
};

const ACHIEVEMENT_DEFS = [
  { id: 'first_step', icon: 'rocket', titleKey: 'badge_first_step_title', descKey: 'badge_first_step_desc' },
  { id: 'speed_master', icon: 'zap', titleKey: 'badge_speed_master_title', descKey: 'badge_speed_master_desc' },
  { id: 'deep_comp', icon: 'brain', titleKey: 'badge_deep_comp_title', descKey: 'badge_deep_comp_desc' },
  { id: 'ers_300', icon: 'trophy', titleKey: 'badge_ers_300_title', descKey: 'badge_ers_300_desc' },
  { id: 'schulte_sniper', icon: 'crosshair', titleKey: 'badge_schulte_sniper_title', descKey: 'badge_schulte_sniper_desc' },
  { id: 'steady_reader', icon: 'book-open', titleKey: 'badge_steady_reader_title', descKey: 'badge_steady_reader_desc' }
];

let supabaseClient = null;
let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || 'kz';
if (!I18N[currentLang]) currentLang = 'kz';
let soundEnabled = localStorage.getItem(STORAGE_SOUND_KEY) !== 'false';
let activeTab = 'rsvp';

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

function configurePdfWorker() {
  if (window.pdfjsLib && window.pdfjsLib.GlobalWorkerOptions) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
  }
}

function isSupabaseConfigured() {
  return (
    typeof window.supabase !== 'undefined' &&
    SUPABASE_URL &&
    SUPABASE_ANON_KEY &&
    !SUPABASE_URL.includes('YOUR_SUPABASE') &&
    !SUPABASE_ANON_KEY.includes('YOUR_SUPABASE')
  );
}

function isGoogleConfigured() {
  return Boolean(GOOGLE_CLIENT_ID && !GOOGLE_CLIENT_ID.includes('YOUR_GOOGLE'));
}

function initSupabase() {
  if (!isSupabaseConfigured()) return;
  try {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } catch (_) {
    supabaseClient = null;
  }
}

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || I18N.kz[key] || key;
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getDeviceLabel() {
  const ua = navigator.userAgent || '';
  const mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || window.innerWidth < 768;
  return mobile ? 'Mobile Browser' : 'Desktop Browser';
}

function formatClock(totalSeconds) {
  const sec = Math.max(0, Math.floor(totalSeconds));
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function formatTimeShort(dateObj = new Date()) {
  const h = String(dateObj.getHours()).padStart(2, '0');
  const m = String(dateObj.getMinutes()).padStart(2, '0');
  return `${h}:${m}`;
}

function getLocalDateKey(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function generateAvatarSvg(name) {
  const clean = (name || 'NR').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  const initials = ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase() || 'NR';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g)"/><text x="32" y="38" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="22" font-weight="700">${escapeHtml(initials)}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function generateEmojiAvatarSvg(emoji) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g)"/><text x="32" y="42" text-anchor="middle" font-size="32">${emoji}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function resolveAvatarSrc(avatar, name) {
  if (!avatar || avatar === 'initials') return generateAvatarSvg(name);
  if (avatar.startsWith('emoji:')) return generateEmojiAvatarSvg(avatar.slice(6));
  if (avatar.startsWith('http://') || avatar.startsWith('https://') || avatar.startsWith('data:')) return avatar;
  if (AVATAR_EMOJIS.includes(avatar)) return generateEmojiAvatarSvg(avatar);
  return generateAvatarSvg(name);
}

async function sha256Hex(text) {
  const data = new TextEncoder().encode(String(text));
  if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === 'function') {
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(hashBuffer))
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
  ];
  const H = [0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19];
  const bitLen = data.length * 8;
  const padLen = ((data.length + 9 + 63) >> 6) << 6;
  const msg = new Uint8Array(padLen);
  msg.set(data);
  msg[data.length] = 0x80;
  const view = new DataView(msg.buffer);
  view.setUint32(padLen - 4, bitLen >>> 0, false);
  const w = new Uint32Array(64);
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  for (let i = 0; i < padLen; i += 64) {
    for (let j = 0; j < 16; j += 1) w[j] = view.getUint32(i + j * 4, false);
    for (let j = 16; j < 64; j += 1) {
      const s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
      const s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let j = 0; j < 64; j += 1) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + t1) >>> 0;
      d = c; c = b; b = a; a = (t1 + t2) >>> 0;
    }
    H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
    H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
  }
  return H.map((x) => x.toString(16).padStart(8, '0')).join('');
}

function getFlameTier(days) {
  const n = Math.max(0, Number(days) || 0);
  if (n <= 0) return { tier: 0, cls: 'flame-tier-0', iconCls: 'text-slate-500', labelKey: 'streak_tier_0' };
  if (n <= 2) return { tier: 1, cls: 'flame-tier-1', iconCls: 'text-orange-400 flame-icon-burn', labelKey: 'streak_tier_1' };
  if (n <= 6) return { tier: 2, cls: 'flame-tier-2', iconCls: 'text-red-400 flame-icon-burn', labelKey: 'streak_tier_2' };
  if (n <= 29) return { tier: 3, cls: 'flame-tier-3', iconCls: 'text-violet-300 flame-icon-burn', labelKey: 'streak_tier_3' };
  return { tier: 4, cls: 'flame-tier-4', iconCls: 'text-amber-300 flame-icon-burn', labelKey: 'streak_tier_4' };
}

function renderMiniFlameHtml(streakDays) {
  const n = Math.max(0, Number(streakDays) || 0);
  if (n <= 0) return '';
  const tier = getFlameTier(n);
  return `<span class="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-full border font-mono-tech text-[10px] font-bold ${tier.cls}"><i data-lucide="flame" class="w-3 h-3 ${tier.iconCls}" stroke-width="2"></i>${n}</span>`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const styles = {
    info: 'border-indigo-500/45 bg-slate-900/95 text-slate-100',
    success: 'border-teal-500/50 bg-slate-900/95 text-teal-200',
    error: 'border-rose-500/50 bg-slate-900/95 text-rose-200',
    fire: 'border-orange-500/65 bg-slate-900/95 text-amber-200 shadow-orange-500/30'
  };
  const icons = {
    info: { name: 'info', cls: 'text-indigo-400' },
    success: { name: 'circle-check', cls: 'text-teal-400' },
    error: { name: 'triangle-alert', cls: 'text-rose-400' },
    fire: { name: 'flame', cls: 'text-orange-400 flame-icon-burn' }
  };
  const icon = icons[type] || icons.info;
  const el = document.createElement('div');
  el.className = `toast-item pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-xl text-xs sm:text-sm font-medium ${styles[type] || styles.info}`;
  el.innerHTML = `<i data-lucide="${icon.name}" class="w-4 h-4 shrink-0 ${icon.cls}" stroke-width="2"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  refreshIcons();
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3400);
}

async function extractTextFromFile(file) {
  const isPdf = file.name.toLowerCase().endsWith('.pdf') || file.type === 'application/pdf';
  if (!isPdf) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const text = String(reader.result || '').replace(/\s+/g, ' ').trim();
        resolve({ text, isPdf: false });
      };
      reader.onerror = () => reject(new Error('File read error'));
      reader.readAsText(file, 'UTF-8');
    });
  }

  if (!window.pdfjsLib) {
    throw new Error('pdf.js unavailable');
  }
  configurePdfWorker();
  const buffer = await file.arrayBuffer();
  const pdf = await window.pdfjsLib.getDocument({ data: buffer }).promise;
  const pages = [];
  for (let p = 1; p <= pdf.numPages; p += 1) {
    const page = await pdf.getPage(p);
    const content = await page.getTextContent();
    const pageStr = content.items.map((item) => item.str || '').join(' ');
    pages.push(pageStr);
  }
  const cleaned = pages
    .join(' ')
    .replace(/-\s+/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return { text: cleaned, isPdf: true };
}

const soundFX = {
  ctx: null,
  ensureCtx() {
    if (!soundEnabled) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },
  playTone(freq, duration, type = 'sine', gainPeak = 0.08) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  },
  tick(accent = false) {
    this.playTone(accent ? 1120 : 780, 0.045, 'triangle', accent ? 0.14 : 0.09);
  },
  click() {
    this.playTone(620, 0.05, 'sine', 0.06);
  },
  error() {
    this.playTone(190, 0.16, 'sawtooth', 0.08);
  },
  success() {
    this.playTone(587, 0.09, 'sine', 0.07);
    setTimeout(() => this.playTone(880, 0.14, 'sine', 0.07), 90);
  },
  complete() {
    [523, 659, 784, 1046].forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 0.15, 'triangle', 0.08), idx * 85);
    });
  }
};

const themeManager = {
  order: ['cyber', 'slate', 'sepia'],
  current: 'cyber',

  init() {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    this.current = this.order.includes(saved) ? saved : 'cyber';
    this.apply(this.current, false);
    const cycle = () => {
      const nextIdx = (this.order.indexOf(this.current) + 1) % this.order.length;
      this.apply(this.order[nextIdx], true);
    };
    document.getElementById('themeToggleBtn')?.addEventListener('click', cycle);
    document.getElementById('profileMobileThemeBtn')?.addEventListener('click', cycle);
    document.getElementById('mobileSheetThemeBtn')?.addEventListener('click', cycle);
  },

  apply(theme, announce = false) {
    this.current = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_THEME_KEY, theme);

    const iconMap = {
      cyber: { icon: 'sparkles', cls: 'text-indigo-300', labelKey: 'theme_cyber' },
      slate: { icon: 'moon', cls: 'text-sky-300', labelKey: 'theme_slate' },
      sepia: { icon: 'sun', cls: 'text-amber-300', labelKey: 'theme_sepia' }
    };
    const meta = iconMap[theme] || iconMap.cyber;
    const labelText = t(meta.labelKey);
    const btn = document.getElementById('themeToggleBtn');
    const wrap = document.getElementById('themeIconWrap');
    if (btn) btn.title = labelText;
    if (wrap) wrap.innerHTML = `<i data-lucide="${meta.icon}" class="w-4 h-4 ${meta.cls}" stroke-width="2"></i>`;
    const profLbl = document.getElementById('profileMobileThemeLabel');
    const sheetLbl = document.getElementById('mobileSheetThemeLabel');
    if (profLbl) profLbl.textContent = labelText;
    if (sheetLbl) sheetLbl.textContent = labelText;
    refreshIcons();

    if (announce) {
      soundFX.click();
      showToast(`${t('theme_changed_toast')} ${labelText}`, 'info');
    }
  }
};

const streakManager = {
  getEffectiveStreak(profile) {
    if (!profile) return 0;
    const today = getLocalDateKey(0);
    const yesterday = getLocalDateKey(-1);
    if (profile.last_active_date === today || profile.last_active_date === yesterday) {
      return Number(profile.streak_days) || 0;
    }
    return 0;
  },

  isLitToday(profile) {
    return Boolean(profile && profile.last_active_date === getLocalDateKey(0));
  },

  getTodayCount(profile) {
    if (!profile) return 0;
    return profile.today_date === getLocalDateKey(0) ? Number(profile.today_count) || 0 : 0;
  },

  recordCompletion() {
    const user = authManager.ensureUser();
    const today = getLocalDateKey(0);
    const yesterday = getLocalDateKey(-1);
    const activeDates = Array.isArray(user.active_dates) ? user.active_dates.slice() : [];
    let ignitedNow = false;

    if (user.last_active_date === today) {
      const prevCount = user.today_date === today ? (Number(user.today_count) || 0) : 0;
      user.streak_days = Math.max(1, Number(user.streak_days) || 1);
      user.today_date = today;
      user.today_count = prevCount + 1;
    } else if (user.last_active_date === yesterday) {
      user.streak_days = Math.max(1, Number(user.streak_days) || 0) + 1;
      user.last_active_date = today;
      user.today_date = today;
      user.today_count = 1;
      ignitedNow = true;
    } else {
      user.streak_days = 1;
      user.last_active_date = today;
      user.today_date = today;
      user.today_count = 1;
      ignitedNow = true;
    }

    if (!activeDates.includes(today)) {
      activeDates.push(today);
    }
    user.active_dates = activeDates.slice(-60);
    user.max_streak = Math.max(Number(user.max_streak) || 0, user.streak_days);

    authManager.persistCurrentUser();
    this.render();

    if (ignitedNow) {
      showToast(t('streak_ignited_toast').replace('{n}', String(user.streak_days)), 'fire');
    }
  },

  render() {
    const user = authManager.user;
    const days = this.getEffectiveStreak(user);
    const tier = getFlameTier(days);
    const todayCount = this.getTodayCount(user);
    const pct = Math.min(100, Math.round((todayCount / DAILY_GOAL_TARGET) * 100));
    const litToday = this.isLitToday(user);

    const headerBadge = document.getElementById('headerStreakBadge');
    const headerIconWrap = document.getElementById('headerStreakIconWrap');
    const headerCount = document.getElementById('headerStreakCount');
    if (headerBadge) {
      headerBadge.className = `${tier.cls} inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border font-mono-tech text-xs font-extrabold transition cursor-pointer`;
      headerBadge.title = `${days} ${t('streak_days_unit')} | ${t('daily_goal_label')}: ${todayCount} / ${DAILY_GOAL_TARGET}`;
    }
    if (headerIconWrap) {
      headerIconWrap.innerHTML = `<i data-lucide="flame" class="w-4 h-4 ${tier.iconCls}" stroke-width="2"></i>`;
    }
    if (headerCount) headerCount.textContent = String(days);

    const goalText = document.getElementById('dailyGoalText');
    const goalBar = document.getElementById('dailyGoalBar');
    const analyticsPill = document.getElementById('analyticsStreakPill');
    const analyticsIconWrap = document.getElementById('analyticsStreakIconWrap');
    const analyticsText = document.getElementById('analyticsStreakText');
    if (goalText) goalText.textContent = `${todayCount} / ${DAILY_GOAL_TARGET}`;
    if (goalBar) goalBar.style.width = `${pct}%`;
    if (analyticsPill) {
      analyticsPill.className = `${tier.cls} rounded-xl px-3.5 py-2 border flex items-center gap-2 text-xs font-mono-tech font-bold`;
    }
    if (analyticsIconWrap) {
      analyticsIconWrap.innerHTML = `<i data-lucide="flame" class="w-4 h-4 ${tier.iconCls}" stroke-width="2"></i>`;
    }
    if (analyticsText) analyticsText.textContent = `${days} ${t('streak_days_unit')}`;

    const profileBox = document.getElementById('profileFlameBox');
    const profileIconWrap = document.getElementById('profileFlameIconWrap');
    const profileNum = document.getElementById('profileStreakNum');
    const profileTierLbl = document.getElementById('profileStreakTierLabel');
    const profileGoalText = document.getElementById('profileDailyGoalText');
    const profileGoalBar = document.getElementById('profileDailyGoalBar');
    const banner = document.getElementById('profileStreakStatusBanner');

    if (profileBox) profileBox.className = `${tier.cls} w-16 h-16 rounded-2xl border flex items-center justify-center shrink-0`;
    if (profileIconWrap) profileIconWrap.innerHTML = `<i data-lucide="flame" class="w-8 h-8 ${tier.iconCls}" stroke-width="2"></i>`;
    if (profileNum) profileNum.textContent = String(days);
    if (profileTierLbl) profileTierLbl.textContent = t(tier.labelKey);
    if (profileGoalText) profileGoalText.textContent = `${todayCount} / ${DAILY_GOAL_TARGET}`;
    if (profileGoalBar) profileGoalBar.style.width = `${pct}%`;

    if (banner) {
      if (litToday) {
        banner.className = 'rounded-xl p-3.5 border border-teal-500/40 bg-teal-500/12 text-teal-200 text-xs sm:text-sm font-medium flex items-center gap-2.5';
        banner.innerHTML = `<i data-lucide="circle-check" class="w-4 h-4 text-teal-400 shrink-0" stroke-width="2"></i><span>${escapeHtml(t('streak_done_today'))}</span>`;
      } else {
        banner.className = 'rounded-xl p-3.5 border border-amber-500/45 bg-amber-500/12 text-amber-200 text-xs sm:text-sm font-medium flex items-center gap-2.5';
        banner.innerHTML = `<i data-lucide="triangle-alert" class="w-4 h-4 text-amber-400 shrink-0" stroke-width="2"></i><span>${escapeHtml(t('streak_warn_today'))}</span>`;
      }
    }

    this.renderWeekCalendar(user, tier);
    refreshIcons();
  },

  renderWeekCalendar(user, tier) {
    const grid = document.getElementById('profileWeekCalendar');
    if (!grid) return;
    const activeSet = new Set(Array.isArray(user?.active_dates) ? user.active_dates : []);
    const today = new Date();
    const todayStr = getLocalDateKey(0);
    const dayOfWeek = (today.getDay() + 6) % 7;
    const labels = WEEK_DAYS[currentLang] || WEEK_DAYS.kz;

    const cells = [];
    for (let i = 0; i < 7; i += 1) {
      const offset = i - dayOfWeek;
      const dateStr = getLocalDateKey(offset);
      const isLit = activeSet.has(dateStr);
      const isToday = dateStr === todayStr;
      const circleCls = isLit
        ? `${tier.tier > 0 ? tier.cls : 'flame-tier-1'} border`
        : isToday
          ? 'bg-slate-800/90 border-2 border-indigo-400 text-slate-200'
          : 'bg-slate-900/70 border border-slate-800 text-slate-500';
      const innerIcon = isLit
        ? `<i data-lucide="flame" class="w-4 h-4 ${tier.tier > 0 ? tier.iconCls : 'text-orange-400'}" stroke-width="2"></i>`
        : `<span class="font-mono-tech text-[11px] font-bold">${dateStr.slice(-2)}</span>`;

      cells.push(`
        <div class="flex flex-col items-center gap-1.5">
          <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition ${circleCls}">
            ${innerIcon}
          </div>
          <span class="text-[11px] font-semibold ${isToday ? 'text-teal-300' : 'text-slate-400'}">${escapeHtml(labels[i])}</span>
        </div>`);
    }
    grid.innerHTML = cells.join('');
  }
};

const achievementsManager = {
  getStorageKey() {
    const user = authManager.user;
    return user ? (user.email || user.name).toLowerCase() : 'guest';
  },

  loadStore() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_BADGES_KEY) || '{}');
    } catch (_) {
      return {};
    }
  },

  saveStore(store) {
    localStorage.setItem(STORAGE_BADGES_KEY, JSON.stringify(store));
  },

  markSpecial(badgeId) {
    const store = this.loadStore();
    const key = this.getStorageKey();
    store[key] = store[key] || {};
    const wasUnlocked = Boolean(store[key][badgeId]);
    store[key][badgeId] = true;
    this.saveStore(store);
    if (!wasUnlocked) {
      const def = ACHIEVEMENT_DEFS.find((d) => d.id === badgeId);
      if (def) showToast(`${t('badge_unlocked_toast')} ${t(def.titleKey)}`, 'success');
    }
  },

  evaluate(notifyNew = false) {
    const user = authManager.user;
    const userKey = user ? (user.email || user.name).toLowerCase() : '';
    const logs = analyticsManager.logs.filter((r) => {
      if (!userKey) return true;
      return (r.user_email || r.user_name || '').toLowerCase() === userKey;
    });

    const store = this.loadStore();
    const saved = store[this.getStorageKey()] || {};

    const hasSchulteFromLog = logs.some((r) => {
      const mod = String(r.module_name || '');
      const match = mod.match(/5×5\s*\(([\d.]+)s\)/);
      return Boolean(match && parseFloat(match[1]) < 35 && Number(r.comp_pct) === 100);
    });

    const computed = {
      first_step: logs.length >= 1,
      speed_master: logs.some((r) => Number(r.wpm) >= 300),
      deep_comp: logs.some((r) => Number(r.ers) > 0 && Number(r.comp_pct) === 100),
      ers_300: logs.some((r) => Number(r.ers) >= 300),
      schulte_sniper: Boolean(saved.schulte_sniper || hasSchulteFromLog),
      steady_reader: logs.length >= 5
    };

    const nextUnlocked = {};
    const newlyUnlocked = [];
    ACHIEVEMENT_DEFS.forEach((def) => {
      const unlocked = Boolean(saved[def.id] || computed[def.id]);
      nextUnlocked[def.id] = unlocked;
      if (unlocked && !saved[def.id]) {
        newlyUnlocked.push(def);
      }
    });

    store[this.getStorageKey()] = nextUnlocked;
    this.saveStore(store);

    if (notifyNew) {
      newlyUnlocked.forEach((def) => {
        showToast(`${t('badge_unlocked_toast')} ${t(def.titleKey)}`, 'success');
      });
    }

    return nextUnlocked;
  },

  render(notifyNew = false) {
    const grid = document.getElementById('achievementsGrid');
    const countBadge = document.getElementById('achievementsCountBadge');
    if (!grid) return;

    const unlockedMap = this.evaluate(notifyNew);
    const unlockedCount = ACHIEVEMENT_DEFS.filter((d) => unlockedMap[d.id]).length;
    if (countBadge) countBadge.textContent = `${unlockedCount} / ${ACHIEVEMENT_DEFS.length}`;

    grid.innerHTML = ACHIEVEMENT_DEFS.map((def) => {
      const isOpen = Boolean(unlockedMap[def.id]);
      const cardCls = isOpen ? 'badge-card badge-unlocked' : 'badge-card badge-locked';
      const iconBox = isOpen
        ? 'bg-gradient-to-br from-indigo-500/30 to-teal-500/30 border-teal-400/50 text-teal-300'
        : 'bg-slate-800/80 border-slate-700 text-slate-500';
      const statusIcon = isOpen
        ? '<i data-lucide="circle-check" class="w-4 h-4 text-teal-400 shrink-0" stroke-width="2"></i>'
        : '<i data-lucide="lock" class="w-4 h-4 text-slate-500 shrink-0" stroke-width="2"></i>';

      return `
        <div class="${cardCls} rounded-xl p-3.5 flex items-start gap-3">
          <div class="w-10 h-10 rounded-xl border ${iconBox} flex items-center justify-center shrink-0">
            <i data-lucide="${def.icon}" class="w-5 h-5" stroke-width="2"></i>
          </div>
          <div class="min-w-0 flex-1">
            <div class="flex items-center justify-between gap-2">
              <div class="text-xs sm:text-sm font-bold text-white truncate">${escapeHtml(t(def.titleKey))}</div>
              ${statusIcon}
            </div>
            <div class="text-[11px] text-slate-400 mt-0.5 leading-snug">${escapeHtml(t(def.descKey))}</div>
          </div>
        </div>`;
    }).join('');

    streakManager.render();
    refreshIcons();
  }
};

const zenModeManager = {
  active: false,

  init() {
    document.getElementById('rsvpZenBtn').addEventListener('click', () => this.toggle());

    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && this.active) {
        this.setActive(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && this.active) {
        this.exit();
      }
    });
  },

  toggle() {
    if (this.active) {
      this.exit();
    } else {
      this.enter();
    }
  },

  enter() {
    this.setActive(true);
    const el = document.documentElement;
    if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {});
    }
  },

  exit() {
    this.setActive(false);
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  },

  setActive(flag) {
    this.active = Boolean(flag);
    document.body.classList.toggle('zen-mode', this.active);
    this.updateButton();
  },

  updateButton() {
    const wrap = document.getElementById('rsvpZenIconWrap');
    const text = document.getElementById('rsvpZenText');
    if (wrap) {
      wrap.innerHTML = this.active
        ? '<i data-lucide="minimize-2" class="w-4 h-4 text-rose-400" stroke-width="2"></i>'
        : '<i data-lucide="maximize-2" class="w-4 h-4 text-teal-400" stroke-width="2"></i>';
    }
    if (text) {
      text.textContent = this.active ? t('rsvp_zen_exit') : t('rsvp_zen_enter');
    }
    refreshIcons();
  }
};

const certificateGenerator = {
  drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  },

  download(result) {
    if (!result) return;
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');

    const bgGrad = ctx.createLinearGradient(0, 0, 1200, 800);
    bgGrad.addColorStop(0, '#020617');
    bgGrad.addColorStop(0.5, '#0b132b');
    bgGrad.addColorStop(1, '#020617');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 1200, 800);

    const glow1 = ctx.createRadialGradient(140, 120, 20, 140, 120, 440);
    glow1.addColorStop(0, 'rgba(99, 102, 241, 0.28)');
    glow1.addColorStop(1, 'rgba(99, 102, 241, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, 1200, 800);

    const glow2 = ctx.createRadialGradient(1060, 680, 20, 1060, 680, 440);
    glow2.addColorStop(0, 'rgba(20, 184, 166, 0.24)');
    glow2.addColorStop(1, 'rgba(20, 184, 166, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, 1200, 800);

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
    ctx.lineWidth = 1;
    for (let x = 40; x < 1200; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 800);
      ctx.stroke();
    }
    for (let y = 40; y < 800; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(1200, y);
      ctx.stroke();
    }

    const borderGrad = ctx.createLinearGradient(36, 36, 1164, 764);
    borderGrad.addColorStop(0, '#6366f1');
    borderGrad.addColorStop(0.5, '#14b8a6');
    borderGrad.addColorStop(1, '#6366f1');
    this.drawRoundRect(ctx, 36, 36, 1128, 728, 28);
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 3.5;
    ctx.stroke();

    this.drawRoundRect(ctx, 54, 54, 1092, 692, 20);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const emblemGrad = ctx.createLinearGradient(564, 84, 636, 156);
    emblemGrad.addColorStop(0, '#4f46e5');
    emblemGrad.addColorStop(1, '#14b8a6');
    this.drawRoundRect(ctx, 566, 84, 68, 68, 18);
    ctx.fillStyle = emblemGrad;
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(605, 98);
    ctx.lineTo(585, 122);
    ctx.lineTo(598, 122);
    ctx.lineTo(595, 139);
    ctx.lineTo(616, 114);
    ctx.lineTo(603, 114);
    ctx.closePath();
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 18px "JetBrains Mono", monospace';
    ctx.fillText('NEUROREAD PRO — CERTIFICATE OF ACHIEVEMENT', 600, 194);

    const divGrad = ctx.createLinearGradient(320, 214, 880, 214);
    divGrad.addColorStop(0, 'rgba(99, 102, 241, 0)');
    divGrad.addColorStop(0.5, '#14b8a6');
    divGrad.addColorStop(1, 'rgba(20, 184, 166, 0)');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(320, 214);
    ctx.lineTo(880, 214);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '600 15px "Inter", sans-serif';
    ctx.fillText(t('cert_presented'), 600, 260);

    const displayName = result.userName || 'NeuroRead Learner';
    let nameSize = 52;
    ctx.font = `800 ${nameSize}px "Inter", sans-serif`;
    while (ctx.measureText(displayName).width > 940 && nameSize > 28) {
      nameSize -= 2;
      ctx.font = `800 ${nameSize}px "Inter", sans-serif`;
    }
    ctx.fillStyle = '#ffffff';
    ctx.fillText(displayName, 600, 326);

    const cards = [
      {
        x: 110,
        label: 'WPM',
        value: String(result.wpm),
        sub: t('diag_wpm_unit'),
        border: 'rgba(99, 102, 241, 0.55)',
        valColor: '#818cf8'
      },
      {
        x: 455,
        label: t('diag_comp_label').toUpperCase(),
        value: `${result.compPct}%`,
        sub: `${result.correctAnswers} / ${result.totalQuestions}`,
        border: 'rgba(20, 184, 166, 0.55)',
        valColor: '#2dd4bf'
      },
      {
        x: 800,
        label: 'ERS SCORE',
        value: String(result.ers),
        sub: 'Effective Reading Speed',
        border: 'rgba(244, 63, 94, 0.65)',
        valColor: '#ffffff'
      }
    ];

    cards.forEach((c) => {
      this.drawRoundRect(ctx, c.x, 388, 290, 190, 20);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
      ctx.fill();
      ctx.strokeStyle = c.border;
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#94a3b8';
      ctx.font = '700 15px "Inter", sans-serif';
      ctx.fillText(c.label, c.x + 145, 430);

      ctx.fillStyle = c.valColor;
      ctx.font = '800 58px "JetBrains Mono", monospace';
      ctx.fillText(c.value, c.x + 145, 505);

      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 14px "Inter", sans-serif';
      ctx.fillText(c.sub, c.x + 145, 548);
    });

    ctx.strokeStyle = 'rgba(148, 163, 184, 0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(110, 628);
    ctx.lineTo(1090, 628);
    ctx.stroke();

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(t('cert_level_label'), 110, 668);
    ctx.fillStyle = '#2dd4bf';
    ctx.font = '700 22px "Inter", sans-serif';
    ctx.fillText(`${result.levelCode} — ${result.rank}`, 110, 700);

    ctx.textAlign = 'center';
    this.drawRoundRect(ctx, 480, 650, 240, 56, 28);
    ctx.fillStyle = 'rgba(20, 184, 166, 0.14)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 184, 166, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = '#5eead4';
    ctx.font = '700 14px "JetBrains Mono", monospace';
    ctx.fillText('VERIFIED BY NEUROREAD PRO', 600, 683);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 13px "JetBrains Mono", monospace';
    ctx.fillText(t('cert_date_label'), 1090, 668);
    ctx.fillStyle = '#f8fafc';
    ctx.font = '700 22px "JetBrains Mono", monospace';
    ctx.fillText(result.dateStr, 1090, 700);

    const safeFile = displayName.replace(/[^a-z0-9а-яёәіңғүұқөһ_-]+/gi, '_').slice(0, 32) || 'User';
    const link = document.createElement('a');
    link.download = `NeuroRead_Pro_Certificate_${safeFile}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast(t('cert_downloaded_toast'), 'success');
  }
};

const authManager = {
  user: null,
  gisInitialized: false,
  signUpSelectedAvatar: `emoji:${AVATAR_EMOJIS[0]}`,
  remoteProfiles: [],

  init() {
    const saved = localStorage.getItem(STORAGE_USER_KEY);
    if (saved) {
      try {
        this.user = JSON.parse(saved);
      } catch (_) {
        this.user = null;
      }
    }
    this.renderSignUpEmojiGrid();
    this.bindEvents();
    this.updateHeader();
    this.initGoogleAuth();
    this.initSupabaseAuthListener();

    if (!this.user) {
      this.openModal(false);
    }
  },

  async initSupabaseAuthListener() {
    if (!supabaseClient) return;
    try {
      const { data } = await supabaseClient.auth.getSession();
      if (data && data.session && data.session.user) {
        await this.hydrateFromSupabaseUser(data.session.user, false);
      }
      supabaseClient.auth.onAuthStateChange(async (event, session) => {
        if (event === 'SIGNED_IN' && session && session.user) {
          await this.hydrateFromSupabaseUser(session.user, true);
        }
      });
    } catch (_) {}
  },

  async hydrateFromSupabaseUser(sbUser, notify = false) {
    const email = (sbUser.email || '').toLowerCase();
    if (!email) return;
    const meta = sbUser.user_metadata || {};
    const name = meta.full_name || meta.name || email.split('@')[0];
    const googlePhoto = meta.avatar_url || meta.picture || '';
    const metaAvatar = meta.avatar || googlePhoto || 'initials';
    const provider = sbUser.app_metadata?.provider || 'email';

    let remoteProfile = null;
    if (supabaseClient) {
      try {
        const { data } = await supabaseClient
          .from('neuro_profiles')
          .select('*')
          .eq('user_email', email)
          .maybeSingle();
        remoteProfile = data || null;
      } catch (_) {}
    }

    this.loginWithProfile(
      {
        name: remoteProfile?.user_name || name,
        email,
        avatar: remoteProfile?.avatar || metaAvatar,
        googlePhoto,
        bio: remoteProfile?.bio || '',
        xp: remoteProfile ? Number(remoteProfile.xp) || 0 : undefined,
        streak_days: remoteProfile ? Number(remoteProfile.streak_days) || 0 : undefined,
        max_streak: remoteProfile ? Number(remoteProfile.max_streak) || 0 : undefined,
        last_active_date: remoteProfile?.last_active_date || undefined,
        active_dates: Array.isArray(remoteProfile?.active_dates) ? remoteProfile.active_dates : undefined,
        best_ers: remoteProfile ? Number(remoteProfile.best_ers) || 0 : undefined,
        best_wpm: remoteProfile ? Number(remoteProfile.best_wpm) || 0 : undefined,
        provider
      },
      notify
    );
  },

  renderSignUpEmojiGrid() {
    const grid = document.getElementById('signUpEmojiGrid');
    if (!grid) return;
    grid.innerHTML = AVATAR_EMOJIS.map((em) => {
      const val = `emoji:${em}`;
      const selected = this.signUpSelectedAvatar === val ? 'selected' : '';
      return `<button type="button" data-signup-emoji="${em}" class="emoji-avatar-btn ${selected} text-base">${em}</button>`;
    }).join('');
    grid.querySelectorAll('[data-signup-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.signUpSelectedAvatar = `emoji:${btn.dataset.signupEmoji}`;
        this.renderSignUpEmojiGrid();
      });
    });
  },

  showAuthError(message) {
    const box = document.getElementById('authErrorBox');
    const txt = document.getElementById('authErrorText');
    if (!message) {
      box.classList.add('hidden');
      txt.textContent = '';
      return;
    }
    txt.textContent = message;
    box.classList.remove('hidden');
    refreshIcons();
  },

  switchAuthTab(mode) {
    const isSignIn = mode === 'signin';
    const tabIn = document.getElementById('authTabSignIn');
    const tabUp = document.getElementById('authTabSignUp');
    const formIn = document.getElementById('authSignInForm');
    const formUp = document.getElementById('authSignUpForm');

    tabIn.className = isSignIn
      ? 'py-2 rounded-lg text-xs sm:text-sm font-bold bg-indigo-600 text-white transition flex items-center justify-center gap-1.5'
      : 'py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';
    tabUp.className = !isSignIn
      ? 'py-2 rounded-lg text-xs sm:text-sm font-bold bg-indigo-600 text-white transition flex items-center justify-center gap-1.5'
      : 'py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-400 hover:text-white transition flex items-center justify-center gap-1.5';

    formIn.classList.toggle('hidden', !isSignIn);
    formUp.classList.toggle('hidden', isSignIn);
    this.showAuthError('');
  },

  bindEvents() {
    document.getElementById('headerUserBtn').addEventListener('click', () => {
      if (this.user) {
        switchTab('profile');
      } else {
        this.openModal(false);
      }
    });

    document.getElementById('headerStreakBadge').addEventListener('click', () => {
      if (!this.user) {
        this.openModal(false);
        return;
      }
      switchTab('profile');
      setTimeout(() => {
        const card = document.getElementById('profileStreakCard');
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    });

    document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
    document.getElementById('closeAuthBtn').addEventListener('click', () => this.closeModal());

    document.getElementById('authTabSignIn').addEventListener('click', () => this.switchAuthTab('signin'));
    document.getElementById('authTabSignUp').addEventListener('click', () => this.switchAuthTab('signup'));

    document.getElementById('toggleGuestBtn').addEventListener('click', () => {
      const form = document.getElementById('guestLoginForm');
      form.classList.toggle('hidden');
      if (!form.classList.contains('hidden')) {
        document.getElementById('guestNameInput').focus();
      }
    });

    document.addEventListener('click', (e) => {
      const toggleBtn = e.target.closest('.pass-toggle-btn');
      if (!toggleBtn) return;
      const targetId = toggleBtn.getAttribute('data-toggle-pass');
      const input = document.getElementById(targetId);
      if (!input) return;
      const isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      toggleBtn.innerHTML = `<i data-lucide="${isPass ? 'eye-off' : 'eye'}" class="w-4 h-4" stroke-width="2"></i>`;
      refreshIcons();
    });

    document.getElementById('authSignUpForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleEmailSignUp();
    });

    document.getElementById('authSignInForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handleEmailSignIn();
    });

    document.getElementById('guestLoginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('guestNameInput');
      const rawName = input.value.trim() || t('auth_guest_ph');
      const guestEmail = `guest.${rawName.toLowerCase().replace(/[^a-z0-9а-яёәіңғүұқөһ]+/gi, '_')}@neuroread.local`;
      this.loginWithProfile(
        {
          name: rawName,
          email: guestEmail,
          avatar: 'initials',
          provider: 'guest'
        },
        true
      );
      input.value = '';
    });

    document.getElementById('googleFallbackBtn').addEventListener('click', async () => {
      if (supabaseClient && navigator.onLine !== false) {
        try {
          const { error } = await supabaseClient.auth.signInWithOAuth({
            provider: 'google',
            options: {
              queryParams: { prompt: 'select_account' },
              redirectTo: window.location.origin
            }
          });
          if (error) {
            this.showAuthError(error.message);
          }
          return;
        } catch (_) {}
      }
      if (isGoogleConfigured() && window.google?.accounts?.id) {
        window.google.accounts.id.disableAutoSelect();
        window.google.accounts.id.prompt();
        return;
      }
      showToast(t('auth_google_setup'), 'info');
    });
  },

  loadLocalAccounts() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_ACCOUNTS_KEY) || '{}');
    } catch (_) {
      return {};
    }
  },

  saveLocalAccounts(map) {
    localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(map));
  },

  async handleEmailSignUp() {
    const name = document.getElementById('signUpNameInput').value.trim();
    const email = document.getElementById('signUpEmailInput').value.trim().toLowerCase();
    const password = document.getElementById('signUpPassInput').value;
    const confirm = document.getElementById('signUpPassConfirmInput').value;

    if (!name || !email || !password) {
      this.showAuthError(t('auth_err_fields'));
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.showAuthError(t('auth_err_email'));
      return;
    }
    if (password.length < 6) {
      this.showAuthError(t('auth_err_pass_len'));
      return;
    }
    if (password !== confirm) {
      this.showAuthError(t('auth_err_pass_match'));
      return;
    }

    this.showAuthError('');
    const chosenAvatar = this.signUpSelectedAvatar || 'initials';

    if (supabaseClient && navigator.onLine !== false) {
      try {
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: name, avatar: chosenAvatar }
          }
        });
        if (error) {
          this.showAuthError(error.message || t('auth_err_exists'));
          return;
        }
        const accounts = this.loadLocalAccounts();
        accounts[email] = { email, name, passwordHash: await sha256Hex(password), avatar: chosenAvatar };
        this.saveLocalAccounts(accounts);

        if (data && data.session) {
          this.loginWithProfile({ name, email, avatar: chosenAvatar, provider: 'email' }, true);
        } else {
          showToast(t('auth_confirm_email'), 'success');
          this.loginWithProfile({ name, email, avatar: chosenAvatar, provider: 'email' }, false);
        }
        document.getElementById('authSignUpForm').reset();
        return;
      } catch (_) {}
    }

    const accounts = this.loadLocalAccounts();
    if (accounts[email]) {
      this.showAuthError(t('auth_err_exists'));
      return;
    }
    const passwordHash = await sha256Hex(password);
    accounts[email] = {
      email,
      name,
      passwordHash,
      avatar: chosenAvatar,
      created_at: new Date().toISOString()
    };
    this.saveLocalAccounts(accounts);
    document.getElementById('authSignUpForm').reset();
    this.loginWithProfile({ name, email, avatar: chosenAvatar, provider: 'email' }, true);
  },

  async handleEmailSignIn() {
    const email = document.getElementById('signInEmailInput').value.trim().toLowerCase();
    const password = document.getElementById('signInPassInput').value;

    if (!email || !password) {
      this.showAuthError(t('auth_err_fields'));
      return;
    }
    this.showAuthError('');

    if (supabaseClient && navigator.onLine !== false) {
      try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
        if (error) {
          this.showAuthError(error.message || t('auth_err_invalid'));
          return;
        }
        if (data && data.user) {
          await this.hydrateFromSupabaseUser(data.user, true);
          document.getElementById('authSignInForm').reset();
          return;
        }
      } catch (_) {}
    }

    const accounts = this.loadLocalAccounts();
    const record = accounts[email];
    if (!record) {
      this.showAuthError(t('auth_err_invalid'));
      return;
    }
    const hash = await sha256Hex(password);
    if (hash !== record.passwordHash) {
      this.showAuthError(t('auth_err_invalid'));
      return;
    }
    document.getElementById('authSignInForm').reset();
    this.loginWithProfile(
      {
        name: record.name,
        email: record.email,
        avatar: record.avatar || 'initials',
        provider: 'email'
      },
      true
    );
  },

  initGoogleAuth(retries = 10) {
    const container = document.getElementById('googleSignInBtn');
    const fallbackBtn = document.getElementById('googleFallbackBtn');

    if (isSupabaseConfigured()) {
      container.innerHTML = '';
      fallbackBtn.classList.remove('hidden');
      return;
    }

    if (!isGoogleConfigured()) {
      container.innerHTML = '';
      fallbackBtn.classList.remove('hidden');
      return;
    }

    if (!(window.google && window.google.accounts && window.google.accounts.id)) {
      if (retries > 0) {
        setTimeout(() => this.initGoogleAuth(retries - 1), 350);
      } else {
        fallbackBtn.classList.remove('hidden');
      }
      return;
    }

    if (!this.gisInitialized) {
      window.google.accounts.id.initialize({
        client_id: GOOGLE_CLIENT_ID,
        callback: (response) => this.handleGoogleCredential(response),
        auto_select: false,
        cancel_on_tap_outside: true,
        ux_mode: 'popup',
        use_fedcm_for_prompt: false
      });
      this.gisInitialized = true;
    }

    window.google.accounts.id.disableAutoSelect();
    container.innerHTML = '';
    fallbackBtn.classList.add('hidden');
    window.google.accounts.id.renderButton(container, {
      theme: 'filled_black',
      size: 'large',
      shape: 'pill',
      width: 340,
      text: 'signin_with',
      logo_alignment: 'left'
    });
  },

  decodeJwtPayload(token) {
    const base64Url = token.split('.')[1] || '';
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    const jsonStr = new TextDecoder('utf-8').decode(bytes);
    return JSON.parse(jsonStr);
  },

  handleGoogleCredential(response) {
    if (!response || !response.credential) return;
    try {
      const payload = this.decodeJwtPayload(response.credential);
      this.loginWithProfile(
        {
          name: payload.name || payload.email || 'Google User',
          email: (payload.email || '').toLowerCase(),
          avatar: payload.picture || 'initials',
          googlePhoto: payload.picture || '',
          provider: 'google'
        },
        true
      );
    } catch (_) {
      showToast('OAuth decode error', 'error');
    }
  },

  loadProfilesMap() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_PROFILES_KEY) || '{}');
    } catch (_) {
      return {};
    }
  },

  saveProfilesMap(map) {
    localStorage.setItem(STORAGE_PROFILES_KEY, JSON.stringify(map));
  },

  persistCurrentUser() {
    if (!this.user) return;
    const profiles = this.loadProfilesMap();
    const key = (this.user.email || this.user.name).toLowerCase();
    profiles[key] = { ...this.user };
    this.saveProfilesMap(profiles);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(this.user));
    this.updateHeader();
    profileManager.syncToSupabase();
  },

  loginWithProfile(incoming, announce = true) {
    const profiles = this.loadProfilesMap();
    const key = (incoming.email || incoming.name).toLowerCase();
    const existing = profiles[key] || {};

    this.user = {
      name: incoming.name || existing.name || t('auth_guest_ph'),
      email: (incoming.email || existing.email || '').toLowerCase(),
      avatar: incoming.avatar !== undefined ? incoming.avatar : (existing.avatar || 'initials'),
      googlePhoto: incoming.googlePhoto || existing.googlePhoto || '',
      bio: incoming.bio !== undefined ? incoming.bio : (existing.bio || ''),
      provider: incoming.provider || existing.provider || 'guest',
      xp: incoming.xp !== undefined ? Math.max(incoming.xp, Number(existing.xp) || 0) : (Number(existing.xp) || 0),
      streak_days: incoming.streak_days !== undefined ? Math.max(incoming.streak_days, Number(existing.streak_days) || 0) : (Number(existing.streak_days) || 0),
      max_streak: incoming.max_streak !== undefined ? Math.max(incoming.max_streak, Number(existing.max_streak) || 0) : (Number(existing.max_streak) || 0),
      last_active_date: incoming.last_active_date || existing.last_active_date || '',
      active_dates: Array.isArray(incoming.active_dates) && incoming.active_dates.length
        ? incoming.active_dates
        : (Array.isArray(existing.active_dates) ? existing.active_dates : []),
      today_date: existing.today_date || '',
      today_count: Number(existing.today_count) || 0,
      best_ers: Math.max(Number(incoming.best_ers) || 0, Number(existing.best_ers) || 0),
      best_wpm: Math.max(Number(incoming.best_wpm) || 0, Number(existing.best_wpm) || 0)
    };

    this.persistCurrentUser();
    this.closeModal();
    streakManager.render();
    profileManager.render();
    analyticsManager.renderAll(false);
    chatManager.renderAll();

    if (announce) {
      soundFX.success();
      showToast(`${t('auth_welcome')} ${this.user.name}!`, 'success');
    }
  },

  async logout() {
    if (supabaseClient) {
      try {
        await supabaseClient.auth.signOut();
      } catch (_) {}
    }
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
        window.google.accounts.id.cancel();
      } catch (_) {}
    }
    this.user = null;
    localStorage.removeItem(STORAGE_USER_KEY);
    this.updateHeader();
    streakManager.render();
    this.initGoogleAuth();
    this.openModal(false);
    showToast(t('auth_logout_toast'), 'info');
  },

  getLevelInfo(xp = 0) {
    const safeXp = Math.max(0, Number(xp) || 0);
    let current = LEVELS[0];
    for (let i = 0; i < LEVELS.length; i += 1) {
      if (safeXp >= LEVELS[i].minXp) {
        current = LEVELS[i];
      }
    }
    const next = LEVELS.find((l) => l.num === current.num + 1) || null;
    const span = next ? next.minXp - current.minXp : 250;
    const xpInLevel = next ? safeXp - current.minXp : 250;
    const remainingXp = next ? Math.max(0, next.minXp - safeXp) : 0;
    const pct = next ? Math.min(100, Math.round((xpInLevel / span) * 100)) : 100;

    return {
      levelNum: current.num,
      levelCode: current.code,
      rank: current.title,
      xpInLevel,
      span,
      remainingXp,
      pct,
      isMax: !next,
      totalXp: safeXp
    };
  },

  ensureUser() {
    if (!this.user) {
      this.loginWithProfile(
        {
          name: t('auth_guest_ph'),
          email: 'guest@neuroread.local',
          avatar: 'initials',
          provider: 'guest'
        },
        false
      );
    }
    return this.user;
  },

  addXp(amount) {
    const user = this.ensureUser();
    const before = this.getLevelInfo(user.xp).levelNum;
    user.xp = (Number(user.xp) || 0) + amount;
    const afterInfo = this.getLevelInfo(user.xp);

    this.persistCurrentUser();
    profileManager.render();

    if (afterInfo.levelNum > before) {
      showToast(`${t('level_up_toast')} ${afterInfo.levelCode} ${afterInfo.rank}`, 'success');
    }
    return afterInfo;
  },

  updateHeader() {
    const user = this.user || {
      name: t('auth_guest_ph'),
      email: '',
      avatar: 'initials',
      xp: 0
    };
    const info = this.getLevelInfo(user.xp);

    document.getElementById('headerLevelBadge').textContent = info.levelCode;
    document.getElementById('headerRankTitle').textContent = info.rank;
    document.getElementById('headerXpText').textContent = info.isMax ? `${info.totalXp} XP` : `${info.xpInLevel} / ${info.span} XP`;
    document.getElementById('headerXpBar').style.width = `${info.pct}%`;
    document.getElementById('headerAvatar').src = resolveAvatarSrc(user.avatar, user.name);
    document.getElementById('headerUserName').textContent = user.name;
    document.getElementById('headerUserMeta').textContent = `${info.levelCode} | ${info.totalXp} XP`;
  },

  openModal(allowClose = true) {
    const modal = document.getElementById('authModal');
    const closeBtn = document.getElementById('closeAuthBtn');
    closeBtn.classList.toggle('hidden', !allowClose);
    this.showAuthError('');
    modal.classList.remove('hidden');
    this.initGoogleAuth();
    refreshIcons();
  },

  closeModal() {
    document.getElementById('authModal').classList.add('hidden');
  }
};

const profileManager = {
  selectedAvatar: 'initials',

  init() {
    this.bindEvents();
    this.render();
    this.fetchRemoteProfilesSilent();
  },

  bindEvents() {
    document.getElementById('useGooglePhotoBtn').addEventListener('click', () => {
      const user = authManager.user;
      if (user && user.googlePhoto) {
        this.selectedAvatar = user.googlePhoto;
        this.renderAvatarPicker();
        document.getElementById('profileAvatarPreview').src = resolveAvatarSrc(this.selectedAvatar, user.name);
      }
    });

    document.getElementById('useInitialsAvatarBtn').addEventListener('click', () => {
      const user = authManager.user;
      this.selectedAvatar = 'initials';
      this.renderAvatarPicker();
      document.getElementById('profileAvatarPreview').src = resolveAvatarSrc('initials', user?.name || 'NR');
    });

    document.getElementById('editProfileForm').addEventListener('submit', (e) => {
      e.preventDefault();
      this.saveProfileEdits();
    });

    document.getElementById('changePasswordForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      await this.handlePasswordChange();
    });
  },

  getKnownProfilesMap() {
    const map = new Map();
    const localMap = authManager.loadProfilesMap();
    Object.values(localMap).forEach((p) => {
      if (!p || !p.email) return;
      map.set(p.email.toLowerCase(), {
        email: p.email.toLowerCase(),
        name: p.name || p.user_name || 'User',
        avatar: p.avatar || 'initials',
        bio: p.bio || '',
        xp: Number(p.xp) || 0,
        level: authManager.getLevelInfo(p.xp).levelCode,
        streak_days: streakManager.getEffectiveStreak(p),
        max_streak: Number(p.max_streak) || 0,
        best_ers: Number(p.best_ers) || 0,
        best_wpm: Number(p.best_wpm) || 0,
        updated_at: p.updated_at || ''
      });
    });

    authManager.remoteProfiles.forEach((rp) => {
      const em = (rp.user_email || '').toLowerCase();
      if (!em) return;
      const prev = map.get(em);
      const streak = streakManager.getEffectiveStreak(rp);
      map.set(em, {
        email: em,
        name: rp.user_name || prev?.name || 'User',
        avatar: rp.avatar || prev?.avatar || 'initials',
        bio: rp.bio || prev?.bio || '',
        xp: Math.max(Number(rp.xp) || 0, prev?.xp || 0),
        level: rp.level || authManager.getLevelInfo(rp.xp).levelCode,
        streak_days: Math.max(streak, prev?.streak_days || 0),
        max_streak: Math.max(Number(rp.max_streak) || 0, prev?.max_streak || 0),
        best_ers: Math.max(Number(rp.best_ers) || 0, prev?.best_ers || 0),
        best_wpm: Math.max(Number(rp.best_wpm) || 0, prev?.best_wpm || 0),
        updated_at: rp.updated_at || prev?.updated_at || ''
      });
    });

    return map;
  },

  render() {
    const user = authManager.user;
    if (!user) return;
    this.selectedAvatar = user.avatar || 'initials';
    const info = authManager.getLevelInfo(user.xp);
    const userKey = (user.email || user.name).toLowerCase();
    const myLogs = analyticsManager.logs.filter((r) => (r.user_email || r.user_name || '').toLowerCase() === userKey);

    const bestErs = Math.max(Number(user.best_ers) || 0, ...myLogs.map((l) => Number(l.ers) || 0), 0);
    const bestWpm = Math.max(Number(user.best_wpm) || 0, ...myLogs.map((l) => Number(l.wpm) || 0), 0);
    user.best_ers = bestErs;
    user.best_wpm = bestWpm;

    document.getElementById('profileAvatarPreview').src = resolveAvatarSrc(user.avatar, user.name);
    document.getElementById('profileDisplayName').textContent = user.name;
    document.getElementById('profileDisplayBio').textContent = user.bio || t('profile_bio_empty');
    document.getElementById('profileEmailDisplay').textContent = user.email || '—';

    document.getElementById('profileLevelCode').textContent = info.levelCode;
    document.getElementById('profileRankTitle').textContent = info.rank;
    document.getElementById('profileXpCounter').textContent = `${info.totalXp} XP`;
    document.getElementById('profileXpBar').style.width = `${info.pct}%`;
    document.getElementById('profileNextLevelText').textContent = info.isMax
      ? t('profile_max_level')
      : t('profile_next_xp').replace('{n}', String(info.remainingXp));

    document.getElementById('recBestErs').textContent = String(bestErs);
    document.getElementById('recBestWpm').textContent = String(bestWpm);
    document.getElementById('recTotalSessions').textContent = String(myLogs.length);
    document.getElementById('recMaxStreak').textContent = String(Math.max(Number(user.max_streak) || 0, streakManager.getEffectiveStreak(user)));

    document.getElementById('profileNameInput').value = user.name;
    document.getElementById('profileBioInput').value = user.bio || '';
    document.getElementById('profileBioInput').placeholder = t('profile_bio_ph');
    document.getElementById('useGooglePhotoBtn').classList.toggle('hidden', !user.googlePhoto);

    this.renderAvatarPicker();
    this.renderLevelRoadmap(info.totalXp);
    streakManager.render();
    refreshIcons();
  },

  renderAvatarPicker() {
    const grid = document.getElementById('profileEmojiGrid');
    if (!grid) return;
    grid.innerHTML = AVATAR_EMOJIS.map((em) => {
      const val = `emoji:${em}`;
      const selected = this.selectedAvatar === val ? 'selected' : '';
      return `<button type="button" data-profile-emoji="${em}" class="emoji-avatar-btn ${selected}">${em}</button>`;
    }).join('');
    grid.querySelectorAll('[data-profile-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedAvatar = `emoji:${btn.dataset.profileEmoji}`;
        this.renderAvatarPicker();
        document.getElementById('profileAvatarPreview').src = resolveAvatarSrc(this.selectedAvatar, authManager.user?.name || 'NR');
      });
    });
  },

  renderLevelRoadmap(totalXp) {
    const grid = document.getElementById('profileLevelRoadmap');
    if (!grid) return;
    grid.innerHTML = LEVELS.map((lvl) => {
      const unlocked = totalXp >= lvl.minXp;
      const cardCls = unlocked
        ? 'border-teal-500/45 bg-gradient-to-br from-indigo-500/15 to-teal-500/12'
        : 'border-slate-800 bg-slate-900/50 opacity-60';
      const iconHtml = unlocked
        ? '<i data-lucide="circle-check" class="w-4 h-4 text-teal-400" stroke-width="2"></i>'
        : '<i data-lucide="lock" class="w-4 h-4 text-slate-500" stroke-width="2"></i>';
      const statusText = unlocked ? t('profile_roadmap_unlocked') : `${lvl.minXp} XP`;
      return `
        <div class="rounded-xl border p-3.5 flex items-center justify-between gap-3 ${cardCls}">
          <div class="flex items-center gap-3 min-w-0">
            <span class="font-mono-tech text-xs font-extrabold px-2.5 py-1 rounded-lg ${unlocked ? 'bg-teal-500/20 text-teal-300 border border-teal-400/40' : 'bg-slate-800 text-slate-400'}">${lvl.code}</span>
            <div class="min-w-0">
              <div class="text-sm font-bold text-white truncate">${escapeHtml(lvl.title)}</div>
              <div class="font-mono-tech text-[11px] text-slate-400">${lvl.minXp} XP</div>
            </div>
          </div>
          <div class="flex items-center gap-1.5 shrink-0 text-[11px] font-mono-tech font-semibold ${unlocked ? 'text-teal-300' : 'text-slate-500'}">
            <span>${escapeHtml(statusText)}</span>
            ${iconHtml}
          </div>
        </div>`;
    }).join('');
  },

  saveProfileEdits() {
    const user = authManager.ensureUser();
    const newName = document.getElementById('profileNameInput').value.trim();
    const newBio = document.getElementById('profileBioInput').value.trim();
    if (!newName) return;

    user.name = newName;
    user.bio = newBio;
    user.avatar = this.selectedAvatar;

    const accounts = authManager.loadLocalAccounts();
    if (accounts[user.email]) {
      accounts[user.email].name = newName;
      accounts[user.email].avatar = user.avatar;
      authManager.saveLocalAccounts(accounts);
    }

    const updatedAvatarSrc = resolveAvatarSrc(user.avatar, user.name);
    const localLogs = analyticsManager.readLocalLogs().map((row) => {
      if ((row.user_email || '').toLowerCase() === user.email) {
        return { ...row, user_name: user.name, avatar: updatedAvatarSrc };
      }
      return row;
    });
    analyticsManager.writeLocalLogs(localLogs);

    authManager.persistCurrentUser();
    this.render();
    analyticsManager.renderAll(false);
    chatManager.renderAll();
    soundFX.success();
    showToast(t('profile_saved_toast'), 'success');
  },

  async handlePasswordChange() {
    const user = authManager.ensureUser();
    if (user.provider === 'guest') {
      showToast(t('profile_pass_guest_err'), 'error');
      return;
    }
    const oldPass = document.getElementById('oldPassInput').value;
    const newPass = document.getElementById('newPassInput').value;
    const confirmPass = document.getElementById('confirmNewPassInput').value;

    if (newPass.length < 6) {
      showToast(t('auth_err_pass_len'), 'error');
      return;
    }
    if (newPass !== confirmPass) {
      showToast(t('auth_err_pass_match'), 'error');
      return;
    }

    if (supabaseClient && navigator.onLine !== false) {
      try {
        const { data: sessionData } = await supabaseClient.auth.getSession();
        if (sessionData && sessionData.session) {
          const { error } = await supabaseClient.auth.updateUser({ password: newPass });
          if (error) {
            showToast(error.message, 'error');
            return;
          }
          const accounts = authManager.loadLocalAccounts();
          if (accounts[user.email]) {
            accounts[user.email].passwordHash = await sha256Hex(newPass);
            authManager.saveLocalAccounts(accounts);
          }
          document.getElementById('changePasswordForm').reset();
          soundFX.success();
          showToast(t('profile_pass_updated'), 'success');
          return;
        }
      } catch (_) {}
    }

    const accounts = authManager.loadLocalAccounts();
    const record = accounts[user.email];
    if (record && record.passwordHash) {
      const oldHash = await sha256Hex(oldPass);
      if (oldHash !== record.passwordHash) {
        showToast(t('profile_pass_wrong_old'), 'error');
        return;
      }
      record.passwordHash = await sha256Hex(newPass);
      authManager.saveLocalAccounts(accounts);
    } else {
      accounts[user.email] = {
        email: user.email,
        name: user.name,
        avatar: user.avatar,
        passwordHash: await sha256Hex(newPass),
        created_at: new Date().toISOString()
      };
      authManager.saveLocalAccounts(accounts);
    }

    document.getElementById('changePasswordForm').reset();
    soundFX.success();
    showToast(t('profile_pass_updated'), 'success');
  },

  async syncToSupabase() {
    if (!supabaseClient || navigator.onLine === false || !authManager.user || !authManager.user.email) return;
    const u = authManager.user;
    const info = authManager.getLevelInfo(u.xp);
    const payload = {
      user_email: u.email.toLowerCase(),
      user_name: u.name,
      avatar: u.avatar || 'initials',
      bio: u.bio || '',
      level: info.levelCode,
      xp: info.totalXp,
      streak_days: streakManager.getEffectiveStreak(u),
      max_streak: Number(u.max_streak) || 0,
      last_active_date: u.last_active_date || '',
      active_dates: Array.isArray(u.active_dates) ? u.active_dates : [],
      best_ers: Number(u.best_ers) || 0,
      best_wpm: Number(u.best_wpm) || 0,
      updated_at: new Date().toISOString()
    };
    try {
      await supabaseClient.from('neuro_profiles').upsert([payload], { onConflict: 'user_email' });
    } catch (_) {}
  },

  async fetchRemoteProfilesSilent() {
    if (!supabaseClient || navigator.onLine === false) return;
    try {
      const { data, error } = await supabaseClient
        .from('neuro_profiles')
        .select('*')
        .order('xp', { ascending: false })
        .limit(100);
      if (!error && Array.isArray(data)) {
        authManager.remoteProfiles = data;
        analyticsManager.renderPodium();
        analyticsManager.renderDirectory();
        chatManager.renderUsersList();
      }
    } catch (_) {}
  }
};

const chatManager = {
  messages: [],
  activeRoomId: 'global',
  activePeer: null,
  userSearch: '',
  realtimeChannel: null,
  lastSeenCount: 0,

  init() {
    this.messages = this.readLocalMessages();
    this.lastSeenCount = this.messages.length;
    this.renderEmojiPicker();
    this.bindEvents();
    this.renderAll();
    this.subscribeRealtime();
    this.fetchMessagesSilent();
    setInterval(() => this.fetchMessagesSilent(), 3000);
  },

  readLocalMessages() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_MESSAGES_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  },

  writeLocalMessages(list) {
    this.messages = list.slice(-300);
    localStorage.setItem(STORAGE_MESSAGES_KEY, JSON.stringify(this.messages));
  },

  makeDmRoomId(emailA, emailB) {
    const pair = [String(emailA || '').toLowerCase(), String(emailB || '').toLowerCase()].sort();
    return `dm:${pair[0]}|${pair[1]}`;
  },

  renderEmojiPicker() {
    const picker = document.getElementById('chatEmojiPicker');
    if (!picker) return;
    picker.innerHTML = AVATAR_EMOJIS.map(
      (em) => `<button type="button" data-chat-emoji="${em}" class="w-8 h-8 rounded-lg hover:bg-slate-800 text-base flex items-center justify-center transition">${em}</button>`
    ).join('');
    picker.querySelectorAll('[data-chat-emoji]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const input = document.getElementById('chatMessageInput');
        input.value += btn.dataset.chatEmoji;
        input.focus();
      });
    });
  },

  bindEvents() {
    document.getElementById('chatGlobalBtn').addEventListener('click', () => {
      this.activeRoomId = 'global';
      this.activePeer = null;
      this.showMobileChatPane(true);
      this.renderAll();
    });

    document.getElementById('chatMobileBackBtn').addEventListener('click', () => {
      this.showMobileChatPane(false);
    });

    document.getElementById('chatUserSearchInput').addEventListener('input', (e) => {
      this.userSearch = e.target.value.trim().toLowerCase();
      this.renderUsersList();
    });

    document.getElementById('chatEmojiToggleBtn').addEventListener('click', () => {
      const picker = document.getElementById('chatEmojiPicker');
      picker.classList.toggle('hidden');
      picker.classList.toggle('flex');
    });

    document.getElementById('chatShareResultBtn').addEventListener('click', () => {
      const user = authManager.ensureUser();
      const info = authManager.getLevelInfo(user.xp);
      const streak = streakManager.getEffectiveStreak(user);
      const bestErs = Number(user.best_ers) || 0;
      const bestWpm = Number(user.best_wpm) || 0;
      const summary = `${t('chat_shared_prefix')} [${info.levelCode} ${info.rank}] | Best ERS: ${bestErs} | Best WPM: ${bestWpm} | Streak: ${streak} 🔥`;
      this.sendMessage(summary);
    });

    document.getElementById('chatForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('chatMessageInput');
      const text = input.value.trim();
      if (!text) return;
      input.value = '';
      document.getElementById('chatEmojiPicker').classList.add('hidden');
      document.getElementById('chatEmojiPicker').classList.remove('flex');
      this.sendMessage(text);
    });
  },

  showMobileChatPane(showChat) {
    const sidebar = document.getElementById('chatSidebarCol');
    const main = document.getElementById('chatMainCol');
    if (window.innerWidth >= 1024) {
      sidebar.classList.remove('hidden');
      main.classList.remove('hidden');
      main.classList.add('flex');
      return;
    }
    if (showChat) {
      sidebar.classList.add('hidden');
      main.classList.remove('hidden');
      main.classList.add('flex');
    } else {
      sidebar.classList.remove('hidden');
      main.classList.add('hidden');
      main.classList.remove('flex');
    }
  },

  openDmWith(targetUser) {
    const me = authManager.ensureUser();
    const peerEmail = (targetUser.email || '').toLowerCase();
    if (!peerEmail || peerEmail === (me.email || '').toLowerCase()) {
      switchTab('chat');
      return;
    }
    this.activeRoomId = this.makeDmRoomId(me.email, peerEmail);
    this.activePeer = {
      email: peerEmail,
      name: targetUser.name || peerEmail,
      avatar: targetUser.avatar || 'initials',
      level: targetUser.level || 'L1',
      streak_days: Number(targetUser.streak_days) || 0,
      bio: targetUser.bio || ''
    };
    switchTab('chat');
    this.showMobileChatPane(true);
    this.renderAll();
    setTimeout(() => document.getElementById('chatMessageInput')?.focus(), 60);
  },

  collectChatUsers() {
    const meEmail = (authManager.user?.email || '').toLowerCase();
    const map = profileManager.getKnownProfilesMap();

    analyticsManager.logs.forEach((row) => {
      const em = (row.user_email || '').toLowerCase();
      if (!em || map.has(em)) return;
      map.set(em, {
        email: em,
        name: row.user_name || em,
        avatar: row.avatar || 'initials',
        bio: '',
        xp: Number(row.xp) || 0,
        level: row.level || 'L1',
        streak_days: 0,
        best_ers: Number(row.ers) || 0,
        best_wpm: Number(row.wpm) || 0,
        updated_at: row.created_at || ''
      });
    });

    this.messages.forEach((m) => {
      const em = (m.sender_email || '').toLowerCase();
      if (!em || map.has(em)) return;
      map.set(em, {
        email: em,
        name: m.sender_name || em,
        avatar: m.sender_avatar || 'initials',
        bio: '',
        xp: 0,
        level: m.sender_level || 'L1',
        streak_days: Number(m.sender_streak) || 0,
        best_ers: 0,
        best_wpm: 0,
        updated_at: m.created_at || ''
      });
    });

    return Array.from(map.values())
      .filter((u) => u.email !== meEmail)
      .filter((u) => !this.userSearch || `${u.name} ${u.email}`.toLowerCase().includes(this.userSearch))
      .sort((a, b) => b.xp - a.xp || b.streak_days - a.streak_days);
  },

  renderAll() {
    this.renderUsersList();
    this.renderHeader();
    this.renderMessages();
    refreshIcons();
  },

  renderUsersList() {
    const globalBtn = document.getElementById('chatGlobalBtn');
    if (globalBtn) {
      globalBtn.classList.toggle('active', this.activeRoomId === 'global');
    }

    const listEl = document.getElementById('chatUsersList');
    if (!listEl) return;
    const users = this.collectChatUsers();
    const meEmail = (authManager.user?.email || '').toLowerCase();

    if (!users.length) {
      listEl.innerHTML = `<div class="text-center text-xs text-slate-500 py-6">${escapeHtml(t('chat_no_users'))}</div>`;
      return;
    }

    listEl.innerHTML = users
      .map((u) => {
        const roomId = this.makeDmRoomId(meEmail, u.email);
        const isActive = this.activeRoomId === roomId ? 'active' : '';
        const avatarSrc = resolveAvatarSrc(u.avatar, u.name);
        const flameHtml = renderMiniFlameHtml(u.streak_days);
        return `
          <button type="button" data-dm-email="${escapeHtml(u.email)}" class="chat-room-item ${isActive} w-full text-left p-2.5 rounded-xl border border-slate-800/90 bg-slate-900/50 hover:border-teal-500/45 transition flex items-center gap-2.5">
            <div class="relative shrink-0">
              <img src="${escapeHtml(avatarSrc)}" alt="" class="w-9 h-9 rounded-full object-cover border border-slate-700">
              <span class="w-2.5 h-2.5 rounded-full bg-teal-400 border-2 border-slate-900 absolute -bottom-0.5 -right-0.5"></span>
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex items-center gap-1.5">
                <span class="text-xs font-bold text-white truncate">${escapeHtml(u.name)}</span>
                <span class="font-mono-tech text-[10px] px-1.5 py-0.2 rounded bg-indigo-500/20 text-indigo-300 font-bold shrink-0">${escapeHtml(u.level)}</span>
                ${flameHtml}
              </div>
              <div class="text-[11px] text-slate-400 truncate">${escapeHtml(u.bio || u.email)}</div>
            </div>
          </button>`;
      })
      .join('');

    listEl.querySelectorAll('[data-dm-email]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const em = btn.dataset.dmEmail;
        const found = users.find((u) => u.email === em);
        if (found) this.openDmWith(found);
      });
    });
    refreshIcons();
  },

  renderHeader() {
    const avatarWrap = document.getElementById('chatHeaderAvatarWrap');
    const titleEl = document.getElementById('chatHeaderTitle');
    const subEl = document.getElementById('chatHeaderSub');

    if (this.activeRoomId === 'global' || !this.activePeer) {
      avatarWrap.innerHTML = '<div class="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-teal-500 flex items-center justify-center text-white"><i data-lucide="globe" class="w-5 h-5" stroke-width="2"></i></div>';
      titleEl.textContent = t('chat_global_title');
      subEl.textContent = t('chat_global_sub');
    } else {
      const p = this.activePeer;
      avatarWrap.innerHTML = `<img src="${escapeHtml(resolveAvatarSrc(p.avatar, p.name))}" alt="" class="w-9 h-9 rounded-full object-cover border border-teal-400/50">`;
      titleEl.textContent = p.name;
      subEl.innerHTML = `<span class="font-mono-tech text-[10px] px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-bold">${escapeHtml(p.level)}</span>${renderMiniFlameHtml(p.streak_days)}<span>${escapeHtml(p.bio || t('chat_dm_sub'))}</span>`;
    }
    refreshIcons();
  },

  renderMessages() {
    const container = document.getElementById('chatMessagesList');
    if (!container) return;
    const meEmail = (authManager.user?.email || '').toLowerCase();

    const roomMsgs = this.messages
      .filter((m) => m.room_id === this.activeRoomId)
      .sort((a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime());

    if (!roomMsgs.length) {
      container.innerHTML = `
        <div class="h-full flex flex-col items-center justify-center text-center py-12 text-slate-500 gap-2">
          <i data-lucide="message-circle" class="w-8 h-8 text-slate-600" stroke-width="2"></i>
          <div class="text-xs sm:text-sm">${escapeHtml(t('chat_empty_room'))}</div>
        </div>`;
      refreshIcons();
      return;
    }

    container.innerHTML = roomMsgs
      .map((m) => {
        const isOwn = (m.sender_email || '').toLowerCase() === meEmail;
        const avatarSrc = resolveAvatarSrc(m.sender_avatar, m.sender_name);
        const timeStr = m.created_at ? formatTimeShort(new Date(m.created_at)) : '';
        const flameHtml = renderMiniFlameHtml(m.sender_streak);

        return `
          <div class="flex items-end gap-2.5 ${isOwn ? 'flex-row-reverse' : ''}">
            <img src="${escapeHtml(avatarSrc)}" alt="" class="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0">
            <div class="max-w-[82%] sm:max-w-[70%] space-y-1 ${isOwn ? 'items-end flex flex-col' : ''}">
              <div class="flex items-center gap-1.5 text-[11px] ${isOwn ? 'flex-row-reverse' : ''}">
                <span class="font-bold text-slate-200">${escapeHtml(m.sender_name)}</span>
                <span class="font-mono-tech text-[10px] px-1.5 rounded bg-slate-800 text-indigo-300 font-bold">${escapeHtml(m.sender_level || 'L1')}</span>
                ${flameHtml}
                <span class="font-mono-tech text-[10px] text-slate-500">${escapeHtml(timeStr)}</span>
              </div>
              <div class="${isOwn ? 'chat-bubble-own rounded-2xl rounded-br-sm' : 'chat-bubble-other rounded-2xl rounded-bl-sm'} px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed break-words">
                ${escapeHtml(m.content)}
              </div>
            </div>
          </div>`;
      })
      .join('');

    container.scrollTop = container.scrollHeight;
    refreshIcons();
  },

  async sendMessage(content) {
    const clean = String(content || '').trim().slice(0, 500);
    if (!clean) return;
    const user = authManager.ensureUser();
    const info = authManager.getLevelInfo(user.xp);
    const streak = streakManager.getEffectiveStreak(user);

    const msg = {
      room_id: this.activeRoomId,
      sender_email: (user.email || '').toLowerCase(),
      sender_name: user.name,
      sender_avatar: user.avatar || 'initials',
      sender_level: info.levelCode,
      sender_streak: streak,
      content: clean,
      created_at: new Date().toISOString()
    };

    this.mergeMessages([msg], false);
    soundFX.click();

    if (supabaseClient && navigator.onLine !== false) {
      try {
        await supabaseClient.from('neuro_messages').insert([msg]);
      } catch (_) {}
    }
  },

  mergeMessages(incoming, checkUnread = true) {
    if (!Array.isArray(incoming) || !incoming.length) return;
    const map = new Map();
    const makeKey = (m) => {
      const ts = m.created_at ? Math.floor(new Date(m.created_at).getTime() / 1000) : '';
      return `${m.room_id}|${(m.sender_email || '').toLowerCase()}|${m.content}|${ts}`;
    };

    this.messages.forEach((m) => map.set(makeKey(m), m));
    const prevSize = map.size;
    let foreignAdded = false;
    const meEmail = (authManager.user?.email || '').toLowerCase();

    incoming.forEach((m) => {
      const k = makeKey(m);
      if (!map.has(k)) {
        map.set(k, m);
        if ((m.sender_email || '').toLowerCase() !== meEmail) {
          foreignAdded = true;
        }
      }
    });

    if (map.size !== prevSize) {
      const sorted = Array.from(map.values()).sort(
        (a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime()
      );
      this.writeLocalMessages(sorted);
      this.renderMessages();
      this.renderUsersList();

      if (checkUnread && foreignAdded && activeTab !== 'chat') {
        document.getElementById('chatUnreadDot')?.classList.remove('hidden');
        document.getElementById('mobileChatUnreadDot')?.classList.remove('hidden');
      }
    }
  },

  subscribeRealtime() {
    if (!supabaseClient) return;
    try {
      this.realtimeChannel = supabaseClient
        .channel('neuro_messages_rt')
        .on(
          'postgres_changes',
          { event: 'INSERT', schema: 'public', table: 'neuro_messages' },
          (payload) => {
            if (payload && payload.new) {
              this.mergeMessages([payload.new], true);
            }
          }
        )
        .subscribe();
    } catch (_) {}
  },

  async fetchMessagesSilent() {
    if (!supabaseClient || navigator.onLine === false) return;
    try {
      const { data, error } = await supabaseClient
        .from('neuro_messages')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(120);
      if (!error && Array.isArray(data)) {
        this.mergeMessages(data.reverse(), true);
      }
    } catch (_) {}
  }
};

const rsvpEngine = {
  words: [],
  index: 0,
  wpm: 350,
  chunkSize: 1,
  showOrp: true,
  pausePunct: true,
  running: false,
  timerId: null,
  elapsedSec: 0,
  clockId: null,
  selectedLibraryId: 'db',
  isCustomText: false,

  init() {
    this.populateSelect();
    this.loadLibraryText('db');
    this.bindEvents();
  },

  populateSelect() {
    const select = document.getElementById('rsvpTextSelect');
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    select.innerHTML = list.map((item) => `<option value="${item.id}">${escapeHtml(item.title)}</option>`).join('');
    select.value = this.selectedLibraryId;
    if (!this.isCustomText) {
      this.loadLibraryText(this.selectedLibraryId, true);
    }
  },

  bindEvents() {
    const slider = document.getElementById('rsvpWpmSlider');
    slider.addEventListener('input', () => {
      this.wpm = Number(slider.value);
      document.getElementById('rsvpWpmLabel').textContent = `${this.wpm} WPM`;
      document.getElementById('rsvpWpmBadge').textContent = `${this.wpm} WPM`;
    });

    document.getElementById('rsvpPlayBtn').addEventListener('click', () => this.toggle());
    document.getElementById('rsvpPrevBtn').addEventListener('click', () => this.step(-this.chunkSize));
    document.getElementById('rsvpNextBtn').addEventListener('click', () => this.step(this.chunkSize));
    document.getElementById('rsvpResetBtn').addEventListener('click', () => this.reset());

    document.querySelectorAll('.rsvp-chunk-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.chunkSize = Number(btn.dataset.rsvpChunk);
        document.querySelectorAll('.rsvp-chunk-btn').forEach((b) => {
          const active = Number(b.dataset.rsvpChunk) === this.chunkSize;
          b.className = active
            ? 'rsvp-chunk-btn py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white border border-indigo-400/60 transition'
            : 'rsvp-chunk-btn py-2 rounded-xl text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700 hover:border-indigo-500/50 transition';
        });
        this.renderWord();
      });
    });

    document.getElementById('rsvpOrpCheck').addEventListener('change', (e) => {
      this.showOrp = e.target.checked;
      this.renderWord();
    });

    document.getElementById('rsvpPunctCheck').addEventListener('change', (e) => {
      this.pausePunct = e.target.checked;
    });

    document.getElementById('rsvpTextSelect').addEventListener('change', (e) => {
      this.isCustomText = false;
      this.selectedLibraryId = e.target.value;
      this.loadLibraryText(this.selectedLibraryId);
    });

    document.getElementById('rsvpOpenPasteBtn').addEventListener('click', () => {
      this.pause();
      document.getElementById('customTextModal').classList.remove('hidden');
      const textarea = document.getElementById('customTextInput');
      textarea.placeholder = t('paste_ph');
      textarea.focus();
      refreshIcons();
    });

    const closeCustom = () => document.getElementById('customTextModal').classList.add('hidden');
    document.getElementById('closeCustomTextBtn').addEventListener('click', closeCustom);
    document.getElementById('cancelCustomTextBtn').addEventListener('click', closeCustom);

    document.getElementById('customTextInput').addEventListener('input', (e) => {
      const count = e.target.value.trim() ? e.target.value.trim().split(/\s+/).length : 0;
      document.getElementById('customTextCounter').textContent = `${count} ${t('rsvp_words_unit')}`;
    });

    document.getElementById('applyCustomTextBtn').addEventListener('click', () => {
      const raw = document.getElementById('customTextInput').value.trim();
      if (!raw) return;
      this.isCustomText = true;
      this.setText(raw);
      pacerEngine.setCustomText(raw, t('pacer_imported_label'));
      closeCustom();
      showToast(t('custom_text_loaded'), 'success');
    });

    document.getElementById('rsvpFileInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const { text, isPdf } = await extractTextFromFile(file);
        if (!text) {
          showToast(t('pdf_error_toast'), 'error');
        } else {
          this.isCustomText = true;
          this.setText(text);
          pacerEngine.setCustomText(text, file.name);
          const count = this.words.length;
          if (isPdf) {
            showToast(t('pdf_loaded_toast').replace('{n}', String(count)), 'success');
          } else {
            showToast(`${t('file_loaded')}: ${file.name} (${count} ${t('rsvp_words_unit')})`, 'success');
          }
        }
      } catch (_) {
        showToast(t('pdf_error_toast'), 'error');
      }
      e.target.value = '';
    });

    document.addEventListener('keydown', (e) => {
      if (e.code !== 'Space' || activeTab !== 'rsvp') return;
      const tag = (document.activeElement && document.activeElement.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return;
      const anyModalOpen = !document.getElementById('authModal').classList.contains('hidden')
        || !document.getElementById('warmupModal').classList.contains('hidden')
        || !document.getElementById('customTextModal').classList.contains('hidden');
      if (anyModalOpen) return;
      e.preventDefault();
      this.toggle();
    });
  },

  loadLibraryText(id) {
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    const item = list.find((x) => x.id === id) || list[0];
    this.setText(item.text);
  },

  setText(rawText) {
    this.pause();
    this.words = rawText.trim().split(/\s+/).filter(Boolean);
    this.index = 0;
    this.elapsedSec = 0;
    document.getElementById('rsvpTimer').textContent = '00:00';
    this.renderWord();
  },

  getOrpIndex(word) {
    const len = word.length;
    if (len <= 1) return 0;
    if (len <= 5) return 1;
    if (len <= 9) return 2;
    if (len <= 13) return 3;
    return 4;
  },

  renderWord() {
    const leftEl = document.getElementById('rsvpWordLeft');
    const orpEl = document.getElementById('rsvpWordOrp');
    const rightEl = document.getElementById('rsvpWordRight');

    if (!this.words.length) {
      leftEl.textContent = '';
      orpEl.textContent = '—';
      rightEl.textContent = '';
      return;
    }

    const safeIdx = Math.min(this.index, Math.max(0, this.words.length - 1));
    const slice = this.words.slice(safeIdx, safeIdx + this.chunkSize);
    const chunkText = slice.join(' ');
    const wordRow = document.getElementById('rsvpWordRow');

    if (wordRow) {
      if (chunkText.length >= 20) {
        wordRow.style.fontSize = 'clamp(1.05rem, 4.3vw, 2.25rem)';
      } else if (chunkText.length >= 14) {
        wordRow.style.fontSize = 'clamp(1.25rem, 5.2vw, 2.85rem)';
      } else {
        wordRow.style.fontSize = '';
      }
    }

    if (!this.showOrp) {
      leftEl.textContent = '';
      orpEl.classList.remove('orp-focus');
      orpEl.classList.add('text-slate-100');
      orpEl.textContent = chunkText;
      rightEl.textContent = '';
    } else {
      orpEl.classList.add('orp-focus');
      orpEl.classList.remove('text-slate-100');
      let focusIdx = this.chunkSize === 1
        ? this.getOrpIndex(chunkText)
        : Math.min(chunkText.length - 1, Math.floor(chunkText.length * 0.38));

      if (chunkText[focusIdx] === ' ' && focusIdx + 1 < chunkText.length) {
        focusIdx += 1;
      }

      leftEl.textContent = chunkText.slice(0, focusIdx);
      orpEl.textContent = chunkText[focusIdx] || '';
      rightEl.textContent = chunkText.slice(focusIdx + 1);
    }

    const total = this.words.length;
    const currentPos = Math.min(total, safeIdx + slice.length);
    const pct = Math.round((currentPos / total) * 100);
    document.getElementById('rsvpProgressText').textContent = `${currentPos} / ${total} ${t('rsvp_words_unit')} (${pct}%)`;
    document.getElementById('rsvpProgressBar').style.width = `${pct}%`;
  },

  getDelayMs(chunkText, count) {
    let ms = (60000 / this.wpm) * count;
    if (this.pausePunct && chunkText) {
      const last = chunkText.trim().slice(-1);
      if (/[.!?…]/.test(last)) {
        ms *= 1.6;
      } else if (/[,:;—–-]/.test(last)) {
        ms *= 1.25;
      }
    }
    return Math.max(40, Math.round(ms));
  },

  toggle() {
    if (this.running) {
      this.pause();
    } else {
      this.start();
    }
  },

  start() {
    if (!this.words.length) return;
    if (this.index >= this.words.length) {
      this.index = 0;
      this.elapsedSec = 0;
      document.getElementById('rsvpTimer').textContent = '00:00';
    }
    this.running = true;
    this.updatePlayButton();
    this.clockId = setInterval(() => {
      this.elapsedSec += 1;
      document.getElementById('rsvpTimer').textContent = formatClock(this.elapsedSec);
    }, 1000);
    this.scheduleNext();
  },

  scheduleNext() {
    if (!this.running) return;
    this.renderWord();
    const slice = this.words.slice(this.index, this.index + this.chunkSize);
    const delay = this.getDelayMs(slice.join(' '), slice.length);

    this.timerId = setTimeout(() => {
      if (!this.running) return;
      this.index += this.chunkSize;
      if (this.index >= this.words.length) {
        this.index = Math.max(0, this.words.length - this.chunkSize);
        this.finish();
        return;
      }
      this.scheduleNext();
    }, delay);
  },

  pause() {
    this.running = false;
    clearTimeout(this.timerId);
    clearInterval(this.clockId);
    this.timerId = null;
    this.clockId = null;
    this.updatePlayButton();
  },

  reset() {
    this.pause();
    this.index = 0;
    this.elapsedSec = 0;
    document.getElementById('rsvpTimer').textContent = '00:00';
    this.renderWord();
  },

  step(delta) {
    this.pause();
    this.index = Math.max(0, Math.min(this.words.length - 1, this.index + delta));
    this.renderWord();
  },

  finish() {
    this.pause();
    this.index = this.words.length;
    document.getElementById('rsvpProgressBar').style.width = '100%';
    document.getElementById('rsvpProgressText').textContent = `${this.words.length} / ${this.words.length} ${t('rsvp_words_unit')} (100%)`;
    authManager.addXp(25);
    recordRealActivity({
      module_name: 'RSVP Spritz',
      wpm: this.wpm,
      ers: 0,
      comp_pct: 0
    });
    soundFX.complete();
    showToast(t('rsvp_done_toast'), 'success');
  },

  updatePlayButton() {
    const wrap = document.getElementById('rsvpPlayIconWrap');
    const text = document.getElementById('rsvpPlayText');
    if (wrap) {
      wrap.innerHTML = `<i data-lucide="${this.running ? 'pause' : 'play'}" class="w-4 h-4" stroke-width="2"></i>`;
      refreshIcons();
    }
    text.textContent = this.running ? t('rsvp_stop') : t('rsvp_start');
  }
};

const schulteEngine = {
  size: 5,
  mode: 'numbers',
  sequence: [],
  tiles: [],
  currentIndex: 0,
  errors: 0,
  startTime: null,
  rafId: null,
  finished: false,

  init() {
    this.bindEvents();
    this.generate();
  },

  bindEvents() {
    document.querySelectorAll('.schulte-size-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.size = Number(btn.dataset.schulteSize);
        document.querySelectorAll('.schulte-size-btn').forEach((b) => {
          const active = Number(b.dataset.schulteSize) === this.size;
          b.className = active
            ? 'schulte-size-btn px-3 py-1.5 rounded-xl text-xs font-bold font-mono-tech bg-indigo-600 text-white border border-indigo-400/60 transition'
            : 'schulte-size-btn px-3 py-1.5 rounded-xl text-xs font-bold font-mono-tech bg-slate-800/80 text-slate-300 border border-slate-700 transition';
        });
        this.generate();
      });
    });

    document.querySelectorAll('.schulte-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.schulteMode;
        document.querySelectorAll('.schulte-mode-btn').forEach((b) => {
          const active = b.dataset.schulteMode === this.mode;
          b.className = active
            ? 'schulte-mode-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-teal-600 text-white border border-teal-400/60 transition'
            : 'schulte-mode-btn px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700 transition';
        });
        this.generate();
      });
    });

    document.getElementById('schulteResetBtn').addEventListener('click', () => this.generate());
  },

  shuffle(array) {
    const arr = array.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  },

  buildSequence() {
    const total = this.size * this.size;
    if (this.mode === 'numbers') {
      return Array.from({ length: total }, (_, i) => ({
        key: `n_${i + 1}`,
        label: String(i + 1),
        kind: 'normal'
      }));
    }

    if (this.mode === 'gorbov') {
      const redCount = Math.ceil(total / 2);
      const blackCount = Math.floor(total / 2);
      const seq = [];
      let r = 1;
      let b = blackCount;
      while (r <= redCount || b >= 1) {
        if (r <= redCount) {
          seq.push({ key: `red_${r}`, label: String(r), kind: 'red' });
          r += 1;
        }
        if (b >= 1) {
          seq.push({ key: `black_${b}`, label: String(b), kind: 'black' });
          b -= 1;
        }
      }
      return seq;
    }

    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    return Array.from({ length: total }, (_, i) => ({
      key: `l_${i}`,
      label: alphabet[i] || String(i + 1),
      kind: 'normal'
    }));
  },

  generate() {
    cancelAnimationFrame(this.rafId);
    this.rafId = null;
    this.startTime = null;
    this.currentIndex = 0;
    this.errors = 0;
    this.finished = false;

    this.sequence = this.buildSequence();
    this.tiles = this.shuffle(this.sequence);

    document.getElementById('schulteTimer').textContent = '00.00';
    document.getElementById('schulteErrors').textContent = '0';
    document.getElementById('schulteResultBanner').classList.add('hidden');

    this.updateTargetDisplay();
    this.renderGrid();
  },

  updateTargetDisplay() {
    const targetEl = document.getElementById('schulteTarget');
    const subEl = document.getElementById('schulteTargetSub');

    if (this.currentIndex >= this.sequence.length) {
      targetEl.innerHTML = '<i data-lucide="circle-check" class="w-7 h-7 text-teal-400" stroke-width="2"></i>';
      subEl.classList.add('hidden');
      refreshIcons();
      return;
    }

    const next = this.sequence[this.currentIndex];
    targetEl.textContent = next.label;

    if (this.mode === 'gorbov') {
      subEl.classList.remove('hidden');
      if (next.kind === 'red') {
        subEl.textContent = t('schulte_red');
        subEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40';
      } else {
        subEl.textContent = t('schulte_black');
        subEl.className = 'text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-200 border border-slate-500/60';
      }
    } else {
      subEl.classList.add('hidden');
    }
  },

  renderGrid() {
    const grid = document.getElementById('schulteGrid');
    grid.style.gridTemplateColumns = `repeat(${this.size}, minmax(0, 1fr))`;
    grid.classList.toggle('grid-size-6', this.size === 6);

    const fontMap = {
      3: 'text-2xl sm:text-4xl',
      4: 'text-xl sm:text-3xl',
      5: 'text-base sm:text-2xl',
      6: ''
    };
    const fontCls = fontMap[this.size] ?? 'text-xl';

    grid.innerHTML = '';
    this.tiles.forEach((tile) => {
      const cell = document.createElement('button');
      cell.type = 'button';
      const kindCls = tile.kind === 'red' ? 'gorbov-red' : tile.kind === 'black' ? 'gorbov-black' : '';
      cell.className = `schulte-cell ${fontCls} ${kindCls}`;
      cell.textContent = tile.label;
      cell.addEventListener('click', () => this.handleCellClick(tile, cell));
      grid.appendChild(cell);
    });

    const dot = document.createElement('div');
    dot.className = 'schulte-fixation-dot';
    grid.appendChild(dot);
  },

  startTimer() {
    if (this.startTime !== null) return;
    this.startTime = performance.now();
    const tick = () => {
      if (this.finished || this.startTime === null) return;
      const elapsed = (performance.now() - this.startTime) / 1000;
      document.getElementById('schulteTimer').textContent = elapsed.toFixed(2).padStart(5, '0');
      this.rafId = requestAnimationFrame(tick);
    };
    this.rafId = requestAnimationFrame(tick);
  },

  handleCellClick(tile, cellEl) {
    if (this.finished) return;
    this.startTimer();

    const expected = this.sequence[this.currentIndex];
    if (tile.key === expected.key) {
      soundFX.click();
      cellEl.classList.remove('schulte-hit');
      void cellEl.offsetWidth;
      cellEl.classList.add('schulte-hit');
      this.currentIndex += 1;
      this.updateTargetDisplay();

      if (this.currentIndex >= this.sequence.length) {
        this.finish();
      }
    } else {
      this.errors += 1;
      document.getElementById('schulteErrors').textContent = String(this.errors);
      soundFX.error();
      cellEl.classList.remove('schulte-wrong');
      void cellEl.offsetWidth;
      cellEl.classList.add('schulte-wrong');
    }
  },

  finish() {
    this.finished = true;
    cancelAnimationFrame(this.rafId);
    const elapsedSec = this.startTime ? (performance.now() - this.startTime) / 1000 : 0;
    const elapsedText = elapsedSec.toFixed(2);
    document.getElementById('schulteTimer').textContent = elapsedText.padStart(5, '0');

    const total = this.sequence.length;
    const accuracy = Math.round((total / (total + this.errors)) * 100);

    document.getElementById('schulteResultTitle').textContent = t('schulte_done_title');
    document.getElementById('schulteResultMeta').textContent = `${this.size}×${this.size} | ${elapsedText}s | ${t('schulte_errors_label')}: ${this.errors}`;
    document.getElementById('schulteResultBanner').classList.remove('hidden');

    if (this.size === 5 && elapsedSec < 35 && this.errors === 0) {
      achievementsManager.markSpecial('schulte_sniper');
    }

    authManager.addXp(30);
    recordRealActivity({
      module_name: `Шульте ${this.size}×${this.size} (${elapsedText}s)`,
      wpm: 0,
      ers: 0,
      comp_pct: accuracy
    });
    soundFX.complete();
    showToast(t('schulte_done_toast'), 'success');
  }
};

const tachistoEngine = {
  mode: 'numbers',
  exposureMs: 250,
  digitLength: 6,
  roundsTotal: 5,
  roundCurrent: 1,
  attempts: 0,
  correct: 0,
  streak: 0,
  currentTarget: '',
  phase: 'idle',
  flashTimer: null,

  init() {
    this.bindEvents();
    this.updateStats();
  },

  bindEvents() {
    document.querySelectorAll('.tachisto-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.tachistoMode;
        document.querySelectorAll('.tachisto-mode-btn').forEach((b) => {
          const active = b.dataset.tachistoMode === this.mode;
          b.className = active
            ? 'tachisto-mode-btn py-2 rounded-xl text-xs font-semibold bg-indigo-600 text-white border border-indigo-400/60 transition'
            : 'tachisto-mode-btn py-2 rounded-xl text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700 transition';
        });
        document.getElementById('tachistoLengthSelect').disabled = this.mode === 'terms';
      });
    });

    const slider = document.getElementById('tachistoSpeedSlider');
    slider.addEventListener('input', () => {
      this.exposureMs = Number(slider.value);
      document.getElementById('tachistoSpeedLabel').textContent = `${this.exposureMs} ms`;
    });

    document.getElementById('tachistoLengthSelect').addEventListener('change', (e) => {
      this.digitLength = Number(e.target.value);
    });

    document.getElementById('tachistoStartBtn').addEventListener('click', () => this.triggerFlash());
    document.getElementById('tachistoResetBtn').addEventListener('click', () => this.resetSession());

    document.getElementById('tachistoForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (this.phase === 'answer') {
        this.checkAnswer();
      }
    });
  },

  generateStimulus() {
    if (this.mode === 'numbers') {
      let out = '';
      for (let i = 0; i < this.digitLength; i += 1) {
        out += String(Math.floor(Math.random() * 10));
      }
      return out;
    }
    return TACHISTO_TERMS[Math.floor(Math.random() * TACHISTO_TERMS.length)];
  },

  triggerFlash() {
    if (this.phase === 'flashing') return;
    clearTimeout(this.flashTimer);
    this.phase = 'flashing';
    this.currentTarget = this.generateStimulus();

    const display = document.getElementById('tachistoDisplay');
    const feedback = document.getElementById('tachistoFeedback');
    const input = document.getElementById('tachistoInput');
    const checkBtn = document.getElementById('tachistoCheckBtn');
    const startBtn = document.getElementById('tachistoStartBtn');

    feedback.textContent = '';
    input.value = '';
    input.disabled = true;
    checkBtn.disabled = true;
    startBtn.disabled = true;

    display.innerHTML = '<i data-lucide="plus" class="w-9 h-9 text-rose-400" stroke-width="2"></i>';
    refreshIcons();

    this.flashTimer = setTimeout(() => {
      display.textContent = this.currentTarget;
      soundFX.click();

      this.flashTimer = setTimeout(() => {
        display.innerHTML = '<i data-lucide="ellipsis" class="w-9 h-9 text-slate-600" stroke-width="2"></i>';
        refreshIcons();
        this.phase = 'answer';
        input.disabled = false;
        input.placeholder = t('tachisto_input_ph');
        checkBtn.disabled = false;
        startBtn.disabled = false;
        input.focus();
      }, this.exposureMs);
    }, 350);
  },

  checkAnswer() {
    const input = document.getElementById('tachistoInput');
    const feedback = document.getElementById('tachistoFeedback');
    const display = document.getElementById('tachistoDisplay');
    const userVal = input.value.trim().toUpperCase();
    const expected = this.currentTarget.trim().toUpperCase();

    this.attempts += 1;
    const isRight = userVal === expected;

    if (isRight) {
      this.correct += 1;
      this.streak += 1;
      feedback.innerHTML = `<span class="text-teal-400 font-semibold inline-flex items-center gap-1.5"><i data-lucide="circle-check" class="w-4 h-4" stroke-width="2"></i>${escapeHtml(t('tachisto_correct'))}</span>`;
      soundFX.success();
    } else {
      this.streak = 0;
      feedback.innerHTML = `<span class="text-rose-400 font-semibold inline-flex items-center gap-1.5"><i data-lucide="circle-x" class="w-4 h-4" stroke-width="2"></i>${escapeHtml(t('tachisto_wrong'))} <span class="font-mono-tech text-white">${escapeHtml(this.currentTarget)}</span></span>`;
      soundFX.error();
    }
    refreshIcons();

    display.innerHTML = `<span class="${isRight ? 'text-teal-300' : 'text-rose-300'}">${escapeHtml(this.currentTarget)}</span>`;
    input.disabled = true;
    document.getElementById('tachistoCheckBtn').disabled = true;
    this.phase = 'idle';

    if (this.roundCurrent >= this.roundsTotal) {
      const acc = Math.round((this.correct / Math.max(1, this.attempts)) * 100);
      authManager.addXp(20);
      recordRealActivity({
        module_name: `Тахистоскоп (${this.exposureMs}ms)`,
        wpm: 0,
        ers: 0,
        comp_pct: acc
      });
      soundFX.complete();
      showToast(t('tachisto_session_done'), 'success');
      this.roundCurrent = 1;
    } else {
      this.roundCurrent += 1;
    }

    this.updateStats();
  },

  resetSession() {
    clearTimeout(this.flashTimer);
    this.roundCurrent = 1;
    this.attempts = 0;
    this.correct = 0;
    this.streak = 0;
    this.phase = 'idle';
    document.getElementById('tachistoInput').value = '';
    document.getElementById('tachistoInput').disabled = true;
    document.getElementById('tachistoCheckBtn').disabled = true;
    document.getElementById('tachistoStartBtn').disabled = false;
    document.getElementById('tachistoFeedback').textContent = '';
    document.getElementById('tachistoDisplay').innerHTML = `<span class="text-slate-500 text-base sm:text-lg font-sans font-medium">${escapeHtml(t('tachisto_ready_hint'))}</span>`;
    this.updateStats();
  },

  updateStats() {
    const acc = this.attempts ? Math.round((this.correct / this.attempts) * 100) : 100;
    document.getElementById('tachistoRound').textContent = `${this.roundCurrent} / ${this.roundsTotal}`;
    document.getElementById('tachistoAccuracy').textContent = `${acc}%`;
    document.getElementById('tachistoStreak').textContent = String(this.streak);
  },

  updateLabels() {
    const sel = document.getElementById('tachistoLengthSelect');
    Array.from(sel.options).forEach((opt) => {
      opt.textContent = `${opt.value} ${t('tachisto_digits_unit')}`;
    });
    if (this.phase === 'idle' && !this.attempts) {
      document.getElementById('tachistoDisplay').innerHTML = `<span class="text-slate-500 text-base sm:text-lg font-sans font-medium">${escapeHtml(t('tachisto_ready_hint'))}</span>`;
    }
  }
};

const pacerEngine = {
  bpm: 90,
  metroRunning: false,
  metroTimer: null,
  beatCount: 0,
  pacerRunning: false,
  pacerTimer: null,
  lines: [],
  activeLine: 0,
  selectedId: 'db',
  customDoc: null,

  init() {
    this.populateSelect();
    this.bindEvents();
  },

  populateSelect() {
    const select = document.getElementById('pacerTextSelect');
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    let optionsHtml = list.map((item) => `<option value="${item.id}">${escapeHtml(item.title)}</option>`).join('');
    if (this.customDoc) {
      optionsHtml = `<option value="custom_doc">${escapeHtml(this.customDoc.title)}</option>` + optionsHtml;
    }
    select.innerHTML = optionsHtml;
    select.value = this.selectedId;
    if (this.selectedId === 'custom_doc' && this.customDoc) {
      this.loadRawText(this.customDoc.text);
    } else {
      this.loadText(this.selectedId);
    }
  },

  setCustomText(rawText, title) {
    this.customDoc = {
      title: `${t('pacer_imported_label')}: ${title || 'PDF'}`,
      text: rawText
    };
    this.selectedId = 'custom_doc';
    this.populateSelect();
  },

  bindEvents() {
    const slider = document.getElementById('pacerBpmSlider');
    slider.addEventListener('input', () => {
      this.bpm = Number(slider.value);
      document.getElementById('pacerBpmLabel').textContent = `${this.bpm} BPM`;
      document.getElementById('metronomePulse').textContent = String(this.bpm);
      if (this.metroRunning) {
        this.stopMetronome();
        this.startMetronome();
      }
      if (this.pacerRunning) {
        clearInterval(this.pacerTimer);
        this.schedulePacerInterval();
      }
    });

    document.getElementById('metronomeToggleBtn').addEventListener('click', () => {
      if (this.metroRunning) {
        this.stopMetronome();
      } else {
        this.startMetronome();
      }
    });

    document.getElementById('pacerTextSelect').addEventListener('change', (e) => {
      this.selectedId = e.target.value;
      if (this.selectedId === 'custom_doc' && this.customDoc) {
        this.loadRawText(this.customDoc.text);
      } else {
        this.loadText(this.selectedId);
      }
    });

    document.getElementById('pacerFileInput').addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      try {
        const { text, isPdf } = await extractTextFromFile(file);
        if (!text) {
          showToast(t('pdf_error_toast'), 'error');
        } else {
          this.setCustomText(text, file.name);
          rsvpEngine.isCustomText = true;
          rsvpEngine.setText(text);
          const wordCount = text.split(/\s+/).filter(Boolean).length;
          if (isPdf) {
            showToast(t('pdf_loaded_toast').replace('{n}', String(wordCount)), 'success');
          } else {
            showToast(`${t('file_loaded')}: ${file.name} (${wordCount} ${t('rsvp_words_unit')})`, 'success');
          }
        }
      } catch (_) {
        showToast(t('pdf_error_toast'), 'error');
      }
      e.target.value = '';
    });

    document.getElementById('pacerStartBtn').addEventListener('click', () => {
      if (this.pacerRunning) {
        this.stopPacer();
      } else {
        this.startPacer();
      }
    });

    document.getElementById('pacerResetBtn').addEventListener('click', () => {
      this.stopPacer();
      this.activeLine = 0;
      this.renderLines();
    });
  },

  loadText(id) {
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    const item = list.find((x) => x.id === id) || list[0];
    this.loadRawText(item.text);
  },

  loadRawText(rawText) {
    this.stopPacer();
    const words = rawText.trim().split(/\s+/).filter(Boolean);
    const wordsPerLine = 8;
    this.lines = [];
    for (let i = 0; i < words.length; i += wordsPerLine) {
      this.lines.push(words.slice(i, i + wordsPerLine).join(' '));
    }
    this.activeLine = 0;
    this.renderLines();
  },

  renderLines() {
    const container = document.getElementById('pacerLinesContainer');
    container.innerHTML = '';
    this.lines.forEach((line, idx) => {
      const div = document.createElement('div');
      div.className = idx === this.activeLine ? 'pacer-line pacer-line-active' : 'pacer-line';
      div.textContent = line;
      div.dataset.lineIdx = String(idx);
      container.appendChild(div);
    });
    this.updateLineCounter();
  },

  highlightLine(idx) {
    const container = document.getElementById('pacerLinesContainer');
    const nodes = container.querySelectorAll('.pacer-line');
    nodes.forEach((n, i) => {
      n.classList.toggle('pacer-line-active', i === idx);
    });
    const activeEl = nodes[idx];
    if (activeEl) {
      activeEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    this.updateLineCounter();
  },

  updateLineCounter() {
    const total = this.lines.length;
    const current = total ? Math.min(total, this.activeLine + 1) : 0;
    document.getElementById('pacerLineInfo').textContent = `${t('pacer_line_unit')} ${current} / ${total}`;
  },

  pulseBeat() {
    const isAccent = this.beatCount % 4 === 0;
    this.beatCount += 1;
    soundFX.tick(isAccent);

    const pulseEl = document.getElementById('metronomePulse');
    const cls = isAccent ? 'beat-accent' : 'beat-active';
    pulseEl.classList.add(cls);
    setTimeout(() => pulseEl.classList.remove('beat-active', 'beat-accent'), 110);
  },

  startMetronome() {
    if (this.metroRunning) return;
    this.metroRunning = true;
    this.beatCount = 0;
    this.updateMetronomeBtn();
    this.pulseBeat();
    const intervalMs = Math.max(200, Math.round(60000 / this.bpm));
    this.metroTimer = setInterval(() => this.pulseBeat(), intervalMs);
  },

  stopMetronome() {
    this.metroRunning = false;
    clearInterval(this.metroTimer);
    this.metroTimer = null;
    this.updateMetronomeBtn();
  },

  updateMetronomeBtn() {
    const wrap = document.getElementById('metronomeToggleIconWrap');
    const text = document.getElementById('metronomeToggleText');
    if (wrap) {
      wrap.innerHTML = `<i data-lucide="${this.metroRunning ? 'square' : 'play'}" class="w-4 h-4" stroke-width="2"></i>`;
      refreshIcons();
    }
    text.textContent = this.metroRunning ? t('pacer_metro_stop') : t('pacer_metro_start');
  },

  schedulePacerInterval() {
    const msPerLine = Math.max(350, Math.round((60000 / this.bpm) * 2));
    this.pacerTimer = setInterval(() => {
      if (this.activeLine + 1 >= this.lines.length) {
        this.finishPacer();
        return;
      }
      this.activeLine += 1;
      this.highlightLine(this.activeLine);
    }, msPerLine);
  },

  startPacer() {
    if (!this.lines.length) return;
    if (this.activeLine >= this.lines.length - 1) {
      this.activeLine = 0;
    }
    this.pacerRunning = true;
    this.highlightLine(this.activeLine);
    this.updatePacerBtn();
    if (document.getElementById('pacerSyncCheck').checked && !this.metroRunning) {
      this.startMetronome();
    }
    this.schedulePacerInterval();
  },

  stopPacer() {
    this.pacerRunning = false;
    clearInterval(this.pacerTimer);
    this.pacerTimer = null;
    if (document.getElementById('pacerSyncCheck').checked && this.metroRunning) {
      this.stopMetronome();
    }
    this.updatePacerBtn();
  },

  stopAll() {
    this.stopPacer();
    this.stopMetronome();
  },

  finishPacer() {
    this.stopAll();
    const totalWords = this.lines.join(' ').split(/\s+/).length;
    const estWpm = Math.round((this.bpm / 2) * 8);
    authManager.addXp(20);
    recordRealActivity({
      module_name: `Оптикалық Пейсер (${totalWords}w)`,
      wpm: estWpm,
      ers: 0,
      comp_pct: 0
    });
    soundFX.complete();
    showToast(t('pacer_done_toast'), 'success');
  },

  updatePacerBtn() {
    const wrap = document.getElementById('pacerStartIconWrap');
    const text = document.getElementById('pacerStartText');
    if (wrap) {
      wrap.innerHTML = `<i data-lucide="${this.pacerRunning ? 'pause' : 'play'}" class="w-4 h-4" stroke-width="2"></i>`;
      refreshIcons();
    }
    text.textContent = this.pacerRunning ? t('pacer_stop') : t('pacer_start');
  }
};

const warmupModal = {
  activeKey: 'eyes',

  init() {
    const modal = document.getElementById('warmupModal');
    const video = document.getElementById('warmupVideo');

    document.getElementById('openWarmupBtn').addEventListener('click', () => this.open());
    document.getElementById('closeWarmupBtn').addEventListener('click', () => this.close());

    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.close();
    });

    document.querySelectorAll('.warmup-tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => this.selectTab(btn.dataset.warmupTab));
    });

    video.addEventListener('error', () => {
      const item = WARMUP_VIDEOS[this.activeKey];
      document.getElementById('warmupFallbackTitle').textContent = t('warmup_missing_video');
      document.getElementById('warmupFallbackPath').textContent = item.src;
      document.getElementById('warmupVideoFallback').classList.remove('hidden');
      refreshIcons();
    });

    video.addEventListener('loadeddata', () => {
      document.getElementById('warmupVideoFallback').classList.add('hidden');
    });

    document.getElementById('completeWarmupBtn').addEventListener('click', () => {
      authManager.addXp(15);
      recordRealActivity({
        module_name: 'Нейро-қыздырыну',
        wpm: 0,
        ers: 0,
        comp_pct: 100
      });
      soundFX.complete();
      showToast(t('warmup_done_toast'), 'success');
      this.close();
    });
  },

  open() {
    document.getElementById('warmupModal').classList.remove('hidden');
    this.selectTab(this.activeKey);
    refreshIcons();
  },

  close() {
    const video = document.getElementById('warmupVideo');
    video.pause();
    document.getElementById('warmupModal').classList.add('hidden');
  },

  selectTab(key) {
    this.activeKey = key;
    const item = WARMUP_VIDEOS[key] || WARMUP_VIDEOS.eyes;
    const video = document.getElementById('warmupVideo');

    document.querySelectorAll('.warmup-tab-btn').forEach((btn) => {
      const active = btn.dataset.warmupTab === key;
      btn.className = active
        ? 'warmup-tab-btn py-2 px-2.5 rounded-xl text-xs font-semibold bg-teal-600 text-white border border-teal-400/60 transition'
        : 'warmup-tab-btn py-2 px-2.5 rounded-xl text-xs font-semibold bg-slate-800/80 text-slate-300 border border-slate-700 transition';
    });

    document.getElementById('warmupVideoFallback').classList.add('hidden');
    video.pause();
    video.src = item.src;
    video.load();
    document.getElementById('warmupInstructions').textContent = t(item.descKey);
  }
};

const wpmDiagnostic = {
  selectedLevel: 0,
  startTime: 0,
  elapsedSec: 0,
  timerInterval: null,
  currentItem: null,
  wordCount: 0,
  lastResult: null,

  init() {
    this.renderLevelCards();
    this.bindEvents();
  },

  bindEvents() {
    document.getElementById('diagStartBtn').addEventListener('click', () => this.startReading());
    document.getElementById('diagFinishReadBtn').addEventListener('click', () => this.finishReading());
    document.getElementById('diagSubmitQuizBtn').addEventListener('click', () => this.submitQuiz());
    document.getElementById('diagRetakeBtn').addEventListener('click', () => this.resetView());
    document.getElementById('diagGoAnalyticsBtn').addEventListener('click', () => switchTab('analytics'));
    document.getElementById('diagDownloadCertBtn').addEventListener('click', () => {
      if (this.lastResult) {
        certificateGenerator.download(this.lastResult);
      }
    });
  },

  renderLevelCards() {
    const container = document.getElementById('diagLevelCards');
    const items = DIAGNOSTIC_DATA[currentLang] || DIAGNOSTIC_DATA.kz;
    const levelLabels = [t('diag_level_1'), t('diag_level_2'), t('diag_level_3')];

    container.innerHTML = '';
    items.forEach((item, idx) => {
      const words = item.text.trim().split(/\s+/).length;
      const active = idx === this.selectedLevel;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = active
        ? 'text-left p-4 rounded-2xl border border-indigo-500 bg-indigo-500/15 shadow-lg shadow-indigo-500/15 transition space-y-2'
        : 'text-left p-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:border-slate-600 transition space-y-2';
      card.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="font-mono-tech text-[11px] font-bold px-2.5 py-0.5 rounded-full ${active ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-300'}">${escapeHtml(levelLabels[idx])}</span>
          <span class="font-mono-tech text-xs text-teal-300">${words} ${escapeHtml(t('rsvp_words_unit'))}</span>
        </div>
        <div class="text-sm font-bold text-white leading-snug">${escapeHtml(item.title)}</div>
      `;
      card.addEventListener('click', () => {
        this.selectedLevel = idx;
        this.renderLevelCards();
      });
      container.appendChild(card);
    });
  },

  showStage(stageId) {
    ['diagIntro', 'diagReading', 'diagQuiz', 'diagResult'].forEach((id) => {
      document.getElementById(id).classList.toggle('hidden', id !== stageId);
    });
    refreshIcons();
  },

  startReading() {
    const items = DIAGNOSTIC_DATA[currentLang] || DIAGNOSTIC_DATA.kz;
    this.currentItem = items[this.selectedLevel] || items[0];
    this.wordCount = this.currentItem.text.trim().split(/\s+/).length;

    document.getElementById('diagTextTitle').textContent = this.currentItem.title;
    document.getElementById('diagWordCount').textContent = `${this.wordCount} ${t('rsvp_words_unit')}`;
    document.getElementById('diagPassage').textContent = this.currentItem.text;
    document.getElementById('diagTimer').textContent = '00:00';

    this.showStage('diagReading');
    this.startTime = performance.now();
    clearInterval(this.timerInterval);
    this.timerInterval = setInterval(() => {
      const sec = (performance.now() - this.startTime) / 1000;
      document.getElementById('diagTimer').textContent = formatClock(sec);
    }, 250);
  },

  finishReading() {
    clearInterval(this.timerInterval);
    this.elapsedSec = Math.max(1, (performance.now() - this.startTime) / 1000);
    document.getElementById('diagReadTimeBadge').textContent = `${this.elapsedSec.toFixed(1)}s`;

    const qContainer = document.getElementById('diagQuestionsContainer');
    qContainer.innerHTML = '';
    this.currentItem.questions.forEach((item, qIdx) => {
      const block = document.createElement('div');
      block.className = 'glass-subtle rounded-xl p-4 space-y-2.5';
      const optsHtml = item.options
        .map(
          (opt, oIdx) => `
          <label class="flex items-center gap-2.5 min-h-[44px] p-3 rounded-xl bg-slate-950/60 hover:bg-slate-800/70 border border-slate-800 cursor-pointer text-xs sm:text-sm text-slate-200 transition">
            <input type="radio" name="diag_q_${qIdx}" value="${oIdx}" class="accent-indigo-500 w-4 h-4">
            <span>${escapeHtml(opt)}</span>
          </label>`
        )
        .join('');
      block.innerHTML = `
        <div class="font-semibold text-sm text-white">${qIdx + 1}. ${escapeHtml(item.q)}</div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${optsHtml}</div>
      `;
      qContainer.appendChild(block);
    });

    this.showStage('diagQuiz');
  },

  submitQuiz() {
    const questions = this.currentItem.questions;
    const answers = [];
    for (let i = 0; i < questions.length; i += 1) {
      const checked = document.querySelector(`input[name="diag_q_${i}"]:checked`);
      if (!checked) {
        showToast(t('diag_answer_all'), 'error');
        return;
      }
      answers.push(Number(checked.value));
    }

    let correctAnswers = 0;
    const reviewHtml = questions
      .map((item, idx) => {
        const ok = answers[idx] === item.answer;
        if (ok) correctAnswers += 1;
        return `
          <div class="flex items-start justify-between gap-3 p-3 rounded-xl border ${ok ? 'bg-teal-500/10 border-teal-500/30' : 'bg-rose-500/10 border-rose-500/30'} text-xs">
            <div class="space-y-0.5">
              <div class="font-semibold text-slate-100">${idx + 1}. ${escapeHtml(item.q)}</div>
              <div class="text-slate-300">${escapeHtml(item.options[item.answer])}</div>
            </div>
            <i data-lucide="${ok ? 'circle-check' : 'circle-x'}" class="w-4 h-4 ${ok ? 'text-teal-400' : 'text-rose-400'} shrink-0 mt-0.5" stroke-width="2"></i>
          </div>`;
      })
      .join('');

    const wpm = Math.round((this.wordCount / this.elapsedSec) * 60);
    const compPct = Math.round((correctAnswers / questions.length) * 100);
    const ers = Math.round(wpm * (compPct / 100));

    document.getElementById('diagResWpm').textContent = String(wpm);
    document.getElementById('diagResComp').textContent = `${compPct}%`;
    document.getElementById('diagResCorrect').textContent = `${correctAnswers} / ${questions.length} (${this.elapsedSec.toFixed(1)}s)`;
    document.getElementById('diagResErs').textContent = String(ers);
    document.getElementById('diagReviewList').innerHTML = reviewHtml;

    const afterLevel = authManager.addXp(50);
    const user = authManager.ensureUser();
    user.best_ers = Math.max(Number(user.best_ers) || 0, ers);
    user.best_wpm = Math.max(Number(user.best_wpm) || 0, wpm);
    authManager.persistCurrentUser();

    const now = new Date();
    const dateStr = `${String(now.getDate()).padStart(2, '0')}.${String(now.getMonth() + 1).padStart(2, '0')}.${now.getFullYear()}`;
    this.lastResult = {
      userName: user.name,
      wpm,
      compPct,
      ers,
      correctAnswers,
      totalQuestions: questions.length,
      levelCode: afterLevel.levelCode,
      rank: afterLevel.rank,
      dateStr
    };

    this.showStage('diagResult');
    refreshIcons();

    recordRealActivity({
      module_name: 'WPM Диагностика',
      wpm,
      ers,
      comp_pct: compPct
    });
    soundFX.complete();
    showToast(t('diag_saved_toast'), 'success');
  },

  resetView() {
    clearInterval(this.timerInterval);
    this.renderLevelCards();
    this.showStage('diagIntro');
  }
};

const analyticsManager = {
  logs: [],
  searchQuery: '',

  init() {
    this.logs = this.readLocalLogs();
    this.bindEvents();
    this.renderAll(false);
    fetchFromSupabaseSilent();
    setInterval(fetchFromSupabaseSilent, 5000);
  },

  bindEvents() {
    document.getElementById('analyticsSearchInput').addEventListener('input', (e) => {
      this.searchQuery = e.target.value.trim().toLowerCase();
      this.renderTable();
    });

    document.getElementById('analyticsRefreshBtn').addEventListener('click', async () => {
      await fetchFromSupabaseSilent();
      await profileManager.fetchRemoteProfilesSilent();
      this.renderAll(false);
      showToast(t('refreshed_toast'), 'success');
    });

    document.getElementById('analyticsCsvBtn').addEventListener('click', () => this.exportCsv());
    document.getElementById('exportJsonBtn').addEventListener('click', () => this.exportJson());
    document.getElementById('clearCacheBtn').addEventListener('click', () => {
      if (!window.confirm(t('clear_confirm'))) return;
      this.logs = [];
      localStorage.removeItem(STORAGE_LOGS_KEY);
      this.renderAll(false);
      showToast(t('cache_cleared'), 'info');
    });
  },

  readLocalLogs() {
    try {
      const parsed = JSON.parse(localStorage.getItem(STORAGE_LOGS_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch (_) {
      return [];
    }
  },

  writeLocalLogs(logs) {
    this.logs = logs.slice(0, 200);
    localStorage.setItem(STORAGE_LOGS_KEY, JSON.stringify(this.logs));
  },

  mergeRemoteLogs(remoteRows) {
    if (!Array.isArray(remoteRows)) return;
    const map = new Map();
    const makeSig = (row) => {
      const ts = row.created_at ? Math.floor(new Date(row.created_at).getTime() / 1000) : (row.time || '');
      return `${row.user_email || row.user_name}|${row.module_name}|${ts}|${row.ers}|${row.wpm}`;
    };

    remoteRows.forEach((row) => {
      map.set(makeSig(row), row);
    });
    this.logs.forEach((localRow) => {
      const sig = makeSig(localRow);
      if (!map.has(sig)) {
        map.set(sig, localRow);
      }
    });

    const merged = Array.from(map.values()).sort((a, b) => {
      const ta = new Date(a.created_at || 0).getTime();
      const tb = new Date(b.created_at || 0).getTime();
      return tb - ta;
    });

    this.writeLocalLogs(merged);
    this.renderAll(false);
  },

  renderAll(notifyBadges = false) {
    achievementsManager.render(notifyBadges);
    this.renderStats();
    this.renderPodium();
    this.renderChart();
    this.renderTable();
    this.renderDirectory();
    profileManager.render();
    refreshIcons();
  },

  renderStats() {
    const uniqueSet = new Set(this.logs.map((r) => (r.user_email || r.user_name || '').toLowerCase()).filter(Boolean));
    const ersLogs = this.logs.filter((r) => Number(r.ers) > 0);
    const avgErs = ersLogs.length
      ? Math.round(ersLogs.reduce((sum, r) => sum + Number(r.ers), 0) / ersLogs.length)
      : 0;
    const bestErs = ersLogs.length
      ? Math.max(...ersLogs.map((r) => Number(r.ers)))
      : 0;

    document.getElementById('statTotalLogs').textContent = String(this.logs.length);
    document.getElementById('statUniqueUsers').textContent = String(uniqueSet.size);
    document.getElementById('statAvgErs').textContent = String(avgErs);
    document.getElementById('statBestErs').textContent = String(bestErs);
  },

  renderPodium() {
    const container = document.getElementById('leaderboardPodium');
    const ersLogs = this.logs.filter((r) => Number(r.ers) > 0);
    const knownProfiles = profileManager.getKnownProfilesMap();
    const meEmail = (authManager.user?.email || '').toLowerCase();

    const bestByUser = new Map();
    ersLogs.forEach((r) => {
      const key = (r.user_email || r.user_name || 'user').toLowerCase();
      const prev = bestByUser.get(key);
      if (!prev || Number(r.ers) > Number(prev.ers)) {
        bestByUser.set(key, r);
      }
    });

    const top3 = Array.from(bestByUser.values())
      .sort((a, b) => Number(b.ers) - Number(a.ers) || Number(b.wpm) - Number(a.wpm))
      .slice(0, 3);

    if (!top3.length) {
      container.className = 'min-h-[185px] flex items-center justify-center pt-2';
      container.innerHTML = `<div class="text-center text-xs sm:text-sm text-slate-400 py-10 px-4">${escapeHtml(t('podium_empty'))}</div>`;
      return;
    }

    container.className = top3.length === 3
      ? 'min-h-[185px] grid grid-cols-3 items-end gap-2 sm:gap-3 pt-2'
      : top3.length === 2
        ? 'min-h-[185px] grid grid-cols-2 items-end gap-2 sm:gap-3 max-w-sm mx-auto pt-2'
        : 'min-h-[185px] flex items-end justify-center pt-2';

    const slots = top3.length === 3
      ? [{ rank: 2, row: top3[1], cls: 'podium-second min-h-[152px] sm:min-h-[160px]', badge: 'bg-slate-400 text-slate-950' },
         { rank: 1, row: top3[0], cls: 'podium-first min-h-[178px] sm:min-h-[190px]', badge: 'bg-amber-400 text-slate-950' },
         { rank: 3, row: top3[2], cls: 'podium-third min-h-[138px] sm:min-h-[145px]', badge: 'bg-orange-400 text-slate-950' }]
      : top3.map((row, i) => ({
          rank: i + 1,
          row,
          cls: i === 0 ? 'podium-first min-h-[175px] w-full max-w-[165px]' : 'podium-second min-h-[152px] w-full max-w-[165px]',
          badge: i === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-400 text-slate-950'
        }));

    container.innerHTML = slots
      .map(({ rank, row, cls, badge }) => {
        const em = (row.user_email || '').toLowerCase();
        const prof = knownProfiles.get(em);
        const displayName = prof?.name || row.user_name;
        const avatar = resolveAvatarSrc(prof?.avatar || row.avatar, displayName);
        const streakDays = prof?.streak_days || 0;
        const crownHtml = rank === 1 ? '<i data-lucide="crown" class="w-4 h-4 text-amber-400 mb-1" stroke-width="2"></i>' : '';
        const dmBtnHtml = em && em !== meEmail
          ? `<button type="button" data-podium-dm="${escapeHtml(em)}" class="mt-2 px-2 py-1.5 rounded-lg bg-slate-900/80 hover:bg-indigo-600/40 border border-slate-700 text-[10px] font-semibold text-teal-300 flex items-center justify-center gap-1 w-full transition"><i data-lucide="message-circle" class="w-3 h-3 shrink-0" stroke-width="2"></i><span class="truncate">${escapeHtml(t('btn_write_dm'))}</span></button>`
          : '';
        return `
          <div class="${cls} min-w-0 rounded-2xl p-2 sm:p-3 flex flex-col items-center justify-between text-center">
            <div class="flex flex-col items-center">
              ${crownHtml}
              <span class="font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded-full ${badge}">#${rank}</span>
            </div>
            <img src="${escapeHtml(avatar)}" alt="" class="w-9 h-9 sm:w-11 sm:h-11 rounded-full object-cover border-2 border-white/25 my-1.5">
            <div class="flex items-center justify-center gap-1 w-full min-w-0">
              <span class="text-[11px] sm:text-xs font-bold text-white truncate">${escapeHtml(displayName)}</span>
              ${renderMiniFlameHtml(streakDays)}
            </div>
            <div class="font-mono-tech text-base sm:text-lg font-extrabold text-teal-300 mt-0.5">${Number(row.ers)} <span class="text-[9px] sm:text-[10px] text-slate-400">ERS</span></div>
            <div class="font-mono-tech text-[9px] sm:text-[10px] text-slate-400 truncate w-full">${Number(row.wpm)} WPM | ${Number(row.comp_pct)}%</div>
            ${dmBtnHtml}
          </div>`;
      })
      .join('');

    container.querySelectorAll('[data-podium-dm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const em = btn.dataset.podiumDm;
        const prof = knownProfiles.get(em);
        const matchRow = top3.find((r) => (r.user_email || '').toLowerCase() === em);
        chatManager.openDmWith({
          email: em,
          name: prof?.name || matchRow?.user_name || em,
          avatar: prof?.avatar || matchRow?.avatar || 'initials',
          level: prof?.level || matchRow?.level || 'L1',
          streak_days: prof?.streak_days || 0,
          bio: prof?.bio || ''
        });
      });
    });

    refreshIcons();
  },

  renderChart() {
    const svg = document.getElementById('progressSvgChart');
    const user = authManager.user;
    const badge = document.getElementById('chartUserBadge');
    badge.textContent = user ? user.name : t('auth_guest_ph');

    const userKey = user ? (user.email || user.name).toLowerCase() : '';
    const points = this.logs
      .filter((r) => {
        if (Number(r.ers) <= 0) return false;
        if (!userKey) return true;
        return (r.user_email || r.user_name || '').toLowerCase() === userKey;
      })
      .slice()
      .sort((a, b) => new Date(a.created_at || 0).getTime() - new Date(b.created_at || 0).getTime())
      .slice(-8);

    const W = 700;
    const H = 175;

    if (points.length === 0) {
      svg.innerHTML = `
        <line x1="35" y1="140" x2="665" y2="140" stroke="rgba(148,163,184,0.16)" stroke-dasharray="4 4"/>
        <text x="${W / 2}" y="${H / 2 - 4}" text-anchor="middle" fill="#94a3b8" font-family="Inter, sans-serif" font-size="13" font-weight="500">${escapeHtml(t('chart_empty'))}</text>
      `;
      return;
    }

    if (points.length === 1) {
      const p = points[0];
      const cx = W / 2;
      const cy = 84;
      svg.innerHTML = `
        <line x1="40" y1="${cy}" x2="${W - 40}" y2="${cy}" stroke="rgba(99,102,241,0.45)" stroke-width="1.5" stroke-dasharray="6 5"/>
        <circle cx="${cx}" cy="${cy}" r="16" fill="rgba(20,184,166,0.22)" class="svg-pulse-dot"/>
        <circle cx="${cx}" cy="${cy}" r="6" fill="#14b8a6" stroke="#020617" stroke-width="2"/>
        <text x="${cx}" y="${cy - 20}" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="15" font-weight="700">${Number(p.ers)} ERS</text>
        <text x="${cx}" y="${cy + 26}" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="11">${escapeHtml(p.time || '')}</text>
        <text x="${cx}" y="156" text-anchor="middle" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="12">${escapeHtml(t('chart_single'))}</text>
      `;
      return;
    }

    const padX = 52;
    const padTop = 34;
    const padBottom = 34;
    const chartW = W - padX * 2;
    const chartH = H - padTop - padBottom;

    const vals = points.map((p) => Number(p.ers));
    const minVal = Math.max(0, Math.min(...vals) - 25);
    const maxVal = Math.max(...vals) + 25;
    const range = Math.max(10, maxVal - minVal);

    const coords = points.map((p, idx) => {
      const x = padX + (idx / (points.length - 1)) * chartW;
      const y = padTop + chartH - ((Number(p.ers) - minVal) / range) * chartH;
      return { x: Number(x.toFixed(1)), y: Number(y.toFixed(1)), ers: Number(p.ers), time: p.time || '' };
    });

    const polyLinePts = coords.map((c) => `${c.x},${c.y}`).join(' ');
    const baseY = padTop + chartH;
    const areaPts = `${coords[0].x},${baseY} ${polyLinePts} ${coords[coords.length - 1].x},${baseY}`;

    const gridLines = [0, 0.5, 1]
      .map((ratio) => {
        const y = (padTop + chartH * ratio).toFixed(1);
        return `<line x1="${padX}" y1="${y}" x2="${W - padX}" y2="${y}" stroke="rgba(148,163,184,0.12)" stroke-dasharray="3 4"/>`;
      })
      .join('');

    const dotsAndLabels = coords
      .map(
        (c) => `
        <circle cx="${c.x}" cy="${c.y}" r="9" fill="rgba(20,184,166,0.16)"/>
        <circle cx="${c.x}" cy="${c.y}" r="4.8" fill="#14b8a6" stroke="#020617" stroke-width="2"/>
        <text x="${c.x}" y="${c.y - 11}" text-anchor="middle" fill="#f8fafc" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">${c.ers}</text>
        <text x="${c.x}" y="${H - 10}" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">${escapeHtml(c.time)}</text>`
      )
      .join('');

    svg.innerHTML = `
      <defs>
        <linearGradient id="ersAreaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#6366f1" stop-opacity="0.38"/>
          <stop offset="100%" stop-color="#6366f1" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridLines}
      <polygon points="${areaPts}" fill="url(#ersAreaGrad)"/>
      <polyline points="${polyLinePts}" fill="none" stroke="#6366f1" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      ${dotsAndLabels}
    `;
  },

  renderTable() {
    const tbody = document.getElementById('activityTableBody');
    const mobileList = document.getElementById('activityMobileList');
    const knownProfiles = profileManager.getKnownProfilesMap();
    const filtered = this.logs.filter((row) => {
      if (!this.searchQuery) return true;
      const hay = `${row.user_name || ''} ${row.user_email || ''} ${row.module_name || ''}`.toLowerCase();
      return hay.includes(this.searchQuery);
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-slate-500 text-xs sm:text-sm">${escapeHtml(t('table_empty'))}</td></tr>`;
      if (mobileList) {
        mobileList.innerHTML = `<div class="py-8 text-center text-slate-500 text-xs">${escapeHtml(t('table_empty'))}</div>`;
      }
      return;
    }

    const sliced = filtered.slice(0, 100);
    tbody.innerHTML = sliced
      .map((row) => {
        const em = (row.user_email || '').toLowerCase();
        const prof = knownProfiles.get(em);
        const displayName = prof?.name || row.user_name;
        const avatar = resolveAvatarSrc(prof?.avatar || row.avatar, displayName);
        const deviceIcon = (row.device || '').includes('Mobile') ? 'smartphone' : 'monitor';
        const compText = Number(row.comp_pct) > 0 ? `${Number(row.comp_pct)}%` : '—';
        const resultHtml = Number(row.ers) > 0
          ? `<span class="font-mono-tech font-bold text-teal-300">${Number(row.ers)} ERS</span> <span class="font-mono-tech text-[11px] text-slate-400">(${Number(row.wpm)} WPM)</span>`
          : Number(row.wpm) > 0
            ? `<span class="font-mono-tech font-semibold text-indigo-300">${Number(row.wpm)} WPM</span>`
            : `<span class="font-mono-tech text-slate-500">—</span>`;

        return `
          <tr class="hover:bg-slate-800/35 transition">
            <td class="py-3 px-4">
              <div class="flex items-center gap-2.5">
                <img src="${escapeHtml(avatar)}" alt="" class="w-8 h-8 rounded-full object-cover border border-slate-700 shrink-0">
                <div class="min-w-0">
                  <div class="font-semibold text-slate-100 truncate max-w-[160px]">${escapeHtml(displayName)}</div>
                  <div class="text-[11px] text-slate-400 truncate max-w-[180px]">${escapeHtml(row.user_email || '—')}</div>
                </div>
              </div>
            </td>
            <td class="py-3 px-4">
              <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 text-xs font-medium">${escapeHtml(row.module_name)}</span>
            </td>
            <td class="py-3 px-4 font-mono-tech text-xs text-slate-300">
              <div>${escapeHtml(row.time || '')}</div>
              <div class="text-[11px] text-slate-400 flex items-center gap-1.5 mt-0.5"><i data-lucide="${deviceIcon}" class="w-3.5 h-3.5 text-teal-400" stroke-width="2"></i>${escapeHtml(row.device || 'Desktop Browser')}</div>
            </td>
            <td class="py-3 px-4 font-mono-tech text-xs">
              <span class="px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/30 font-bold">${escapeHtml(row.level || 'L1')}</span>
              <span class="text-slate-300 ml-1">${Number(row.xp || 0)} XP</span>
            </td>
            <td class="py-3 px-4 text-center font-mono-tech text-xs text-slate-200">${compText}</td>
            <td class="py-3 px-4 text-right">${resultHtml}</td>
          </tr>`;
      })
      .join('');

    if (mobileList) {
      mobileList.innerHTML = sliced
        .slice(0, 40)
        .map((row) => {
          const em = (row.user_email || '').toLowerCase();
          const prof = knownProfiles.get(em);
          const displayName = prof?.name || row.user_name;
          const avatar = resolveAvatarSrc(prof?.avatar || row.avatar, displayName);
          const deviceIcon = (row.device || '').includes('Mobile') ? 'smartphone' : 'monitor';
          const compBadge = Number(row.comp_pct) > 0
            ? `<span class="font-mono-tech text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-200">${Number(row.comp_pct)}%</span>`
            : '';
          const resultHtml = Number(row.ers) > 0
            ? `<span class="font-mono-tech font-bold text-sm text-teal-300">${Number(row.ers)} ERS</span> <span class="font-mono-tech text-[11px] text-slate-400">(${Number(row.wpm)} WPM)</span>`
            : Number(row.wpm) > 0
              ? `<span class="font-mono-tech font-bold text-sm text-indigo-300">${Number(row.wpm)} WPM</span>`
              : `<span class="font-mono-tech text-xs text-slate-500">—</span>`;

          return `
            <div class="glass-subtle rounded-xl p-3 space-y-2.5">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <img src="${escapeHtml(avatar)}" alt="" class="w-9 h-9 rounded-full object-cover border border-slate-700 shrink-0">
                  <div class="min-w-0">
                    <div class="text-xs font-bold text-white truncate">${escapeHtml(displayName)}</div>
                    <div class="font-mono-tech text-[10px] text-slate-400 flex items-center gap-1.5">
                      <span>${escapeHtml(row.time || '')}</span>
                      <i data-lucide="${deviceIcon}" class="w-3 h-3 text-teal-400" stroke-width="2"></i>
                      <span class="truncate">${escapeHtml(row.device || 'Desktop Browser')}</span>
                    </div>
                  </div>
                </div>
                <div class="text-right shrink-0">${resultHtml}</div>
              </div>
              <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/70">
                <span class="inline-flex items-center px-2 py-0.5 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 text-[11px] font-medium">${escapeHtml(row.module_name)}</span>
                <div class="flex items-center gap-1.5 font-mono-tech text-[11px]">
                  <span class="px-1.5 py-0.5 rounded bg-teal-500/15 text-teal-300 border border-teal-500/30 font-bold">${escapeHtml(row.level || 'L1')}</span>
                  <span class="text-slate-300">${Number(row.xp || 0)} XP</span>
                  ${compBadge}
                </div>
              </div>
            </div>`;
        })
        .join('');
    }
    refreshIcons();
  },

  renderDirectory() {
    const grid = document.getElementById('userDirectoryGrid');
    const knownProfiles = profileManager.getKnownProfilesMap();
    const meEmail = (authManager.user?.email || '').toLowerCase();
    const usersMap = new Map();

    knownProfiles.forEach((p, key) => {
      usersMap.set(key, {
        name: p.name,
        email: p.email,
        avatar: p.avatar,
        bio: p.bio || '',
        level: p.level || 'L1',
        xp: Number(p.xp) || 0,
        bestErs: Number(p.best_ers) || 0,
        streak_days: Number(p.streak_days) || 0,
        sessions: 0
      });
    });

    this.logs.forEach((row) => {
      const key = (row.user_email || row.user_name || '').toLowerCase();
      if (!key) return;
      const existing = usersMap.get(key) || {
        name: row.user_name,
        email: row.user_email || '',
        avatar: row.avatar || 'initials',
        bio: '',
        level: row.level || 'L1',
        xp: 0,
        bestErs: 0,
        streak_days: 0,
        sessions: 0
      };
      existing.sessions += 1;
      if (Number(row.xp) >= existing.xp) {
        existing.xp = Number(row.xp) || 0;
        existing.level = row.level || existing.level;
      }
      if (Number(row.ers) > existing.bestErs) {
        existing.bestErs = Number(row.ers);
      }
      usersMap.set(key, existing);
    });

    const users = Array.from(usersMap.values()).sort((a, b) => b.xp - a.xp);
    if (!users.length) {
      grid.innerHTML = `<div class="col-span-full text-center text-slate-500 text-xs sm:text-sm py-6">${escapeHtml(t('directory_empty'))}</div>`;
      return;
    }

    grid.innerHTML = users
      .map((u) => {
        const em = (u.email || '').toLowerCase();
        const avatarSrc = resolveAvatarSrc(u.avatar, u.name);
        const canDm = em && em !== meEmail;
        return `
          <div class="glass-subtle rounded-xl p-3.5 flex items-center justify-between gap-3">
            <div class="flex items-center gap-3 min-w-0">
              <img src="${escapeHtml(avatarSrc)}" alt="" class="w-10 h-10 rounded-full object-cover border border-indigo-400/40 shrink-0">
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <span class="text-sm font-bold text-white truncate">${escapeHtml(u.name)}</span>
                  ${renderMiniFlameHtml(u.streak_days)}
                </div>
                <div class="text-[11px] text-slate-400 truncate">${escapeHtml(u.email || 'Guest')}</div>
                <div class="font-mono-tech text-[11px] text-teal-300 mt-0.5">${escapeHtml(u.level)} | ${u.xp} XP | ${u.sessions} ${escapeHtml(t('directory_sessions'))}</div>
              </div>
            </div>
            <div class="flex flex-col items-end gap-1.5 shrink-0">
              <div class="text-right">
                <div class="font-mono-tech text-sm font-extrabold text-indigo-300">${u.bestErs}</div>
                <div class="text-[10px] text-slate-400 uppercase">Best ERS</div>
              </div>
              ${canDm ? `<button type="button" data-dir-dm="${escapeHtml(em)}" class="px-2.5 py-1 rounded-lg bg-indigo-600/20 hover:bg-indigo-600/40 border border-indigo-500/40 text-[11px] font-semibold text-indigo-200 flex items-center gap-1 transition"><i data-lucide="message-circle" class="w-3 h-3" stroke-width="2"></i><span>${escapeHtml(t('btn_write_dm'))}</span></button>` : ''}
            </div>
          </div>`;
      })
      .join('');

    grid.querySelectorAll('[data-dir-dm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const em = btn.dataset.dirDm;
        const found = users.find((u) => (u.email || '').toLowerCase() === em);
        if (found) chatManager.openDmWith(found);
      });
    });

    refreshIcons();
  },

  exportCsv() {
    const headers = ['User Name', 'Email', 'Module', 'WPM', 'ERS', 'Comp %', 'Level', 'XP', 'Device', 'Time', 'Created At'];
    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = this.logs.map((r) =>
      [r.user_name, r.user_email, r.module_name, r.wpm, r.ers, r.comp_pct, r.level, r.xp, r.device, r.time, r.created_at]
        .map(escapeCsv)
        .join(',')
    );
    const csv = '\uFEFF' + [headers.join(','), ...rows].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuroread_analytics_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('csv_exported'), 'success');
  },

  exportJson() {
    const blob = new Blob([JSON.stringify(this.logs, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `neuroread_logs_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(t('json_exported'), 'success');
  }
};

async function recordRealActivity({ module_name, wpm = 0, ers = 0, comp_pct = 0 }) {
  const user = authManager.ensureUser();
  if (Number(wpm) > (Number(user.best_wpm) || 0)) user.best_wpm = Number(wpm);
  if (Number(ers) > (Number(user.best_ers) || 0)) user.best_ers = Number(ers);

  streakManager.recordCompletion();

  const levelInfo = authManager.getLevelInfo(user.xp);
  const now = new Date();

  const entry = {
    user_name: user.name,
    user_email: user.email || '',
    avatar: resolveAvatarSrc(user.avatar, user.name),
    module_name,
    wpm: Number(wpm) || 0,
    ers: Number(ers) || 0,
    comp_pct: Number(comp_pct) || 0,
    level: levelInfo.levelCode,
    xp: levelInfo.totalXp,
    device: getDeviceLabel(),
    time: formatTimeShort(now),
    created_at: now.toISOString()
  };

  const localLogs = analyticsManager.readLocalLogs();
  localLogs.unshift(entry);
  analyticsManager.writeLocalLogs(localLogs);
  analyticsManager.renderAll(true);
  chatManager.renderUsersList();

  if (supabaseClient && navigator.onLine !== false) {
    try {
      await supabaseClient.from('neuro_sessions').insert([entry]);
    } catch (_) {}
  }
}

async function fetchFromSupabaseSilent() {
  if (!supabaseClient || navigator.onLine === false) return;
  try {
    const { data, error } = await supabaseClient
      .from('neuro_sessions')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);
    if (!error && Array.isArray(data)) {
      analyticsManager.mergeRemoteLogs(data);
    }
    await profileManager.fetchRemoteProfilesSilent();
  } catch (_) {}
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
  document.documentElement.lang = lang === 'kz' ? 'kk' : lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('bg-indigo-600', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('text-slate-400', !active);
    btn.classList.toggle('hover:text-white', !active);
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.getElementById('analyticsSearchInput').placeholder = t('search_ph');
  document.getElementById('guestNameInput').placeholder = t('auth_guest_ph');
  document.getElementById('tachistoInput').placeholder = t('tachisto_input_ph');
  document.getElementById('chatUserSearchInput').placeholder = t('chat_user_search_ph');
  document.getElementById('chatMessageInput').placeholder = t('chat_input_ph');
  document.getElementById('profileBioInput').placeholder = t('profile_bio_ph');

  rsvpEngine.populateSelect();
  rsvpEngine.updatePlayButton();
  rsvpEngine.renderWord();
  zenModeManager.updateButton();
  themeManager.apply(themeManager.current, false);
  schulteEngine.updateTargetDisplay();
  tachistoEngine.updateLabels();
  pacerEngine.populateSelect();
  pacerEngine.updateMetronomeBtn();
  pacerEngine.updatePacerBtn();
  wpmDiagnostic.renderLevelCards();
  analyticsManager.renderAll(false);
  profileManager.render();
  chatManager.renderAll();
  authManager.updateHeader();
  streakManager.render();
  document.getElementById('warmupInstructions').textContent = t(WARMUP_VIDEOS[warmupModal.activeKey].descKey);
  refreshIcons();
}

function switchTab(tabId) {
  if (activeTab === 'rsvp' && tabId !== 'rsvp') {
    rsvpEngine.pause();
    if (zenModeManager.active) zenModeManager.exit();
  }
  if (activeTab === 'pacer' && tabId !== 'pacer') pacerEngine.stopAll();
  activeTab = tabId;

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  document.querySelectorAll('[data-mobile-tab]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mobileTab === tabId);
  });

  const practiceBtn = document.getElementById('mobilePracticeBtn');
  if (practiceBtn) {
    const inPracticeMenu = ['tachisto', 'pacer', 'diagnostic', 'profile'].includes(tabId);
    practiceBtn.classList.toggle('active', inPracticeMenu);
  }

  document.querySelectorAll('.module-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `module-${tabId}`);
  });

  if (tabId === 'analytics') {
    analyticsManager.renderAll(false);
  } else if (tabId === 'profile') {
    profileManager.render();
  } else if (tabId === 'chat') {
    document.getElementById('chatUnreadDot')?.classList.add('hidden');
    document.getElementById('mobileChatUnreadDot')?.classList.add('hidden');
    chatManager.renderAll();
  }

  if (window.innerWidth < 768) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  refreshIcons();
}

function initMobileNav() {
  const sheet = document.getElementById('mobilePracticeSheet');
  const openSheet = () => {
    if (!sheet) return;
    sheet.classList.remove('hidden');
    refreshIcons();
  };
  const closeSheet = () => {
    if (!sheet) return;
    sheet.classList.add('hidden');
  };

  document.querySelectorAll('[data-mobile-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSheet();
      const target = btn.dataset.mobileTab;
      if (target === 'chat' && window.innerWidth < 1024) {
        chatManager.showMobileChatPane(false);
      }
      switchTab(target);
    });
  });

  document.getElementById('mobilePracticeBtn')?.addEventListener('click', openSheet);
  document.getElementById('closePracticeSheetBtn')?.addEventListener('click', closeSheet);
  sheet?.addEventListener('click', (e) => {
    if (e.target === sheet) closeSheet();
  });

  document.querySelectorAll('[data-sheet-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeSheet();
      switchTab(btn.dataset.sheetTab);
    });
  });

  document.getElementById('mobileSheetWarmupBtn')?.addEventListener('click', () => {
    closeSheet();
    warmupModal.open();
  });

  document.getElementById('profileMobileLogoutBtn')?.addEventListener('click', () => {
    authManager.logout();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      chatManager.showMobileChatPane(true);
    }
  });
}

function updateSoundUi() {
  const wrap = document.getElementById('soundIconWrap');
  const btn = document.getElementById('soundToggleBtn');
  if (wrap) {
    wrap.innerHTML = `<i data-lucide="${soundEnabled ? 'volume-2' : 'volume-x'}" class="w-4 h-4" stroke-width="2"></i>`;
  }
  btn.classList.toggle('text-teal-400', soundEnabled);
  btn.classList.toggle('text-slate-500', !soundEnabled);
  refreshIcons();
}

document.addEventListener('DOMContentLoaded', () => {
  initSupabase();
  configurePdfWorker();

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem(STORAGE_SOUND_KEY, String(soundEnabled));
    updateSoundUi();
    if (soundEnabled) soundFX.click();
  });

  themeManager.init();
  zenModeManager.init();
  initMobileNav();
  updateSoundUi();
  authManager.init();
  analyticsManager.init();
  profileManager.init();
  chatManager.init();
  rsvpEngine.init();
  schulteEngine.init();
  tachistoEngine.init();
  pacerEngine.init();
  warmupModal.init();
  wpmDiagnostic.init();
  applyLanguage(currentLang);
  refreshIcons();
});
