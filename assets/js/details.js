window.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.top-navigation');
  if (navbar) {
    const height = navbar.offsetHeight;
    document.body.style.paddingTop = height + 'px';
  }
});

const getProds = async () => {
  const params = new URLSearchParams(location.search);
  const id = params.get("category");
  const response = await axios.get(`https://dummyjson.com/products/${id}`);
  return response.data;
};

const displayProds = async () => {
  const product = await getProds();
  const prodsCard = (prod) => {
    let stockMsg;
    if (prod.stock === 0) stockMsg = "Out of stock";
    else if (prod.stock <= 5) stockMsg = `Hurry! Only ${prod.stock} left`;
    else stockMsg = `${prod.stock} in stock`;
    return `
      <div class="col-12 detail-card-row d-flex flex-column flex-md-row align-items-center justify-content-between">
        <div class="detail-image-area col-md-6 text-center">
          <img src="${prod.images[0]}" class="img-fluid" alt="" />
        </div>
        <div class="detail-info-area col-md-6 d-flex flex-column align-items-center text-center gap-4">
          <h2 class="detail-brand-name">${prod.brand}</h2>
          <span class="stock-badge">${stockMsg}!</span>
          <div class="product-long-description">${prod.description}</div>
          <button class="btn cart-special-button" onclick="alert('Added to cart!')">Add To Cart</button>
        </div>
      </div>
    `;
  };
  const card = prodsCard(product);
  document.querySelector("#detailsRowContainer").innerHTML = card;
};

displayProds();