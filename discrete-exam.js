/* Дискретна математика — Іспит, теорія (Nivel 1–4, структура як в Алгебрі та геометрії) */

function dmMod(a, b) { const r = a % b; return r === 0 ? b : r; }

const DM_N4_BOARD_IMAGES = {
  1: [{ src: 'images/nivel4-1-bernoulli.jpg', caption: 'Дошка · Нерівність Бернуллі' }],
  2: [{ src: 'images/nivel4-2-polynomial.jpg', caption: 'Дошка · Поліноміальний коефіцієнт та тв. 2' }],
  3: [{ src: 'images/nivel4-3-inclusion-exclusion.jpg', caption: 'Дошка · Формула включення–виключення' }],
  4: [
    { src: 'images/nivel4-4-cauchy-1.jpg', caption: 'Дошка · Нерівність Коші (частина 1)' },
    { src: 'images/nivel4-4-cauchy-2.jpg', caption: 'Дошка · Нерівність Коші (частина 2)' }
  ]
};

const DM_EXAM_N1_EXTRA = [
  {
    num: 24,
    title: 'Рівносильність «поглинання» (обидві)',
    body: `Для будь-яких логічних формул <b>A</b> і <b>B</b> виконуються закони поглинання:<br>
• <b>A ∧ (A ∨ B) ≡ A</b><br>
• <b>A ∨ (A ∧ B) ≡ A</b>`
  },
  {
    num: 25,
    title: 'Рівносильність «властивості заперечення»',
    body: `Для будь-якої логічної формули <b>A</b> виконуються три властивості заперечення:<br>
• <b>A ∨ ¬A ≡ 1</b> (закон виключеного третього);<br>
• <b>A ∧ ¬A ≡ 0</b> (закон суперечності);<br>
• <b>¬(¬A) ≡ A</b> (закон подвійного заперечення).`
  },
  {
    num: 26,
    title: 'Рівносильність «закони де Моргана»',
    body: `Для будь-яких логічних формул <b>A</b> і <b>B</b> виконуються закони де Моргана:<br>
• <b>¬(A ∧ B) ≡ ¬A ∨ ¬B</b><br>
• <b>¬(A ∨ B) ≡ ¬A ∧ ¬B</b>`
  },
  {
    num: 27,
    title: 'Логічний наслідок',
    body: `Формула <b>B</b> називається <b>логічним наслідком</b> формул A₁, A₂, …, Aₙ (позначається <b>A₁, A₂, …, Aₙ ⊨ B</b>), якщо на кожному наборі значень змінних, на якому одночасно істинні всі формули-посилки A₁, A₂, …, Aₙ (усі дорівнюють 1), формула B також є істинною (дорівнює 1).<br>
<i>Інакше кажучи:</i> не існує такого набору змінних, на якому всі Aᵢ = 1, а B = 0.`
  },
  {
    num: 28,
    title: 'Рівносильні формули',
    body: `Дві логічні формули <b>F</b> і <b>G</b> називаються <b>рівносильними</b> (позначається <b>F ≡ G</b>), якщо в них збігаються функції істинності (інакше кажучи, однакові фінальні стовпчики в таблицях істинності для всіх можливих наборів значень змінних).`
  },
  {
    num: 29,
    title: 'Лінійне рекурентне співвідношення II порядку',
    body: `<b>Рекурентним співвідношенням</b> для послідовності a₁, a₂, …, aₙ, … називається певна залежність кожного наступного члена від кількох попередніх.<br>
<b>Лінійним рекурентним співвідношенням II порядку</b> називається співвідношення вигляду:<br>
<b>aₙ₊₁ = A·aₙ + B·aₙ₋₁</b> для всіх n ≥ 2 (або ∀n ≥ 1, якщо нумерація починається з a₀), де <b>A, B</b> — деякі фіксовані дійсні числа.<br>
<i>(У такому разі послідовність {aₙ} називають (A, B)-хорошою.)</i>`
  },
  {
    num: 30,
    title: 'Порядок пріоритетності виконання логічних операцій',
    body: `Якщо відсутність дужок не дозволяє однозначно визначити порядок виконання операцій, послідовність дій визначається таким пріоритетом (від найвищого до найнижчого):<br>
<b>¬, ∧, ∨, →, ~</b><br>
причому <b>¬, ∧, ∨</b> виконуються <b>зліва направо</b>, а <b>→, ~</b> — <b>справа наліво</b>.`
  },
  {
    num: 31,
    title: 'Висловлення',
    body: `<b>Висловленням</b> називається розповідне речення, про яке в даний момент часу можна однозначно сказати, чи є воно <b>істинним (1)</b>, чи <b>хибним (0)</b>.`
  },
  {
    num: 32,
    title: 'Функція істинності',
    body: `<b>Функцією істинності</b> логічної формули F(x₁, x₂, …, xₙ) називається відображення<br>
<b>f : {0, 1}ⁿ → {0, 1}</b>,<br>
яке кожному набору логічних значень змінних (x₁, x₂, …, xₙ) ставить у відповідність логічне значення (0 або 1) формули F на цьому наборі.`
  },
  {
    num: 33,
    title: 'Таблиця істинності',
    body: `<b>Таблицею істинності</b> логічної формули F(x₁, …, xₙ) називається таблиця, у якій перелічені всі 2ⁿ можливих наборів значень змінних x₁, …, xₙ ∈ {0, 1} і для кожного набору вказано відповідне значення формули F (зазвичай із проміжними стовпчиками для підформул).`
  },
  {
    num: 34,
    title: 'Тавтологія та суперечність',
    body: `Нехай F(x₁, …, xₙ) — логічна формула.<br>
• <b>Тавтологія</b> (тотожно-істинна формула) — формула, функція істинності якої тотожно дорівнює <b>1</b> (у фінальному стовпчику таблиці істинності всі одиниці).<br>
• <b>Суперечність</b> (тотожно-хибна формула) — формула, функція істинності якої тотожно дорівнює <b>0</b> (у фінальному стовпчику таблиці істинності всі нулі).`
  },
  {
    num: 35,
    title: 'Нейтральна формула',
    body: `<b>Нейтральною формулою</b> називається логічна формула, яка не є ані тавтологією, ані суперечністю (тобто у фінальному стовпчику її таблиці істинності є як <b>0</b>, так і <b>1</b>).`
  },
  {
    num: 36,
    title: 'Предикат',
    body: `<b>Предикатом</b> (від n змінних) на множині M називається висловлювальна форма A(x₁, x₂, …, xₙ), тобто речення зі змінними x₁, …, xₙ ∈ M, яке при підстановці будь-яких конкретних значень із множини M перетворюється на <b>висловлення</b> (набуває значення 0 або 1).<br>
<i>Формально:</i> відображення <b>A : Mⁿ → {0, 1}</b>.`
  },
  {
    num: 37,
    title: 'Заперечення до кванторів ∀, ∃',
    body: `Правила побудови заперечення до кванторних формул:<br>
• <b>¬∀x A(x, y, …) ≡ ∃x ¬A(x, y, …)</b><br>
• <b>¬∃x A(x, y, …) ≡ ∀x ¬A(x, y, …)</b><br>
<i>(Квантор змінюється на протилежний, а знак заперечення переноситься під квантор до предиката.)</i>`
  }
];

