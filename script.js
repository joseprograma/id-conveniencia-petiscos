/* ==========================================
   ID CONVENIÊNCIA
   SISTEMA DE PEDIDOS
========================================== */


const WHATSAPP_NUMBER = "559898970081874";

const DELIVERY_FEE = 2;


const productImages = {

  1: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  2: "https://images.unsplash.com/photo-1558030006-450675393462?auto=format&fit=crop&w=900&q=80",
  3: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?auto=format&fit=crop&w=900&q=80",
  4: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  5: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
  6: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?auto=format&fit=crop&w=900&q=80",
  7: "https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=900&q=80",
  8: "https://images.unsplash.com/photo-1529042410759-befb1204b468?auto=format&fit=crop&w=900&q=80",
  9: "https://images.unsplash.com/photo-1626628577132-f1e88acdd92c?auto=format&fit=crop&w=900&q=80",
  10: "https://images.unsplash.com/photo-1676159434937-c7b51a52ff5a?auto=format&fit=crop&w=900&q=80",
  11: "https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=900&q=80",
  12: "https://images.unsplash.com/photo-1629203849746-7357277a421b?auto=format&fit=crop&w=900&q=80"

};


/* ==========================================
   PRODUTOS
========================================== */

const products = [

  {
    id: 1,
    name: "Chá de Dentro Trinchada com Fritas",
    price: 42,
    category: "porcoes",
    badge: "Porção",
    description:
      "Chá de dentro trinchada acompanhada de batata frita."
  },

  {
    id: 2,
    name: "Filé com Fritas",
    price: 45,
    category: "porcoes",
    badge: "Porção",
    description:
      "Filé preparado com batatas fritas crocantes."
  },

  {
    id: 3,
    name: "Camarão Empanado Frito",
    price: 55,
    category: "petiscos",
    badge: "Especial",
    description:
      "Camarões empanados e fritos, preparados para compartilhar."
  },

  {
    id: 4,
    name: "Fraldinha com Fritas",
    price: 40,
    category: "porcoes",
    badge: "Porção",
    description:
      "Fraldinha acompanhada de deliciosas batatas fritas."
  },

  {
    id: 5,
    name: "Batata Frita com Queijo",
    price: 35,
    category: "petiscos",
    badge: "Favorito",
    description:
      "Batata frita coberta com queijo."
  },

  {
    id: 6,
    name: "Calabresa Acebolada",
    price: 25,
    category: "petiscos",
    badge: "Petisco",
    description:
      "Calabresa acebolada preparada na hora."
  },

  {
    id: 7,
    name: "Nuggets",
    price: 30,
    category: "petiscos",
    badge: "Petisco",
    description:
      "Nuggets crocantes acompanhados de molho."
  },

  {
    id: 8,
    name: "Torresmo",
    price: 35,
    category: "petiscos",
    badge: "Tradicional",
    description:
      "Torresmo crocante servido com limão."
  },

  {
    id: 9,
    name: "Tábua de Frios",
    price: 37,
    category: "petiscos",
    badge: "Especial",
    description:
      "Seleção de frios perfeita para compartilhar."
  },

  {
    id: 10,
    name: "Suco Natural de Frutas",
    price: 6,
    category: "sucos",
    badge: "Natural",
    description:
      "Suco natural de frutas. Copo de 320 ml."
  },

  {
    id: 11,
    name: "Água Mineral",
    price: 4,
    category: "bebidas",
    badge: "Bebida",
    description:
      "Água mineral gelada."
  },

  {
    id: 12,
    name: "Refrigerante Lata",
    price: 6,
    category: "bebidas",
    badge: "Bebida",
    description:
      "Refrigerante gelado."
  }

];


/* ==========================================
   CARRINHO
========================================== */

let cart =
  JSON.parse(
    localStorage.getItem("id-conveniencia-cart")
  ) || [];


let orderType = "Entrega";


/* ==========================================
   ELEMENTOS
========================================== */

