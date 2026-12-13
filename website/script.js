const LINES = {
  antonov: { label: "Антоновы", color: "#e0c27a" },
  filkov: { label: "Фильковы", color: "#8fbf8a" },
  seleznev: { label: "Селезнёвы", color: "#e0a07a" },
  other: { label: "Другая фамилия", color: "#cbbba4" }
};

function person(spec) {
  return Object.assign({
    father: null,
    mother: null,
    blood: true,
    line: "other",
    surname: "",
    initials: "",
    fullName: "",
    role: "",
    facts: []
  }, spec);
}

const nikifor = person({
  id: "nikifor",
  surname: "Селезнёв",
  initials: "Н. С.",
  fullName: "Селезнёв Никифор Савельевич",
  line: "seleznev",
  role: "Исток линии Селезнёвых, XII поколение",
  facts: [
    "род. 1691, с. Семион — ум. 1777.",
    "Экономический крестьянин. Записан главой семьи в 4-й ревизии 1782 года с указанием возраста и года смерти.",
    "Самый ранний документально подтверждённый предок родословной. В источнике указан как Никифор Савельевич, без фамилии. Фамилия линии — Селезнёв."
  ]
});

const annaTikhonovna = person({
  id: "anna-t",
  surname: "Селезнёва",
  initials: "А. Т.",
  fullName: "Селезнёва Анна Тихоновна",
  line: "seleznev",
  role: "Жена Ивана Никифоровича Селезнёва",
  facts: [
    "род. 1735, с. Семион. В источнике названа старинной жительницей села.",
    "Жена Селезнёва Ивана Никифоровича. Фамилия мужа."
  ]
});

const ivanNikiforovich = person({
  id: "ivan-n",
  surname: "Селезнёв",
  initials: "И. Н.",
  fullName: "Селезнёв Иван Никифорович",
  line: "seleznev",
  role: "Предок по линии Селезнёвых, XI поколение",
  father: nikifor,
  facts: [
    "род. 1734, с. Семион.",
    "Жена — Селезнёва Анна Тихоновна (род. 1735).",
    "Другие дети: Киприан (1758), Фёдор (1760), Прокофий (1762), Фотий (1764–1832), Елена (1772), Анна (1777).",
    "Отец — Селезнёв Никифор Савельевич. Мать в источнике не названа."
  ]
});

const nastasya = person({
  id: "nastasya",
  surname: "Селезнёва",
  initials: "",
  fullName: "Селезнёва Настасья",
  line: "seleznev",
  role: "Жена Ефрема Ивановича Селезнёва",
  facts: [
    "род. 1776.",
    "Жена Селезнёва Ефрема Ивановича. Фамилия мужа. Отчество в источнике не указано."
  ]
});

const efrem = person({
  id: "efrem",
  surname: "Селезнёв",
  initials: "Е. И.",
  fullName: "Селезнёв Ефрем Иванович",
  line: "seleznev",
  role: "Предок по линии Селезнёвых, X поколение",
  father: ivanNikiforovich,
  mother: annaTikhonovna,
  facts: [
    "1770 — 1825, с. Семион.",
    "Жена — Селезнёва Настасья (род. 1776).",
    "Другие дети: Зиновий (1798, отдан в рекруты в 1819 г.), Зот (1808).",
    "Отец — Селезнёв Иван Никифорович. Мать — Селезнёва Анна Тихоновна."
  ]
});

const mariaProkofyevna = person({
  id: "maria-p",
  surname: "Селезнёва",
  initials: "М. П.",
  fullName: "Селезнёва Мария Прокофьевна",
  line: "seleznev",
  role: "Жена Никифора Ефремовича Селезнёва",
  facts: [
    "род. 1804.",
    "Жена Селезнёва Никифора Ефремовича. Фамилия мужа."
  ]
});

const nikiforEfremovich = person({
  id: "nikifor-e",
  surname: "Селезнёв",
  initials: "Н. Е.",
  fullName: "Селезнёв Никифор Ефремович",
  line: "seleznev",
  role: "Предок по линии Селезнёвых, IX поколение",
  father: efrem,
  mother: nastasya,
  facts: [
    "род. 1800, с. Семион.",
    "Жена — Селезнёва Мария Прокофьевна (род. 1804).",
    "Другие дети: Трофим (1827–1899), Ефросинья (1831), Матрёна (1833), Степан (1839), Александра (1843).",
    "Отец — Селезнёв Ефрем Иванович. Мать — Селезнёва Настасья."
  ]
});

const tatyana = person({
  id: "tatyana",
  surname: "Селезнёва",
  initials: "Т. В.",
  fullName: "Селезнёва Татьяна Варфоломеевна",
  line: "seleznev",
  role: "Жена Ефима Никифоровича Селезнёва",
  facts: [
    "1824 — 20.05.1905.",
    "Жена Селезнёва Ефима Никифоровича. Фамилия мужа."
  ]
});

const efim = person({
  id: "efim",
  surname: "Селезнёв",
  initials: "Е. Н.",
  fullName: "Селезнёв Ефим Никифорович",
  line: "seleznev",
  role: "Предок по линии Селезнёвых, VIII поколение",
  father: nikiforEfremovich,
  mother: mariaProkofyevna,
  facts: [
    "род. 1824, с. Семион.",
    "Жена — Селезнёва Татьяна Варфоломеевна (1824 — 20.05.1905).",
    "Другие дети: Иван (1852), Пелагея (1854), Емельян (1856–1916), Наталья (1859).",
    "Отец — Селезнёв Никифор Ефремович. Мать — Селезнёва Мария Прокофьевна."
  ]
});

const annaPetrovna = person({
  id: "anna-p",
  surname: "Селезнёва",
  initials: "А. П.",
  fullName: "Селезнёва Анна Петровна",
  line: "seleznev",
  role: "Жена Евдокима Ефимовича Селезнёва",
  facts: [
    "1853 — 13.09.1916.",
    "Жена Селезнёва Евдокима Ефимовича. Венчались 01.11.1867. Фамилия мужа."
  ]
});

const evdokim = person({
  id: "evdokim",
  surname: "Селезнёв",
  initials: "Е. Е.",
  fullName: "Селезнёв Евдоким Ефимович",
  line: "seleznev",
  role: "Предок по линии Селезнёвых, VII поколение",
  father: efim,
  mother: tatyana,
  facts: [
    "род. 1849, с. Семион.",
    "Жена — Селезнёва Анна Петровна (1853 — 13.09.1916). Венчались 01.11.1867.",
    "Другие дети: Алексей (1874).",
    "Отец — Селезнёв Ефим Никифорович. Мать — Селезнёва Татьяна Варфоломеевна."
  ]
});

const natalyaBurdina = person({
  id: "natalya",
  surname: "Селезнёва",
  initials: "Н. И.",
  fullName: "Селезнёва (Бурдина) Наталья Ивановна",
  role: "Прабабушка по материнской линии",
  facts: [
    "род. 1877, д. Гудово Никитинской волости Пронского уезда.",
    "Жена Селезнёва Михаила Евдокимовича. Венчались 24.01.1896."
  ]
});

const mikhail = person({
  id: "mikhail",
  surname: "Селезнёв",
  initials: "М. Е.",
  fullName: "Селезнёв Михаил Евдокимович",
  line: "seleznev",
  role: "Прадед по материнской линии, VI поколение",
  father: evdokim,
  mother: annaPetrovna,
  facts: [
    "род. 1877, с. Семион. Государственный крестьянин.",
    "Жена — Селезнёва (Бурдина) Наталья Ивановна (род. 1877, д. Гудово Никитинской волости Пронского уезда). Венчались 24.01.1896.",
    "Отец — Селезнёв Евдоким Ефимович. Мать — Селезнёва Анна Петровна."
  ]
});

