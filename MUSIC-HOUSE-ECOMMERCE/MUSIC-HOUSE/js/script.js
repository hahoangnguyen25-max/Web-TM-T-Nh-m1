$(document).ready(function(){
    // Khoi tao Star Rating cua Kartik
    if ($.fn.rating) {
        $('.rating-loading').rating({
            theme: 'krajee-svg',
            displayOnly: true,
            showClear: false,
            showCaption: false
        });
        $('#user-rating').rating({
            theme: 'krajee-svg',
            showClear: false,
            showCaption: true
        });
    }

    // Khoi tao xZoom tren trang chi tiet
    if ($.fn.xzoom && $('.xzoom').length) {
        $('.xzoom, .xzoom-gallery').xzoom({
            zoomWidth: 350,
            title: false,
            Xoffset: 15,
            tint: '#333'
        });
    }

    // Cart demo: luu so luong trong localStorage
    function getCart(){ return parseInt(localStorage.getItem('musicHouseCart') || '0',10); }
    function updateCart(){ $('.cart-count').text(getCart()); }
    updateCart();

    $('.add-cart').on('click', function(){
        localStorage.setItem('musicHouseCart', getCart()+1);
        updateCart();
        alert('Đã thêm sản phẩm vào giỏ hàng (bản demo)!');
    });

    $('#detail-cart-form').on('submit', function(e){
        e.preventDefault();
        var qty = parseInt($('#quantity').val(),10);
        if(!qty || qty < 1 || qty > 10){
            alert('Vui lòng chọn số lượng từ 1 đến 10.');
            return;
        }
        localStorage.setItem('musicHouseCart', getCart()+qty);
        updateCart();
        alert('Đã thêm '+qty+' sản phẩm vào giỏ hàng (bản demo)!');
    });

    // Tim kiem san pham tren trang chu
    $('#search-form').on('submit', function(e){
        e.preventDefault();
        var keyword = ($('#search-input').val() || '').toLowerCase().trim();
        $('.product-item').each(function(){
            var name = ($(this).data('name') || '').toLowerCase();
            $(this).toggle(name.indexOf(keyword) !== -1);
        });
    });

    $('#review-form').on('submit', function(e){
        e.preventDefault();
        alert('Cảm ơn bạn đã gửi đánh giá! Đây là chức năng minh họa của bài thực hành.');
        this.reset();
        if ($.fn.rating) $('#user-rating').rating('update',5);
    });
});