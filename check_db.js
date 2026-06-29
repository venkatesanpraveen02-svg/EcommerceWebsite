async function check() {
  try {
    const res = await fetch('http://localhost:5000/api/products');
    const data = await res.json();
    console.log('Products count:', data.products.length);
    data.products.forEach(p => {
      try {
        const stars = '⭐'.repeat(Math.floor(p.rating));
      } catch (err) {
        console.error('Error with product ID:', p.id, 'name:', p.name, 'rating:', p.rating, err.message);
      }
    });
    console.log('Finished checking ratings.');
  } catch (err) {
    console.error('Fetch failed:', err);
  }
}

check();
