document.addEventListener('DOMContentLoaded', function() {
 
  const searchInput = document.createElement('input');
  searchInput.type = 'text';
  searchInput.placeholder = 'Pesquisar no cardápio...';
  searchInput.style.padding = '0.8rem';
  searchInput.style.marginBottom = '1rem';
  searchInput.style.width = '100%';
  searchInput.style.border = '1px solid #ccc';
  searchInput.style.borderRadius = '5px';
  searchInput.style.fontSize = '1rem';

  const cardapioContainer = document.querySelector('.cardapio-container');
  cardapioContainer.insertBefore(searchInput, cardapioContainer.firstChild);

  searchInput.addEventListener('input', function() {
    const filter = searchInput.value.toLowerCase();
    const items = document.querySelectorAll('.cardapio-item');

    items.forEach(item => {
      const title = item.querySelector('h4').textContent.toLowerCase();
      const description = item.querySelector('p').textContent.toLowerCase();
      if (title.includes(filter) || description.includes(filter)) {
        item.style.display = 'flex';
      } else {
        item.style.display = 'none';
      }
    });
  });
});