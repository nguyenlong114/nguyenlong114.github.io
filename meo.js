// Mục Mẹo làm bài: [tên phần, nội dung]. Nội dung viết như lý thuyết ngữ pháp (rich trong app.js), ví dụ tự soạn.
// Số liệu đếm ngày 1/1/2027: bộ 1 có 266 câu True/False/Not Given (46 bài), bộ 2 có 165 câu mới (31 bài) để kiểm tra lại, không trùng câu.
export const tips = [
['Đọc trước khi dùng', `
Mẹo giúp bạn *biết chỗ cần soát kỹ* và đoán tốt hơn khi hết giờ. Mẹo không thay được việc đọc bài.
Mỗi mẹo có một nhãn để bạn biết tin đến đâu:
|Nhãn|Nghĩa là gì
|Chính thức|Trang IELTS.org hoặc IDP nói rõ, tin được
|Đã đếm|Web đếm trên 431 câu luyện tập có đáp án, đúng về xu hướng, không phải luôn đúng
|Kinh nghiệm|Lời khuyên phổ biến, chưa có số liệu
Mỗi câu đúng được 1 điểm, trả lời sai không bị trừ điểm (chính thức). Vì vậy *đừng bỏ trống câu nào*.
# Các mẹo đã được kiểm tra lại
Web tìm ra mẹo từ 266 câu đầu, rồi đếm lại trên *165 câu mới* để xem mẹo còn đúng không:
|Mẹo|Bộ đầu|Bộ mới|Kết luận
|Câu so sánh hay là Not Given|12/27|4/7|Vẫn đúng, nhưng bộ mới ít câu
|Câu nói mềm hay là True|10/15|15/20|Vẫn đúng
|Nhóm câu có đủ T, F, NG|34/36|26/26|Vẫn đúng
|Câu có only không phải True|5/5|2/2|Vẫn đúng, nhưng quá ít câu
|Câu có all, always, never, no không phải True|7/10|5/9|Yếu, không nên dựa vào
Đây là đề luyện tập của các trang khác, không phải đề thi thật.`],

['True, False, Not Given', `
Cách làm đúng: tìm câu trong bài nói về điều đó, rồi hỏi hai câu.
|Câu hỏi|Nếu có|Nếu không
|Bài có nói điều này không?|Hỏi tiếp câu dưới|Not Given
|Bài nói giống hay ngược lại?|Giống: True|Ngược: False
> The museum opens every day. = Bảo tàng mở cửa mỗi ngày. (bài ghi: closed on Mondays. Ngược nhau nên là False)
> The museum is free for students. = Bảo tàng miễn phí cho sinh viên. (bài chỉ ghi giá vé người lớn. Không biết nên là Not Given)
# Mẹo 1: thấy only thì soát kỹ, nghi False hoặc Not Given
*Đã đếm.* Cả 7 câu có only đều *không phải True*. Nhưng các từ tuyệt đối khác thì không rõ như vậy:
|Từ trong câu hỏi|Số câu|False|Not Given|True
|only (chỉ)|7|5|2|0
|all, every, always|13|7|2|4
|never, no|6|3|0|3
|Cộng lại|26|15|4|7
|Tất cả câu đã đếm|431|139|107|185
Với all, always, never, no: 12 trên 19 câu không phải True (63%), còn mức chung là 57%. Gần như nhau, nên *đừng đoán theo các từ này*.
Lý do only hay sai: bài đọc thường nhắc thêm một trường hợp khác.
> Only adults can join. = Chỉ người lớn được tham gia. (bài ghi: adults and teenagers. False)
! Mới có 7 câu only để đếm. Coi đó là dấu hiệu cần tìm trường hợp ngoại lệ trong bài, đừng chọn False ngay.
# Mẹo 2: câu so sánh thì nghi Not Given
*Đã đếm.* Trong 34 câu so sánh hai thứ (more than, better than, less than), 16 câu là *Not Given* (47%). Tính chung, Not Given chỉ chiếm 25%.
Lý do: bài có nói về A và có nói về B, nhưng *không so sánh* A với B.
> Trains are safer than buses. = Tàu hỏa an toàn hơn xe buýt. (bài khen cả hai đều an toàn, không nói cái nào hơn. Not Given)
# Mẹo 3: câu nói mềm thì nghiêng về True
*Đã đếm.* Trong 35 câu có some, may, might, could, often, possible, có 25 câu là *True* (71%). Tính chung, True chiếm 43%.
> Some birds may sleep while flying. = Một số loài chim có thể ngủ khi bay. (bài chỉ cần có một loài như vậy là True)
# Mẹo 4: nhìn cả nhóm câu để soát lại
*Đã đếm.* Xét 62 nhóm có từ 5 câu trở lên:
|Điều kiểm tra|Kết quả
|Nhóm có đủ cả True, False, Not Given|60 trên 62 nhóm
|Nhóm có 3 câu liền nhau cùng đáp án|3 trên 62 nhóm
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
Không tìm thấy gì trong bài: chọn *Not Given*. Câu so sánh mà chưa kịp đọc: chọn *Not Given*. Có only: chọn *False*. Câu nói mềm: chọn *True*. Viết đúng như đề yêu cầu: đề dùng YES, NO thì không ghi TRUE, FALSE.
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
Viết quá số từ cho phép là mất điểm câu đó (*chính thức*). Lấy từ trong bài thì chép nguyên, không đổi đuôi.
Từ có gạch nối như check-in tính là một từ.
*Đã đếm.* Trong 330 chỗ trống, 196 chỗ (59%) chỉ cần *một từ*. Đừng cố viết cho đủ số từ tối đa.
Trước khi tìm, đoán loại từ: sau a, an, the là danh từ; sau to thường là động từ; trước danh từ thường là tính từ.
# Chia 60 phút
Ba bài, khoảng 20 phút mỗi bài. *Kinh nghiệm:* bài 3 thường khó nhất, nên làm bài 1 trong 15-17 phút để dành giờ. Câu nào quá 1 phút rưỡi thì chọn tạm, đánh dấu rồi đi tiếp.`],

['Reading: lỗi hay sai', `
Reading chấm bằng đáp án, không có giám khảo đánh giá cách làm. Muốn điểm cao thì bớt các lỗi mất điểm oan. Các lỗi dưới đây do *IDP* nêu (chính thức).
|Lỗi|Vì sao mất điểm|Cách sửa
|Không đọc kỹ yêu cầu|Đúng ý nhưng sai cách ghi|Gạch chân số từ, chữ cái hay số phải ghi
|Kẹt ở bài 1|Không còn giờ cho bài 3|Hết 20 phút thì sang bài
|Đọc từng chữ từ đầu đến cuối|Chậm, không biết tìm gì|Đọc lướt, xem câu hỏi, rồi tìm chỗ
|Chỉ tìm từ giống hệt|Bài viết ý đó bằng từ khác|Nghĩ trước 1-2 từ gần nghĩa
|Đọc lại một đoạn nhiều lần|Mất giờ mà vẫn rối|Chọn tạm, đánh dấu, quay lại sau
|Nhầm hai dạng câu|True, False hỏi về thông tin. Yes, No hỏi về ý kiến tác giả|Nhìn lại đề trước khi ghi
|Bỏ trống câu khó|Chắc chắn mất điểm|Luôn đoán
# Điều giúp được điểm
*Kinh nghiệm.* Người làm tốt thường có ba thói quen: chỉ được câu trong bài chứng minh đáp án, nhận ra từ gần nghĩa nhanh, và giữ đúng giờ.
> The number of visitors fell sharply. = Số khách giảm mạnh. (câu hỏi có thể viết: there was a big drop in tourists)`],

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
*Kinh nghiệm.* Cố nhớ câu vừa lỡ sẽ làm bạn lỡ thêm câu sau. Luôn nhìn trước *hai câu* để biết bài đã đi tới đâu.`],

['Listening: lỗi hay sai', `
Listening cũng chấm bằng đáp án. Các lỗi trong bảng đầu do *IDP* nêu (chính thức).
|Lỗi|Ví dụ|Cách sửa
|Viết quá số từ|Đề cho ONE word mà ghi the bus: sai, dù bus đúng|Bỏ a, an, the khi chỉ được một từ
|Sai chính tả|libary thay vì library|Chép chính tả các từ hay gặp: library, environment, street, avenue, professor
|Thiếu s, sai dạng từ|ghi ticket, đáp án là tickets|Đọc lại cả câu xem ngữ pháp có khớp không
|Chọn ngay khi nghe thấy từ quen|Người nói đổi ý sau đó|Nghe hết câu rồi mới chọn
|Đoán trước một đáp án rồi chỉ chờ nó|Bỏ lỡ đáp án thật|Chỉ đoán loại từ, không đoán đáp án
|Lạc hướng khi làm bản đồ|Nhầm trái và phải|Ghi sẵn L, R và các hướng lên nháp
|Để trống|Mất cơ hội có điểm|Luôn ghi một đáp án
Hai lỗi người học hay gặp thêm (*kinh nghiệm*):
|Lỗi|Ví dụ
|Nhầm đuôi số|thirteen (13) và thirty (30)
|Nhầm khi đánh vần tên|A và E, G và J, B và V
# Điều giúp được điểm
*Chính thức.* IDP khuyên nghe các từ chỉ đường trong bài nói, nhất là Part 4. Nghe thấy chúng là biết bài sắp sang ý mới. Ví dụ hay gặp: first, next, another, however, finally.
Nghe cả chỗ người nói *nhấn giọng*, vì đó thường là thông tin quan trọng. Viết số bằng chữ hay bằng số đều được.`],

['Writing', `
*Chính thức.* Ba điều nên nhớ:
|Quy định|Việc nên làm
|Task 2 nặng gấp đôi Task 1|Dành 40 phút cho Task 2, 20 phút cho Task 1
|Tối thiểu 150 và 250 từ|Viết khoảng 160-180 và 260-290 từ
|Lạc đề, gạch đầu dòng hoặc chép bài đều bị trừ điểm|Viết thành đoạn văn, trả lời đúng câu hỏi
# Task 1
Viết câu tổng quan: xu hướng chính, cái lớn nhất, cái thay đổi nhiều nhất. Tổng quan rõ là một yêu cầu của band 7 (*chính thức*). Nên đặt ngay sau câu mở bài (*kinh nghiệm*). Câu này *không cần số liệu*.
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

['Writing: lỗi hay sai', `
*Chính thức.* Các lỗi trong hai bảng đầu lấy từ tiêu chí chấm của IELTS.org và bài viết của IDP.
# Task 1
|Lỗi|Cách sửa
|Kể từng số, không nói xu hướng chung|Có câu tổng quan bắt đầu bằng Overall
|Tả mà không có số liệu|Mỗi ý chính kèm ít nhất một con số
|Biểu đồ chỉ có 2 năm mà viết from 2002 to 2012, hoặc declined steadily|Viết in 2002 and 2012, hoặc was lower in 2012
|Viết 14 thousands|Viết 14 thousand hoặc 14,000
|Viết Australia decreased|Cái giảm là con số: The number in Australia decreased
|Giải thích lý do không có trong biểu đồ|Chỉ viết điều nhìn thấy
# Task 2
|Lỗi|Cách sửa
|Chỉ trả lời một phần đề|Gạch chân từng yêu cầu. Chú ý chữ and và danh từ số nhiều như problems
|Chỉ kể some people think mà không nói ý mình|Viết rõ I believe... và giữ ý đó đến hết bài
|Chia đoạn kém, một đoạn quá dài|Mỗi đoạn một ý chính
|Ý nêu ra rồi bỏ đó|Thêm vì sao, rồi một ví dụ
|Dùng câu sáo: In a nutshell, double-edged sword|Viết câu đơn giản của mình
|Bịa nghiên cứu, số liệu khảo sát|Lấy ví dụ từ đời sống
|Từ nối có ở mọi câu|Chỉ dùng khi cần. Dùng this, these, they để nối ý
# Ngữ pháp hay sai
|Lỗi|Sai|Đúng
|Chủ ngữ và động từ|One of my friends are here|One of my friends is here
|Nối hai câu bằng dấu phẩy|I like tea, she likes coffee|I like tea, but she likes coffee
|Câu thiếu vế|Because it is cheap.|People buy it because it is cheap.
|Thiếu s|many problem|many problems
|Câu điều kiện|If I had time, I will go|If I had time, I would go
! Thi trên máy *không có* công cụ báo lỗi chính tả. Gõ nhầm cũng tính là sai chính tả.`],

['Writing: điều được chấm cao', `
*Chính thức.* Giám khảo chấm 4 phần *bằng điểm nhau*. Bảng dưới tóm tắt khác biệt giữa band 6 và band 7 theo tiêu chí của IELTS.org:
|Phần chấm|Band 6|Band 7
|Task 1: làm đúng đề|Có thử viết tổng quan, chọn được ý chính|Tổng quan *rõ*, số liệu chia nhóm hợp lý, nêu được khác biệt chính
|Task 2: trả lời đề|Có ý kiến, nhưng vài ý chưa phát triển đủ|Ý kiến rõ và phát triển, ý chính được giải thích thêm
|Mạch lạc|Từ nối có khi máy móc|Ý đi tiếp rõ ràng, từ nối linh hoạt
|Từ vựng|Đủ dùng, hơi lặp|Có vài từ ít gặp, biết từ nào đi với từ nào, ít lỗi chính tả
|Ngữ pháp|Câu phức còn nhiều lỗi|*Nhiều câu không có lỗi*, câu phức đa dạng
# Nên tập gì để lên điểm?
Từ bảng trên, web rút ra thứ tự nên tập (*kinh nghiệm*):
|Việc|Vì sao nên làm trước
|Trả lời đủ đề, có ý kiến rõ|Không cần thêm từ vựng mới cũng làm được
|Viết câu tổng quan cho Task 1|Chỉ một hai câu nhưng là yêu cầu rõ của band 7
|Giảm lỗi ở câu ngắn|Band 7 cần nhiều câu không lỗi
|Giải thích kỹ một ý|Tốt hơn kể ba ý rồi bỏ đó
> Cycling is cheap, so students who have little money can still travel every day. = Đi xe đạp rẻ nên sinh viên ít tiền vẫn đi lại hằng ngày được. (có ý, có lý do, có kết quả)
Tiêu chí không đòi từ khó. Từ *đúng chỗ* và tự nhiên mới được chấm cao.`],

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
Nói sai thì sửa nhanh một lần rồi nói tiếp. Nên kể chuyện *của chính mình* vì dễ nói hơn. IDP khuyên không bịa chuyện chỉ để nghe thú vị.
! Giám khảo nhận ra bài học thuộc. Học cụm từ và ý, đừng học cả bài.`],

['Speaking: lỗi hay sai', `
*Chính thức.* Các lỗi này do IDP nêu.
|Lỗi|Cách sửa
|Đọc câu trả lời học thuộc|Nói ý nghĩ lúc đó, chỉ học sẵn cụm từ
|Chỉ trả lời yes, no|Thêm vì sao, ví dụ, khi nào, với ai
|Nói dài nhưng lạc đề|Chưa hiểu câu hỏi thì xin giám khảo nhắc lại
|Lặp lại nguyên câu hỏi|Nói lại bằng từ khác
|Lặp mãi một từ như good, nice|Chuẩn bị 2-3 từ thay cho mỗi từ hay dùng
|Dùng furthermore, moreover khi nói|Dùng also, so, but, for example
|Tự sửa lỗi liên tục|Sửa một lần rồi nói tiếp
|Không ghi chú ở Part 2|Dùng cả 1 phút để ghi từ khóa
|Nói quá nhanh hoặc lí nhí|Nói rõ, tốc độ tự nhiên
> Do you like cooking? Yes. = Bạn có thích nấu ăn không? Có. (quá ngắn)
> Yes, I do. I often cook at the weekend because it helps me relax. = Có. Tôi hay nấu vào cuối tuần vì việc đó giúp tôi thư giãn. (tốt hơn)
# Người Việt nên chú ý phát âm
*Kinh nghiệm.* Ba lỗi hay gặp: bỏ âm cuối (like nghe thành lai), bỏ s ở cuối từ, và đọc các âm tiết đều nhau, không nhấn trọng âm.`],

['Speaking: điều được chấm cao', `
*Chính thức.* Bốn phần chấm, mỗi phần *25%*. Khác biệt giữa band 6 và band 7 theo tiêu chí của IELTS.org:
|Phần chấm|Band 6|Band 7
|Trôi chảy|Chịu nói dài, nhưng có lúc ngập ngừng làm rối ý|Nói dài không thấy gắng sức, ngập ngừng không làm mất ý
|Từ vựng|Đủ để nói dài, ý rõ dù có từ dùng chưa hợp|Linh hoạt, có vài từ ít gặp, biết cách nói vòng
|Ngữ pháp|Có câu ngắn và câu phức, câu phức hay sai|*Hay có câu không lỗi*, nhiều kiểu câu
|Phát âm|Phần lớn nghe hiểu được, nhịp điệu chưa đều|Có mọi điểm tốt của band 6, thêm một số điểm của band 8
# Điều giám khảo để ý
|Nên có|Ví dụ
|Nói vòng khi quên từ|the thing you use to open bottles (khi quên chữ bottle opener)
|Câu có hai vế|I like it because..., although it is expensive...
|Nhấn giọng ở từ quan trọng|I *really* enjoyed it
|Ngắt theo cụm|When I was a child / I lived with my grandparents
Giọng vùng miền *không bị trừ điểm* nếu người nghe vẫn hiểu dễ. Ngừng để nghĩ ý thì ít bị ảnh hưởng hơn ngừng để tìm từ hay ngữ pháp.`],

['Mẹo không nên tin', `
|Lời đồn|Sự thật
|Bí thì cứ chọn C|Trong 302 đáp án A-D đã đếm: A 60, B 88, C 89, D 65. C gần bằng B, không đáng tin
|Có only là chắc chắn False|Hay gặp nhưng cũng có câu Not Given, phải đọc bài
|Có all, always, never là False|Khi đếm lại trên đề mới, mẹo này không còn rõ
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
  ['IELTS.org: tiêu chí chấm Writing (PDF)', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-writing-band-descriptors.pdf'],
  ['IELTS.org: tiêu chí chấm Speaking (PDF)', 'https://ielts.org/cdn/ielts-downloadable-assets/ielts-guidance-and-support/ielts-guides/ielts-speaking-band-descriptors.pdf'],
  ['IDP: lỗi hay gặp khi làm Reading', 'https://ielts.idp.com/nepal/prepare/reading/common-mistakes'],
  ['IDP: lỗi hay gặp khi làm Listening', 'https://ielts.idp.com/prepare/article-common-mistakes-ielts-listening'],
  ['IDP: 7 lỗi cần tránh khi thi Listening', 'https://ielts.idp.com/mauritius/about/news-and-articles/article-ielts-listening-mistakes-to-avoid'],
  ['IDP: lỗi hay gặp khi viết Task 1', 'https://ielts.idp.com/mexico/prepare/article-common-ielts-mistakes-writing/en-gb'],
  ['IDP: 7 lỗi khi viết Task 2', 'https://ielts.idp.com/prepare/article-ielts-writing-task-2-7-mistakes-preventing-a-band-7'],
  ['IDP: lỗi ngữ pháp khi viết', 'https://ielts.idp.com/prepare/article-avoid-these-common-grammar-mistakes-in-ielts-writing'],
  ['IDP: 5 lỗi khi nói', 'https://ielts.idp.com/prepare/article-5-mistakes-to-avoid-in-ielts-speaking'],
  ['IDP: 7 lỗi khi nói', 'https://ielts.idp.com/turkey/prepare/article-7-mistakes-ielts-speaking-test/en-gb'],
  ['IDP Việt Nam: lỗi khi nói', 'https://ielts.idp.com/vietnam/about/news-and-articles/article-ielts-speaking-test-common-mistakes/en-gb'],
  ['IDP: True, False, Not Given', 'https://ielts.idp.com/kenya/prepare/article-a-closer-look-at-true-false-not-given'],
  ['IDP: nối tiêu đề', 'https://ielts.idp.com/prepare/article-ielts-reading-matching-headings'],
  ['IDP: trắc nghiệm Listening', 'https://ielts.idp.com/prepare/article-ielts-listening-test-multiple-choice-questions'],
];
export const countedSources = [
  ['IELTS-up', 'https://www.ielts-up.com/reading/ielts-reading-practice.html'],
  ['IELTS Exam', 'https://www.ielts-writing.info/EXAM/practice_tests/'],
  ['IELTS Exam: bài Reading (bộ mới)', 'https://www.ielts-writing.info/EXAM/ielts_reading/'],
  ['IELTS Exam: đề General Training (bộ mới)', 'https://www.ielts-writing.info/EXAM/general_practice_tests/'],
  ['IELTS Buddy', 'https://www.ieltsbuddy.com/ielts-reading-practice.html'],
  ['IELTS Liz', 'https://ieltsliz.com/true-false-not-given/'],
];