const DM_EXAM_N2_EXTRA = [
  {
    num: 10,
    title: 'Навести приклад тавтології, нейтральної формули та суперечності, що в них присутні лише операції ~, ¬',
    body: `• <b>Тавтологія:</b> <b>a ~ a</b> (або <b>¬(¬a) ~ a</b>). На обох наборах a = 0 і a = 1 формула набуває значення 1.<br>
• <b>Нейтральна формула:</b> <b>¬a</b> (або <b>a ~ b</b>). При a = 0 маємо 1, при a = 1 маємо 0.<br>
• <b>Суперечність:</b> <b>a ~ ¬a</b>. При a = 0 маємо 0 ~ 1 = 0; при a = 1 маємо 1 ~ 0 = 0 — завжди 0.`
  },
  {
    num: 11,
    title: 'Навести приклад такої суперечності, яка містить лише операції →, ¬',
    body: `<b>Приклад:</b> <b>¬(a → a)</b>.<br>
<b>Перевірка:</b> a → a — завжди 1 (тавтологія), тому її заперечення ¬(a → a) при будь-якому значенні a (0 чи 1) дорівнює <b>0</b>.<br>
<i>(Також підійде ¬((a → b) → (¬b → ¬a)) або будь-яке заперечення тавтології з операціями →, ¬.)</i>`
  },
  {
    num: 12,
    title: 'Скласти істинне та хибне висловлення, кожне з яких містить: «ціни в Уругваї вищі, ніж у Великій Британії»; «Львів — найзахідніший обласний центр України»; «переді мною сидить людина протилежної статі»; сполучники «тоді й тільки тоді, коли», «або»',
    body: `Позначимо:<br>
• p: «ціни в Уругваї вищі, ніж у Великій Британії» (<b>0</b> — хиба);<br>
• q: «Львів — найзахідніший обласний центр України» (<b>0</b> — хиба, найзахідніший — Ужгород);<br>
• r: «переді мною сидить людина протилежної статі» (може бути 0 або 1 залежно від ситуації, тому вказуємо припущення або будуємо вираз, істинний/хибний за конкретної умови — тут краще явно зазначити).<br>
• <b>Істинне висловлення (p ~ (q ∨ r))</b> — якщо <i>r = 0</i> (переді мною людина моєї статі / ніхто не сидить):<br>
«Ціни в Уругваї вищі, ніж у Великій Британії, тоді й тільки тоді, коли Львів — найзахідніший обласний центр України або переді мною сидить людина протилежної статі.» → <b>0 ~ (0 ∨ 0) = 0 ~ 0 = 1</b>.<br>
<i>Або універсально істинне (незалежно від r):</i> «Ціни в Уругваї вищі, ніж у Великій Британії, тоді й тільки тоді, коли Львів — найзахідніший обласний центр України, <b>або</b> переді мною сидить людина протилежної статі» — але якщо r = 1, (p ~ q) ∨ r = (0 ~ 0) ∨ 1 = 1; якщо r = 0, (0 ~ 0) ∨ 0 = 1! Тож <b>(p ~ q) ∨ r ≡ 1</b> завжди!<br>
• <b>Хибне висловлення:</b> <b>(p ∨ q) ~ r</b> — якщо r = 1 (перед нами людина протилежної статі), то (0 ∨ 0) ~ 1 = 0.<br>
<i>Або універсально хибне (незалежно від r):</i> при <b>r</b> з’являється залежність, тому в аудиторії достатньо вказати значення r для того, хто сидить попереду, і порахувати <b>0</b>.`
  },
  {
    num: 13,
    title: 'Навести приклад таких двох рівносильних нейтральних формул, що одна з них містить лише операції ~, ∨ (обидві мають бути присутні), а інша — лише операції ¬, ∧',
    body: `<b>Формула 1 (лише ~ і ∨):</b> <b>F = (a ∨ b) ~ b</b>.<br>
Спростимо (або побудуємо таблицю істинності):<br>
• a=0, b=0 → (0∨0)~0 = 0~0 = <b>1</b>;<br>
• a=0, b=1 → (0∨1)~1 = 1~1 = <b>1</b>;<br>
• a=1, b=0 → (1∨0)~0 = 1~0 = <b>0</b>;<br>
• a=1, b=1 → (1∨1)~1 = 1~1 = <b>1</b>.<br>
Це рівносильно імплікації <b>a → b</b> (вона <b>нейтральна</b>, бо є і 0, і 1)!<br>
<b>Формула 2 (лише ¬ і ∧):</b> <b>G = ¬(a ∧ ¬b)</b>.<br>
Перевіримо за законом де Моргана: ¬(a ∧ ¬b) ≡ ¬a ∨ b ≡ a → b.<br>
Обидві формули дають вектор <b>(1, 1, 0, 1)</b>, тобто вони <b>рівносильні</b> та <b>нейтральні</b>!`
  },
  {
    num: 14,
    title: 'Навести приклад такого логічного наслідку, що з двох нейтральних формул випливає суперечність',
    body: `<b>Приклад:</b> <b>a, ¬a ⊨ b ∧ ¬b</b> (або ще простіше: <b>a, ¬a ⊨ a ∧ ¬a</b>).<br>
<b>Перевірка:</b><br>
1. Формула <b>a</b> — нейтральна (набуває 0 і 1).<br>
2. Формула <b>¬a</b> — нейтральна (набуває 1 і 0).<br>
3. Формула <b>a ∧ ¬a</b> — суперечність (завжди 0).<br>
4. Чи виконується наслідок? Немає жодного набору змінних, на якому одночасно <b>a = 1</b> та <b>¬a = 1</b>. Тому вимога «якщо обидві посилки = 1, то висновок = 1» виконується автоматично (вакантно)! Отже, наслідок правильний.`
  },
  {
    num: 15,
    title: 'Навести приклад такого предикату A(x, y, z) та таких непорожніх множин M₁, M₂, M₃, що на M₁ предикат A буде тотожно-істинним, на множині M₂ — нейтральним, на M₃ — тотожно-хибним',
    body: `<b>Предикат:</b> <b>A(x, y, z) = «x + y + z > 0»</b>.<br>
• <b>M₁ = ℕ</b> = {1, 2, 3, …} — сума будь-яких трьох натуральних чисел завжди строго більша за 0 ⇒ <b>тотожно-істинний</b>.<br>
• <b>M₂ = ℤ</b> (або {−1, 1}) — при x=y=z=1 маємо 3 > 0 (істина), при x=y=z=−1 маємо −3 > 0 (хиба) ⇒ <b>нейтральний</b>.<br>
• <b>M₃ = {−1, −2, −3}</b> (або всі від’ємні числа) — сума будь-яких трьох від’ємних чисел завжди менша за 0 ⇒ <b>тотожно-хибний</b>.`
  },
  {
    num: 16,
    title: 'Коли зміна порядку кванторів ∃ та ∀ перетворює тотожно-істинний предикат на тотожно-хибний (на одній і тій самій множині)',
    body: `<i>Підказка з консультації:</i> потрібно задати правило для предиката A(x, y, …) і показати, що <b>∀x ∃y A(x, y)</b> та <b>∃y ∀x A(x, y)</b> мають протилежні значення істинності (один тотожно-істинний, інший тотожно-хибний).<br><br>
<b>Приклад:</b> Нехай множина <b>M = ℕ</b> (або <b>ℤ</b>, <b>ℝ</b>), предикат <b>A(x, y) = «y > x»</b> (або «x ≠ y»).<br>
1. <b>∀x ∃y (y > x)</b> — «для кожного числа x існує число y, більше за нього». Наприклад, y = x + 1. Це <b>істинно (1)</b>.<br>
2. <b>∃y ∀x (y > x)</b> — «існує таке число y, яке більше за всі числа x». Найбільшого натурального (чи дійсного) числа не існує! Це <b>хибно (0)</b>.<br><br>
Отже, зміна порядку кванторів <b>∀x ∃y</b> ↔ <b>∃y ∀x</b> перетворила істинне твердження на хибне на одній і тій самій множині ℕ.`
  }
];

