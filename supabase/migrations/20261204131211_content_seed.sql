-- ВНИМАНИЕ: файл сгенерирован scripts/build-seed.mjs.
-- Правьте content/**, затем выполните npm run content:build.
-- content-hash: 63f2760da20e7afe

-- Темы: сначала родители, затем подтемы.
insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('geometry', null, 'Геометрия', 'Планиметрия, векторы и стереометрия: длины, углы, площади и объёмы.', array[1, 2, 3, 14, 17]::smallint[], 5)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('planimetry', (select id from public.topics where slug = 'geometry'), 'Планиметрия', 'Треугольники, четырёхугольники, окружности и вычисление площадей.', array[1, 17]::smallint[], 6)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('vectors', (select id from public.topics where slug = 'geometry'), 'Векторы', 'Длина вектора, координаты, скалярное произведение и угол между векторами.', array[2]::smallint[], 7)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('stereometry', (select id from public.topics where slug = 'geometry'), 'Стереометрия', 'Многогранники и тела вращения: объёмы и площади поверхностей.', array[3, 14]::smallint[], 8)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('algebra', null, 'Алгебра и начала анализа', 'Выражения, уравнения, функции, производная и текстовые задачи.', array[6, 7, 8, 9, 10, 11, 12, 13, 15, 16, 18, 19]::smallint[], 10)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('percentages', (select id from public.topics where slug = 'algebra'), 'Проценты и текстовые задачи', 'Проценты, доли, растворы, вклады и последовательные изменения величины.', array[9, 10]::smallint[], 11)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('trigonometry', (select id from public.topics where slug = 'algebra'), 'Тригонометрия', 'Тождества, преобразования, тригонометрические уравнения и отбор корней.', array[7, 13]::smallint[], 12)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('derivative', (select id from public.topics where slug = 'algebra'), 'Производная и исследование функций', 'Геометрический и физический смысл производной, экстремумы, наибольшие и наименьшие значения.', array[8, 12]::smallint[], 13)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('equations', (select id from public.topics where slug = 'algebra'), 'Уравнения', 'Линейные, квадратные, иррациональные, показательные и логарифмические уравнения.', array[6, 13]::smallint[], 14)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('functions', (select id from public.topics where slug = 'algebra'), 'Функции и графики', 'Свойства функций, точки пересечения графиков и чтение графиков.', array[11, 12]::smallint[], 15)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('inequalities', (select id from public.topics where slug = 'algebra'), 'Неравенства', 'Показательные, логарифмические, квадратные и модульные неравенства.', array[15]::smallint[], 16)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('economics', (select id from public.topics where slug = 'algebra'), 'Экономические задачи', 'Вклады, кредиты, капитализация процентов и изменение цен.', array[16]::smallint[], 17)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('number-theory', (select id from public.topics where slug = 'algebra'), 'Теория чисел', 'Делимость, остатки, НОД и свойства натуральных чисел.', array[19]::smallint[], 18)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('parameter', (select id from public.topics where slug = 'algebra'), 'Задачи с параметром', 'Исследование уравнений и неравенств в зависимости от параметра.', array[18]::smallint[], 19)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('probability-statistics', null, 'Вероятность и статистика', 'Классическая вероятность, независимые события, дополнение и формула полной вероятности.', array[4, 5]::smallint[], 20)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('probability', (select id from public.topics where slug = 'probability-statistics'), 'Вероятность', 'Вероятность событий, противоположные события и независимые испытания.', array[4, 5]::smallint[], 21)
on conflict (slug) do update set
  parent_id = excluded.parent_id,
  title = excluded.title,
  description = excluded.description,
  exam_task_numbers = excluded.exam_task_numbers,
  sort_order = excluded.sort_order;

-- Разделы теории.
insert into public.theory_sections (slug, title, description, sort_order)
values ('algebra', 'Алгебра и начала анализа', 'Проценты, тригонометрия и производная — ключевые темы первой и второй части ЕГЭ.', 10)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  sort_order = excluded.sort_order;

insert into public.theory_sections (slug, title, description, sort_order)
values ('probability', 'Вероятность и статистика', 'Классическое определение вероятности и приёмы решения заданий № 4–5.', 20)
on conflict (slug) do update set
  title = excluded.title,
  description = excluded.description,
  sort_order = excluded.sort_order;

-- Статьи теории.
insert into public.theory_articles (section_id, slug, title, description, content_md, related_topic_slugs, sort_order, is_published)
values ((select id from public.theory_sections where slug = 'algebra'), 'derivative', 'Производная', 'Геометрический и физический смысл производной, исследование функций и поиск наибольших значений.', '## Определение и смысл

Производная функции $f(x)$ в точке $x_0$ — это предел отношения приращения функции к приращению аргумента:

$$
f''(x_0)=\lim_{\Delta x\to0}\frac{f(x_0+\Delta x)-f(x_0)}{\Delta x}.
$$

Геометрически $f''(x_0)$ — угловой коэффициент касательной к графику в точке $x_0$. Физически производная координаты по времени — скорость.

## Таблица производных

$$
(x^n)''=nx^{n-1},\qquad (\sin x)''=\cos x,\qquad (\cos x)''=-\sin x.
$$

$$
(e^x)''=e^x,\qquad (\ln x)''=\frac1x,\qquad (C)''=0.
$$

Правила дифференцирования:

$$
(f+g)''=f''+g'',\qquad (fg)''=f''g+fg''.
$$

## Касательная

Уравнение касательной к графику $y=f(x)$ в точке $x_0$:

$$
y=f(x_0)+f''(x_0)(x-x_0).
$$

## Исследование функции

Чтобы найти экстремумы, действуют по алгоритму:

1. Найти производную $f''(x)$.
2. Решить уравнение $f''(x)=0$ и найти точки, где производная не существует.
3. Отметить критические точки на числовой прямой и определить знаки производной.
4. Если знак меняется с плюса на минус — максимум, с минуса на плюс — минимум.

На отрезке наибольшее и наименьшее значения ищут среди значений в критических точках и на концах отрезка.

### Пример

Для $f(x)=x^3-12x$ на $[-3;3]$:

$$
f''(x)=3x^2-12=3(x-2)(x+2).
$$

Критические точки $x=-2$ и $x=2$. Сравниваем:

$$
f(-3)=9,\quad f(-2)=16,\quad f(2)=-16,\quad f(3)=-9.
$$

Наибольшее значение равно $16$.

## Типичные ошибки

- Забывают проверить концы отрезка.
- Считают критическую точку экстремумом, не проверив смену знака производной.
- Ошибка в знаке производной при дифференцировании косинуса.
- Путают значение функции и значение производной.

## Практика

[Перейти к заданиям по теме «Производная»](/tasks?topic=derivative)', array['derivative']::text[], 30, true)
on conflict (section_id, slug) do update set
  title = excluded.title,
  description = excluded.description,
  content_md = excluded.content_md,
  related_topic_slugs = excluded.related_topic_slugs,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.theory_articles (section_id, slug, title, description, content_md, related_topic_slugs, sort_order, is_published)
values ((select id from public.theory_sections where slug = 'algebra'), 'percentages', 'Проценты', 'Как считать доли, последовательные изменения цены, вклады и концентрации растворов.', '## Что такое процент

Процент — это одна сотая часть числа. Запись $p\%$ означает $\frac{p}{100}$.

Чтобы перевести проценты в долю, разделите число процентов на 100:

$$
25\%=\frac{25}{100}=0{,}25.
$$

Чтобы найти $p\%$ от числа $A$, умножьте число на долю:

$$
A\cdot\frac{p}{100}.
$$

## Увеличение и уменьшение

Если величину увеличили на $p\%$, она умножается на коэффициент

$$
1+\frac{p}{100}.
$$

Если уменьшили на $p\%$, коэффициент равен

$$
1-\frac{p}{100}.
$$

Например, повышение на $20\%$ — это умножение на $1{,}2$, а скидка $15\%$ — умножение на $0{,}85$.

### Последовательные изменения

Проценты нельзя складывать, если они считаются от разных величин. Если цену сначала повысили на $20\%$, а потом снизили на $20\%$, итоговый коэффициент равен

$$
1{,}2\cdot0{,}8=0{,}96,
$$

то есть цена уменьшилась на $4\%$, а не вернулась к исходной.

## Простые и сложные проценты

При простом проценте доход каждый год считается от первоначальной суммы:

$$
S_n=S_0\left(1+\frac{p}{100}n\right).
$$

При сложном проценте с ежегодной капитализацией проценты начисляются на уже накопленную сумму:

$$
S_n=S_0\left(1+\frac{p}{100}\right)^n.
$$

Здесь $S_0$ — начальная сумма, $p$ — годовая ставка в процентах, $n$ — число лет.

## Пример с раствором

Смешали 3 кг $20\%$-го и 7 кг $45\%$-го растворов кислоты. Масса кислоты:

$$
3\cdot0{,}2+7\cdot0{,}45=0{,}6+3{,}15=3{,}75\ \text{кг}.
$$

Общая масса раствора равна $10$ кг, поэтому концентрация:

$$
\frac{3{,}75}{10}=0{,}375=37{,}5\%.
$$

## Типичные ошибки

- Складывают проценты, взятые от разных исходных величин.
- Путают «увеличилось на $20\%$» и «увеличилось в $20$ раз».
- При скидке вычитают процент из цены вместо умножения на коэффициент.
- В задачах о вкладах забывают, что при капитализации база каждый год меняется.

## Практика

[Перейти к заданиям по теме «Проценты»](/tasks?topic=percentages)', array['percentages']::text[], 10, true)
on conflict (section_id, slug) do update set
  title = excluded.title,
  description = excluded.description,
  content_md = excluded.content_md,
  related_topic_slugs = excluded.related_topic_slugs,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.theory_articles (section_id, slug, title, description, content_md, related_topic_slugs, sort_order, is_published)
values ((select id from public.theory_sections where slug = 'algebra'), 'trigonometry', 'Тригонометрия', 'Основные тождества, преобразования выражений и решения тригонометрических уравнений.', '## Углы и радианы

В тригонометрии угол часто измеряют в радианах. Полный оборот соответствует $2\pi$ радианам, поэтому

$$
180^\circ=\pi,\qquad 90^\circ=\frac{\pi}{2}.
$$

На единичной окружности точка с углом $\alpha$ имеет координаты $(\cos\alpha;\sin\alpha)$. Отсюда сразу следует основное тождество:

$$
\sin^2\alpha+\cos^2\alpha=1.
$$

## Основные формулы

Формулы двойного угла:

$$
\sin 2\alpha=2\sin\alpha\cos\alpha,
$$

$$
\cos 2\alpha=\cos^2\alpha-\sin^2\alpha=1-2\sin^2\alpha=2\cos^2\alpha-1.
$$

Тангенс выражается через синус и косинус:

$$
\operatorname{tg}\alpha=\frac{\sin\alpha}{\cos\alpha},
\qquad \cos\alpha\ne0.
$$

## Решение уравнений

Уравнение $\sin x=a$ имеет решения только при $|a|\le1$:

$$
x=(-1)^k\arcsin a+\pi k,\quad k\in\mathbb{Z}.
$$

Уравнение $\cos x=a$ при $|a|\le1$:

$$
x=\pm\arccos a+2\pi k,\quad k\in\mathbb{Z}.
$$

Уравнение $\operatorname{tg}x=a$:

$$
x=\operatorname{arctg}a+\pi k,\quad k\in\mathbb{Z}.
$$

### Пример

Решим $2\sin^2 x-3\sin x+1=0$. Замена $t=\sin x$ даёт

$$
2t^2-3t+1=0,
\qquad t=1\ \text{или}\ t=\frac12.
$$

На отрезке $[0;2\pi]$ уравнение $\sin x=1$ даёт $x=\frac{\pi}{2}$, а уравнение $\sin x=\frac12$ — корни $x=\frac{\pi}{6}$ и $x=\frac{5\pi}{6}$. Всего три корня.

## Отбор корней

После решения уравнения нужно проверить, какие корни попадают в заданный отрезок. Удобно отмечать серии решений на единичной окружности и отдельно проверять границы отрезка.

## Типичные ошибки

- Теряют серии решений при делении на $\sin x$ или $\cos x$.
- Забывают ограничение $|\sin x|\le1$ и $|\cos x|\le1$.
- Не проверяют область допустимых значений тангенса.
- При отборе корней путают радианы и градусы.

## Практика

[Перейти к заданиям по теме «Тригонометрия»](/tasks?topic=trigonometry)', array['trigonometry']::text[], 20, true)
on conflict (section_id, slug) do update set
  title = excluded.title,
  description = excluded.description,
  content_md = excluded.content_md,
  related_topic_slugs = excluded.related_topic_slugs,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

insert into public.theory_articles (section_id, slug, title, description, content_md, related_topic_slugs, sort_order, is_published)
values ((select id from public.theory_sections where slug = 'probability'), 'probability', 'Вероятность', 'Классическое определение, противоположные события, независимые испытания и формула полной вероятности.', '## Классическая вероятность

Если все исходы опыта равновозможны, вероятность события $A$ равна

$$
P(A)=\frac{m}{n},
$$

где $m$ — число благоприятных исходов, $n$ — общее число исходов.

Вероятность всегда лежит в отрезке $[0;1]$. Событие с вероятностью $0$ невозможно, с вероятностью $1$ — достоверно.

## Противоположное событие

Событие $\overline{A}$ означает, что $A$ не произошло. Тогда

$$
P(\overline{A})=1-P(A).
$$

Этот приём особенно удобен для формулировок «хотя бы один»: часто проще найти вероятность того, что событие не произошло ни разу.

## Независимые события

События независимы, если наступление одного не меняет вероятность другого. Для независимых $A$ и $B$:

$$
P(A\cap B)=P(A)P(B).
$$

Вероятность хотя бы одного успеха в $n$ независимых испытаниях с вероятностью успеха $p$:

$$
P=1-(1-p)^n.
$$

### Пример

Стрелок делает два независимых выстрела с вероятностью попадания $0{,}8$. Ровно одно попадание возможно в двух несовместных случаях:

$$
P=0{,}8\cdot0{,}2+0{,}2\cdot0{,}8=0{,}32.
$$

## Формула полной вероятности

Если событие $A$ может произойти в одном из несовместных сценариев $H_1,\dots,H_n$, образующих полную группу, то

$$
P(A)=\sum_{i=1}^{n}P(H_i)P(A\mid H_i).
$$

Например, при выборе одной из двух коробок с равными шансами:

$$
P(\text{белый})=\frac12\cdot\frac35+\frac12\cdot\frac15=0{,}4.
$$

## Типичные ошибки

- Складывают вероятности совместных событий без вычитания пересечения.
- Применяют формулу произведения к зависимым событиям.
- Считают, что «хотя бы один» означает ровно один.
- Забывают, что сумма вероятностей всех исходов равна $1$.

## Практика

[Перейти к заданиям по теме «Вероятность»](/tasks?topic=probability)', array['probability']::text[], 10, true)
on conflict (section_id, slug) do update set
  title = excluded.title,
  description = excluded.description,
  content_md = excluded.content_md,
  related_topic_slugs = excluded.related_topic_slugs,
  sort_order = excluded.sort_order,
  is_published = excluded.is_published;

-- Задания.
insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('applied-distance-integral-01', 9, 'advanced', 'Скорость движения тела задана формулой $v(t)=3t^2-2t$ (м/с). Какой путь пройдёт тело за первые 2 секунды движения?', 'integer', null, 'Авторская тренировочная задача по теме «Прикладные задачи»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'applied-distance-integral-01'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'applied-distance-integral-01'), 'Путь равен интегралу от скорости по времени:

$$
s=\int_0^2 (3t^2-2t)\,dt
=\left[t^3-t^2\right]_0^2
=(8-4)-0=4.
$$

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'applied-distance-integral-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'applied-distance-integral-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'applied-distance-integral-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('applied-fall-time-01', 9, 'basic', 'Высота тела над землёй меняется по закону $h(t)=5t-t^2$ (метры), где $t$ — время в секундах. Через сколько секунд тело упадёт на землю?', 'integer', null, 'Авторская тренировочная задача по теме «Прикладные задачи»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'applied-fall-time-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'applied-fall-time-01'), 'В момент падения высота равна нулю:

$$
5t-t^2=0
\quad\Longleftrightarrow\quad
t(5-t)=0.
$$

Корни: $t=0$ (начало движения) и $t=5$. Тело упадёт через 5 секунд.

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'applied-fall-time-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'applied-fall-time-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'applied-fall-time-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-value-01', 8, 'basic', 'Найдите $f''(1)$, если $f(x)=x^3-3x^2+2$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-value-01'), '-3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-value-01'), 'Дифференцируем функцию:

$$
f''(x)=3x^2-6x.
$$

Подставляем $x=1$:

$$
f''(1)=3-6=-3.
$$

**Ответ:** −3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-value-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-value-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-value-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-velocity-01', 9, 'basic', 'Материальная точка движется по закону $x(t)=t^3-3t^2+2t$ (координата в метрах, время в секундах). Найдите её скорость в момент $t=2$ с.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-velocity-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-velocity-01'), 'Скорость — производная координаты по времени:

$$
v(t)=x''(t)=3t^2-6t+2.
$$

При $t=2$:

$$
v(2)=3\cdot 4-6\cdot 2+2=12-12+2=2\ \text{м/с}.
$$

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-velocity-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-velocity-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-velocity-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-minimum-01', 12, 'advanced', 'Найдите наименьшее значение функции $f(x)=x^2-6x+11$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-minimum-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-minimum-01'), 'Первый способ — выделить полный квадрат:

$$
f(x)=x^2-6x+11=(x-3)^2+2.
$$

Квадрат неотрицателен, поэтому наименьшее значение равно $2$ при $x=3$.

Второй способ — через производную: $f''(x)=2x-6$, критическая точка $x=3$. Производная меняет знак с минуса на плюс, значит, это точка минимума.

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-minimum-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-minimum-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-minimum-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-maximum-point-01', 12, 'advanced', 'Найдите точку максимума функции $f(x)=x^3-3x$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-maximum-point-01'), '-1')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-maximum-point-01'), 'Находим производную:

$$
f''(x)=3x^2-3=3(x-1)(x+1).
$$

Критические точки: $x=-1$ и $x=1$. На промежутке $(-\infty;-1)$ производная положительна, на $(-1;1)$ — отрицательна, на $(1;+\infty)$ — снова положительна.

Значит, в точке $x=-1$ функция меняет возрастание на убывание — это точка максимума.

**Ответ:** −1.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-maximum-point-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-maximum-point-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-maximum-point-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-max-on-segment-01', 12, 'advanced', 'Найдите наибольшее значение функции $f(x)=x^3-12x$ на отрезке $[-3;3]$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-max-on-segment-01'), '16')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-max-on-segment-01'), 'Найдём критические точки:

$$
f''(x)=3x^2-12=3(x-2)(x+2).
$$

Внутри отрезка лежат $x=-2$ и $x=2$. Сравним значения функции в критических точках и на концах отрезка:

$$
f(-3)=-27+36=9,\quad f(-2)=-8+24=16,
$$

$$
f(2)=8-24=-16,\quad f(3)=27-36=-9.
$$

Наибольшее значение равно $16$.

**Ответ:** 16.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-max-on-segment-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-max-on-segment-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-max-on-segment-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-min-on-segment-01', 12, 'expert', 'Найдите наименьшее значение функции $f(x)=x+\frac{4}{x}$ на отрезке $[1;4]$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-min-on-segment-01'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-min-on-segment-01'), 'Область определения на отрезке: $x>0$. Находим производную:

$$
f''(x)=1-\frac{4}{x^2}=\frac{x^2-4}{x^2}.
$$

На $[1;4]$ критическая точка одна: $x=2$. При $1<x<2$ производная отрицательна, при $x>2$ положительна, значит, $x=2$ — точка минимума.

Сравним значения:

$$
f(1)=1+4=5,\quad f(2)=2+2=4,\quad f(4)=4+1=5.
$$

Наименьшее значение равно $4$.

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-min-on-segment-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-min-on-segment-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-min-on-segment-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-slope-tangent-01', 8, 'basic', 'Найдите угловой коэффициент касательной к графику функции $f(x)=x^3$ в точке с абсциссой $x=1$.', 'integer', '/images/tasks/derivative-tangent.svg', 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-slope-tangent-01'), '3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-slope-tangent-01'), 'Угловой коэффициент касательной равен значению производной в точке касания. Найдём производную:

$$
f''(x)=3x^2.
$$

Тогда

$$
k=f''(1)=3\cdot 1^2=3.
$$

**Ответ:** 3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-slope-tangent-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-slope-tangent-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-slope-tangent-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-value-02', 8, 'basic', 'Найдите $f''(2)$, если $f(x)=x^2+3x$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-value-02'), '7')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-value-02'), 'Дифференцируем функцию:

$$
f''(x)=2x+3.
$$

Подставляем $x=2$:

$$
f''(2)=2\cdot 2+3=7.
$$

**Ответ:** 7.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-value-02');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-value-02'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-value-02'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-max-on-segment-02', 12, 'advanced', 'Найдите наибольшее значение функции $f(x)=x^3-3x^2+2$ на отрезке $[-1;3]$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-max-on-segment-02'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-max-on-segment-02'), 'Найдём производную:

$$
f''(x)=3x^2-6x=3x(x-2).
$$

Критические точки $x=0$ и $x=2$ лежат внутри отрезка. Вычислим значения функции в критических точках и на концах:

$$
f(-1)=-1-3+2=-2,\quad f(0)=2,
$$

$$
f(2)=8-12+2=-2,\quad f(3)=27-27+2=2.
$$

Наибольшее значение равно 2.

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-max-on-segment-02');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-max-on-segment-02'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-max-on-segment-02'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('derivative-min-quadratic-01', 12, 'basic', 'Найдите наименьшее значение функции $f(x)=x^2-8x+7$.', 'integer', null, 'Авторская тренировочная задача по теме «Производная»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'derivative-min-quadratic-01'), '-9')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'derivative-min-quadratic-01'), 'Выделим полный квадрат:

$$
f(x)=x^2-8x+7=(x-4)^2-16+7=(x-4)^2-9.
$$

Квадрат неотрицателен, поэтому наименьшее значение равно $-9$ при $x=4$.

**Ответ:** −9.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'derivative-min-quadratic-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'derivative-min-quadratic-01'), (select id from public.topics where slug = 'derivative'), true),
  ((select id from public.tasks where slug = 'derivative-min-quadratic-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('economics-compound-deposit-01', 16, 'advanced', 'Вклад в размере 150 000 рублей открыт под 8% годовых с ежегодной капитализацией процентов. Какая сумма будет на счёте через два года?', 'integer', null, 'Авторская тренировочная задача по теме «Экономические задачи»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'economics-compound-deposit-01'), '174960')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'economics-compound-deposit-01'), 'При ежегодной капитализации сумма каждый год умножается на $1{,}08$:

$$
150000\cdot 1{,}08^2=150000\cdot 1{,}1664=174960.
$$

Проверка по годам: через год — 162 000 рублей, через два — 174 960 рублей.

**Ответ:** 174960.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'economics-compound-deposit-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'economics-compound-deposit-01'), (select id from public.topics where slug = 'economics'), true),
  ((select id from public.tasks where slug = 'economics-compound-deposit-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('economics-loan-interest-01', 16, 'advanced', 'Кредит в размере 200 000 рублей взят на один год под 15% годовых. Проценты начисляются один раз в конце срока, после чего долг погашается полностью. Сколько рублей составит переплата?', 'integer', null, 'Авторская тренировочная задача по теме «Экономические задачи»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'economics-loan-interest-01'), '30000')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'economics-loan-interest-01'), 'Переплата равна сумме начисленных процентов:

$$
200000\cdot 0{,}15=30000.
$$

Общая сумма к возврату составит $230000$ рублей, из них переплата — 30 000 рублей.

**Ответ:** 30000.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'economics-loan-interest-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'economics-loan-interest-01'), (select id from public.topics where slug = 'economics'), true),
  ((select id from public.tasks where slug = 'economics-loan-interest-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('economics-salary-increase-01', 16, 'advanced', 'Зарплату сотрудника повысили на 20%, а затем ещё на 10%. На сколько процентов выросла зарплата по сравнению с первоначальной?', 'integer', null, 'Авторская тренировочная задача по теме «Экономические задачи»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'economics-salary-increase-01'), '32')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'economics-salary-increase-01'), 'Пусть первоначальная зарплата равна $x$. После первого повышения она стала $1{,}2x$, после второго:

$$
1{,}2x\cdot 1{,}1=1{,}32x.
$$

Значит, зарплата выросла на $32\%$.

**Ответ:** 32.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'economics-salary-increase-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'economics-salary-increase-01'), (select id from public.topics where slug = 'economics'), true),
  ((select id from public.tasks where slug = 'economics-salary-increase-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('equations-exponential-01', 6, 'basic', 'Найдите корень уравнения $2^{x-3}=8$.', 'integer', null, 'Авторская тренировочная задача по теме «Уравнения»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'equations-exponential-01'), '6')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'equations-exponential-01'), 'Представим правую часть в виде степени с основанием 2:

$$
2^{x-3}=2^3.
$$

Основания равны, поэтому равны и показатели:

$$
x-3=3,\qquad x=6.
$$

**Ответ:** 6.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'equations-exponential-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'equations-exponential-01'), (select id from public.topics where slug = 'equations'), true),
  ((select id from public.tasks where slug = 'equations-exponential-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('equations-logarithmic-01', 6, 'basic', 'Найдите корень уравнения $\log_2(x-3)=3$.', 'integer', null, 'Авторская тренировочная задача по теме «Уравнения»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'equations-logarithmic-01'), '11')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'equations-logarithmic-01'), 'По определению логарифма:

$$
x-3=2^3=8.
$$

Отсюда $x=11$. Проверка: $x-3=8>0$, значит, корень подходит.

**Ответ:** 11.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'equations-logarithmic-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'equations-logarithmic-01'), (select id from public.topics where slug = 'equations'), true),
  ((select id from public.tasks where slug = 'equations-logarithmic-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('equations-irrational-01', 6, 'basic', 'Найдите корень уравнения $\sqrt{2x+5}=3$.', 'integer', null, 'Авторская тренировочная задача по теме «Уравнения»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'equations-irrational-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'equations-irrational-01'), 'Возведём обе части уравнения в квадрат:

$$
2x+5=9.
$$

Тогда $2x=4$, то есть $x=2$. Проверка: $\sqrt{2\cdot 2+5}=\sqrt9=3$ — верно.

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'equations-irrational-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'equations-irrational-01'), (select id from public.topics where slug = 'equations'), true),
  ((select id from public.tasks where slug = 'equations-irrational-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('equations-quadratic-01', 6, 'basic', 'Найдите больший корень уравнения $x^2-5x+6=0$.', 'integer', null, 'Авторская тренировочная задача по теме «Уравнения»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'equations-quadratic-01'), '3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'equations-quadratic-01'), 'По теореме Виета сумма корней равна 5, а произведение равно 6. Подходят числа 2 и 3.

Можно решить и через дискриминант:

$$
D=25-24=1,\qquad x=\frac{5\pm 1}{2}.
$$

Корни равны 2 и 3, больший из них — 3.

**Ответ:** 3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'equations-quadratic-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'equations-quadratic-01'), (select id from public.topics where slug = 'equations'), true),
  ((select id from public.tasks where slug = 'equations-quadratic-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('equations-trig-roots-01', 13, 'advanced', 'Сколько корней имеет уравнение $2\cos^2 x-\cos x-1=0$ на отрезке $[0;2\pi]$?', 'integer', null, 'Авторская тренировочная задача по теме «Уравнения»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'equations-trig-roots-01'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'equations-trig-roots-01'), 'Сделаем замену $t=\cos x$, где $t\in[-1;1]$:

$$
2t^2-t-1=0.
$$

Дискриминант $D=1+8=9$, поэтому

$$
t=\frac{1\pm 3}{4},\qquad t_1=1,\quad t_2=-\frac12.
$$

На отрезке $[0;2\pi]$:

- $\cos x=1$ даёт $x=0$ и $x=2\pi$ — два корня;
- $\cos x=-\frac12$ даёт $x=\frac{2\pi}{3}$ и $x=\frac{4\pi}{3}$ — ещё два корня.

Всего четыре корня.

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'equations-trig-roots-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'equations-trig-roots-01'), (select id from public.topics where slug = 'equations'), true),
  ((select id from public.tasks where slug = 'equations-trig-roots-01'), (select id from public.topics where slug = 'trigonometry'), false),
  ((select id from public.tasks where slug = 'equations-trig-roots-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('functions-axis-intersection-01', 11, 'basic', 'Прямая $y=3x-6$ пересекает ось абсцисс в точке $A$. Найдите абсциссу точки $A$.', 'integer', '/images/tasks/functions-line-axis.svg', 'Авторская тренировочная задача по теме «Функции и графики»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'functions-axis-intersection-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'functions-axis-intersection-01'), 'На оси абсцисс ордината равна нулю. Подставим $y=0$:

$$
0=3x-6,\qquad 3x=6,\qquad x=2.
$$

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'functions-axis-intersection-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'functions-axis-intersection-01'), (select id from public.topics where slug = 'functions'), true),
  ((select id from public.tasks where slug = 'functions-axis-intersection-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('functions-graphs-intersection-01', 11, 'advanced', 'Графики функций $y=2x+1$ и $y=-x+7$ пересекаются в точке $A$. Найдите абсциссу точки $A$.', 'integer', '/images/tasks/functions-two-lines.svg', 'Авторская тренировочная задача по теме «Функции и графики»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'functions-graphs-intersection-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'functions-graphs-intersection-01'), 'В точке пересечения значения функций равны:

$$
2x+1=-x+7.
$$

Перенесём слагаемые:

$$
3x=6,\qquad x=2.
$$

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'functions-graphs-intersection-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'functions-graphs-intersection-01'), (select id from public.topics where slug = 'functions'), true),
  ((select id from public.tasks where slug = 'functions-graphs-intersection-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('functions-roots-sum-01', 11, 'advanced', 'Найдите сумму абсцисс точек пересечения графика функции $y=x^2-5x+6$ с осью абсцисс.', 'integer', '/images/tasks/functions-parabola.svg', 'Авторская тренировочная задача по теме «Функции и графики»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'functions-roots-sum-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'functions-roots-sum-01'), 'На оси абсцисс $y=0$, поэтому нужно решить уравнение

$$
x^2-5x+6=0.
$$

По теореме Виета сумма корней равна коэффициенту при $x$ с противоположным знаком:

$$
x_1+x_2=5.
$$

Корни равны 2 и 3, их сумма действительно равна 5.

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'functions-roots-sum-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'functions-roots-sum-01'), (select id from public.topics where slug = 'functions'), true),
  ((select id from public.tasks where slug = 'functions-roots-sum-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('inequalities-exponential-01', 15, 'advanced', 'Найдите наименьшее целое решение неравенства $2^x>8$.', 'integer', null, 'Авторская тренировочная задача по теме «Неравенства»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'inequalities-exponential-01'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'inequalities-exponential-01'), 'Представим правую часть как степень двойки:

$$
2^x>2^3.
$$

Так как основание $2>1$, знак неравенства сохраняется:

$$
x>3.
$$

Наименьшее целое число, большее 3, равно 4.

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'inequalities-exponential-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'inequalities-exponential-01'), (select id from public.topics where slug = 'inequalities'), true),
  ((select id from public.tasks where slug = 'inequalities-exponential-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('inequalities-logarithmic-01', 15, 'advanced', 'Найдите наибольшее целое решение неравенства $\log_2 x\le 3$.', 'integer', null, 'Авторская тренировочная задача по теме «Неравенства»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'inequalities-logarithmic-01'), '8')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'inequalities-logarithmic-01'), 'Область допустимых значений: $x>0$.

Перейдём к степени:

$$
x\le 2^3=8.
$$

С учётом ОДЗ получаем $0<x\le 8$. Наибольшее целое решение равно 8.

**Ответ:** 8.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'inequalities-logarithmic-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'inequalities-logarithmic-01'), (select id from public.topics where slug = 'inequalities'), true),
  ((select id from public.tasks where slug = 'inequalities-logarithmic-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('inequalities-quadratic-count-01', 15, 'advanced', 'Найдите количество целых решений неравенства $x^2-4x<0$.', 'integer', null, 'Авторская тренировочная задача по теме «Неравенства»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'inequalities-quadratic-count-01'), '3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'inequalities-quadratic-count-01'), 'Разложим левую часть на множители:

$$
x(x-4)<0.
$$

Корни равны 0 и 4, ветви параболы направлены вверх, поэтому неравенство выполняется между корнями:

$$
0<x<4.
$$

Целые решения: 1, 2, 3 — всего три.

**Ответ:** 3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'inequalities-quadratic-count-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'inequalities-quadratic-count-01'), (select id from public.topics where slug = 'inequalities'), true),
  ((select id from public.tasks where slug = 'inequalities-quadratic-count-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('inequalities-modulus-sum-01', 15, 'expert', 'Найдите сумму целых решений неравенства $|x-1|\le 2$.', 'integer', null, 'Авторская тренировочная задача по теме «Неравенства»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'inequalities-modulus-sum-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'inequalities-modulus-sum-01'), 'Неравенство $|x-1|\le 2$ равносильно двойному неравенству:

$$
-2\le x-1\le 2.
$$

Прибавим 1 ко всем частям:

$$
-1\le x\le 3.
$$

Целые решения: $-1,0,1,2,3$. Их сумма:

$$
-1+0+1+2+3=5.
$$

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'inequalities-modulus-sum-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'inequalities-modulus-sum-01'), (select id from public.topics where slug = 'inequalities'), true),
  ((select id from public.tasks where slug = 'inequalities-modulus-sum-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('number-theory-remainders-01', 19, 'expert', 'Найдите наименьшее натуральное число, которое при делении на 7 даёт остаток 3, а при делении на 5 — остаток 1.', 'integer', null, 'Авторская тренировочная задача по теме «Теория чисел»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'number-theory-remainders-01'), '31')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'number-theory-remainders-01'), 'Числа, дающие при делении на 7 остаток 3, имеют вид $7k+3$. Выпишем их по порядку и проверим остаток от деления на 5:

$$
3,\ 10,\ 17,\ 24,\ 31,\ldots
$$

Остатки при делении на 5 равны соответственно $3,0,2,4,1$. Первое подходящее число — 31.

**Ответ:** 31.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'number-theory-remainders-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'number-theory-remainders-01'), (select id from public.topics where slug = 'number-theory'), true),
  ((select id from public.tasks where slug = 'number-theory-remainders-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('number-theory-divisibility-count-01', 19, 'advanced', 'Сколько натуральных чисел от 1 до 100 делятся на 3 или на 5?', 'integer', null, 'Авторская тренировочная задача по теме «Теория чисел»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'number-theory-divisibility-count-01'), '47')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'number-theory-divisibility-count-01'), 'Чисел, кратных 3: $\left\lfloor 100/3\right\rfloor=33$.

Чисел, кратных 5: $\left\lfloor 100/5\right\rfloor=20$.

Чисел, кратных одновременно 3 и 5, то есть кратных 15: $\left\lfloor 100/15\right\rfloor=6$.

По формуле включений и исключений:

$$
33+20-6=47.
$$

**Ответ:** 47.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'number-theory-divisibility-count-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'number-theory-divisibility-count-01'), (select id from public.topics where slug = 'number-theory'), true),
  ((select id from public.tasks where slug = 'number-theory-divisibility-count-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('number-theory-gcd-01', 19, 'basic', 'Найдите наибольший общий делитель чисел 84 и 126.', 'integer', null, 'Авторская тренировочная задача по теме «Теория чисел»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'number-theory-gcd-01'), '42')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'number-theory-gcd-01'), 'Разложим числа на простые множители:

$$
84=2^2\cdot 3\cdot 7,\qquad 126=2\cdot 3^2\cdot 7.
$$

НОД равен произведению общих множителей в наименьших степенях:

$$
\text{НОД}(84,126)=2\cdot 3\cdot 7=42.
$$

**Ответ:** 42.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'number-theory-gcd-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'number-theory-gcd-01'), (select id from public.topics where slug = 'number-theory'), true),
  ((select id from public.tasks where slug = 'number-theory-gcd-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('parameter-single-root-01', 18, 'advanced', 'При каком положительном значении параметра $a$ уравнение $x^2+ax+9=0$ имеет единственный корень?', 'integer', null, 'Авторская тренировочная задача по теме «Задачи с параметром»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'parameter-single-root-01'), '6')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'parameter-single-root-01'), 'Квадратное уравнение имеет единственный корень, когда его дискриминант равен нулю:

$$
D=a^2-4\cdot 1\cdot 9=a^2-36.
$$

Решим уравнение $a^2-36=0$:

$$
a=\pm 6.
$$

Положительное значение параметра равно 6.

**Ответ:** 6.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'parameter-single-root-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'parameter-single-root-01'), (select id from public.topics where slug = 'parameter'), true),
  ((select id from public.tasks where slug = 'parameter-single-root-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('parameter-two-roots-01', 18, 'expert', 'При каких значениях параметра $a$ уравнение $x^2-4x+a=0$ имеет два различных корня? В ответе укажите наибольшее целое значение $a$.', 'integer', null, 'Авторская тренировочная задача по теме «Задачи с параметром»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'parameter-two-roots-01'), '3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'parameter-two-roots-01'), 'Квадратное уравнение имеет два различных корня, когда дискриминант положителен:

$$
D=(-4)^2-4\cdot 1\cdot a=16-4a>0.
$$

Отсюда

$$
4a<16,\qquad a<4.
$$

Наибольшее целое значение, удовлетворяющее условию, равно 3.

**Ответ:** 3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'parameter-two-roots-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'parameter-two-roots-01'), (select id from public.topics where slug = 'parameter'), true),
  ((select id from public.tasks where slug = 'parameter-two-roots-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-discount-01', 10, 'basic', 'Товар стоил 2400 рублей. На распродаже цену снизили на 15%. Сколько рублей стал стоить товар?', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-discount-01'), '2040')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-discount-01'), 'Скидка составляет $2400\cdot 0{,}15=360$ рублей, поэтому новая цена равна $2400-360=2040$ рублям.

Можно посчитать сразу: $2400\cdot(1-0{,}15)=2400\cdot 0{,}85=2040$.

**Ответ:** 2040.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-discount-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-discount-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-discount-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-simple-interest-01', 10, 'basic', 'Вкладчик положил в банк 50 000 рублей под 8% годовых. Проценты начисляются один раз в год и не капитализируются. Сколько рублей составит доход за два года?', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-simple-interest-01'), '8000')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-simple-interest-01'), 'При простом проценте доход за каждый год считается от первоначальной суммы.

За один год: $50000\cdot 0{,}08=4000$ рублей.

За два года: $4000\cdot 2=8000$ рублей.

**Ответ:** 8000.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-simple-interest-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-simple-interest-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-simple-interest-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-sequential-change-01', 10, 'advanced', 'Цену товара сначала повысили на 20%, а затем новую цену снизили на 20%. На сколько процентов изменилась первоначальная цена? Если цена уменьшилась, запишите ответ со знаком минус.', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-sequential-change-01'), '-4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-sequential-change-01'), 'Пусть первоначальная цена равна $x$. После повышения на 20% она стала $1{,}2x$.

После снижения на 20% новая цена равна $1{,}2x\cdot 0{,}8=0{,}96x$.

Значит, цена уменьшилась на $4\%$ по сравнению с первоначальной.

**Ответ:** −4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-sequential-change-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-sequential-change-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-sequential-change-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-compound-interest-01', 10, 'advanced', 'Вклад 100 000 рублей размещён под 10% годовых с ежегодной капитализацией. Какая сумма будет на счёте через 3 года?', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-compound-interest-01'), '133100')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-compound-interest-01'), 'При ежегодной капитализации каждый год увеличивает сумму в $1{,}1$ раза:

$$
100000\cdot 1{,}1^3=100000\cdot 1{,}331=133100.
$$

Проверка по годам: 110 000, 121 000, 133 100 рублей.

**Ответ:** 133100.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-compound-interest-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-compound-interest-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-compound-interest-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-mixture-01', 10, 'advanced', 'Смешали 3 кг 20%-го и 7 кг 45%-го растворов кислоты. Найдите концентрацию получившегося раствора в процентах.', 'decimal', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-mixture-01'), '37.5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-mixture-01'), 'Найдём массу кислоты в каждом растворе:

- в первом: $3\cdot 0{,}2=0{,}6$ кг;
- во втором: $7\cdot 0{,}45=3{,}15$ кг.

Общая масса кислоты: $0{,}6+3{,}15=3{,}75$ кг. Общая масса раствора: $3+7=10$ кг.

Концентрация: $3{,}75/10=0{,}375$, то есть $37{,}5\%$.

**Ответ:** 37,5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-mixture-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-mixture-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-mixture-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-three-changes-01', 10, 'expert', 'Цена акции в первый месяц выросла на 25%, во второй месяц упала на 20%, а в третий снова выросла на 10%. На сколько процентов изменилась цена по сравнению с исходной?', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-three-changes-01'), '10')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-three-changes-01'), 'Пусть исходная цена равна $x$. Последовательно умножаем на коэффициенты изменения:

$$
x\cdot 1{,}25\cdot 0{,}8\cdot 1{,}1
= x\cdot 1{,}25\cdot 0{,}88
= x\cdot 1{,}1.
$$

Итоговая цена составляет $110\%$ от исходной, значит, она выросла на $10\%$.

**Ответ:** 10.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-three-changes-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-three-changes-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-three-changes-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-work-pipes-01', 10, 'advanced', 'Первая труба наполняет бассейн за 6 часов, а вторая — за 12 часов. За сколько часов бассейн наполнится, если открыть обе трубы одновременно?', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-work-pipes-01'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-work-pipes-01'), 'За один час первая труба наполняет $\frac16$ бассейна, вторая — $\frac1{12}$. Вместе за час:

$$
\frac16+\frac1{12}=\frac{2}{12}+\frac{1}{12}=\frac{3}{12}=\frac14.
$$

Значит, весь бассейн наполнится за 4 часа.

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-work-pipes-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-work-pipes-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-work-pipes-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-average-speed-01', 10, 'advanced', 'Первую половину пути автомобиль проехал со скоростью 60 км/ч, а вторую — со скоростью 40 км/ч. Найдите среднюю скорость автомобиля на всём пути.', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-average-speed-01'), '48')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-average-speed-01'), 'Пусть половина пути равна $S$. Время на первой половине $\frac{S}{60}$, на второй — $\frac{S}{40}$.

Средняя скорость — это весь путь, делённый на всё время:

$$
v_{\text{ср}}=\frac{2S}{\frac{S}{60}+\frac{S}{40}}
=\frac{2}{\frac{1}{60}+\frac{1}{40}}
=\frac{2}{\frac{2+3}{120}}
=\frac{2\cdot 120}{5}=48.
$$

**Ответ:** 48.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-average-speed-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-average-speed-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-average-speed-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('percent-work-workers-01', 10, 'basic', 'Один рабочий изготавливает 20 деталей в час, а другой — 30 деталей в час. За сколько часов они вместе изготовят 100 деталей?', 'integer', null, 'Авторская тренировочная задача по теме «Проценты»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'percent-work-workers-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'percent-work-workers-01'), 'Вместе рабочие изготавливают $20+30=50$ деталей в час. Тогда 100 деталей они сделают за

$$
\frac{100}{50}=2\ \text{часа}.
$$

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'percent-work-workers-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'percent-work-workers-01'), (select id from public.topics where slug = 'percentages'), true),
  ((select id from public.tasks where slug = 'percent-work-workers-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('planimetry-right-triangle-hypotenuse-01', 1, 'basic', 'В прямоугольном треугольнике катеты равны 9 и 12. Найдите гипотенузу.', 'integer', '/images/tasks/planimetry-right-triangle-hypotenuse.svg', 'Авторская тренировочная задача по теме «Планиметрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'planimetry-right-triangle-hypotenuse-01'), '15')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'planimetry-right-triangle-hypotenuse-01'), 'По теореме Пифагора квадрат гипотенузы равен сумме квадратов катетов:

$$
c^2=9^2+12^2=81+144=225.
$$

Отсюда $c=15$.

**Ответ:** 15.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'planimetry-right-triangle-hypotenuse-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'planimetry-right-triangle-hypotenuse-01'), (select id from public.topics where slug = 'planimetry'), true),
  ((select id from public.tasks where slug = 'planimetry-right-triangle-hypotenuse-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('planimetry-heron-area-01', 1, 'advanced', 'Стороны треугольника равны 13, 14 и 15. Найдите площадь треугольника.', 'integer', '/images/tasks/planimetry-heron-area.svg', 'Авторская тренировочная задача по теме «Планиметрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'planimetry-heron-area-01'), '84')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'planimetry-heron-area-01'), 'Найдём полупериметр:

$$
p=\frac{13+14+15}{2}=21.
$$

По формуле Герона:

$$
S=\sqrt{p(p-a)(p-b)(p-c)}
=\sqrt{21\cdot 8\cdot 7\cdot 6}
=\sqrt{7056}=84.
$$

**Ответ:** 84.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'planimetry-heron-area-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'planimetry-heron-area-01'), (select id from public.topics where slug = 'planimetry'), true),
  ((select id from public.tasks where slug = 'planimetry-heron-area-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('planimetry-inradius-01', 1, 'advanced', 'В прямоугольном треугольнике катеты равны 6 и 8. Найдите радиус вписанной окружности.', 'integer', '/images/tasks/planimetry-inradius.svg', 'Авторская тренировочная задача по теме «Планиметрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'planimetry-inradius-01'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'planimetry-inradius-01'), 'Гипотенуза треугольника равна

$$
c=\sqrt{6^2+8^2}=\sqrt{100}=10.
$$

Для прямоугольного треугольника радиус вписанной окружности вычисляется по формуле

$$
r=\frac{a+b-c}{2}=\frac{6+8-10}{2}=2.
$$

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'planimetry-inradius-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'planimetry-inradius-01'), (select id from public.topics where slug = 'planimetry'), true),
  ((select id from public.tasks where slug = 'planimetry-inradius-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('planimetry-trapezoid-area-01', 1, 'basic', 'Основания трапеции равны 6 и 10, высота равна 4. Найдите площадь трапеции.', 'integer', '/images/tasks/planimetry-trapezoid-area.svg', 'Авторская тренировочная задача по теме «Планиметрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'planimetry-trapezoid-area-01'), '32')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'planimetry-trapezoid-area-01'), 'Площадь трапеции равна произведению полусуммы оснований на высоту:

$$
S=\frac{a+b}{2}\cdot h=\frac{6+10}{2}\cdot 4=8\cdot 4=32.
$$

**Ответ:** 32.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'planimetry-trapezoid-area-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'planimetry-trapezoid-area-01'), (select id from public.topics where slug = 'planimetry'), true),
  ((select id from public.tasks where slug = 'planimetry-trapezoid-area-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('planimetry-chord-angle-01', 17, 'advanced', 'Хорда окружности равна её радиусу. Найдите острый вписанный угол, опирающийся на эту хорду. Ответ дайте в градусах.', 'integer', '/images/tasks/planimetry-chord-angle.svg', 'Авторская тренировочная задача по теме «Планиметрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'planimetry-chord-angle-01'), '30')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'planimetry-chord-angle-01'), 'Пусть $R$ — радиус окружности, а $\alpha$ — центральный угол, опирающийся на данную хорду. Тогда

$$
2R\sin\frac{\alpha}{2}=R,
\qquad
\sin\frac{\alpha}{2}=\frac12.
$$

Значит, $\frac{\alpha}{2}=30^\circ$, то есть центральный угол равен $60^\circ$.

Вписанный угол, опирающийся на ту же дугу, равен половине центрального:

$$
\beta=\frac{60^\circ}{2}=30^\circ.
$$

**Ответ:** 30.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'planimetry-chord-angle-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'planimetry-chord-angle-01'), (select id from public.topics where slug = 'planimetry'), true),
  ((select id from public.tasks where slug = 'planimetry-chord-angle-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('planimetry-circumradius-01', 17, 'advanced', 'В треугольнике $ABC$ угол $C$ равен $90^\circ$, $AC=6$, $BC=8$. Найдите радиус описанной окружности.', 'integer', '/images/tasks/planimetry-circumradius.svg', 'Авторская тренировочная задача по теме «Планиметрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'planimetry-circumradius-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'planimetry-circumradius-01'), 'Сначала найдём гипотенузу по теореме Пифагора:

$$
AB=\sqrt{6^2+8^2}=\sqrt{100}=10.
$$

Центр окружности, описанной около прямоугольного треугольника, лежит на середине гипотенузы, поэтому радиус равен её половине:

$$
R=\frac{AB}{2}=5.
$$

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'planimetry-circumradius-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'planimetry-circumradius-01'), (select id from public.topics where slug = 'planimetry'), true),
  ((select id from public.tasks where slug = 'planimetry-circumradius-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-die-even-01', 4, 'basic', 'Игральный кубик бросают один раз. Найдите вероятность того, что выпадет чётное число очков.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-die-even-01'), '0.5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-die-even-01'), 'Всего равновозможных исходов шесть: $1,2,3,4,5,6$.

Чётные исходы: $2,4,6$ — три благоприятных исхода.

$$
P=\frac{3}{6}=0{,}5.
$$

**Ответ:** 0,5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-die-even-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-die-even-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-die-even-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-lottery-01', 4, 'basic', 'В лотерее 25 билетов, из них 3 выигрышных. Найдите вероятность того, что случайно выбранный билет окажется выигрышным.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-lottery-01'), '0.12')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-lottery-01'), 'По классическому определению вероятности:

$$
P=\frac{\text{число выигрышных билетов}}{\text{общее число билетов}}
=\frac{3}{25}=0{,}12.
$$

**Ответ:** 0,12.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-lottery-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-lottery-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-lottery-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-coins-01', 4, 'basic', 'Монету бросают дважды. Найдите вероятность того, что оба раза выпадет орёл.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-coins-01'), '0.25')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-coins-01'), 'Возможные исходы двух бросков: ОО, ОР, РО, РР — всего 4 равновозможных исхода.

Благоприятный исход только один — ОО. Поэтому

$$
P=\frac{1}{4}=0{,}25.
$$

**Ответ:** 0,25.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-coins-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-coins-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-coins-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-exactly-one-01', 5, 'advanced', 'Стрелок попадает в цель с вероятностью 0,8. Он делает два независимых выстрела. Найдите вероятность того, что он попадёт ровно один раз.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-exactly-one-01'), '0.32')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-exactly-one-01'), 'Ровно одно попадание возможно в двух случаях: попадание при первом выстреле и промах при втором или наоборот.

Вероятность попадания $0{,}8$, промаха $0{,}2$. Так как выстрелы независимы:

$$
P=0{,}8\cdot 0{,}2+0{,}2\cdot 0{,}8=0{,}16+0{,}16=0{,}32.
$$

**Ответ:** 0,32.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-exactly-one-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-exactly-one-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-exactly-one-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-at-least-one-01', 5, 'advanced', 'Прибор состоит из трёх независимо работающих элементов. Вероятность отказа каждого элемента за год равна 0,2. Найдите вероятность того, что за год откажет хотя бы один элемент.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-at-least-one-01'), '0.488')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-at-least-one-01'), 'Перейдём к противоположному событию: за год не откажет ни один элемент.

Вероятность безотказной работы одного элемента равна $1-0{,}2=0{,}8$. Для трёх независимых элементов:

$$
P(\text{ни одного отказа})=0{,}8^3=0{,}512.
$$

Тогда вероятность хотя бы одного отказа:

$$
P=1-0{,}512=0{,}488.
$$

**Ответ:** 0,488.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-at-least-one-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-at-least-one-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-at-least-one-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-total-01', 5, 'expert', 'В первой коробке 3 белых и 2 чёрных шара, во второй — 1 белый и 4 чёрных. Случайно выбирают коробку и из неё достают один шар. Найдите вероятность того, что шар окажется белым.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-total-01'), '0.4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-total-01'), 'Коробки выбираются равновероятно, поэтому вероятность выбрать каждую равна $\frac12$.

Вероятность вынуть белый шар из первой коробки: $\frac35$. Из второй: $\frac15$.

По формуле полной вероятности:

$$
P=\frac12\cdot\frac35+\frac12\cdot\frac15
=\frac{3}{10}+\frac{1}{10}=0{,}4.
$$

**Ответ:** 0,4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-total-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-total-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-total-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-white-balls-01', 4, 'basic', 'В урне 5 белых и 3 чёрных шара. Найдите вероятность того, что случайно выбранный шар окажется белым.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-white-balls-01'), '0.625')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-white-balls-01'), 'Всего в урне $5+3=8$ шаров, из них 5 белых. По классическому определению вероятности:

$$
P=\frac{5}{8}=0{,}625.
$$

**Ответ:** 0,625.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-white-balls-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-white-balls-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-white-balls-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-exam-tickets-01', 4, 'basic', 'На экзамене 40 билетов, из них 8 билетов Сергей не выучил. Найдите вероятность того, что ему попадётся выученный билет.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-exam-tickets-01'), '0.8')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-exam-tickets-01'), 'Сергей выучил $40-8=32$ билета. Вероятность вытянуть выученный билет:

$$
P=\frac{32}{40}=0{,}8.
$$

**Ответ:** 0,8.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-exam-tickets-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-exam-tickets-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-exam-tickets-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-independent-both-01', 5, 'advanced', 'Два стрелка независимо друг от друга стреляют по мишени. Вероятность попадания первого равна 0,7, второго — 0,6. Найдите вероятность того, что оба стрелка попадут в мишень.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-independent-both-01'), '0.42')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-independent-both-01'), 'События независимы, поэтому вероятность их совместного наступления равна произведению вероятностей:

$$
P=0{,}7\cdot 0{,}6=0{,}42.
$$

**Ответ:** 0,42.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-independent-both-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-independent-both-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-independent-both-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('probability-at-least-one-two-01', 5, 'advanced', 'Вероятность того, что хотя бы один из двух независимых приборов выйдет из строя в течение года, равна 0,51. Вероятность выхода из строя первого прибора равна 0,3. Найдите вероятность выхода из строя второго прибора.', 'decimal', null, 'Авторская тренировочная задача по теме «Вероятность»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'probability-at-least-one-two-01'), '0.3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'probability-at-least-one-two-01'), 'Пусть $p$ — искомая вероятность. Событие «хотя бы один прибор выйдет из строя» противоположно событию «оба прибора исправны»:

$$
1-(1-0{,}3)(1-p)=0{,}51.
$$

Тогда

$$
0{,}7(1-p)=0{,}49,\qquad 1-p=0{,}7,\qquad p=0{,}3.
$$

**Ответ:** 0,3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'probability-at-least-one-two-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'probability-at-least-one-two-01'), (select id from public.topics where slug = 'probability'), true),
  ((select id from public.tasks where slug = 'probability-at-least-one-two-01'), (select id from public.topics where slug = 'probability-statistics'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('stereometry-cube-volume-01', 3, 'basic', 'Ребро куба равно 3. Найдите объём куба.', 'integer', '/images/tasks/stereometry-cube.svg', 'Авторская тренировочная задача по теме «Стереометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'stereometry-cube-volume-01'), '27')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'stereometry-cube-volume-01'), 'Объём куба равен кубу длины ребра:

$$
V=a^3=3^3=27.
$$

**Ответ:** 27.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'stereometry-cube-volume-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'stereometry-cube-volume-01'), (select id from public.topics where slug = 'stereometry'), true),
  ((select id from public.tasks where slug = 'stereometry-cube-volume-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('stereometry-box-volume-01', 3, 'basic', 'Измерения прямоугольного параллелепипеда равны 2, 3 и 4. Найдите его объём.', 'integer', '/images/tasks/stereometry-box.svg', 'Авторская тренировочная задача по теме «Стереометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'stereometry-box-volume-01'), '24')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'stereometry-box-volume-01'), 'Объём прямоугольного параллелепипеда равен произведению трёх измерений:

$$
V=abc=2\cdot 3\cdot 4=24.
$$

**Ответ:** 24.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'stereometry-box-volume-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'stereometry-box-volume-01'), (select id from public.topics where slug = 'stereometry'), true),
  ((select id from public.tasks where slug = 'stereometry-box-volume-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('stereometry-cylinder-volume-01', 3, 'advanced', 'Радиус основания цилиндра равен 2, высота равна 5. Найдите объём цилиндра, делённый на $\pi$.', 'integer', '/images/tasks/stereometry-cylinder.svg', 'Авторская тренировочная задача по теме «Стереометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'stereometry-cylinder-volume-01'), '20')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'stereometry-cylinder-volume-01'), 'Объём цилиндра вычисляется по формуле $V=\pi R^2h$. Тогда

$$
\frac{V}{\pi}=R^2h=2^2\cdot 5=20.
$$

**Ответ:** 20.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'stereometry-cylinder-volume-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'stereometry-cylinder-volume-01'), (select id from public.topics where slug = 'stereometry'), true),
  ((select id from public.tasks where slug = 'stereometry-cylinder-volume-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('stereometry-pyramid-volume-01', 3, 'advanced', 'В основании пирамиды лежит квадрат со стороной 6. Высота пирамиды равна 5. Найдите объём пирамиды.', 'integer', '/images/tasks/stereometry-pyramid-volume.svg', 'Авторская тренировочная задача по теме «Стереометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'stereometry-pyramid-volume-01'), '60')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'stereometry-pyramid-volume-01'), 'Площадь основания равна $6^2=36$. Объём пирамиды:

$$
V=\frac13 S_{\text{осн}}\cdot h=\frac13\cdot 36\cdot 5=60.
$$

**Ответ:** 60.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'stereometry-pyramid-volume-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'stereometry-pyramid-volume-01'), (select id from public.topics where slug = 'stereometry'), true),
  ((select id from public.tasks where slug = 'stereometry-pyramid-volume-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('stereometry-pyramid-lateral-area-01', 14, 'advanced', 'В правильной четырёхугольной пирамиде сторона основания равна 6, а апофема равна 5. Найдите площадь боковой поверхности пирамиды.', 'integer', '/images/tasks/stereometry-pyramid-apothem.svg', 'Авторская тренировочная задача по теме «Стереометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'stereometry-pyramid-lateral-area-01'), '60')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'stereometry-pyramid-lateral-area-01'), 'Боковая поверхность правильной пирамиды состоит из четырёх равных равнобедренных треугольников. Площадь одного треугольника:

$$
S_1=\frac12\cdot 6\cdot 5=15.
$$

Тогда площадь боковой поверхности:

$$
S_{\text{бок}}=4S_1=4\cdot 15=60.
$$

**Ответ:** 60.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'stereometry-pyramid-lateral-area-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'stereometry-pyramid-lateral-area-01'), (select id from public.topics where slug = 'stereometry'), true),
  ((select id from public.tasks where slug = 'stereometry-pyramid-lateral-area-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('stereometry-prism-lateral-area-01', 14, 'advanced', 'В правильной треугольной призме сторона основания равна 2, а боковое ребро равно 5. Найдите площадь боковой поверхности призмы.', 'integer', '/images/tasks/stereometry-prism.svg', 'Авторская тренировочная задача по теме «Стереометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'stereometry-prism-lateral-area-01'), '30')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'stereometry-prism-lateral-area-01'), 'Боковая поверхность правильной треугольной призмы состоит из трёх равных прямоугольников со сторонами 2 и 5. Площадь одного прямоугольника:

$$
S_1=2\cdot 5=10.
$$

Тогда площадь боковой поверхности:

$$
S_{\text{бок}}=3S_1=3\cdot 10=30.
$$

**Ответ:** 30.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'stereometry-prism-lateral-area-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'stereometry-prism-lateral-area-01'), (select id from public.topics where slug = 'stereometry'), true),
  ((select id from public.tasks where slug = 'stereometry-prism-lateral-area-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-double-angle-01', 7, 'basic', 'Найдите $10\sin 2\alpha$, если $\sin\alpha=0{,}8$ и $\alpha$ — угол первой четверти.', 'decimal', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-double-angle-01'), '9.6')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-double-angle-01'), 'Так как $\alpha$ лежит в первой четверти, $\cos\alpha>0$.

$$
\cos\alpha=\sqrt{1-0{,}8^2}=\sqrt{0{,}36}=0{,}6.
$$

По формуле синуса двойного угла:

$$
\sin 2\alpha=2\sin\alpha\cos\alpha=2\cdot 0{,}8\cdot 0{,}6=0{,}96.
$$

Тогда $10\sin 2\alpha=9{,}6$.

**Ответ:** 9,6.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-double-angle-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-double-angle-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-double-angle-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-tangent-sign-01', 7, 'basic', 'Найдите $12\operatorname{tg}\alpha$, если $\sin\alpha=-\frac{5}{13}$ и $\alpha\in\left(\pi;\frac{3\pi}{2}\right)$.', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-tangent-sign-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-tangent-sign-01'), 'В третьей четверти и синус, и косинус отрицательны, а тангенс положителен.

$$
\cos\alpha=-\sqrt{1-\left(-\frac{5}{13}\right)^2}
=-\sqrt{\frac{144}{169}}=-\frac{12}{13}.
$$

Тогда

$$
\operatorname{tg}\alpha=\frac{\sin\alpha}{\cos\alpha}
=\frac{-5/13}{-12/13}=\frac{5}{12},
\qquad 12\operatorname{tg}\alpha=5.
$$

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-tangent-sign-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-tangent-sign-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-tangent-sign-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-equation-roots-01', 13, 'advanced', 'Сколько корней имеет уравнение $2\sin^2 x-3\sin x+1=0$ на отрезке $[0;2\pi]$?', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-equation-roots-01'), '3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-equation-roots-01'), 'Сделаем замену $t=\sin x$, где $t\in[-1;1]$:

$$
2t^2-3t+1=0.
$$

Дискриминант $D=9-8=1$, поэтому

$$
t=\frac{3\pm 1}{4},\qquad t_1=1,\quad t_2=\frac12.
$$

На отрезке $[0;2\pi]$:

- $\sin x=1$ даёт $x=\frac{\pi}{2}$;
- $\sin x=\frac12$ даёт $x=\frac{\pi}{6}$ и $x=\frac{5\pi}{6}$.

Всего три корня.

**Ответ:** 3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-equation-roots-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-equation-roots-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-equation-roots-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-equation-roots-02', 13, 'advanced', 'Сколько корней имеет уравнение $2\cos^2 x+5\sin x-4=0$ на отрезке $[0;2\pi]$?', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-equation-roots-02'), '2')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-equation-roots-02'), 'Используем основное тригонометрическое тождество $\cos^2 x=1-\sin^2 x$:

$$
2(1-\sin^2 x)+5\sin x-4=0.
$$

Пусть $t=\sin x$. Тогда

$$
-2t^2+5t-2=0
\quad\Longleftrightarrow\quad
2t^2-5t+2=0.
$$

Корни: $t=\frac{5\pm 3}{4}$, то есть $t=2$ или $t=\frac12$. Значение $2$ не подходит, так как $|\sin x|\le 1$.

Уравнение $\sin x=\frac12$ на $[0;2\pi]$ имеет два корня: $\frac{\pi}{6}$ и $\frac{5\pi}{6}$.

**Ответ:** 2.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-equation-roots-02');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-equation-roots-02'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-equation-roots-02'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-amplitude-max-01', 12, 'advanced', 'Найдите наибольшее значение функции $y=3\sin x+4\cos x$.', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-amplitude-max-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-amplitude-max-01'), 'Выражение вида $a\sin x+b\cos x$ можно записать как $R\sin(x+\varphi)$, где

$$
R=\sqrt{a^2+b^2}.
$$

В нашем случае $R=\sqrt{3^2+4^2}=5$. Значит, наибольшее значение функции равно $5$.

Можно проверить через неравенство Коши — Буняковского:

$$
(3\sin x+4\cos x)^2\le (3^2+4^2)(\sin^2 x+\cos^2 x)=25.
$$

Равенство достигается, например, при $\sin x=\frac35$, $\cos x=\frac45$.

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-amplitude-max-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-amplitude-max-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-amplitude-max-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-double-angle-02', 7, 'expert', 'Найдите $16\sin^2 x$, если $\cos 2x=0{,}5$.', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-double-angle-02'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-double-angle-02'), 'Из формулы косинуса двойного угла $\cos 2x=1-2\sin^2 x$ выразим:

$$
\sin^2 x=\frac{1-\cos 2x}{2}=\frac{1-0{,}5}{2}=0{,}25.
$$

Тогда $16\sin^2 x=16\cdot 0{,}25=4$.

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-double-angle-02');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-double-angle-02'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-double-angle-02'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-cos-double-01', 7, 'basic', 'Найдите $\cos 2\alpha$, если $\sin\alpha=0{,}6$.', 'decimal', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-cos-double-01'), '0.28')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-cos-double-01'), 'Используем формулу косинуса двойного угла $\cos 2\alpha=1-2\sin^2\alpha$:

$$
\cos 2\alpha=1-2\cdot 0{,}6^2=1-2\cdot 0{,}36=1-0{,}72=0{,}28.
$$

**Ответ:** 0,28.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-cos-double-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-cos-double-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-cos-double-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-expression-value-01', 7, 'basic', 'Найдите значение выражения $\dfrac{4\sin 30^\circ}{\cos 60^\circ}$.', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-expression-value-01'), '4')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-expression-value-01'), 'Известно, что $\sin 30^\circ=\frac12$ и $\cos 60^\circ=\frac12$. Поэтому

$$
\frac{4\sin 30^\circ}{\cos 60^\circ}
=\frac{4\cdot\frac12}{\frac12}=4.
$$

**Ответ:** 4.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-expression-value-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-expression-value-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-expression-value-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-log-expression-01', 7, 'basic', 'Найдите значение выражения $\log_3 54-\log_3 2$.', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-log-expression-01'), '3')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-log-expression-01'), 'Разность логарифмов с одинаковым основанием равна логарифму частного:

$$
\log_3 54-\log_3 2=\log_3\frac{54}{2}=\log_3 27=3.
$$

**Ответ:** 3.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-log-expression-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-log-expression-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-log-expression-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('trig-log-power-01', 7, 'advanced', 'Найдите значение выражения $5^{2+\log_5 3}$.', 'integer', null, 'Авторская тренировочная задача по теме «Тригонометрия»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'trig-log-power-01'), '75')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'trig-log-power-01'), 'Используем свойства степеней и основное логарифмическое тождество $5^{\log_5 3}=3$:

$$
5^{2+\log_5 3}=5^2\cdot 5^{\log_5 3}=25\cdot 3=75.
$$

**Ответ:** 75.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'trig-log-power-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'trig-log-power-01'), (select id from public.topics where slug = 'trigonometry'), true),
  ((select id from public.tasks where slug = 'trig-log-power-01'), (select id from public.topics where slug = 'algebra'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('vectors-dot-product-01', 2, 'basic', 'Найдите скалярное произведение векторов $\vec a=(3;-2)$ и $\vec b=(-1;4)$.', 'integer', '/images/tasks/vectors-dot-product.svg', 'Авторская тренировочная задача по теме «Векторы»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'vectors-dot-product-01'), '-11')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'vectors-dot-product-01'), 'Скалярное произведение векторов, заданных координатами, равно сумме произведений одноимённых координат:

$$
\vec a\cdot\vec b=3\cdot(-1)+(-2)\cdot 4=-3-8=-11.
$$

**Ответ:** −11.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'vectors-dot-product-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'vectors-dot-product-01'), (select id from public.topics where slug = 'vectors'), true),
  ((select id from public.tasks where slug = 'vectors-dot-product-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('vectors-dot-product-angle-01', 2, 'basic', 'Найдите скалярное произведение векторов $\vec a$ и $\vec b$, если $|\vec a|=3$, $|\vec b|=4$, а угол между ними равен $60^\circ$.', 'integer', '/images/tasks/vectors-angle.svg', 'Авторская тренировочная задача по теме «Векторы»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'vectors-dot-product-angle-01'), '6')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'vectors-dot-product-angle-01'), 'Скалярное произведение выражается через длины векторов и угол между ними:

$$
\vec a\cdot\vec b=|\vec a|\cdot|\vec b|\cdot\cos\varphi
=3\cdot 4\cdot\cos 60^\circ
=12\cdot\frac12=6.
$$

**Ответ:** 6.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'vectors-dot-product-angle-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'vectors-dot-product-angle-01'), (select id from public.topics where slug = 'vectors'), true),
  ((select id from public.tasks where slug = 'vectors-dot-product-angle-01'), (select id from public.topics where slug = 'geometry'), false);

insert into public.tasks (slug, task_number, difficulty, statement_md, answer_type, image_url, source, is_published)
values ('vectors-length-01', 2, 'basic', 'Найдите длину вектора $\vec a=(3;4)$.', 'integer', '/images/tasks/vectors-length.svg', 'Авторская тренировочная задача по теме «Векторы»', true)
on conflict (slug) do update set
  task_number = excluded.task_number,
  difficulty = excluded.difficulty,
  statement_md = excluded.statement_md,
  answer_type = excluded.answer_type,
  image_url = excluded.image_url,
  source = excluded.source,
  is_published = excluded.is_published;

insert into public.task_answers (task_id, correct_answer)
values ((select id from public.tasks where slug = 'vectors-length-01'), '5')
on conflict (task_id) do update set correct_answer = excluded.correct_answer;

insert into public.task_solutions (task_id, solution_md)
values ((select id from public.tasks where slug = 'vectors-length-01'), 'Длина вектора с координатами $(x;y)$ равна $\sqrt{x^2+y^2}$:

$$
|\vec a|=\sqrt{3^2+4^2}=\sqrt{9+16}=\sqrt{25}=5.
$$

**Ответ:** 5.')
on conflict (task_id) do update set solution_md = excluded.solution_md;

delete from public.task_topics where task_id = (select id from public.tasks where slug = 'vectors-length-01');
insert into public.task_topics (task_id, topic_id, is_primary) values
  ((select id from public.tasks where slug = 'vectors-length-01'), (select id from public.topics where slug = 'vectors'), true),
  ((select id from public.tasks where slug = 'vectors-length-01'), (select id from public.topics where slug = 'geometry'), false);
