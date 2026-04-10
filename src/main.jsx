import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const STORAGE_KEY = 'miejscownik-training-progress-v1';

const exercises = [
  {
    lead: 'Marzę o',
    cue: 'daleki, podróż',
    preposition: 'o',
    answer: 'dalekiej podróży',
    explanation:
      'После o нужен miejscownik. Podróż - женский род: daleki меняется на dalekiej, а podróż в miejscownik дает podróży.',
  },
  {
    lead: 'Rozmawiamy o',
    cue: 'nowy, samochód',
    preposition: 'o',
    answer: 'nowym samochodzie',
    explanation:
      'После o нужен miejscownik. Samochód - мужской род: прилагательное получает -ym, а samochód меняется на samochodzie.',
  },
  {
    lead: 'Myślę o',
    cue: 'młody, koleżanka',
    preposition: 'o',
    answer: 'młodej koleżance',
    explanation:
      'После o нужен miejscownik. Koleżanka - женский род: młody становится młodej, а koleżanka после k меняется на koleżance.',
  },
  {
    lead: 'Opowiadam w',
    cue: 'ciekawy, wywiad',
    preposition: 'w',
    answer: 'ciekawym wywiadzie',
    explanation:
      'После w здесь нужен miejscownik. Wywiad - мужской род: ciekawy становится ciekawym, а wywiad меняется на wywiadzie.',
  },
  {
    lead: 'Śpiewamy o',
    cue: 'wielki, miłość',
    preposition: 'o',
    answer: 'wielkiej miłości',
    explanation:
      'После o нужен miejscownik. Miłość - женский род: wielki получает форму wielkiej, а miłość остается в форме miłości.',
  },
  {
    lead: 'Jestem w',
    cue: 'stary, dom',
    preposition: 'w',
    answer: 'starym domu',
    explanation:
      'После w нужен miejscownik. Dom имеет форму domu, а прилагательное мужского рода stary получает окончание -ym.',
  },
  {
    lead: 'Mieszkam na',
    cue: 'piękny, wieś',
    preposition: 'na',
    answer: 'pięknej wsi',
    explanation:
      'После na при месте нужен miejscownik. Wieś - женский род с особой формой wsi, поэтому: na pięknej wsi.',
  },
  {
    lead: 'Pracuję w',
    cue: 'duży, biuro',
    preposition: 'w',
    answer: 'dużym biurze',
    explanation:
      'После w нужен miejscownik. Biuro - средний род: duży становится dużym, а biuro меняется на biurze.',
  },
  {
    lead: 'Leżę na',
    cue: 'miękki, kanapa',
    preposition: 'na',
    answer: 'miękkiej kanapie',
    explanation:
      'После na при положении нужен miejscownik. Kanapa - женский род: miękki получает форму miękkiej, а kanapa меняется на kanapie.',
  },
  {
    lead: 'Siedzę na',
    cue: 'wysoki, krzesło',
    preposition: 'na',
    answer: 'wysokim krześle',
    explanation:
      'После na нужен miejscownik. Krzesło - средний род: wysoki становится wysokim, а krzesło меняется на krześle.',
  },
  {
    lead: 'Stoję na',
    cue: 'mokry, dywan',
    preposition: 'na',
    answer: 'mokrym dywanie',
    explanation:
      'После na нужен miejscownik. Dywan - мужской род: mokry получает -ym, а dywan меняется на dywanie.',
  },
  {
    lead: 'Chodzę po',
    cue: 'zielony, trawnik',
    preposition: 'po',
    answer: 'zielonym trawniku',
    explanation:
      'После po нужен miejscownik. Trawnik - мужской род: zielony становится zielonym, а trawnik меняется на trawniku.',
  },
  {
    lead: 'Pływam w',
    cue: 'ciepły, morze',
    preposition: 'w',
    answer: 'ciepłym morzu',
    explanation:
      'После w нужен miejscownik. Morze - средний род: ciepły получает -ym, а morze имеет форму morzu.',
  },
  {
    lead: 'Jestem na',
    cue: 'słoneczny, plaża',
    preposition: 'na',
    answer: 'słonecznej plaży',
    explanation:
      'После na нужен miejscownik. Plaża - женский род: słoneczny становится słonecznej, а plaża меняется на plaży.',
  },
  {
    lead: 'Czytam w',
    cue: 'stary, gazeta',
    preposition: 'w',
    answer: 'starej gazecie',
    explanation:
      'После w нужен miejscownik. Gazeta - женский род: stary становится starej, а gazeta меняется на gazecie.',
  },
  {
    lead: 'Myślę o',
    cue: 'sławny, pisarz',
    preposition: 'o',
    answer: 'sławnym pisarzu',
    explanation:
      'После o нужен miejscownik. Pisarz - мужской род: sławny получает -ym, а pisarz меняется на pisarzu.',
  },
  {
    lead: 'Rozmawiam o',
    cue: 'interesujący, projekt',
    preposition: 'o',
    answer: 'interesującym projekcie',
    explanation:
      'После o нужен miejscownik. Projekt - мужской род: interesujący становится interesującym, а projekt меняется на projekcie.',
  },
  {
    lead: 'Opowiadam o',
    cue: 'wesoły, dziecko',
    preposition: 'o',
    answer: 'wesołym dziecku',
    explanation:
      'После o нужен miejscownik. Dziecko - средний род: wesoły получает -ym, а dziecko меняется на dziecku.',
  },
  {
    lead: 'Marzę o',
    cue: 'własny, mieszkanie',
    preposition: 'o',
    answer: 'własnym mieszkaniu',
    explanation:
      'После o нужен miejscownik. Mieszkanie - средний род: własny становится własnym, а mieszkanie меняется на mieszkaniu.',
  },
  {
    lead: 'Śpiewamy o',
    cue: 'piękny, przyroda',
    preposition: 'o',
    answer: 'pięknej przyrodzie',
    explanation:
      'После o нужен miejscownik. Przyroda - женский род: piękny становится pięknej, а przyroda меняется на przyrodzie.',
  },
  {
    lead: 'Jestem w',
    cue: 'słynny, muzeum',
    preposition: 'w',
    answer: 'słynnym muzeum',
    explanation:
      'После w нужен miejscownik. Muzeum как слово на -um здесь не меняет форму, меняется прилагательное: słynnym.',
  },
  {
    lead: 'Mieszkam w',
    cue: 'nowy, blok',
    preposition: 'w',
    answer: 'nowym bloku',
    explanation:
      'После w нужен miejscownik. Blok - мужской род: nowy получает -ym, а blok меняется на bloku.',
  },
  {
    lead: 'Pracuję w',
    cue: 'modny, galeria',
    preposition: 'w',
    answer: 'modnej galerii',
    explanation:
      'После w нужен miejscownik. Galeria - женский род: modny становится modnej, а galeria меняется на galerii.',
  },
  {
    lead: 'Leżę na',
    cue: 'drewniany, podłoga',
    preposition: 'na',
    answer: 'drewnianej podłodze',
    explanation:
      'После na нужен miejscownik. Podłoga - женский род: drewniany становится drewnianej, а g чередуется в dz: podłodze.',
  },
  {
    lead: 'Siedzę na',
    cue: 'wygodny, fotel',
    preposition: 'na',
    answer: 'wygodnym fotelu',
    explanation:
      'После na нужен miejscownik. Fotel - мужской род: wygodny получает -ym, а fotel меняется на fotelu.',
  },
  {
    lead: 'Stoję na',
    cue: 'wysoki, most',
    preposition: 'na',
    answer: 'wysokim moście',
    explanation:
      'После na нужен miejscownik. Most - мужской род: wysoki становится wysokim, а most меняется на moście.',
  },
  {
    lead: 'Chodzę po',
    cue: 'mokry, chodnik',
    preposition: 'po',
    answer: 'mokrym chodniku',
    explanation:
      'После po нужен miejscownik. Chodnik - мужской род: mokry получает -ym, а chodnik меняется на chodniku.',
  },
  {
    lead: 'Pływam w',
    cue: 'głęboki, jezioro',
    preposition: 'w',
    answer: 'głębokim jeziorze',
    explanation:
      'После w нужен miejscownik. Jezioro - средний род: głęboki становится głębokim, а jezioro меняется на jeziorze.',
  },
  {
    lead: 'Jestem na',
    cue: 'sportowy, mecz',
    preposition: 'na',
    answer: 'sportowym meczu',
    explanation:
      'После na нужен miejscownik. Mecz - мужской род: sportowy получает -ym, а mecz меняется на meczu.',
  },
  {
    lead: 'Czytam w',
    cue: 'ciekawy, czasopismo',
    preposition: 'w',
    answer: 'ciekawym czasopiśmie',
    explanation:
      'После w нужен miejscownik. Czasopismo - средний род: ciekawy становится ciekawym, а czasopismo меняется на czasopiśmie.',
  },
  {
    lead: 'Myślę o',
    cue: 'młodzi, przyjaciele',
    preposition: 'o',
    answer: 'młodych przyjaciołach',
    explanation:
      'После o нужен miejscownik множественного числа. Młodzi меняется на młodych, а przyjaciele имеют форму przyjaciołach.',
  },
  {
    lead: 'Rozmawiam o',
    cue: 'piękni, ludzie',
    preposition: 'o',
    answer: 'pięknych ludziach',
    explanation:
      'После o нужен miejscownik множественного числа. Piękni становится pięknych, а ludzie имеют форму ludziach.',
  },
  {
    lead: 'Opowiadam o',
    cue: 'ciekawe, książki',
    preposition: 'o',
    answer: 'ciekawych książkach',
    explanation:
      'После o нужен miejscownik множественного числа. Ciekawe меняется на ciekawych, а książki - на książkach.',
  },
  {
    lead: 'Marzę o',
    cue: 'dalekie, podróże',
    preposition: 'o',
    answer: 'dalekich podróżach',
    explanation:
      'После o нужен miejscownik множественного числа. У прилагательного dalekie появляется окончание -ich, а podróże становятся podróżach.',
  },
  {
    lead: 'Śpiewamy o',
    cue: 'dawni, bohaterowie',
    preposition: 'o',
    answer: 'dawnych bohaterach',
    explanation:
      'После o нужен miejscownik множественного числа. Dawni меняется на dawnych, а bohaterowie - на bohaterach.',
  },
  {
    lead: 'Jestem w',
    cue: 'góry, wysokie',
    preposition: 'w',
    answer: 'wysokich górach',
    explanation:
      'После w нужен miejscownik множественного числа. В исходнике слова даны в обратном порядке; в ответе естественно: wysokich górach.',
  },
  {
    lead: 'Mieszkam w',
    cue: 'małe, miasteczka',
    preposition: 'w',
    answer: 'małych miasteczkach',
    explanation:
      'После w нужен miejscownik множественного числа. Małe меняется на małych, а miasteczka - на miasteczkach.',
  },
  {
    lead: 'Pracuję w',
    cue: 'różne, firmy',
    preposition: 'w',
    answer: 'różnych firmach',
    explanation:
      'После w нужен miejscownik множественного числа. Różne становится różnych, а firmy - firmach.',
  },
  {
    lead: 'Leżę na',
    cue: 'piaszczyste, plaże',
    preposition: 'na',
    answer: 'piaszczystych plażach',
    explanation:
      'После na нужен miejscownik множественного числа. Piaszczyste меняется на piaszczystych, а plaże - на plażach.',
  },
  {
    lead: 'Siedzę na',
    cue: 'drewniane, ławki',
    preposition: 'na',
    answer: 'drewnianych ławkach',
    explanation:
      'После na нужен miejscownik множественного числа. Drewniane становится drewnianych, а ławki - ławkach.',
  },
  {
    lead: 'Stoję na',
    cue: 'wysokie, góry',
    preposition: 'na',
    answer: 'wysokich górach',
    explanation:
      'После na нужен miejscownik множественного числа. Wysokie меняется на wysokich, а góry - на górach.',
  },
  {
    lead: 'Chodzę po',
    cue: 'wąskie, ulice',
    preposition: 'po',
    answer: 'wąskich ulicach',
    explanation:
      'После po нужен miejscownik множественного числа. Wąskie меняется на wąskich, а ulice - на ulicach.',
  },
  {
    lead: 'Pływam w',
    cue: 'ciepłe, morza',
    preposition: 'w',
    answer: 'ciepłych morzach',
    explanation:
      'После w нужен miejscownik множественного числа. Ciepłe становится ciepłych, а morza - morzach.',
  },
  {
    lead: 'Jestem na',
    cue: 'zagraniczne, wyjazdy',
    preposition: 'na',
    answer: 'zagranicznych wyjazdach',
    explanation:
      'После na нужен miejscownik множественного числа. Zagraniczne меняется на zagranicznych, а wyjazdy - на wyjazdach.',
  },
  {
    lead: 'Czytam w',
    cue: 'stare, encyklopedie',
    preposition: 'w',
    answer: 'starych encyklopediach',
    explanation:
      'После w нужен miejscownik множественного числа. Stare становится starych, а encyklopedie - encyklopediach.',
  },
  {
    lead: 'Myślę o',
    cue: 'naszy, bliscy',
    preposition: 'o',
    answer: 'naszych bliskich',
    aliases: ['naszych bliskich', 'o naszych bliskich'],
    explanation:
      'После o нужен miejscownik множественного числа. В исходнике, вероятно, опечатка: должно быть nasi bliscy; в miejscownik получается naszych bliskich.',
  },
  {
    lead: 'Rozmawiam o',
    cue: 'wczorajsi, wydarzenia',
    preposition: 'o',
    answer: 'wczorajszych wydarzeniach',
    explanation:
      'После o нужен miejscownik множественного числа. Для wydarzenia исходная форма прилагательного была бы wczorajsze, а в miejscownik: wczorajszych wydarzeniach.',
  },
  {
    lead: 'Opowiadam o',
    cue: 'sławni, sportowcy',
    preposition: 'o',
    answer: 'sławnych sportowcach',
    explanation:
      'После o нужен miejscownik множественного числа. Sławni меняется на sławnych, а sportowcy - на sportowcach.',
  },
  {
    lead: 'Jestem w',
    cue: 'piękne, ogrody',
    preposition: 'w',
    answer: 'pięknych ogrodach',
    explanation:
      'После w нужен miejscownik множественного числа. Piękne меняется на pięknych, а ogrody - на ogrodach.',
  },
  {
    lead: 'Mieszkam na',
    cue: 'ciekawe, przedmieścia',
    preposition: 'na',
    answer: 'ciekawych przedmieściach',
    explanation:
      'После na нужен miejscownik множественного числа. Ciekawe становится ciekawych, а przedmieścia - przedmieściach.',
  },
].map((exercise, index) => ({ ...exercise, id: index + 1 }));

