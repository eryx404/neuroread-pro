const SUPABASE_URL = 'YOUR_SUPABASE_URL';
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_PUBLISHABLE_KEY';
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID';

const STORAGE_LOGS_KEY = 'neuroread_real_logs_v2';
const STORAGE_USER_KEY = 'neuroread_user_v2';
const STORAGE_PROFILES_KEY = 'neuroread_profiles_v2';
const STORAGE_LANG_KEY = 'neuroread_lang_v2';
const STORAGE_SOUND_KEY = 'neuroread_sound_v2';

const RANK_TITLES = ['Junior Reader', 'Active Reader', 'Speed Reader', 'Neuro Master'];

const I18N = {
  kz: {
    tab_rsvp: 'RSVP Spritz',
    tab_schulte: 'Шульте кестесі',
    tab_tachisto: 'Көру & Тахисто',
    tab_pacer: 'Метроном & Пейсер',
    tab_diagnostic: 'WPM Диагностика',
    tab_analytics: 'Аналитика',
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
    rsvp_file_btn: 'Файл (.txt)',
    rsvp_words_unit: 'сөз',
    rsvp_done_toast: 'RSVP жаттығуы аяқталды! +25 XP',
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
    diag_retake_btn: 'Қайта тапсыру',
    diag_analytics_btn: 'Аналитиканы ашу',
    diag_answer_all: 'Барлық 5 сұраққа жауап беріңіз',
    diag_saved_toast: 'Диагностика нәтижесі сақталды! +50 XP',
    diag_level_1: '1-деңгей · Базалық',
    diag_level_2: '2-деңгей · Орташа',
    diag_level_3: '3-деңгей · Күрделі',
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
    warmup_complete_btn: 'Жаттығуды аяқтау ✓',
    warmup_done_toast: 'Нейро-қыздырыну аяқталды! +15 XP',
    warmup_missing_video: 'Бейнефайл табылмады. Файлды мына жолға орналастырыңыз:',
    warmup_desc_eyes: 'Басыңызды қимылдатпай, көзбен көлденең, тік және сегіздік (∞) бағытта 30–45 секунд баяу қозғалыстар жасаңыз. Соңында көзді 5 секунд жұмып демалдырыңыз.',
    warmup_desc_fingers: 'Екі қолдың саусақтарын кезекпен «сақина» және «қайшы-жұдырық» комбинациясында үйлестіре қимылдатыңыз. Бұл мидың екі жарты шарын белсендіреді.',
    warmup_desc_brain: 'Терең дем алып (4 сек), демді ұстап (4 сек), баяу шығарыңыз (4 сек). Перифериялық көру өрісін кеңейтіп, орталық нүктеге 1 минут шоғырланыңыз.',
    auth_subtitle: 'Прогресті сақтау және рейтингке қатысу үшін жүйеге кіріңіз',
    auth_google_btn: 'Google арқылы кіру',
    auth_or: 'немесе',
    auth_guest_label: 'Қонақ режимі (Аты-жөніңіз)',
    auth_guest_ph: 'Қонақ Оқушы',
    auth_guest_btn: 'Қонақ ретінде бастау',
    auth_google_setup: 'Google OAuth үшін app.js ішіне GOOGLE_CLIENT_ID кілтін енгізіңіз',
    auth_welcome: 'Қош келдіңіз,',
    auth_logout_toast: 'Жүйеден шықтыңыз',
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
    rsvp_file_btn: 'Файл (.txt)',
    rsvp_words_unit: 'слов',
    rsvp_done_toast: 'Тренировка RSVP завершена! +25 XP',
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
    diag_retake_btn: 'Пройти снова',
    diag_analytics_btn: 'Открыть аналитику',
    diag_answer_all: 'Ответьте на все 5 вопросов',
    diag_saved_toast: 'Результат диагностики сохранён! +50 XP',
    diag_level_1: 'Уровень 1 · Базовый',
    diag_level_2: 'Уровень 2 · Средний',
    diag_level_3: 'Уровень 3 · Продвинутый',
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
    warmup_complete_btn: 'Завершить упражнение ✓',
    warmup_done_toast: 'Нейро-разминка завершена! +15 XP',
    warmup_missing_video: 'Видеофайл не найден. Поместите файл по пути:',
    warmup_desc_eyes: 'Не двигая головой, плавно переводите взгляд влево-вправо, вверх-вниз и по траектории восьмёрки (∞) 30–45 секунд. В конце закройте глаза на 5 секунд.',
    warmup_desc_fingers: 'Выполняйте синхронные и асинхронные переключения пальцев обеих рук для активации межполушарных нейронных связей.',
    warmup_desc_brain: 'Выполните квадратное дыхание (4–4–4 сек) и удерживайте концентрацию на центральной точке, расширяя периферическое зрение.',
    auth_subtitle: 'Войдите в систему, чтобы сохранять прогресс и участвовать в рейтинге',
    auth_google_btn: 'Войти через Google',
    auth_or: 'или',
    auth_guest_label: 'Гостевой режим (Ваше имя)',
    auth_guest_ph: 'Гость Ученик',
    auth_guest_btn: 'Начать как гость',
    auth_google_setup: 'Для Google OAuth укажите GOOGLE_CLIENT_ID в файле app.js',
    auth_welcome: 'Добро пожаловать,',
    auth_logout_toast: 'Вы вышли из аккаунта',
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
    rsvp_file_btn: 'File (.txt)',
    rsvp_words_unit: 'words',
    rsvp_done_toast: 'RSVP session completed! +25 XP',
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
    diag_retake_btn: 'Retake Test',
    diag_analytics_btn: 'Open Analytics',
    diag_answer_all: 'Please answer all 5 questions',
    diag_saved_toast: 'Diagnostic saved! +50 XP',
    diag_level_1: 'Level 1 · Foundation',
    diag_level_2: 'Level 2 · Intermediate',
    diag_level_3: 'Level 3 · Advanced',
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
    warmup_complete_btn: 'Complete Exercise ✓',
    warmup_done_toast: 'Neuro-warmup completed! +15 XP',
    warmup_missing_video: 'Video file not found. Place the MP4 at:',
    warmup_desc_eyes: 'Keep your head still and move your eyes horizontally, vertically, and in a smooth figure-eight (∞) for 30–45 seconds, then rest with closed eyes for 5 seconds.',
    warmup_desc_fingers: 'Alternate coordinated finger patterns with both hands to stimulate inter-hemispheric neural readiness before speed reading.',
    warmup_desc_brain: 'Practice box breathing (4s inhale, 4s hold, 4s exhale) while softening gaze onto a single center point to expand peripheral vision.',
    auth_subtitle: 'Sign in to save your XP progress and join the live leaderboard',
    auth_google_btn: 'Sign in with Google',
    auth_or: 'or',
    auth_guest_label: 'Guest Mode (Your Name)',
    auth_guest_ph: 'Guest Learner',
    auth_guest_btn: 'Continue as Guest',
    auth_google_setup: 'Set GOOGLE_CLIENT_ID in app.js to enable Google OAuth',
    auth_welcome: 'Welcome,',
    auth_logout_toast: 'Signed out successfully',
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

let supabaseClient = null;
let currentLang = localStorage.getItem(STORAGE_LANG_KEY) || 'kz';
if (!I18N[currentLang]) currentLang = 'kz';
let soundEnabled = localStorage.getItem(STORAGE_SOUND_KEY) !== 'false';
let activeTab = 'rsvp';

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

function generateAvatarSvg(name) {
  const clean = (name || 'NR').trim();
  const parts = clean.split(/\s+/).filter(Boolean);
  const initials = ((parts[0]?.[0] || '') + (parts[1]?.[0] || parts[0]?.[1] || '')).toUpperCase() || 'NR';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#4f46e5"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs><rect width="64" height="64" rx="32" fill="url(#g)"/><text x="32" y="38" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="22" font-weight="700">${escapeHtml(initials)}</text></svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const styles = {
    info: 'border-indigo-500/45 bg-slate-900/95 text-slate-100',
    success: 'border-teal-500/50 bg-slate-900/95 text-teal-200',
    error: 'border-rose-500/50 bg-slate-900/95 text-rose-200'
  };
  const icons = {
    info: 'fa-circle-info text-indigo-400',
    success: 'fa-circle-check text-teal-400',
    error: 'fa-triangle-exclamation text-rose-400'
  };
  const el = document.createElement('div');
  el.className = `toast-item pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-xl backdrop-blur-xl text-xs sm:text-sm font-medium ${styles[type] || styles.info}`;
  el.innerHTML = `<i class="fa-solid ${icons[type] || icons.info}"></i><span>${escapeHtml(message)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3200);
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

const authManager = {
  user: null,
  gisInitialized: false,

  init() {
    const saved = localStorage.getItem(STORAGE_USER_KEY);
    if (saved) {
      try {
        this.user = JSON.parse(saved);
      } catch (_) {
        this.user = null;
      }
    }
    this.bindEvents();
    this.updateHeader();
    this.initGoogleAuth();
    if (!this.user) {
      this.openModal(false);
    }
  },

  bindEvents() {
    document.getElementById('headerUserBtn').addEventListener('click', () => this.openModal(Boolean(this.user)));
    document.getElementById('logoutBtn').addEventListener('click', () => this.logout());
    document.getElementById('closeAuthBtn').addEventListener('click', () => this.closeModal());

    document.getElementById('guestLoginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('guestNameInput');
      const rawName = input.value.trim() || t('auth_guest_ph');
      const guestEmail = `guest.${rawName.toLowerCase().replace(/[^a-z0-9а-яёәіңғүұқөһ]+/gi, '_')}@neuroread.local`;
      this.loginWithProfile({
        name: rawName,
        email: guestEmail,
        avatar: generateAvatarSvg(rawName),
        provider: 'guest'
      });
      input.value = '';
    });

    document.getElementById('googleFallbackBtn').addEventListener('click', () => {
      if (!isGoogleConfigured()) {
        showToast(t('auth_google_setup'), 'info');
        return;
      }
      if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.prompt();
      } else {
        showToast(t('auth_google_setup'), 'error');
      }
    });
  },

  initGoogleAuth(retries = 12) {
    const container = document.getElementById('googleSignInBtn');
    const fallbackBtn = document.getElementById('googleFallbackBtn');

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
      width: 320,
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
      this.loginWithProfile({
        name: payload.name || payload.email || 'Google User',
        email: payload.email || '',
        avatar: payload.picture || generateAvatarSvg(payload.name || 'G'),
        provider: 'google'
      });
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

  loginWithProfile({ name, email, avatar, provider }) {
    const profiles = this.loadProfilesMap();
    const key = (email || name).toLowerCase();
    const existing = profiles[key];
    const xp = existing ? Number(existing.xp) || 0 : 0;

    this.user = {
      name,
      email,
      avatar: avatar || generateAvatarSvg(name),
      provider,
      xp
    };
    profiles[key] = { ...this.user };
    this.saveProfilesMap(profiles);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(this.user));

    this.updateHeader();
    this.closeModal();
    analyticsManager.renderAll();
    soundFX.success();
    showToast(`${t('auth_welcome')} ${name}!`, 'success');
  },

  logout() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      try {
        window.google.accounts.id.disableAutoSelect();
        window.google.accounts.id.cancel();
      } catch (_) {}
    }
    this.user = null;
    localStorage.removeItem(STORAGE_USER_KEY);
    this.updateHeader();
    this.initGoogleAuth();
    this.openModal(false);
    showToast(t('auth_logout_toast'), 'info');
  },

  getLevelInfo(xp = 0) {
    const safeXp = Math.max(0, Number(xp) || 0);
    const levelNum = Math.floor(safeXp / 250) + 1;
    const rank = RANK_TITLES[Math.min(levelNum - 1, RANK_TITLES.length - 1)];
    const levelCode = `L${levelNum}`;
    const xpInLevel = safeXp % 250;
    const pct = Math.round((xpInLevel / 250) * 100);
    return { levelNum, levelCode, rank, xpInLevel, pct, totalXp: safeXp };
  },

  ensureUser() {
    if (!this.user) {
      this.loginWithProfile({
        name: t('auth_guest_ph'),
        email: 'guest@neuroread.local',
        avatar: generateAvatarSvg(t('auth_guest_ph')),
        provider: 'guest'
      });
    }
    return this.user;
  },

  addXp(amount) {
    const user = this.ensureUser();
    const before = this.getLevelInfo(user.xp).levelNum;
    user.xp = (Number(user.xp) || 0) + amount;
    const afterInfo = this.getLevelInfo(user.xp);

    const profiles = this.loadProfilesMap();
    const key = (user.email || user.name).toLowerCase();
    profiles[key] = { ...user };
    this.saveProfilesMap(profiles);
    localStorage.setItem(STORAGE_USER_KEY, JSON.stringify(user));

    this.updateHeader();
    if (afterInfo.levelNum > before) {
      showToast(`${t('level_up_toast')} ${afterInfo.levelCode} ${afterInfo.rank}`, 'success');
    }
    return afterInfo;
  },

  updateHeader() {
    const user = this.user || {
      name: t('auth_guest_ph'),
      email: '',
      avatar: generateAvatarSvg('NR'),
      xp: 0
    };
    const info = this.getLevelInfo(user.xp);

    document.getElementById('headerLevelBadge').textContent = info.levelCode;
    document.getElementById('headerRankTitle').textContent = info.rank;
    document.getElementById('headerXpText').textContent = `${info.xpInLevel} / 250 XP`;
    document.getElementById('headerXpBar').style.width = `${info.pct}%`;
    document.getElementById('headerAvatar').src = user.avatar || generateAvatarSvg(user.name);
    document.getElementById('headerUserName').textContent = user.name;
    document.getElementById('headerUserMeta').textContent = `${info.levelCode} · ${info.totalXp} XP`;
  },

  openModal(allowClose = true) {
    const modal = document.getElementById('authModal');
    const closeBtn = document.getElementById('closeAuthBtn');
    closeBtn.classList.toggle('hidden', !allowClose);
    modal.classList.remove('hidden');
    this.initGoogleAuth();
  },

  closeModal() {
    document.getElementById('authModal').classList.add('hidden');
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
      closeCustom();
      showToast(t('custom_text_loaded'), 'success');
    });

    document.getElementById('rsvpFileInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const content = String(reader.result || '').trim();
        if (content) {
          this.isCustomText = true;
          this.setText(content);
          showToast(`${t('file_loaded')}: ${file.name}`, 'success');
        }
      };
      reader.readAsText(file, 'UTF-8');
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

  loadLibraryText(id, keepPaused = false) {
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    const item = list.find((x) => x.id === id) || list[0];
    this.setText(item.text, keepPaused);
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
    const icon = document.getElementById('rsvpPlayIcon');
    const text = document.getElementById('rsvpPlayText');
    icon.className = this.running ? 'fa-solid fa-pause' : 'fa-solid fa-play';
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
      targetEl.textContent = '✓';
      subEl.classList.add('hidden');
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

    const fontMap = {
      3: 'text-2xl sm:text-4xl',
      4: 'text-xl sm:text-3xl',
      5: 'text-lg sm:text-2xl',
      6: 'text-sm sm:text-xl'
    };
    const fontCls = fontMap[this.size] || 'text-xl';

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
    document.getElementById('schulteResultMeta').textContent = `${this.size}×${this.size} · ${elapsedText}s · ${t('schulte_errors_label')}: ${this.errors}`;
    document.getElementById('schulteResultBanner').classList.remove('hidden');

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

    display.innerHTML = '<span class="text-rose-400 text-4xl font-bold">+</span>';

    this.flashTimer = setTimeout(() => {
      display.textContent = this.currentTarget;
      soundFX.click();

      this.flashTimer = setTimeout(() => {
        display.innerHTML = '<span class="text-slate-600 text-3xl">•••</span>';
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
      feedback.innerHTML = `<span class="text-teal-400 font-semibold"><i class="fa-solid fa-circle-check mr-1"></i>${escapeHtml(t('tachisto_correct'))}</span>`;
      soundFX.success();
    } else {
      this.streak = 0;
      feedback.innerHTML = `<span class="text-rose-400 font-semibold"><i class="fa-solid fa-circle-xmark mr-1"></i>${escapeHtml(t('tachisto_wrong'))} <span class="font-mono-tech text-white">${escapeHtml(this.currentTarget)}</span></span>`;
      soundFX.error();
    }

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

  init() {
    this.populateSelect();
    this.bindEvents();
  },

  populateSelect() {
    const select = document.getElementById('pacerTextSelect');
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    select.innerHTML = list.map((item) => `<option value="${item.id}">${escapeHtml(item.title)}</option>`).join('');
    select.value = this.selectedId;
    this.loadText(this.selectedId);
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
      this.loadText(this.selectedId);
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
    this.stopPacer();
    const list = CS_LIBRARY[currentLang] || CS_LIBRARY.kz;
    const item = list.find((x) => x.id === id) || list[0];
    const words = item.text.trim().split(/\s+/);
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
    const icon = document.getElementById('metronomeToggleIcon');
    const text = document.getElementById('metronomeToggleText');
    icon.className = this.metroRunning ? 'fa-solid fa-stop' : 'fa-solid fa-play';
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
    const icon = document.getElementById('pacerStartIcon');
    const text = document.getElementById('pacerStartText');
    icon.className = this.pacerRunning ? 'fa-solid fa-pause' : 'fa-solid fa-play';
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
        <div class="flex items-center justify-between">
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
          <label class="flex items-center gap-2.5 p-2.5 rounded-lg bg-slate-950/60 hover:bg-slate-800/70 border border-slate-800 cursor-pointer text-xs sm:text-sm text-slate-200 transition">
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
            <i class="fa-solid ${ok ? 'fa-circle-check text-teal-400' : 'fa-circle-xmark text-rose-400'} text-base shrink-0 mt-0.5"></i>
          </div>`;
      })
      .join('');

    const wpm = Math.round((this.wordCount / this.elapsedSec) * 60);
    const compPct = Math.round((correctAnswers / questions.length) * 100);
    const ers = Math.round(wpm * (compPct / 100));

    document.getElementById('diagResWpm').textContent = String(wpm);
    document.getElementById('diagResComp').textContent = `${compPct}%`;
    document.getElementById('diagResCorrect').textContent = `${correctAnswers} / ${questions.length} · ${this.elapsedSec.toFixed(1)}s`;
    document.getElementById('diagResErs').textContent = String(ers);
    document.getElementById('diagReviewList').innerHTML = reviewHtml;

    this.showStage('diagResult');

    authManager.addXp(50);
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
    this.renderAll();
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
      this.renderAll();
      showToast(t('refreshed_toast'), 'success');
    });

    document.getElementById('analyticsCsvBtn').addEventListener('click', () => this.exportCsv());
    document.getElementById('exportJsonBtn').addEventListener('click', () => this.exportJson());
    document.getElementById('clearCacheBtn').addEventListener('click', () => {
      if (!window.confirm(t('clear_confirm'))) return;
      this.logs = [];
      localStorage.removeItem(STORAGE_LOGS_KEY);
      this.renderAll();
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
    this.renderAll();
  },

  renderAll() {
    this.renderStats();
    this.renderPodium();
    this.renderChart();
    this.renderTable();
    this.renderDirectory();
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
      container.innerHTML = `<div class="text-center text-xs sm:text-sm text-slate-400 py-10 px-4">${escapeHtml(t('podium_empty'))}</div>`;
      return;
    }

    const slots = top3.length === 3
      ? [{ rank: 2, row: top3[1], cls: 'podium-second min-h-[145px]', badge: 'bg-slate-400 text-slate-950' },
         { rank: 1, row: top3[0], cls: 'podium-first min-h-[175px]', badge: 'bg-amber-400 text-slate-950' },
         { rank: 3, row: top3[2], cls: 'podium-third min-h-[130px]', badge: 'bg-orange-400 text-slate-950' }]
      : top3.map((row, i) => ({
          rank: i + 1,
          row,
          cls: i === 0 ? 'podium-first min-h-[170px]' : 'podium-second min-h-[145px]',
          badge: i === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-400 text-slate-950'
        }));

    container.innerHTML = slots
      .map(({ rank, row, cls, badge }) => {
        const avatar = row.avatar || generateAvatarSvg(row.user_name);
        return `
          <div class="${cls} flex-1 max-w-[155px] rounded-2xl p-3 flex flex-col items-center justify-between text-center">
            <span class="font-mono-tech text-[10px] font-extrabold px-2 py-0.5 rounded-full ${badge}">#${rank}</span>
            <img src="${escapeHtml(avatar)}" alt="" class="w-11 h-11 rounded-full object-cover border-2 border-white/25 my-2">
            <div class="text-xs font-bold text-white truncate w-full">${escapeHtml(row.user_name)}</div>
            <div class="font-mono-tech text-lg font-extrabold text-teal-300 mt-0.5">${Number(row.ers)} <span class="text-[10px] text-slate-400">ERS</span></div>
            <div class="font-mono-tech text-[10px] text-slate-400">${Number(row.wpm)} WPM · ${Number(row.comp_pct)}%</div>
          </div>`;
      })
      .join('');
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
    const filtered = this.logs.filter((row) => {
      if (!this.searchQuery) return true;
      const hay = `${row.user_name || ''} ${row.user_email || ''} ${row.module_name || ''}`.toLowerCase();
      return hay.includes(this.searchQuery);
    });

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="6" class="py-10 text-center text-slate-500 text-xs sm:text-sm">${escapeHtml(t('table_empty'))}</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered
      .slice(0, 100)
      .map((row) => {
        const avatar = row.avatar || generateAvatarSvg(row.user_name);
        const deviceIcon = (row.device || '').includes('Mobile') ? 'fa-mobile-screen' : 'fa-desktop';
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
                  <div class="font-semibold text-slate-100 truncate max-w-[160px]">${escapeHtml(row.user_name)}</div>
                  <div class="text-[11px] text-slate-400 truncate max-w-[180px]">${escapeHtml(row.user_email || '—')}</div>
                </div>
              </div>
            </td>
            <td class="py-3 px-4">
              <span class="inline-flex items-center px-2.5 py-1 rounded-lg bg-indigo-500/15 border border-indigo-500/30 text-indigo-200 text-xs font-medium">${escapeHtml(row.module_name)}</span>
            </td>
            <td class="py-3 px-4 font-mono-tech text-xs text-slate-300">
              <div>${escapeHtml(row.time || '')}</div>
              <div class="text-[11px] text-slate-400 flex items-center gap-1 mt-0.5"><i class="fa-solid ${deviceIcon} text-teal-400"></i>${escapeHtml(row.device || 'Desktop Browser')}</div>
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
  },

  renderDirectory() {
    const grid = document.getElementById('userDirectoryGrid');
    const usersMap = new Map();

    this.logs.forEach((row) => {
      const key = (row.user_email || row.user_name || '').toLowerCase();
      if (!key) return;
      const existing = usersMap.get(key) || {
        name: row.user_name,
        email: row.user_email || '',
        avatar: row.avatar || generateAvatarSvg(row.user_name),
        level: row.level || 'L1',
        xp: 0,
        bestErs: 0,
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
      .map(
        (u) => `
        <div class="glass-subtle rounded-xl p-3.5 flex items-center justify-between gap-3">
          <div class="flex items-center gap-3 min-w-0">
            <img src="${escapeHtml(u.avatar)}" alt="" class="w-10 h-10 rounded-full object-cover border border-indigo-400/40 shrink-0">
            <div class="min-w-0">
              <div class="text-sm font-bold text-white truncate">${escapeHtml(u.name)}</div>
              <div class="text-[11px] text-slate-400 truncate">${escapeHtml(u.email || 'Guest')}</div>
              <div class="font-mono-tech text-[11px] text-teal-300 mt-0.5">${escapeHtml(u.level)} · ${u.xp} XP · ${u.sessions} ${escapeHtml(t('directory_sessions'))}</div>
            </div>
          </div>
          <div class="text-right shrink-0">
            <div class="font-mono-tech text-sm font-extrabold text-indigo-300">${u.bestErs}</div>
            <div class="text-[10px] text-slate-400 uppercase">Best ERS</div>
          </div>
        </div>`
      )
      .join('');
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
  const levelInfo = authManager.getLevelInfo(user.xp);
  const now = new Date();

  const entry = {
    user_name: user.name,
    user_email: user.email || '',
    avatar: user.avatar || generateAvatarSvg(user.name),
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
  analyticsManager.renderAll();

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
  } catch (_) {}
}

function applyLanguage(lang) {
  if (!I18N[lang]) return;
  currentLang = lang;
  localStorage.setItem(STORAGE_LANG_KEY, lang);
  document.documentElement.lang = lang === 'kz' ? 'kk' : lang;

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const active = btn.dataset.lang === lang;
    btn.className = active
      ? 'lang-btn px-2 py-1 rounded-lg bg-indigo-600 text-white transition'
      : 'lang-btn px-2 py-1 rounded-lg text-slate-400 hover:text-white transition';
  });

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
  });

  document.getElementById('analyticsSearchInput').placeholder = t('search_ph');
  document.getElementById('guestNameInput').placeholder = t('auth_guest_ph');
  document.getElementById('tachistoInput').placeholder = t('tachisto_input_ph');

  rsvpEngine.populateSelect();
  rsvpEngine.updatePlayButton();
  rsvpEngine.renderWord();
  schulteEngine.updateTargetDisplay();
  tachistoEngine.updateLabels();
  pacerEngine.populateSelect();
  pacerEngine.updateMetronomeBtn();
  pacerEngine.updatePacerBtn();
  wpmDiagnostic.renderLevelCards();
  analyticsManager.renderAll();
  authManager.updateHeader();
  document.getElementById('warmupInstructions').textContent = t(WARMUP_VIDEOS[warmupModal.activeKey].descKey);
}

function switchTab(tabId) {
  if (activeTab === 'rsvp' && tabId !== 'rsvp') rsvpEngine.pause();
  if (activeTab === 'pacer' && tabId !== 'pacer') pacerEngine.stopAll();
  activeTab = tabId;

  document.querySelectorAll('.nav-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tabId);
  });

  document.querySelectorAll('.module-section').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `module-${tabId}`);
  });

  if (tabId === 'analytics') {
    analyticsManager.renderAll();
  }
}

function updateSoundUi() {
  const icon = document.getElementById('soundToggleIcon');
  const btn = document.getElementById('soundToggleBtn');
  icon.className = soundEnabled ? 'fa-solid fa-volume-high text-sm' : 'fa-solid fa-volume-xmark text-sm';
  btn.classList.toggle('text-teal-400', soundEnabled);
  btn.classList.toggle('text-slate-500', !soundEnabled);
}

document.addEventListener('DOMContentLoaded', () => {
  initSupabase();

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

  updateSoundUi();
  authManager.init();
  rsvpEngine.init();
  schulteEngine.init();
  tachistoEngine.init();
  pacerEngine.init();
  warmupModal.init();
  wpmDiagnostic.init();
  analyticsManager.init();
  applyLanguage(currentLang);
});