const khristina = person({
  id: "khristina",
  surname: "Филькова",
  initials: "Х. Н.",
  fullName: "Филькова Христина Никифоровна",
  line: "filkov",
  role: "Жена Филькова Прохора Григорьева",
  facts: [
    "род. 1726.",
    "Жена Филькова Прохора Григорьева, истока ветви Фильковых. Фамилия мужа."
  ]
});

const prokhor = person({
  id: "prokhor",
  surname: "Фильков",
  initials: "П. Г.",
  fullName: "Фильков Прохор Григорьев",
  line: "filkov",
  role: "Исток ветви Фильковых, X поколение",
  facts: [
    "род. 1723, с. Семион.",
    "В ревизии записан как Прохор Григорьев: отдельной фамилии ещё нет. Фамилия линии — Фильков.",
    "Экономический крестьянин, глава семьи по 4-й ревизской сказке 1782 года.",
    "Жена — Филькова Христина Никифоровна (род. 1726).",
    "Другие дети: Минай (1739), Савва (1747), Дарья (1753), Макар (1763)."
  ]
});

const matryona = person({
  id: "matryona",
  surname: "Филькова",
  initials: "М. Е.",
  fullName: "Филькова Матрёна Емельяновна",
  line: "filkov",
  role: "Жена Филиппа Прохоровича Филькова",
  facts: [
    "род. 1753.",
    "Жена Филькова Филиппа Прохоровича. Фамилия мужа."
  ]
});

const filipp = person({
  id: "filipp",
  surname: "Фильков",
  initials: "Ф. П.",
  fullName: "Фильков Филипп Прохорович",
  line: "filkov",
  role: "Предок по линии Фильковых, IX поколение",
  father: prokhor,
  mother: khristina,
  facts: [
    "1755 — 1828, с. Семион.",
    "Жена — Филькова Матрёна Емельяновна (род. 1753).",
    "Другие дети: Климент (1773–1840), Ульяна (1776), Неонила (1779), Домна (1781), Елисей (1790–1813), Яков (1811).",
    "Отец — Фильков Прохор Григорьев. Мать — Филькова Христина Никифоровна."
  ]
});

const lukerya = person({
  id: "lukerya",
  surname: "Филькова",
  initials: "",
  fullName: "Филькова Лукерья",
  line: "filkov",
  role: "Первая жена Венедикта Филипповича, мать Родиона",
  facts: [
    "род. 1804.",
    "Первая жена Филькова Венедикта Филипповича и мать Родиона. Фамилия мужа. Отчество не указано."
  ]
});

const venedikt = person({
  id: "venedikt",
  surname: "Фильков",
  initials: "В. Ф.",
  fullName: "Фильков Венедикт Филиппович",
  line: "filkov",
  role: "Предок по линии Фильковых, VIII поколение",
  father: filipp,
  mother: matryona,
  facts: [
    "род. 1804, с. Семион.",
    "Первая жена — Филькова Лукерья (род. 1804), мать Родиона. Вторая жена — Маланья Герасимовна (род. 1807).",
    "Другие дети: Авдотья, Прасковья, Агафья, Екатерина, Николай, Парфен.",
    "Отец — Фильков Филипп Прохорович. Мать — Филькова Матрёна Емельяновна."
  ]
});

const lyubov = person({
  id: "lyubov",
  surname: "Филькова",
  initials: "Л. Ф.",
  fullName: "Филькова Любовь Федотовна",
  line: "filkov",
  role: "Жена Родиона Венедиктовича Филькова",
  facts: [
    "род. 1822.",
    "Жена Филькова Родиона Венедиктовича. Фамилия мужа."
  ]
});

const rodion = person({
  id: "rodion",
  surname: "Фильков",
  initials: "Р. В.",
  fullName: "Фильков Родион Венедиктович",
  line: "filkov",
  role: "Предок по линии Фильковых, VII поколение",
  father: venedikt,
  mother: lukerya,
  facts: [
    "род. 1822, с. Семион.",
    "Жена — Филькова Любовь Федотовна (род. 1822).",
    "Другие дети: Василий (1843), Авдотья (1848), Максим (1850), Фёдор (1853–1892), Алексей (1863–1944).",
    "Отец — Фильков Венедикт Филиппович. Мать — Филькова Лукерья, его первая жена."
  ]
});

const evdokiaPavlovna = person({
  id: "evdokia-p",
  surname: "Филькова",
  initials: "Е. П.",
  fullName: "Филькова Евдокия Павловна",
  line: "filkov",
  role: "Жена Леонтия Родионовича Филькова",
  facts: [
    "Супруга Филькова Леонтия Родионовича. Фамилия мужа."
  ]
});

const leontiy = person({
  id: "leontiy",
  surname: "Фильков",
  initials: "Л. Р.",
  fullName: "Фильков Леонтий Родионович",
  line: "filkov",
  role: "Прадед по материнской линии, VI поколение",
  father: rodion,
  mother: lyubov,
  facts: [
    "род. 10.06.1860, с. Семион. Билетный бомбардир, государственный крестьянин.",
    "Жена — Филькова Евдокия Павловна.",
    "Другие дети: Ольга (род. 1887, в замужестве Миронова), Евдокия (род. 1895), Мария.",
    "Отец — Фильков Родион Венедиктович. Мать — Филькова Любовь Федотовна."
  ]
});

const elizaveta = person({
  id: "elizaveta",
  surname: "Селезнёва",
  initials: "Е. М.",
  fullName: "Филькова (Селезнёва) Елизавета Михайловна",
  line: "seleznev",
  role: "Бабушка по материнской линии",
  father: mikhail,
  mother: natalyaBurdina,
  facts: [
    "род. 21.08.1905, с. Семион — ум. 1989, с. Семион.",
    "Бабушка Ивана Валентиновича по матери. В замужестве Филькова.",
    "Отец — Селезнёв Михаил Евдокимович. Мать — Селезнёва (Бурдина) Наталья Ивановна.",
    "Восемь родных братьев и сестёр: Татьяна, Анна (Очищалкина), Андрей, Иван, Параскева (Мазурова), Пелагея, Григорий и Пётр."
  ]
});

const ivanFilkov = person({
  id: "ivan-f",
  surname: "Фильков",
  initials: "И. Л.",
  fullName: "Фильков Иван Леонтьевич",
  line: "filkov",
  role: "Дед по материнской линии",
  father: leontiy,
  mother: evdokiaPavlovna,
  facts: [
    "род. 07.11.1897, с. Семион Рязанской губ. — ум. 1978, с. Семион.",
    "Дед Ивана Валентиновича по матери.",
    "С 1931 г. член и заместитель председателя сельхозартели «Степан Разин». Участник Великой Отечественной войны, в РККА в 1942–1944 гг.",
    "Историческая справка. К началу войны ему было почти 44 года. Три дочери — Вера, Ольга и Зинаида — остались в селе и работали в колхозе: кормили фронт, посылали картошку, хлеб, овощи и фрукты. Зинаиде Ивановне было 8 лет. Среди дочерей — Ольга, прабабушка Ванина Даниила Андреевича.",
    "Награждён медалью «За отвагу» за личный подвиг. В апреле проложил связь по дну реки Одер под обстрелом: части стояли по разным берегам, и без связи нельзя было наступать одновременно. Связь заработала, наступление пошло с двух сторон и продолжилось до Берлина.",
    "Был ранен и лежал в госпитале. Спустя месяц вернулся в строй и дошёл до Берлина. По семейному рассказу война для него закончилась в Берлине; в архивной карточке указаны 1942–1944 гг.",
    "Жена — Филькова (Селезнёва) Елизавета Михайловна.",
    "Отец — Фильков Леонтий Родионович. Мать — Филькова Евдокия Павловна."
  ]
});