const rules = [
  {
    title: 'Когда нужен miejscownik',
    body:
      'Miejscownik отвечает на вопросы o kim? o czym? и где? Он почти всегда появляется после предлогов: w, na, o, po, przy. Например: w domu, na plaży, o projekcie, po ulicach.',
  },
  {
    title: 'Прилагательные в единственном числе',
    body:
      'Мужской и средний род чаще получают -ym или -im: nowym samochodzie, wysokim krześle. Женский род получает -ej: pięknej wsi, starej gazecie.',
  },
  {
    title: 'Существительные в единственном числе',
    body:
      'Формы зависят от основы слова: dom -> domu, samochód -> samochodzie, projekt -> projekcie, biuro -> biurze, krzesło -> krześle, koleżanka -> koleżance, podłoga -> podłodze.',
  },
  {
    title: 'Множественное число',
    body:
      'У прилагательных обычно -ych или -ich: ciekawych książkach, dalekich podróżach. У существительных часто -ach: firmach, ulicach, ogrodach; но есть особые формы: ludzie -> ludziach, przyjaciele -> przyjaciołach.',
  },
  {
    title: 'На что смотреть в ответе',
    body:
      'Сначала определи предлог, потом число и род существительного. Затем согласуй прилагательное с существительным и поставь оба слова в miejscownik: o sławnym pisarzu, w głębokim jeziorze, na piaszczystych plażach.',
  },
];