const DM_EXAM_N3_EXTRA = [
  {
    num: 8,
    title: 'Кулі та перегородки (без порожніх ящиків)',
    body: `<b>Задача:</b> Скількома способами можна розкласти <b>n</b> однакових кульок по <b>k</b> різних (пронумерованих) ящиках так, щоб <b>кожен ящик був непорожнім</b> (n ≥ k ≥ 1)?<br><br>
<b>Формула:</b> <b>C<sub>n−1</sub><sup>k−1</sup></b>.<br><br>
<b>Доведення:</b><br>
1. Викладемо всі <b>n</b> однакових кульок в один ряд.<br>
2. Між ними утворюється рівно <b>n − 1 проміжків</b> (у кожен проміжок можна поставити не більше однієї перегородки, щоб не було двох перегородок поспіль, а також не можна ставити перегородки скраю — інакше з’явиться порожній ящик).<br>
3. Щоб розділити ряд кульок на <b>k</b> непорожніх груп (ящиків), потрібно вставити рівно <b>k − 1 перегородку</b>.<br>
4. Кожен спосіб обрати <b>k − 1</b> різних проміжків із <b>n − 1</b> однозначно визначає розподіл кульок по ящиках (перший ящик — кульки до 1-ї перегородки, другий — між 1-ю і 2-ю, …, k-й — після (k−1)-ї). Оскільки перегородки однакові, порядок їх вибору не важливий.<br>
5. Отже, кількість способів дорівнює <b>C<sub>n−1</sub><sup>k−1</sup></b>.`
  },
  {
    num: 9,
    title: 'Кулі та перегородки (з порожніми ящиками)',
    body: `<b>Задача:</b> Скількома способами можна розкласти <b>n</b> однакових кульок по <b>k</b> різних (пронумерованих) ящиках, якщо ящики <b>можуть бути порожніми</b>?<br><br>
<b>Формула:</b> <b>C<sub>n+k−1</sub><sup>k−1</sup></b> (або рівносильно <b>C<sub>n+k−1</sub><sup>n</sup></b>).<br><br>
<b>Доведення (2 способи з лекцій):</b><br>
<b>Спосіб 1 (фіктивні кульки — зведення до попереднього випадку):</b><br>
Додамо до кожного з <b>k</b> ящиків по одній «фіктивній» кульці. Усього додано <b>k</b> кульок, тому тепер маємо <b>n + k</b> кульок, а всі <b>k</b> ящиків гарантовано <b>непорожні</b>. За доведеною вище формулою для непорожніх ящиків кількість таких розподілів дорівнює:<br>
<b>C<sub>(n+k)−1</sub><sup>k−1</sup> = C<sub>n+k−1</sub><sup>k−1</sup></b>.<br>
Якщо забрати назад по одній фіктивній кульці з кожного ящика, отримаємо взаємно однозначну відповідність із розподілами початкових <b>n</b> кульок, де ящики можуть бути порожніми.<br><br>
<b>Спосіб 2 (комірки для кульок і перегородок):</b><br>
Намалюємо <b>n + k − 1</b> комірок у ряд. У <b>k − 1</b> із них поставимо перегородки (перегородки можуть стояти поруч або скраю — тоді відповідні ящики порожні), а в решту <b>n</b> комірок — кульки. Вибір <b>k − 1</b> місць для перегородок із <b>n + k − 1</b> можна зробити рівно <b>C<sub>n+k−1</sub><sup>k−1</sup></b> способами.`
  },
  {
    num: 10,
    title: 'ДДНФ (доведення, що формула працює)',
    body: `<b>Формула (ДДНФ — досконала диз’юнктивна нормальна форма):</b><br>
Нехай дано логічну формулу <b>A(x, y, z)</b> і (a₁, b₁, c₁), (a₂, b₂, c₂), …, (aₖ, bₖ, cₖ) — це <b>ВСІ</b> набори, на яких <b>A = 1</b>.<br>
Тоді:<br>
<b>A ≡ (x<sup>a₁</sup> ∧ y<sup>b₁</sup> ∧ z<sup>c₁</sup>) ∨ (x<sup>a₂</sup> ∧ y<sup>b₂</sup> ∧ z<sup>c₂</sup>) ∨ … ∨ (x<sup>aₖ</sup> ∧ y<sup>bₖ</sup> ∧ z<sup>cₖ</sup>)</b> &nbsp; (*),<br>
де <b>x¹ = x</b>, <b>x⁰ = ¬x</b>.<br><br>
<b>Доведення, що формула працює (A = 1 ⇔ (*) = 1):</b><br>
1. Нехай формула (*) = 1. Оскільки це диз’юнкція кон’юнкцій, вона істинна тоді й лише тоді, коли <b>хоча б одна</b> кон’юнкція істинна:<br>
∃i ∈ {1, …, k} : (x<sup>aᵢ</sup> ∧ y<sup>bᵢ</sup> ∧ z<sup>cᵢ</sup>) = 1.<br>
2. Кон’юнкція істинна тоді й лише тоді, коли <b>всі</b> її множники істинні:<br>
x<sup>aᵢ</sup> = 1, &nbsp; y<sup>bᵢ</sup> = 1, &nbsp; z<sup>cᵢ</sup> = 1.<br>
3. Зауважимо, що <b>xᵃ = 1 ⇔ x = a</b>:<br>
• якщо a = 1: x¹ = x = 1 ⇔ x = a;<br>
• якщо a = 0: x⁰ = ¬x = 1 ⇔ x = 0 = a.<br>
4. Отже, (*) = 1 ⇔ (x, y, z) = (aᵢ, bᵢ, cᵢ) для деякого i ∈ {1, …, k}.<br>
5. Оскільки (a₁, b₁, c₁), …, (aₖ, bₖ, cₖ) — це <b>всі</b> набори, на яких A = 1, маємо <b>(*) = 1 ⇔ A = 1</b>.<br>
6. Отже, функції істинності A та (*) збігаються на всіх наборах, тобто <b>A ≡ (*)</b>.`
  },
  {
    num: 11,
    title: 'ДКНФ (доведення, що формула працює)',
    body: `<b>Формула (ДКНФ — досконала кон’юнктивна нормальна форма):</b><br>
Нехай дано логічну формулу <b>A(x, y, z)</b> і (a₁, b₁, c₁), (a₂, b₂, c₂), …, (aₖ, bₖ, cₖ) — це <b>ВСІ</b> набори, на яких <b>A = 0</b>.<br>
Тоді:<br>
<b>A ≡ (x<sup>¬a₁</sup> ∨ y<sup>¬b₁</sup> ∨ z<sup>¬c₁</sup>) ∧ (x<sup>¬a₂</sup> ∨ y<sup>¬b₂</sup> ∨ z<sup>¬c₂</sup>) ∧ … ∧ (x<sup>¬aₖ</sup> ∨ y<sup>¬bₖ</sup> ∨ z<sup>¬cₖ</sup>)</b> &nbsp; (*),<br>
де <b>x¹ = x</b>, <b>x⁰ = ¬x</b>.<br><br>
<b>Доведення, що формула працює (A = 0 ⇔ (*) = 0):</b><br>
1. Нехай формула (*) = 0. Оскільки це кон’юнкція диз’юнкцій, вона хибна тоді й лише тоді, коли <b>хоча б одна</b> диз’юнкція хибна:<br>
∃i ∈ {1, …, k} : (x<sup>¬aᵢ</sup> ∨ y<sup>¬bᵢ</sup> ∨ z<sup>¬cᵢ</sup>) = 0.<br>
2. Диз’юнкція хибна тоді й лише тоді, коли <b>всі</b> її доданки хибні:<br>
x<sup>¬aᵢ</sup> = 0, &nbsp; y<sup>¬bᵢ</sup> = 0, &nbsp; z<sup>¬cᵢ</sup> = 0.<br>
3. Зауважимо, що <b>x<sup>¬a</sup> = 0 ⇔ x = a</b>:<br>
• якщо a = 1: ¬a = 0, тож x⁰ = ¬x = 0 ⇔ x = 1 = a;<br>
• якщо a = 0: ¬a = 1, тож x¹ = x = 0 ⇔ x = 0 = a.<br>
4. Отже, (*) = 0 ⇔ (x, y, z) = (aᵢ, bᵢ, cᵢ) для деякого i ∈ {1, …, k}.<br>
5. Оскільки (a₁, b₁, c₁), …, (aₖ, bₖ, cₖ) — це <b>всі</b> набори, на яких A = 0, маємо <b>(*) = 0 ⇔ A = 0</b>.<br>
6. Отже, функції істинності A та (*) збігаються на всіх наборах, тобто <b>A ≡ (*)</b>.`
  }
];

