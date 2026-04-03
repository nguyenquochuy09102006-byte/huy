# Design Document - Luxe Jewelry E-Commerce Website

## 1. Project Overview

### Project Name
**Luxe Jewelry** - Fashion Sales Website

### Project Description
Luxe Jewelry là một website thương mại điện tử chuyên về bán các sản phẩm trang sức cao cấp. Website cung cấp trải nghiệm mua sắm sang trọng với các tính năng quản lý tài khoản, giỏ hàng, và thông tin sản phẩm.

---

## 2. Scenario

### User Scenario 1: Customer Registration & Purchase
1. Khách hàng truy cập website Luxe Jewelry
2. Khách hàng xem danh sách sản phẩm trên trang Products
3. Khách hàng tạo tài khoản mới bằng cách:
   - Nhập Họ và tên
   - Nhập Email (bắt buộc @gmail.com)
   - Nhập Số điện thoại (10 chữ số)
   - Nhập Mật khẩu (ít nhất 8 ký tự)
4. Khách hàng hoàn tất đăng ký và được chuyển hướng sang trang đăng nhập
5. Khách hàng đăng nhập bằng email và mật khẩu
6. Khách hàng xem chi tiết sản phẩm
7. Khách hàng thêm sản phẩm vào giỏ hàng
8. Khách hàng xem giỏ hàng, thay đổi số lượng
9. Khách hàng tiến hành thanh toán

### User Scenario 2: Account Management
1. Khách hàng đã đăng nhập truy cập trang Personal Information (Thông tin cá nhân)
2. Khách hàng xem thông tin hiện tại:
   - Họ và tên
   - Email
   - Số điện thoại
   - Giới tính
   - Ngày sinh
   - Địa chỉ
3. Khách hàng nhấn nút "Chỉnh sửa" để cập nhật thông tin
4. Khách hàng cập nhật thông tin mới và nhấn "Lưu thay đổi"
5. Thông tin được lưu vào localStorage

### User Scenario 3: Contact & Information
1. Khách hàng truy cập trang About để tìm hiểu về công ty
2. Khách hàng truy cập trang Contact để gửi tin nhắn liên hệ
3. Khách hàng nhập thông tin và gửi yêu cầu tư vấn

---

## 3. Functional Requirements (FR)

### FR-1: User Authentication
- **FR-1.1**: Hệ thống cho phép đăng ký tài khoản mới
  - Yêu cầu: Họ và tên, Email, Số điện thoại, Mật khẩu
  - Xác thực Email: Bắt buộc @gmail.com
  - Xác thực Số điện thoại: Đúng 10 chữ số
  - Xác thực Mật khẩu: Tối thiểu 8 ký tự
  
- **FR-1.2**: Hệ thống cho phép đăng nhập
  - Yêu cầu: Email, Mật khẩu
  - Lưu trạng thái đăng nhập vào localStorage
  
- **FR-1.3**: Hệ thống cho phép đăng xuất
  - Xóa dữ liệu phiên từ localStorage
  - Chuyển hướng về trang chủ

### FR-2: Product Management
- **FR-2.1**: Hiển thị danh sách sản phẩm
  - Hình ảnh sản phẩm
  - Tên sản phẩm
  - Giá sản phẩm
  
- **FR-2.2**: Thêm sản phẩm vào giỏ hàng
  - Tăng số lượng nếu sản phẩm đã tồn tại
  - Cập nhật biểu tượng giỏ hàng

### FR-3: Shopping Cart
- **FR-3.1**: Quản lý giỏ hàng
  - Hiển thị các sản phẩm trong giỏ
  - Tăng/giảm số lượng sản phẩm
  - Xóa sản phẩm khỏi giỏ
  
- **FR-3.2**: Tính toán tổng giá
  - Cập nhật giá tổng cộng theo thay đổi
  - Định dạng giá theo VND

### FR-4: User Profile Management
- **FR-4.1**: Xem thông tin cá nhân
  - Họ và tên
  - Email
  - Số điện thoại
  - Giới tính
  - Ngày sinh
  - Địa chỉ
  
- **FR-4.2**: Cập nhật thông tin cá nhân
  - Chỉnh sửa tất cả các trường thông tin
  - Lưu thay đổi vào localStorage