const endingRows = [
  {
    group: 'Прилагательное: мужской и средний род',
    ending: '-ym / -im',
    examples: 'nowym samochodzie, wysokim krześle, głębokim jeziorze',
    note: 'После g, k часто появляется -im: wysokim, głębokim.',
  },
  {
    group: 'Прилагательное: женский род',
    ending: '-ej',
    examples: 'pięknej wsi, starej gazecie, miękkiej kanapie',
    note: 'Прилагательное согласуется с существительным в роде, числе и падеже.',
  },
  {
    group: 'Прилагательное: множественное число',
    ending: '-ych / -ich',
    examples: 'ciekawych książkach, dalekich podróżach, wysokich górach',
    note: 'После g, k обычно -ich: dalekich, wysokich.',
  },
  {
    group: 'Существительное: мужской род',
    ending: '-u / -e / -ie',
    examples: 'domu, bloku, samochodzie, projekcie, moście',
    note: 'Форма зависит от основы слова, поэтому мужской род лучше учить через примеры.',
  },
  {
    group: 'Существительное: женский род',
    ending: '-e / -ie / -y / -i',
    examples: 'gazecie, koleżance, podłodze, plaży, wsi',
    note: 'Часто есть чередование: k -> c, g -> dz, ch -> sz.',
  },
  {
    group: 'Существительное: средний род',
    ending: '-u / -e / -ie',
    examples: 'dziecku, mieszkaniu, morzu, biurze, czasopiśmie',
    note: 'Слова на -um вроде muzeum в единственном числе обычно не меняются.',
  },
  {
    group: 'Существительное: множественное число',
    ending: '-ach',
    examples: 'firmach, plażach, górach, ulicach, wyjazdach',
    note: 'Это самый частый паттерн, но есть исключения: ludziach, przyjaciołach.',
  },
];

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { currentIndex: 0, results: {} };
    }

    const parsed = JSON.parse(raw);
    return {
      currentIndex: Number.isInteger(parsed.currentIndex) ? parsed.currentIndex : 0,
      results: parsed.results && typeof parsed.results === 'object' ? parsed.results : {},
    };
  } catch {
    return { currentIndex: 0, results: {} };
  }
}

