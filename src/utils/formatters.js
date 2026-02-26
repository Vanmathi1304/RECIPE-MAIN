export const formatRating = (rating) => {
    return Number(rating).toFixed(1);
};

export const formatTime = (minutes) => {
    if (!minutes) return '0 min';
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return h > 0 ? `${h}h ${m}m` : `${m} min`;
};