const ivanAntonovich = person({
  id: "ivan-a",
  surname: "Антонов",
  initials: "И. А.",
  fullName: "Антонов Иван Антонович",
  line: "antonov",
  role: "Дед по отцовской линии",
  facts: [
    "1885 — 1958, д. Меленки Солнечногорской вол. Клинского уезда Московской губ.",
    "Дед Ивана Валентиновича по отцу. Крестьянин, православного вероисповедания.",
    "Жена — Антонова Евдокия Семёновна (род. 1883, д. Меленки).",
    "Дети: Екатерина Ивановна (род. 21.11.1908, д. Меленки; крещена 22.11.1908 в Успенской церкви с. Обухово; ЦГАМО, ф. 24535, оп. 1, д. 84, л. 176 об., 177), Сергей Иванович (1914–1977) и Валентин Иванович (26.11.1925 — 2005).",
    "Екатерина в первом браке — жена Василия Васильевича Иванова (похоронен в 1934 г. в Москве на Донском либо Даниловском кладбище), во втором — жена Сергея Румянцева.",
    "Дочь Екатерины и Василия — Марченко (Иванова, Аверкина) Элионора Васильевна (01.01.1932 — 10.03.2026), двоюродная сестра Ивана Валентиновича. Первый муж Аверкин, брак расторгнут, вернула девичью фамилию. Второй муж — Марченко Валентин Петрович (1932–1993, похоронен в Москве на Кузьминском кладбище, брак расторгнут). Похоронена в семейной ограде с дедом Иваном Антоновичем и дядей Сергеем Ивановичем.",
    "Дочь Элионоры — Марченко Наталия Валентиновна (род. 04.12.1958), троюродная сестра Марии и Михаила Антоновых. Единокровный брат Наталии — Марченко Пётр Валентинович (1965 г.р.), сын Валентина Петровича от второго брака с Ольгой Ефимовной.",
    "От второго брака Екатерины с Сергеем Румянцевым: Румянцева Ольга Сергеевна (род. 03.03.1940, дата уточняется) и Румянцев Александр Сергеевич (30.01.1946 — ок. 2008, год смерти уточняется; похоронен в Москве на Ваганьковском кладбище).",
    "Сергей Иванович похоронен в семейной ограде с отцом. Предположительная супруга — Антонова Л. К. (1923–1979)."
  ]
});

const evdokiaSemyonovna = person({
  id: "evdokia-s",
  surname: "Антонова",
  initials: "Е. С.",
  fullName: "Антонова Евдокия Семёновна",
  line: "antonov",
  role: "Бабушка по отцовской линии",
  facts: [
    "род. 1883, д. Меленки.",
    "Бабушка Ивана Валентиновича по отцу, законная жена Ивана Антоновича.",
    "Девичья фамилия не указана."
  ]
});

const olga = person({
  id: "olga",
  surname: "Антонова",
  initials: "О. И.",
  fullName: "Антонова (Филькова) Ольга Ивановна",
  line: "filkov",
  role: "Мать Ивана Валентиновича",
  father: ivanFilkov,
  mother: elizaveta,
  facts: [
    "06.11.1928, с. Семион Рязанской обл. — 17.09.2021, г. Москва.",
    "Мать Ивана Валентиновича. В замужестве Антонова.",
    "Отец — Фильков Иван Леонтьевич. Мать — Филькова (Селезнёва) Елизавета Михайловна.",
    "Родные сёстры: Филькова Вера Ивановна (род. 09.11.1927; училась в Незнановской средней школе в 1943–1944 гг., выбыла из села в 1945 г.) и Филькова Зинаида Ивановна (род. 11.09.1932, выбыла в 1950 г.).",
    "Дочь — Ванина (Антонова) Татьяна Ивановна, сестра Ивана Валентиновича. Через неё Ольга — прабабушка Ванина Даниила Андреевича."
  ]
});

const valentin = person({
  id: "valentin",
  surname: "Антонов",
  initials: "В. И.",
  fullName: "Антонов Валентин Иванович",
  line: "antonov",
  role: "Отец Ивана Валентиновича",
  father: ivanAntonovich,
  mother: evdokiaSemyonovna,
  facts: [
    "26.11.1925, д. Меленки Солнечногорской вол. Клинского уезда Московской губ. — 2005. День, месяц и место смерти не указаны.",
    "Запись о рождении № 383 от 27.11.1925. Архивный отдел г.о. Солнечногорск, ф. 132, оп. 1, д. 303, л. 382.",
    "Отец Ивана Валентиновича.",
    "Отец — Антонов Иван Антонович (1885–1958). Мать — Антонова Евдокия Семёновна (род. 1883).",
    "Старшая сестра — Антонова Екатерина Ивановна (род. 21.11.1908). Старший брат — Антонов Сергей Иванович (1914–1977). Их семьи описаны в карточке деда.",
    "Дочь — Ванина (Антонова) Татьяна Ивановна, сестра Ивана Валентиновича."
  ]
});

const ivan = person({
  id: "ivan",
  surname: "Антонов",
  initials: "И. В.",
  fullName: "Антонов Иван Валентинович",
  line: "antonov",
  role: "Главный герой родословной",
  father: valentin,
  mother: olga,
  facts: [
    "род. 14.12.1953, г. Москва. Книга посвящена ему ко дню рождения 14 декабря.",
    "Отец — Антонов Валентин Иванович (26.11.1925, д. Меленки — 2005). Мать — Антонова (Филькова) Ольга Ивановна (06.11.1928, с. Семион — 17.09.2021, г. Москва).",
    "Сестра — Ванина (Антонова) Татьяна Ивановна.",
    "Первый брак — Антонова (Анисимова) Марина Александровна (род. 01.06.1957, г. Пермь). Дочь — Антонова Мария Ивановна (род. 14.10.1978, г. Москва).",
    "Второй брак — Антонова (Дмитриева) Тамара Александровна (род. 03.09.1958). Сын — Антонов Михаил Иванович (род. 21.12.1987, г. Москва), единокровный брат Марии.",
    "Супруг Марии — Волгин Михаил Сергеевич (род. 03.06.1984, г. Саратов).",
    "Внуки: Антонов Тихомир Дмитриевич (род. 17.01.2008, г. Москва; отец — Дмитрий), Антонова Рада Дмитриевна и Антонова Мира Дмитриевна (обе род. 05.05.2010, г. Москва), сёстры-близнецы. Мать всех троих — Мария Ивановна."
  ]
});

const marinaP = person({
  id: "marina",
  surname: "Антонова",
  initials: "М. А.",
  fullName: "Антонова (Анисимова) Марина Александровна",
  line: "other",
  blood: false,
  role: "Первая жена Ивана Валентиновича",
  facts: [
    "род. 01.06.1957, г. Пермь.",
    "Первый брак Ивана Валентиновича.",
    "Дочь — Антонова Мария Ивановна (род. 14.10.1978, г. Москва)."
  ]
});

const tamaraP = person({
  id: "tamara",
  surname: "Антонова",
  initials: "Т. А.",
  fullName: "Антонова (Дмитриева) Тамара Александровна",
  line: "other",
  blood: false,
  role: "Вторая жена Ивана Валентиновича",
  facts: [
    "род. 03.09.1958.",
    "Второй брак Ивана Валентиновича. В замужестве Антонова.",
    "Сын — Антонов Михаил Иванович (род. 21.12.1987, г. Москва)."
  ]
});

const volginP = person({
  id: "volgin",
  surname: "Волгин",
  initials: "М. С.",
  fullName: "Волгин Михаил Сергеевич",
  line: "other",
  blood: false,
  role: "Супруг Марии Ивановны",
  facts: [
    "род. 03.06.1984, г. Саратов.",
    "Супруг Антоновой Марии Ивановны."
  ]
});

const mariaP = person({
  id: "maria",
  surname: "Антонова",
  initials: "М. И.",
  fullName: "Антонова Мария Ивановна",
  line: "antonov",
  role: "Дочь от первого брака",
  facts: [
    "род. 14.10.1978, г. Москва.",
    "Дочь Ивана Валентиновича и Антоновой (Анисимовой) Марины Александровны.",
    "Супруг — Волгин Михаил Сергеевич (род. 03.06.1984, г. Саратов).",
    "Мать Тихомира, Рады и Миры. Отец этих детей в источнике назван Дмитрием."
  ]
});