function normalizeAnswer(value) {
  return value
    .trim()
    .toLocaleLowerCase('pl-PL')
    .replace(/[.!?]+$/u, '')
    .replace(/\s+/g, ' ');
}

function getAcceptedAnswers(exercise) {
  return [exercise.answer, `${exercise.preposition} ${exercise.answer}`, ...(exercise.aliases ?? [])]
    .map(normalizeAnswer)
    .filter(Boolean);
}

function replaceEnding(word, replacements) {
  const matched = replacements.find(([ending]) => word.endsWith(ending));
  if (!matched) {
    return word;
  }

  return `${word.slice(0, -matched[0].length)}${matched[1]}`;
}

function getAdjectiveVariants(word) {
  return [
    replaceEnding(word, [
      ['ych', 'ym'],
      ['ich', 'im'],
      ['ej', 'ym'],
      ['ym', 'ej'],
      ['im', 'ej'],
    ]),
    replaceEnding(word, [
      ['ych', 'ej'],
      ['ich', 'ej'],
      ['ej', 'ych'],
      ['ym', 'ych'],
      ['im', 'ich'],
    ]),
    replaceEnding(word, [
      ['ych', 'e'],
      ['ich', 'ie'],
      ['ej', 'a'],
      ['ym', 'y'],
      ['im', 'i'],
    ]),
  ].filter((variant) => variant && variant !== word);
}

