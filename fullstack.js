export const fullstackDays = [
  {
    title: "Chốt hợp đồng cho danh sách việc",
    topic: "Thiết kế API",
    lesson: "Chọn một tính năng xuyên suốt 14 buổi: bảng việc cá nhân. Giao diện cần biết từng việc có mã, tiêu đề và trạng thái. Hãy chốt tên trường, kiểu dữ liệu, giá trị trạng thái và cách biểu diễn danh sách rỗng trước khi viết hai phía.",
    exercise: "Phác thảo GET /tasks và hai mẫu JSON cho danh sách có dữ liệu và danh sách rỗng. Tạo hàm renderTasks đọc được cả hai mẫu. Tự kiểm bằng cách đổi tiêu đề trong JSON và quan sát giao diện.",
    question: "Đổi tên trường title thành name sẽ ảnh hưởng khách hàng đang dùng API như thế nào?",
    answer: "Mã khách cũ vẫn đọc title nên có thể hiển thị ô trống. Tôi thêm name trong một giai đoạn chuyển tiếp, cập nhật khách, rồi mới gỡ title sau khi xác nhận các khách đã chuyển đổi."
  },
  {
    title: "Dựng danh sách dùng được bằng bàn phím",
    topic: "HTML và khả năng tiếp cận",
    lesson: "Dùng danh sách HTML cho các việc, nhãn cho ô nhập và nút cho hành động. Khi xóa một hàng đang có tiêu điểm, chủ động chuyển tiêu điểm sang hành động kế tiếp để người dùng bàn phím tiếp tục thao tác.",
    exercise: "Dựng màn hình bằng ba việc mẫu. Chỉ dùng Tab, Shift+Tab, Enter và Space để chọn trạng thái và xóa một việc. Kiểm tra cả khi xóa việc cuối cùng trong danh sách.",
    question: "Sau khi xóa hàng cuối cùng, bạn đặt tiêu điểm ở đâu?",
    answer: "Nếu còn hàng trước, tôi chuyển tiêu điểm sang nút tương ứng ở hàng đó. Khi danh sách rỗng, tôi chuyển về nút thêm việc và thông báo thay đổi bằng một vùng trạng thái để trình đọc màn hình có thể đọc."
  },
  {
    title: "Nối màn hình với API thật",
    topic: "HTTP và trạng thái giao diện",
    lesson: "Một yêu cầu đọc có bốn kết quả cần phân biệt trên màn hình: đang tải, có dữ liệu, rỗng và lỗi. Với fetch, cần kiểm tra thuộc tính ok của phản hồi để xử lý mã lỗi HTTP.",
    exercise: "Thay ba việc mẫu bằng dữ liệu từ GET /tasks. Thử với mảng rỗng, một phản hồi chậm hai giây và lỗi 500. Thêm nút thử lại, sau đó xác nhận một lần bấm chỉ phát một yêu cầu.",
    question: "Vì sao catch không chạy khi máy chủ trả về 500?",
    answer: "Kết nối vẫn nhận được phản hồi HTTP nên fetch có thể hoàn tất thành công ở cấp mạng. Tôi kiểm tra response.ok và mã trạng thái trước khi dùng nội dung làm dữ liệu cho giao diện."
  },
  {
    title: "Thêm việc qua biểu mẫu",
    topic: "Biểu mẫu và kiểm tra đầu vào",
    lesson: "Quy ước tiêu đề dài từ 1 đến 80 ký tự sau khi bỏ khoảng trắng ở hai đầu. Trình duyệt giúp người dùng sửa lỗi sớm. API vẫn phải tự kiểm tra cùng quy tắc vì có thể nhận yêu cầu từ nhiều loại khách.",
    exercise: "Nối form với POST /tasks. Giữ nguyên nội dung đã nhập khi API từ chối. Thử năm ca gồm chuỗi rỗng, toàn dấu cách, đúng 80 và 81 ký tự ASCII, cùng một tiêu đề có dấu tiếng Việt.",
    question: "Khi tạo thành công, vì sao nên lấy hàng mới từ phản hồi của máy chủ?",
    answer: "Phản hồi chứa mã do máy chủ cấp và dữ liệu sau chuẩn hóa. Dùng bản ghi đó giúp giao diện hiển thị đúng giá trị đã lưu và có mã hợp lệ cho lần cập nhật tiếp theo."
  },
  {
    title: "Giữ bộ lọc trong URL",
    topic: "Điều hướng và tìm kiếm",
    lesson: "URL có thể lưu từ khóa và trạng thái lọc để người dùng tải lại hoặc chia sẻ đúng danh sách. Đọc giá trị từ URL lúc khởi tạo và khi người dùng quay lại bằng lịch sử trình duyệt.",
    exercise: "Thêm bộ lọc trạng thái và từ khóa, dùng URLSearchParams để mã hóa. Thử tìm cụm 'A&B', sao chép URL sang tab mới và dùng nút Back sau hai lần đổi trạng thái. Kiểm tra kết quả và giá trị trong ô lọc.",
    question: "Khi nào bạn dùng replaceState thay cho pushState?",
    answer: "Tôi dùng replaceState khi đồng bộ từng lần gõ để lịch sử không chứa từng ký tự. Khi người dùng xác nhận tìm kiếm hoặc đổi bộ lọc như một bước điều hướng, pushState cho phép quay lại lựa chọn trước."
  },
  {
    title: "Xử lý phản hồi đến sai thứ tự",
    topic: "Lập trình bất đồng bộ",
    lesson: "Khi người dùng đổi từ khóa nhanh, phản hồi của truy vấn cũ có thể về sau truy vấn mới. Mỗi lượt tải cần có danh tính để chỉ lượt đang được quan tâm mới được cập nhật dữ liệu, lỗi và trạng thái tải.",
    exercise: "Làm truy vấn 'a' chậm 800 ms và 'ab' chậm 100 ms bằng một API giả. Gõ liên tiếp và ghi lại lỗi hiển thị. Sửa bằng số thứ tự yêu cầu, rồi lặp lại với truy vấn cũ trả lỗi.",
    question: "Chỉ dùng debounce có giải quyết được việc kết quả cũ ghi đè kết quả mới?",
    answer: "Debounce giảm số lần gửi. Hai yêu cầu đã gửi vẫn có thể hoàn tất sai thứ tự. Tôi so số thứ tự trước khi cập nhật trạng thái và có thể hủy yêu cầu cũ để tiết kiệm tài nguyên."
  },
  {
    title: "Cập nhật trạng thái có phản hồi tức thì",
    topic: "Cập nhật lạc quan",
    lesson: "Đánh dấu hoàn thành ngay trên màn hình giúp thao tác có vẻ tức thì. Giao diện cần nhớ trạng thái trước đó và xử lý cả trường hợp máy chủ từ chối cập nhật.",
    exercise: "Nối checkbox với PATCH /tasks/{id}. Khóa riêng hàng đang lưu, vẫn cho chỉnh hàng khác. Cho một yêu cầu trả 500 và kiểm tra chỉ hàng tương ứng được hoàn tác kèm thông báo lỗi.",
    question: "Nếu phản hồi bị mất nhưng máy chủ đã lưu, có nên luôn giữ giá trị hoàn tác?",
    answer: "Lỗi mạng có thể khiến kết quả ghi chưa rõ. Sau khi thông báo tình trạng, tôi tải lại bản ghi để đối chiếu với trạng thái máy chủ. Yêu cầu đặt done=true cũng dễ thử lại hơn lệnh đảo trạng thái."
  },
  {
    title: "Phát hiện hai tab cùng sửa",
    topic: "Kiểm soát cập nhật đồng thời",
    lesson: "Hai tab có thể cùng đọc một phiên bản rồi gửi hai tiêu đề khác nhau. Có thể đặt điều kiện ghi bằng ETag và If-Match, để máy chủ chỉ chấp nhận thay đổi dựa trên phiên bản hiện tại.",
    exercise: "Mở cùng một việc ở hai tab. Lưu tiêu đề ở tab A trước, rồi gửi tiêu đề cũ đã sửa từ tab B. Cho API kiểm tra phiên bản và ghi trong cùng thao tác nguyên tử. Tab B phải thấy lỗi 412 và còn giữ bản nháp.",
    question: "Vì sao đọc số phiên bản rồi cập nhật ở hai câu lệnh tách rời có thể làm mất dữ liệu?",
    answer: "Một yêu cầu khác có thể ghi giữa hai câu lệnh. Tôi dùng cập nhật có điều kiện theo cả mã và phiên bản, tăng phiên bản khi ghi thành công, rồi kiểm tra số hàng bị tác động để phát hiện xung đột."
  },
  {
    title: "Phân trang với thứ tự ổn định",
    topic: "Dữ liệu và phân trang",
    lesson: "Sắp xếp việc theo thời gian tạo có thể tạo nhiều kết quả bằng nhau. Thêm mã làm khóa phụ và dùng cùng thứ tự ở mọi trang. Đổi bộ lọc cũng cần đưa người dùng trở lại trang đầu.",
    exercise: "Tạo 23 việc, trong đó có năm việc trùng thời gian tạo. Hiển thị 10 việc mỗi trang theo createdAt giảm dần rồi id giảm dần. Duyệt cả ba trang trên bộ dữ liệu cố định và xác nhận có đúng 23 mã khác nhau.",
    question: "Vì sao dùng offset vẫn có thể gặp hàng lặp nếu có người thêm việc giữa hai lần tải?",
    answer: "Hàng vừa chèn ở đầu đẩy ranh giới của trang sau xuống. Với nguồn dữ liệu thay đổi thường xuyên, tôi có thể dùng con trỏ chứa cặp thời gian và mã cuối trang trước để tiếp tục theo đúng thứ tự."
  },
  {
    title: "Kiểm thử một hành trình người dùng",
    topic: "Kiểm thử đầu cuối",
    lesson: "Một ca kiểm thử đầu cuối có giá trị khi đo được kết quả người dùng quan sát thấy và đi qua các thành phần cần phối hợp. Dữ liệu riêng cho từng lượt chạy giúp cô lập lỗi và hỗ trợ chạy song song.",
    exercise: "Viết một ca tự động tạo việc với tiêu đề riêng, đánh dấu hoàn thành, lọc việc đã xong rồi tải lại trang. Xác nhận việc vẫn xuất hiện. Chạy hai lượt bằng dữ liệu riêng và dọn bản ghi sau mỗi lượt.",
    question: "Vì sao nên chờ điều kiện hiển thị thay vì chờ cố định hai giây?",
    answer: "Máy chậm có thể cần hơn hai giây, máy nhanh lại phải chờ thừa. Tôi chờ hàng chứa đúng tiêu đề và trạng thái xuất hiện với giới hạn thời gian, để lỗi trả về cho biết điều kiện nào chưa đạt."
  },
  {
    title: "Theo dấu một lần tải chậm",
    topic: "Đo hiệu năng xuyên suốt",
    lesson: "Tách thời gian chờ mạng, xử lý ở máy chủ và dựng danh sách trên trình duyệt. Một mã yêu cầu dùng xuyên suốt giúp liên hệ bản ghi máy chủ với yêu cầu cụ thể đang được phân tích.",
    exercise: "Nạp 200 việc, ghi thời gian từ lúc bấm tải đến khi danh sách hiện xong qua năm lượt. Dùng Network và log máy chủ để tìm phần chậm. Thay đổi một yếu tố rồi đo lại trên cùng bộ dữ liệu và điều kiện.",
    question: "Thời gian API là 90 ms nhưng màn hình mất 800 ms mới thấy dữ liệu. Bạn kiểm tra gì tiếp?",
    answer: "Tôi so mốc bắt đầu yêu cầu, nhận byte cuối, giải mã JSON và hoàn tất dựng danh sách. Sự chậm trễ có thể nằm trước lúc gửi, trong truyền dữ liệu hoặc ở luồng giao diện. Tôi dùng các mốc đo để chọn phần cần tối ưu."
  },
  {
    title: "Đóng gói dự án để người khác chạy",
    topic: "Cấu hình và triển khai",
    lesson: "Một người mới cần khởi động được cả giao diện, API và kho dữ liệu từ một bản sao sạch. Thông tin cấu hình phía trình duyệt được gửi xuống máy người dùng nên chỉ chứa giá trị có thể công khai.",
    exercise: "Viết hướng dẫn cài phụ thuộc, cấu hình địa chỉ API, tạo dữ liệu mẫu và chạy kiểm thử. Thử trong thư mục mới rồi dùng giao diện tạo, sửa và tải lại một việc. Ghi phiên bản công cụ mà bạn đã chạy thành công.",
    question: "Giao diện mở được nhưng gọi API sai địa chỉ sau khi triển khai. Bạn kiểm tra gì?",
    answer: "Tôi xem URL thật trong Network, đối chiếu với địa chỉ công khai của API và xác định ứng dụng đọc cấu hình lúc build hay lúc chạy. Sau khi sửa đúng nơi, tôi kiểm tra lại yêu cầu trên chính bản triển khai."
  },
  {
    title: "Phỏng vấn thiết kế bảng việc",
    topic: "Phỏng vấn thiết kế hệ thống",
    lesson: "Bắt đầu bằng người dùng, khối lượng đọc ghi, yêu cầu nhất quán và mục tiêu độ trễ. Dùng số giả định để so sánh phương án, sau đó chỉ ra cách quan sát khi giả định ấy sai.",
    exercise: "Đặt đồng hồ 20 phút. Với 10.000 người dùng hoạt động, mỗi người đọc 30 lần và ghi 3 lần mỗi ngày, hãy ước tính tải trung bình và đỉnh gấp 10 lần. Vẽ luồng ghi và giải thích lúc nào cần thêm chỉ mục.",
    question: "Từ dữ kiện trên, tải đọc và ghi đỉnh ước tính là bao nhiêu?",
    answer: "300.000 lần đọc và 30.000 lần ghi chia cho 86.400 giây cho khoảng 3,47 lượt đọc và 0,35 lượt ghi mỗi giây. Nhân 10 được khoảng 35 và 3,5. Tôi kiểm tra lại hệ số đỉnh bằng lưu lượng thực tế trước khi quyết định mở rộng."
  },
  {
    title: "Demo sản phẩm và bảo vệ quyết định",
    topic: "Capstone và phỏng vấn hành vi",
    lesson: "Dùng một tình huống cụ thể để kể lại mục tiêu, quyết định kỹ thuật, kết quả và giới hạn. Một bản demo đáng tin cho thấy cả hành trình thành công và cách người dùng phục hồi khi có lỗi.",
    exercise: "Chuẩn bị demo năm phút: tạo việc, lọc danh sách, mở hai tab và xử lý xung đột. Sau đó ghi âm câu trả lời 90 giây về một lỗi bạn thật sự gặp, nêu bước tái hiện, cách sửa và bằng chứng kiểm thử.",
    question: "Nếu chỉ còn một ngày phát triển, bạn ưu tiên cải tiến nào và đánh giá ra sao?",
    answer: "Tôi chọn dựa trên vấn đề đã quan sát ở người dùng hoặc kết quả đo. Ví dụ, nếu bản nháp bị mất khi tải lại sau xung đột, tôi ưu tiên lưu nháp cục bộ và kiểm thử luồng khôi phục. Tôi nêu rõ phạm vi, tiêu chí đạt và việc để lại cho lần sau."
  }
];