const productsGrid =
  document.getElementById(
    "productsGrid"
  );


const cartDrawer =
  document.getElementById(
    "cartDrawer"
  );


const cartOverlay =
  document.getElementById(
    "cartOverlay"
  );


const cartItems =
  document.getElementById(
    "cartItems"
  );


const cartCount =
  document.getElementById(
    "cartCount"
  );


const cartSubtotal =
  document.getElementById(
    "cartSubtotal"
  );


const addressField =
  document.getElementById(
    "addressField"
  );


/* ==========================================
   DINHEIRO
========================================== */

function money(value) {

  return value.toLocaleString(
    "pt-BR",
    {
      style: "currency",
      currency: "BRL"
    }
  );

}


/* ==========================================
   ENCONTRAR PRODUTO
========================================== */

function getProductById(id) {

  return products.find(
    product =>
      product.id === id
  );

}


/* ==========================================
   NOME DA CATEGORIA
========================================== */

function getCategoryLabel(category) {

  const labels = {

    porcoes: "Porção",

    petiscos: "Petisco",

    bebidas: "Bebida",

    sucos: "Suco"

  };


  return labels[category]
    || category;

}


/* ==========================================
   TAXA DE ENTREGA
========================================== */

function getDeliveryFee() {

  if (
    orderType === "Entrega"
    && cart.length
  ) {

    return DELIVERY_FEE;

  }


  return 0;

}


/* ==========================================
   RENDERIZAR PRODUTOS
========================================== */

function renderProducts(
  category = "todos"
) {

  const filteredProducts =
    category === "todos"
      ? products
      : products.filter(
          product =>
            product.category ===
            category
        );


  productsGrid.innerHTML =
    filteredProducts
      .map(product => {

        return `

          <article class="product-card">

            <img
              class="product-image"
              src="${productImages[product.id]}"
              alt="${product.name}"
              loading="lazy"
            >

            <div class="product-card-content">

              <div class="product-card-top">

                <span class="product-badge">
                  ${product.badge}
                </span>

                <span class="product-category">
                  ${getCategoryLabel(
                    product.category
                  )}
                </span>

              </div>


              <h3>
                ${product.name}
              </h3>


              <p>
                ${product.description}
              </p>


              <div class="product-bottom">

                <span class="product-price">
                  ${money(product.price)}
                </span>


                <button
                  class="add-button"
                  type="button"
                  data-id="${product.id}"
                  aria-label="Adicionar ${product.name}"
                >

                  <i class="fa-solid fa-plus"></i>

                </button>

              </div>

            </div>

          </article>

        `;

      })
      .join("");


  document
    .querySelectorAll(
      ".add-button"
    )
    .forEach(button => {

      button.addEventListener(
        "click",
        () => {

          addToCart(
            Number(
              button.dataset.id
            )
          );

        }
      );

    });

}


/* ==========================================
   ADICIONAR AO CARRINHO
========================================== */

function addToCart(productId) {

  const item =
    cart.find(
      product =>
        product.id ===
        productId
    );


  if (item) {

    item.quantity += 1;

  } else {

    cart.push({

      ...getProductById(
        productId
      ),

      quantity: 1

    });

  }


  saveCart();

  openCart();

}


/* ==========================================
   ALTERAR QUANTIDADE
========================================== */

function updateQuantity(
  productId,
  amount
) {

  const item =
    cart.find(
      product =>
        product.id ===
        productId
    );


  if (!item) {

    return;

  }


  item.quantity += amount;


  if (
    item.quantity <= 0
  ) {

    cart =
      cart.filter(
        product =>
          product.id !==
          productId
      );

  }


  saveCart();

}


/* ==========================================
   REMOVER ITEM
========================================== */

function removeItem(productId) {

  cart =
    cart.filter(
      product =>
        product.id !==
        productId
    );


  saveCart();

}


/* ==========================================
   SALVAR
========================================== */