function getNounVariants(word) {
  return [
    replaceEnding(word, [
      ['iach', 'ie'],
      ['ach', 'ami'],
      ['odzie', 'odu'],
      ['ecie', 'ektu'],
      ['oście', 'ostu'],
      ['ści', 'ść'],
      ['ie', 'u'],
      ['u', 'ie'],
      ['i', 'ą'],
      ['y', 'ą'],
    ]),
    replaceEnding(word, [
      ['iach', 'ia'],
      ['ach', 'y'],
      ['odzie', 'odzie'],
      ['ecie', 'ekcie'],
      ['oście', 'oście'],
      ['ści', 'ściach'],
      ['ie', 'em'],
      ['u', 'em'],
      ['i', 'ie'],
      ['y', 'ie'],
    ]),
    replaceEnding(word, [
      ['iach', 'iem'],
      ['ach', 'om'],
      ['odzie', 'odziech'],
      ['ecie', 'ektach'],
      ['oście', 'ostach'],
      ['ści', 'ścią'],
      ['ie', 'ach'],
      ['u', 'ach'],
      ['i', 'ach'],
      ['y', 'ach'],
    ]),
  ].filter((variant) => variant && variant !== word);
}

function seededShuffle(items, seed) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = (seed * (index + 3) + index * 7) % (index + 1);
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }
  return copy;
}

