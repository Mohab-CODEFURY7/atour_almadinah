// بيانات المنتجات (يمكنك تعديلها أو جلبها من قاعدة بيانات لاحقاً)
const products = [
    {
        id: 1,
        name: "عطر المدينة الذهبي",
        price: 150,
        image: "perfume1.jpg",
        discount: 10 // نسبة الخصم
    },
    {
        id: 2,
        name: "عطر سوهاج الفاخر",
        price: 200,
        image: "perfume2.jpg",
        discount: 0
    },
    {
        id: 3,
        name: "عطر الورود الشرقية",
        price: 180,
        image: "perfume3.jpg",
        discount: 15
    }
];

const productsList = document.getElementById('products-list');
const cartBtn = document.getElementById('cart-btn');
const cartModal = document.getElementById('cart-modal');
const closeCartBtn = document.getElementById('close-cart-btn');
const cartItemsDiv = document.getElementById('cart-items');
const cartTotalSpan = document.getElementById('cart-total');
const cartCountSpan = document.getElementById('cart-count');

let cart = [];

function renderProducts() {
    productsList.innerHTML = '';
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        img.className = 'product-img';

        const title = document.createElement('h3');
        title.className = 'product-title';
        title.textContent = product.name;

        const price = document.createElement('p');
        price.className = 'product-price';
        let finalPrice = product.price;
        if (product.discount > 0) {
            finalPrice = Math.round(product.price * (1 - product.discount / 100));
            price.innerHTML = `<span style="text-decoration:line-through;color:#e57373;font-size:0.95rem;">${product.price}ج</span> <b>${finalPrice}ج</b>`;
        } else {
            price.textContent = `${product.price} جنيه`;
        }

        if (product.discount > 0) {
            const discount = document.createElement('div');
            discount.className = 'discount-label';
            discount.textContent = `خصم ${product.discount}%`;
            card.appendChild(discount);
        }

        const btn = document.createElement('button');
        btn.className = 'add-to-cart-btn';
        btn.textContent = 'أضف للسلة';
        btn.onclick = () => addToCart(product);

        card.appendChild(img);
        card.appendChild(title);
        card.appendChild(price);
        card.appendChild(btn);

        productsList.appendChild(card);
    });
}

function addToCart(product) {
    const found = cart.find(item => item.id === product.id);
    if (found) {
        found.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }
    updateCartCount();
}

function updateCartCount() {
    cartCountSpan.textContent = cart.reduce((sum, item) => sum + item.qty, 0);
}

cartBtn.onclick = function() {
    renderCart();
    cartModal.classList.add('active');
};

closeCartBtn.onclick = function() {
    cartModal.classList.remove('active');
};

function renderCart() {
    cartItemsDiv.innerHTML = '';
    let total = 0;
    if (cart.length === 0) {
        cartItemsDiv.innerHTML = '<p>سلة التسوق فارغة.</p>';
    } else {
        cart.forEach(item => {
            let itemPrice = item.price;
            if (item.discount > 0) {
                itemPrice = Math.round(item.price * (1 - item.discount / 100));
            }
            total += itemPrice * item.qty;

            const div = document.createElement('div');
            div.style.marginBottom = '12px';
            div.innerHTML = `
                <b>${item.name}</b> × ${item.qty}
                <span style="color:#a06c53;">${itemPrice * item.qty}ج</span>
                <button style="margin-right:8px;" onclick="removeFromCart(${item.id})">حذف</button>
            `;
            cartItemsDiv.appendChild(div);
        });
    }
    cartTotalSpan.textContent = total;
}

// حذف منتج من السلة
window.removeFromCart = function(id) {
    cart = cart.filter(item => item.id !== id);
    updateCartCount();
    renderCart();
};

renderProducts();
updateCartCount();