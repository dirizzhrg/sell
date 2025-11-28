document.addEventListener('DOMContentLoaded', () => {
    // 1. ตัวแปรสำหรับ Modal (ตะกร้า)
    const cartModal = document.getElementById('cart-modal');
    const cartBtn = document.getElementById('cart-btn');
    const closeBtn = document.querySelector('.close-btn');

    // เปิด/ปิด Modal
    cartBtn.onclick = () => {
        cartModal.style.display = 'block';
    }
    closeBtn.onclick = () => {
        cartModal.style.display = 'none';
    }
    window.onclick = (event) => {
        if (event.target === cartModal) {
            cartModal.style.display = 'none';
        }
    }

    // 2. ตัวแปรสำหรับรายการสินค้าในตะกร้า
    let cart = []; 

    // ฟังก์ชันอัพเดตการแสดงผลตะกร้า (แก้ไขแล้ว: เพิ่มรูปภาพ)
    const updateCartDisplay = () => {
        const cartItemsList = document.getElementById('cart-items');
        const cartCountSpan = document.getElementById('cart-count');
        const cartTotalSpan = document.getElementById('cart-total-amount');

        // ล้างรายการเดิม
        cartItemsList.innerHTML = '';

        let total = 0;
        let totalItems = 0;

        cart.forEach(item => {
            const listItem = document.createElement('li');
            
            // สร้างรายการในตะกร้า: รูปภาพ + ชื่อสินค้า + ราคารวม
            listItem.innerHTML = `
                <div class="cart-item-details">
                    <img src="${item.imageSrc}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-text">
                        <span>${item.name}</span>
                        <span class="cart-quantity">${item.quantity} ชิ้น @ ${item.price.toLocaleString()} THB</span>
                    </div>
                </div>
                <span class="cart-item-price">${(item.price * item.quantity).toLocaleString()} THB</span>
            `;
            cartItemsList.appendChild(listItem);

            total += item.price * item.quantity;
            totalItems += item.quantity;
        });

        // หากตะกร้าว่าง
        if (cart.length === 0) {
             const emptyMessage = document.createElement('li');
             emptyMessage.textContent = 'ตะกร้าสินค้าว่างเปล่า 🙁';
             emptyMessage.style.justifyContent = 'center';
             emptyMessage.style.fontWeight = 'bold';
             cartItemsList.appendChild(emptyMessage);
        }

        // อัพเดตจำนวนสินค้าที่ปุ่มด้านบนและราคารวม
        cartCountSpan.textContent = totalItems;
        cartTotalSpan.textContent = total.toLocaleString();
    }

    // 3. จัดการการคลิกปุ่ม 'เพิ่มลงตะกร้า' (แก้ไขแล้ว: เพิ่มการเก็บ src รูปภาพ)
    document.querySelectorAll('.add-to-cart-btn').forEach(button => {
        button.addEventListener('click', (event) => {
            const productCard = event.target.closest('.product-card');
            const name = productCard.getAttribute('data-name');
            const price = parseInt(productCard.getAttribute('data-price'));
            
            // ดึง URL รูปภาพจากแท็ก <img> ที่อยู่ใน product-image
            const imageSrc = productCard.querySelector('.product-image img').getAttribute('src');

            const existingItem = cart.find(item => item.name === name);

            if (existingItem) {
                existingItem.quantity += 1; // ถ้ามีอยู่แล้วให้เพิ่มจำนวน
            } else {
                // เก็บ imageSrc เข้าไปใน object สินค้าใหม่
                cart.push({ name, price, quantity: 1, imageSrc }); 
            }

            alert(`✅ เพิ่ม ${name} เข้าตะกร้าแล้ว!`);
            updateCartDisplay();
        });
    });

    // 4. จัดการปุ่ม 'สั่งซื้อสินค้า'
    document.querySelector('.checkout-btn').addEventListener('click', () => {
        if (cart.length > 0) {
            alert('🎉 สั่งซื้อสำเร็จ! ขอบคุณที่อุดหนุนครับ/ค่ะ (ในเว็บจริงจะพาไปหน้าชำระเงิน)');
            cart = []; // ล้างตะกร้าหลังการสั่งซื้อ
            updateCartDisplay();
            cartModal.style.display = 'none'; // ปิด Modal
        } else {
            alert('ตะกร้าสินค้าว่างเปล่า กรุณาเลือกสินค้าก่อน!');
        }
    });

    updateCartDisplay(); 
});