// Hàm chuyển đến trang checkout
function goToCheckout() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    if (cart.length === 0) {
        alert('Giỏ hàng trống! Vui lòng thêm sản phẩm trước khi thanh toán.');
        return;
    }
    window.location.href = 'checkout.html';
}

document.addEventListener('DOMContentLoaded', () => {
    // === KHỞI TẠO BIẾN ===
    const addToCartButtons = document.querySelectorAll('.add-to-cart');
    const cartCountElements = document.querySelectorAll('#cart-count');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartSummarySection = document.getElementById('cart-summary-section');
    const cartEmptyMessage = document.getElementById('cart-empty-message');
    const cartTotalPriceElement = document.getElementById('cart-total-price');

    // Lấy giỏ hàng từ localStorage hoặc khởi tạo mảng rỗng
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // === CÁC HÀM XỬ LÝ ===

    // Hàm lưu giỏ hàng vào localStorage
    function saveCart() {
        localStorage.setItem('cart', JSON.stringify(cart));
    }

    // Hàm cập nhật số lượng trên icon giỏ hàng
    function updateCartIcon() {
        const totalCount = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCountElements.forEach(el => el.textContent = totalCount);
    }

    // Hàm định dạng tiền tệ
    function formatCurrency(number) {
        return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(number);
    }

    // Hàm render các sản phẩm trong trang giỏ hàng
    function renderCartItems() {
        if (!cartItemsContainer) return; // Chỉ chạy trên trang cart.html

        cartItemsContainer.innerHTML = ''; // Xóa các item cũ

        if (cart.length === 0) {
            cartEmptyMessage.style.display = 'block';
            cartSummarySection.style.display = 'none';
        } else {
            cartEmptyMessage.style.display = 'none';
            cartSummarySection.style.display = 'block';

            let totalPrice = 0;

            cart.forEach(item => {
                totalPrice += item.price * item.quantity;

                const cartItemElement = document.createElement('div');
                cartItemElement.classList.add('cart-item');
                cartItemElement.innerHTML = `
                    <div class="cart-item-info">
                        <img src="${item.image}" alt="${item.name}">
                        <div class="cart-item-details">
                            <h4>${item.name}</h4>
                            <p class="price">${formatCurrency(item.price)}</p>
                        </div>
                    </div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn" data-id="${item.id}" data-action="decrease">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" data-id="${item.id}" data-action="increase">+</button>
                        </div>
                        <button class="remove-item-btn" data-id="${item.id}">×</button>
                    </div>
                `;
                cartItemsContainer.appendChild(cartItemElement);
            });

            cartTotalPriceElement.textContent = formatCurrency(totalPrice);
        }
    }

    // Hàm xử lý thay đổi số lượng hoặc xóa sản phẩm trong giỏ hàng
    function handleCartActions(event) {
        const target = event.target;
        const productId = target.dataset.id;

        if (!productId) return;

        const item = cart.find(i => i.id === productId);
        if (!item) return;

        if (target.classList.contains('quantity-btn')) {
            const action = target.dataset.action;
            if (action === 'increase') {
                item.quantity++;
            } else if (action === 'decrease') {
                item.quantity--;
                if (item.quantity === 0) {
                    cart = cart.filter(i => i.id !== productId);
                }
            }
        }

        if (target.classList.contains('remove-item-btn')) {
            cart = cart.filter(i => i.id !== productId);
        }

        saveCart();
        updateCartIcon();
        renderCartItems();
    }

    // === GÁN SỰ KIỆN ===

    // Sự kiện cho các nút "Thêm vào giỏ"
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            const productCard = button.closest('.product-card');
            const product = {
                id: productCard.dataset.id,
                name: productCard.dataset.name,
                price: parseFloat(productCard.dataset.price),
                image: productCard.dataset.image,
            };

            const existingItem = cart.find(item => item.id === product.id);

            if (existingItem) {
                existingItem.quantity++;
            } else {
                cart.push({ ...product, quantity: 1 });
            }

            saveCart();
            updateCartIcon();

            // Animation phản hồi
            button.textContent = 'Đã thêm ✓';
            button.style.backgroundColor = '#d4af37';
            setTimeout(() => {
                button.textContent = 'Thêm vào giỏ';
                button.style.backgroundColor = '#222';
            }, 1000);
        });
    });

    // Sự kiện cho các nút trong trang giỏ hàng (+, -, xóa)
    if (cartItemsContainer) {
        cartItemsContainer.addEventListener('click', handleCartActions);
    }
    
    // === XỬ LÝ FORM (MÔ PHỎNG) ===

    // 1. Form Đăng ký
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        // Validation functions
        function validateEmail(email) {
            return email.endsWith('@gmail.com');
        }

        function validatePhone(phone) {
            const phoneRegex = /^\d{10}$/;
            return phoneRegex.test(phone);
        }

        function validatePassword(password) {
            return password.length >= 8;
        }

        // Real-time validation
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const passwordInput = document.getElementById('password');
        const confirmPasswordInput = document.getElementById('confirm-password');

        const emailError = document.getElementById('email-error');
        const phoneError = document.getElementById('phone-error');
        const passwordError = document.getElementById('password-error');
        const confirmError = document.getElementById('confirm-error');

        emailInput.addEventListener('blur', () => {
            if (emailInput.value && !validateEmail(emailInput.value)) {
                emailError.textContent = 'Email bắt buộc phải có đuôi @gmail.com';
                emailInput.style.borderColor = '#dc3545';
            } else {
                emailError.textContent = '';
                emailInput.style.borderColor = '#ddd';
            }
        });

        emailInput.addEventListener('input', () => {
            if (emailInput.value && validateEmail(emailInput.value)) {
                emailError.textContent = '';
                emailInput.style.borderColor = '#ddd';
            } else if (emailInput.value) {
                emailError.textContent = 'Email bắt buộc phải có đuôi @gmail.com';
                emailInput.style.borderColor = '#dc3545';
            } else {
                emailError.textContent = '';
                emailInput.style.borderColor = '#ddd';
            }
        });

        phoneInput.addEventListener('blur', () => {
            if (phoneInput.value && !validatePhone(phoneInput.value)) {
                phoneError.textContent = 'Số điện thoại bắt buộc phải có đúng 10 chữ số';
                phoneInput.style.borderColor = '#dc3545';
            } else {
                phoneError.textContent = '';
                phoneInput.style.borderColor = '#ddd';
            }
        });

        phoneInput.addEventListener('input', () => {
            const onlyDigits = phoneInput.value.replace(/[^\d]/g, '');
            phoneInput.value = onlyDigits;

            if (phoneInput.value && !validatePhone(phoneInput.value)) {
                phoneError.textContent = 'Số điện thoại bắt buộc phải có đúng 10 chữ số';
                phoneInput.style.borderColor = '#dc3545';
            } else if (phoneInput.value) {
                phoneError.textContent = '';
                phoneInput.style.borderColor = '#ddd';
            } else {
                phoneError.textContent = '';
                phoneInput.style.borderColor = '#ddd';
            }
        });

        passwordInput.addEventListener('blur', () => {
            if (passwordInput.value && !validatePassword(passwordInput.value)) {
                passwordError.textContent = 'Mật khẩu bắt buộc phải có ít nhất 8 ký tự';
                passwordInput.style.borderColor = '#dc3545';
            } else {
                passwordError.textContent = '';
                passwordInput.style.borderColor = '#ddd';
            }
        });

        passwordInput.addEventListener('input', () => {
            if (passwordInput.value && !validatePassword(passwordInput.value)) {
                passwordError.textContent = 'Mật khẩu bắt buộc phải có ít nhất 8 ký tự';
                passwordInput.style.borderColor = '#dc3545';
            } else if (passwordInput.value) {
                passwordError.textContent = '';
                passwordInput.style.borderColor = '#ddd';
            } else {
                passwordError.textContent = '';
                passwordInput.style.borderColor = '#ddd';
            }

            // Also check confirm password
            if (confirmPasswordInput.value) {
                if (passwordInput.value !== confirmPasswordInput.value) {
                    confirmError.textContent = 'Mật khẩu nhập lại không khớp';
                    confirmPasswordInput.style.borderColor = '#dc3545';
                } else {
                    confirmError.textContent = '';
                    confirmPasswordInput.style.borderColor = '#ddd';
                }
            }
        });

        confirmPasswordInput.addEventListener('input', () => {
            if (passwordInput.value && confirmPasswordInput.value !== passwordInput.value) {
                confirmError.textContent = 'Mật khẩu nhập lại không khớp';
                confirmPasswordInput.style.borderColor = '#dc3545';
            } else if (confirmPasswordInput.value) {
                confirmError.textContent = '';
                confirmPasswordInput.style.borderColor = '#ddd';
            } else {
                confirmError.textContent = '';
                confirmPasswordInput.style.borderColor = '#ddd';
            }
        });

        registerForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const email = emailInput.value;
            const phone = phoneInput.value;
            const password = passwordInput.value;
            const confirmPassword = confirmPasswordInput.value;

            // Validate all fields
            let isValid = true;

            if (!validateEmail(email)) {
                emailError.textContent = 'Email bắt buộc phải có đuôi @gmail.com';
                emailInput.style.borderColor = '#dc3545';
                isValid = false;
            }

            if (!validatePhone(phone)) {
                phoneError.textContent = 'Số điện thoại bắt buộc phải có đúng 10 chữ số';
                phoneInput.style.borderColor = '#dc3545';
                isValid = false;
            }

            if (!validatePassword(password)) {
                passwordError.textContent = 'Mật khẩu bắt buộc phải có ít nhất 8 ký tự';
                passwordInput.style.borderColor = '#dc3545';
                isValid = false;
            }

            if (password !== confirmPassword) {
                confirmError.textContent = 'Mật khẩu nhập lại không khớp';
                confirmPasswordInput.style.borderColor = '#dc3545';
                isValid = false;
            }

            if (isValid) {
                // Kiểm tra email đã tồn tại hay chưa
                const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
                const userExists = registeredUsers.some(user => user.email === email);
                
                if (userExists) {
                    emailError.textContent = 'Email này đã được đăng ký. Vui lòng sử dụng email khác.';
                    emailInput.style.borderColor = '#dc3545';
                    return;
                }
                
                // Lưu thông tin người dùng
                const newUser = {
                    fullname: document.getElementById('fullname').value,
                    email: email,
                    phone: phone,
                    password: password
                };
                
                registeredUsers.push(newUser);
                localStorage.setItem('registeredUsers', JSON.stringify(registeredUsers));
                
                alert('Đăng ký thành công! Bạn sẽ được chuyển đến trang đăng nhập.');
                window.location.href = 'login.html';
            }
        });
    }

    // 2. Form Đăng nhập
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const errorDiv = document.getElementById('login-error');
            
            // Lấy danh sách người dùng đã đăng ký
            const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers')) || [];
            
            // Kiểm tra xem email có trong danh sách không
            const user = registeredUsers.find(u => u.email === email);
            
            if (!user) {
                errorDiv.style.display = 'block';
                errorDiv.textContent = '❌ Email không tồn tại! Bạn chưa đăng ký. Vui lòng <a href="register.html" style="color: #721c24; font-weight: bold;">đăng ký tại đây</a>.';
                errorDiv.innerHTML = '❌ Email không tồn tại! Bạn chưa đăng ký. Vui lòng <a href="register.html" style="color: #721c24; font-weight: bold; text-decoration: underline;">đăng ký tại đây</a>.';
                return;
            }
            
            // Kiểm tra mật khẩu có chính xác không
            if (user.password !== password) {
                errorDiv.style.display = 'block';
                errorDiv.textContent = '❌ Mật khẩu không chính xác!';
                return;
            }
            
            // Đăng nhập thành công
            errorDiv.style.display = 'none';
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', email);
            localStorage.setItem('userName', user.fullname);
            alert('✓ Đăng nhập thành công!');
            updateAuthUI();
            window.location.href = 'index.html';
        });
    }

    // 2a. Xử lý Đăng xuất
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(event) {
            event.preventDefault();
            localStorage.removeItem('isLoggedIn');
            localStorage.removeItem('userEmail');
            alert('Đã đăng xuất thành công!');
            updateAuthUI();
            window.location.href = 'index.html';
        });
    }

    // 2b. Hàm cập nhật UI dựa trên trạng thái đăng nhập
    function updateAuthUI() {
        const accountBtn = document.getElementById('account-btn');
        const accountDropdown = document.getElementById('account-dropdown');
        const logoutMenuItem = document.getElementById('logout-menu-item');
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        
        if (accountBtn && accountDropdown) {
            if (isLoggedIn) {
                // Logged in - show dropdown
                accountBtn.href = '#';
                accountBtn.textContent = '👤 Tài khoản ▼';
                
                // Show logout option
                if (logoutMenuItem) {
                    logoutMenuItem.style.display = 'block';
                }
                
                // Add dropdown toggle
                accountBtn.removeEventListener('click', dropdownToggleHandler);
                accountBtn.addEventListener('click', dropdownToggleHandler);
                
            } else {
                // Logged out - show login button
                accountBtn.href = 'login.html';
                accountBtn.textContent = '👤 Tài khoản';
                accountDropdown.style.display = 'none';
                
                // Hide logout option
                if (logoutMenuItem) {
                    logoutMenuItem.style.display = 'none';
                }
                
                // Remove dropdown toggle
                accountBtn.removeEventListener('click', dropdownToggleHandler);
            }
        }
    }

    // Hàm toggle dropdown
    function dropdownToggleHandler(event) {
        event.preventDefault();
        const accountDropdown = document.getElementById('account-dropdown');
        if (accountDropdown) {
            if (accountDropdown.style.display === 'none' || accountDropdown.style.display === '') {
                accountDropdown.style.display = 'block';
            } else {
                accountDropdown.style.display = 'none';
            }
        }
    }

    // Đóng dropdown khi click bên ngoài
    document.addEventListener('click', (event) => {
        const accountMenu = document.querySelector('.account-menu');
        const accountDropdown = document.getElementById('account-dropdown');
        if (accountMenu && !accountMenu.contains(event.target)) {
            if (accountDropdown) {
                accountDropdown.style.display = 'none';
            }
        }
    });

    // Xử lý logout từ dropdown menu
    const logoutMenuItemBtn = document.getElementById('logout-menu-item');
    if (logoutMenuItemBtn) {
        logoutMenuItemBtn.addEventListener('click', logoutHandler);
    }

    // Hàm xử lý đăng xuất
    function logoutHandler(event) {
        event.preventDefault();
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        alert('Đã đăng xuất thành công!');
        updateAuthUI();
        window.location.href = 'index.html';
    }

    // 3. Form Quên mật khẩu
    const forgotPasswordForm = document.getElementById('forgot-password-form');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', function(event) {
            event.preventDefault();
            alert('Yêu cầu đặt lại mật khẩu đã được gửi đi. Vui lòng kiểm tra email của bạn. (Chức năng mô phỏng)');
            window.location.href = 'login.html';
        });
    }

    // 4. Form Tư vấn khách hàng
    const supportForm = document.getElementById('support-form');
    if (supportForm) {
        supportForm.addEventListener('submit', function(event) {
            event.preventDefault();
            
            const phone = document.getElementById('support-phone').value.trim();
            const email = document.getElementById('support-email').value.trim();
            const name = document.getElementById('support-name').value.trim();
            const message = document.getElementById('support-message').value.trim();
            const phoneError = document.getElementById('phone-error');
            const emailError = document.getElementById('email-error');
            const phoneInput = document.getElementById('support-phone');
            const emailInput = document.getElementById('support-email');
            const alertBox = document.getElementById('support-alert');
            
            // Reset error messages
            phoneError.textContent = '';
            emailError.textContent = '';
            phoneInput.style.borderColor = '#ddd';
            emailInput.style.borderColor = '#ddd';
            alertBox.style.display = 'none';
            alertBox.innerHTML = '';
            
            let errors = [];
            let isValid = true;
            
            // Validate name
            if (!name) {
                errors.push('Vui lòng nhập họ và tên');
                isValid = false;
            }
            
            // Validate phone - chỉ chứa số, không quá 10 số
            const phoneRegex = /^[0-9]{1,10}$/;
            if (!phoneRegex.test(phone)) {
                phoneError.textContent = '❌ Số điện thoại phải là số và không quá 10 chữ số!';
                phoneInput.style.borderColor = '#dc3545';
                errors.push('Số điện thoại không hợp lệ (tối đa 10 chữ số)');
                isValid = false;
            }
            
            // Validate email - phải kết thúc bằng @gmail.com
            const emailRegex = /^[^\s@]+@gmail\.com$/;
            if (!emailRegex.test(email)) {
                emailError.textContent = '❌ Email phải kết thúc bằng @gmail.com!';
                emailInput.style.borderColor = '#dc3545';
                errors.push('Email phải kết thúc bằng @gmail.com');
                isValid = false;
            }
            
            // Validate message
            if (!message) {
                errors.push('Vui lòng nhập nội dung cần tư vấn');
                isValid = false;
            }
            
            // Show error alert if validation fails
            if (!isValid) {
                alertBox.style.display = 'block';
                alertBox.innerHTML = errors.map(err => `❌ ${err}`).join('<br>');
                return;
            }
            
            // Show success alert
            alertBox.style.display = 'block';
            alertBox.style.backgroundColor = '#d1e7dd';
            alertBox.style.borderColor = '#badbcc';
            alertBox.style.color = '#0f5132';
            alertBox.innerHTML = '✓ Yêu cầu tư vấn của bạn đã được gửi thành công! Chúng tôi sẽ sớm liên hệ lại với bạn.';
            supportForm.reset();
            
            // Reset to error style after message
            setTimeout(() => {
                alertBox.style.backgroundColor = '#f8d7da';
                alertBox.style.borderColor = '#f5c6cb';
                alertBox.style.color = '#721c24';
            }, 2000);
            
            // Hide success alert after 4 seconds
            setTimeout(() => {
                alertBox.style.display = 'none';
            }, 4000);
        });
    }

    // === CHẠY KHI TẢI TRANG ===
    updateCartIcon();
    renderCartItems();
    updateAuthUI();
});