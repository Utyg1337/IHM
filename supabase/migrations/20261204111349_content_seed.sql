-- ВНИМАНИЕ: файл сгенерирован scripts/build-seed.mjs.
-- Правьте content/**, затем выполните npm run content:build.
-- content-hash: 0a612d2a30be875a

-- Темы: сначала родители, затем подтемы.
insert into public.topics (slug, parent_id, title, description, exam_task_numbers, sort_order)
values ('algebra', null, 'Алгебра и начала анализа', 'Выражения, уравнения, функции, производная и текстовые задачи.', array[6, 7, 8, 9, 10, 11, 12, 13]::smallint[], 10)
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
