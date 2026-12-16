NHẬP ĐỀ BẰNG EXCEL / CSV VÀ MEDIA — mẫu v1

1. Giải nén ZIP, sửa các bảng và thay media, rồi chọn thư mục vừa giải nén trong Quản lý đề → Tạo / Nhập đề.
2. Excel: dùng một workbook .xlsx, các sheet có tên exam, parts, groups, questions, matching_options. CSV: dùng các file cùng tên (.csv), mã hóa UTF-8, dấu phân cách phẩy, chấm phẩy hoặc tab. matching_options chỉ cần khi có câu ghép.
3. Giữ nguyên tên cột ở dòng đầu. Mẫu có dữ liệu minh họa, hãy thay bằng đề của bạn. Không gộp ô trong bảng dữ liệu. Ô trống được giữ trống; không nhập chữ null.
4. exam có đúng 1 dòng: title, description. Các cột tùy chọn: exam_type (MOCK/PLACEMENT/LEVEL_CHECK), certificate_type (IELTS/TOEIC), certificate_variant (ACADEMIC/GENERAL cho IELTS; LR cho TOEIC), target_level (A1–C2), pass_score. Thời gian của đề là tổng thời gian các phần (section_time_seconds), không nhập riêng. Đề TOEIC chỉ có Listening và Reading.
5. parts: section_type, part_no, title, section_time_seconds; tùy chọn instruction, content, audio_file, image_file. section_type là LISTENING/READING/WRITING/SPEAKING. section_time_seconds là thời gian làm bài của kỹ năng, tính bằng giây, bắt buộc với mọi kỹ năng và phải giống nhau ở mọi dòng của cùng kỹ năng. IELTS thi thử: Writing đúng 3600 giây, Speaking 660–840 giây.
6. groups: section_type, part_no, group_no; tùy chọn title, instruction, content, audio_file, image_file. Một nhóm là một đoạn văn/audio với các câu đi kèm. Các câu cùng đoạn phải có cùng group_no.
7. questions: section_type, part_no, group_no, question_no, content. Tùy chọn question_type, difficulty (EASY/MEDIUM/HARD), points, option_a đến option_h, correct_answers, accepted_answers, case_sensitive, matching_answers, explanation, rubric_notes, sample_answer, minimum_words, task_type.
8. SINGLE_CHOICE: ít nhất 2 lựa chọn option_a...h, correct_answers là một nhãn như A. MULTIPLE_CHOICE: correct_answers dùng |, ví dụ A|C. Mỗi nhãn đúng phải có nội dung lựa chọn.
9. TEXT_ENTRY: accepted_answers dùng | để liệt kê cách viết được chấp nhận, ví dụ evening|the evening. case_sensitive là true hoặc false. Không dùng option_a...h cho dạng này.
10. MATCHING: matching_options khai báo section_type, part_no, group_no, label, content. matching_answers của câu phải dùng nhãn có trong bảng, ví dụ A. Các nhãn trong cùng nhóm phải khác nhau.
11. WRITTEN_RESPONSE chỉ thuộc WRITING; SPOKEN_RESPONSE chỉ thuộc SPEAKING. Không nhập lựa chọn hay đáp án cố định. rubric_notes và sample_answer chỉ người chấm thấy. minimum_words từ 1–1000 chỉ dùng cho bài viết. task_type là bắt buộc với câu viết/nói: TASK_1 hoặc TASK_2 cho WRITTEN_RESPONSE, PART_1, PART_2 hoặc PART_3 cho SPOKEN_RESPONSE; để trống với các dạng khác. IELTS thi thử: Writing có đúng một TASK_1 và một TASK_2, Speaking có đủ PART_1, PART_2 và PART_3.
12. Tên kỹ năng là cố định; phần/nhóm/câu được sắp theo part_no, group_no, question_no tăng dần, không theo thứ tự file trên ổ đĩa. Không trùng số trong cùng một phần/nhóm tương ứng. Thứ tự kỹ năng là Listening, Reading, Writing, Speaking. Điểm tổng và thứ tự nội bộ được hệ thống tính lại.
13. audio_file / image_file trỏ từ gốc thư mục, ví dụ media/sample.wav hoặc media/photo.png. Không dùng URL, đường dẫn ổ đĩa hoặc ../. Cùng một file có thể được tham chiếu nhiều lần, chỉ upload một lần.
14. MP3/WAV tối đa 50 MiB/file; JPG/PNG tối đa 10 MiB/file. Workbook .xlsx tối đa 5 MiB; mỗi CSV tối đa 1 MiB. Tối đa 500 câu, 500 file và 500 MiB/thư mục. Ô số dùng giá trị số, không nhập dấu phân cách hàng nghìn. CSV dùng dấu chấm cho phần thập phân.
15. Xem trước, sửa các lỗi có tên bảng/dòng rồi xác nhận. Chỉ lúc xác nhận mới tạo nháp và upload. Đề chưa được xuất bản; mở form để kiểm tra và gửi duyệt theo quy trình hiện có.
16. Giữ trang mở khi upload. Nếu mất mạng lúc lưu, mở nháp hoặc danh sách đề để xác nhận trước khi nhập lại. Không có thao tác tự gửi lại gây tạo đề trùng.

Đề này chỉ minh họa định dạng, không phải đề IELTS/TOEIC hoàn chỉnh. sample.wav chứa âm mẫu, cần thay bằng audio đề thật.
