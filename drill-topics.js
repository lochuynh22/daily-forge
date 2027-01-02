export const topics = {
  "stock": {
    "name": "Tồn kho nguyên tử",
    "rule": "Bắt đầu với số tồn cho trước. Mỗi yêu cầu mua được xử lý lần lượt. Chỉ trừ hàng nếu đủ cho toàn bộ yêu cầu, nếu thiếu thì bỏ qua. Cuối cùng còn bao nhiêu sản phẩm?"
  },
  "pool": {
    "name": "Pool kết nối",
    "rule": "Pool có số kết nối cố định. Mỗi lượt lấy (+) chiếm một kết nối nếu còn chỗ, nếu hết thì thất bại ngay. Mỗi lượt trả (−) giải phóng một kết nối đang dùng. Tính số lượt lấy thất bại."
  },
  "batch": {
    "name": "Chia lô ghi dữ liệu",
    "rule": "Một lần ghi chứa tối đa B bản ghi. Không gửi lô rỗng. Để ghi hết N bản ghi, cần ít nhất bao nhiêu lần ghi?"
  },
  "page": {
    "name": "Phân trang theo offset",
    "rule": "Trang được đánh số từ 1. Danh sách cố định có N dòng. Mỗi trang chứa tối đa S dòng. Trang P thực tế trả về bao nhiêu dòng?"
  },
  "deadline": {
    "name": "Ngân sách thời gian",
    "rule": "Một yêu cầu có ngân sách D mili giây. Các bước đã chạy tuần tự với thời gian ghi dưới đây. Phải chừa R mili giây trả kết quả. Thời gian tối đa còn cấp cho bước kế tiếp là bao nhiêu mili giây? Nếu đã hết, nhập 0."
  },
  "retry": {
    "name": "Retry có giới hạn",
    "rule": "Một thao tác có tối đa M lần gọi, kể cả lần đầu. Dãy kết quả theo thứ tự gồm T (lỗi tạm thời), V (lỗi vĩnh viễn), OK (thành công). Chỉ thử lại sau T. Thực tế có bao nhiêu lần gọi?"
  },
  "cache": {
    "name": "Cache có TTL",
    "rule": "Cache ban đầu rỗng. Đọc tại thời điểm t bị trượt nếu chưa có giá trị hoặc t ≥ hạn. Khi trượt, đọc DB và đặt hạn mới bằng t + TTL. Đọc trúng không gia hạn. Tính số lần đọc DB."
  },
  "dedup": {
    "name": "Consumer chống trùng",
    "rule": "Các sự kiện đến lần lượt dưới dạng ID:số điểm. Consumer cộng điểm đúng một lần cho mỗi ID, lấy nội dung lần đầu và bỏ mọi lần lặp. Tổng điểm ban đầu bằng 0. Tổng cuối là bao nhiêu?"
  },
  "version": {
    "name": "Khóa lạc quan",
    "rule": "Bản ghi có version ban đầu V. Mỗi yêu cầu gửi version kỳ vọng. Nếu khớp version hiện tại thì ghi thành công và tăng version thêm 1, nếu lệch thì bỏ qua. Có bao nhiêu lần ghi thành công?"
  },
  "window": {
    "name": "Giới hạn theo cửa sổ cố định",
    "rule": "Các thời điểm là số giây nguyên, xử lý tuần tự. Cửa sổ dài W giây, tính từ 0: [0,W), [W,2W), … Mỗi cửa sổ nhận tối đa L yêu cầu. Có bao nhiêu yêu cầu bị từ chối?"
  },
  "quorum": {
    "name": "Ghi theo quorum",
    "rule": "Mỗi lần ghi độc lập. Cần ít nhất Q replica báo thành công trước deadline. Dãy số ghi số replica đã báo thành công cho từng lần ghi. Bao nhiêu lần ghi được xác nhận?"
  },
  "latency": {
    "name": "Độ trễ đường găng",
    "rule": "Một request chạy bước A, sau đó gọi đồng thời các nhánh B và đợi tất cả, cuối cùng chạy bước C. Bỏ qua overhead. Tổng độ trễ bằng bao nhiêu mili giây?"
  }
};

export function isCorrect(text, expected) {
  return /^-?\d+$/.test(text.trim()) && Number(text) === expected;
}