### FR-5: Contact & Support
- **FR-5.1**: Form liên hệ
  - Nhập tên, email, tin nhắn
  - Gửi yêu cầu liên hệ
  - Thông báo thành công khi gửi

### FR-6: Navigation & General
- **FR-6.1**: Menu điều hướng
  - Trang chủ, Sản phẩm, Về chúng tôi, Liên hệ
  
- **FR-6.2**: Header với geến động
  - Logo công ty
  - Nút Tài khoản (login/logout)
  - Biểu tượng Giỏ hàng với số lượng

---

## 4. Non-Functional Requirements (NFR)

### NFR-1: Performance
- Trang web tải trong thời gian dưới 3 giây trên kết nối 3G
- Các tương tác (thêm giỏ hàng, form submit) phản hồi trong 500ms

### NFR-2: Usability
- Giao diện thân thiện với người dùng
- Hỗ trợ responsive design cho các thiết bị di động
- Thông báo lỗi rõ ràng và dễ hiểu

### NFR-3: Reliability
- Dữ liệu được lưu trữ an toàn trong localStorage
- Form validation chặt chẽ để ngăn dữ liệu không hợp lệ

### NFR-4: Security
- Mật khẩu được xác thực với tiêu chuẩn tối thiểu
- Email phải là @gmail.com để tránh spam

### NFR-5: Accessibility
- Website tương thích với tất cả trình duyệt hiện đại (Chrome, Firefox, Safari, Edge)
- Hỗ trợ các thiết bị khác nhau (Desktop, Tablet, Mobile)

---

## 5. Use Case Diagram

```
                              ┌─────────────────────────────────┐
                              │       Luxe Jewelry System       │
                              └─────────────────────────────────┘
                                        │
                    ┌───────────────────┼───────────────────┐
                    │                   │                   │
                    ▼                   ▼                   ▼
              ┌───────────┐       ┌──────────────┐   ┌─────────────┐
              │ Customer  │       │   Admin      │   │   Guest     │
              └─────┬─────┘       └──────────────┘   └─────────────┘
                    │
        ┌───────────┼───────────────────────────┐
        │           │                           │
        ▼           ▼                           ▼
   ┌─────────┐ ┌─────────┐           ┌────────────────┐
   │ Register │ │  Login  │           │  Browse Home   │
   └─────────┘ └────┬────┘           └────────────────┘
                     │
    ┌────────────────┼────────────────────┐
    │                │                    │
    ▼                ▼                    ▼
┌──────────┐   ┌──────────┐      ┌─────────────────┐
│  View    │   │  View    │      │ Personal Info   │
│ Products │   │  About   │      │  Management     │
└────┬─────┘   └──────────┘      └─────────────────┘
     │
     ▼
┌──────────────────┐
│  Add to Cart     │
└────────┬─────────┘
         │
         ▼
┌──────────────────┐
│  View Cart       │
└────────┬─────────┘
         │
    ┌────┴────┐
    ▼         ▼
┌─────────┐ ┌──────────┐
│ Checkout│ │ Contact  │
└─────────┘ └──────────┘
```

---

## 6. Wireframe Structure & Components

### 6.1 Global Layout
```
┌────────────────────────────────────────────────────────┐
│                      HEADER                              │
│  Logo | Navigation Menu | Account | Cart Icon          │
├────────────────────────────────────────────────────────┤
│                                                          │
│                   MAIN CONTENT AREA                      │
│                   (Page Specific)                         │
│                                                          │
├────────────────────────────────────────────────────────┤
│                      FOOTER                              │
│              © 2023 Luxe Jewelry                         │
└────────────────────────────────────────────────────────┘
```

### 6.2 Home Page (index.html)
```
┌────────────────────────────────────────────────────────┐
│                    HERO SECTION                          │
│        "Trang sức sang trọng cho bạn"                   │
│              [Shop Now Button]                           │
├────────────────────────────────────────────────────────┤
│                 FEATURED PRODUCTS                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ Product  │  │ Product  │  │ Product  │             │
│  │  Image   │  │  Image   │  │  Image   │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└────────────────────────────────────────────────────────┘
```

