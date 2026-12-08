
// Đợi HTML tải hoàn tất
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. CHỨC NĂNG LỌC BÀI THỰC HÀNH
    // =====================================

    const filterButtons = document.querySelectorAll(".filter-btn");
    const labItems = document.querySelectorAll(".lab-item");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            // Lấy danh mục được chọn
            const category = button.getAttribute("data-filter");

            // Xử lý trạng thái nút
            filterButtons.forEach(function (btn) {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            // Hiển thị các bài Lab phù hợp
            labItems.forEach(function (item) {

                const itemCategory = item.getAttribute("data-category");

                if (category === "all" || category === itemCategory) {
                    item.style.display = "flex";
                } else {
                    item.style.display = "none";
                }

            });

        });

    });


    // =====================================
    // 2. CHỨC NĂNG CHUYỂN ĐỔI SÁNG / TỐI
    // =====================================

    const themeButton = document.getElementById("theme-toggle");

    themeButton.addEventListener("click", function () {

        document.body.classList.toggle("dark-mode");

        // Đổi nội dung nút
        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "☀️ Giao diện Sáng";
        } else {
            themeButton.textContent = "🌙 Giao diện Tối";
        }

    });

});
