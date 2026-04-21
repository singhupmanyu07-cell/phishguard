export const getSafetyPalette = (input) => {
  let status = 'safe';
  if (typeof input === 'number') {
    if (input < 40) status = 'danger';
    else if (input <= 60) status = 'suspicious';
  } else {
    status = input;
  }

  if (status === 'danger') {
    return {
      statusKey: 'danger',
      gaugeStroke: 'stroke-rose-500',
      progressBarBg: 'bg-rose-500',
      radarHex: '#f43f5e',
      iconBg: 'bg-rose-100 text-rose-600',
      bannerBg: 'bg-rose-50 border-rose-200',
      textTitle: 'text-rose-900',
      textSub: 'text-rose-700',
      scoreText: 'text-rose-600',
      scoreDivider: 'text-rose-400',
      badgeBg: 'bg-rose-100 text-rose-700 border-rose-200',
      badgeText: 'Danger',
    };
  } else if (status === 'suspicious') {
    return {
      statusKey: 'suspicious',
      gaugeStroke: 'stroke-amber-500',
      progressBarBg: 'bg-amber-500',
      radarHex: '#f59e0b',
      iconBg: 'bg-amber-100 text-amber-600',
      bannerBg: 'bg-amber-50 border-amber-200',
      textTitle: 'text-amber-900',
      textSub: 'text-amber-700',
      scoreText: 'text-amber-600',
      scoreDivider: 'text-amber-400',
      badgeBg: 'bg-amber-100 text-amber-700 border-amber-200',
      badgeText: 'Suspicious',
    };
  } else {
    return {
      statusKey: 'safe',
      gaugeStroke: 'stroke-emerald-500',
      progressBarBg: 'bg-emerald-500',
      radarHex: '#10b981',
      iconBg: 'bg-emerald-100 text-emerald-600',
      bannerBg: 'bg-emerald-50 border-emerald-200',
      textTitle: 'text-emerald-900',
      textSub: 'text-emerald-700',
      scoreText: 'text-emerald-600',
      scoreDivider: 'text-emerald-400',
      badgeBg: 'bg-emerald-100 text-emerald-700 border-emerald-200',
      badgeText: 'Safe',
    };
  }
};
