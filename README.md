# Daily Forge

[Đọc code Java](https://lochuynh22.github.io/daily-forge/traces.html) có 25 biểu thức Java và 35 bộ đầu vào cho mỗi biểu thức. Hãy dự đoán dòng in ra, sau đó thử thay đổi dấu, giá trị biên hoặc khoảng dịch bit. Dùng JDK 21 và chạy `node scripts/verify-traces.js` để kiểm chứng toàn bộ 875 kết quả bằng chính các biểu thức hiển thị trên web.

[Bài tập nhanh](https://lochuynh22.github.io/daily-forge/drills.html) gồm 96 bài tính kết quả từ dữ kiện cụ thể. Mỗi chủ đề có tám tình huống, từ trường hợp thông thường đến các điểm biên. Sau khi nộp số nguyên, bạn có thể đối chiếu lời giải, luyện lại và lưu tiến độ cùng bản sao của lộ trình.

[Học trên web](https://lochuynh22.github.io/daily-forge/)

Lộ trình tiếng Việt gồm 42 buổi trong 6 tuần. Mỗi chu kỳ ba buổi đi lần lượt qua thuật toán, Java backend và full-stack. Bạn có thể lọc một chủ đề để học liên tục 14 buổi.

## Cách học mỗi ngày

1. Chọn **Đến buổi cần học**. Đọc kiến thức và tự làm bài thực hành bằng IDE của bạn.
2. Với buổi thuật toán, kiểm tra lời giải bằng ví dụ rồi dùng liên kết LeetCode để luyện thêm cùng kỹ thuật.
3. Tự trả lời câu hỏi phỏng vấn trước khi mở gợi ý. Ghi lại một điểm cần ôn và đánh dấu đã học.

Ghi chú và tiến độ nằm trong bộ nhớ cục bộ của trình duyệt. Mỗi buổi có đường dẫn riêng để đánh dấu trang. Khi đổi thiết bị hoặc xóa dữ liệu trang, bạn sẽ có một sổ luyện tập riêng.

## Quiz phỏng vấn

[Mở phòng phỏng vấn Java backend và microservices](https://lochuynh22.github.io/daily-forge/quiz.html)

Chọn phiên 3, 5 hoặc 10 câu trong 24 tình huống. Có thể lọc theo chủ đề và độ khó. Viết câu trả lời rồi chốt để mở đáp án cùng ba tiêu chí đối chiếu. Khi luyện lại, bạn có thể so với chính câu trả lời trước. Tải **Sổ ôn tập (.md)** để đọc lại các câu đã đánh giá.

Chọn **Luyện câu hôm nay** để bắt đầu ngay với một tình huống. Câu hỏi đổi theo ngày trên thiết bị và luân phiên giữa Java và microservices. Nút sao chép sau phần đáp án tạo liên kết tới đề bài để bạn bè tự luyện.

Chọn **Chỉ ôn câu còn vướng** để làm lại ngay. Chế độ **Ôn theo lịch hôm nay** lấy cả câu đến hạn và quá hạn theo ngày trên thiết bị. Lần đầu mỗi câu hẹn ôn vào ngày kế tiếp. Tự đánh giá đã nắm vào đúng hạn hoặc muộn hơn sẽ tăng khoảng cách lần lượt lên 3, 7, 14 rồi 30 ngày. Chọn **Cần ôn lại** đặt lịch về ngày mai. Bản nháp, đáp án đã chốt và vị trí trong phiên tự khôi phục khi mở lại trên cùng trình duyệt.

Mỗi tình huống có thêm một câu hỏi đào sâu. Bạn có thể thử trả lời câu này sau khi chốt câu chính. Trang [Sao lưu tiến độ](https://lochuynh22.github.io/daily-forge/data.html) cho phép tải toàn bộ tiến độ bài học và quiz, kể cả phiên đang viết, rồi khôi phục trên trình duyệt khác. Khi nhập tệp, trang hiển thị số liệu để bạn kiểm tra và cho phép hoàn tác trong cùng trang.

Sau khi chốt, đánh dấu những ý bạn thực sự đã nêu. Sổ phỏng vấn sẽ ghi lại các ý còn thiếu và giữ chúng trong bản xuất Markdown. Mục **Đọc sâu** dẫn đến tài liệu tương ứng với từng tình huống.

Khi muốn luyện nói ngắn gọn, mở **Bấm giờ trả lời** và chọn mục tiêu 2 hoặc 5 phút. Đồng hồ hỗ trợ tạm dừng, tiếp tục và tự dừng khi bạn chốt đáp án. Bạn vẫn có thể viết tiếp sau thời gian mục tiêu.

## Học ngoại tuyến và ôn bài cũ

Trên trang sao lưu, chọn **Tải để học ngoại tuyến** trước khi mất mạng. Khi trình duyệt báo đã lưu, lộ trình và quiz có thể mở lại trên cùng thiết bị. Các liên kết LeetCode vẫn cần mạng. Trong phòng phỏng vấn, **Sổ phỏng vấn** hiển thị lịch ôn bảy ngày, hỗ trợ tìm câu đã làm bằng tiếng Việt có dấu hoặc không dấu và bắt đầu luyện lại từng câu.

## Môi trường trên máy

Cần Node.js 20 trở lên. Chạy `npm start` rồi mở [localhost:4173](http://localhost:4173). Chạy `npm test` để kiểm tra cấu trúc lộ trình và cách khôi phục tiến độ.

Để kiểm thử tương tác trên Chromium, chạy `npm ci`, `npx playwright-core install chromium` rồi `npm run test:browser`. Bộ kiểm thử khởi động máy chủ cục bộ trên một cổng trống và kiểm tra bố cục từ 320 đến 1280 px.

Có thể chạy cùng kịch bản trên Firefox hoặc WebKit sau khi cài trình duyệt tương ứng bằng Playwright. Ví dụ, chạy `npx playwright-core install firefox` rồi `npm run test:browser -- firefox`. Giao diện tự chọn bảng màu sáng hoặc tối theo thiết bị.

Dùng `npm run test:browser -- chromium --live` sau khi GitHub Pages triển khai để kiểm tra trên địa chỉ thật. Kịch bản tạo ngữ cảnh trình duyệt riêng cho dữ liệu thử nghiệm.