function getTestOptions(exercise) {
  const [correctAdjective, ...nounParts] = exercise.answer.split(' ');
  const correctNoun = nounParts.join(' ');
  const adjectiveVariants = getAdjectiveVariants(correctAdjective);
  const nounVariants = getNounVariants(correctNoun);
  const candidates = new Set([exercise.answer]);

  adjectiveVariants.forEach((adjective) => candidates.add(`${adjective} ${correctNoun}`));
  nounVariants.forEach((noun) => candidates.add(`${correctAdjective} ${noun}`));
  adjectiveVariants.forEach((adjective, index) => {
    const noun = nounVariants[index % Math.max(nounVariants.length, 1)];
    if (noun) {
      candidates.add(`${adjective} ${noun}`);
    }
  });

  const fallbackEndings = ['-ym / -u', '-ej / -ie', '-ych / -ach', '-im / -u', '-ej / -i'];
  fallbackEndings.forEach((ending) => candidates.add(`${correctAdjective} ${correctNoun} (${ending})`));

  return seededShuffle([...candidates].slice(0, 6), exercise.id);
}

function App() {
  const [progress, setProgress] = useState(loadProgress);
  const [draft, setDraft] = useState('');
  const [view, setView] = useState('practice');
  const [answerMode, setAnswerMode] = useState('write');

  const safeIndex = Math.min(Math.max(progress.currentIndex, 0), exercises.length - 1);
  const exercise = exercises[safeIndex];
  const currentResult = progress.results[exercise.id];
  const testOptions = useMemo(() => getTestOptions(exercise), [exercise]);

  const stats = useMemo(() => {
    const savedResults = Object.values(progress.results);
    const answered = savedResults.length;
    const correct = savedResults.filter((item) => item?.isCorrect).length;
    const mistakes = answered - correct;
    return {
      answered,
      correct,
      mistakes,
      percent: Math.round((answered / exercises.length) * 100),
    };
  }, [progress.results]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    setDraft('');
  }, [exercise.id]);

  function updateProgress(nextProgress) {
    setProgress(nextProgress);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!draft.trim()) {
      return;
    }

    const normalizedDraft = normalizeAnswer(draft);
    const isCorrect = getAcceptedAnswers(exercise).includes(normalizedDraft);

    updateProgress({
      ...progress,
      results: {
        ...progress.results,
        [exercise.id]: {
          userAnswer: draft.trim(),
          isCorrect,
          answeredAt: new Date().toISOString(),
        },
      },
    });
  }

  function handleTestChoice(option) {
    if (currentResult) {
      return;
    }

    updateProgress({
      ...progress,
      results: {
        ...progress.results,
        [exercise.id]: {
          userAnswer: option,
          isCorrect: normalizeAnswer(option) === normalizeAnswer(exercise.answer),
          answeredAt: new Date().toISOString(),
        },
      },
    });
  }

  function goTo(index) {
    updateProgress({
      ...progress,
      currentIndex: Math.min(Math.max(index, 0), exercises.length - 1),
    });
  }

  function resetTraining() {
    localStorage.removeItem(STORAGE_KEY);
    setProgress({ currentIndex: 0, results: {} });
    setDraft('');
    setView('practice');
  }

  function findNextUnanswered() {
    const nextIndex = exercises.findIndex((item, index) => index > safeIndex && !progress.results[item.id]);
    if (nextIndex >= 0) {
      goTo(nextIndex);
      return;
    }

    const firstUnanswered = exercises.findIndex((item) => !progress.results[item.id]);
    if (firstUnanswered >= 0) {
      goTo(firstUnanswered);
      return;
    }

    goTo(Math.min(safeIndex + 1, exercises.length - 1));
  }

  return (
    <main className="app">
      <section className="workspace" aria-label="Тренировка miejscownik">
        <div className="practice">
          <header className="topbar">
            <div className="titleLockup">
              <p className="eyebrow">Polski przypadki</p>
              <h1>Miejscownik: 50 упражнений</h1>
              <p className="subtitle">
                Тренируй формы после w, na, o и po: отвечай, разбирай ошибку, возвращайся к правилам.
              </p>
            </div>
            <div className="actions">
              <button
                className={view === 'practice' ? 'button active' : 'button'}
                type="button"
                onClick={() => setView('practice')}
              >
                Тренировка
              </button>
              <button
                className={view === 'rules' ? 'button active' : 'button'}
                type="button"
                onClick={() => setView('rules')}
              >
                Правила
              </button>
            </div>
          </header>

          <div className="progressArea" aria-label="Прогресс">
            <div className="progressLine">
              <span>Прогресс</span>
              <strong>{stats.percent}%</strong>
            </div>
            <div className="progressTrack" aria-hidden="true">
              <span style={{ width: `${stats.percent}%` }} />
            </div>
            <div className="scoreGrid">
              <span>
                <strong>{stats.correct}</strong>
                Верно
              </span>
              <span>
                <strong>{stats.mistakes}</strong>
                Ошибок
              </span>
              <span>
                <strong>{stats.answered}</strong>
                Сделано
              </span>
            </div>
          </div>

          <div className="casePills" aria-label="Главные предлоги">
            {['w + gdzie?', 'na + gdzie?', 'o + kim? o czym?', 'po + czym?'].map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>

          {view === 'practice' ? (
            <section className="exercisePanel">
              <div className="modeSwitch" aria-label="Режим ответа">
                <button
                  className={answerMode === 'write' ? 'modeButton active' : 'modeButton'}
                  type="button"
                  onClick={() => setAnswerMode('write')}
                >
                  Письменно
                </button>
                <button
                  className={answerMode === 'test' ? 'modeButton active' : 'modeButton'}
                  type="button"
                  onClick={() => setAnswerMode('test')}
                >
                  Тест: 6 вариантов
                </button>
              </div>

              <div className="exerciseHeader">
                <span>Задание {exercise.id} из {exercises.length}</span>
                <span>{exercise.preposition} + miejscownik</span>
              </div>

              <p className="sentence">
                {exercise.lead} <span className="cue">({exercise.cue})</span>{' '}
                <span className="blank">__________</span>.
              </p>

              {answerMode === 'write' ? (
                <form onSubmit={handleSubmit} className="answerForm">
                  <label htmlFor="answer">Твой ответ</label>
                  <div className="answerRow">
                    <input
                      id="answer"
                      type="text"
                      value={currentResult ? currentResult.userAnswer : draft}
                      onChange={(event) => setDraft(event.target.value)}
                      placeholder="например: ciekawym projekcie"
                      disabled={Boolean(currentResult)}
                      autoComplete="off"
                    />
                    <button className="primaryButton" type="submit" disabled={Boolean(currentResult)}>
                      Проверить
                    </button>
                  </div>
                </form>
              ) : (
                <div className="testBlock">
                  <p>Выбери вариант с правильными окончаниями.</p>
                  <div className="optionGrid">
                    {testOptions.map((option) => {
                      const isSelected = currentResult?.userAnswer === option;
                      const isCorrect = normalizeAnswer(option) === normalizeAnswer(exercise.answer);
                      let className = 'choiceButton';
                      if (currentResult && isCorrect) className += ' correctChoice';
                      if (currentResult && isSelected && !isCorrect) className += ' wrongChoice';

                      return (
                        <button
                          key={option}
                          className={className}
                          type="button"
                          onClick={() => handleTestChoice(option)}
                          disabled={Boolean(currentResult)}
                        >
                          <span>окончания</span>
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {currentResult ? (
                <div className={currentResult.isCorrect ? 'feedback correct' : 'feedback wrong'}>
                  <h2>{currentResult.isCorrect ? 'Верно' : 'Нужно так'}</h2>
                  <p className="correctAnswer">{exercise.answer}</p>
                  {!currentResult.isCorrect ? (
                    <p>
                      Твой ответ: <span>{currentResult.userAnswer}</span>
                    </p>
                  ) : null}
                  <p>{exercise.explanation}</p>
                </div>
              ) : (
                <div className="hint">
                  Впиши только пропущенную часть. Полная фраза с предлогом тоже засчитается.
                </div>
              )}

              <div className="navigation">
                <button className="button" type="button" onClick={() => goTo(safeIndex - 1)} disabled={safeIndex === 0}>
                  Назад
                </button>
                <button className="button" type="button" onClick={findNextUnanswered}>
                  Следующее
                </button>
                <button className="dangerButton" type="button" onClick={resetTraining}>
                  Начать сначала
                </button>
              </div>

              <div className="exerciseDots" aria-label="Навигация по упражнениям">
                {exercises.map((item, index) => {
                  const result = progress.results[item.id];
                  let className = 'dot';
                  if (index === safeIndex) className += ' current';
                  if (result?.isCorrect) className += ' done';
                  if (result && !result.isCorrect) className += ' missed';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={className}
                      onClick={() => goTo(index)}
                      aria-label={`Задание ${item.id}`}
                    >
                      {item.id}
                    </button>
                  );
                })}
              </div>
            </section>
          ) : (
            <section className="rulesPanel">
              <div className="ruleIntro">
                <h2>Правила miejscownik</h2>
                <p>
                  Держи короткую карту: она помогает выбрать форму до того, как ты начнешь угадывать окончание.
                </p>
              </div>
              <div className="endingTableWrap">
                <table className="endingTable">
                  <caption>Таблица окончаний</caption>
                  <thead>
                    <tr>
                      <th scope="col">Что меняем</th>
                      <th scope="col">Окончание</th>
                      <th scope="col">Примеры</th>
                      <th scope="col">Подсказка</th>
                    </tr>
                  </thead>
                  <tbody>
                    {endingRows.map((row) => (
                      <tr key={row.group}>
                        <th scope="row">{row.group}</th>
                        <td>
                          <span className="endingBadge">{row.ending}</span>
                        </td>
                        <td>{row.examples}</td>
                        <td>{row.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rulesList">
                {rules.map((rule) => (
                  <article className="ruleItem" key={rule.title}>
                    <h3>{rule.title}</h3>
                    <p>{rule.body}</p>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="visualPanel" aria-label="Визуальная заметка">
          <img
            src="https://images.unsplash.com/photo-1519197924294-4ba991a11128?auto=format&fit=crop&w=900&q=80"
            alt="Городская улица для практики польского"
          />
          <div className="miniNote">
            <span>Запомнить</span>
            <strong>w domu, na plaży, o ludziach</strong>
          </div>
          <div className="sideDeck" aria-hidden="true">
            <span>-ym</span>
            <span>-ej</span>
            <span>-ach</span>
          </div>
        </aside>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
