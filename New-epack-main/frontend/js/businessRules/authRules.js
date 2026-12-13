(function () {
  const MAX_USERS = 8;

  function normalizeEmail(email) {
    return String(email || '').trim().toLocaleLowerCase('vi');
  }

  function normalizePhone(phone) {
    return String(phone || '').replace(/\D/g, '');
  }

  function validateRegistration(input, users) {
    if (!input || !String(input.fullName || '').trim()) throw new Error('Vui lòng nhập họ tên hoặc tên doanh nghiệp.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(input.email || '').trim())) throw new Error('Vui lòng nhập email hợp lệ.');
    if (normalizePhone(input.phone).length < 9) throw new Error('Vui lòng nhập số điện thoại hợp lệ.');
    if (String(input.password || '').length < 6) throw new Error('Mật khẩu cần có ít nhất 6 ký tự.');
    if (!['Customer', 'Supplier'].includes(input.role)) throw new Error('Loại tài khoản không hợp lệ.');
    if (input.role === 'Supplier' && !String(input.businessInfo?.strengths || '').trim()) throw new Error('Vui lòng nhập dòng bao bì thế mạnh.');
    if (users.length >= MAX_USERS) throw new Error('Hiện không thể tạo thêm tài khoản. Vui lòng liên hệ quản trị viên.');
    if (users.some(user => normalizeEmail(user.email) === normalizeEmail(input.email))) throw new Error('Email này đã được đăng ký.');
    const phone = normalizePhone(input.phone);
    if (users.some(user => normalizePhone(user.phone) === phone)) throw new Error('Số điện thoại này đã được đăng ký.');
  }

  function authenticate(db, username, password) {
    const login = String(username || '').trim();
    const user = db.getUsers().find(item =>
      (normalizeEmail(item.email) === normalizeEmail(login) ||
       String(item.username || '').toLocaleLowerCase('vi') === login.toLocaleLowerCase('vi')) &&
      typeof item.password === 'string' &&
      item.password.length > 0 &&
      item.password === password
    );
    if (!user) throw new Error('Email/tên đăng nhập hoặc mật khẩu không chính xác.');
    return user;
  }

  function requireRole(user, roles) {
    if (!user || !roles.includes(user.role)) throw new Error('Bạn không có quyền thực hiện thao tác này.');
    return true;
  }

  function requireAuthenticated(user) {
    if (!user || !['Customer', 'Supplier', 'Admin'].includes(user.role)) {
      throw new Error('Vui lòng đăng ký hoặc đăng nhập để tiến hành thanh toán');
    }
    return true;
  }

  function resetPassword(db, userId) {
    throw new Error('Đặt lại mật khẩu cần được cấu hình an toàn trên máy chủ.');
  }

  window.EPackAuthRules = {
    MAX_USERS,
    normalizeEmail,
    normalizePhone,
    validateRegistration,
    authenticate,
    requireRole,
    requireAuthenticated,
    resetPassword
  };
})();