function saveCart() {

  localStorage.setItem(
    "id-conveniencia-cart",
    JSON.stringify(cart)
  );


  renderCart();

}


/* ==========================================
   RENDERIZAR CARRINHO
========================================== */

function renderCart() {

  const totalItems =
    cart.reduce(
      (sum, item) =>
        sum + item.quantity,
      0
    );


  const subtotal =
    cart.reduce(
      (sum, item) =>
        sum +
        item.price *
          item.quantity,
      0
    );


  const deliveryFee =
    getDeliveryFee();


  const total =
    subtotal +
    deliveryFee;


  cartCount.textContent =
    totalItems;


  cartSubtotal.textContent =
    money(total);


  document
    .getElementById("deliveryFeeText")
    .textContent =
      orderType === "Entrega"
        ? "Taxa de entrega: R$ 2,00"
        : orderType === "Consumo no local"
          ? "Sem taxa para consumo no local"
          : "Sem taxa para retirada";


  if (!cart.length) {

    cartItems.innerHTML = `

      <div class="empty-cart">

        <i class="fa-solid fa-basket-shopping"></i>

        <p>
          Seu carrinho está vazio.
        </p>

      </div>

    `;

    return;

  }


  cartItems.innerHTML =
    cart
      .map(item => {

        return `

          <div class="cart-item">

            <div>

              <strong>
                ${item.name}
              </strong>

              <p>
                ${money(
                  item.price *
                  item.quantity
                )}
              </p>


              <div class="quantity">

                <button
                  data-action="minus"
                  data-id="${item.id}"
                  type="button"
                >
                  -
                </button>


                <strong>
                  ${item.quantity}
                </strong>


                <button
                  data-action="plus"
                  data-id="${item.id}"
                  type="button"
                >
                  +
                </button>

              </div>

            </div>


            <button
              class="remove-button"
              data-action="remove"
              data-id="${item.id}"
              type="button"
              aria-label="Remover ${item.name}"
            >

              <i class="fa-solid fa-trash"></i>

            </button>

          </div>

        `;

      })
      .join("");


  cartItems
    .querySelectorAll(
      "button[data-action]"
    )
    .forEach(button => {

      const productId =
        Number(
          button.dataset.id
        );


      const action =
        button.dataset.action;


      button.addEventListener(
        "click",
        () => {

          if (
            action === "plus"
          ) {

            updateQuantity(
              productId,
              1
            );

          }


          if (
            action === "minus"
          ) {

            updateQuantity(
              productId,
              -1
            );

          }


          if (
            action === "remove"
          ) {

            removeItem(
              productId
            );

          }

        }
      );

    });

}


/* ==========================================
   ABRIR CARRINHO
========================================== */

function openCart() {

  cartDrawer.classList.add(
    "show"
  );


  cartOverlay.classList.add(
    "show"
  );


  cartDrawer.setAttribute(
    "aria-hidden",
    "false"
  );


  document.body.classList.add(
    "no-scroll"
  );

}


/* ==========================================
   FECHAR CARRINHO
========================================== */

function closeCart() {

  cartDrawer.classList.remove(
    "show"
  );


  cartOverlay.classList.remove(
    "show"
  );


  cartDrawer.setAttribute(
    "aria-hidden",
    "true"
  );


  document.body.classList.remove(
    "no-scroll"
  );

}


/* ==========================================
   FINALIZAR PEDIDO
========================================== */

