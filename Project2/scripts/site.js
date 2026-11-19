// Shared footer year and Explore filters. No information is collected or sent.
document.querySelectorAll('[data-year]').forEach(function (year) {
  year.textContent = new Date().getFullYear();
});
const filters = document.querySelector('#activity-filters');
if (filters) {
  const cards = Array.from(document.querySelectorAll('#activity-list .activity-card'));
  const selects = Array.from(filters.querySelectorAll('select'));
  const count = document.querySelector('#results-count');
  const empty = document.querySelector('#no-results');
  function updateActivities() {
    let visible = 0;
    cards.forEach(function (card) {
      const matches = selects.every(function (select) {
        return !select.value || card.dataset[select.name] === select.value;
      });
      card.hidden = !matches;
      if (matches) visible++;
    });
    count.textContent = visible + ' of ' + cards.length + ' places shown';
    empty.hidden = visible !== 0;
  }
  filters.addEventListener('change', updateActivities);
  filters.addEventListener('reset', function () { setTimeout(updateActivities, 0); });
  const interest = new URLSearchParams(location.search).get('interest');
  if (interest && Array.from(filters.elements.interest.options).some(function (o) { return o.value === interest; })) {
    filters.elements.interest.value = interest;
  }
  updateActivities();
  filters.hidden = false;
}
