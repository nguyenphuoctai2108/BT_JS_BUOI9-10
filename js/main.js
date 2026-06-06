// 1. LỚP ĐỐI TƯỢNG NHÂN VIÊN
function NhanVien(
  _taiKhoan,
  _hoTen,
  _email,
  _matKhau,
  _ngayLam,
  _luongCoBan,
  _chucVu,
  _gioLam,
) {
  this.taiKhoan = _taiKhoan;
  this.hoTen = _hoTen;
  this.email = _email;
  this.matKhau = _matKhau;
  this.ngayLam = _ngayLam;
  this.luongCoBan = Number(_luongCoBan);
  this.chucVu = _chucVu;
  this.gioLam = Number(_gioLam);
  this.tongLuong = 0;
  this.loaiNhanVien = "";

  // Tính tổng lương khớp với các giá trị trong thẻ select của index.html
  this.tinhTongLuong = function () {
    if (this.chucVu === "Sếp") {
      this.tongLuong = this.luongCoBan * 3;
    } else if (this.chucVu === "Trưởng phòng") {
      this.tongLuong = this.luongCoBan * 2;
    } else if (this.chucVu === "Nhân viên") {
      this.tongLuong = this.luongCoBan * 1;
    }
    return this.tongLuong;
  };

  // Xếp loại nhân viên dựa trên số giờ làm
  this.xepLoaiNhanVien = function () {
    if (this.gioLam >= 192) {
      this.loaiNhanVien = "Nhân viên xuất sắc";
    } else if (this.gioLam >= 176) {
      this.loaiNhanVien = "Nhân viên giỏi";
    } else if (this.gioLam >= 160) {
      this.loaiNhanVien = "Nhân viên khá";
    } else {
      this.loaiNhanVien = "Nhân viên trung bình";
    }
    return this.loaiNhanVien;
  };
}

// 2. LỚP QUẢN LÝ DANH SÁCH NHÂN VIÊN
function DanhSachNhanVien() {
  this.mangNV = [];

  this.themNV = function (nv) {
    this.mangNV.push(nv);
  };

  this.timViTri = function (taiKhoan) {
    return this.mangNV.findIndex(function (nv) {
      return nv.taiKhoan === taiKhoan;
    });
  };

  this.xoaNV = function (taiKhoan) {
    var viTri = this.timViTri(taiKhoan);
    if (viTri !== -1) {
      this.mangNV.splice(viTri, 1);
    }
  };

  this.capNhatNV = function (nvCapNhat) {
    var viTri = this.timViTri(nvCapNhat.taiKhoan);
    if (viTri !== -1) {
      this.mangNV[viTri] = nvCapNhat;
    }
  };

  this.timKiemTheoLoai = function (tuKhoa) {
    var mangTimKiem = [];
    var tuKhoaFormat = tuKhoa.toLowerCase().trim();

    this.mangNV.forEach(function (nv) {
      var loaiNVFormat = nv.loaiNhanVien.toLowerCase();
      if (loaiNVFormat.indexOf(tuKhoaFormat) !== -1) {
        mangTimKiem.push(nv);
      }
    });
    return mangTimKiem;
  };
}

