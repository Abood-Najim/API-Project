window.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.top-navigation');
  if (navbar) {
    const height = navbar.offsetHeight;
    document.body.style.paddingTop = height + 'px';
  }
});

const getAPI = async () => {
  const response = await axios.get("https://dummyjson.com/products/category-list");
  return response.data;
};

const displayAPI = async () => {
  const categories = await getAPI();
  const categoryCard = (name) => {
    return `
      <a class="category-card card col-4 my-3" style="width: 18rem; text-decoration: none;" href="products.html?category=${name}">
        <div class="card-body d-flex flex-column text-center">
          <p class="category-name card-text">${name}</p>
        </div>
      </a>
    `;
  };
  const cards = categories.map(category => categoryCard(category)).join("");
  document.querySelector("#categoriesContainer").innerHTML = cards;
};

displayAPI();