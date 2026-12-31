// Phần khó của từng bài ngữ pháp. Mỗi bài "@@ số", 4 khối cách nhau bằng dòng ---:
// 1) 20 câu mức Khó: 6 trắc nghiệm, 5 X, 5 V, 4 D (cách viết như gram1.js)
// 2) đoạn điền từ: tên, rồi đoạn văn có {đáp án|gợi ý|giải thích}
// 3) đoạn soát lỗi: tên, rồi mỗi dòng một câu; câu sai viết "sai|đúng|giải thích", câu đúng viết một mình
// 4) hai đề tự viết "đề|bài mẫu", rồi một dòng danh sách tự soát cách nhau bằng dấu ;
// Không đổi thứ tự câu: Sổ lỗi sai lưu theo số thứ tự.
export default `
@@ 1
My best friend and her two brothers ___ from a small town near the sea.|are|is|am|Ba người là số nhiều.
"___ the shops near your house expensive?" "No, they ___."|Are, aren't|Is, isn't|Are, isn't|The shops và they đều đi với are.
The food at this restaurant ___ good, but the waiters ___ slow.|is, are|are, are|is, is|The food là it. The waiters là số nhiều.
Câu nào đúng?|My city is noisy, but it is never boring.|My city noisy, but it is never boring.|My city is noisy, but is never boring it.|Mỗi vế cần chủ ngữ và to be.
"How far ___ the airport?" "About ten kilometres."|is|are|does|The airport là một nơi. Far là tính từ nên dùng to be.
One of these bags ___ mine, and the other two ___ hers.|is, are|are, are|is, is|One là số ít. The other two là số nhiều.
X:My parents and I am very close.|My parents and I are very close|My parents and I là chúng tôi: are.
X:The streets in my town is always busy.|The streets in my town are always busy|Từ chính là the streets.
X:In the evening very quiet here.|In the evening it is very quiet here/It is very quiet here in the evening|Thiếu cả chủ ngữ it và is.
X:My sister is tall, but my brothers is short.|My sister is tall but my brothers are short|My brothers là số nhiều.
X:Is your parents and your sister at home now?|Are your parents and your sister at home now|Nhiều người nên dùng are.
V:The hotel is clean and cheap. (đổi The hotel thành The rooms)|The rooms are clean and cheap|Số nhiều đi với are, tính từ không đổi.
V:Their children are at school. (đặt câu hỏi với Where)|Where are their children|Bỏ at school vì đó là câu trả lời.
V:He is 35 years old. (đặt câu hỏi)|How old is he|Hỏi tuổi: How old + to be.
V:It is hot in summer. (đổi thành phủ định, thay summer bằng winter)|It is not hot in winter|Not đứng sau is.
V:My phone is old and slow. (đổi thành câu hỏi, chủ ngữ your phone)|Is your phone old and slow|My đổi thành your.
D:Bố mẹ tôi là nông dân và họ rất bận. (farmer)|My parents are farmers and they are very busy|Farmers có s, và vế sau vẫn cần are.
D:Thị trấn của tôi nhỏ nhưng đẹp. (town)|My town is small but beautiful/My town is small but it is beautiful|Hai tính từ nối bằng but.
D:Hôm nay trời không lạnh.|It is not cold today/Today it is not cold|Thời tiết lấy it làm chủ ngữ.
D:Những câu hỏi này có khó không? (difficult)|Are these questions difficult/Are these questions hard|These questions là số nhiều.
---
Gia đình tôi
My name {is|to be|My name là it nên dùng is.} Linh and I {am|to be|I đi với am.} nineteen years old. My family {is|to be|My family ở đây tính là một khối.} from Hue, a quiet city in the middle of Vietnam. My father and mother {are|to be|Hai người nên dùng are.} both teachers. They {are not/aren't|phủ định|Họ không giàu: are not.} rich, but they {are|to be|They đi với are.} happy with their jobs. My little brother {is|to be|My brother là he.} only eight. His toys {are|to be|His toys là số nhiều.} always on the floor! {Is|câu hỏi|Your family là một khối, câu hỏi đưa is lên đầu.} your family big or small?
---
Thành phố tôi ở
I am from Da Nang.
It a beautiful city near the sea.|It is a beautiful city near the sea|Thiếu to be sau it.
The beaches is long and clean.|The beaches are long and clean|The beaches là số nhiều.
The people are friendly.
Is hot in summer, but the evenings are cool.|It is hot in summer but the evenings are cool|Thiếu chủ ngữ it.
My house is near the river.
My parents am at home in the evening.|My parents are at home in the evening|My parents là số nhiều.
I happy here.|I am happy here|Happy là tính từ nên cần am.
---
Where are you from? Is it a nice place? (Quê bạn ở đâu? Nơi đó thế nào?)|I am from Vinh. It is a city in the north of central Vietnam. The city is not very big, but it is busy. The people are kind and the food is cheap. I am happy there.
Tell me about a person in your family. (Giới thiệu một người trong nhà bạn: tuổi, nghề, tính cách)|This is my aunt. Her name is Hoa and she is forty years old. She is a nurse at a big hospital. She is always busy, but she is never angry. We are very close.
Câu nào cũng có chủ ngữ và am, is, are chưa?;Hai người hoặc nhiều vật đã dùng are chưa?;Có câu nào vừa có to be vừa có động từ gốc (I am go) không?
@@ 2
My aunt and uncle ___ a small shop, but my cousin ___ in an office.|have, works|has, works|have, work|Hai người dùng have. My cousin là một người: works.
Water ___ at zero degrees, and ice ___ in the sun.|freezes, melts|freeze, melts|freezes, melt|Water và ice đều không đếm được, tính như it.
Câu nào đúng?|My neighbours never make noise at night.|My neighbours makes never noise at night.|My neighbours don't never make noise at night.|Never đã phủ định và đứng trước động từ.
The last bus usually ___ at eleven, so we ___ home by taxi after that.|leaves, go|leave, go|leaves, goes|The last bus là it. We giữ nguyên động từ.
Everyone in my class ___ the teacher because he ___ things clearly.|likes, explains|like, explains|likes, explain|Everyone là số ít.
She ___ late for work because she ___ home at six.|is never, leaves|never is late, leaves|is never, leave|Never đứng sau to be. She leaves.
X:My brother and his wife works in the same hospital.|My brother and his wife work in the same hospital|Hai người nên không thêm s.
X:She sometimes is tired after work, but she still cook dinner.|She is sometimes tired after work but she still cooks dinner/Sometimes she is tired after work but she still cooks dinner|Sometimes đứng sau is, và cook thêm s.
X:This medicine help people who can't sleep.|This medicine helps people who can't sleep|This medicine là it.
X:He is get up early every day.|He gets up early every day|Bỏ is, thêm s vào get.
X:The children watches TV and then goes to bed.|The children watch TV and then go to bed|The children là số nhiều.
V:They fly to Paris twice a year. (đổi They thành My boss)|My boss flies to Paris twice a year|Fly đổi y thành ies.
V:It is always my mother who cooks dinner. (viết lại, bắt đầu bằng My mother always)|My mother always cooks dinner|Always đứng trước cooks.
V:My sisters do yoga and wash the car on Sundays. (đổi My sisters thành My sister)|My sister does yoga and washes the car on Sundays|Do thành does, wash thành washes.
V:He is at home on Sundays. (thêm usually)|He is usually at home on Sundays/Usually he is at home on Sundays|Usually đứng sau to be.
V:The shop has two floors and sells books. (đổi The shop thành The shops)|The shops have two floors and sell books|Số nhiều: have, sell.
D:Chị tôi dạy tiếng Anh ở một trường nhỏ. (teach)|My sister teaches English at a small school/My sister teaches English in a small school/My older sister teaches English at a small school|Teach thêm es.
D:Tôi hiếm khi uống cà phê vào buổi tối. (rarely)|I rarely drink coffee in the evening/I rarely drink coffee at night|Rarely đứng trước động từ.
D:Bố tôi luôn đọc báo trước khi đi làm. (read the newspaper, before work)|My father always reads the newspaper before work/My dad always reads the newspaper before work|Always đứng trước reads.
D:Cửa hàng này mở cửa lúc tám giờ và đóng cửa lúc chín giờ tối. (open, close, 9 p.m.)|This shop opens at eight and closes at 9 p.m/This shop opens at eight o'clock and closes at 9 p.m/This shop opens at 8 a.m and closes at 9 p.m/This shop opens at eight and closes at nine p.m|Hai động từ đều thêm s.
---
Một ngày của Mai
Mai {is|be|Mai là she, nurse là danh từ nên dùng is.} a nurse in a busy hospital. She {gets|get|She nên thêm s.} up at five every morning and {catches|catch|Catch tận cùng ch nên thêm es.} the first bus. Her husband {drives|drive|Her husband là he.} a taxi, so they often {have|have|They giữ nguyên have.} breakfast alone. Mai {finishes|finish|Finish tận cùng sh nên thêm es.} work at three, but she never {goes|go|Go thêm es.} straight home. She {studies|study|Đổi y thành ies.} English for an hour in a café. Her children {love|love|Her children là số nhiều.} the evenings because the whole family {eats/eat|eat|The whole family thường tính là một khối: eats.} dinner together.
---
Ông tôi
My grandfather lives in a small village.
He have a garden and three dogs.|He has a garden and three dogs|He đi với has.
He wakes up always at four o'clock.|He always wakes up at four o'clock|Always đứng trước động từ thường.
His neighbours often visit him.
They brings fruit and tells stories.|They bring fruit and tell stories|They không thêm s.
He never watch TV because he hates the noise.|He never watches TV because he hates the noise|Watch thêm es.
In the afternoon he is sleep for an hour.|In the afternoon he sleeps for an hour/He sleeps for an hour in the afternoon|Bỏ is, thêm s vào sleep.
We visit him every month.
---
What do you usually do at the weekend? (Cuối tuần bạn thường làm gì?)|I usually get up late on Saturdays. I clean my room and then I meet my friends. We often drink coffee and talk for hours. On Sundays, my family always has lunch together. My mother cooks and my father washes the dishes.
Describe the daily life of someone you know. (Tả một ngày của người bạn quen)|My uncle is a farmer. He gets up at four and feeds his animals. He works in the fields until noon, and then he has a short rest. In the evening, he watches the news and goes to bed at nine. He never complains about his work.
he, she, it và một người, một vật đã thêm s hoặc es chưa?;always, usually, never đã đứng trước động từ thường và sau to be chưa?;Có chỗ nào viết is hoặc are trước động từ gốc không?
@@ 3
"___ your parents ___ with you?" "No, they live in Vinh."|Do, live|Does, live|Are, live|Your parents là số nhiều, live là động từ.
Why ___ this machine ___ properly?|doesn't, work|don't, work|doesn't, works|This machine là it. Sau doesn't là động từ gốc.
"What time ___ the museum open, and how much ___ it cost?"|does, does|do, does|is, does|Open và cost đều là động từ thường, chủ ngữ số ít.
Câu nào đúng?|How often does your company hire new people?|How often your company hires new people?|How often does your company hires new people?|Từ để hỏi + does + chủ ngữ + động từ gốc.
She ___ tired, but she ___ want to go home.|is, doesn't|does, doesn't|is, isn't|Tired là tính từ. Want là động từ.
"___ it rain a lot here?" "Yes, and the roads ___ very safe then."|Does, aren't|Is, aren't|Does, don't|Rain là động từ. Safe là tính từ.
X:How many hours your brother sleeps every night?|How many hours does your brother sleep every night|Thiếu does, sleep về dạng gốc.
X:My friends doesn't has any free time.|My friends do not have any free time|My friends là số nhiều: don't have.
X:Why are you want to change your job?|Why do you want to change your job|Want là động từ thường nên dùng do.
X:This shop isn't sell fresh bread.|This shop does not sell fresh bread|Sell là động từ thường.
X:Does your new neighbours speak English?|Do your new neighbours speak English|Your neighbours là số nhiều.
V:She goes to the gym three times a week. (đặt câu hỏi với How often)|How often does she go to the gym|Goes trở về go.
V:The train leaves at seven. (đặt câu hỏi với What time)|What time does the train leave|Leaves trở về leave.
V:He has enough money. (đổi thành phủ định)|He does not have enough money|Has trở về have.
V:They live with their aunt. (đặt câu hỏi với Who)|Who do they live with|Giữ with ở cuối câu.
V:This word means "happy". (đặt câu hỏi với What)|What does this word mean|Means trở về mean.
D:Tại sao em trai bạn không thích trường học? (like school)|Why does your brother not like school/Why doesn't your brother like school/Why doesn't your younger brother like school/Why doesn't your little brother like school|Why + doesn't + chủ ngữ + động từ gốc.
D:Bạn đi làm bằng gì? (How, get to work)|How do you get to work|How + do + you + động từ gốc.
D:Chuyến xe buýt này không dừng ở trường tôi. (This bus, stop at)|This bus does not stop at my school|This bus là it.
D:Con của bạn thường đi ngủ lúc mấy giờ? (What time, children, usually)|What time do your children usually go to bed|Do vì your children là số nhiều.
---
Người thuê nhà hỏi chủ nhà
"Hello. I have some questions about the room. How much {does|trợ động từ|The room là it, cost là động từ.} it cost?" "Two million a month." "{Is|to be|Far là tính từ nên dùng is.} it far from the university?" "No, it {isn't/is not|phủ định|Trả lời câu hỏi bằng to be.}." "{Do|trợ động từ|The other people là số nhiều, smoke là động từ.} the other people in the house smoke?" "No, they {don't/do not|phủ định|Hỏi bằng do, trả lời bằng don't.}." "What time {do|trợ động từ|You đi với do.} you lock the door?" "At eleven. My wife {doesn't/does not|phủ định|My wife là she, like là động từ.} like noise after that." "{Does|trợ động từ|The room là it, have là động từ.} the room {have|have|Sau does là động từ gốc.} a window?" "Yes, a big one."
---
Phỏng vấn một người bán hàng
What do you sell here?
What time do your shop open?|What time does your shop open|Your shop là it.
Does you work alone?|Do you work alone|You đi với do.
My son helps me, but he don't like the work.|My son helps me but he does not like the work|He đi với doesn't.
Are you tired in the evening?
Do you have many customers?
How much money you make in a day?|How much money do you make in a day|Câu hỏi thiếu do.
I am not count it every day!|I do not count it every day|Count là động từ thường.
---
Write 4-5 questions you want to ask a famous person. (Viết 4-5 câu hỏi cho một người nổi tiếng)|What time do you get up? Do you cook for yourself? How often does your family visit you? Why do you work so hard? Are you happy with your life?
What things do you NOT like about your town? (Bạn không thích gì ở nơi mình sống?)|I don't like the traffic in my town. The buses don't come on time and the streets are dirty. My town doesn't have a park, so children don't have a place to play. The shops don't open on Sundays.
Trước động từ thường đã dùng do hoặc does chưa?;Sau do, does, don't, doesn't đã là động từ gốc chưa?;Tính từ và nơi chốn đã dùng am, is, are chưa?
@@ 4
We don't have ___ furniture, but we have ___ books.|much, many|many, many|much, much|Furniture không đếm được. Books đếm được.
Only ___ people came to the meeting, so it was cancelled.|a few|a little|much|People đếm được, chỉ một vài người.
The news ___ bad, but the children ___ calm.|is, are|are, are|is, is|News là số ít. Children là số nhiều.
Câu nào đúng?|She gave me two pieces of useful advice.|She gave me two useful advices.|She gave me two useful advice.|Muốn đếm advice thì dùng piece of.
How ___ luggage ___ you have?|much, do|many, do|much, does|Luggage không đếm được. You đi với do.
There is very ___ hope, but ___ people still try.|little, a few|few, a little|little, a little|Hope không đếm được. People đếm được.
X:The informations on this website are not correct.|The information on this website is not correct|Information không có s và đi với is.
X:How much hours do you work, and how many money do you make?|How many hours do you work and how much money do you make|Hours đếm được, money không đếm được.
X:The two mans have dirty foots.|The two men have dirty feet|Man, men. Foot, feet.
X:I don't have many homework today, only a few reading.|I do not have much homework today only a little reading|Homework và reading không đếm được.
X:There are too much knifes in this drawer.|There are too many knives in this drawer|Knives đếm được: many. Knife, knives.
V:We need a lot of rice. (đặt câu hỏi với How, chủ ngữ you)|How much rice do you need|Rice không đếm được.
V:That woman has a baby. (đổi That woman thành Those women, số nhiều cả câu)|Those women have babies|Women, have, babies.
V:There aren't many students in the class. (dùng only a few)|There are only a few students in the class|Không nhiều nghĩa là chỉ một vài.
V:A child needs love. (đổi A child thành số nhiều)|Children need love|Love không đếm được nên giữ nguyên.
V:I have a little time and one box. (đổi time thành minutes, one thành three)|I have a few minutes and three boxes|Minutes đếm được: a few. Box, boxes.
D:Ở thành phố này có quá nhiều xe cộ. (There, traffic)|There is too much traffic in this city|Traffic không đếm được: is, much.
D:Cô ấy có nhiều kinh nghiệm nhưng ít tiền. (a lot of experience, little)|She has a lot of experience but little money|Hai danh từ đều không đếm được.
D:Những người phụ nữ này cần giúp đỡ. (These, help)|These women need help/These women need some help|Help không đếm được.
D:Bạn uống bao nhiêu nước mỗi ngày?|How much water do you drink every day/How much water do you drink a day/How much water do you drink each day|Water không đếm được.
---
Đi chợ
There are not {many|much hoặc many|Shops đếm được.} shops in my village, but there {is|to be|A market là số ít.} a big market on Sundays. My mother buys a lot of {vegetables|vegetable|Vegetable đếm được, cần số nhiều.} and some {meat|meat|Meat không đếm được, không thêm s.} there. We never buy {much|much hoặc many|Bread không đếm được.} bread because my father makes it at home. My mother always gives me good {advice|advice|Advice không đếm được.}: "Bring {a little|a little hoặc a few|Money không đếm được.} money and only {a few|a little hoặc a few|Bags đếm được.} bags." The {people|person|Số nhiều của person là people.} at the market are friendly, and the {children|child|Số nhiều của child là children.} play near the fruit stalls.
---
Lớp học tiếng Anh
There are twelve students in my English class.
We don't have much equipments, but the teacher is good.|We do not have much equipment but the teacher is good|Equipment không đếm được.
She gives us a lot of homeworks every week.|She gives us a lot of homework every week|Homework không thêm s.
Many student work in the evening.|Many students work in the evening|Many + số nhiều.
They only have a few time to study.|They only have a little time to study|Time không đếm được.
The class has three men and nine women.
Our progress are slow but clear.|Our progress is slow but clear|Progress không đếm được: is.
Everybody likes the lessons.
---
What food and drink do you buy every week? (Mỗi tuần bạn mua đồ ăn thức uống gì?)|Every week I buy a lot of vegetables and some fish. I don't eat much meat. I buy a few eggs and a little cheese. I drink a lot of water, so I don't buy many soft drinks.
Describe your room or your classroom. (Tả phòng của bạn hoặc lớp học)|My room is small, so I don't have much furniture. There is a bed and there are two chairs. There are a lot of books on the shelf. There isn't much light, but there is a little fresh air from the window.
Danh từ không đếm được (information, advice, money...) có lỡ thêm s không?;many, a few có đi với số nhiều và much, a little có đi với không đếm được không?;Số nhiều đặc biệt (children, people, women) viết đúng chưa?
@@ 5
She is ___ honest person with ___ unusual job.|an, an|a, an|an, a|Honest có h câm. Unusual bắt đầu bằng nguyên âm.
___ sun was hot, so we sat under ___ old tree.|The, an|A, an|The, a|Mặt trời chỉ có một. Old bắt đầu bằng nguyên âm.
Câu nào đúng khi nói chung?|Dogs are friendlier than cats.|The dogs are friendlier than the cats.|Dog is friendlier than cat.|Nói chung dùng số nhiều, không có mạo từ.
He plays ___ football on ___ first Sunday of every month.|không có, the|the, the|không có, a|Môn thể thao không có the. Số thứ tự có the.
I bought ___ shirt and ___ jacket, but ___ jacket is too small.|a, a, the|a, a, a|the, the, the|Nhắc lần đầu dùng a, nhắc lại dùng the.
___ water in this river is dirty, but ___ water is important for life.|The, không có|không có, the|The, the|Nước ở con sông này là cụ thể. Nước nói chung thì không có the.
X:My uncle is engineer in the big company.|My uncle is an engineer in a big company|Nghề cần an. Công ty nhắc lần đầu dùng a.
X:The happiness is more important than the money.|Happiness is more important than money|Nói chung thì bỏ the.
X:She goes to the bed at ten after the dinner.|She goes to bed at ten after dinner|Go to bed và dinner không có the.
X:He lives in United States and studies at an university.|He lives in the United States and studies at a university|The United States. University đọc bắt đầu bằng "ju".
X:It is a best film of the year.|It is the best film of the year|So sánh nhất dùng the.
V:Cars are expensive. (đổi thành số ít, dùng A)|A car is expensive|Đếm được số ít cần a.
V:I saw two films. Both films were long. (đổi two thành one, viết cả hai câu)|I saw a film. The film was long|Lần đầu a, lần sau the.
V:These are useful apps. (đổi These thành This)|This is a useful app|Useful đọc bắt đầu bằng "ju" nên dùng a.
V:No river in Vietnam is longer. The Mekong is ___. (viết lại câu sau, dùng longest river in Vietnam)|The Mekong is the longest river in Vietnam|The + so sánh nhất.
V:My sisters are honest lawyers. (đổi My sisters thành My sister)|My sister is an honest lawyer|An trước honest.
D:Giáo dục là chìa khóa của thành công. (education, key to success)|Education is the key to success|Education, success nói chung. The key vì có phần giải thích sau.
D:Tôi ăn một quả trứng và uống một ít sữa cho bữa sáng. (some milk, for breakfast)|I eat an egg and drink some milk for breakfast/I have an egg and drink some milk for breakfast|An egg. Breakfast không có mạo từ.
D:Cuốn sách trên bàn là của một người bạn. (belong to)|The book on the table belongs to a friend/The book on the table belongs to a friend of mine|Sách đã rõ cái nào. A friend là một người bất kỳ.
D:Người giàu không phải lúc nào cũng hạnh phúc. (Rich people)|Rich people are not always happy|Nói chung thì không có the.
---
Một chuyến tàu
Last week I took {a|mạo từ|Nhắc lần đầu.} train to Hue. {The|mạo từ|Chuyến tàu đã nhắc ở câu trước.} train was full, but I found {an|mạo từ|Empty bắt đầu bằng nguyên âm.} empty seat near {the|mạo từ|Cửa sổ của toa, người nghe hiểu cái nào.} window. {An|mạo từ|Old bắt đầu bằng nguyên âm, nhắc lần đầu.} old man sat next to me. He was {a|mạo từ|Nghề nghiệp cần a.} teacher for forty years. {The|mạo từ|Ông đã được nhắc ở trên.} man told me {the|mạo từ|So sánh nhất.} funniest story in the world. It took {an|mạo từ|Hour có h câm.} hour, but I was never bored.
---
Công nghệ và cuộc sống
Technology changes our lives every day.
Most people have the smartphone now.|Most people have a smartphone now|Một cái bất kỳ: a.
A internet helps us find information quickly.|The internet helps us find information quickly|Internet chỉ có một: the.
My grandmother uses an old computer.
She reads news and talks to her friends.|She reads the news and talks to her friends|Read the news luôn có the.
But the children need sleep more than screens.|But children need sleep more than screens|Trẻ em nói chung: bỏ the.
Screen in bedroom is a bad idea.|A screen in the bedroom is a bad idea/A screen in a bedroom is a bad idea|Danh từ đếm được số ít cần mạo từ.
Books are still the best friends at night.
---
Describe your neighbourhood. (Tả khu bạn ở)|I live in a quiet street near a river. There is a small market and an old temple. The market opens at five, and the temple is always open. Children play in the park near the temple. The river is the best place for an evening walk.
Is money important for happiness? (Tiền có quan trọng với hạnh phúc không?)|Money is important because people need food and a home. However, health is more important than money. A rich person with no friends is not happy. The best things in life are free.
Danh từ đếm được số ít đã có a, an, the, my... chưa?;Nói chung chung đã bỏ the chưa?;an có đứng trước âm nguyên âm không (an hour, a university)?
@@ 6
I usually ___ to work, but this week I ___ because my car is broken.|drive, am taking the bus|am driving, take the bus|drive, take the bus|Usually là thói quen. This week là tạm thời.
"Why ___ at me like that?" "Because you ___ my hat!"|are you looking, are wearing|do you look, wear|are you looking, wear|Cả hai việc đang diễn ra.
She ___ that he ___ the truth now.|believes, is telling|is believing, is telling|believes, tells now|Believe là động từ trạng thái.
We ___ lunch right now, so we ___ time to talk.|are having, don't have|have, aren't having|are having, aren't having|Have lunch là hành động. Have time là "có".
Câu nào đúng?|The climate is getting warmer every year.|The climate gets warmer now.|The climate is get warmer every year.|Xu hướng đang thay đổi dùng tiếp diễn.
The baby always ___ when his mother ___ the room.|cries, leaves|is crying, is leaving|cry, leaves|Always và thói quen dùng hiện tại đơn.
X:Listen! Somebody plays the piano in the next room.|Listen! Somebody is playing the piano in the next room|Listen cho biết việc đang diễn ra.
X:I am not understanding why he is angry today.|I do not understand why he is angry today|Understand không dùng tiếp diễn.
X:She working from home this month because she is having a small baby.|She is working from home this month because she has a small baby|Thiếu is. Have nghĩa "có" không tiếp diễn.
X:Every summer we are going to the same beach.|Every summer we go to the same beach/We go to the same beach every summer|Every summer là thói quen.
X:What do your children doing in the garden?|What are your children doing in the garden|Câu hỏi tiếp diễn dùng are.
V:He plays chess with his father every Sunday. (đổi every Sunday thành at the moment)|He is playing chess with his father at the moment/At the moment he is playing chess with his father|At the moment đi với tiếp diễn.
V:They are travelling around Asia. (đặt câu hỏi với Where, bỏ around Asia)|Where are they travelling/Where are they traveling|Where + are + they + ing.
V:The number of tourists rises. (thêm this year, nói xu hướng đang diễn ra)|The number of tourists is rising this year/This year the number of tourists is rising|The number of đi với is.
V:I am writing a report now. (đổi now thành every Friday)|I write a report every Friday/Every Friday I write a report|Every Friday là thói quen.
V:She is lying on the sofa. (đổi thành phủ định, đổi She thành They)|They are not lying on the sofa|They are not + ing.
D:Tôi thường nấu ăn ở nhà, nhưng tối nay chúng tôi đang ăn ở nhà hàng. (cook, eat, tonight)|I usually cook at home but tonight we are eating at a restaurant/I usually cook at home but tonight we are eating in a restaurant/I usually cook at home but we are eating at a restaurant tonight|Usually dùng đơn. Tonight dùng tiếp diễn.
D:Anh ấy không biết câu trả lời, nên anh ấy đang hỏi giáo viên. (know, ask)|He does not know the answer so he is asking the teacher/He does not know the answer so he is asking his teacher|Know không tiếp diễn. Ask thì có.
D:Ngày càng nhiều người học trực tuyến. (More and more people, online)|More and more people are studying online/More and more people are learning online|Xu hướng đang diễn ra.
D:Bạn đang tìm gì vậy? (look for)|What are you looking for|Giữ for ở cuối câu.
---
Bưu thiếp từ kỳ nghỉ
Dear Lan, I {am writing|write|Đang viết lúc này.} this postcard from a café in Hoi An. The sun {is shining|shine|Đang diễn ra lúc viết.} and people {are walking|walk|Đang diễn ra, people là số nhiều.} along the river. We {are staying|stay|Ở tạm tuần này.} in a small hotel this week. Every morning we {have|have|Every morning là thói quen.} breakfast in the garden. Tom usually {hates|hate|Hate là động từ trạng thái.} early mornings, but here he {gets|get|Thói quen trong kỳ nghỉ, he thêm s.} up at six! Right now he {is swimming|swim|Right now, gấp đôi m.} in the pool. I {know|know|Know không dùng tiếp diễn.} you {love|love|Love là động từ trạng thái.} beaches, so come with us next time.
---
Báo cáo từ văn phòng
Our company sells sports shoes.
This month we are open two new shops.|This month we are opening two new shops/We are opening two new shops this month|Are + động từ-ing.
Sales grow quickly at the moment.|Sales are growing quickly at the moment|At the moment đi với tiếp diễn.
Our manager usually works in Hanoi.
Today she visiting our factory.|Today she is visiting our factory/She is visiting our factory today|Thiếu is.
She is wanting to meet all the workers.|She wants to meet all the workers|Want không dùng tiếp diễn.
The workers are preparing a short show for her.
Everyone is seeming happy.|Everyone seems happy|Seem là động từ trạng thái.
---
What is happening around you right now? (Điều gì đang diễn ra quanh bạn lúc này?)|I am sitting in my room and I am writing in English. My brother is playing a game next to me. Outside, two dogs are barking. It isn't raining, but the wind is blowing. My mother is cooking, and I know it is fish because I can smell it.
What is changing in your city? (Thành phố bạn đang thay đổi thế nào?)|My city is growing fast. The government is building new roads, and more people are moving here from the countryside. Houses are becoming more expensive. I usually walk to school, but the streets are getting too busy.
Đang diễn ra hoặc tạm thời đã đủ am, is, are + ing chưa?;Thói quen (usually, every day) đã dùng hiện tại đơn chưa?;know, like, want, need có lỡ thêm ing không?
@@ 7
When I ___ the door, nobody ___ there.|opened, was|open, was|opened, were|Cả hai ở quá khứ. Nobody là số ít.
"___ they at home last night?" "No, they ___ to a concert."|Were, went|Did, went|Were, go|At home đi với to be. Go, went.
She ___ hard for the exam, but she ___.|studied, didn't pass|studied, didn't passed|study, didn't pass|Sau didn't là động từ gốc.
Câu nào đúng?|Who taught you to drive?|Who did teach you to drive?|Who did taught you to drive?|Who làm chủ ngữ thì không cần did.
How much ___ your shoes ___?|did, cost|were, cost|did, costed|Cost là động từ: did + động từ gốc.
In 1990, few people ___ a mobile phone, and calls ___ expensive.|had, were|have, are|had, was|Năm đã qua. Calls là số nhiều.
X:He taked my umbrella and forgetted to give it back.|He took my umbrella and forgot to give it back|Take, took. Forget, forgot.
X:Were you and your sister went to the same school?|Did you and your sister go to the same school|Go là động từ thường nên dùng did.
X:We didn't bought anything because the shops was too expensive.|We did not buy anything because the shops were too expensive|Didn't buy. The shops were.
X:Where was you when the storm hitted the town?|Where were you when the storm hit the town|You were. Hit không đổi ở quá khứ.
X:My grandfather is born in 1940 and dies last year.|My grandfather was born in 1940 and died last year|Cả hai việc đã qua.
V:She spends a lot of money and feels bad. (thêm yesterday ở đầu câu)|Yesterday she spent a lot of money and felt bad|Spend, spent. Feel, felt.
V:He caught the last bus. (đổi thành phủ định)|He did not catch the last bus|Didn't + catch.
V:They paid 50 dollars for the tickets. (đặt câu hỏi với How much)|How much did they pay for the tickets|Paid trở về pay.
V:There is a cinema here. (thêm in the 1990s ở cuối)|There was a cinema here in the 1990s|Is thành was.
V:The teacher spoke slowly and we understood everything. (đổi thành phủ định cả hai vế, everything thành anything)|The teacher did not speak slowly and we did not understand anything|Spoke về speak, understood về understand.
D:Khi còn nhỏ, tôi sợ bóng tối. (When I was a child, afraid of the dark)|When I was a child I was afraid of the dark/I was afraid of the dark when I was a child|Cả hai vế dùng was.
D:Cô ấy bán xe và mua một căn hộ. (sell, an apartment)|She sold her car and bought an apartment/She sold the car and bought an apartment|Sell, sold. Buy, bought.
D:Bạn gặp anh ấy ở đâu và khi nào? (Where and when)|Where and when did you meet him|Did + you + động từ gốc.
D:Chúng tôi không ngủ được vì hàng xóm quá ồn. (did not sleep, neighbours, too noisy)|We did not sleep because the neighbours were too noisy/We did not sleep because our neighbours were too noisy/We did not sleep because the neighbors were too noisy/We did not sleep because our neighbors were too noisy|The neighbours là số nhiều: were.
---
Ngày đầu đi làm
My first day at work {was|be|Day là it.} terrible. I {woke|wake|Wake, woke.} up late and {missed|miss|Có quy tắc: thêm ed.} the bus. I {didn't have/did not have|not have|Phủ định: didn't + have.} time for breakfast, so I {bought|buy|Buy, bought.} a sandwich near the office. Then I {spilled/spilt|spill|Quá khứ của spill là spilled hoặc spilt.} coffee on my new shirt! My boss {came|come|Come, came.} in and {saw|see|See, saw.} everything. He {was not/wasn't|not be|He đi với was.} angry. He just laughed and {told|tell|Tell, told.} me about his own first day.
---
Chuyến đi Sa Pa
Last winter my friends and I went to Sa Pa.
We take a night bus from Hanoi.|We took a night bus from Hanoi|Kể chuyện đã qua: took.
It was very cold, and I didn't brought a warm coat.|It was very cold and I did not bring a warm coat|Sau didn't là động từ gốc.
On the first day we climbed a mountain.
The views was amazing.|The views were amazing|The views là số nhiều.
We eated hot soup in a small village.|We ate hot soup in a small village|Eat, ate.
A local family gave us tea.
Did we enjoyed the trip? Of course!|Did we enjoy the trip? Of course|Sau did là động từ gốc.
---
What did you do last weekend? (Cuối tuần trước bạn làm gì?)|Last Saturday I got up late and had lunch with my family. In the afternoon, I met two friends at a café. We talked about our jobs and laughed a lot. On Sunday it rained, so I didn't go out. I read a book and went to bed early.
Describe a happy memory from your childhood. (Kể một kỷ niệm vui hồi nhỏ)|When I was seven, my father bought me a red bicycle. I didn't know how to ride it, so he taught me in the park. I fell many times, but I didn't cry. After three days, I rode alone for the first time. My father was so proud that he took a photo.
Mọi động từ kể chuyện đã ở quá khứ chưa?;Sau did và didn't đã là động từ gốc chưa?;Tính từ và nơi chốn đã dùng was, were chưa?
@@ 8
My neighbours sold ___ old car and bought a new one from a friend of ___.|their, mine|theirs, me|their, me|Trước danh từ: their. A friend of + mine.
Lan and Nam love ___ dog, but ___ doesn't love ___!|their, it, them|its, it, them|their, it, they|Con chó là it. Lan và Nam làm tân ngữ: them.
"Is this Tom's phone?" "No, ___ is black. This one is ___."|his, hers|him, her|his, her|Đứng một mình: his, hers.
The company moved ___ office because ___ was too small.|its, it|it's, it|its, its|Của công ty: its. Văn phòng làm chủ ngữ: it.
Câu nào đúng?|My parents' friends gave us their old piano.|My parent's friends gave we their old piano.|My parents' friends gave us they're old piano.|Nhiều người: parents'. Tân ngữ us. Sở hữu their.
Between you and ___, I think ___ idea is better than ___.|me, our, theirs|I, our, their|me, ours, theirs|Sau between dùng tân ngữ. Our + idea. Theirs đứng một mình.
X:Me and my sister share ours room.|My sister and I share our room|Chủ ngữ là I. Trước danh từ là our.
X:The dog hurt it's leg, so we took him to vet of my uncle.|The dog hurt its leg so we took him to my uncle's vet/The dog hurt its leg so we took it to my uncle's vet|Của nó: its. Sở hữu của người dùng 's.
X:The childrens toys are in they room.|The children's toys are in their room|Children's. Trước room là their.
X:Him and his wife invited we to dinner.|He and his wife invited us to dinner|Chủ ngữ he. Tân ngữ us.
X:This seat is your, and that one is my.|This seat is yours and that one is mine|Đứng một mình: yours, mine.
V:This laptop belongs to her. (bắt đầu bằng This laptop is)|This laptop is hers|Đứng một mình: hers.
V:The bikes of my brothers are new. (dùng 's hoặc ')|My brothers' bikes are new|Nhiều anh em: brothers'.
V:Mr Ha gave the keys to Mai and me. (thay Mr Ha, the keys, Mai and me bằng đại từ)|He gave them to us|Chủ ngữ he, tân ngữ them, us.
V:Our house is bigger than your house. (tránh lặp house)|Our house is bigger than yours|Yours thay cho your house.
V:Who does this umbrella belong to? (bắt đầu bằng Whose)|Whose umbrella is this/Whose is this umbrella|Whose + danh từ + is this.
D:Anh trai của Mai là một người bạn của tôi. (a friend of)|Mai's brother is a friend of mine/Mai's older brother is a friend of mine|A friend of mine.
D:Họ yêu công việc của họ nhưng công việc không yêu họ. (jobs)|They love their jobs but their jobs do not love them|Their + danh từ, them làm tân ngữ.
D:Phòng của tôi nhỏ hơn phòng của cô ấy. (không lặp room)|My room is smaller than hers|Hers đứng một mình.
D:Mỗi thành phố có vấn đề riêng của nó. (Every city, own problems)|Every city has its own problems|Của thành phố: its.
---
Căn hộ của Hoa
Hoa shares a flat with two friends. {Their|đại từ|Căn hộ của họ, trước danh từ.} flat is small, but {they|đại từ|Làm chủ ngữ.} love {it|đại từ|Căn hộ làm tân ngữ.}. Hoa's room is next to the kitchen, and the other two rooms are bigger than {hers|đại từ|Đứng một mình, của Hoa.}. She keeps {her|đại từ|Của Hoa, trước danh từ.} bike in the hall. One friend, Minh, plays the guitar at night. Hoa often asks {him|đại từ|Minh là nam, làm tân ngữ.} to stop. "This is {my|đại từ|Trước danh từ, Minh đang nói.} home too!" he says. Last week the neighbours came to complain. {Their|đại từ|Của hàng xóm.} baby can't sleep. "Please help {us|đại từ|Hàng xóm nói về mình, tân ngữ.}," they said. Now the guitar has {its|đại từ|Của cây đàn, không có dấu phẩy trên.} own place, in the garden.
---
Gia đình bên cạnh
My neighbours are very kind.
Their house is next to our.|Their house is next to ours|Đứng một mình: ours.
Mr Hai often gives my mother and I fruit from his garden.|Mr Hai often gives my mother and me fruit from his garden|Sau give là tân ngữ: me.
His wife she is a doctor.|His wife is a doctor|Không nhắc lại chủ ngữ.
Their daughter's name is Vy.
She and me go to the same school.|She and I go to the same school|Làm chủ ngữ: I.
The family has a cat, and it's tail is white.|The family has a cat and its tail is white|Của con mèo: its.
I like them very much.
---
Tell me about your best friend. (Kể về bạn thân của bạn)|My best friend is Quan. His family lives next to mine, so I see him every day. He has two sisters, and their mother is my English teacher. His house is always noisy, but I love it. He helps me with my homework, and I help him with his.
Compare your home with a friend's home. (So sánh nhà bạn với nhà một người bạn)|My house is older than my friend's. Her house has a big garden, but ours has only a balcony. Her parents have their own office at home, and mine work in the living room. Their kitchen is bigger than ours, but our food is better!
Trước động từ là I, he, she, they và sau động từ là me, him, her, them chưa?;its (của nó) và it's (it is) viết đúng chưa?;Đứng một mình đã dùng mine, yours, hers, ours, theirs chưa?
@@ 9
___ a lot of noise last night, and ___ no police around.|There was, there were|There were, there was|It was, there were|Noise không đếm được. Police là số nhiều.
The exam is ___ 9 a.m. ___ the first Monday ___ June.|at, on, in|on, at, in|at, in, on|Giờ dùng at, thứ dùng on, tháng dùng in.
Câu nào đúng?|There aren't any trees in our street.|There don't have any trees in our street.|There isn't any trees in our street.|Trees là số nhiều: there aren't any.
My keys were ___ the car, ___ the seat, not ___ home.|in, on, at|on, in, at|in, at, in|Trong xe, trên ghế, ở nhà.
___ enough chairs for everybody, or ___ to bring more?|Are there, do we need|Is there, do we need|Are there, are we need|Chairs là số nhiều. Need là động từ thường.
We arrived ___ Hanoi ___ night and met Tom ___ the airport.|in, at, at|at, in, in|to, at, at|Arrive in + thành phố. At night. At the airport.
X:In my country have four seasons.|There are four seasons in my country/In my country there are four seasons/My country has four seasons|"Có" ở đâu dùng there are.
X:There was many problems with the old system.|There were many problems with the old system|Problems là số nhiều.
X:I was born on 1999 in a small town at the south.|I was born in 1999 in a small town in the south|Năm dùng in. In the south.
X:See you at Monday in 7 o'clock on the station.|See you on Monday at 7 o'clock at the station|Thứ on, giờ at, một điểm at.
X:Is there any good restaurants next the hotel?|Are there any good restaurants next to the hotel|Restaurants số nhiều. Next to đủ hai từ.
V:The village has no hospital. (bắt đầu bằng There)|There is no hospital in the village|There is no + số ít.
V:My class has 30 students. (đặt câu hỏi với How many, dùng there, in your class)|How many students are there in your class|How many + số nhiều + are there.
V:The bank is opposite the park. (đổi chủ ngữ thành The park)|The park is opposite the bank|Opposite dùng được cả hai chiều.
V:There are some letters for you today. (đổi today thành yesterday)|There were some letters for you yesterday|Are thành were.
V:We work from Monday to Friday. Not on Saturday. (viết lại câu sau, bắt đầu bằng We don't work)|We do not work on Saturday/We do not work on Saturdays|Thứ dùng on.
D:Có nhiều tiếng ồn ở thành phố lớn vào ban đêm. (a lot of noise, big cities)|There is a lot of noise in big cities at night|Noise không đếm được. At night.
D:Cách đây mười năm không có trường học nào ở làng tôi. (no schools, ten years ago)|There were no schools in my village ten years ago/Ten years ago there were no schools in my village|Quá khứ số nhiều: were.
D:Có một trạm xe buýt giữa ngân hàng và bưu điện. (between, post office)|There is a bus stop between the bank and the post office|Between A and B.
D:Cuộc họp vào thứ Sáu, từ hai giờ đến bốn giờ. (meeting, from, to)|The meeting is on Friday from two to four/The meeting is on Friday from two o'clock to four o'clock/The meeting is on Friday from 2 to 4|On + thứ. From ... to.
---
Phố tôi ở
I live {on/in|giới từ|Tên đường phố dùng on hoặc in.} a busy street {in|giới từ|Thành phố dùng in.} Hanoi. {There are|there is hoặc there are|Shops là số nhiều.} lots of small shops, and {there is|there is hoặc there are|A market là số ít.} a market {at|giới từ|At the end of: ở cuối.} the end of the street. {In|giới từ|Buổi dùng in.} the morning, people buy fresh food there. The street is quiet {at|giới từ|At night.} night, but {on|giới từ|Thứ dùng on.} Saturdays there is music until midnight. Ten years ago, {there were|there + be, quá khứ|Hotels số nhiều, quá khứ.} no hotels here. Now {there are|there + be|Four là số nhiều.} four!
---
Hướng dẫn cho bạn đến chơi
There is a direct bus from the airport to my house.
It leaves on 8.30 and at 9.30.|It leaves at 8.30 and at 9.30|Giờ dùng at.
Get off at the bus stop next the hospital.|Get off at the bus stop next to the hospital|Next to phải đủ hai từ.
My street is opposite the hospital.
There are a small café and a bookshop on the corner.|There is a small café and a bookshop on the corner|Danh từ gần nhất là số ít nên dùng there is.
My flat is in the second floor.|My flat is on the second floor|Tầng dùng on.
I am at home in the evening, but not in Sunday.|I am at home in the evening but not on Sunday|Thứ dùng on.
There isn't a lift, so please use the stairs.
---
Describe the area where you live. (Tả khu vực bạn sống)|I live in a small town in the north. There is a lake in the centre and there are many trees around it. There is a school next to my house, so it is noisy in the morning. There aren't any cinemas, but there are some nice cafés near the market. At night the town is very quiet.
How was your town different ten years ago? (Mười năm trước nơi bạn sống khác thế nào?)|Ten years ago, there were not many cars in my town. There was only one supermarket, and there were rice fields behind my house. There was a small cinema in the main street, but it closed in 2018. At that time, there weren't any tall buildings.
"Có cái gì ở đâu" đã dùng there is, there are chưa, có lỡ viết have không?;in (tháng, năm), on (thứ, ngày), at (giờ) đúng chưa?;is hoặc are có hợp với danh từ đứng sau không?
`;