const mikhailP = person({
  id: "mikhail-son",
  surname: "Антонов",
  initials: "М. И.",
  fullName: "Антонов Михаил Иванович",
  line: "antonov",
  role: "Сын от второго брака",
  facts: [
    "род. 21.12.1987, г. Москва.",
    "Сын Ивана Валентиновича и Антоновой (Дмитриевой) Тамары Александровны.",
    "Единокровный брат Марии Ивановны."
  ]
});

const tikhomirP = person({
  id: "tikhomir",
  surname: "Антонов",
  initials: "Т. Д.",
  fullName: "Антонов Тихомир Дмитриевич",
  line: "antonov",
  role: "Старший внук",
  facts: [
    "род. 17.01.2008, г. Москва.",
    "Старший внук Ивана Валентиновича.",
    "Мать — Антонова Мария Ивановна, отец — Дмитрий."
  ]
});

const radaP = person({
  id: "rada",
  surname: "Антонова",
  initials: "Р. Д.",
  fullName: "Антонова Рада Дмитриевна",
  line: "antonov",
  role: "Внучка, близнец Миры",
  facts: [
    "род. 05.05.2010, г. Москва.",
    "Внучка Ивана Валентиновича, сестра-близнец Миры.",
    "Мать — Антонова Мария Ивановна, отец — Дмитрий."
  ]
});

const miraP = person({
  id: "mira",
  surname: "Антонова",
  initials: "М. Д.",
  fullName: "Антонова Мира Дмитриевна",
  line: "antonov",
  role: "Внучка, близнец Рады",
  facts: [
    "род. 05.05.2010, г. Москва.",
    "Внучка Ивана Валентиновича, сестра-близнец Рады.",
    "Мать — Антонова Мария Ивановна, отец — Дмитрий."
  ]
});

const tatyanaV = person({
  id: "tatyana-v",
  surname: "Ванина",
  initials: "Т. И.",
  fullName: "Ванина (Антонова) Татьяна Ивановна",
  line: "antonov",
  role: "Сестра Ивана Валентиновича",
  father: valentin,
  mother: olga,
  facts: [
    "Сестра Антонова Ивана Валентиновича.",
    "Отец — Антонов Валентин Иванович (26.11.1925 — 2005). Мать — Антонова (Филькова) Ольга Ивановна.",
    "В замужестве Ванина. Имя мужа не названо.",
    "Сыновья: Ванин Андрей и Ванин Александр."
  ]
});

const andreyV = person({
  id: "andrey-v",
  surname: "Ванин",
  initials: "А.",
  fullName: "Ванин Андрей",
  line: "antonov",
  role: "Сын Татьяны Ивановны",
  mother: tatyanaV,
  facts: [
    "Сын Ваниной (Антоновой) Татьяны Ивановны.",
    "Жена — Ванина Екатерина.",
    "Сын — Ванин Даниил Андреевич (род. 21.05.2009).",
    "Отчество не указано."
  ]
});

const ekaterinaVan = person({
  id: "ekaterina-van",
  surname: "Ванина",
  initials: "Е.",
  fullName: "Ванина Екатерина",
  line: "other",
  blood: false,
  role: "Жена Ванина Андрея",
  facts: [
    "Жена Ванина Андрея.",
    "Сын — Ванин Даниил Андреевич (род. 21.05.2009).",
    "Отчество и девичья фамилия не указаны."
  ]
});

const daniilV = person({
  id: "daniil-v",
  surname: "Ванин",
  initials: "Д. А.",
  fullName: "Ванин Даниил Андреевич",
  line: "antonov",
  role: "Сын Ванина Андрея",
  father: andreyV,
  mother: ekaterinaVan,
  facts: [
    "род. 21.05.2009.",
    "Сын Ванина Андрея и Ваниной Екатерины.",
    "Прабабушка — Антонова (Филькова) Ольга Ивановна. Прапрадед — Фильков Иван Леонтьевич."
  ]
});

const alexanderV = person({
  id: "alexander-v",
  surname: "Ванин",
  initials: "А.",
  fullName: "Ванин Александр",
  line: "antonov",
  role: "Сын Татьяны Ивановны",
  mother: tatyanaV,
  facts: [
    "Сын Ваниной (Антоновой) Татьяны Ивановны.",
    "Жена — Ванина Юля.",
    "Отчество не указано. Дети не названы."
  ]
});

const yuliaV = person({
  id: "yulia-v",
  surname: "Ванина",
  initials: "Ю.",
  fullName: "Ванина Юля",
  line: "other",
  blood: false,
  role: "Жена Ванина Александра",
  facts: [
    "Жена Ванина Александра.",
    "Отчество и девичья фамилия не указаны."
  ]
});

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
function yearsOf(born, died) {
  if (born && died) return `${born} — ${died}`;
  if (born) return `род. ${born}`;
  if (died) return `ум. ${died}`;
  return "";
}

function face(title, given, born, died, place) {
  return {
    title,
    given,
    years: yearsOf(born, died),
    place: place || "",
    fullName: given ? `${title} ${given}` : title
  };
}

const FACE = {
  nikifor: face("Селезнёв", "Никифор Савельевич", "1691", "1777", "с. Семион"),
  "anna-t": face("Селезнёва", "Анна Тихоновна", "1735", "", "с. Семион"),
  "ivan-n": face("Селезнёв", "Иван Никифорович", "1734", "", "с. Семион"),
  nastasya: face("Селезнёва", "Настасья", "1776", "", ""),
  efrem: face("Селезнёв", "Ефрем Иванович", "1770", "1825", "с. Семион"),
  "maria-p": face("Селезнёва", "Мария Прокофьевна", "1804", "", ""),
  "nikifor-e": face("Селезнёв", "Никифор Ефремович", "1800", "", "с. Семион"),
  tatyana: face("Селезнёва", "Татьяна Варфоломеевна", "1824", "1905", ""),
  efim: face("Селезнёв", "Ефим Никифорович", "1824", "", "с. Семион"),
  "anna-p": face("Селезнёва", "Анна Петровна", "1853", "1916", ""),
  evdokim: face("Селезнёв", "Евдоким Ефимович", "1849", "", "с. Семион"),
  natalya: face("Селезнёва (Бурдина)", "Наталья Ивановна", "1877", "", "д. Гудово"),
  mikhail: face("Селезнёв", "Михаил Евдокимович", "1877", "", "с. Семион"),
  khristina: face("Филькова", "Христина Никифоровна", "1726", "", ""),
  prokhor: face("Фильков", "Прохор Григорьев", "1723", "", "с. Семион"),
  matryona: face("Филькова", "Матрёна Емельяновна", "1753", "", ""),
  filipp: face("Фильков", "Филипп Прохорович", "1755", "1828", "с. Семион"),
  lukerya: face("Филькова", "Лукерья", "1804", "", ""),
  venedikt: face("Фильков", "Венедикт Филиппович", "1804", "", "с. Семион"),
  lyubov: face("Филькова", "Любовь Федотовна", "1822", "", ""),
  rodion: face("Фильков", "Родион Венедиктович", "1822", "", "с. Семион"),
  "evdokia-p": face("Филькова", "Евдокия Павловна", "", "", ""),
  leontiy: face("Фильков", "Леонтий Родионович", "1860", "", "с. Семион"),
  elizaveta: face("Филькова (Селезнёва)", "Елизавета Михайловна", "1905", "1989", "с. Семион"),
  "ivan-f": face("Фильков", "Иван Леонтьевич", "1897", "1978", "с. Семион"),
  "ivan-a": face("Антонов", "Иван Антонович", "1885", "1958", "д. Меленки"),
  "evdokia-s": face("Антонова", "Евдокия Семёновна", "1883", "", "д. Меленки"),
  olga: face("Антонова (Филькова)", "Ольга Ивановна", "1928", "2021", "с. Семион"),
  valentin: face("Антонов", "Валентин Иванович", "1925", "2005", "д. Меленки"),
  "tatyana-v": face("Ванина (Антонова)", "Татьяна Ивановна", "", "", ""),
  "andrey-v": face("Ванин", "Андрей", "", "", ""),
  "ekaterina-van": face("Ванина", "Екатерина", "", "", ""),
  "alexander-v": face("Ванин", "Александр", "", "", ""),
  "yulia-v": face("Ванина", "Юля", "", "", ""),
  "daniil-v": face("Ванин", "Даниил Андреевич", "2009", "", ""),
  ivan: face("Антонов", "Иван Валентинович", "1953", "", "г. Москва"),
  marina: face("Антонова (Анисимова)", "Марина Александровна", "1957", "", "г. Пермь"),
  tamara: face("Антонова (Дмитриева)", "Тамара Александровна", "1958", "", ""),
  volgin: face("Волгин", "Михаил Сергеевич", "1984", "", "г. Саратов"),
  maria: face("Антонова", "Мария Ивановна", "1978", "", "г. Москва"),
  "mikhail-son": face("Антонов", "Михаил Иванович", "1987", "", "г. Москва"),
  tikhomir: face("Антонов", "Тихомир Дмитриевич", "2008", "", "г. Москва"),
  rada: face("Антонова", "Рада Дмитриевна", "2010", "", "г. Москва"),
  mira: face("Антонова", "Мира Дмитриевна", "2010", "", "г. Москва")
};