const DM_EXAM_N4_EXTRA = [
  {
    num: 5,
    title: 'Алгоритм розв’язання рекурентних співвідношень II порядку, випадок двох різних коренів характ. рівняння (тв. 1, 2, 3 + алгоритм + аргументація)',
    body: `<b>Постановка:</b> Розглядаємо лінійне рекурентне співвідношення II порядку <b>aₙ₊₁ = A·aₙ + B·aₙ₋₁</b> (для всіх n ≥ 2; або n ≥ 1, якщо дано a₀ і a₁). Послідовність {aₙ}, що задовольняє це рівняння, називається <b>(A, B)-хорошою</b>.<br><br>
<b>Твердження 1:</b> Якщо {aₙ} та {bₙ} — дві (A, B)-хороші послідовності, а k₁, k₂ ∈ ℝ — довільні числа, то послідовність <b>cₙ = k₁aₙ + k₂bₙ</b> також є (A, B)-хорошою.<br>
<i>Доведення:</i> Перевіримо, що cₙ₊₁ = A·cₙ + B·cₙ₋₁:<br>
cₙ₊₁ = k₁aₙ₊₁ + k₂bₙ₊₁ = k₁(Aaₙ + Baₙ₋₁) + k₂(Abₙ + Bbₙ₋₁) = A(k₁aₙ + k₂bₙ) + B(k₁aₙ₋₁ + k₂bₙ₋₁) = Acₙ + Bcₙ₋₁. ∎<br><br>
<b>Твердження 2:</b> Кожна (A, B)-хороша послідовність однозначно задається своїми першими двома членами (a₁, a₂ або a₀, a₁).<br>
<i>Доведення:</i> Кожен наступний член однозначно обчислюється через два попередні за формулою aₙ₊₁ = Aaₙ + Baₙ₋₁ (за індукцією). ∎<br><br>
<b>Твердження 3:</b> Якщо q, r — корені характеристичного рівняння <b>x² − Ax − B = 0</b>, то послідовності <b>{qⁿ}</b> та <b>{rⁿ}</b> є (A, B)-хорошими.<br>
<i>Доведення:</i> Треба показати qⁿ⁺¹ = Aqⁿ + Bqⁿ⁻¹. Поділимо на qⁿ⁻¹ (при q ≠ 0; для q = 0 рівняння B = 0 також тривіальне): q² = Aq + B ⇔ q² − Aq − B = 0, що істинно, оскільки q — корінь характеристичного рівняння. Аналогічно для r. ∎<br><br>
<b>Алгоритм розв’язання (D &gt; 0, корені q ≠ r):</b><br>
1. Записати характеристичне рівняння: <b>x² − Ax − B = 0</b>.<br>
2. Розв’язати його і знайти два різні корені <b>q</b> і <b>r</b>.<br>
3. Записати загальну формулу: <b>aₙ = k₁·qⁿ + k₂·rⁿ</b> (k₁, k₂ поки невідомі).<br>
4. Знайти k₁, k₂ із системи для перших двох заданих членів:<br>
• якщо дано a₁, a₂: { k₁q + k₂r = a₁; k₁q² + k₂r² = a₂ }<br>
• якщо дано a₀, a₁: { k₁ + k₂ = a₀; k₁q + k₂r = a₁ }.<br>
5. Підставити знайдені k₁, k₂ у формулу з п. 3 — це відповідь.<br><br>
<b>Аргументація (чому алгоритм працює):</b><br>
За <b>тв. 3</b> послідовності {qⁿ} та {rⁿ} є (A, B)-хорошими. Тоді за <b>тв. 1</b> лінійна комбінація <b>{k₁qⁿ + k₂rⁿ}</b> також є (A, B)-хорошою. З кроку 4 випливає, що ця послідовність збігається з {aₙ} у перших двох членах. Тоді за <b>тв. 2</b> вона збігається з {aₙ} в усіх членах, тобто <b>aₙ = k₁qⁿ + k₂rⁿ</b> для всіх n. ∎`
  },
  {
    num: 6,
    title: 'Алгоритм розв’язання рекурентних співвідношень II порядку, випадок єдиного кореня характ. рівняння (тв. 1, 2, 4 + алгоритм + аргументація)',
    body: `<b>Постановка:</b> Лінійне рекурентне співвідношення II порядку <b>aₙ₊₁ = A·aₙ + B·aₙ₋₁</b>. Послідовність називається <b>(A, B)-хорошою</b>, якщо вона задовольняє це рівняння.<br><br>
<b>Твердження 1:</b> Якщо {aₙ} та {bₙ} — (A, B)-хороші послідовності, то cₙ = k₁aₙ + k₂bₙ — теж (A, B)-хороша (доведення: лінійність).<br>
<b>Твердження 2:</b> Кожна (A, B)-хороша послідовність однозначно задається своїми першими двома членами.<br><br>
<b>Твердження 4:</b> Якщо характеристичне рівняння <b>x² − Ax − B = 0</b> має єдиний корінь <b>q</b> (тобто D = 0), то послідовність <b>{n·qⁿ}</b> є (A, B)-хорошою.<br>
<i>Доведення:</i> Умова єдиного кореня означає, що дискримінант D = A² + 4B = 0, звідки:<br>
<b>q = A/2</b> &nbsp; та &nbsp; <b>B = −A²/4 = −q²</b> (*).<br>
Треба перевірити: (n + 1)qⁿ⁺¹ = A·n·qⁿ + B·(n − 1)qⁿ⁻¹.<br>
Скоротимо на qⁿ⁻¹:<br>
(n + 1)q² = Anq + B(n − 1) ⇔ nq² + q² = Anq + Bn − B.<br>
Перевіримо дві пари доданків:<br>
• <b>nq² = Anq + Bn</b> — істинно, бо q² = Aq + B (q — корінь характеристичного рівняння);<br>
• <b>q² = −B</b> — істинно з умови (*), оскільки B = −q².<br>
Отже, рівність виконується для всіх n, тобто {n·qⁿ} — (A, B)-хороша. ∎<br><br>
<b>Алгоритм розв’язання (D = 0, єдиний корінь q):</b><br>
1. Записати характеристичне рівняння: <b>x² − Ax − B = 0</b>.<br>
2. Розв’язати його і знайти єдиний корінь <b>q</b>.<br>
3. Записати загальну формулу: <b>aₙ = k₁·qⁿ + k₂·n·qⁿ</b>.<br>
4. Знайти k₁, k₂ із системи для перших двох заданих членів:<br>
• якщо дано a₁, a₂: { k₁q + k₂q = a₁; k₁q² + 2k₂q² = a₂ }<br>
• якщо дано a₀, a₁: { k₁ = a₀; k₁q + k₂q = a₁ }.<br>
5. Підставити знайдені k₁, k₂ у формулу з п. 3 — це відповідь.<br><br>
<b>Аргументація (чому алгоритм працює):</b><br>
{qⁿ} є (A, B)-хорошою (тв. 3), і {n·qⁿ} є (A, B)-хорошою (<b>тв. 4</b>). За <b>тв. 1</b> їхня лінійна комбінація <b>{k₁qⁿ + k₂nqⁿ}</b> також є (A, B)-хорошою. За кроком 4 вона збігається з {aₙ} у перших двох членах, тому за <b>тв. 2</b> збігається в усіх членах. ∎`
  }
];

