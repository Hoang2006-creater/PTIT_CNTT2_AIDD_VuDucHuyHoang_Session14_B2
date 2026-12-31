const test = require('node:test');
const assert = require('node:assert');
const { calculateFee } = require('../src/fee');

// 6 trường hợp đề bài yêu cầu (chép kết quả từ lần chạy trên code gốc)
test('motorbike: đúng 4 giờ đầu (07:30 -> 11:30) tính 3000', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '11:30'), 3000);
});

test('motorbike: quá 4 giờ lẻ phút (07:30 -> 12:10) làm tròn lên 1 giờ thêm tính 4000', () => {
  assert.strictEqual(calculateFee('motorbike', '07:30', '12:10'), 4000);
});

test('motorbike: lấy xe đúng 22:00 (18:00 -> 22:00) có phụ thu đêm tính 8000', () => {
  assert.strictEqual(calculateFee('motorbike', '18:00', '22:00'), 8000);
});

test('motorbike: gửi dài ngày + đêm (06:00 -> 23:00) chạm trần tối đa 15000', () => {
  assert.strictEqual(calculateFee('motorbike', '06:00', '23:00'), 15000);
});

test('bicycle: gửi 6 giờ ban ngày (07:00 -> 13:00) tính 3000', () => {
  assert.strictEqual(calculateFee('bicycle', '07:00', '13:00'), 3000);
});

test('bicycle: gửi dưới 4 giờ lấy sau 22:00 (21:00 -> 23:30) cộng phí đêm tính 5000', () => {
  assert.strictEqual(calculateFee('bicycle', '21:00', '23:30'), 5000);
});

// Chỗ lạ: xe gửi qua đêm (giờ ra sớm hơn giờ vào) khác bảng giá
test('chỗ lạ: motorbike gửi qua đêm (20:00 -> 07:00) code gốc ra 3000 dù bảng giá tính qua đêm', () => {
  assert.strictEqual(calculateFee('motorbike', '20:00', '07:00'), 3000);
});

// Các trường hợp biên bổ sung để bắt thêm lỗi khi dọn code
test('bicycle: trong 4 giờ đầu (08:00 -> 10:00) tính 2000', () => {
  assert.strictEqual(calculateFee('bicycle', '08:00', '10:00'), 2000);
});

test('bicycle: quá 4 giờ lẻ phút (08:00 -> 12:15) làm tròn lên tính 2500', () => {
  assert.strictEqual(calculateFee('bicycle', '08:00', '12:15'), 2500);
});

test('bicycle: gửi cả ngày đến 22:00 (06:00 -> 22:00) chạm trần tối đa 8000', () => {
  assert.strictEqual(calculateFee('bicycle', '06:00', '22:00'), 8000);
});

test('motorbike: lấy xe trước 06:00 (02:00 -> 05:30) có phụ thu đêm tính 8000', () => {
  assert.strictEqual(calculateFee('motorbike', '02:00', '05:30'), 8000);
});

test('motorbike: lấy xe đúng 06:00 (02:00 -> 06:00) không phụ thu đêm tính 3000', () => {
  assert.strictEqual(calculateFee('motorbike', '02:00', '06:00'), 3000);
});

test('loại xe lạ mặc định trả 3000', () => {
  assert.strictEqual(calculateFee('car', '08:00', '10:00'), 3000);
});