function bindFaces(people) {
  people.forEach((p) => {
    const card = FACE[p.id];
    p.face = card;
    p.fullName = card.fullName;
  });
}

function faceHtml(card, hero) {
  const years = card.years ? `<p class="face-years">${esc(card.years)}</p>` : "";
  const place = card.place ? `<p class="face-place">${esc(card.place)}</p>` : "";
  return `<div class="face${hero ? " is-hero" : ""}" xmlns="http://www.w3.org/1999/xhtml">
    <p class="face-title">${esc(card.title)}</p>
    ${card.given ? `<p class="face-given">${esc(card.given)}</p>` : ""}
    ${years}
    ${place}
  </div>`;
}

function drawGrove() {
  const svg = document.getElementById("grove");
  const ns = "http://www.w3.org/2000/svg";
  svg.setAttribute("viewBox", "0 0 1000 1400");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function rand() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function branch(rand, x, y, angle, length, depth, width, color) {
    if (depth <= 0 || length < 14) return;
    const sway = (rand() - 0.5) * 0.42;
    const ang = angle + sway;
    const x2 = x + Math.sin(ang) * length;
    const y2 = y - Math.cos(ang) * length;
    const side = (rand() - 0.5) * length * 0.45;
    const cx = (x + x2) / 2 + Math.cos(ang) * side;
    const cy = (y + y2) / 2 + Math.sin(ang) * side;
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", `M${x.toFixed(1)},${y.toFixed(1)} Q${cx.toFixed(1)},${cy.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", color);
    path.setAttribute("stroke-width", Math.max(0.6, width).toFixed(2));
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("stroke-linejoin", "round");
    svg.appendChild(path);

    const spread = 0.34 + rand() * 0.38;
    branch(rand, x2, y2, ang - spread, length * (0.68 + rand() * 0.06), depth - 1, width * 0.72, color);
    branch(rand, x2, y2, ang + spread * (0.8 + rand() * 0.35), length * (0.66 + rand() * 0.07), depth - 1, width * 0.7, color);
    if (depth > 4 && rand() > 0.62) {
      branch(rand, x2, y2, ang + (rand() - 0.5) * 1.5, length * 0.52, depth - 2, width * 0.48, color);
    }
  }

  const trees = [
    { x: 70, y: 1360, angle: 0.42, len: 250, depth: 12, width: 16, color: "#1f6a48", seed: 11 },
    { x: 300, y: 1380, angle: 0.12, len: 280, depth: 12, width: 18, color: "#3d4030", seed: 29 },
    { x: 540, y: 1370, angle: -0.08, len: 300, depth: 13, width: 20, color: "#187a52", seed: 47 },
    { x: 760, y: 1385, angle: -0.22, len: 270, depth: 12, width: 17, color: "#4a4034", seed: 71 },
    { x: 960, y: 1340, angle: -0.48, len: 240, depth: 12, width: 15, color: "#1a6b4e", seed: 93 }
  ];

  trees.forEach((tree) => {
    branch(mulberry32(tree.seed), tree.x, tree.y, tree.angle, tree.len, tree.depth, tree.width, tree.color);
  });

  const lianas = [
    "M40,980 C220,860 380,1040 560,900 C740,760 820,980 990,840",
    "M20,720 C180,640 260,820 470,700 C690,560 780,760 1020,620",
    "M80,500 C240,430 360,590 590,470 C790,360 860,520 1040,400"
  ];
  lianas.forEach((d, i) => {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", i === 1 ? "#5a4632" : "#2f7a56");
    path.setAttribute("stroke-width", i === 1 ? 3.2 : 2.4);
    path.setAttribute("stroke-linecap", "round");
    path.setAttribute("opacity", "0.85");
    svg.appendChild(path);
  });
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[ch]));
}