// 3. LỚP KIỂM TRA DỮ LIỆU (VALIDATION)
function Validation() {
  this.kiemTraRong = function (value, spanId, message) {
    if (value.trim() === "") {
      document.getElementById(spanId).style.display = "block";
      document.getElementById(spanId).innerHTML = message;
      return false;
    }
    document.getElementById(spanId).style.display = "none";
    return true;
  };

  this.kiemTraTaiKhoan = function (value, spanId, message) {
    var pattern = /^[0-9]{4,6}$/;
    if (value.match(pattern)) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };

  this.kiemTraTen = function (value, spanId, message) {
    var pattern =
      /^[a-zA-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠàáâãèéêìíòóôõùúăđĩũơƯĂẠẢẤẦẨẪẬẮẰẲẴẶẸẺẼỀỀỂưăạảấầẩẫậắằẳẵặẹẻẽềềểỂẾỄỆỈỊỌỎỐỒỔỖỘỚỜỞỠỢỤỦỨỪỬỮỰỲÝYỶỸửữựỳýỵỷỹ\s]+$/;
    if (value.match(pattern)) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };

  this.kiemTraEmail = function (value, spanId, message) {
    var pattern = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (value.match(pattern)) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };

  this.kiemTraMatKhau = function (value, spanId, message) {
    var pattern = /^(?=.*\d)(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{6,10}$/;
    if (value.match(pattern)) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };

  this.kiemTraNgay = function (value, spanId, message) {
    var pattern = /^(0[1-9]|1[0-2])\/(0[1-9]|[12][0-9]|3[01])\/\d{4}$/;
    if (value.match(pattern)) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };

  this.kiemTraGiaTri = function (value, spanId, message, min, max) {
    var num = Number(value);
    if (num >= min && num <= max) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };

  this.kiemTraChucVu = function (selectId, spanId, message) {
    var select = document.getElementById(selectId);
    if (select.selectedIndex !== 0) {
      document.getElementById(spanId).style.display = "none";
      return true;
    }
    document.getElementById(spanId).style.display = "block";
    document.getElementById(spanId).innerHTML = message;
    return false;
  };
}

// 4. KHỞI TẠO VÀ XỬ LÝ SỰ KIỆN LOGIC CHÍNH
var dsnv = new DanhSachNhanVien();
var validation = new Validation();

// Hàm lấy thông tin và kiểm tra hợp lệ dữ liệu đầu vào
function layThongTinForm() {
  var taiKhoan = document.getElementById("tknv").value;
  var hoTen = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var matKhau = document.getElementById("password").value;
  var ngayLam = document.getElementById("datepicker").value;
  var luongCoBan = document.getElementById("luongCB").value;
  var chucVu = document.getElementById("chucvu").value;
  var gioLam = document.getElementById("gioLam").value;

  var isValid = true;

  // Validation Tài khoản
  isValid &=
    validation.kiemTraRong(
      taiKhoan,
      "tbTKNV",
      "Tài khoản không được để trống!",
    ) &&
    validation.kiemTraTaiKhoan(taiKhoan, "tbTKNV", "Tài khoản từ 4 - 6 ký số!");

  // Validation Họ Tên
  isValid &=
    validation.kiemTraRong(
      hoTen,
      "tbTen",
      "Tên nhân viên không được để trống!",
    ) && validation.kiemTraTen(hoTen, "tbTen", "Tên nhân viên phải là chữ!");

  // Validation Email
  isValid &=
    validation.kiemTraRong(email, "tbEmail", "Email không được để trống!") &&
    validation.kiemTraEmail(email, "tbEmail", "Email chưa đúng định dạng!");

  // Validation Mật khẩu
  isValid &=
    validation.kiemTraRong(
      matKhau,
      "tbMatKhau",
      "Mật khẩu không được để trống!",
    ) &&
    validation.kiemTraMatKhau(
      matKhau,
      "tbMatKhau",
      "Mật khẩu từ 6-10 ký tự, chứa ít nhất 1 số, 1 chữ in hoa, 1 ký tự đặc biệt!",
    );

  // Validation Ngày làm
  isValid &=
    validation.kiemTraRong(
      ngayLam,
      "tbNgay",
      "Ngày làm không được để trống!",
    ) &&
    validation.kiemTraNgay(
      ngayLam,
      "tbNgay",
      "Định dạng ngày phải là mm/dd/yyyy!",
    );

  // Validation Lương cơ bản
  isValid &=
    validation.kiemTraRong(
      luongCoBan,
      "tbLuongCB",
      "Lương cơ bản không được để trống!",
    ) &&
    validation.kiemTraGiaTri(
      luongCoBan,
      "tbLuongCB",
      "Lương cơ bản từ 1.000.000 đến 20.000.000!",
      1000000,
      20000000,
    );

  // Validation Chức vụ
  isValid &= validation.kiemTraChucVu(
    "chucvu",
    "tbChucVu",
    "Vui lòng chọn chức vụ hợp lệ!",
  );

  // Validation Giờ làm
  isValid &=
    validation.kiemTraRong(
      gioLam,
      "tbGiolam",
      "Giờ làm không được để trống!",
    ) &&
    validation.kiemTraGiaTri(
      gioLam,
      "tbGiolam",
      "Số giờ làm trong tháng từ 80 đến 200 giờ!",
      80,
      200,
    );

  if (isValid) {
    var nv = new NhanVien(
      taiKhoan,
      hoTen,
      email,
      matKhau,
      ngayLam,
      luongCoBan,
      chucVu,
      gioLam,
    );
    nv.tinhTongLuong();
    nv.xepLoaiNhanVien();
    return nv;
  }
  return null;
}

// Hàm hiển thị danh sách mảng nhân viên ra thẻ tbody#tableDanhSach
function hienThiTable(mang) {
  var content = "";
  mang.forEach(function (nv) {
    content += `
            <tr>
                <td>${nv.taiKhoan}</td>
                <td>${nv.hoTen}</td>
                <td>${nv.email}</td>
                <td>${nv.ngayLam}</td>
                <td>${nv.chucVu}</td>
                <td>${nv.tongLuong.toLocaleString()} VNĐ</td>
                <td>${nv.loaiNhanVien}</td>
                <td>
                    <button class="btn btn-warning btn-sm" onclick="suaNhanVien('${nv.taiKhoan}')" data-toggle="modal" data-target="#myModal">Sửa</button>
                    <button class="btn btn-danger btn-sm" onclick="xoaNhanVien('${nv.taiKhoan}')">Xóa</button>
                </td>
            </tr>
        `;
  });
  document.getElementById("tableDanhSach").innerHTML = content;
}

// Sự kiện khi nhấn nút "Thêm nhân viên" trên thanh công cụ để mở form sạch
if (document.getElementById("btnThem")) {
  document.getElementById("btnThem").onclick = function () {
    // Reset form và ẩn toàn bộ thông báo lỗi cũ
    document.getElementById("tknv").disabled = false;
    document.getElementById("tknv").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("datepicker").value = "";
    document.getElementById("luongCB").value = "";
    document.getElementById("chucvu").selectedIndex = 0;
    document.getElementById("gioLam").value = "";

    var spans = document.getElementsByClassName("sp-thongbao");
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.display = "none";
      spans[i].innerHTML = "";
    }
  };
}

