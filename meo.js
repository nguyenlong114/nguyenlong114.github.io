// Mục Mẹo làm bài: [tên phần, nội dung]. Nội dung viết như lý thuyết ngữ pháp (rich trong app.js), ví dụ tự soạn.
// Số liệu đếm ngày 1/1/2027 trên 266 câu True/False/Not Given của 46 bài đọc, lấy từ bốn trang trong mục nguồn.
export const tips = [
['Đọc trước khi dùng', `
Mẹo giúp bạn *biết chỗ cần soát kỹ* và đoán tốt hơn khi hết giờ. Mẹo không thay được việc đọc bài.
Mỗi mẹo có một nhãn để bạn biết tin đến đâu:
|Nhãn|Nghĩa là gì
|Chính thức|Trang IELTS.org hoặc IDP nói rõ, tin được
|Đã đếm|Web đếm trên 266 câu luyện tập có đáp án, đúng về xu hướng, không phải luôn đúng
|Kinh nghiệm|Lời khuyên phổ biến, chưa có số liệu
Mỗi câu đúng được 1 điểm, trả lời sai không bị trừ điểm (chính thức). Vì vậy *đừng bỏ trống câu nào*.`],

['True, False, Not Given', `
Cách làm đúng: tìm câu trong bài nói về điều đó, rồi hỏi hai câu.
|Câu hỏi|Nếu có|Nếu không
|Bài có nói điều này không?|Hỏi tiếp câu dưới|Not Given
|Bài nói giống hay ngược lại?|Giống: True|Ngược: False
> The museum opens every day. = Bảo tàng mở cửa mỗi ngày. (bài ghi: closed on Mondays. Ngược nhau nên là False)
> The museum is free for students. = Bảo tàng miễn phí cho sinh viên. (bài chỉ ghi giá vé người lớn. Không biết nên là Not Given)
# Mẹo 1: thấy only, all, never thì nghi False
*Đã đếm.* Phỏng đoán "only thường là F hoặc NG" là *có cơ sở*.
|Từ trong câu hỏi|Số câu|False|Not Given|True
|only (chỉ)|5|4|1|0
|all, every|5|3|1|1
|never, no|5|3|0|2
|Cộng lại|15|10|2|3
|Tất cả câu đã đếm|266|89|62|115
Nghĩa là 12 trên 15 câu có từ tuyệt đối *không phải True*. Với câu bình thường, tỉ lệ đó chỉ khoảng 57%.
Lý do: bài đọc hay nói mềm (most, often, usually), còn câu hỏi đổi thành tuyệt đối nên sai.
> Only adults can join. = Chỉ người lớn được tham gia. (bài ghi: adults and teenagers. False)
Bài thật vẫn có câu tuyệt đối mà True, nếu bài nói đúng như vậy (the sole, without exception, none of them).
! Chỉ có 15 câu để đếm, nên đây là dấu hiệu để soát kỹ. Đừng chọn False chỉ vì thấy chữ only.
# Mẹo 2: câu so sánh thì nghi Not Given
*Đã đếm.* Trong 27 câu so sánh hai thứ (more than, better than, less than), 12 câu là *Not Given* (44%). Tính chung, Not Given chỉ chiếm 23%.
Lý do: bài có nói về A và có nói về B, nhưng *không so sánh* A với B.
> Trains are safer than buses. = Tàu hỏa an toàn hơn xe buýt. (bài khen cả hai đều an toàn, không nói cái nào hơn. Not Given)
# Mẹo 3: câu nói mềm thì nghiêng về True
*Đã đếm.* Trong 15 câu có some, may, might, could, often, possible, có 10 câu là *True* (67%). Tính chung, True chiếm 43%.
> Some birds may sleep while flying. = Một số loài chim có thể ngủ khi bay. (bài chỉ cần có một loài như vậy là True)
# Mẹo 4: nhìn cả nhóm câu để soát lại
*Đã đếm.* Xét 36 nhóm có từ 5 câu trở lên:
|Điều kiểm tra|Kết quả
|Nhóm có đủ cả True, False, Not Given|34 trên 36 nhóm
|Nhóm có 3 câu liền nhau cùng đáp án|1 trên 36 nhóm
Làm xong mà nhóm của bạn *thiếu hẳn một loại*, hoặc có 3-4 câu liền nhau giống nhau, hãy soát lại câu bạn ít chắc nhất.
# Mẹo 5: câu trả lời nằm theo thứ tự
*Chính thức.* Câu 1 nằm trước câu 2 trong bài. Biết chỗ của câu 1 và câu 3 thì câu 2 nằm ở giữa. Tìm hết đoạn đó không thấy thì rất có thể là Not Given.
# Mẹo 6: soát những từ nhỏ làm đổi nghĩa
*Chính thức.* IDP có câu mẫu về Marie Curie: câu hỏi viết *both* (cả hai giải Nobel), bài viết chồng bà chỉ cùng nhận một giải, nên là False. Khi đọc câu hỏi, khoanh các từ này:
|Loại từ|Ví dụ
|Số lượng|both, only, all, most, some, few
|Mức chắc chắn|may, can, must, will
|Thời gian|first, before, since, still, no longer
|Quan hệ|because, cause, lead to, more than
# Hết giờ thì đoán thế nào?
Không tìm thấy gì trong bài: chọn *Not Given*. Có từ tuyệt đối mà chưa kịp đọc: chọn *False*. Câu nói mềm: chọn *True*. Viết đúng như đề yêu cầu: đề dùng YES, NO thì không ghi TRUE, FALSE.
! Không dùng kiến thức bên ngoài. Điều bạn biết là đúng ngoài đời vẫn có thể là Not Given.`],

['Các dạng Reading khác', `
# Thứ tự câu hỏi cho biết chỗ tìm
*Chính thức.* Dạng nào đi theo thứ tự bài đọc thì làm trước, vì dễ tìm.
|Dạng câu|Theo thứ tự bài?|Nên làm
|True, False, Not Given|Có|Trước
|Trắc nghiệm A, B, C, D|Có|Trước
|Hoàn thành câu, nối nửa câu|Có|Trước
|Điền tóm tắt, bảng|Không chắc, nhưng thường nằm trong một phần của bài|Trước
|Tìm đoạn chứa thông tin|Không theo thứ tự|Sau, khi đã quen bài
|Nối tên người, nối đặc điểm|Không chắc|Khoanh tên trong bài rồi làm
|Nối tiêu đề|Theo từng đoạn|Làm khi đọc lướt lần đầu
# Nối tiêu đề (Matching headings)
*Chính thức.* Luôn có nhiều tiêu đề hơn số đoạn, nên sẽ có tiêu đề thừa.
Ý chính hay nằm ở *câu đầu hoặc câu cuối* đoạn. Nếu câu hai có but hoặc however thì ý chính thường nằm sau chữ đó (kinh nghiệm).
! Bẫy: tiêu đề có *từ giống hệt* trong đoạn nhưng chỉ là chi tiết nhỏ. Hỏi "cả đoạn nói về gì?", đừng hỏi "từ này nằm ở đâu?".
# Trắc nghiệm
*Kinh nghiệm.* Đáp án đúng thường *viết lại bằng từ khác*. Lựa chọn chép nguyên từ trong bài hay là bẫy, nên phải đọc cả câu.
Gạch lựa chọn nói quá (always, all, only) nếu bài không nói mạnh như vậy.
# Điền từ
Viết quá số từ cho phép là mất điểm câu đó (*chính thức*). Ba lỗi hay gặp:
|Lỗi|Cách tránh
|Quá số từ cho phép|NO MORE THAN TWO WORDS thì viết tối đa 2 từ
|Đổi dạng từ|Lấy từ trong bài thì chép nguyên, không thêm s, không đổi đuôi
|Sai chính tả|Nhìn lại từng chữ trước khi sang câu khác
Từ có gạch nối như check-in tính là một từ.
*Đã đếm.* Trong 106 chỗ trống, 75 chỗ (71%) chỉ cần *một từ*. Đừng cố viết cho đủ số từ tối đa.
Trước khi tìm, đoán loại từ: sau a, an, the là danh từ; sau to thường là động từ; trước danh từ thường là tính từ.
# Chia 60 phút
Ba bài, khoảng 20 phút mỗi bài. *Kinh nghiệm:* bài 3 thường khó nhất, nên làm bài 1 trong 15-17 phút để dành giờ. Câu nào quá 1 phút rưỡi thì chọn tạm, đánh dấu rồi đi tiếp.`],

['Listening', `
Bài nghe chỉ phát *một lần*, câu hỏi luôn theo thứ tự bài nghe (chính thức).
# Mẹo 1: nghe thông tin đầu, chờ thông tin sửa
*Chính thức.* Người nói hay đưa một đáp án rồi đổi ý. Đáp án đúng thường là cái *nói sau*.
Trong đề mẫu điền ghi chú của IELTS.org, người bán đoán cái bàn 10 năm tuổi rồi sửa thành 12. Đáp án là 12.
> The class starts at six. Sorry, half past six. = Lớp bắt đầu lúc sáu giờ. Xin lỗi, sáu rưỡi. (ghi 6.30)
|Từ báo hiệu|Việc cần làm
|sorry, no, wait, actually|Xóa đáp án vừa ghi, nghe số hoặc tên mới
|but, however, although|Ý sau thường mới là ý chính
|at first, originally, we used to|Đây là chuyện cũ, chờ chuyện hiện tại
|in the end, so we decided|Đáp án sắp đến
# Mẹo 2: có nhiều số thì nghe kỹ số đó của cái gì
Cùng đề mẫu đó, người bán đọc liền ba số đo của một cái bàn: cao, dài, sâu. Câu hỏi chỉ hỏi *chiều dài*. Đọc trước câu hỏi để biết cần số nào.
# Mẹo 3: nghe thấy từ trong lựa chọn chưa chắc là đúng
*Chính thức.* IDP nói rõ bạn có thể nghe cả từ của lựa chọn sai. Trong một đề mẫu, công ty nhắc đến nhà thiết kế, nhưng nói là *không tuyển* họ. Nghe tiếp xem người nói đồng ý hay phủ định.
# Mẹo 4: đoán trước khi nghe
Dùng thời gian đọc đề để đoán: chỗ trống là số, tên, ngày hay danh từ? Số ít hay số nhiều?
> two ___ and a lamp = hai ___ và một cái đèn (có two nên phải là danh từ thêm s, ví dụ chairs)
# Mẹo 5: lỡ một câu thì bỏ ngay
*Kinh nghiệm.* Cố nhớ câu vừa lỡ sẽ làm bạn lỡ thêm câu sau. Luôn nhìn trước *hai câu* để biết bài đã đi tới đâu.
# Hay mất điểm vì
|Chỗ sai|Ví dụ
|Thiếu s|ghi ticket, đáp án là tickets
|Nhầm đuôi số|thirteen (13) và thirty (30)
|Đánh vần tên|A và E, G và J, B và V
|Quá số từ|ghi the red car khi chỉ được viết 2 từ`],

['Writing', `
*Chính thức.* Ba điều nên nhớ:
|Quy định|Việc nên làm
|Task 2 nặng gấp đôi Task 1|Dành 40 phút cho Task 2, 20 phút cho Task 1
|Tối thiểu 150 và 250 từ|Viết khoảng 160-180 và 260-290 từ
|Lạc đề, gạch đầu dòng hoặc chép bài đều bị trừ điểm|Viết thành đoạn văn, trả lời đúng câu hỏi
# Task 1
*Kinh nghiệm.* Viết câu tổng quan ngay sau câu mở bài: xu hướng chính, cái lớn nhất, cái thay đổi nhiều nhất. Câu này *không cần số liệu*.
> Overall, car use rose while bus use fell. = Nhìn chung, ô tô được dùng nhiều hơn còn xe buýt ít hơn.
Đừng kể hết mọi con số. Chọn số lớn nhất, nhỏ nhất, điểm đổi chiều và so sánh. Không nêu ý kiến hay đoán lý do.
# Task 2
Đếm xem đề hỏi *mấy câu*, rồi trả lời đủ từng câu. Thiếu một phần thì mất điểm phần trả lời đề.
|Đề hỏi|Phải có trong bài
|To what extent do you agree?|Ý kiến rõ ở mở bài và kết bài
|Discuss both views and give your opinion|Hai phía *và* ý kiến của bạn
|Causes and solutions|Một đoạn nguyên nhân, một đoạn giải pháp
|Advantages outweigh disadvantages?|Nói rõ bên nào nhiều hơn
Mỗi đoạn thân bài: một ý chính, giải thích, một ví dụ. Chừa *5 phút cuối* soát lỗi bạn hay mắc: s ở động từ, mạo từ, thì.
! Đừng học thuộc cả bài mẫu. Đừng nhét từ khó mà bạn không chắc nghĩa.`],

['Speaking', `
*Chính thức.* Bốn phần chấm điểm nặng bằng nhau: trôi chảy, từ vựng, ngữ pháp, phát âm. Vì vậy nói đều và rõ quan trọng ngang với dùng từ hay.
|Phần|Mẹo
|Part 1|Trả lời 2-3 câu: trả lời thẳng, thêm lý do hoặc ví dụ
|Part 2|Dùng 1 phút ghi từ khóa, không viết cả câu. Nói tới khi giám khảo dừng bạn
|Part 3|Nêu ý kiến, lý do, ví dụ, rồi so sánh xưa và nay hoặc hai nhóm người
# Mẹo hay dùng
*Kinh nghiệm.* Chưa nghĩ ra thì mua thời gian bằng câu tự nhiên, đừng im lặng.
> That is a good question. Let me think for a second. = Câu hỏi hay đấy. Để tôi nghĩ một chút.
Không nghe rõ thì hỏi lại, như vậy tốt hơn là trả lời lạc đề.
> Sorry, could you say that again? = Xin lỗi, bạn nhắc lại được không?
Nói sai thì sửa nhanh một lần rồi nói tiếp. Câu chuyện không cần có thật, chỉ cần dễ nói.
! Giám khảo nhận ra bài học thuộc. Học cụm từ và ý, đừng học cả bài.`],

['Mẹo không nên tin', `
|Lời đồn|Sự thật
|Bí thì cứ chọn C|Trong 73 đáp án A-D đã đếm: A 15, B 18, C 23, D 17. C nhỉnh hơn một chút, không đủ để tin
|Có only là chắc chắn False|Hay gặp nhưng không chắc chắn, phải đọc bài
|Viết càng dài càng cao điểm|Không bị trừ vì dài, nhưng dễ lạc ý và hết giờ soát lỗi
|Đọc hết bài rồi mới làm câu hỏi|Thường không đủ giờ. Đọc lướt, rồi tìm chỗ theo câu hỏi
|Nói giọng Anh hoặc Mỹ mới điểm cao|Điểm phát âm tính theo độ rõ ràng, dễ hiểu`],

['Cần đúng bao nhiêu câu?', `
*Chính thức.* Số câu đúng trung bình trên 40 câu, mỗi đề chênh nhau một chút:
|Band|Listening|Reading Academic
|5|16|15
|6|23|23
|7|30|30
|8|35|35
Từ band 6 lên 7 cần thêm khoảng *7 câu*, mỗi phần Listening thêm chưa tới 2 câu.
Điểm chung là trung bình 4 kỹ năng, lẻ *.25* và *.75* được làm tròn *lên*.
> 6.0, 6.5, 6.0, 6.5 = trung bình 6.25, điểm chung là 6.5`],
];
export const tipSources = [
  ['IELTS.org: cấu trúc bài Reading', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading'],
  ['IELTS.org: cấu trúc bài Listening', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-listening'],
  ['IELTS.org: cấu trúc bài Writing', 'https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-writing'],
  ['IELTS.org: cách tính điểm', 'https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail'],
  ['IELTS.org: đề mẫu và đáp án', 'https://ielts.org/take-a-test/preparation-resources/sample-test-questions/academic-test'],
  ['IDP: True, False, Not Given', 'https://ielts.idp.com/kenya/prepare/article-a-closer-look-at-true-false-not-given'],
  ['IDP: nối tiêu đề', 'https://ielts.idp.com/prepare/article-ielts-reading-matching-headings'],
  ['IDP: trắc nghiệm Listening', 'https://ielts.idp.com/prepare/article-ielts-listening-test-multiple-choice-questions'],
];
export const countedSources = [
  ['IELTS-up', 'https://www.ielts-up.com/reading/ielts-reading-practice.html'],
  ['IELTS Exam', 'https://www.ielts-writing.info/EXAM/practice_tests/'],
  ['IELTS Buddy', 'https://www.ieltsbuddy.com/ielts-reading-practice.html'],
  ['IELTS Liz', 'https://ieltsliz.com/true-false-not-given/'],
];
