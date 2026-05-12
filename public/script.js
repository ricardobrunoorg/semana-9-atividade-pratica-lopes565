const data = {
  produtos: [
    {
      id: 1,
      nome: "iPhone 14",
      preco: 5000,
      categoria: "Celulares",
      imagem: "14.jpg",
      descricao: "Celular Apple",
      emEstoque: true
    },
    {
      id: 2,
      nome: "Galaxy S23",
      preco: 4200,
      categoria: "Celulares",
      imagem: "s23.jpg",
      descricao: "Celular Samsung",
      emEstoque: true
    },
    {
      id: 3,
      nome: "Notebook Dell",
      preco: 3500,
      categoria: "Notebooks",
      imagem: "dell.jpg",
      descricao: "Notebook para estudos",
      emEstoque: true
    },
    {
      id: 4,
      nome: "Mouse Gamer",
      preco: 200,
      categoria: "Acessórios",
      imagem: "mouse.jpg",
      descricao: "Mouse RGB",
      emEstoque: true
    },
    {
      id: 5,
      nome: "Teclado Mecânico",
      preco: 350,
      categoria: "Acessórios",
      imagem: "teclado.jpg",
      descricao: "Teclado gamer",
      emEstoque: false
    },
    {
      id: 6,
      nome: "PlayStation 5",
      preco: 4500,
      categoria: "Games",
      imagem: "p5.jpg",
      descricao: "Console Sony",
      emEstoque: true
    },
    {
      id: 7,
      nome: "Xbox Series X",
      preco: 4300,
      categoria: "Games",
      imagem: "xbox.jpg",
      descricao: "Console Microsoft",
      emEstoque: true
    },
    {
      id: 8,
      nome: "MacBook Air",
      preco: 8000,
      categoria: "Notebooks",
      imagem: "mac.jpg",
      descricao: "Notebook Apple",
      emEstoque: false
    }
  ]
};

const productList = document.getElementById("product-list");
const productDetails = document.getElementById("product-details");

const searchInput = document.querySelector("#search");
const categorySelect = document.querySelector("#category");
const btnRender = document.querySelector("#btnRender");

function formatPrice(preco) {
  return `R$ ${preco.toFixed(2)}`;
}

function createProductCard(produto) {

  const card = document.createElement("div");

  card.classList.add("card");

  card.setAttribute("data-id", produto.id);

  card.style.backgroundColor = "white";

  const img = document.createElement("img");
  img.src = produto.imagem;

  const title = document.createElement("h3");
  title.textContent = produto.nome;

  const price = document.createElement("p");
  price.textContent = formatPrice(produto.preco);

  const category = document.createElement("p");
  category.textContent = produto.categoria;

  const detailsBtn = document.createElement("button");
  detailsBtn.textContent = "Ver detalhes";

  detailsBtn.addEventListener("click", () => {
    showProductDetails(produto);
  });

  const highlightBtn = document.createElement("button");
  highlightBtn.textContent = "Destacar";

  highlightBtn.addEventListener("click", () => {
    card.classList.toggle("highlight");
  });

  card.appendChild(img);
  card.appendChild(title);
  card.appendChild(price);
  card.appendChild(category);
  card.appendChild(detailsBtn);
  card.appendChild(highlightBtn);

  return card;
}

function renderProducts(produtos) {

  productList.innerHTML = "";

  produtos.forEach(produto => {
    const card = createProductCard(produto);
    productList.appendChild(card);
  });
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    console.log(card.getAttribute("data-id"));

    card.style.transition = "0.3s";
  });
}

function renderCategories() {

  const categorias = [...new Set(data.produtos.map(p => p.categoria))];

  categorias.forEach(cat => {

    const option = document.createElement("option");

    option.value = cat;
    option.textContent = cat;

    categorySelect.appendChild(option);
  });
}

function showProductDetails(produto) {

  productDetails.innerHTML = `
    <h2>${produto.nome}</h2>

    <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>

    <p><strong>Categoria:</strong> ${produto.categoria}</p>

    <p><strong>Estoque:</strong>
      ${produto.emEstoque ? "Disponível" : "Indisponível"}
    </p>

    <p>${produto.descricao}</p>
  `;
}

function filterProducts() {

  const searchText = searchInput.value.toLowerCase();

  const selectedCategory = categorySelect.value;

  return data.produtos.filter(produto => {

    const matchesText =
      produto.nome.toLowerCase().includes(searchText);

    const matchesCategory =
      selectedCategory === "Todas" ||
      produto.categoria === selectedCategory;

    return matchesText && matchesCategory;
  });
}

searchInput.addEventListener("input", () => {
  renderProducts(filterProducts());
});

categorySelect.addEventListener("change", () => {
  renderProducts(filterProducts());
});

btnRender.addEventListener("click", () => {
  renderProducts(filterProducts());
});

renderCategories();
renderProducts(data.produtos);