// Xử lý nút click "Thêm người dùng" nằm bên trong hộp thoại form Modal
if (document.getElementById("btnThemNV")) {
  document.getElementById("btnThemNV").onclick = function () {
    var nv = layThongTinForm();
    if (nv !== null) {
      dsnv.themNV(nv);
      hienThiTable(dsnv.mangNV);
      $("#myModal").modal("hide"); // Đóng khung modal bằng JQuery Bootstrap
    }
  };
}

// Hàm xử lý khi người dùng nhấn nút Xóa trên dòng dữ liệu bảng
function xoaNhanVien(taiKhoan) {
  dsnv.xoaNV(taiKhoan);
  hienThiTable(dsnv.mangNV);
}

// xử lý đẩy ngược dữ liệu nhân viên cũ lên form khi nhấn nút "Sửa"
function suaNhanVien(taiKhoan) {
  var viTri = dsnv.timViTri(taiKhoan);
  if (viTri !== -1) {
    var nv = dsnv.mangNV[viTri];
    document.getElementById("tknv").value = nv.taiKhoan;
    document.getElementById("tknv").disabled = true; // Khóa tài khoản không cho thay đổi
    document.getElementById("name").value = nv.hoTen;
    document.getElementById("email").value = nv.email;
    document.getElementById("password").value = nv.matKhau;
    document.getElementById("datepicker").value = nv.ngayLam;
    document.getElementById("luongCB").value = nv.luongCoBan;
    document.getElementById("chucvu").value = nv.chucVu;
    document.getElementById("gioLam").value = nv.gioLam;

    // Ẩn thông báo lỗi cũ nếu có
    var spans = document.getElementsByClassName("sp-thongbao");
    for (var i = 0; i < spans.length; i++) {
      spans[i].style.display = "none";
    }
  }
}

// Xử lý nút click "Cập nhật" nhân viên trên hộp thoại form Modal
if (document.getElementById("btnCapNhat")) {
  document.getElementById("btnCapNhat").onclick = function () {
    var nvCapNhat = layThongTinForm();
    if (nvCapNhat !== null) {
      dsnv.capNhatNV(nvCapNhat);
      hienThiTable(dsnv.mangNV);
      $("#myModal").modal("hide");
      document.getElementById("tknv").disabled = false;
    }
  };
}

// Xử lý lọc danh sách theo loại nhân viên khi nhập ký tự vào ô tìm kiếm
if (document.getElementById("searchName")) {
  document.getElementById("searchName").oninput = function () {
    var tuKhoa = document.getElementById("searchName").value;
    var mangTimKiem = dsnv.timKiemTheoLoai(tuKhoa);
    hienThiTable(mangTimKiem);
  };
}
