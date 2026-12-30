export const formatDistance = n =>
    n >= 1000 ? `${(n / 1000).toFixed(2).replace('.', ',')} км` : `${Math.max(0, Math.round(n))} м`;
