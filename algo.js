export const algoDays = [
  {
    title: "Tìm ca trực lệch nhiệt",
    topic: "Duyệt mảng",
    lesson: "So sánh từng cặp số đo liên tiếp. Giữ độ lệch tuyệt đối lớn nhất và chỉ số kết thúc của cặp đầu tiên đạt độ lệch đó. Một lượt duyệt mất O(n) thời gian và O(1) bộ nhớ phụ.",
    exercise: "Viết int peakJump(int[] temp), trả về chỉ số tính từ 0 của số đo thứ hai trong cặp thắng. Với [7, 11, 8, 4], trả 1 vì hai cặp cùng lệch 4. Mảng có ít hơn hai số trả -1. Thử cả [5, 5].",
    question: "Vì sao Math.abs(temp[i] - temp[i - 1]) có thể sai với hai số nguyên int hợp lệ?",
    answer: "Phép trừ int có thể tràn trước khi tính trị tuyệt đối. Ép toán hạng đầu sang long trước phép trừ rồi so sánh độ lệch dưới dạng long."
  },
  {
    title: "Tấm vé xuất hiện một lần",
    topic: "Bảng băm",
    lesson: "Một lượt đếm số lần xuất hiện theo mã vé. Lượt hai duyệt lại thứ tự đầu vào để tìm vé đơn đầu tiên. Với k mã khác nhau, thời gian kỳ vọng O(n), bộ nhớ O(k).",
    exercise: "Trả chỉ số đầu tiên có mã xuất hiện đúng một lần trong cả danh sách. [AB, CD, AB, EF] trả 1. [K, K] và danh sách rỗng trả -1. Mã vé phân biệt hoa thường.",
    question: "Ta có thể trả kết quả ngay khi gặp mã mới lần đầu không?",
    answer: "Phần còn lại có thể chứa mã đó lần nữa. Phải biết tần suất cuối cùng rồi mới xác định vé đơn, hoặc giữ ứng viên và loại bỏ chúng khi phát hiện bản sao."
  },
  {
    title: "Ghép hai thanh ray",
    topic: "Hai con trỏ",
    lesson: "Với dãy tăng dần, xét thanh ngắn nhất và dài nhất còn lại. Tổng quá nhỏ thì bỏ đầu trái. Tổng quá lớn thì bỏ đầu phải. Hai con trỏ đi tối đa n bước, cần O(1) bộ nhớ phụ.",
    exercise: "Cho mảng chiều dài đã sắp xếp. Trả true nếu hai thanh khác chỉ số có tổng đúng bằng chiều dài cần nối. [1, 4, 4, 9] với mục tiêu 8 trả true. [4] với mục tiêu 8 trả false. Dùng long cho tổng.",
    question: "Khi tổng hai đầu quá nhỏ, vì sao có thể bỏ thanh bên trái?",
    answer: "Thanh bên phải là đối tác dài nhất còn lại. Ghép thanh trái với mọi thanh khác trong khoảng đang xét đều cho tổng nhỏ hơn mục tiêu."
  },
  {
    title: "Ca làm ít lỗi nhất",
    topic: "Cửa sổ cố định",
    lesson: "Tính tổng k phút đầu. Khi dịch cửa sổ một phút, trừ số lỗi rời cửa sổ và cộng số lỗi mới. Mỗi phút chỉ được cập nhật hằng số lần nên cần O(n) thời gian, O(1) bộ nhớ phụ trên mảng.",
    exercise: "Tìm phút bắt đầu của k phút liên tiếp có tổng lỗi nhỏ nhất. Khi hòa chọn phút sớm nhất. Với [3, 0, 2, 0, 1] và k = 2, trả 3. Trả -1 nếu k <= 0 hoặc k vượt độ dài.",
    question: "Nếu đọc một luồng sự kiện một lần và không giữ mảng, bộ nhớ thay đổi thế nào?",
    answer: "Giữ k giá trị gần nhất trong bộ đệm vòng để lấy được phần tử sắp rời cửa sổ. Bộ nhớ phụ khi ấy là O(k)."
  },
  {
    title: "Tra sản lượng theo ca",
    topic: "Tổng tiền tố",
    lesson: "Đặt prefix[0] bằng 0 và prefix[i + 1] bằng tổng i + 1 phần tử đầu. Tổng trên đoạn nửa mở [l, r) bằng prefix[r] - prefix[l]. Chuẩn bị O(n) thời gian và bộ nhớ, mỗi truy vấn O(1).",
    exercise: "Viết lớp ProductionTotals nhận mảng int lúc khởi tạo, có hàm long sum(int l, int r). Với [4, -2, 7, 3], sum(1, 4) trả 8 và sum(2, 2) trả 0. Từ chối chỉ số ngoài điều kiện 0 <= l <= r <= n.",
    question: "Chi phí cập nhật một ngày sản lượng sau khi đã dựng prefix là bao nhiêu?",
    answer: "Thay đổi ở đầu dãy có thể buộc cập nhật mọi tổng phía sau, tốn O(n). Nếu chỉnh sửa thường xuyên, cây Fenwick cho cả cập nhật điểm và truy vấn tổng đoạn trong O(log n)."
  },
  {
    title: "Chọn chuyến giao sớm nhất",
    topic: "Tìm kiếm nhị phân",
    lesson: "Tìm vị trí đầu tiên có thời gian khởi hành lớn hơn hoặc bằng giờ đến. Duy trì đoạn tìm kiếm nửa mở [lo, hi), bỏ ít nhất nửa số ứng viên sau mỗi lần so sánh. Chi phí O(log n) thời gian và O(1) bộ nhớ.",
    exercise: "Đầu vào là giờ khởi hành theo phút đã sắp tăng. Với [45, 60, 60, 90], giờ đến 60 trả chỉ số 1, giờ đến 62 trả 3, giờ đến 91 trả -1. Kiểm tra lịch rỗng.",
    question: "Nếu giờ ở mid vừa khớp, vì sao vẫn tiếp tục tìm?",
    answer: "Có thể còn chuyến ở bên trái cũng khởi hành giờ đó. Đặt hi = mid để giữ mid làm vị trí trả về tiềm năng và tiếp tục thu hẹp."
  },
  {
    title: "Kiểm tra nhật ký lồng nhau",
    topic: "Ngăn xếp",
    lesson: "Mỗi sự kiện mở đẩy tên công việc lên đỉnh. Sự kiện đóng phải khớp tên ở đỉnh trước khi lấy ra. Với tên dài hữu hạn, chuỗi n sự kiện mất O(n) thời gian và O(d) chỗ lưu tên tham chiếu theo độ sâu d.",
    exercise: "Mỗi sự kiện có dạng +tên hoặc -tên. Trả chỉ số sự kiện đóng sai đầu tiên, trả n nếu còn việc mở ở cuối, trả -1 nếu hợp lệ. [+a, +b, -a] trả 2. [+a, -a] trả -1. [+x] trả 1.",
    question: "Chỉ dùng một biến đếm số việc đang mở thì bỏ sót lỗi nào?",
    answer: "Bộ đếm ghi nhận độ sâu nhưng mất thứ tự và tên. Chuỗi +a, +b, -a, -b có tổng cân bằng dù sự kiện -a đóng sai việc trên đỉnh."
  },
  {
    title: "Chờ mức tải giảm",
    topic: "Ngăn xếp đơn điệu",
    lesson: "Lưu chỉ số những ngày đang chờ một mức tải thấp hơn. Khi gặp giá trị nhỏ hơn tải ở đỉnh, lấy đỉnh ra và ghi khoảng cách. Mỗi chỉ số vào và ra tối đa một lần nên mất O(n) thời gian, O(n) bộ nhớ.",
    exercise: "Với mỗi ngày, trả số ngày phải đợi tới mức tải nhỏ hơn nghiêm ngặt đầu tiên. Ghi 0 nếu không có. [6, 6, 4, 7, 3] cho [2, 1, 2, 1, 0]. Thử thêm dãy tăng dần.",
    question: "Nếu dùng điều kiện nhỏ hơn hoặc bằng khi lấy đỉnh ra thì sao?",
    answer: "Hai ngày bằng tải sẽ bị coi là có giảm. Với [6, 6], thuật toán sai trả 1 cho ngày đầu trong khi kết quả đúng là 0."
  },
  {
    title: "Chọn ca bảo trì",
    topic: "Tham lam",
    lesson: "Sắp các khoảng thời gian theo giờ kết thúc, rồi chọn ca đầu tiên tương thích với ca vừa nhận. Sắp xếp tốn O(n log n) và lượt chọn tốn O(n).",
    exercise: "Mỗi khoảng [start, end) có start < end và giá trị như nhau. Tìm số ca nhận được nhiều nhất trên một máy. Với [[0, 8], [0, 2], [2, 4], [3, 5], [4, 8]], trả 3. Hai ca được phép chạm đầu mút.",
    question: "Vì sao luôn có một lịch tối ưu dùng ca kết thúc sớm nhất?",
    answer: "Thay ca đầu của một lịch tối ưu bằng ca kết thúc sớm nhất. Ca mới kết thúc không muộn hơn ca cũ, nên vẫn giữ được tất cả ca còn lại. Lặp lập luận này cho phần lịch còn trống."
  },
  {
    title: "Đường tới cổng sạc",
    topic: "BFS trên lưới",
    lesson: "BFS mở rộng các ô theo khoảng cách tính bằng số bước. Đánh dấu ngay lúc đưa vào hàng đợi để mỗi ô chỉ vào hàng một lần. Lưới R × C cần O(RC) thời gian và bộ nhớ.",
    exercise: "Robot đi bốn hướng, mỗi bước tốn 1. S là điểm đầu, C là cổng, # là tường, dấu chấm là ô trống. Với các hàng [S#C, ...] trả 4. Với [S#C] trả -1. Giả sử lưới chữ nhật có đúng một S và một C.",
    question: "Nếu mỗi ô có chi phí di chuyển khác nhau, BFS còn tối ưu về tổng chi phí không?",
    answer: "Thứ tự theo số cạnh không đảm bảo thứ tự tổng chi phí. Với chi phí không âm, có thể dùng Dijkstra và lấy đỉnh có khoảng cách tạm thời nhỏ nhất."
  },
  {
    title: "Tách cụm cảm biến",
    topic: "DFS trên đồ thị",
    lesson: "Dùng danh sách kề cho mạng vô hướng. Từ mỗi đỉnh chưa thăm, bắt đầu một lượt DFS để đánh dấu cả cụm rồi tăng bộ đếm. Với V đỉnh và E liên kết, thời gian và bộ nhớ gồm danh sách kề là O(V + E).",
    exercise: "Cảm biến đánh số từ 0 tới n - 1. Trả số cụm liên thông, kể cả cảm biến đứng riêng. Với n = 6 và liên kết [[0, 2], [2, 4], [1, 3]], trả 3. Với n = 0 trả 0. Triển khai bằng ArrayDeque.",
    question: "Vì sao phải duyệt cả danh sách đỉnh khi đã có danh sách liên kết?",
    answer: "Đỉnh cô lập không xuất hiện trong cạnh nào nhưng vẫn tạo thành một thành phần liên thông. Khởi động lượt thăm từ từng đỉnh chưa đánh dấu sẽ tính cả trường hợp này."
  },
  {
    title: "Lịch xuất bản gói",
    topic: "Sắp xếp tô pô",
    lesson: "Đếm bậc vào của từng gói. Đưa gói bậc vào 0 vào hàng đợi, sau mỗi lần xuất bản giảm bậc vào của các gói phụ thuộc. Duyệt danh sách kề tốn O(V + E) thời gian và bộ nhớ.",
    exercise: "Trả true nếu xuất bản được toàn bộ n gói. Cặp [u, v] nghĩa là phải xuất bản u trước v. Với n = 4 và [[0, 2], [1, 2], [2, 3]] trả true. Thêm [3, 1] thì trả false. Thử riêng cạnh tự trỏ.",
    question: "Hàng đợi đã rỗng. Làm sao phân biệt hoàn thành với bế tắc?",
    answer: "So số gói đã lấy ra với n. Nếu ít hơn n thì phần còn lại không có đỉnh bậc vào 0 và chứa ít nhất một chu trình."
  },
  {
    title: "Chọn tuần nâng cấp",
    topic: "Quy hoạch động",
    lesson: "Hai tuần liên tiếp không được cùng nâng cấp. Tối ưu trên i tuần bằng giá trị lớn hơn giữa bỏ tuần i và lấy điểm tuần i cộng tối ưu tới i - 2. Duyệt O(n) thời gian, chỉ cần hai giá trị trước nên dùng O(1) bộ nhớ phụ.",
    exercise: "Viết long maxGain(int[] points). Có thể bỏ mọi tuần và điểm có thể âm. Với [5, 2, 6, 6, 3] trả 14 bằng cách chọn chỉ số 0, 2, 4. Với [-2, -1] trả 0.",
    question: "Nếu cần trả cả danh sách tuần đã chọn, hai giá trị gần nhất có đủ không?",
    answer: "Chúng đủ để trả điểm nhưng không lưu quyết định. Có thể giữ bảng O(n) và lần ngược từ tuần cuối, so sánh kết quả khi bỏ và lấy tuần đó."
  },
  {
    title: "Giữ k độ trễ cao nhất",
    topic: "Heap và dữ liệu luồng",
    lesson: "Giữ min-heap có tối đa k phần tử lớn nhất tới hiện tại. Khi heap đầy, thay đỉnh nếu mẫu mới lớn hơn đỉnh. Với k >= 2, n mẫu mất O(n log k) thời gian trong trường hợp xấu nhất và O(k) bộ nhớ.",
    exercise: "Xây lớp LatencyRank nhận k > 0. add(ms) thêm một mẫu. kth() trả OptionalInt rỗng tới khi đủ k mẫu rồi trả mẫu lớn thứ k, tính cả giá trị trùng. Với k = 3 và luồng [9, 4, 9, 1, 12], ba kết quả cuối là [4, 4, 9].",
    question: "Nếu k = 1 hoặc dữ liệu có nhiều giá trị bằng đỉnh, ta làm gì?",
    answer: "Với k = 1 chỉ cần giữ giá trị lớn nhất, thời gian mỗi lần thêm là O(1). Khi heap đã đầy, mẫu mới bằng đỉnh không đổi giá trị thứ k nên có thể bỏ qua."
  }
];
