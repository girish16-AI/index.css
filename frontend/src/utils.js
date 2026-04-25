export const formatMoney = (n) => {
    return '₹ ' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 });
};

export const formatDate = (isoString) => {
    if (!isoString) return '-';
    return new Date(isoString).toLocaleString();
};