function renderTree() {
  if (typeof d3 === "undefined") {
    document.getElementById("tree").textContent = "Не удалось загрузить раскладку дерева.";
    return;
  }

  const people = [];
  (function walk(p) {
    if (!p || people.includes(p)) return;
    people.push(p);
    walk(p.father);
    walk(p.mother);
  })(ivan);
  [marinaP, tamaraP, volginP, mariaP, mikhailP, tikhomirP, radaP, miraP, tatyanaV, andreyV, ekaterinaVan, alexanderV, yuliaV, daniilV].forEach((p) => {
    if (!people.includes(p)) people.push(p);
  });
  bindFaces(people);

  const root = d3.hierarchy(ivan, (d) => [d.father, d.mother].filter(Boolean));
  const nodeW = 206;
  const nodeH = 116;
  d3.tree().nodeSize([252, 226]).separation((a, b) => (a.parent === b.parent ? 1.08 : 1.24))(root);

  let minX = Infinity;
  let maxX = -Infinity;
  let maxY = 0;
  root.each((d) => {
    minX = Math.min(minX, d.x);
    maxX = Math.max(maxX, d.x);
    maxY = Math.max(maxY, d.y);
  });

  const heroR = 104;
  const crownRow = 214;
  const padX = 120;
  const padY = crownRow * 3 + nodeH / 2 + 36;
  root.each((d) => {
    d.x = d.x - minX + padX;
    d.y = d.y + padY;
  });

  const place = (data, x, y) => ({ data, x, y, crown: true });
  const ix0 = root.x;
  const iy0 = root.y;
  const span = 236;
  const crown = [
    place(marinaP, ix0 - 272, iy0 - crownRow),
    place(tamaraP, ix0 + 272, iy0 - crownRow),
    place(mariaP, ix0 - 118, iy0 - crownRow * 2),
    place(mikhailP, ix0 + 118, iy0 - crownRow * 2),
    place(volginP, ix0 - 520, iy0 - crownRow * 2),
    place(tikhomirP, ix0 - 118 - span, iy0 - crownRow * 3),
    place(radaP, ix0 - 118, iy0 - crownRow * 3),
    place(miraP, ix0 - 118 + span, iy0 - crownRow * 3),
    place(tatyanaV, ix0 + 898, iy0),
    place(ekaterinaVan, ix0 + 548, iy0 - crownRow * 2),
    place(andreyV, ix0 + 778, iy0 - crownRow * 2),
    place(alexanderV, ix0 + 1018, iy0 - crownRow * 2),
    place(yuliaV, ix0 + 1268, iy0 - crownRow * 2),
    place(daniilV, ix0 + 663, iy0 - crownRow * 3)
  ];

  function bounds() {
    let lo = Infinity;
    let hi = -Infinity;
    let top = Infinity;
    let bottom = -Infinity;
    root.each((d) => {
      const reach = d.data.id === "ivan" ? heroR + 12 : nodeW / 2;
      const vert = d.data.id === "ivan" ? heroR + 12 : nodeH / 2;
      lo = Math.min(lo, d.x - reach);
      hi = Math.max(hi, d.x + reach);
      top = Math.min(top, d.y - vert);
      bottom = Math.max(bottom, d.y + vert);
    });
    crown.forEach((n) => {
      lo = Math.min(lo, n.x - nodeW / 2);
      hi = Math.max(hi, n.x + nodeW / 2);
      top = Math.min(top, n.y - nodeH / 2);
      bottom = Math.max(bottom, n.y + nodeH / 2);
    });
    return { lo, hi, top, bottom };
  }

  let box = bounds();
  const shiftX = Math.max(0, 32 - box.lo);
  const shiftY = Math.max(0, 28 - box.top);
  if (shiftX || shiftY) {
    root.each((d) => {
      d.x += shiftX;
      d.y += shiftY;
    });
    crown.forEach((n) => {
      n.x += shiftX;
      n.y += shiftY;
    });
    box = bounds();
  }

  const width = box.hi + 32;
  const height = box.bottom + 32;

  const svg = d3.select("#tree").append("svg")
    .attr("width", width)
    .attr("height", height)
    .attr("viewBox", `0 0 ${width} ${height}`)
    .attr("role", "img")
    .attr("aria-label", "Родословное дерево: в центре Иван Валентинович, сверху потомки, снизу предки");

  const reachY = (d) => (d.data.id === "ivan" ? heroR + 9 : nodeH / 2);
  const linkGeom = (d) => {
    const x0 = d.source.x;
    const y0 = d.source.y + reachY(d.source);
    const x1 = d.target.x;
    const y1 = d.target.y - reachY(d.target);
    const mid = (y0 + y1) / 2;
    const bend = Math.max(-26, Math.min(26, (x1 - x0) * 0.18));
    const c1x = x0 + bend;
    const c2x = x1 - bend;
    const u = 0.5;
    const t = 0.5;
    return {
      d: `M${x0},${y0} C${c1x},${mid} ${c2x},${mid} ${x1},${y1}`,
      x: u * u * u * x0 + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t * t * t * x1,
      y: u * u * u * y0 + 3 * u * u * t * mid + 3 * u * t * t * mid + t * t * t * y1
    };
  };
  const link = (d) => linkGeom(d).d;

  const shoot = (x0, y0, x1, y1) => {
    const mid = (y0 + y1) / 2;
    const bend = Math.max(-30, Math.min(30, (x1 - x0) * 0.2));
    return `M${x0},${y0} C${x0 + bend},${mid} ${x1 - bend},${mid} ${x1},${y1}`;
  };

  const byId = Object.fromEntries(crown.map((n) => [n.data.id, n]));
  const ivanX = root.x;
  const ivanY = root.y;
  const gold = LINES.antonov.color;
  const clay = LINES.other.color;
  const leftJoint = { x: ivanX - 46, y: byId.marina.y };
  const rightJoint = { x: ivanX + 46, y: byId.tamara.y };
  const mariaN = byId.maria;
  const volginN = byId.volgin;
  const stemY = mariaN.y - nodeH / 2 - 28;
  const side = Math.sign(volginN.x - mariaN.x) || -1;
  const sideX0 = mariaN.x + side * (nodeW / 2);
  const sideX1 = volginN.x - side * (nodeW / 2);
  const shoots = [];
  const genMarks = [];
  function addShoot(x0, y0, x1, y1, color, w, dash, gen) {
    shoots.push({ d: shoot(x0, y0, x1, y1), color, w, dash });
    if (gen) genMarks.push({ x: (x0 + x1) / 2, y: (y0 + y1) / 2, gen });
  }
  addShoot(ivanX - 8, ivanY - heroR - 6, leftJoint.x, leftJoint.y, gold, 2.6, false, 0);
  addShoot(leftJoint.x, leftJoint.y, byId.marina.x + nodeW / 2, byId.marina.y, clay, 1.6, true, 3);
  addShoot(leftJoint.x, leftJoint.y, mariaN.x, mariaN.y + nodeH / 2, gold, 2.3, false, 2);
  addShoot(ivanX + 8, ivanY - heroR - 6, rightJoint.x, rightJoint.y, gold, 2.6, false, 0);
  addShoot(rightJoint.x, rightJoint.y, byId.tamara.x - nodeW / 2, byId.tamara.y, clay, 1.6, true, 3);
  addShoot(rightJoint.x, rightJoint.y, byId["mikhail-son"].x, byId["mikhail-son"].y + nodeH / 2, gold, 2.3, false, 2);
  shoots.push({
    d: `M${sideX0},${mariaN.y} Q${(sideX0 + sideX1) / 2},${mariaN.y - 18} ${sideX1},${volginN.y}`,
    color: clay,
    w: 1.5,
    dash: true
  });
  genMarks.push({ x: (sideX0 + sideX1) / 2, y: mariaN.y - 12, gen: 2 });
  shoots.push({ d: `M${mariaN.x},${mariaN.y - nodeH / 2} L${mariaN.x},${stemY}`, color: gold, w: 2.2 });
  ["tikhomir", "rada", "mira"].forEach((id) => {
    const child = byId[id];
    addShoot(mariaN.x, stemY, child.x, child.y + nodeH / 2, gold, 1.8, false, 1);
  });

  const tatyanaN = byId["tatyana-v"];
  const andreyN = byId["andrey-v"];
  const ekaterinaN = byId["ekaterina-van"];
  const alexanderN = byId["alexander-v"];
  const yuliaN = byId["yulia-v"];
  const daniilN = byId["daniil-v"];
  const valentinN = root.descendants().find((d) => d.data.id === "valentin");
  const olgaN = root.descendants().find((d) => d.data.id === "olga");
  addShoot(valentinN.x, valentinN.y - nodeH / 2, tatyanaN.x, tatyanaN.y + nodeH / 2, gold, 1.8, false, 3);
  addShoot(olgaN.x, olgaN.y - nodeH / 2, tatyanaN.x, tatyanaN.y + nodeH / 2, gold, 1.8, false, 3);
  addShoot(tatyanaN.x - 24, tatyanaN.y - nodeH / 2, andreyN.x, andreyN.y + nodeH / 2, gold, 2, false, 2);
  addShoot(tatyanaN.x + 24, tatyanaN.y - nodeH / 2, alexanderN.x, alexanderN.y + nodeH / 2, gold, 2, false, 2);
  function marry(left, right) {
    const x0 = left.x + nodeW / 2;
    const x1 = right.x - nodeW / 2;
    const y = left.y;
    shoots.push({
      d: `M${x0},${y} Q${(x0 + x1) / 2},${y - 16} ${x1},${y}`,
      color: clay,
      w: 1.5,
      dash: true
    });
    genMarks.push({ x: (x0 + x1) / 2, y: y - 10, gen: 2 });
  }
  marry(ekaterinaN, andreyN);
  marry(alexanderN, yuliaN);
  const daniilStemX = (andreyN.x + ekaterinaN.x) / 2;
  const daniilStemY = andreyN.y - nodeH / 2 - 28;
  shoots.push({ d: `M${daniilStemX},${andreyN.y - nodeH / 2} L${daniilStemX},${daniilStemY}`, color: gold, w: 1.8 });
  addShoot(daniilStemX, daniilStemY, daniilN.x, daniilN.y + nodeH / 2, gold, 1.8, false, 1);
  root.links().forEach((d) => {
    const geom = linkGeom(d);
    genMarks.push({ x: geom.x, y: geom.y, gen: d.target.depth + 3 });
  });

  svg.append("g")
    .selectAll("path")
    .data(root.links())
    .join("path")
    .attr("class", "link-shadow")
    .attr("d", link)
    .attr("stroke-width", 5);

  svg.append("g")
    .selectAll("path")
    .data(root.links())
    .join("path")
    .attr("class", "link")
    .attr("d", link)
    .attr("stroke", (d) => LINES[d.target.data.line].color)
    .attr("stroke-width", (d) => (d.target.depth < 3 ? 2.4 : 1.6))
    .attr("stroke-dasharray", (d) => (d.target.data.blood ? null : "4 4"));

  const crownDraw = svg.append("g");
  shoots.forEach((branch) => {
    crownDraw.append("path")
      .attr("class", "link-shadow")
      .attr("d", branch.d)
      .attr("stroke-width", branch.w + 3);
    crownDraw.append("path")
      .attr("class", "link")
      .attr("d", branch.d)
      .attr("stroke", branch.color)
      .attr("stroke-width", branch.w)
      .attr("stroke-dasharray", branch.dash ? "4 4" : null);
  });
  [leftJoint, rightJoint, { x: mariaN.x, y: stemY }, { x: daniilStemX, y: daniilStemY }].forEach((joint) => {
    crownDraw.append("circle")
      .attr("cx", joint.x)
      .attr("cy", joint.y)
      .attr("r", 3.4)
      .attr("fill", gold)
      .attr("stroke", "#140e09")
      .attr("stroke-width", 1);
  });

  const g = svg.append("g")
    .selectAll("g")
    .data(root.descendants().concat(crown))
    .join("g")
    .attr("class", (d) => {
      if (d.data.id === "ivan") return "node is-hero";
      if (d.crown && d.data.blood) return "node is-crown";
      return "node";
    })
    .attr("transform", (d) => `translate(${d.x},${d.y})`)
    .attr("tabindex", 0)
    .attr("role", "button")
    .attr("aria-label", (d) => `${d.data.face.fullName}. ${d.data.face.years}. ${d.data.face.place}. ${d.data.role}`);

  g.filter((d) => d.data.id !== "ivan")
    .append("rect")
    .attr("x", -nodeW / 2)
    .attr("y", -nodeH / 2)
    .attr("width", nodeW)
    .attr("height", nodeH)
    .attr("rx", 12)
    .attr("stroke", (d) => LINES[d.data.line].color)
    .attr("stroke-dasharray", (d) => (d.data.blood ? null : "4 3"));

  const hero = g.filter((d) => d.data.id === "ivan");
  hero.append("circle").attr("class", "ring").attr("r", heroR + 9);
  hero.append("circle").attr("class", "disc").attr("r", heroR);

  g.filter((d) => d.data.id !== "ivan")
    .append("foreignObject")
    .attr("x", -nodeW / 2)
    .attr("y", -nodeH / 2)
    .attr("width", nodeW)
    .attr("height", nodeH)
    .attr("pointer-events", "none")
    .html((d) => faceHtml(d.data.face, false));

  hero.append("foreignObject")
    .attr("x", -86)
    .attr("y", -54)
    .attr("width", 172)
    .attr("height", 112)
    .attr("pointer-events", "none")
    .html((d) => faceHtml(d.data.face, true));

  const marks = svg.append("g").attr("class", "gen-marks");
  genMarks.forEach((mark) => {
    const label = ROMAN[mark.gen];
    if (!label) return;
    const w = Math.max(30, label.length * 8 + 16);
    const badge = marks.append("g")
      .attr("transform", `translate(${mark.x},${mark.y})`)
      .attr("pointer-events", "none");
    badge.append("title").text(`Поколение ${label}`);
    badge.append("rect")
      .attr("x", -w / 2)
      .attr("y", -11)
      .attr("width", w)
      .attr("height", 22)
      .attr("rx", 11)
      .attr("fill", "#12382c")
      .attr("stroke", "#e0c27a")
      .attr("stroke-width", 1.15);
    badge.append("text")
      .attr("text-anchor", "middle")
      .attr("y", 4)
      .attr("fill", "#f4ecdf")
      .attr("font-size", 11)
      .attr("font-weight", 700)
      .attr("font-family", "Manrope, Segoe UI, sans-serif")
      .text(label);
  });
  svg.node().insertBefore(marks.node(), g.node().parentNode);

  const tooltip = document.getElementById("tooltip");
  tooltip.addEventListener("click", (event) => event.stopPropagation());
  let pinned = null;
  let hideTimer = null;

  function cancelHide() {
    clearTimeout(hideTimer);
  }

  tooltip.addEventListener("pointerenter", cancelHide);

  function placeFloating(x, y) {
    tooltip.classList.remove("is-docked");
    tooltip.hidden = false;
    const margin = 12;
    tooltip.style.maxHeight = `${Math.min(window.innerHeight - margin * 2, 460)}px`;
    tooltip.style.left = "0px";
    tooltip.style.top = "0px";
    const rect = tooltip.getBoundingClientRect();
    let left = x + 18;
    if (left + rect.width > window.innerWidth - margin) {
      left = Math.max(margin, x - rect.width - 18);
    }
    let top = y - 28;
    const maxTop = window.innerHeight - margin - rect.height;
    if (top > maxTop) top = maxTop;
    if (top < margin) top = margin;
    if (left < margin) left = margin;
    tooltip.style.left = `${left}px`;
    tooltip.style.top = `${top}px`;
  }

  function show(data, event, pin) {
    cancelHide();
    const line = LINES[data.line];
    tooltip.innerHTML = `
      <button class="tip-close" type="button" aria-label="Закрыть">×</button>
      <p class="tip-kicker">${esc(line.label)}</p>
      <h2>${esc(data.fullName)}</h2>
      <p class="tip-role">${esc(data.role)}</p>
      <ul class="tip-facts">${data.facts.map((fact) => `<li>${esc(fact)}</li>`).join("")}</ul>
    `;
    tooltip.classList.toggle("is-pinned", pin);
    const narrow = window.matchMedia("(max-width: 720px)").matches;
    if (narrow) {
      tooltip.classList.add("is-docked");
      tooltip.hidden = false;
      tooltip.style.left = "";
      tooltip.style.top = "";
    } else if (event && event.clientX != null) {
      placeFloating(event.clientX, event.clientY);
    } else {
      const rect = event.getBoundingClientRect();
      placeFloating(rect.right, rect.top);
    }
    tooltip.querySelector(".tip-close").addEventListener("click", (clickEvent) => {
      clickEvent.stopPropagation();
      hide(true);
    });
  }

  function hide(force) {
    if (pinned && !force) return;
    pinned = null;
    tooltip.hidden = true;
    tooltip.classList.remove("is-pinned", "is-docked");
    document.querySelectorAll(".node.is-open").forEach((node) => node.classList.remove("is-open"));
  }

  g.on("pointerenter", (event, d) => {
    if (event.pointerType === "touch" || pinned) return;
    show(d.data, event, false);
  });

  g.on("pointerleave", (event) => {
    if (event.pointerType === "touch" || pinned) return;
    if (event.relatedTarget && tooltip.contains(event.relatedTarget)) return;
    cancelHide();
    hideTimer = setTimeout(() => hide(false), 160);
  });

  g.on("click", (event, d) => {
    event.stopPropagation();
    const node = event.currentTarget;
    if (pinned === d.data.id) {
      hide(true);
      return;
    }
    pinned = d.data.id;
    document.querySelectorAll(".node.is-open").forEach((open) => open.classList.remove("is-open"));
    node.classList.add("is-open");
    show(d.data, event, true);
  });

  g.on("keydown", (event, d) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    event.currentTarget.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    show(d.data, event.currentTarget, true);
    pinned = d.data.id;
  });

  document.addEventListener("click", () => hide(true));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") hide(true);
  });

  const scroller = document.getElementById("tree-scroll");
  const frame = document.getElementById("tree-frame");
  const host = document.getElementById("tree");
  const svgNode = svg.node();
  let scale = 1;

  host.style.width = `${width}px`;
  host.style.height = `${height}px`;

  function updatePan() {
    const wide = scroller.scrollWidth - scroller.clientWidth > 12;
    const tall = scroller.scrollHeight - scroller.clientHeight > 12;
    frame.classList.toggle("can-pan", wide || tall);
  }

  function minScale() {
    const availW = Math.max(1, scroller.clientWidth);
    const availH = Math.max(1, scroller.clientHeight);
    return Math.min(1, availW / width, availH / height);
  }

  function lockPoint(pointX, pointY, clientX, clientY) {
    const view = scroller.getBoundingClientRect();
    const originX = clientX - view.left;
    const originY = clientY - view.top;
    const hostW = host.offsetWidth;
    const hostH = host.offsetHeight;
    let scrollLeft = pointX - originX;
    let scrollTop = pointY - originY;
    let marginLeft = 0;
    let marginTop = 0;
    if (scrollLeft < 0) {
      marginLeft = -scrollLeft;
      scrollLeft = 0;
    }
    if (scrollTop < 0) {
      marginTop = -scrollTop;
      scrollTop = 0;
    }
    host.style.marginLeft = `${marginLeft}px`;
    host.style.marginRight = `${Math.max(0, scroller.clientWidth - marginLeft - hostW)}px`;
    host.style.marginTop = `${marginTop}px`;
    host.style.marginBottom = `${Math.max(0, scroller.clientHeight - marginTop - hostH)}px`;
    scroller.scrollLeft = scrollLeft;
    scroller.scrollTop = scrollTop;
  }

  function applyScale(next, clientX, clientY) {
    const rectBefore = host.getBoundingClientRect();
    const anchorX = (clientX - rectBefore.left) / scale;
    const anchorY = (clientY - rectBefore.top) / scale;
    const prev = scale;
    scale = Math.min(2.6, Math.max(minScale(), next));
    if (Math.abs(scale - prev) < 0.001) return;
    host.style.width = `${width * scale}px`;
    host.style.height = `${height * scale}px`;
    lockPoint(anchorX * scale, anchorY * scale, clientX, clientY);
    updatePan();
  }

  function revealFitted() {
    if (scale > minScale() + 0.03) return;
    const view = scroller.getBoundingClientRect();
    lockPoint(host.offsetWidth / 2, host.offsetHeight / 2, view.left + scroller.clientWidth / 2, view.top + scroller.clientHeight / 2);
  }

  requestAnimationFrame(() => {
    scroller.scrollLeft = Math.max(0, root.x - scroller.clientWidth / 2);
    scroller.scrollTop = Math.max(0, root.y - scroller.clientHeight * 0.46);
    updatePan();
  });
  window.addEventListener("resize", updatePan);

  const fingers = new Map();
  let pinch = null;
  let pan = null;
  let blockClick = false;
  let blockTimer = null;

  function armBlock() {
    blockClick = true;
    clearTimeout(blockTimer);
    blockTimer = setTimeout(() => {
      blockClick = false;
    }, 450);
  }

  function rememberTouches(list) {
    for (const touch of list) {
      fingers.set(touch.identifier, { x: touch.clientX, y: touch.clientY });
    }
  }

  function pinchCenter() {
    const pts = [...fingers.values()];
    const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    return {
      dist,
      x: (pts[0].x + pts[1].x) / 2,
      y: (pts[0].y + pts[1].y) / 2
    };
  }

  scroller.addEventListener("touchstart", (event) => {
    rememberTouches(event.changedTouches);
    if (fingers.size >= 2) {
      event.preventDefault();
      const info = pinchCenter();
      pinch = { dist: Math.max(info.dist, 1), scale, x: info.x, y: info.y };
      pan = null;
      armBlock();
    } else if (fingers.size === 1) {
      const touch = event.changedTouches[0];
      pan = { x: touch.clientX, y: touch.clientY, left: scroller.scrollLeft, top: scroller.scrollTop, moved: false };
    }
  }, { passive: false });

  scroller.addEventListener("touchmove", (event) => {
    rememberTouches(event.changedTouches);
    if (fingers.size >= 2 && pinch) {
      event.preventDefault();
      const info = pinchCenter();
      applyScale(pinch.scale * (info.dist / pinch.dist), info.x, info.y);
      return;
    }
    if (fingers.size === 1 && pan) {
      const touch = [...fingers.values()][0];
      const dx = touch.x - pan.x;
      const dy = touch.y - pan.y;
      if (!pan.moved && Math.hypot(dx, dy) < 8) return;
      pan.moved = true;
      armBlock();
      event.preventDefault();
      scroller.scrollLeft = pan.left - dx;
      scroller.scrollTop = pan.top - dy;
    }
  }, { passive: false });

  function releaseTouches(event) {
    for (const touch of event.changedTouches) fingers.delete(touch.identifier);
    if (pinch && fingers.size < 2) {
      revealFitted();
      pinch = null;
      if (fingers.size === 1) {
        const touch = [...fingers.values()][0];
        pan = { x: touch.x, y: touch.y, left: scroller.scrollLeft, top: scroller.scrollTop, moved: true };
      }
    }
    if (fingers.size === 0) {
      pan = null;
      pinch = null;
    }
  }

  scroller.addEventListener("touchend", releaseTouches);
  scroller.addEventListener("touchcancel", releaseTouches);

  scroller.addEventListener("click", (event) => {
    if (!blockClick) return;
    blockClick = false;
    event.preventDefault();
    event.stopPropagation();
  }, true);

  scroller.addEventListener("wheel", (event) => {
    event.preventDefault();
    const rect = scroller.getBoundingClientRect();
    applyScale(
      scale * Math.exp(-event.deltaY * 0.0016),
      rect.left + scroller.clientWidth / 2,
      rect.top + scroller.clientHeight / 2
    );
  }, { passive: false });

  function zoomBy(factor) {
    const rect = scroller.getBoundingClientRect();
    applyScale(scale * factor, rect.left + scroller.clientWidth / 2, rect.top + scroller.clientHeight / 2);
  }
  document.getElementById("zoom-in").addEventListener("click", (event) => {
    event.stopPropagation();
    zoomBy(1.28);
  });
  document.getElementById("zoom-out").addEventListener("click", (event) => {
    event.stopPropagation();
    zoomBy(1 / 1.28);
  });

  frame.querySelector(".nudge-left").addEventListener("click", () => {
    scroller.scrollBy({ left: -Math.max(140, scroller.clientWidth * 0.55), behavior: "smooth" });
  });
  frame.querySelector(".nudge-right").addEventListener("click", () => {
    scroller.scrollBy({ left: Math.max(140, scroller.clientWidth * 0.55), behavior: "smooth" });
  });

  let drag = null;
  scroller.addEventListener("pointerdown", (event) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    drag = {
      x: event.clientX,
      y: event.clientY,
      left: scroller.scrollLeft,
      top: scroller.scrollTop,
      moved: false,
      id: event.pointerId
    };
  });
  scroller.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 6) return;
    if (!drag.moved) {
      drag.moved = true;
      scroller.classList.add("is-grabbing");
      scroller.setPointerCapture(event.pointerId);
      armBlock();
    }
    scroller.scrollLeft = drag.left - dx;
    scroller.scrollTop = drag.top - dy;
  });
  function endDrag() {
    if (drag && drag.moved) armBlock();
    drag = null;
    scroller.classList.remove("is-grabbing");
  }
  scroller.addEventListener("pointerup", endDrag);
  scroller.addEventListener("pointercancel", endDrag);

}

drawGrove();
renderTree();
