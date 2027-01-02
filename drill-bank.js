export const drills = [
  {"id": "stock-1", "topic": "stock", "title": "Vừa đủ", "input": "Tồn 5 · mua 5", "answer": 0, "why": "5 − 5 = 0."},
  {"id": "stock-2", "topic": "stock", "title": "Đơn quá lớn", "input": "Tồn 4 · mua 7", "answer": 4, "why": "Đơn 7 bị từ chối toàn bộ."},
  {"id": "stock-3", "topic": "stock", "title": "Đơn nhỏ sau đơn bị từ chối", "input": "Tồn 5 · mua 8, 2", "answer": 3, "why": "Đơn 8 bị từ chối, sau đó trừ 2."},
  {"id": "stock-4", "topic": "stock", "title": "Hai đơn liên tiếp", "input": "Tồn 10 · mua 3, 4", "answer": 3, "why": "10 − 3 − 4 = 3."},
  {"id": "stock-5", "topic": "stock", "title": "Kho rỗng", "input": "Tồn 0 · mua 1, 1", "answer": 0, "why": "Cả hai đơn đều thiếu hàng."},
  {"id": "stock-6", "topic": "stock", "title": "Chạm ngưỡng ở đơn cuối", "input": "Tồn 9 · mua 4, 5", "answer": 0, "why": "Sau đơn đầu còn 5, vừa đủ cho đơn cuối."},
  {"id": "stock-7", "topic": "stock", "title": "Đơn giữa bị bỏ qua", "input": "Tồn 8 · mua 3, 6, 2", "answer": 3, "why": "Sau đơn 3 còn 5. Bỏ đơn 6, rồi trừ 2."},
  {"id": "stock-8", "topic": "stock", "title": "Cạnh tranh sản phẩm cuối", "input": "Tồn 1 · mua 1, 1", "answer": 0, "why": "Đơn đầu lấy sản phẩm duy nhất."},
  {"id": "pool-1", "topic": "pool", "title": "Một chỗ trống", "input": "Pool 1 · +", "answer": 0, "why": "Lượt đầu lấy được kết nối."},
  {"id": "pool-2", "topic": "pool", "title": "Hai lượt tranh một chỗ", "input": "Pool 1 · + +", "answer": 1, "why": "Chỉ lượt thứ hai thất bại."},
  {"id": "pool-3", "topic": "pool", "title": "Tái sử dụng sau khi trả", "input": "Pool 1 · + − +", "answer": 0, "why": "Kết nối đã được trả trước lần lấy sau."},
  {"id": "pool-4", "topic": "pool", "title": "Lấp đầy đúng sức chứa", "input": "Pool 3 · + + +", "answer": 0, "why": "Ba kết nối đáp ứng đúng ba lượt."},
];