### 6.3 Product Page (products.html)
```
┌────────────────────────────────────────────────────────┐
│             PRODUCT LISTING - GRID VIEW                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ Product  │  │ Product  │  │ Product  │             │
│  │  Name    │  │  Name    │  │  Name    │             │
│  │  Price   │  │  Price   │  │  Price   │             │
│  │ [Add]    │  │ [Add]    │  │ [Add]    │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                          │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │ Product  │  │ Product  │  │ Product  │             │
│  │  Name    │  │  Name    │  │  Name    │             │
│  │  Price   │  │  Price   │  │  Price   │             │
│  │ [Add]    │  │ [Add]    │  │ [Add]    │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└────────────────────────────────────────────────────────┘
```

### 6.4 Register Page (register.html)
```
┌────────────────────────────────────────────────────────┐
│                                                          │
│              ┌──────────────────────────┐               │
│              │    REGISTER FORM         │               │
│              ├──────────────────────────┤               │
│              │ Họ và tên: [________]   │               │
│              │ Email: [________]   ❌  │               │
│              │ (Phải @gmail.com)        │               │
│              │ Số điện thoại: [____] ❌ │               │
│              │ (10 chữ số)              │               │
│              │ Mật khẩu: [________] ❌  │               │
│              │ (8+ ký tự)               │               │
│              │ Xác nhận: [________] ❌  │               │
│              │                          │               │
│              │ [REGISTER BUTTON]        │               │
│              │ Đã có tài khoản? Login   │               │
│              └──────────────────────────┘               │
└────────────────────────────────────────────────────────┘
```

### 6.5 Login Page (login.html)
```
┌────────────────────────────────────────────────────────┐
│                                                          │
│              ┌──────────────────────────┐               │
│              │     LOGIN FORM           │               │
│              ├──────────────────────────┤               │
│              │ Email: [________]        │               │
│              │ Mật khẩu: [________]     │               │
│              │                          │               │
│              │ [LOGIN BUTTON]           │               │
│              │ Quên mật khẩu?           │               │
│              │ Chưa có tài khoản?       │               │
│              │ Đăng ký ngay             │               │
│              └──────────────────────────┘               │
└────────────────────────────────────────────────────────┘
```

### 6.6 Cart Page (cart.html)
```
┌────────────────────────────────────────────────────────┐
│                    MY CART                              │
├────────────────────────────────────────────────────────┤
│ Product      | Quantity | Price    | Action            │
├────────────────────────────────────────────────────────┤
│ [IMG] Ring   │ [-][1][+]│ 50,000đ  │ [Remove]         │
│ [IMG] Necklace│[-][2][+]│ 100,000đ │ [Remove]         │
├────────────────────────────────────────────────────────┤
│                           Total: 250,000đ              │
│                        [CHECKOUT]                       │
└────────────────────────────────────────────────────────┘
```

### 6.7 Personal Info Page (personal-info.html)
```
┌────────────────────────────────────────────────────────┐
│  ┌──────────┐  │  PROFILE INFO         [EDIT]          │
│  │  👤      │  ├──────────────────────────────         │
│  │          │  │ Họ và tên: Nguyễn Văn A              │
│  │  User    │  │ Email: abc@gmail.com                 │
│  │          │  │ Số điện thoại: 0912345678            │
│  │          │  │ Giới tính: Nam                        │
│  └──────────┘  │ Ngày sinh: 01/01/2000                │
│                │ Địa chỉ: Hà Nội                      │
│  MENU:         └──────────────────────────────         │
│  ✓ Profile    │                                        │
│  • Orders     │  [EDIT MODE]                          │
│  • Address    │  ┌──────────────────────────┐          │
│  • Password   │  │ Họ và tên: [________]  │          │
│  • Logout     │  │ Email: [________]       │          │
│                │ │ Số điện thoại: [____]   │          │
│                │ │ Giới tính: [-------]    │          │
│                │ │ Ngày sinh: [----------] │          │
│                │ │ Địa chỉ: [--------]     │          │
│                │ │ [SAVE] [CANCEL]        │          │
│                │ └──────────────────────────┘          │
└────────────────────────────────────────────────────────┘
```

### 6.8 Contact Page (contact.html)
```
┌────────────────────────────────────────────────────────┐
│                   CONTACT US                            │
│                                                          │
│              ┌──────────────────────────┐               │
│              │  CONTACT FORM            │               │
│              ├──────────────────────────┤               │
│              │ Tên: [________]          │               │
│              │ Email: [________]        │               │
│              │ Tiêu đề: [________]      │               │
│              │ Tin nhắn:                │               │
│              │ [__________________]     │               │
│              │ [__________________]     │               │
│              │                          │               │
│              │ [SUBMIT]                 │               │
│              └──────────────────────────┘               │
└────────────────────────────────────────────────────────┘
```