function finishOrder() {

  if (!cart.length) {

    alert(
      "Adicione pelo menos um item ao carrinho."
    );

    return;

  }


  const name =
    document
      .getElementById(
        "customerName"
      )
      .value
      .trim();


  const address =
    document
      .getElementById(
        "customerAddress"
      )
      .value
      .trim();


  const payment =
    document
      .getElementById(
        "paymentMethod"
      )
      .value;


  const notes =
    document
      .getElementById(
        "orderNotes"
      )
      .value
      .trim();


  if (!name) {

    alert(
      "Digite seu nome."
    );

    return;

  }


  if (
    orderType === "Entrega"
    && !address
  ) {

    alert(
      "Digite o endereço da entrega."
    );

    return;

  }


  const subtotal =
    cart.reduce(
      (sum, item) =>
        sum +
        item.price *
          item.quantity,
      0
    );


  const deliveryFee =
    orderType === "Entrega"
      ? DELIVERY_FEE
      : 0;


  const total =
    subtotal +
    deliveryFee;


  const itemsText =
    cart
      .map(item => {

        return `- ${item.quantity}x ${item.name} - ${money(
          item.price *
          item.quantity
        )}`;

      })
      .join("\n");


  const message = [

    "Olá! Quero fazer um pedido na ID Conveniência:",

    "",

    itemsText,

    "",

    `Subtotal: ${money(
      subtotal
    )}`,

    orderType === "Entrega"
      ? `Taxa de entrega: ${money(
          deliveryFee
        )}`
      : "Taxa de entrega: R$ 0,00",

    `Total: ${money(
      total
    )}`,

    `Tipo do pedido: ${orderType}`,

    `Nome: ${name}`,

    orderType === "Entrega"
      ? `Endereço: ${address}`
      : orderType === "Consumo no local"
        ? "Pedido para consumo no local"
        : "Retirada no local",

    `Pagamento: ${payment}`,

    notes
      ? `Observações: ${notes}`
      : "Observações: nenhuma",

    "",

    "Pode confirmar meu pedido?"

  ].join("\n");


  const url =
    `https://wa.me/${WHATSAPP_NUMBER}` +
    `?text=${encodeURIComponent(
      message
    )}`;


  window.open(
    url,
    "_blank"
  );

}


/* ==========================================
   EVENTOS
========================================== */

document
  .getElementById(
    "openCartBtn"
  )
  .addEventListener(
    "click",
    openCart
  );


document
  .getElementById(
    "closeCartBtn"
  )
  .addEventListener(
    "click",
    closeCart
  );


document
  .getElementById(
    "finishOrderBtn"
  )
  .addEventListener(
    "click",
    finishOrder
  );


cartOverlay.addEventListener(
  "click",
  closeCart
);


/* ==========================================
   FILTROS
========================================== */

document
  .querySelectorAll(
    ".filter"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        document
          .querySelectorAll(
            ".filter"
          )
          .forEach(item => {

            item.classList.remove(
              "active"
            );

          });


        button.classList.add(
          "active"
        );


        renderProducts(
          button.dataset.category
        );

      }
    );

  });


/* ==========================================
   ENTREGA / RETIRADA
========================================== */

document
  .querySelectorAll(
    ".order-type"
  )
  .forEach(button => {

    button.addEventListener(
      "click",
      () => {

        document
          .querySelectorAll(
            ".order-type"
          )
          .forEach(item => {

            item.classList.remove(
              "active"
            );

          });


        button.classList.add(
          "active"
        );


        orderType =
          button.dataset.type;


        addressField.style.display =
          orderType === "Entrega"
            ? "grid"
            : "none";


        renderCart();

      }
    );

  });


/* ==========================================
   ESC FECHA O CARRINHO
========================================== */

window.addEventListener(
  "keydown",
  event => {

    if (
      event.key === "Escape"
    ) {

      closeCart();

    }

  }
);


/* ==========================================
   INICIALIZAÇÃO
========================================== */

renderProducts();

renderCart();


const heroSlides = document.querySelectorAll(".hero-slider img");
const heroDots = document.querySelectorAll(".hero-slider-dots span");


if (heroSlides.length) {

  let activeHeroSlide = 0;

  setInterval(() => {

    heroSlides[activeHeroSlide].classList.remove("active");
    heroDots[activeHeroSlide].classList.remove("active");

    activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;

    heroSlides[activeHeroSlide].classList.add("active");
    heroDots[activeHeroSlide].classList.add("active");

  }, 4500);

}
