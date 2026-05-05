const products = [
    {
        name: "RPG Game Background - Vol 1",
        price: "Rp6.519.000",
        oldPrice: "Rp7.499.000",
        discount: "13%",
        img: "img/bg (1).jpg" // Menggunakan aset dari folder img Anda
    },
    {
        name: "Ambient Sound: Pedesaan",
        price: "Rp5.479.000",
        oldPrice: "Rp6.499.000",
        discount: "15%",
        img: "img/bg (2).jpg"
    },
    {
        name: "Cyberpunk City SFX",
        price: "Rp1.753.000",
        oldPrice: "Rp2.199.000",
        discount: "16%",
        img: "img/bg (3).jpg"
    },
    {
        name: "BGM Peperangan Kolosal",
        price: "Rp4.385.000",
        oldPrice: "Rp5.499.000",
        discount: "20%",
        img: "img/bg (4).png"
    }
];

function renderProducts() {
    const grid = document.getElementById('productGrid');
    grid.innerHTML = ""; // Bersihkan grid
    
    products.forEach(p => {
        const card = `
            <div class="product-card">
                <img src="${p.img}" class="product-img" alt="${p.name}">
                <div class="product-info">
                    <p class="product-name">${p.name}</p>
                    <div class="price-row">
                        <span class="product-price">${p.price}</span>
                    </div>
                    <div style="margin-top: 5px;">
                        <span class="discount-tag">${p.discount} OFF</span>
                        <span class="old-price">${p.oldPrice}</span>
                    </div>
                    <button class="btn btn-secondary btn-sm" style="width: 100%; margin-top: 15px;">Lihat Detail</button>
                </div>
            </div>
        `;
        grid.innerHTML += card;
    });
}

document.addEventListener('DOMContentLoaded', renderProducts);