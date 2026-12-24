const formater = Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

function formatCurrency(cents: number) {
  return formater.format(cents);
}

export default formatCurrency;
