const recommendations = [
  { type: 'beach', name: 'Bondi Beach, Australia', image: 'images/bondi.jpg' },
  { type: 'beach', name: 'Copacabana, Brazil', image: 'images/copacabana.jpg' },
  { type: 'temple', name: 'Angkor Wat, Cambodia', image: 'images/angkor.jpg' },
  { type: 'temple', name: 'Fushimi Inari, Japan', image: 'images/fushimi.jpg' },
  { type: 'country', name: 'Japan', image: 'images/japan.avif' },
  { type: 'country', name: 'Italy', image: 'images/italy.jpg' }
];

function search() {
  const query = document.getElementById('searchBox').value.toLowerCase();
  const results = recommendations.filter(item =>
    item.type.includes(query) || item.name.toLowerCase().includes(query)
  );

  const resultsContainer = document.getElementById('results');
  resultsContainer.innerHTML = '';

  if (results.length === 0) {
    resultsContainer.innerHTML = '<p>No results found.</p>';
    return;
  }

  results.forEach(item => {
    const resultCard = document.createElement('div');
    resultCard.className = 'card';
    resultCard.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <h3>${item.name}</h3>
    `;
    resultsContainer.appendChild(resultCard);
  });
}

function clearResults() {
  document.getElementById('searchBox').value = '';
  document.getElementById('results').innerHTML = '';
}
