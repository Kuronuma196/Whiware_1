const tabs = Array.from(document.querySelectorAll('.tab'));
const lists = {
  business: document.getElementById('faq-business'),
  social: document.getElementById('faq-social'),
};
function activateTab(tabId) {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === tabId;
    tab.classList.toggle('active', isActive);
  });
  Object.keys(lists).forEach((key) => {
    lists[key]?.classList.toggle('active', key === tabId);
  });
}
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    if (!target) return;
    activateTab(target);
  });
});
