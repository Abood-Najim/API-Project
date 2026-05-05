let allProducts = [];
let currentPage = 1;
let itemsPerPage = 12;
let currentSortBy = 'title';
let currentSortOrder = 'asc';

window.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.top-navigation');
  if (navbar) {
    const height = navbar.offsetHeight;
    document.body.style.paddingTop = height + 'px';
  }
  fetchAllProducts();
  document.getElementById('applySortBtn').addEventListener('click', applySorting);
});

const fetchAllProducts = async () => {
  try {
    const response = await axios.get('https://dummyjson.com/products?limit=100');
    allProducts = response.data.products;
    applySorting();
  } catch (error) {
    console.error('Error fetching products:', error);
  }
};

const applySorting = () => {
  currentSortBy = document.getElementById('sortBy').value;
  currentSortOrder = document.getElementById('sortOrder').value;
  currentPage = 1;
  sortAndDisplayProducts();
};

const sortAndDisplayProducts = () => {
  let sortedProducts = [...allProducts];
  
  if (currentSortBy === 'title') {
    sortedProducts.sort((a, b) => {
      if (currentSortOrder === 'asc') {
        return a.title.localeCompare(b.title);
      } else {
        return b.title.localeCompare(a.title);
      }
    });
  } else if (currentSortBy === 'price') {
    sortedProducts.sort((a, b) => {
      if (currentSortOrder === 'asc') {
        return a.price - b.price;
      } else {
        return b.price - a.price;
      }
    });
  }
  
  displayProductsWithPagination(sortedProducts);
};

const displayProductsWithPagination = (products) => {
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const productsToShow = products.slice(startIndex, endIndex);
  
  displayProducts(productsToShow);
  displayPagination(totalPages);
};

const displayProducts = (products) => {
  const container = document.getElementById('allProductsContainer');
  const prodsCard = (prod) => {
    return `
      <div class="card product-item text-center d-flex justify-content-center flex-column align-items-center" style="width:25rem">
        <img src="${prod.thumbnail}" class="card-img-top product-img-top" alt="${prod.title}" />
        <div class="card-body d-flex flex-column">
          <h5 class="product-brand card-title mb-3">${prod.title}</h5>
          <span class="product-price">$${prod.price}</span>
          <span class="product-rating">${prod.rating}</span>
          <p class="star-rating">★★★★</p>
          <a href="details.html?category=${prod.id}" class="btn detail-btn mt-auto">Details</a>
        </div>
      </div>
    `;
  };
  const card = products.map((pro) => prodsCard(pro)).join("");
  container.innerHTML = card;
};

const displayPagination = (totalPages) => {
  const paginationContainer = document.getElementById('paginationContainer');
  let paginationHtml = '';
  
  paginationHtml += `
    <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
      <a class="page-link" href="#" data-page="${currentPage - 1}">Previous</a>
    </li>
  `;
  
  const maxVisible = 5;
  let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
  let endPage = Math.min(totalPages, startPage + maxVisible - 1);
  
  if (endPage - startPage + 1 < maxVisible) {
    startPage = Math.max(1, endPage - maxVisible + 1);
  }
  
  for (let i = startPage; i <= endPage; i++) {
    paginationHtml += `
      <li class="page-item ${currentPage === i ? 'active' : ''}">
        <a class="page-link" href="#" data-page="${i}">${i}</a>
      </li>
    `;
  }
  
  paginationHtml += `
    <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
      <a class="page-link" href="#" data-page="${currentPage + 1}">Next</a>
    </li>
  `;
  
  paginationContainer.innerHTML = paginationHtml;
  
  document.querySelectorAll('.page-link').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const page = parseInt(link.getAttribute('data-page'));
      if (page && page >= 1 && page <= totalPages) {
        currentPage = page;
        sortAndDisplayProducts();
      }
    });
  });
};