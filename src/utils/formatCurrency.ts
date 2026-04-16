const currencyFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});

export const formatCurrency = (amountInCents: number) => {
  return currencyFormatter.format(amountInCents / 100);
};
