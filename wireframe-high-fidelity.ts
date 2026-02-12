type TabId = 'business' | 'social';

const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('.tab'));
const lists: Record<TabId, HTMLElement | null> = {
  business: document.getElementById('faq-business'),
  social: document.getElementById('faq-social'),
};

function activateTab(tabId: TabId): void {
  tabs.forEach((tab) => {
    const isActive = tab.dataset.tab === tabId;
    tab.classList.toggle('active', isActive);
  });

  (Object.keys(lists) as TabId[]).forEach((key) => {
    lists[key]?.classList.toggle('active', key === tabId);
  });
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab as TabId | undefined;
    if (!target) return;
    activateTab(target);
  });
});
