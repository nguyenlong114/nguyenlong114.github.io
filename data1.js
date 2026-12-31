// Cách ghi bài giảng: "# " tiêu đề, "> câu Anh = nghĩa" ví dụ, "! " lỗi hay gặp, *chữ* in đậm.
// Cách ghi câu hỏi: [câu hỏi, đáp án, giải thích]. Đáp án là mảng (phần tử đầu luôn đúng, web tự trộn),
// "=a|b" (điền từ, chấp nhận a hoặc b), hoặc "T"/"F"/"N" (True/False/Not Given).
export default [
{
  g: { t: 'Câu tiếng Anh và động từ to be', h: `
Mỗi câu tiếng Anh cần *chủ ngữ* (ai, cái gì) và *động từ*. Tiếng Việt nói "Tôi mệt" là đủ. Tiếng Anh phải có thêm "am": *I am tired*.
# Công thức
| Loại câu | Cách ghép | Ví dụ
| Khẳng định | chủ ngữ + am/is/are | She is busy.
| Phủ định | chủ ngữ + am/is/are + not | She is not busy.
| Câu hỏi | Am/Is/Are + chủ ngữ? | Is she busy?
| Có từ để hỏi | Where/How... + am/is/are + chủ ngữ? | Where is she?
# Chia to be ở hiện tại
| Chủ ngữ | To be | Viết tắt | Phủ định viết tắt
| I | am | I'm | I'm not
| he, she, it, một người, một vật | is | he's, she's, it's | isn't
| you, we, they, số nhiều | are | you're, we're, they're | aren't
Hai người nối bằng and là số nhiều: *Lan and I are*, *my father and my mother are*.
# Khi nào dùng to be?
Trước *danh từ*, để nói là ai, là gì:
> I am a student. = Tôi là học sinh.
> They are doctors. = Họ là bác sĩ.
Trước *tính từ*, để nói như thế nào:
> My mother is kind. = Mẹ tôi tốt bụng.
> This question is easy. = Câu hỏi này dễ.
Trước *nơi chốn*, để nói ở đâu, từ đâu đến:
> They are at home. = Họ đang ở nhà.
> I am from Vietnam. = Tôi đến từ Việt Nam.
Nói *tuổi, thời tiết, giờ* cũng dùng to be. Thời tiết và giờ lấy *it* làm chủ ngữ.
> I am twenty years old. = Tôi hai mươi tuổi.
> It is cold today. = Hôm nay trời lạnh.
# Trả lời ngắn
> Are you ready? Yes, I am. = Bạn sẵn sàng chưa? Rồi.
> Is he at work? No, he isn't. = Anh ấy đang ở chỗ làm à? Không.
Trả lời Yes thì *không viết tắt*: Yes, I am, không phải Yes, I'm.
# Điểm dễ nhầm
To be và động từ thường *không đi chung* khi động từ ở dạng gốc. Chọn một trong hai: I am tired (tính từ) hoặc I sleep (động từ).
Tính từ không đổi theo số nhiều: The bags are *heavy*, không phải heavies.
! Sai: She beautiful. Đúng: She *is* beautiful. Tính từ không tự làm động từ được.
! Sai: I am go to school. Đúng: I *go* to school.
! Sai: My hometown it is small. Đúng: *My hometown is* small. Không nhắc lại chủ ngữ.
! Sai: Is a nice city. Đúng: *It is* a nice city. Câu nào cũng cần chủ ngữ.
# Dùng trong IELTS
Speaking Part 1 luôn cần to be để giới thiệu bản thân, quê quán, nhà ở.
> My hometown is in the north of Vietnam. = Quê tôi ở miền Bắc Việt Nam.`,
  q: [
    ['My brothers ___ tall.', ['are', 'is', 'am'], '"My brothers" là số nhiều (có s) nên đi với are.'],
    ['Câu nào đúng?', ['She is hungry.', 'She hungry.', 'She are hungry.'], 'Hungry là tính từ nên cần to be. She đi với is.'],
    ['I ___ from Vietnam. (điền to be)', '=am', 'I luôn đi với am.'],
    ['Chọn câu hỏi đúng:', ['Is he a teacher?', 'He is teacher?', 'Are he a teacher?'], 'Đưa is lên trước chủ ngữ he.'],
    ['Câu nào sai?', ['I am like music.', 'I like music.', 'I am happy.'], 'Like đã là động từ chính, không thêm am.'],
  ] },
  v: { t: 'Con người và gia đình', w: `
parent|bố hoặc mẹ|My parents live in Hue.
relative|họ hàng|Many relatives visit us at Tet.
sibling|anh chị em ruột|I have two siblings.
neighbour|hàng xóm|Our neighbour is very friendly.
adult|người lớn|Tickets for adults cost more.
friendly|thân thiện|The people here are friendly.
polite|lịch sự|He is always polite to customers.
shy|nhút nhát|I was a shy child.
grow up|lớn lên|I grew up in a small village.
get on with|hòa hợp với|I get on with my sister.` },
  s: { k: 'R', t: 'My family', tip: 'Đọc câu hỏi trước, gạch chân từ quan trọng, rồi mới tìm trong bài. Không cần dịch từng chữ.', p: `
My name is Linh. I am nineteen years old and I am a student. I live in Da Nang with my parents and my younger brother, Nam. My father is a bus driver and my mother is a nurse. She often works at night, so my father cooks dinner.

Nam is twelve. He is shy at school, but he is very funny at home. On Sundays, we visit our grandmother. Her house is near the sea.`,
  q: [
    ['What is Linh\'s mother\'s job?', ['a nurse', 'a bus driver', 'a student'], 'Câu trong bài: "my mother is a nurse".'],
    ['Why does the father cook dinner?', ['The mother often works at night.', 'He is a cook.', 'He does not work.'], 'Từ "so" (vì vậy) nối nguyên nhân với kết quả: mẹ làm đêm, vì vậy bố nấu.'],
    ['How old is Nam? (viết bằng chữ, 1 từ)', '=twelve|12', '"Nam is twelve."'],
    ['Nam is quiet and shy at home.', 'F', 'Nam nhút nhát ở trường, còn ở nhà thì rất vui tính. Thông tin trái ngược nên là False.'],
    ['Their grandmother lives near the sea.', 'T', '"Her house is near the sea."'],
  ] },
},
{
  g: { t: 'Hiện tại đơn: thói quen và sự thật', h: `
Dùng hiện tại đơn cho việc *lặp lại*, *sự thật* và *trạng thái lâu dài*. Nó không nói về việc đang xảy ra ngay lúc này.
# Công thức
| Chủ ngữ | Động từ | Ví dụ
| I, you, we, they, số nhiều | giữ nguyên | They work here.
| he, she, it, số ít | thêm s hoặc es | She works here.
Danh từ không đếm được như water, air tính như *it*: Water *boils*.
# Bốn cách dùng
Thói quen, việc lặp lại:
> I drink coffee every morning. = Sáng nào tôi cũng uống cà phê.
> We visit our grandparents twice a month. = Chúng tôi thăm ông bà hai lần một tháng.
Sự thật luôn đúng:
> Water boils at 100 degrees. = Nước sôi ở 100 độ.
Tình trạng lâu dài:
> She works in a bank. = Cô ấy làm ở ngân hàng.
Lịch cố định của tàu, xe, cửa hàng:
> The bus leaves at six. = Xe buýt chạy lúc sáu giờ.
# Cách thêm s, es
| Động từ tận cùng | Cách thêm | Ví dụ
| đa số | s | works, lives, opens
| o, s, x, ch, sh | es | goes, watches, washes
| phụ âm + y | đổi y thành ies | study, studies
| nguyên âm + y | chỉ thêm s | play, plays
| have | đổi thành has | She has a car.
# Từ chỉ mức độ thường xuyên
| Từ | Nghĩa | Khoảng
| always | luôn luôn | 100%
| usually | thường | 80%
| often | hay | 60%
| sometimes | thỉnh thoảng | 40%
| rarely | hiếm khi | 10%
| never | không bao giờ | 0%
Đặt *trước động từ thường* nhưng *sau to be*.
> He usually walks to work. = Anh ấy thường đi bộ đi làm.
> He is always late. = Anh ấy luôn đến muộn.
# Dấu hiệu nhận biết
every day, every week, on Mondays, once a week, twice a month, và các từ trong bảng trên. Cụm dài như every morning đứng *đầu hoặc cuối câu*.
# Điểm dễ nhầm
*My brother, Lan, this shop* đều là he, she, it nên phải thêm s. *People, children* là số nhiều nên không thêm s.
Never đã mang nghĩa phủ định, nên không dùng thêm not: He *never eats* meat.
! Sai: My sister live here. Đúng: My sister *lives* here.
! Sai: He goes always to bed late. Đúng: He *always goes* to bed late.
! Sai: She haves a phone. Đúng: She *has* a phone.
# Dùng trong IELTS
Speaking Part 1 hỏi thói quen. Writing Task 2 nêu ý kiến chung. Cả hai đều dùng hiện tại đơn.
> Most people in my town work on farms. = Phần lớn người ở thị trấn tôi làm nông.`,
  q: [
    ['My father ___ TV every evening.', ['watches', 'watch', 'watchs'], 'My father bằng he, và watch tận cùng ch nên thêm es.'],
    ['She (study) ___ English at night.', '=studies', 'Phụ âm d + y đổi thành ies.'],
    ['We ___ lunch at noon.', ['have', 'has', 'haves'], 'We giữ nguyên have.'],
    ['Câu nào đúng?', ['He is never angry.', 'He never is angry.', 'He never angry.'], 'Never đứng sau to be.'],
    ['Nam (go) ___ to school by bike.', '=goes', 'Nam bằng he, go thêm es.'],
  ] },
  v: { t: 'Sinh hoạt hằng ngày', w: `
wake up|thức dậy|I wake up at six.
have breakfast|ăn sáng|We have breakfast together.
commute|đi lại từ nhà đến chỗ làm|I commute by bus.
housework|việc nhà|Everyone shares the housework.
relax|thư giãn|I relax after dinner.
spare time|thời gian rảnh|I read in my spare time.
habit|thói quen|Reading is a good habit.
rarely|hiếm khi|She rarely eats meat.
busy|bận rộn|Monday is a busy day.
go to bed|đi ngủ|I go to bed at eleven.` },
  s: { k: 'L', t: 'Joining a gym', tip: 'Listening Part 1 thường hỏi tên, số, ngày giờ. Đọc trước câu hỏi và đoán loại từ cần điền.', s: [
    ['A', 'Good morning, City Gym. How can I help you?'],
    ['B', 'Hello. I want to join the gym, please.'],
    ['A', 'Of course. What is your name?'],
    ['B', 'It is Anna Brown. Brown is B, R, O, W, N.'],
    ['A', 'Thank you. And your phone number?'],
    ['B', 'It is 0 7 5, 4 2 8.'],
    ['A', 'When do you want to come?'],
    ['B', 'I work on weekdays, so I can only come on Saturdays.'],
    ['A', 'That is fine. We open at seven thirty on Saturdays. It costs twenty pounds a month.'],
    ['B', 'Great. Do I need to bring anything?'],
    ['A', 'Just bring a towel. We have water here.'],
  ], q: [
    ['Family name: ___', '=brown', 'Người nói đánh vần B-R-O-W-N.'],
    ['Phone number: ___', '=075428|075 428', 'Viết số liền nhau: 075428.'],
    ['Anna can come on ___.', ['Saturdays', 'weekdays', 'Sundays'], 'Weekdays có được nhắc đến nhưng là bẫy: ngày đó cô ấy đi làm.'],
    ['Price per month: £___', '=20|twenty', '"It costs twenty pounds a month."'],
    ['Anna needs to bring a ___.', '=towel', '"Just bring a towel." Nước thì phòng tập có sẵn.'],
  ] },
},
{
  g: { t: 'Phủ định và câu hỏi với do, does', h: `
Động từ thường không tự tạo câu phủ định và câu hỏi được. Nó cần trợ động từ *do* hoặc *does*.
# Công thức
| Loại câu | I, you, we, they | he, she, it
| Khẳng định | I like tea. | She likes tea.
| Phủ định | I do not like tea. | She does not like tea.
| Câu hỏi | Do you like tea? | Does she like tea?
| Trả lời ngắn | Yes, I do. No, I don't. | Yes, she does. No, she doesn't.
Do not viết tắt là *don't*. Does not viết tắt là *doesn't*.
# Phủ định
> I don't eat meat. = Tôi không ăn thịt.
> She doesn't drive. = Cô ấy không lái xe.
> My parents don't live here. = Bố mẹ tôi không sống ở đây.
# Câu hỏi
> Do you like tea? = Bạn có thích trà không?
> Does he have a dog? = Anh ấy có nuôi chó không?
Khi có từ để hỏi, ghép theo thứ tự: *từ để hỏi + do/does + chủ ngữ + động từ gốc*.
> Where does he live? = Anh ấy sống ở đâu?
> What time do you get up? = Bạn dậy lúc mấy giờ?
> Who do you live with? = Bạn sống với ai?
# Từ để hỏi
| Từ | Hỏi về | Ví dụ
| what | cái gì | What do you do?
| where | nơi chốn | Where do they work?
| when, what time | thời gian | When does it start?
| who | người | Who do you know?
| why | lý do | Why does she study?
| how | cách thức | How do you cook it?
| how often | mức độ thường xuyên | How often do you run?
| how long | bao lâu | How long does it take?
# Khi nào dùng do, khi nào dùng to be?
Nhìn vào từ chính của câu. Nếu là *động từ* (like, live, work) thì dùng do, does. Nếu là *tính từ, danh từ, nơi chốn* thì dùng am, is, are.
> Do you work here? = Bạn làm ở đây à? (work là động từ)
> Are you tired? = Bạn mệt à? (tired là tính từ)
# Điểm dễ nhầm
Does đã mang chữ s rồi, nên động từ sau nó trở về *dạng gốc*. Has cũng trở về *have*.
Hỏi bằng do thì trả lời bằng do. Hỏi bằng is thì trả lời bằng is.
! Sai: She doesn't likes tea. Đúng: She doesn't *like* tea.
! Sai: Do you are tired? Đúng: *Are* you tired?
! Sai: Where you live? Đúng: Where *do* you live?
! Sai: What means this word? Đúng: What *does* this word *mean*?
# Dùng trong IELTS
Khi không hiểu một từ trong Speaking, bạn được phép hỏi lại.
> What does this word mean? = Từ này nghĩa là gì?`,
  q: [
    ['He ___ like coffee.', ["doesn't", "don't", "isn't"], 'He đi với doesn\'t, và like là động từ thường.'],
    ['Where ___ your parents live?', ['do', 'does', 'are'], 'Your parents là số nhiều.'],
    ['Câu nào đúng?', ['Does she work here?', 'Does she works here?', 'Is she work here?'], 'Sau does dùng động từ gốc.'],
    ['Why ___ you late today?', ['are', 'do', 'does'], 'Late là tính từ nên dùng to be.'],
    ['Đổi sang phủ định: "They play football." They ___ play football.', "=don't|do not", 'They đi với do not.'],
  ] },
  v: { t: 'Nhà ở', w: `
flat|căn hộ|I live in a small flat.
rent|thuê; tiền thuê nhà|We rent a house near the station.
furniture|đồ nội thất (không đếm được)|The furniture is old.
kitchen|nhà bếp|The kitchen is bright.
upstairs|trên lầu|My bedroom is upstairs.
comfortable|thoải mái|This chair is comfortable.
spacious|rộng rãi|The living room is spacious.
quiet|yên tĩnh|It is a quiet street.
hometown|quê hương|My hometown is Vinh.
move to|chuyển đến|We moved to Hanoi last year.` },
  s: { k: 'S', t: 'Speaking Part 1: Nhà và quê', min: 40, task: `Answer these questions. Give 2-3 sentences for each.
1. Where do you live now?
2. What do you like about your home?
3. Where is your hometown?
4. Is your hometown a good place for young people?`,
  tip: `
Công thức trả lời Part 1: *trả lời thẳng + lý do + ví dụ*. Đừng trả lời một từ rồi dừng.
> I live in a flat in Hanoi. = Trả lời thẳng.
> I like it because it is quiet. = Thêm lý do với because.
> For example, I can study at night. = Thêm ví dụ.`,
  sample: `I live in a small flat in Hanoi with my family. It is on the fifth floor.

I like my home because it is quiet and comfortable. For example, I can study at night and nobody makes noise.

My hometown is Vinh. It is a city in the centre of Vietnam.

I think it is good for young people because it has a big university. However, there are not many jobs, so some people move to Hanoi.` },
},
{
  g: { t: 'Danh từ đếm được, không đếm được', h: `
Trước khi dùng một danh từ, hãy hỏi: *đếm được từng cái không?* Câu trả lời quyết định có thêm s không, và đi với từ chỉ số lượng nào.
# So sánh hai loại
| | Đếm được | Không đếm được
| Số ít | a book, an egg | không dùng a, an
| Số nhiều | books, eggs | không thêm s
| Động từ | is hoặc are | luôn là is
| Hỏi số lượng | How many? | How much?
> The books are new. = Những cuốn sách này mới.
> The information is useful. = Thông tin này hữu ích.
# Danh từ không đếm được hay gặp
*Chất, đồ ăn uống*: water, milk, rice, bread. *Ý trừu tượng*: advice, information, news, time, knowledge. *Nhóm đồ vật*: money, furniture, luggage, homework, traffic.
Muốn đếm thì mượn một từ khác: *a piece of* advice, *a glass of* water, *a bag of* rice.
> She gave me a piece of advice. = Cô ấy cho tôi một lời khuyên.
# Cách thêm s vào danh từ
| Tận cùng | Cách thêm | Ví dụ
| đa số | s | cats, cars
| s, x, ch, sh | es | boxes, buses
| phụ âm + y | ies | cities, babies
| f, fe (một số từ) | ves | knives, lives
# Số nhiều đặc biệt
man/men, woman/women, child/*children*, person/*people*, foot/feet, tooth/teeth. Những từ này đã là số nhiều, *không thêm s nữa*.
> Three women are waiting outside. = Ba người phụ nữ đang đợi bên ngoài.
# Từ chỉ số lượng
| Nghĩa | Đếm được | Không đếm được
| nhiều | many | much
| nhiều (cả hai) | a lot of | a lot of
| một vài, một ít | a few | a little
| rất ít, gần như không | few | little
| một ít, vài | some | some
| nào (phủ định, câu hỏi) | any | any
> How many eggs do we have? = Chúng ta có bao nhiêu quả trứng?
> How much rice do you eat? = Bạn ăn bao nhiêu cơm?
> There aren't any shops here. = Ở đây không có cửa hàng nào.
# Điểm dễ nhầm
*Few* khác *a few*. A few friends là có vài người bạn (đủ vui). Few friends là rất ít bạn (nghĩa buồn). *Little* và *a little* cũng vậy.
*Much* thường dùng trong câu phủ định và câu hỏi. Câu khẳng định nên dùng *a lot of*.
*News* có chữ s nhưng là số ít: The news *is* good.
! Sai: many informations. Đúng: *a lot of information*.
! Sai: two childs. Đúng: two *children*.
! Sai: an advice. Đúng: *some advice* hoặc *a piece of advice*.
# Dùng trong IELTS
Writing Task 1: *the number of* + đếm được, *the amount of* + không đếm được.
> The number of cars rose, and the amount of traffic doubled. = Số ô tô tăng, và lượng xe cộ tăng gấp đôi.`,
  q: [
    ['There are three ___ in the room.', ['children', 'childs', 'child'], 'Số nhiều của child là children.'],
    ['How ___ money do you need?', ['much', 'many', 'few'], 'Money không đếm được.'],
    ['Câu nào đúng?', ['She gave me some advice.', 'She gave me an advice.', 'She gave me some advices.'], 'Advice không đếm được nên không có a/an và không thêm s.'],
    ['I have ___ friends in London.', ['a few', 'a little', 'much'], 'Friends đếm được.'],
    ['Many (person) ___ work from home.', '=people', 'Số nhiều của person là people.'],
  ] },
  v: { t: 'Ăn uống', w: `
meal|bữa ăn|Dinner is our main meal.
vegetable|rau củ|Eat more vegetables.
ingredient|nguyên liệu|This soup has five ingredients.
taste|có vị; nếm|This tastes sweet.
fresh|tươi|The fish is fresh.
healthy|lành mạnh, khỏe mạnh|Fruit is a healthy snack.
fast food|đồ ăn nhanh|Fast food is cheap.
order|gọi món|Can I order now?
bill|hóa đơn|Can we have the bill, please?
avoid|tránh|I avoid sugar.` },
  s: { k: 'R', t: 'Street food', tip: 'Với True/False/Not Given: True là khớp, False là trái ngược, Not Given là bài không nói. Đừng dùng kiến thức riêng của bạn.', p: `
Street food is popular in many Asian cities. It is cheap, fast and full of taste. In Hanoi, many people eat breakfast on the street before work. A bowl of noodle soup takes only a few minutes to prepare because the cook makes the soup early in the morning.

Street food is not always healthy. Some dishes contain a lot of salt or oil. However, many sellers buy fresh vegetables from the market every day. If you are not sure about a place, choose one with many customers. The food there does not stay on the table for long.`,
  q: [
    ['Street food is expensive in Asian cities.', 'F', 'Bài nói "cheap", trái với expensive.'],
    ['Noodle soup is quick to serve because the soup is made early.', 'T', '"takes only a few minutes ... because the cook makes the soup early".'],
    ['Most tourists prefer street food to restaurants.', 'N', 'Bài không hề nhắc đến khách du lịch hay so sánh với nhà hàng.'],
    ['Some dishes contain too much salt or ___.', '=oil', '"a lot of salt or oil".'],
    ['What is the writer\'s advice?', ['Choose a busy place.', 'Eat only in the morning.', 'Never eat street food.'], '"choose one with many customers": nơi đông khách, tức là busy.'],
  ] },
},
{
  g: { t: 'Mạo từ a, an, the', h: `
Danh từ đếm được số ít *không được đứng một mình*. Nó cần a, an, the hoặc từ như my, this.
# Chọn nhanh
| Tình huống | Dùng | Ví dụ
| một cái bất kỳ, nhắc lần đầu | a, an | I saw a dog.
| người nghe biết cái nào | the | The dog was big.
| chỉ có một | the | the sun, the internet
| nói chung, số nhiều | không có gì | Dogs are loyal.
| nói chung, không đếm được | không có gì | Water is important.
# a hay an?
*an* trước âm nguyên âm, *a* trước âm phụ âm. Xét *âm đọc*, không xét chữ viết.
| an | a
| an apple, an egg, an old car | a book, a big egg
| an hour, an honest man (h câm) | a house, a hotel
| an umbrella | a university, a useful book (đọc là "ju")
# Khi nào dùng a, an?
Nhắc lần đầu, hoặc nói nghề nghiệp:
> I bought a book. = Tôi mua một cuốn sách.
> She wants to be an engineer. = Cô ấy muốn làm kỹ sư.
# Khi nào dùng the?
Đã nhắc trước đó:
> I bought a book. The book is about history. = Tôi mua một cuốn sách. Cuốn sách đó nói về lịch sử.
Cả hai người đều biết cái nào:
> Please close the door. = Làm ơn đóng cửa lại.
Có phần giải thích phía sau:
> The book on the table is mine. = Cuốn sách trên bàn là của tôi.
So sánh nhất và số thứ tự: *the* best, *the* first.
> This is the best restaurant in town. = Đây là nhà hàng ngon nhất thị trấn.
# Không dùng mạo từ
Nói *chung chung* với số nhiều hoặc danh từ không đếm được:
> Children need sleep. = Trẻ em (nói chung) cần ngủ.
> Life is beautiful. = Cuộc sống thật đẹp.
Trước tên người, phần lớn tên nước, thành phố, môn học, bữa ăn: Lan, Vietnam, Hanoi, English, lunch.
Cụm cố định: *go to school, go to bed, at home, by bus*.
# Tên riêng có the
Tên nước có chữ Kingdom, States hoặc ở dạng số nhiều: *the UK, the USA, the Philippines*. Sông, biển, dãy núi: *the Mekong, the Alps*.
# Điểm dễ nhầm
Trước danh từ có tính từ, nhìn vào *từ đứng ngay sau* a hoặc an: *an* apple nhưng *a* red apple.
! Sai: I am student. Đúng: I am *a* student.
! Sai: The life is hard. Đúng: *Life* is hard. Nói chung thì bỏ the.
! Sai: She is best student. Đúng: She is *the best* student.
# Dùng trong IELTS
Writing Task 2 nói vấn đề chung nên hay bỏ the: *Technology has changed our lives*. Writing Task 1 nói con số cụ thể nên hay cần the.
> The number of tourists increased in 2015. = Số lượng khách du lịch tăng năm 2015.`,
  q: [
    ['She is ___ engineer.', ['an', 'a', 'the'], 'Engineer bắt đầu bằng âm nguyên âm.'],
    ['He waited for ___ hour.', ['an', 'a', 'không cần mạo từ'], 'Chữ h trong hour câm.'],
    ['I saw a dog. ___ dog was very big.', ['The', 'A', 'An'], 'Con chó đã được nhắc ở câu trước.'],
    ['Câu nào nói về chó nói chung?', ['Dogs are friendly.', 'The dogs are friendly.', 'The dog is friendly.'], 'Số nhiều không có the nghĩa là nói chung.'],
    ['She studies at ___ university in Hue.', ['a', 'an', 'không cần mạo từ'], 'University đọc bắt đầu bằng âm "ju", là âm phụ âm.'],
  ] },
  v: { t: 'Địa điểm và chỉ đường', w: `
library|thư viện|The library closes at eight.
museum|bảo tàng|The museum is free on Sundays.
corner|góc phố|The shop is on the corner.
opposite|đối diện|The bank is opposite the park.
next to|bên cạnh|Sit next to me.
between|ở giữa hai thứ|It is between the bank and the café.
straight on|đi thẳng|Go straight on for 100 metres.
turn left|rẽ trái|Turn left at the traffic lights.
entrance|lối vào|The entrance is on the right.
crossroads|ngã tư|Stop at the crossroads.` },
  s: { k: 'L', t: 'Finding the library', tip: 'Bài chỉ đường: xác định điểm xuất phát trước, rồi lần theo từng bước. Chú ý opposite, next to, between.', s: [
    ['A', 'Excuse me, how do I get to the library?'],
    ['B', 'You are at the train station now. Go straight on along Park Street.'],
    ['A', 'Straight on, okay.'],
    ['B', 'At the traffic lights, turn left. You will see a bank on the corner.'],
    ['A', 'Is the library next to the bank?'],
    ['B', 'No, the café is next to the bank. The library is opposite the café.'],
    ['A', 'I see. Is it far?'],
    ['B', 'No, about ten minutes on foot. But hurry, it closes at six today, not eight.'],
    ['A', 'Thank you very much.'],
  ], q: [
    ['The speakers are at the ___ now.', ['train station', 'library', 'bank'], '"You are at the train station now."'],
    ['At the traffic lights, turn ___.', '=left', '"At the traffic lights, turn left."'],
    ['What is next to the bank?', ['the café', 'the library', 'the park'], 'Người hỏi đoán là thư viện, nhưng câu trả lời là "No, the café".'],
    ['The library is ___ the café.', '=opposite', '"The library is opposite the café."'],
    ['The library closes at ___ today.', '=6|six|6 pm|six o\'clock', 'Bẫy: "six today, not eight".'],
  ] },
},
{
  g: { t: 'Hiện tại tiếp diễn và hiện tại đơn', h: `
Hiện tại tiếp diễn dùng cho việc *đang xảy ra* hoặc *tạm thời*.
# Công thức
| Loại câu | Cách ghép | Ví dụ
| Khẳng định | am/is/are + động từ-ing | She is cooking.
| Phủ định | am/is/are + not + động từ-ing | She is not cooking.
| Câu hỏi | Am/Is/Are + chủ ngữ + động từ-ing? | Is she cooking?
| Có từ để hỏi | What + is/are + chủ ngữ + động từ-ing? | What is she cooking?
# Ba cách dùng
Đang xảy ra lúc nói:
> I am cooking now. = Tôi đang nấu ăn.
> Listen! Someone is knocking. = Nghe kìa! Có ai đang gõ cửa.
Tạm thời, trong thời gian này:
> She is staying with us this week. = Tuần này cô ấy ở tạm nhà tôi.
Xu hướng đang thay đổi:
> The number of elderly people is increasing. = Số người cao tuổi đang tăng.
# So với hiện tại đơn
| | Hiện tại đơn | Hiện tại tiếp diễn
| Nói về | thói quen, sự thật | lúc này, tạm thời
| Dấu hiệu | every day, usually, always | now, at the moment, this week, Look!
| Ví dụ | I work in a bank. | I am working from home today.
> He plays tennis every Sunday. Today he is playing football. = Chủ nhật nào anh ấy cũng chơi quần vợt. Hôm nay anh ấy đang đá bóng.
> She usually drinks tea, but today she is drinking coffee. = Cô ấy thường uống trà, nhưng hôm nay uống cà phê.
# Cách viết đuôi ing
| Động từ | Cách viết | Ví dụ
| đa số | thêm ing | working, playing, studying
| tận cùng e | bỏ e | make, making
| ngắn, tận cùng nguyên âm + phụ âm | gấp đôi phụ âm cuối | run, running; sit, sitting
| tận cùng ie | đổi thành y | lie, lying
# Động từ không dùng tiếp diễn
Đây là động từ chỉ *trạng thái*, không phải hành động:
*Suy nghĩ*: know, understand, believe, remember. *Cảm xúc*: like, love, hate, want, need. *Sở hữu*: have (có), own, belong.
> I understand what you mean. = Tôi hiểu ý bạn.
> I want a glass of water. = Tôi muốn một cốc nước.
# Điểm dễ nhầm
*Have* có hai kiểu. Nghĩa là "có" thì không dùng tiếp diễn: I *have* a car. Nghĩa là "ăn, trải qua" thì được: I *am having* lunch.
Always, usually, every day gần như luôn đi với hiện tại đơn.
! Sai: I am wanting water. Đúng: I *want* water.
! Sai: She cooking. Đúng: She *is* cooking. Quên to be là lỗi rất hay gặp.
! Sai: She is cook now. Đúng: She is *cooking* now. Quên đuôi ing.
# Dùng trong IELTS
Speaking Part 1 nói việc đang làm dạo này. Writing Task 2 nói xu hướng.
> More and more people are working from home. = Ngày càng nhiều người làm việc tại nhà.`,
  q: [
    ['Be quiet! The baby ___.', ['is sleeping', 'sleeps', 'sleeping'], 'Việc đang xảy ra, và cần có is.'],
    ['I ___ this song.', ['like', 'am liking', 'liking'], 'Like chỉ trạng thái nên dùng hiện tại đơn.'],
    ['She (write) is ___ an email.', '=writing', 'Bỏ e rồi thêm ing.'],
    ['We usually ___ dinner at seven.', ['eat', 'are eating', 'eating'], 'Usually là dấu hiệu của thói quen.'],
    ['They (run) are ___ in the park now.', '=running', 'Gấp đôi n trước khi thêm ing.'],
  ] },
  v: { t: 'Học tập', w: `
subject|môn học|Maths is my favourite subject.
improve|cải thiện|I want to improve my English.
practise|luyện tập|Practise every day.
mistake|lỗi sai|Everyone makes mistakes.
homework|bài tập về nhà (không đếm được)|I have a lot of homework.
exam|kỳ thi|The exam is in June.
pass|thi đỗ|She passed the test.
fail|thi trượt|He failed his first exam.
revise|ôn bài|I revise before exams.
goal|mục tiêu|My goal is band 6.5.` },
  s: { k: 'W', t: 'Viết đoạn đầu tiên', min: 50, task: 'Write about why you are learning English. What do you do every day to improve? (at least 50 words)',
  tip: `
Một đoạn văn có ba phần: *câu chủ đề*, *ý giải thích*, *câu kết*.
> I am learning English for my future. = Câu chủ đề nói ý chính.
> First, ... Second, ... = Mỗi ý một câu, có lý do.
> For these reasons, I practise every day. = Câu kết.
Viết câu ngắn và đúng trước. Câu dài để sau.`,
  sample: `I am learning English for my future. First, I want to work for an international company, and English is important there. Second, I like English films and I want to understand them. Every day, I learn ten new words and read a short text. In the evening, I listen to an English conversation. I sometimes make mistakes, but I am improving. For these reasons, I practise every day.` },
},
{
  g: { t: 'Quá khứ đơn', h: `
Dùng cho việc *đã xong* tại một lúc trong quá khứ. Tiếng Việt chỉ cần thêm "đã" hoặc "hôm qua". Tiếng Anh phải *đổi động từ*.
# Công thức
| Loại câu | Động từ thường | To be
| Khẳng định | I worked. She went. | I was. They were.
| Phủ định | did not + động từ gốc | was not, were not
| Câu hỏi | Did + chủ ngữ + động từ gốc? | Was/Were + chủ ngữ?
| Có từ để hỏi | Where did you go? | Where were you?
Quá khứ đơn *không chia theo ngôi*: I went, she went, they went. Chỉ có to be đổi: I, he, she, it *was*; you, we, they *were*.
# Động từ có quy tắc: thêm ed
| Động từ | Cách viết | Ví dụ
| đa số | ed | work, worked
| tận cùng e | d | live, lived
| phụ âm + y | ied | study, studied
| ngắn, nguyên âm + phụ âm | gấp đôi rồi thêm ed | stop, stopped
# Động từ bất quy tắc: phải học thuộc
| Gốc | Quá khứ | Gốc | Quá khứ
| go | went | buy | bought
| have | had | bring | brought
| see | saw | think | thought
| take | took | teach | taught
| eat | ate | make | made
| come | came | get | got
| give | gave | meet | met
| write | wrote | leave | left
| rise | rose | fall | fell
Xem đủ 150 động từ trong Từ vựng, mục Họ từ và dạng từ.
# Ví dụ
> We went to the beach last summer. = Hè năm ngoái chúng tôi đi biển.
> She took a taxi to the airport. = Cô ấy đi taxi ra sân bay.
> We were tired after the trip. = Chúng tôi mệt sau chuyến đi.
> I didn't go out. = Tôi đã không ra ngoài.
> It wasn't expensive. = Nó không đắt.
> Did you see her? = Bạn có gặp cô ấy không?
> When did he leave? = Anh ấy đi lúc nào?
# Dấu hiệu nhận biết
yesterday, last night, last week, two days *ago*, *in* 2020, *when* I was a child.
# Điểm dễ nhầm
Did đã chỉ quá khứ rồi, nên động từ sau nó là *dạng gốc*.
Có tính từ hoặc nơi chốn thì dùng was, were, không dùng did: *Were* you tired?
! Sai: I didn't went. Đúng: I didn't *go*.
! Sai: Yesterday I go to school. Đúng: Yesterday I *went* to school.
! Sai: Did you tired? Đúng: *Were* you tired?
! Sai: She was go home. Đúng: She *went* home.
# Dùng trong IELTS
Speaking Part 2 kể chuyện: giữ quá khứ *từ đầu tới cuối*. Writing Task 1 có năm đã qua cũng dùng quá khứ.
> The figure fell to 15 percent in 2005. = Con số giảm xuống 15 phần trăm năm 2005.`,
  q: [
    ['We (go) ___ to Da Lat last summer.', '=went', 'Go là bất quy tắc: went.'],
    ['She didn\'t ___ the film.', ['see', 'saw', 'seen'], 'Sau didn\'t dùng động từ gốc.'],
    ['They ___ at home last night.', ['were', 'was', 'did'], 'They đi với were.'],
    ['He (buy) ___ a phone yesterday.', '=bought', 'Buy đổi thành bought.'],
    ['Câu hỏi nào đúng?', ['Did you enjoy the trip?', 'Did you enjoyed the trip?', 'Were you enjoy the trip?'], 'Did + chủ ngữ + động từ gốc.'],
  ] },
  v: { t: 'Du lịch', w: `
journey|chuyến đi (quãng đường)|The journey took five hours.
luggage|hành lý (không đếm được)|My luggage is heavy.
book|đặt trước|I booked a hotel room.
flight|chuyến bay|Our flight was late.
abroad|ở nước ngoài|She studied abroad.
local|thuộc địa phương|I love local food.
sightseeing|tham quan|We went sightseeing in Hue.
crowded|đông đúc|The beach was crowded.
souvenir|quà lưu niệm|I bought a souvenir.
delay|sự chậm trễ; làm trễ|There was a two-hour delay.` },
  s: { k: 'R', t: 'A trip that went wrong', tip: 'Bài kể chuyện đi theo thứ tự thời gian. Câu hỏi thường cũng theo thứ tự trong bài.', p: `
Last July, Minh flew to Japan for the first time. He booked the trip himself and planned every day carefully. Unfortunately, his luggage did not arrive. The airline said it was still in Hanoi.

Minh had only his passport, his phone and a little money. He bought a T-shirt at a small shop near his hotel. The owner, an old man, spoke no English, but he drew a map and showed Minh a cheap restaurant. Minh ate there every evening.

His luggage came three days later. By then, he did not need most of it. "I took too many things," he says. "Now I travel with one small bag."`,
  q: [
    ['Minh visited Japan several times before last July.', 'F', '"for the first time" nghĩa là lần đầu.'],
    ['Where was his luggage?', ['in Hanoi', 'at the hotel', 'on another flight to Tokyo'], '"it was still in Hanoi".'],
    ['The shop owner helped Minh by drawing a ___.', '=map', '"he drew a map". Drew là quá khứ của draw.'],
    ['The restaurant was owned by the old man\'s son.', 'N', 'Bài chỉ nói nhà hàng rẻ, không nói ai là chủ.'],
    ['What did Minh learn?', ['to travel with fewer things', 'to speak Japanese', 'to use a different airline'], '"I took too many things... Now I travel with one small bag."'],
  ] },
},
{
  g: { t: 'Đại từ và sở hữu', h: `
Tiếng Việt nói "tôi" ở mọi chỗ. Tiếng Anh đổi dạng từ theo *vị trí* trong câu.
# Bảng đầy đủ
| Chủ ngữ | Tân ngữ | Trước danh từ | Đứng một mình
| I | me | my | mine
| you | you | your | yours
| he | him | his | his
| she | her | her | hers
| it | it | its | không dùng
| we | us | our | ours
| they | them | their | theirs
# Chủ ngữ và tân ngữ
Chủ ngữ đứng *trước* động từ. Tân ngữ đứng *sau* động từ hoặc giới từ (to, for, with, about).
> She called me. I called her. = Cô ấy gọi tôi. Tôi gọi cô ấy.
> Lan and I share a room. = Lan và tôi ở chung phòng.
> Can you come with us? = Bạn đi với chúng tôi được không?
Đồ vật, con vật, sự việc số ít là *it*. Số nhiều là *they, them*, cả người lẫn vật.
> I bought two shirts, but I don't like them. = Tôi mua hai cái áo, nhưng tôi không thích chúng.
# Sở hữu trước danh từ
> This is their house. = Đây là nhà của họ.
> She gave him her phone number. = Cô ấy cho anh ấy số điện thoại của cô ấy.
Chọn theo *người sở hữu*, không theo vật: Nam and *his* sister, Lan and *her* brother.
# Sở hữu đứng một mình
Dùng khi không nhắc lại danh từ.
> This bag is mine. = Cái túi này là của tôi.
> Their house is bigger than ours. = Nhà họ to hơn nhà chúng tôi.
> He is a friend of mine. = Anh ấy là một người bạn của tôi.
# Sở hữu với tên
| Trường hợp | Cách viết | Ví dụ
| một người | 's | Lan's car
| số nhiều có s | chỉ thêm dấu ' | my parents' room
| số nhiều không có s | 's | the children's toys
> My brother's car is new. = Ô tô của anh trai tôi mới.
Hỏi "của ai" dùng *whose*: Whose bag is this?
# Điểm dễ nhầm
*its* là "của nó". *it's* là "it is". Thử đọc thành it is, nếu nghe hợp thì viết it's.
> It's a nice city. I love its food. = Đó là một thành phố đẹp. Tôi mê đồ ăn của nó.
*their* (của họ), *there* (ở đó), *they're* (they are) đọc gần như nhau nhưng nghĩa khác.
! Sai: Me and him like tea. Đúng: *He and I* like tea.
! Sai: This book is my. Đúng: This book is *mine*.
! Sai: My father he works here. Đúng: *My father works* here.
! Sai: Brother Lan. Đúng: *Lan's brother*.
# Dùng trong IELTS
Dùng đại từ để khỏi lặp danh từ. Nhớ là it cho số ít, they cho số nhiều.
> Parents should talk to their children and listen to them. = Bố mẹ nên trò chuyện với con và lắng nghe chúng.`,
  q: [
    ['I know ___ very well.', ['him', 'he', 'his'], 'Sau động từ know dùng tân ngữ.'],
    ['The dog lost ___ ball.', ['its', "it's", 'it'], '"Của nó" là its, không có dấu phẩy trên.'],
    ['This is my phone. That one is ___. (của bạn)', '=yours', 'Đứng một mình, không có danh từ theo sau.'],
    ['___ live next door.', ['They', 'Them', 'Their'], 'Trước động từ cần chủ ngữ.'],
    ['Câu nào đúng?', ["Lan's brother is a doctor.", 'Brother Lan is a doctor.', 'Lan brother is a doctor.'], 'Người sở hữu + \'s + thứ được sở hữu.'],
  ] },
  v: { t: 'Sức khỏe', w: `
illness|bệnh tật|Stress can cause illness.
headache|đau đầu|I have a headache.
appointment|cuộc hẹn (với bác sĩ)|I made an appointment for Monday.
medicine|thuốc|Take this medicine after meals.
exercise|tập thể dục|I exercise three times a week.
diet|chế độ ăn|A balanced diet is important.
lose weight|giảm cân|He wants to lose weight.
stress|căng thẳng|Exercise reduces stress.
recover|hồi phục|She recovered quickly.
mental health|sức khỏe tinh thần|Sleep is good for mental health.` },
  s: { k: 'L', t: 'At the doctor\'s', tip: 'Người nói hay tự sửa: "Tuesday... no, sorry, Thursday". Đáp án là thông tin cuối cùng.', s: [
    ['A', 'Good afternoon, Green Street Clinic.'],
    ['B', 'Hello, I would like to make an appointment with Doctor Lee.'],
    ['A', 'What is the problem?'],
    ['B', 'I have had a headache for four days, and I cannot sleep.'],
    ['A', 'I am sorry to hear that. Can you come on Tuesday?'],
    ['B', 'Yes, Tuesday is good. Oh, sorry, I have an exam on Tuesday. What about Thursday?'],
    ['A', 'Thursday is fine. We have ten fifteen or two forty.'],
    ['B', 'Two forty, please.'],
    ['A', 'All right. Please bring your student card, and arrive five minutes early.'],
    ['B', 'I will. Thank you.'],
  ], q: [
    ['The patient has a ___.', '=headache', '"I have had a headache for four days."'],
    ['How long has the patient had the problem?', ['four days', 'five days', 'fourteen days'], 'Phân biệt four và fourteen: fourteen nhấn âm sau.'],
    ['Day of appointment: ___', '=thursday', 'Tuesday bị đổi vì trùng lịch thi.'],
    ['Time of appointment: ___', '=2:40|2.40|two forty|2 40|2:40 pm', 'Có hai lựa chọn, bệnh nhân chọn "Two forty".'],
    ['The patient should bring a student ___.', '=card', '"Please bring your student card."'],
  ] },
},
{
  g: { t: 'There is, there are và giới từ', h: `
Muốn nói "có cái gì ở đâu", dùng *there is* hoặc *there are*. Đừng dịch chữ "có" thành have.
# Công thức
| Loại câu | Số ít, không đếm được | Số nhiều
| Khẳng định | There is a park. | There are two parks.
| Phủ định | There is not a park. | There are not any parks.
| Phủ định gọn | There is no park. | There are no parks.
| Câu hỏi | Is there a park? | Are there any parks?
| Quá khứ | There was a park. | There were two parks.
> There is a park near my house. = Gần nhà tôi có một công viên.
> There are many shops here. = Ở đây có nhiều cửa hàng.
> There is some milk in the fridge. = Trong tủ lạnh có ít sữa.
# there is hay have?
*There is* nói có cái gì *ở đâu*. *Have* nói *ai* sở hữu cái gì.
> There is a car outside. = Bên ngoài có một chiếc ô tô.
> I have a car. = Tôi có một chiếc ô tô.
# Giới từ chỉ thời gian
| Giới từ | Dùng với | Ví dụ
| in | tháng, năm, mùa, buổi | in May, in 2024, in the summer, in the morning
| on | thứ, ngày | on Monday, on 5 May, on Monday morning
| at | giờ, at night, at the weekend | at 7 o'clock, at night
Khoảng thời gian: *from* 8 *to* 5, *between* 2010 *and* 2015, *until* six o'clock.
> I was born in May. = Tôi sinh vào tháng Năm.
> The meeting is on Monday morning. = Cuộc họp vào sáng thứ Hai.
# Giới từ chỉ nơi chốn
| Giới từ | Dùng với | Ví dụ
| in | bên trong, thành phố, nước | in the box, in Hanoi
| on | trên bề mặt, trên đường phố | on the table, on the wall
| at | một điểm, một địa chỉ | at the bus stop, at school, at home
| under, next to, behind | dưới, bên cạnh, phía sau | under the table
| near, opposite, between | gần, đối diện, ở giữa | near the bank
> The keys are on the kitchen table. = Chìa khóa ở trên bàn bếp.
> I will meet you at the bus stop. = Tôi sẽ gặp bạn ở trạm xe buýt.
Mẹo nhớ: in là lớn, on là vừa, at là nhỏ nhất.
# Điểm dễ nhầm
Không dùng giới từ trước *next, last, this, every*: last Monday, không phải on last Monday.
*In the morning* nhưng *at night*. *In the car* nhưng *on the bus*.
! Sai: Near my house have a park. Đúng: *There is* a park near my house.
! Sai: There is many people. Đúng: *There are* many people.
! Sai: There are a lot of traffic. Đúng: *There is* a lot of traffic. Traffic không đếm được.
# Dùng trong IELTS
Speaking Part 1 tả nhà cửa, quê hương gần như câu nào cũng cần there is, there are.
> There are some beautiful beaches near my town. = Gần thị trấn tôi có vài bãi biển đẹp.`,
  q: [
    ['___ two banks on this street.', ['There are', 'There is', 'Have'], 'Two banks là số nhiều.'],
    ['The class starts ___ nine o\'clock.', ['at', 'on', 'in'], 'At đi với giờ.'],
    ['I was born ___ 2004.', '=in', 'In đi với năm.'],
    ['We have a test ___ Friday.', '=on', 'On đi với thứ.'],
    ['Câu nào đúng?', ['I met her last week.', 'I met her in last week.', 'I met her on last week.'], 'Trước last không dùng giới từ.'],
  ] },
  v: { t: 'Giải trí và sở thích', w: `
hobby|sở thích|My hobby is cooking.
interested in|quan tâm, thích|I am interested in history.
enjoy|thích, tận hưởng|I enjoy swimming.
spend time|dành thời gian|I spend time with friends.
outdoors|ngoài trời|We play outdoors.
creative|sáng tạo|Painting is creative.
join|tham gia|I joined a music club.
boring|gây chán|The film was boring.
exciting|thú vị, hồi hộp|It was an exciting match.
keep fit|giữ dáng, giữ sức khỏe|I run to keep fit.` },
  s: { k: 'S', t: 'Speaking Part 1: Sở thích', min: 40, task: `Answer these questions. Give 2-3 sentences for each.
1. What do you do in your free time?
2. How often do you do it?
3. Did you have the same hobby when you were a child?
4. Is there a hobby you want to try?`,
  tip: `
Nghe kỹ *thì* của câu hỏi. Hỏi "do you" thì trả lời bằng hiện tại. Hỏi "did you" thì trả lời bằng quá khứ.
> I enjoy cooking because it helps me relax. = Sau enjoy dùng động từ-ing.
> When I was a child, I played football. = Kể chuyện hồi nhỏ.
> I would like to try painting. = Nói điều muốn thử.`,
  sample: `In my free time, I enjoy cooking. It helps me relax after a busy day.

I cook two or three times a week, usually at the weekend, because I study on weekdays.

No, I didn't. When I was a child, I played football with my neighbours every afternoon.

Yes, there is. I would like to try painting because it is creative. There is an art club near my house, so maybe I will join it.` },
},
{
  g: { t: 'So sánh hơn và so sánh nhất', h: `
Dùng để nói cái này hơn, kém hoặc bằng cái kia. Writing Task 1 dùng so sánh liên tục, nên hãy học kỹ bài này.
# Công thức
| Loại tính từ | So sánh hơn | So sánh nhất
| ngắn (một âm tiết) | cheaper than | the cheapest
| ngắn, tận cùng e | larger than | the largest
| ngắn, nguyên âm + phụ âm | bigger than | the biggest
| tận cùng y | easier than | the easiest
| dài | more expensive than | the most expensive
| kém hơn (tính từ dài) | less expensive than | the least expensive
# Bất quy tắc
| Gốc | Hơn | Nhất
| good | better | the best
| bad | worse | the worst
| far | further | the furthest
| many, much | more | the most
| little | less | the least
# So sánh hơn: hai người, hai vật
> Hanoi is bigger than Hue. = Hà Nội lớn hơn Huế.
> Trains are more comfortable than buses. = Tàu thoải mái hơn xe buýt.
> My English is better than last year. = Tiếng Anh của tôi tốt hơn năm ngoái.
# So sánh nhất: từ ba trở lên
> This is the oldest house here. = Đây là ngôi nhà cổ nhất ở đây.
> She is the best student in the class. = Cô ấy là học sinh giỏi nhất lớp.
Sau so sánh nhất: *in* + nơi, nhóm (in the class, in Vietnam); *of* + thời gian hoặc số lượng (of the year, of the three).
> It was the happiest day of my life. = Đó là ngày vui nhất đời tôi.
# So sánh bằng
*as + tính từ gốc + as*. Phủ định *not as ... as* nghĩa là kém hơn.
> He is as tall as his father. = Anh ấy cao bằng bố.
> Buses are not as fast as trains. = Xe buýt không nhanh bằng tàu.
# Nói rõ hơn nhiều hay ít
| Mức độ | Từ | Ví dụ
| nhiều | much, far, a lot | much cheaper
| ít | a little, slightly | slightly higher
| gấp mấy lần | twice, three times | twice as high as
| xếp hạng | the second, the third | the second largest city
> Flying is much faster than driving. = Đi máy bay nhanh hơn lái xe nhiều.
# Điểm dễ nhầm
*Very* không đứng trước so sánh hơn: *much* faster, không phải very faster.
Dùng *than*, không dùng that hay then.
! Sai: more cheaper. Đúng: *cheaper*. Không dùng more và er cùng lúc.
! Sai: more big. Đúng: *bigger*. Tính từ ngắn thì thêm er.
! Sai: She is tallest. Đúng: She is *the* tallest.
# Dùng trong IELTS
So số liệu với số liệu, không so số liệu với nước. Dùng *that of* hoặc *that for* để khỏi lặp.
> The figure for Japan was higher than that for Korea. = Con số của Nhật cao hơn của Hàn Quốc.`,
  q: [
    ['My flat is ___ than yours.', ['smaller', 'more small', 'more smaller'], 'Small là tính từ ngắn: thêm er.'],
    ['This is the (good) ___ film this year.', '=best', 'Good, better, the best.'],
    ['Life in the city is ___ than in the village.', ['more expensive', 'expensiver', 'most expensive'], 'Expensive là tính từ dài.'],
    ['Traffic today is (bad) ___ than yesterday.', '=worse', 'Bad đổi thành worse.'],
    ['Câu nào có nghĩa "Xe đạp rẻ hơn ô tô"?', ['Cars are not as cheap as bikes.', 'Bikes are not as cheap as cars.', 'Cars are as cheap as bikes.'], 'Ô tô không rẻ bằng xe đạp, tức là xe đạp rẻ hơn.'],
  ] },
  v: { t: 'Thành phố và nông thôn', w: `
urban|thuộc đô thị|Urban areas are growing.
rural|thuộc nông thôn|Rural life is slower.
population|dân số|The population is rising.
traffic jam|tắc đường|I was in a traffic jam for an hour.
public transport|giao thông công cộng|Public transport is cheap.
pollution|ô nhiễm|Air pollution is a serious problem.
convenient|tiện lợi|The metro is convenient.
cost of living|chi phí sinh hoạt|The cost of living is high.
facility|cơ sở vật chất, tiện ích|The town has good sports facilities.
peaceful|yên bình|The village is peaceful.` },
  s: { k: 'R', t: 'City or countryside?', tip: 'Đề thi hay viết lại bằng từ đồng nghĩa (paraphrase). Tìm ý giống nhau, đừng tìm đúng từ đó.', p: `
Every year, millions of people move from rural areas to cities. The main reason is work. Cities offer more jobs, and wages are usually higher. Young people also move because urban areas have better universities and more entertainment.

However, city life has disadvantages. Housing is expensive, and many workers spend more than an hour a day in traffic. Air pollution is worse than in the countryside, and some people feel lonely although they live among millions of others.

Recently, a small number of workers have started to move in the opposite direction. Because they can work online, they no longer need to live near an office. They choose villages for cleaner air and cheaper homes. The main problem for them is slow internet.`,
  q: [
    ['Most people move to cities to find ___.', '=work|jobs|a job', '"The main reason is work."'],
    ['Pay is generally better in cities.', 'T', '"wages are usually higher": wages đồng nghĩa với pay.'],
    ['Air in the countryside is dirtier than in cities.', 'F', 'Ô nhiễm ở thành phố "worse than in the countryside", tức nông thôn sạch hơn.'],
    ['Old people never leave the countryside.', 'N', 'Bài không nói về người già. Từ never cũng là dấu hiệu nên cẩn thận.'],
    ['Why can some workers move to villages now?', ['They can work online.', 'Villages have more offices.', 'Internet is faster there.'], '"Because they can work online". Internet ở làng thì chậm.'],
  ] },
},
];
