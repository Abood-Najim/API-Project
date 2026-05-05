window.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.top-navigation');
  if (navbar) {
    const height = navbar.offsetHeight;
    document.body.style.paddingTop = height + 'px';
  }
});

const getProds = async () => {
  const params = new URLSearchParams(location.search);
  const name = params.get("category");
  const response = await axios.get(`https://dummyjson.com/products/category/${name}?limit=10`);
  return response.data.products;
};

const displayProds = async () => {
  const product = await getProds();
  product.sort((a, b) => a.price - b.price);
  const prodsCard = (prod) => {
    return `
      <div class="card product-item text-center d-flex justify-content-center flex-column align-items-center" style="width:25rem">
        <img src="${prod.thumbnail}" class="card-img-top product-img-top" alt="" />
        <div class="card-body d-flex flex-column">
          <h5 class="product-brand card-title mb-3">${prod.brand}</h5>
          <span class="product-price">$${prod.price}</span>
          <span class="product-rating">${prod.rating}</span>
          <p class="star-rating">★★★★</p>
          <a href="details.html?category=${prod.id}" class="btn detail-btn mt-auto">Details</a>
        </div>
      </div>
    `;
  };
  const card = product.map((pro) => prodsCard(pro)).join("");
  document.querySelector("#productsRowContainer").innerHTML = card;
};

displayProds();