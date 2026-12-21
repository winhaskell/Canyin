<button class="add-to-cart-btn" data-id="${item.id}">
    <i class="fas fa-plus"></i>
    <span>加入我的点餐</span>
</button>

------------------------------------------------------------------------------------------




        <div class="menu-card" data-category="${item.category}">
            <img src="${item.image}" alt="${item.name}" class="menu-card-image">
            <div class="menu-card-content">
                ${badgeHTML}
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-description">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">¥${item.price}</span>
                </div>
            </div>
        </div>
    `;
}
