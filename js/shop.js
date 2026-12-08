fetch("./data/shop.json")
  .then(response => response.json())
  .then(data => {
    console.log(data);
    console.log(data.map(item => item.title + " — " + item.price).join(""));

    document.querySelector("#node_for_insert").innerHTML = data
      .map(product => `
        <li class="card">
          <div>
            <img src="${product.img}" alt="${product.title}" class="card-img">
            <h3>${product.title}</h3>
            <p class="margin_01rem">${product.description}</p>
          </div>
          <div>
            <div class="card-price">Цена: ${product.price}</div>
            <input type="hidden" name="vendor_code" value="${product.vendor_code}">
            <p>Заказать: <input type="number" name="amount" value="0" min="0" class="amount-input"> шт.</p>
          </div>
        </li>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить каталог товаров:", error));