### 6.9 About Page (about.html)
```
┌────────────────────────────────────────────────────────┐
│                    VỀ CHÚNG TÔI                         │
│                                                          │
│  Giới thiệu về Luxe Jewelry:                           │
│  • Lịch sử công ty                                     │
│  • Sứ mệnh và tầm nhìn                                │
│  • Giá trị cốt lõi                                    │
│  • Đội ngũ chuyên gia                                 │
│                                                          │
│  Cam kết chất lượng:                                   │
│  • Sản phẩm chính hãng 100%                            │
│  • Bảo hành toàn diện                                 │
│  • Dịch vụ khách hàng 24/7                            │
└────────────────────────────────────────────────────────┘
```

---

## 7. Website Components

### 7.1 Header Component
**Chức năng:**
- Logo & Company name
- Navigation menu (Home, Products, About, Contact)
- Account button (Login/Logout)
- Cart icon with item count

### 7.2 Footer Component
**Chức năng:**
- Copyright information
- Links to social media (nếu có)
- Links to important pages

### 7.3 Form Components
**Loại:**
- Registration Form
- Login Form
- Contact Form
- Profile Update Form

**Tính năng chung:**
- Real-time field validation
- Error messages (red text)
- Success notifications

### 7.4 Product Components
**Product Card:**
- Product Image
- Product Name
- Product Price
- "Add to Cart" button

**Product Grid:**
- Responsive layout (4 columns on desktop, 2 on tablet, 1 on mobile)
- Hover effects on product cards

### 7.5 Shopping Cart Components
**Cart Item:**
- Product image
- Product information
- Quantity selector (+ / -)
- Remove button
- Item total price

**Cart Summary:**
- Total items
- Total price
- Checkout button

---

## 8. Technology Stack

### Frontend
- **HTML 5**: Markup language
- **CSS 3**: Styling and responsive design
- **JavaScript (ES6+)**: Interactive functionality

### Storage
- **localStorage**: Client-side data persistence
  - Cart data
  - User profile information
  - Login status

### Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Microsoft Edge (latest)

---

## 9. Data Models

### User Profile
```
{
  name: string,
  email: string (must end with @gmail.com),
  phone: string (exactly 10 digits),
  gender: string,
  dob: string (YYYY-MM-DD),
  address: string
}
```

### Product
```
{
  id: string,
  name: string,
  price: number (VND),
  image: string (URL),
  description: string
}
```

### Cart Item
```
{
  id: string,
  name: string,
  price: number,
  image: string,
  quantity: number
}
```

---

## 10. File Structure

```
c:\Extra\
├── index.html              (Homepage)
├── products.html           (Products listing)
├── about.html              (About page)
├── contact.html            (Contact page)
├── login.html              (Login page)
├── register.html           (Registration page with validation)
├── personal-info.html      (User profile management)
├── cart.html               (Shopping cart)
├── forgot-password.html    (Password recovery)
├── style.css               (Global styles)
├── script.js               (JavaScript functionality)
└── DESIGN_DOCUMENT.md      (This file)
```

---

## 11. Validation Rules Summary

| Field | Rule | Error Message |
|-------|------|---------------|
| Email | Must end with @gmail.com | Email bắt buộc phải có đuôi @gmail.com |
| Phone | Exactly 10 digits | Số điện thoại bắt buộc phải có đúng 10 chữ số |
| Password | Minimum 8 characters | Mật khẩu bắt buộc phải có ít nhất 8 ký tự |
| Confirm Password | Must match password | Mật khẩu nhập lại không khớp |

---

## 12. Future Enhancements

1. **Backend Integration**
   - Database for persistent storage
   - Payment gateway integration
   - Email notifications

2. **Advanced Features**
   - User search functionality
   - Product filtering and sorting
   - Order tracking
   - Product reviews and ratings

3. **Security**
   - User authentication with tokens
   - Password encryption
   - HTTPS protocol

4. **Performance**
   - Image optimization
   - Caching strategies
   - CDN integration

---

**Document Version:** 1.0  
**Last Updated:** April 2, 2026  
**Status:** Complete