const DM_N4_STATEMENTS = {
  1: '<b>Нерівність Бернуллі:</b> Для всіх x ∈ ℝ, x ≥ −1, та будь-якого n ∈ ℕ виконується (1 + x)ⁿ ≥ 1 + nx.',
  2: '<b>Поліноміальний коефіцієнт та тв. 2:</b><br>• Pₙ(k₁, …, kₘ) = n! / (k₁! · k₂! · … · kₘ!), де k₁ + … + kₘ = n.<br>• (a₁ + … + aₘ)ⁿ = ∑<sub>k₁+…+kₘ=n</sub> [n! / (k₁! · … · kₘ!)] · a₁<sup>k₁</sup> · … · aₘ<sup>kₘ</sup>.',
  3: '<b>Формула включення–виключення:</b> Для скінченних множин A₁, …, Aₙ:<br>|A₁ ∪ … ∪ Aₙ| = ∑|Aᵢ| − ∑|Aᵢ ∩ Aⱼ| + ∑|Aᵢ ∩ Aⱼ ∩ Aₖ| − … + (−1)<sup>n−1</sup>|A₁ ∩ … ∩ Aₙ|.',
  4: '<b>Нерівність Коші (AM–GM):</b> Для всіх невід’ємних дійсних чисел a₁, …, aₙ ≥ 0:<br>(a₁ + … + aₙ) / n ≥ ⁿ√(a₁ · … · aₙ),<br>причому рівність досягається тоді й лише тоді, коли a₁ = a₂ = … = aₙ.',
  5: '<b>ЛРС II порядку (два різні корені q ≠ r):</b> Якщо x² − Ax − B = 0 має різні корені q, r, то загальний розв’язок aₙ₊₁ = Aaₙ + Baₙ₋₁ має вигляд <b>aₙ = k₁qⁿ + k₂rⁿ</b> (спирається на тв. 1, 2, 3).',
  6: '<b>ЛРС II порядку (єдиний корінь q):</b> Якщо x² − Ax − B = 0 має єдиний корінь q (D = 0), то загальний розв’язок aₙ₊₁ = Aaₙ + Baₙ₋₁ має вигляд <b>aₙ = k₁qⁿ + k₂·n·qⁿ</b> (спирається на тв. 1, 2, 4).'
};

