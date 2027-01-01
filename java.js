export const javaDays = [
  {
    title: 'Thiết kế đối tượng giá trị',
    topic: 'Java Core',
    lesson: 'Một đối tượng giá trị biểu diễn dữ liệu qua nội dung của nó. Trong dịch vụ đặt hàng, hai mã sản phẩm có cùng chuỗi đã chuẩn hóa phải tra được cùng một mục trong bảng giá.',
    exercise: 'Với Java 17, tạo record Sku(String value) để bỏ khoảng trắng hai đầu và từ chối chuỗi rỗng. Đưa Sku(" A12 ") vào HashMap rồi viết test cho việc tra bằng Sku("A12"), đầu vào null và chuỗi toàn dấu cách.',
    question: 'Điều gì xảy ra nếu một trường dùng tính hashCode thay đổi sau khi đối tượng được đưa vào HashMap?',
    answer: 'Map chọn vùng lưu bằng mã băm lúc thêm khóa. Nếu giá trị mới làm đổi mã băm, phép tra có thể tìm ở vùng khác và bỏ sót mục cũ. Tôi dùng khóa bất biến và giữ equals, hashCode nhất quán.'
  },
  {
    title: 'Tổng hợp đơn hàng bằng Collections',
    topic: 'Java Core',
    lesson: 'Một vòng lặp có thể vừa gom số lượng theo mã hàng vừa giữ thứ tự xuất hiện đầu tiên. LinkedHashMap phù hợp khi thứ tự này là một phần của hợp đồng trả kết quả.',
    exercise: 'Viết hàm tổng hợp các dòng (A,2), (B,1), (A,3). Kiểm tra kết quả lần lượt là (A,5), (B,1). Viết thêm test cho danh sách rỗng và nhiều dòng liên tiếp cùng mã. Ước tính bộ nhớ theo số mã riêng biệt.',
    question: 'Khi nào chọn vòng lặp thay cho Stream để gom dữ liệu?',
    answer: 'Tôi xét thứ tự đầu ra, cách xử lý dữ liệu sai và khả năng đọc. Với vài quy tắc phụ thuộc thứ tự, vòng lặp và map cục bộ diễn đạt trực tiếp hơn. Với phép gom độc lập từng dòng, collector giúp mô tả phép biến đổi gọn hơn.'
  },
  {
    title: 'Bảo vệ tồn kho khi có nhiều luồng',
    topic: 'Concurrency',
    lesson: 'Kiểm tra tồn kho rồi giảm số lượng là một thao tác ghép. Ngay cả khi từng lần đọc và ghi đều thấy dữ liệu mới, hai yêu cầu vẫn có thể cùng bán đơn vị hàng cuối.',
    exercise: 'Khởi tạo tồn kho bằng 1. Dùng CountDownLatch để cho hai worker cùng bắt đầu mua, rồi chờ cả hai kết thúc. Bảo vệ điều kiện và phép giảm bằng cùng một khóa. Test phải thấy đúng một giao dịch thành công và tồn cuối bằng 0.',
    question: 'Khóa synchronized trong ứng dụng có đủ khi triển khai ba bản sao của dịch vụ?',
    answer: 'Mỗi JVM giữ khóa riêng. Nếu cùng ghi một cơ sở dữ liệu, tôi dùng phép cập nhật có điều kiện như UPDATE với điều kiện stock >= số lượng yêu cầu và kiểm tra số dòng bị ảnh hưởng. Như vậy các bản sao cùng tuân theo một quyết định tại nơi lưu dữ liệu.'
  },
  {
    title: 'Tách nghiệp vụ khỏi Spring',
    topic: 'Spring Boot',
    lesson: 'Constructor injection cho biết chính xác dịch vụ cần cộng tác với thành phần nào. Một dịch vụ tính phí có thể nhận bảng giá và đồng hồ qua constructor để test chạy hoàn toàn trong bộ nhớ.',
    exercise: 'Viết PricingService nhận PriceRepository và Clock. Chọn quy tắc giảm 10% vào Chủ nhật theo múi giờ Asia/Ho_Chi_Minh. Dùng Clock.fixed kiểm tra hai thời điểm cách nhau một phút ở ranh giới thứ Bảy và Chủ nhật.',
    question: 'Vì sao dùng Clock thay cho gọi LocalDate.now() trực tiếp trong nghiệp vụ?',
    answer: 'Clock biến thời gian thành đầu vào điều khiển được. Tôi có thể tái hiện thời điểm ở ranh giới ngày và đặt rõ múi giờ kinh doanh. Bài test chạy lại cho cùng kết quả vào bất kỳ ngày nào.'
  },
  {
    title: 'Xây hợp đồng REST cho đơn hàng',
    topic: 'Spring MVC',
    lesson: 'DTO tiếp nhận dữ liệu của client, service kiểm tra quy tắc nghiệp vụ, còn controller ánh xạ kết quả sang HTTP. Phản hồi tạo mới nên cho client biết đường dẫn truy xuất tài nguyên.',
    exercise: 'Tạo POST /orders nhận sku và quantity. Viết test MockMvc cho ba ca: dữ liệu hợp lệ trả 201 và Location, quantity bằng 0 trả 400 kèm tên trường, JSON lỗi cú pháp trả 400. Ca hợp lệ phải đọc lại được đơn bằng GET tại Location.',
    question: 'Bạn đặt kiểm tra số lượng dương và kiểm tra còn đủ hàng ở đâu?',
    answer: 'Ràng buộc số lượng dương có thể kiểm tra ngay trên DTO và duy trì như bất biến trong miền nghiệp vụ. Mức tồn có thể thay đổi giữa hai yêu cầu nên phải được kiểm tra nguyên tử cùng thao tác trừ hàng ở tầng lưu trữ.'
  },
  {
    title: 'Đọc kế hoạch truy vấn SQL',
    topic: 'SQL',
    lesson: 'Truy vấn lịch sử theo khách hàng cần thứ tự ổn định khi nhiều đơn có cùng thời điểm. Dùng id làm khóa phụ trong ORDER BY giúp kết quả xác định và định nghĩa được vị trí con trỏ.',
    exercise: 'Trong PostgreSQL, thêm 10.000 đơn mẫu rồi truy vấn 20 đơn mới nhất của một khách hàng theo created_at DESC, id DESC. Thử index (customer_id, created_at DESC, id DESC). So sánh hai lần EXPLAIN ANALYZE, ghi kiểu quét, số dòng đọc và bước sắp xếp.',
    question: 'Vì sao bộ tối ưu vẫn có thể chọn quét bảng dù đã có index?',
    answer: 'Nếu phải đọc phần lớn bảng, quét tuần tự có thể rẻ hơn nhiều lần truy cập qua index. Tôi so sánh số dòng ước lượng với thực tế, độ chọn lọc và thống kê trước khi kết luận index có vấn đề.'
  },
  {
    title: 'Khoanh ranh giới giao dịch',
    topic: 'Spring Data',
    lesson: 'Tạo đơn và ghi từng dòng hàng là một thay đổi nghiệp vụ thống nhất. Một transaction cục bộ có thể đảm bảo cùng commit hoặc cùng rollback khi tất cả bản ghi nằm trong cùng cơ sở dữ liệu.',
    exercise: 'Đặt @Transactional ở phương thức service tạo đơn. Chủ động ném RuntimeException sau thao tác lưu đầu tiên. Từ một bài test không bọc transaction, gọi qua bean của Spring, rồi xác nhận từ transaction mới rằng cả hai bảng đều rỗng.',
    question: 'Tại sao gọi một phương thức @Transactional từ phương thức khác trong cùng bean đôi khi không mở transaction mới như dự định?',
    answer: 'Trong chế độ proxy thông thường, lời gọi nội bộ đi trực tiếp qua this và bỏ qua interceptor của Spring. Nếu thực sự cần ranh giới giao dịch riêng, tôi đặt thao tác vào bean khác và gọi qua proxy hoặc dùng TransactionTemplate.'
  },
  {
    title: 'Tìm và sửa N+1',
    topic: 'JPA',
    lesson: 'Lấy một danh sách rồi truy cập quan hệ lazy trong từng lần lặp có thể tạo thêm một truy vấn cho mỗi bản ghi. Chọn dữ liệu cần hiển thị trước khi quyết định cách fetch.',
    exercise: 'Tạo 12 đơn thuộc 12 khách hàng. Xóa persistence context sau bước chuẩn bị. Đếm SQL khi dựng danh sách mã đơn và tên khách, sau đó dùng DTO projection lấy đúng hai trường. Kiểm tra đầu ra giữ nguyên và truy vấn đọc chỉ chạy một lần.',
    question: 'Tại sao chuyển toàn bộ quan hệ sang EAGER thường không giải quyết được chi phí đọc?',
    answer: 'EAGER yêu cầu nạp quan hệ nhưng không đảm bảo dùng một câu JOIN duy nhất. Nó còn nạp cả dữ liệu những màn hình khác không dùng. Tôi chọn projection hoặc fetch join phù hợp với từng trường hợp truy cập và đo lại SQL.'
  },
  {
    title: 'Chống tạo đơn trùng khi gửi lại',
    topic: 'Thiết kế API',
    lesson: 'Client có thể mất kết nối sau khi server đã commit. Một khóa idempotency gắn với client, nội dung yêu cầu và kết quả đã lưu cho phép xử lý lần gửi lại một cách nhất quán.',
    exercise: 'Đặt unique constraint trên cặp client_id và idempotency_key. Lưu đơn và kết quả xử lý trong cùng giao dịch. Test hai lần gửi cùng payload, hai lần gửi đồng thời và một lần tái sử dụng khóa với payload khác. Yêu cầu cuối phải báo xung đột.',
    question: 'Vì sao chỉ kiểm tra khóa tồn tại rồi mới INSERT vẫn có thể tạo bản trùng?',
    answer: 'Hai giao dịch có thể cùng đọc thấy khóa chưa tồn tại. Ràng buộc duy nhất ở cơ sở dữ liệu phân xử lúc ghi. Sau xung đột tôi kết thúc giao dịch lỗi và đọc lại kết quả đã commit để trả về hoặc báo payload khác.'
  },
  {
    title: 'Chọn ranh giới microservice',
    topic: 'Microservices',
    lesson: 'Dịch vụ đơn hàng quản lý thông tin đã bán. Dịch vụ danh mục quản lý thông tin hiện tại của sản phẩm. Giá và tên trên hóa đơn thường cần lưu như ảnh chụp ở thời điểm đặt mua.',
    exercise: 'Vẽ hai dịch vụ Catalog và Orders, ghi chủ sở hữu của từng bảng. Mô tả luồng tạo đơn và cách trả lại hóa đơn cũ sau khi sản phẩm đổi giá. Viết contract test xác nhận đổi Catalog từ 90.000 lên 100.000 không đổi tổng đã chốt của đơn cũ.',
    question: 'Tín hiệu nào cho thấy hai dịch vụ đang bị tách quá nhỏ?',
    answer: 'Nếu một thay đổi nghiệp vụ nhỏ luôn buộc hai nhóm triển khai đồng thời hoặc cần giao dịch đồng bộ qua cả hai dịch vụ, tôi xem lại ranh giới dữ liệu và trách nhiệm. Có thể ghép chúng vào cùng một mô-đun cho đến khi có nhu cầu tách rõ ràng.'
  },
  {
    title: 'Phát sự kiện qua transactional outbox',
    topic: 'Event-driven',
    lesson: 'Ghi đơn và bản ghi outbox trong cùng transaction giúp sự kiện chờ gửi tồn tại cùng dữ liệu đã commit. Worker có thể gửi trùng nếu bị dừng sau khi publish nhưng trước khi đánh dấu đã gửi.',
    exercise: 'Tạo bảng outbox có event_id, payload và sent_at. Mô phỏng worker dừng ngay sau lần publish đầu. Khi khởi động lại, xác nhận consumer nhận hai bản tin nhưng chỉ cộng điểm thưởng một lần nhờ bảng event_id đã xử lý nằm cùng transaction với cập nhật điểm.',
    question: 'Thiết kế outbox có đảm bảo mỗi bản tin chỉ qua broker đúng một lần không?',
    answer: 'Worker thường cung cấp giao hàng ít nhất một lần. Mấu chốt là ghi bền vững ý định phát cùng thay đổi nghiệp vụ và làm cho phía nhận xử lý lại an toàn. Tôi theo dõi tuổi bản ghi chưa gửi để phát hiện backlog.'
  },
  {
    title: 'Đặt ngân sách thời gian cho lời gọi',
    topic: 'Độ tin cậy',
    lesson: 'Timeout giới hạn thời gian giữ tài nguyên của một lần gọi. Retry chỉ phù hợp khi lỗi có khả năng tạm thời, thao tác cho phép lặp lại và ngân sách thời gian của yêu cầu vẫn đủ.',
    exercise: 'Mô phỏng Inventory trả 503 một lần rồi thành công. Cho phép tối đa hai lần gọi GET, mỗi lần 150 ms và backoff 30 ms trong ngân sách 400 ms. Thêm test cho lỗi 400, chậm vượt deadline và hết số lần thử. Ghi số lần gọi thực tế ở mỗi ca.',
    question: 'Tại sao phải giới hạn retry ở một tầng trong chuỗi dịch vụ?',
    answer: 'Nếu ba tầng đều thử tối đa ba lần, một yêu cầu đầu vào có thể gây tới 27 lần gọi tầng cuối. Tôi chọn tầng biết rõ ngữ nghĩa thao tác, giới hạn số lần thử, thêm jitter và truyền deadline để giảm tải khi hệ thống đã chậm.'
  },
  {
    title: 'Chẩn đoán yêu cầu chậm',
    topic: 'Observability',
    lesson: 'Phân vị p95 mô tả ngưỡng thời gian đáp ứng của phần lớn yêu cầu trong cửa sổ quan sát. Để điều tra, cần nối số liệu tổng hợp với trace của các yêu cầu chậm và log có cùng mã tương quan.',
    exercise: 'Thêm độ trễ 300 ms vào 10% lượt gọi Catalog trong môi trường cục bộ. Gửi 200 yêu cầu tới Orders. Thu p50, p95, tỉ lệ lỗi và một trace chậm. Xác định span chiếm nhiều thời gian nhất, bỏ độ trễ rồi đo lại với cùng tải.',
    question: 'Vì sao không gắn order_id làm nhãn cho metric thời gian đáp ứng?',
    answer: 'Mỗi giá trị nhãn có thể tạo thêm chuỗi thời gian và làm chi phí lưu trữ tăng theo số đơn. Tôi dùng nhãn hữu hạn như mẫu route hoặc lớp trạng thái HTTP, còn order_id dùng để tra cứu trong log hoặc trace có kiểm soát.'
  },
  {
    title: 'Phỏng vấn thử hệ thống đặt hàng',
    topic: 'System design',
    lesson: 'Một buổi thiết kế nên bắt đầu từ bất biến nghiệp vụ, quy mô tải và cách đo thành công. Với đặt hàng, phải làm rõ lúc nào giữ tồn, lúc nào chốt giá và client quan sát được gì khi có lỗi giữa chừng.',
    exercise: 'Tự ghi âm 12 phút thiết kế hệ thống đặt hàng cho 500 yêu cầu mỗi giây. Dành 2 phút hỏi yêu cầu, 5 phút vẽ luồng, 3 phút phân tích mất phản hồi sau commit và 2 phút nêu cách đo. Tự chấm đủ bốn bằng chứng: sơ đồ, bất biến, test gửi trùng và chỉ số cảnh báo.',
    question: 'Nếu dịch vụ kho đã giữ hàng nhưng dịch vụ thanh toán tạm ngừng, đơn hàng nên chuyển trạng thái thế nào?',
    answer: 'Tôi làm rõ thời hạn giữ hàng rồi lưu trạng thái chờ thanh toán cùng hạn hết giữ. Worker thử lại trong ngân sách, hoặc hủy và phát lệnh giải phóng khi quá hạn. Mỗi bước có khóa chống trùng. Callback thanh toán đến muộn cần quy tắc đối soát và hoàn tiền nếu đơn đã hủy.'
  }
];