function getDmExamItems() {
  const fromD = (typeof D !== 'undefined' ? D : []).map(x => ({
    nivel: x[0], num: x[1], title: x[2], body: x[3]
  }));
  const n1 = fromD.filter(q => q.nivel === 1).concat(DM_EXAM_N1_EXTRA.map(q => ({ nivel: 1, ...q })));
  const n2 = fromD.filter(q => q.nivel === 2).concat(DM_EXAM_N2_EXTRA.map(q => ({ nivel: 2, ...q })));
  const n3 = fromD.filter(q => q.nivel === 3).concat(DM_EXAM_N3_EXTRA.map(q => ({ nivel: 3, ...q })));
  const n4 = fromD.filter(q => q.nivel === 4).concat(DM_EXAM_N4_EXTRA.map(q => ({ nivel: 4, ...q })));
  return [...n1, ...n2, ...n3, ...n4];
}

let DM_EXAM = [];
function ensureDmExam() {
  if (!DM_EXAM.length) DM_EXAM = getDmExamItems();
  return DM_EXAM;
}
function dmFind(nivel, num) {
  return ensureDmExam().find(q => q.nivel === nivel && q.num === num);
}

/* 5 груп означень для рівня 60–65 🇨🇴 (Teoria para los colombianos з PDF) */
const DM_COLOMBIA_GROUPS = [
  { group: 1, title: 'La definicion 1', mod: 10, map: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
  { group: 2, title: 'La definicion 2', mod: 7, map: [11, 12, 19, 20, 21, 22, 23] },
  { group: 3, title: 'La definicion 3', mod: 6, map: [15, 16, 17, 18, 13, 14] },
  { group: 4, title: 'La definicion 4', mod: 5, map: [24, 25, 26, 37, 30] },
  { group: 5, title: 'La definicion 5', mod: 9, map: [27, 28, 31, 32, 33, 34, 35, 36, 29] }
];

const DM_EXAM_LEVELS = {
  '60-65': {
    flag: '🇨🇴',
    label: '60–65',
    n4StatementOnly: false,
    grouped: true,
    desc: 'По одному означенню з кожної із 5 групок (Teoria para los colombianos). Порядок у групках НЕ завжди збігається з основним списком Nivel 1!',
    slots: k => DM_COLOMBIA_GROUPS.map(g => {
      const idx = dmMod(k, g.mod);
      return {
        nivel: 1,
        qNum: g.map[idx - 1],
        group: g.group,
        groupTitle: g.title,
        groupIdx: idx,
        formula: g.title + ': ' + k + ' mod* ' + g.mod + ' = ' + idx
      };
    })
  },
  '66-70': {
    flag: '🇲🇽',
    label: '66–70',
    n4StatementOnly: false,
    desc: 'Три означення з Nivel 1 та два приклади з Nivel 2.',
    slots: k => [
      { nivel: 1, qNum: dmMod(k, 37), formula: k + ' mod* 37 = ' + dmMod(k, 37) },
      { nivel: 1, qNum: dmMod(k + 13, 37), formula: '(' + k + '+13) mod* 37 = ' + dmMod(k + 13, 37) },
      { nivel: 1, qNum: dmMod(k + 26, 37), formula: '(' + k + '+26) mod* 37 = ' + dmMod(k + 26, 37) },
      { nivel: 2, qNum: dmMod(k, 16), formula: k + ' mod* 16 = ' + dmMod(k, 16) },
      { nivel: 2, qNum: dmMod(k + 7, 16), formula: '(' + k + '+7) mod* 16 = ' + dmMod(k + 7, 16) }
    ]
  },
  '71-80': {
    flag: '🇪🇸',
    label: '71–80',
    n4StatementOnly: true,
    desc: 'Два означення з Nivel 1, два приклади з Nivel 2, одне доведення з Nivel 3 та одне формулювання (без доведення) з Nivel 4.',
    slots: k => [
      { nivel: 1, qNum: dmMod(k, 37), formula: k + ' mod* 37 = ' + dmMod(k, 37) },
      { nivel: 1, qNum: dmMod(k + 19, 37), formula: '(' + k + '+19) mod* 37 = ' + dmMod(k + 19, 37) },
      { nivel: 2, qNum: dmMod(k, 16), formula: k + ' mod* 16 = ' + dmMod(k, 16) },
      { nivel: 2, qNum: dmMod(k + 7, 16), formula: '(' + k + '+7) mod* 16 = ' + dmMod(k + 7, 16) },
      { nivel: 3, qNum: dmMod(k, 11), formula: k + ' mod* 11 = ' + dmMod(k, 11) },
      { nivel: 4, qNum: dmMod(k, 6), formula: k + ' mod* 6 = ' + dmMod(k, 6) }
    ]
  },
  '81-90': {
    flag: '🇦🇷',
    label: '81–90',
    n4StatementOnly: true,
    desc: 'Два означення з Nivel 1, два приклади з Nivel 2, два доведення з Nivel 3 та одне формулювання (без доведення) з Nivel 4.',
    slots: k => [
      { nivel: 1, qNum: dmMod(k, 37), formula: k + ' mod* 37 = ' + dmMod(k, 37) },
      { nivel: 1, qNum: dmMod(k + 19, 37), formula: '(' + k + '+19) mod* 37 = ' + dmMod(k + 19, 37) },
      { nivel: 2, qNum: dmMod(k, 16), formula: k + ' mod* 16 = ' + dmMod(k, 16) },
      { nivel: 2, qNum: dmMod(k + 7, 16), formula: '(' + k + '+7) mod* 16 = ' + dmMod(k + 7, 16) },
      { nivel: 3, qNum: dmMod(k, 11), formula: k + ' mod* 11 = ' + dmMod(k, 11) },
      { nivel: 3, qNum: dmMod(k + 6, 11), formula: '(' + k + '+6) mod* 11 = ' + dmMod(k + 6, 11) },
      { nivel: 4, qNum: dmMod(k, 6), formula: k + ' mod* 6 = ' + dmMod(k, 6) }
    ]
  },
  '91-100': {
    flag: '🇵🇷',
    label: '91–100',
    n4StatementOnly: false,
    desc: 'Два означення з Nivel 1, два приклади з Nivel 2, одне доведення з Nivel 3 та одне ПОВНЕ доведення з Nivel 4.',
    slots: k => [
      { nivel: 1, qNum: dmMod(k, 37), formula: k + ' mod* 37 = ' + dmMod(k, 37) },
      { nivel: 1, qNum: dmMod(k + 19, 37), formula: '(' + k + '+19) mod* 37 = ' + dmMod(k + 19, 37) },
      { nivel: 2, qNum: dmMod(k, 16), formula: k + ' mod* 16 = ' + dmMod(k, 16) },
      { nivel: 2, qNum: dmMod(k + 7, 16), formula: '(' + k + '+7) mod* 16 = ' + dmMod(k + 7, 16) },
      { nivel: 3, qNum: dmMod(k, 11), formula: k + ' mod* 11 = ' + dmMod(k, 11) },
      { nivel: 4, qNum: dmMod(k, 6), formula: k + ' mod* 6 = ' + dmMod(k, 6) }
    ]
  }
};

let dmSelectedLevel = '66-70';

function dmSelectLevel(levelId) {
  if (!DM_EXAM_LEVELS[levelId]) return;
  dmSelectedLevel = levelId;
  document.querySelectorAll('#discrete-theory-app .level-flag-btn[data-exam-level]').forEach(btn => {
    btn.classList.toggle('active', btn.getAttribute('data-exam-level') === levelId);
  });
  const desc = document.getElementById('dm-level-desc');
  if (desc) desc.textContent = DM_EXAM_LEVELS[levelId].flag + ' ' + DM_EXAM_LEVELS[levelId].label + ': ' + DM_EXAM_LEVELS[levelId].desc;
  dmCalcK(true);
}

function dmSlots(k, levelId) {
  const cfg = DM_EXAM_LEVELS[levelId || dmSelectedLevel] || DM_EXAM_LEVELS['66-70'];
  return cfg.slots(k);
}

function dmBoxLabel(nivel, n4StatementOnly) {
  if (nivel === 1) return 'Означення / формулювання:';
  if (nivel === 2) return 'Розв’язок:';
  if (nivel === 4 && n4StatementOnly) return 'Формулювання (без доведення):';
  return 'Повне доведення:';
}

function dmBuildTicketHTML(k, levelId) {
  const lvl = levelId || dmSelectedLevel;
  const cfg = DM_EXAM_LEVELS[lvl];
  const slots = cfg.slots(k);
  const cards = slots.map(slot => {
    const item = dmFind(slot.nivel, slot.qNum);
    if (!item) return '';
    const styleClass = slot.nivel === 3 ? 'mint' : slot.nivel === 4 ? 'butter' : '';
    const isStatementOnly = slot.nivel === 4 && cfg.n4StatementOnly;
    const boardImgs = (!isStatementOnly && slot.nivel === 4) ? DM_N4_BOARD_IMAGES[slot.qNum] : null;
    const boardHTML = boardImgs ? (
      '<details class="board-details"><summary>Пояснення дошки</summary><div class="board-images-grid">' +
      boardImgs.map(im => '<figure class="board-figure"><img src="' + im.src + '" alt="' + im.caption + '" loading="lazy"><figcaption>' + im.caption + '</figcaption></figure>').join('') +
      '</div></details>'
    ) : '';
    const contentHTML = isStatementOnly ? DM_N4_STATEMENTS[slot.qNum] : item.body;
    const metaTag = slot.group
      ? 'Білет №' + k + ' · ' + slot.groupTitle + ' · №' + slot.groupIdx + ' (N1 №' + slot.qNum + ')'
      : 'Білет №' + k + ' · Nivel ' + slot.nivel + ' · Питання №' + slot.qNum;
    return '<article class="panel ticket-solution-card ' + styleClass + '">' +
      '<div class="ticket-solution-meta">' +
      '<span class="tag">' + metaTag + '</span>' +
      '<span class="formula-pill">' + slot.formula + '</span></div>' +
      '<h4>' + slot.qNum + '. ' + item.title + '</h4>' +
      '<div class="proof-box"><b>' + dmBoxLabel(slot.nivel, cfg.n4StatementOnly) + '</b><br>' + contentHTML + '</div>' +
      boardHTML + '</article>';
  }).join('');
  const byNivel = cfg.grouped
    ? slots.map(s => '<span class="ticket-badge">Гр. ' + s.group + ': №' + s.groupIdx + ' (N1 #' + s.qNum + ')</span>').join('')
    : [1, 2, 3, 4].map(n => {
        const nums = slots.filter(s => s.nivel === n).map(s => '№' + s.qNum);
        if (!nums.length) return '';
        const suffix = (n === 4 && cfg.n4StatementOnly) ? ' (форм.)' : '';
        return '<span class="ticket-badge">N' + n + ': ' + nums.join(', ') + suffix + '</span>';
      }).join('');
  return '<div class="panel ticket-solutions-header">' +
    '<div><span class="eyebrow">' + cfg.flag + ' Рівень ' + cfg.label + ' · Дискретна математика · Теорія</span>' +
    '<h3>Білет №' + k + ' — ' + slots.length + ' завд.</h3></div>' +
    '<div class="ticket-badges">' + byNivel + '</div></div>' +
    '<div class="ticket-solutions-grid">' + cards + '</div>';
}

function dmCalcK(skipFocus) {
  const field = document.getElementById('dm-k-val');
  if (!field) return;
  const k = Number(field.value);
  const result = document.getElementById('dm-k-res');
  const block = document.getElementById('dm-ticket-block');
  const cfg = DM_EXAM_LEVELS[dmSelectedLevel] || DM_EXAM_LEVELS['66-70'];
  const desc = document.getElementById('dm-level-desc');
  if (desc) desc.textContent = cfg.flag + ' ' + cfg.label + ': ' + cfg.desc;
  if (!Number.isInteger(k) || k < 1 || k > 100) {
    if (result) result.innerHTML = '<div class="error">Введіть ціле число від 1 до 100.</div>';
    if (block) block.innerHTML = '';
    if (!skipFocus) field.focus();
    return;
  }
  const slots = cfg.slots(k);
  const rows = cfg.grouped
    ? slots.map(s =>
        '<tr><td>' + s.groupTitle + '</td>' +
        '<td><span class="formula-pill">' + s.formula + '</span></td>' +
        '<td><b>№' + s.groupIdx + '</b> <small style="color:var(--muted)">(N1 №' + s.qNum + ')</small></td></tr>'
      ).join('')
    : [1, 2, 3, 4].map(n => {
        const group = slots.filter(s => s.nivel === n);
        if (!group.length) return '';
        const levelLabel = 'Nivel ' + n + (n === 4 ? (cfg.n4StatementOnly ? ' (формулювання)' : ' (повне доведення)') : '');
        const formulaText = group.map(s => s.formula).join(' / ');
        const numsText = group.map(s => '<b>№' + s.qNum + '</b>').join(', ');
        return '<tr><td>' + levelLabel + '</td><td><span class="formula-pill">' + formulaText + '</span></td><td>' + numsText + '</td></tr>';
      }).join('');
  if (result) {
    result.innerHTML = '<table class="results-table"><thead><tr><th>Рівень</th><th>Обчислення</th><th>Питання</th></tr></thead><tbody>' + rows + '</tbody></table>' +
      '<div class="result-note">Нижче одразу показані всі ' + slots.length + ' завдань білета №' + k + ' (' + cfg.flag + ' ' + cfg.label + ') з розв’язками.</div>';
  }
  if (block) block.innerHTML = dmBuildTicketHTML(k, dmSelectedLevel);
}

function dmTab(name) {
  ['calc', 'questions', 'sim'].forEach(t => {
    const sec = document.getElementById('sec-dm-' + t);
    const btn = document.getElementById('tb-dm-' + t);
    if (sec) sec.hidden = t !== name;
    if (btn) btn.classList.toggle('active', t === name);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function dmToggleProof(btn) {
  const card = btn.closest('.question-item-card');
  if (!card) return;
  const box = card.querySelector('.question-proof-content');
  if (!box) return;
  const wasHidden = box.hidden;
  box.hidden = !wasHidden;
  btn.setAttribute('aria-expanded', String(wasHidden));
  const arrow = btn.querySelector('.proof-arrow');
  if (arrow) arrow.textContent = wasHidden ? '↑' : '↓';
}

function dmRenderQuestions() {
  const container = document.getElementById('dm-questions-container');
  if (!container) return;
  const itemsAll = ensureDmExam();
  const labels = {
    1: 'Nivel 1 · Означення та формулювання (37 питань)',
    2: 'Nivel 2 · Приклади та контрприклади (16 питань)',
    3: 'Nivel 3 · Доведення формул і методів (11 питань)',
    4: 'Nivel 4 · Великі доведення та алгоритми (6 питань)'
  };
  const btnLabel = { 1: 'Означення', 2: 'Розв’язок', 3: 'Доведення', 4: 'Доведення' };
  container.innerHTML = [1, 2, 3, 4].map(nivel => {
    const items = itemsAll.filter(q => q.nivel === nivel);
    const styleClass = nivel === 3 ? 'mint' : nivel === 4 ? 'butter' : '';
    const cards = items.map(q => {
      const boardImgs = q.nivel === 4 ? DM_N4_BOARD_IMAGES[q.num] : null;
      const boardBtnHTML = boardImgs ? (
        '<button type="button" class="button board-toggle-btn" aria-expanded="false" onclick="toggleBoardImages(this)"><span>Пояснення дошки</span><span class="proof-arrow" aria-hidden="true">↓</span></button>'
      ) : '';
      const boardBoxHTML = boardImgs ? (
        '<div class="proof-box board-proof-content" hidden><div class="board-images-grid">' +
        boardImgs.map(im => '<figure class="board-figure"><img src="' + im.src + '" alt="' + im.caption + '" loading="lazy"><figcaption>' + im.caption + '</figcaption></figure>').join('') +
        '</div></div>'
      ) : '';
      return '<article class="panel question-item-card ' + styleClass + '" data-nivel="' + q.nivel + '" data-num="' + q.num + '">' +
        '<div class="ticket-solution-meta"><span class="tag">Nivel ' + q.nivel + ' · Питання №' + q.num + '</span></div>' +
        '<h4>' + q.num + '. ' + q.title + '</h4>' +
        '<div class="question-actions">' +
        '<button type="button" class="button proof-toggle-btn" aria-expanded="false" onclick="dmToggleProof(this)">' +
        '<span>' + btnLabel[q.nivel] + '</span><span class="proof-arrow" aria-hidden="true">↓</span></button>' +
        boardBtnHTML + '</div>' +
        '<div class="proof-box question-proof-content" hidden>' + q.body + '</div>' +
        boardBoxHTML + '</article>';
    }).join('');
    return '<div class="questions-level-group">' +
      '<div class="questions-level-head"><span class="eyebrow">Дискретна математика · Теорія · Іспит</span><h3>' + labels[nivel] + '</h3></div>' +
      '<div class="questions-level-list">' + cards + '</div></div>';
  }).join('');
}

let dmSimSec = 420, dmSimTimer = null;
function dmFormatTime(s) { return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); }
function dmStartSim() {
  const btn = document.getElementById('dm-sim-btn');
  const timerEl = document.getElementById('dm-sim-timer');
  const holder = document.getElementById('dm-sim-ticket');
  if (!btn || !timerEl || !holder) return;
  if (dmSimTimer) {
    clearInterval(dmSimTimer); dmSimTimer = null;
    btn.innerHTML = 'Почати симуляцію <span aria-hidden="true">→</span>';
    timerEl.textContent = '07:00';
  } else {
    dmSimSec = 420;
    const k = Math.floor(Math.random() * 100) + 1;
    const simLevel = DM_EXAM_LEVELS[dmSelectedLevel] ? dmSelectedLevel : '66-70';
    const simCfg = DM_EXAM_LEVELS[simLevel];
    const slots = dmSlots(k, simLevel);
    const items = slots.map(s => {
      const item = dmFind(s.nivel, s.qNum);
      if (!item) return '';
      const isStmtOnly = s.nivel === 4 && simCfg.n4StatementOnly;
      const boardImgs = (!isStmtOnly && s.nivel === 4) ? DM_N4_BOARD_IMAGES[s.qNum] : null;
      const boardDetails = boardImgs ? (
        '<details class="board-details"><summary>Пояснення дошки</summary><div class="board-images-grid">' +
        boardImgs.map(im => '<figure class="board-figure"><img src="' + im.src + '" alt="' + im.caption + '" loading="lazy"><figcaption>' + im.caption + '</figcaption></figure>').join('') +
        '</div></details>'
      ) : '';
      const bodyHTML = isStmtOnly ? DM_N4_STATEMENTS[s.qNum] : item.body;
      const prefix = s.group ? s.groupTitle + ' №' + s.groupIdx + ' (N1 №' + s.qNum + ')' : 'N' + s.nivel + ' №' + s.qNum;
      return '<li><b>' + prefix + ':</b> ' + item.title +
        '<details style="margin-top:6px"><summary style="cursor:pointer;color:var(--accent-ink);font-size:.82rem">' + (isStmtOnly ? 'Формулювання' : 'Показати відповідь') + '</summary>' +
        '<div class="proof-box">' + bodyHTML + '</div>' + boardDetails + '</details></li>';
    }).join('');
    holder.innerHTML = '<div class="panel ticket-card"><span class="tag">' + simCfg.flag + ' ' + simCfg.label + ' · Симуляційний білет №' + k + '</span><h3>Випадковий варіант k = ' + k + '</h3><ol>' + items + '</ol></div>';
    btn.textContent = 'Зупинити симуляцію';
    timerEl.textContent = dmFormatTime(dmSimSec);
    dmSimTimer = setInterval(() => {
      dmSimSec--;
      timerEl.textContent = dmFormatTime(dmSimSec);
      if (dmSimSec <= 0) {
        clearInterval(dmSimTimer); dmSimTimer = null;
        btn.innerHTML = 'Новий білет <span aria-hidden="true">→</span>';
        timerEl.textContent = '00:00';
      }
    }, 1000);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('dm-questions-container')) dmRenderQuestions();
  if (document.getElementById('dm-k-val')) dmCalcK(true);
});
