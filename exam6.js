// Speaking luyện từng phần: s2-s13 Part 1, s14-s25 Part 2, s26-s37 Part 3 (Part 3 thứ n nối tiếp thẻ Part 2 thứ n). Câu hỏi và bài mẫu tự soạn.
// words và patterns: mỗi dòng "tiếng Anh = tiếng Việt".
const lines = (s) => s.trim().split('\n').map((l) => `> ${l.trim()}`).join('\n');
const number = (list) => list.map((x, i) => `${i + 1}. ${x}`);
const tipOf = (how, words, patterns) => `\n${how}\n# Từ và cụm từ dùng được\n${lines(words)}\n# Mẫu câu\n${lines(patterns)}\nBài mẫu chỉ để tham khảo ý và cách nói. Hãy thay bằng chuyện thật của bạn, đừng học thuộc.`;
const part1 = (n, t, qs, words, patterns, answers) => ({ id: `s${n}`, k: 'S', part: 1, t: `Part 1: ${t}`, limit: 5, min: 80,
  task: `PART 1 (4-5 minutes in the real test, with two or three topics)\n${number(qs).join('\n')}`,
  tip: tipOf('Mỗi câu nói 2-3 câu: trả lời thẳng, thêm lý do, rồi thêm một chi tiết hoặc ví dụ.', words, patterns), sample: number(answers).join('\n\n') });
const part2 = (n, t, card, points, last, words, patterns, sample) => ({ id: `s${n}`, k: 'S', part: 2, t: `Part 2: ${t}`, limit: 3, min: 120,
  task: `PART 2 (1 minute to prepare, then speak for 1-2 minutes)\n${card}\nYou should say:\n${points.map((p) => `- ${p}`).join('\n')}\nand explain ${last}.`,
  tip: tipOf('Dùng 1 phút chuẩn bị để ghi 1-2 từ khóa cho mỗi gạch đầu dòng, không viết cả câu. Khi nói, đi lần lượt từng ý và dừng lâu nhất ở ý cuối.', words, patterns), sample });
const part3 = (n, t, qs, words, patterns, answers) => ({ id: `s${n}`, k: 'S', part: 3, t: `Part 3: ${t}`, limit: 5, min: 120,
  task: `PART 3 (4-5 minutes)\n${number(qs).join('\n')}`,
  tip: tipOf('Nói về mọi người nói chung, không chỉ về bạn. Mỗi câu nói 3-5 câu: ý kiến, lý do, ví dụ, rồi so sánh hoặc nêu mặt ngược lại.', words, patterns), sample: number(answers).join('\n\n') });

export default [
part1(2, 'Nhà ở', ['Do you live in a house or a flat?', 'Which room do you spend the most time in?', 'What do you like about your home?', 'Is there anything you would like to change about it?', 'What kind of home would you like to live in one day?'],
`spacious = rộng rãi
share a room with = ở chung phòng với
natural light = ánh sáng tự nhiên
within walking distance = đi bộ tới được
get rid of = bỏ đi`,
`I live in a ... with my family. = Tôi sống trong ... với gia đình.
The best thing about it is that ... = Điều tốt nhất là ...`,
['I live in a small house with my parents and my younger brother. We have been there for about ten years, so I know everyone on our street.',
'Probably my bedroom, because that is where I study. In the evening, though, I usually sit in the kitchen and talk to my mother while she is cooking.',
'The best thing about it is that it is quiet. It is also within walking distance of my school, so I never have to get up very early.',
'Yes, I would like to have more natural light. My room only has one small window, so I need to turn on the lamp even in the daytime.',
'I would love to live in a flat on a high floor with a view of the river. It does not have to be spacious, but I would like to have a balcony for some plants.']),

part1(3, 'Quê hương', ['Where is your hometown?', 'What is your hometown known for?', 'What do young people do there in their free time?', 'How has it changed since you were a child?', 'Would you like to live there in the future?'],
`be known for = nổi tiếng về
a coastal town = thị trấn ven biển
the pace of life = nhịp sống
job opportunities = cơ hội việc làm
get crowded = trở nên đông đúc`,
`It used to be ..., but now ... = Trước đây ..., nhưng giờ ...
I grew up in ... = Tôi lớn lên ở ...`,
['I grew up in a small coastal town in the centre of Vietnam. It is about an hour from the nearest city by bus.',
'It is mainly known for its seafood. Every morning you can buy fresh fish at the market, and visitors often come at the weekend just to eat there.',
'Most of them go to the beach or play football. In the evening they usually meet at a coffee shop, because there is not much else to do.',
'It used to be very quiet, but now there are a lot of new hotels. The roads are better, which is good, but the beach gets crowded in summer.',
'Maybe when I am older. I like the slow pace of life, but there are not enough job opportunities for young people at the moment.']),

part1(4, 'Việc học', ['What do you study?', 'Why did you choose this subject or school?', 'Do you prefer to study alone or with friends?', 'What is the most difficult thing about your studies?', 'What would you like to learn next?'],
`major in = học chuyên ngành
keep up with = theo kịp
concentrate on = tập trung vào
deadline = hạn nộp
put into practice = áp dụng vào thực tế`,
`I chose it because ... = Tôi chọn vì ...
What I find difficult is ... = Điều tôi thấy khó là ...`,
['I am still at school, and my favourite subjects are maths and computer science. I also study English for about an hour every day.',
'I chose this school because it has a robotics club. I have always enjoyed building things, so it was an easy decision.',
'It depends. If I need to remember something, I prefer to be alone, because I can concentrate better. For difficult maths problems, it is more useful to work with friends.',
'What I find difficult is managing my time. We often have several deadlines in the same week, and then I go to bed too late.',
'I would like to learn how to make a mobile app. I know the basics of programming, but I have not had a chance to put them into practice.']),

part1(5, 'Công việc', ['Do you work, or are you a student?', 'What job would you like to have in the future?', 'Would you prefer to work in an office or outdoors?', 'Do you think it is important to like your job?', 'Would you like to have your own business?'],
`a part-time job = việc làm thêm
work long hours = làm việc nhiều giờ
job satisfaction = sự hài lòng với công việc
be stuck behind a desk = ngồi bàn giấy cả ngày
run a business = điều hành việc kinh doanh`,
`I would rather ... than ... = Tôi thích ... hơn là ...
As long as ..., I do not mind ... = Miễn là ..., tôi không ngại ...`,
['I am a student at the moment, but I have a part-time job in a bookshop. I work there two evenings a week.',
'I would like to be an engineer, because I enjoy finding out how things work. My uncle does this job, and he often tells me about his projects.',
'I would rather work outdoors, at least some of the time. I think I would feel bored if I was stuck behind a desk all day.',
'Yes, definitely. We spend so many hours at work that it would be hard to be happy if we hated it. Money is important too, of course, but job satisfaction lasts longer.',
'Perhaps one day. Running a business sounds exciting, but it is also risky, so I would want to get some experience first.']),

part1(6, 'Đồ ăn và nấu ăn', ['What kind of food do you like?', 'Who usually cooks in your home?', 'Can you cook?', 'Do you prefer to eat at home or in a restaurant?', 'Is there any food that you do not like?'],
`home-cooked food = đồ ăn nấu ở nhà
spicy = cay
a simple dish = một món đơn giản
eat out = ăn ngoài
cannot stand = không chịu nổi`,
`I am a big fan of ... = Tôi rất thích ...
I am not very good at ..., but I can ... = Tôi không giỏi ... lắm, nhưng tôi có thể ...`,
['I am a big fan of noodle soup, especially in the morning. I also like spicy food, although it sometimes makes me cry.',
'My father does most of the cooking, because he finishes work earlier than my mother. My brother and I wash the dishes.',
'I am not very good at it, but I can make a few simple dishes, such as fried rice and vegetable soup. I learned them from videos.',
'I usually prefer home-cooked food because it is healthier and cheaper. We eat out about once a month, normally when it is somebody\'s birthday.',
'I cannot stand bitter vegetables. My grandmother says that they are good for me, but I have never got used to the taste.']),

part1(7, 'Điện thoại và Internet', ['How often do you use your phone?', 'What do you use it for most?', 'Have you ever lost your phone?', 'Do you prefer to call people or send messages?', 'Do you think you spend too much time online?'],
`check my phone = xem điện thoại
keep in touch with = giữ liên lạc với
run out of battery = hết pin
a waste of time = phí thời gian
cut down on = giảm bớt`,
`I use it mainly for ... = Tôi dùng chủ yếu để ...
To be honest, ... = Thật lòng mà nói, ...`,
['Quite often, I am afraid. I check it as soon as I wake up, and then many times during the day.',
'I use it mainly for keeping in touch with my friends and for watching videos. I also have an app that helps me to learn new words.',
'Yes, once. I left it on a bus last year, and I was really worried. Luckily, the driver found it, and I got it back the next day.',
'I prefer to send messages, because people can answer when they have time. If it is something important, though, I think a call is better.',
'To be honest, yes. I sometimes watch short videos for an hour without noticing. I am trying to cut down on that by leaving my phone in another room.']),

part1(8, 'Âm nhạc', ['What kind of music do you listen to?', 'When do you usually listen to music?', 'Can you play a musical instrument?', 'Have you ever been to a concert?', 'Did you like the same music when you were a child?'],
`a catchy song = bài hát dễ nhớ
the lyrics = lời bài hát
play the guitar = chơi đàn ghi-ta
live music = nhạc sống
cheer me up = làm tôi vui lên`,
`It depends on my mood. = Tùy tâm trạng của tôi.
I have always wanted to ... = Tôi luôn muốn ...`,
['It depends on my mood. When I am tired, I like slow songs, but when I am doing housework I prefer something fast.',
'Mostly on the way to school. The journey takes half an hour, so music makes it feel shorter.',
'Not really. I have always wanted to play the guitar, and I had a few lessons two years ago, but I stopped because my fingers hurt.',
'Yes, I went to a free concert in the city centre last summer. The sound was not perfect, but there is something special about live music.',
'No, my taste has changed a lot. As a child I only liked catchy songs from cartoons. Now I pay more attention to the lyrics.']),

part1(9, 'Thể thao và sức khỏe', ['Do you do any sport?', 'What sports are popular in your country?', 'Did you enjoy sport at school when you were younger?', 'What do you do to stay healthy?', 'Do you prefer to watch sport or to take part in it?'],
`keep fit = giữ dáng, giữ sức khỏe
take up = bắt đầu chơi, bắt đầu tập
go for a run = đi chạy bộ
get enough sleep = ngủ đủ giấc
team sport = môn thể thao đồng đội`,
`I try to ... at least twice a week. = Tôi cố gắng ... ít nhất hai lần một tuần.
I am more interested in ... than in ... = Tôi thích ... hơn ...`,
['Yes, I play badminton. I try to play at least twice a week with my neighbours, and it is a good way to relax.',
'Football is by far the most popular. When the national team wins, thousands of people go out into the streets to celebrate.',
'Not at first, because I was slower than the other children. Then I took up swimming, and I started to enjoy it.',
'I walk to school instead of taking the bus, and I try to get enough sleep. My diet could be better, though, because I eat too many sweets.',
'I would rather take part. Watching a match can be exciting, but I feel much better after I have moved around myself.']),

part1(10, 'Quần áo và mua sắm', ['What kind of clothes do you usually wear?', 'Do you like shopping for clothes?', 'Do you prefer to shop online or in a shop?', 'Have you ever bought something that you never wore?', 'Do you wear different clothes for special occasions?'],
`casual clothes = quần áo thường ngày
try on = mặc thử
the right size = đúng cỡ
good value for money = đáng tiền
dress up = ăn mặc đẹp`,
`I feel more comfortable in ... = Tôi thấy thoải mái hơn khi mặc ...
The problem with ... is that ... = Vấn đề của ... là ...`,
['I normally wear casual clothes, such as jeans and a T-shirt. I feel more comfortable in them, and they are easy to wash.',
'Not very much. I get tired after half an hour, so I usually know what I need before I go.',
'I prefer real shops, at least for clothes. The problem with shopping online is that you cannot try things on, and sometimes the colour is different.',
'Yes, I once bought a bright yellow jacket because it was cheap. When I got home, I realised that it did not match anything, so I gave it to my cousin.',
'Yes, I dress up for weddings and for the New Year. My mother always asks me to wear a shirt on those days, and I must say that it looks better.']),

part1(11, 'Thời tiết và mùa', ['What is the weather like where you live?', 'What is your favourite season?', 'What do you like to do when it rains?', 'Does the weather affect how you feel?', 'Would you like to live in a cold country?'],
`the rainy season = mùa mưa
hot and humid = nóng và ẩm
stay indoors = ở trong nhà
be in a good mood = có tâm trạng tốt
get used to = quen với`,
`I look forward to ... every year. = Năm nào tôi cũng mong ...
It would take me a while to ... = Tôi sẽ mất một thời gian để ...`,
['It is hot and humid for most of the year. We have a rainy season from about September to December, and the streets sometimes flood.',
'I like spring best, because it is warm but not too hot. It is also the time of our New Year, so I look forward to it every year.',
'I like to stay indoors with a book and a hot drink. I find the sound of the rain very relaxing.',
'Yes, a little. When it is sunny and dry, I am usually in a good mood. After a week of rain, I feel lazy and I do not want to go anywhere.',
'I would like to try it for a year, because I have never seen snow. It would take me a while to get used to the cold, though.']),

part1(12, 'Ngày lễ và sinh nhật', ['What is the most important public holiday in your country?', 'What do people usually do on that day?', 'How do you normally celebrate your birthday?', 'Do you like giving presents?', 'Which celebration did you enjoy most as a child?'],
`get together = tụ họp
the whole family = cả gia đình
Lunar New Year = Tết Nguyên đán
lucky money = tiền lì xì
decorate the house = trang trí nhà`,
`It is a time when ... = Đó là dịp mà ...
I remember ... = Tôi nhớ ...`,
['The most important one is the Lunar New Year, which is usually in late January or February. It is a time when everyone goes back to their hometown.',
'They clean and decorate the house, cook special food and visit their relatives. Children get lucky money in red envelopes.',
'I keep it simple. I normally have dinner with my family, and then I go out for coffee with two or three close friends.',
'Yes, but I find it hard to choose them. I usually ask some questions first, so that I can buy something useful.',
'I loved the Mid-Autumn Festival. I remember walking around our street with a paper lantern and eating too many cakes.']),

part1(13, 'Thói quen hằng ngày', ['What time do you usually get up?', 'What is the busiest part of your day?', 'Do you make plans for your day?', 'What do you usually do in the evening?', 'Is there a habit you would like to change?'],
`set an alarm = đặt báo thức
a morning person = người thích dậy sớm
make a list = lập danh sách
have some time to myself = có thời gian cho riêng mình
stay up late = thức khuya`,
`I tend to ... = Tôi thường có xu hướng ...
If I have time, I ... = Nếu có thời gian, tôi ...`,
['I usually get up at about six, because my classes start at seven. I am not a morning person, so I set two alarms.',
'The late afternoon, I think. I finish school at five, then I have an English class, and I also have to help with dinner.',
'Yes, I make a short list every morning. I do not always finish everything on it, but it helps me to remember what is important.',
'After dinner I do my homework for an hour or two. If I have time, I watch part of a film or talk to my sister.',
'I tend to stay up late, and then I feel tired the next day. I would like to go to bed before eleven, but my phone makes it difficult.']),

part2(14, 'Một người giúp bạn', 'Describe a person who helped you when you had a problem.', ['who this person is', 'what the problem was', 'what he or she did to help you'], 'how you felt about this help',
`be in trouble = gặp rắc rối
give me a hand = giúp tôi một tay
stay calm = giữ bình tĩnh
be grateful to = biết ơn ai
without his help = nếu không có người ấy giúp`,
`I would like to talk about ... = Tôi muốn nói về ...
If he had not helped me, I would have ... = Nếu người ấy không giúp, tôi đã ...`,
`I would like to talk about my neighbour, Mr Hai, who helped me a lot last year. He is about sixty, and he used to be a mechanic before he retired.

The problem happened on the morning of an important exam. I was going to ride my motorbike to the exam centre, which is about ten kilometres from my house. When I tried to start it, nothing happened. My parents had already left for work, and I started to panic, because I only had forty minutes.

Mr Hai was watering his plants, and he saw that I was in trouble. First he told me to stay calm. Then he looked at the motorbike and said that it would take too long to repair. So he simply took me there on his own motorbike. While I was doing the exam, he went back and fixed mine, and he refused to take any money for it.

I arrived with only five minutes left, but I passed. I felt extremely grateful, and also a bit surprised, because we had hardly ever talked before. If he had not helped me, I would have missed the exam and waited for another six months. Since then I have often visited him, and I try to help other people in the same way.`),

part2(15, 'Một nơi bạn thích đến', 'Describe a place near your home where you like to spend time.', ['where it is', 'how often you go there', 'what you do there'], 'why you like this place',
`a peaceful place = một nơi yên bình
get away from = thoát khỏi
in the shade of = dưới bóng của
clear my head = đầu óc nhẹ nhõm
free of charge = miễn phí`,
`It is only ... minutes from my house. = Nơi đó chỉ cách nhà tôi ... phút.
What makes it special is ... = Điều làm nơi đó đặc biệt là ...`,
`The place I want to describe is a small park beside the river in my town. It is only ten minutes from my house on foot, and most visitors do not know about it, because it is behind an old market.

I go there two or three times a week, usually at about five in the afternoon, when it is not so hot. In the summer holidays I go almost every day.

There is a path along the water, so I often go for a walk or a slow run. After that I sit in the shade of a big tree and read, or I just watch the boats. Sometimes I meet a friend there, and we buy cold drinks from a woman who has a little cart near the gate. At weekends there are more people, mainly families with children.

What makes it special for me is that it is so peaceful. My street is very noisy, and in my house there is always somebody talking or watching television. In the park I can get away from all that and clear my head. When I was preparing for my exams last year, I went there whenever I felt stressed, and I always came home in a better mood. I also like the fact that it is free of charge, so anybody can enjoy it.`),

part2(16, 'Một chuyến đi', 'Describe a trip that did not go as you had planned.', ['where you were going', 'who you were with', 'what went wrong'], 'what you learned from this trip',
`set off = khởi hành
check the forecast = xem dự báo thời tiết
be stuck = bị kẹt
make the best of it = cố tận dụng tình huống
in the end = cuối cùng`,
`We were supposed to ..., but ... = Đáng lẽ chúng tôi ..., nhưng ...
Looking back, ... = Nhìn lại, ...`,
`I am going to talk about a trip to an island that I took with three friends about two years ago. It was our first holiday without our parents, so we were very excited.

We were supposed to take a bus to the coast, then a boat, and spend two nights on the island. We set off early in the morning, and everything was fine until we reached the harbour. There we found out that all the boats had been cancelled because of strong wind. None of us had checked the forecast.

At first we were really disappointed, and two of my friends started to argue about whose fault it was. We had already paid for the hotel on the island, too. But after a while we decided to make the best of it. We found a cheap room near the harbour and spent the weekend there. We ate at the fish market, talked to the fishermen and played cards while it was raining. One old man even showed us how to repair a net.

In the end it was one of the best weekends of my life. Looking back, I learned two things. The first is very practical: always check the weather before you travel. The second is that a trip can still be fun when the plan fails, as long as you are with the right people.`),

part2(17, 'Một đồ vật quan trọng', 'Describe something you own that is important to you.', ['what it is', 'how you got it', 'how often you use it'], 'why it is important to you',
`second-hand = đã qua sử dụng
save up for = để dành tiền mua
be worth = đáng giá
take good care of = giữ gìn cẩn thận
remind me of = làm tôi nhớ tới`,
`I have had it for ... = Tôi đã có nó được ...
It may not look ..., but ... = Nó có thể trông không ..., nhưng ...`,
`Something that is really important to me is my bicycle. It may not look special, because it is quite old and the blue paint is coming off, but I have had it for almost six years.

It was a present from my grandfather. He bought it second-hand from a friend and spent a whole week repairing it before he gave it to me. He changed the tyres, cleaned every part and even painted it in my favourite colour. I remember that his hands were still blue when he brought it to our house.

I use it nearly every day. I ride it to school, to the market and to my friends' houses, and in the summer I sometimes go out of the town with it just to see the fields. It has broken down several times, but I have learned to repair most things myself.

There are two reasons why it is important to me. The first is that it gives me freedom, since I do not need to ask my parents to take me anywhere. The second reason is more personal. My grandfather died two years ago, and the bicycle reminds me of him and of how patient he was. It is not worth much money, but I take good care of it, and I would never sell it, even if I bought a new one.`),

part2(18, 'Một bộ phim hoặc quyển sách', 'Describe a film or a book that made you think.', ['what it was called or what kind of film or book it was', 'when you watched or read it', 'what it was about'], 'why it made you think',
`be based on a true story = dựa trên chuyện có thật
the main character = nhân vật chính
the ending = đoạn kết
give up = từ bỏ
from a different point of view = từ một góc nhìn khác`,
`It tells the story of ... = Truyện kể về ...
It made me realise that ... = Nó làm tôi nhận ra rằng ...`,
`I would like to describe a film that I watched on television about a year ago. I have forgotten the exact title, but it was a drama about a teacher in a mountain village, and it was based on a true story.

I watched it with my mother on a rainy Sunday. We had not planned to see it. We were just changing channels, and after five minutes we could not stop.

It tells the story of a young woman who is sent to a very small school for one year. The main character does not want to be there at all. There is no Internet, the roof leaks, and the children often stay at home because they have to help on the farm. Little by little, she gets to know the families, and she starts to walk to their houses to teach the children who cannot come. When the year is over, she has to decide whether to go back to the city. I liked the ending, because the film does not tell you clearly what she decides.

It made me think about my own life. I often complain about homework, but I have never had to walk two hours to a classroom. It made me realise that education is not equally easy for everybody. It also made me see teachers from a different point of view, and the next day I actually thanked mine.`),

part2(19, 'Một thiết bị hoặc ứng dụng', 'Describe an app or a piece of technology that you find useful.', ['what it is', 'when you started using it', 'what you use it for'], 'how it has changed your daily life',
`download = tải về
easy to use = dễ dùng
keep track of = theo dõi
save me a lot of time = giúp tôi tiết kiệm nhiều thời gian
rely on = phụ thuộc vào, tin cậy vào`,
`Before I had it, I used to ... = Trước khi có nó, tôi thường ...
Thanks to this app, ... = Nhờ ứng dụng này, ...`,
`The piece of technology that I want to talk about is a simple calendar app on my phone. It is not very exciting, but it is probably the app that helps me the most.

I started using it at the beginning of last year. At that time I kept forgetting things. I missed a dentist appointment, and once I even forgot my best friend's birthday. My sister was using this app at work, so she told me to download it.

I use it for almost everything. I put in my classes, my homework and family events, and I choose a different colour for each one. It sends me a message an hour before something starts. I also share one calendar with my parents, so we can all see who is busy and who can cook dinner. It is free and easy to use, although there are some functions that I have never tried.

It has changed my daily life in a few ways. Before I had it, I used to write notes on small pieces of paper and lose them. Now I can keep track of everything in one place, and I feel much calmer. I also plan better, because I can see when I have a busy week. The only disadvantage is that I rely on it too much. When my phone ran out of battery last month, I had no idea what I was supposed to do.`),

part2(20, 'Một thói quen tốt cho môi trường', 'Describe something you do to help the environment.', ['what you do', 'when you started doing it', 'how easy or difficult it is'], 'why you think it is worth doing',
`plastic bag = túi ni lông
reusable bottle = chai dùng nhiều lần
throw away = vứt đi
make a difference = tạo ra khác biệt
get into the habit of = tạo thói quen`,
`I got into the habit of ... = Tôi đã tạo được thói quen ...
Even though it is a small thing, ... = Dù đó chỉ là việc nhỏ, ...`,
`I am going to talk about how I try to use less plastic. It is quite a simple thing. I always carry a reusable bottle and a cloth bag with me, and I say no to plastic straws and bags in shops.

I started about three years ago, after our class spent a morning cleaning a beach. In two hours we collected more than fifty large bags of rubbish, and most of it was plastic that people had used once and thrown away. I was shocked, because the beach had not even looked very dirty.

At the beginning it was a little difficult. I often left the bag at home, and some shop assistants had already packed my things before I could say anything. After a month or so, I got into the habit of putting the bag and the bottle next to my keys, and now I do it without thinking. The only problem is takeaway food, which nearly always comes in plastic boxes.

I know that one person cannot solve the problem. Even though it is a small thing, I still think it is worth doing. It saves money, because I do not buy bottled water any more. And it can influence other people. My mother now takes her own bags to the market, and two of my friends have started doing the same. If a million people did this, it would make a real difference.`),

part2(21, 'Một lần bạn chờ đợi', 'Describe a time when you had to wait for a long time.', ['where you were', 'what you were waiting for', 'what you did while you were waiting'], 'how you felt when the wait was over',
`queue = xếp hàng, hàng người chờ
be delayed = bị trễ
kill time = giết thời gian
run out of patience = hết kiên nhẫn
it was worth the wait = đáng công chờ`,
`I had been waiting for ... when ... = Tôi đã chờ được ... thì ...
By the time ..., I ... = Đến lúc ..., tôi ...`,
`I would like to tell you about a time when I had to wait at an airport for nearly seven hours. It was in January, just before the New Year holiday.

I was not going anywhere myself. I was there to meet my older sister, who was coming home after two years of studying abroad. Her plane was supposed to land at three in the afternoon, so my parents and I arrived at half past two with some flowers. Then we saw on the screen that the flight had been delayed because of fog.

At first we thought that it would only be an hour. We had some coffee, and I tried to kill time by playing games on my phone, but the battery soon ran out. After that I started to watch people. It was actually quite interesting. I saw families laughing, children running with balloons, and an old couple who held hands and did not say a word. My father fell asleep on his chair, and my mother talked to a woman who was waiting for her son.

By the time my sister came through the door, it was almost ten at night, and the flowers did not look very fresh. I had nearly run out of patience, but when I saw her, I forgot how tired I was. All of us were crying and laughing at the same time. It was definitely worth the wait.`),

part2(22, 'Một điều bạn muốn học', 'Describe something new that you would like to learn.', ['what it is', 'how you would learn it', 'how long you think it would take'], 'why you would like to learn it',
`from scratch = từ con số không
sign up for = đăng ký
step by step = từng bước một
a basic level = trình độ cơ bản
be good for = tốt cho`,
`I have always been interested in ... = Tôi luôn quan tâm tới ...
If I had more time, I would ... = Nếu có nhiều thời gian hơn, tôi sẽ ...`,
`Something that I would really like to learn is how to cook properly. At the moment I can only boil eggs and make instant noodles, so I would be starting almost from scratch.

There are a few ways I could learn. I could sign up for a course, but those are quite expensive in my city. I think the best teacher would be my grandmother, because she is the best cook in our family. She never uses recipes, so I would have to watch her and write everything down. I would also use videos to learn basic skills, such as how to cut vegetables quickly without hurting myself.

I am not sure how long it would take. If I practised twice a week, I could probably reach a basic level in about three months. To cook as well as my grandmother would take me the rest of my life.

I have several reasons for this. First of all, I am going to live on my own when I go to university, and I do not want to eat fast food every day. It is not good for my health, and it costs too much. Secondly, I think cooking for other people is a lovely way to show that you care about them. But the main reason is that my grandmother is getting older. If nobody in the family learns her dishes, they will disappear one day, and that would be very sad.`),

part2(23, 'Một quyết định', 'Describe an important decision that you made.', ['what the decision was', 'when you made it', 'who you talked to before you decided'], 'whether you think it was the right decision',
`make up my mind = quyết định
weigh up = cân nhắc
a turning point = bước ngoặt
regret = hối tiếc
at first = lúc đầu`,
`I had to choose between ... and ... = Tôi phải chọn giữa ... và ...
I am glad that I ... = Tôi mừng là tôi đã ...`,
`An important decision that I made was to leave the school football team. It may sound like a small thing, but it was very hard for me at the time.

It was about a year and a half ago. I had been in the team since I was eleven, and we trained four evenings a week. Then my marks began to fall, especially in English and maths. I had to choose between spending less time on football and having problems with my final exams.

I talked to several people. My parents said that they would support me either way, which was kind but not very helpful. My best friend, who was also in the team, asked me to stay. In the end it was my coach who helped me the most. He told me to write down the good and bad points and to imagine how I would feel a year later. I weighed everything up for about two weeks before I finally made up my mind.

At first I regretted it. I felt lonely in the evenings, and I hated watching the matches from the sidelines. But after a few months my marks improved, and I had more energy. I also started to play football with my neighbours on Sundays, just for fun. So yes, I think it was the right decision. I am glad that I took the time to think about it, because it taught me that I can choose what is important to me.`),

part2(24, 'Một lễ hội hoặc sự kiện', 'Describe a celebration or an event that you enjoyed.', ['what the event was', 'where it took place', 'what people did there'], 'why you enjoyed it',
`take place = diễn ra
traditional clothes = trang phục truyền thống
the atmosphere = không khí
join in = tham gia cùng
set up = dựng lên, bày ra`,
`It takes place every ... = Sự kiện diễn ra mỗi ...
The part I enjoyed most was ... = Phần tôi thích nhất là ...`,
`I would like to describe a food festival that my school organised last December. It takes place every year, but this was the first time that I had helped to organise it.

It was held in the school yard on a Saturday, from early afternoon until nine in the evening. Each class had to set up a small stall and sell food from a different region or country. There was also a stage, where students sang and danced.

Our class chose food from the south of Vietnam. Some of us cooked, some decorated the stall, and I was responsible for the money, which made me quite nervous. Many students wore traditional clothes, and a lot of parents and former students came too. By six o'clock there was such a long queue that we ran out of rice, and two of my friends had to run to the shop.

The part I enjoyed most was the end of the evening. The food was finished, everyone was tired, and then the music teacher started to play a well-known song on the piano. Suddenly hundreds of people joined in. The atmosphere was wonderful. I also enjoyed it because our class became much closer. Before the festival I had hardly spoken to some of my classmates, but after a day of hard work together we were real friends. And we gave all the money to a children's hospital, so it was useful as well.`),

part2(25, 'Một công việc thú vị', 'Describe a job that you think is interesting.', ['what the job is', 'how you know about it', 'what skills people need to do it'], 'whether you would like to do this job yourself',
`look after = chăm sóc
be responsible for = chịu trách nhiệm về
physically demanding = tốn sức
well paid = được trả lương cao
have a lot of patience = rất kiên nhẫn`,
`A person who does this job has to ... = Người làm nghề này phải ...
I am not sure if I would ..., but ... = Tôi không chắc mình có ..., nhưng ...`,
`A job that I find very interesting is being a vet, a doctor for animals. I know quite a lot about it, because my aunt has been a vet for more than fifteen years, and I sometimes help her at her clinic during the holidays.

People often think that she plays with cats and dogs all day, but it is much more than that. She does operations, she gives advice to farmers, and sometimes she has to drive to a village in the middle of the night because a cow is having problems.

You need many different skills to do this job. Of course, you need a good knowledge of biology and medicine, and the course at university takes about five years. You also need a lot of patience, because an animal cannot tell you where it hurts. What surprised me is that you have to be good with people, too. My aunt spends a lot of time calming down worried owners. And it can be physically demanding, especially if you work with large animals.

Would I like to do it myself? I have thought about it many times. I love animals, and I would enjoy solving a new problem every day. On the other hand, I find it very hard to see an animal in pain. I am not sure if I would be strong enough, but I would like to spend a few more weeks at the clinic before I decide.`),

part3(26, 'Giúp đỡ người khác', ['Why do some people help strangers while others do not?', 'Do people in cities help each other less than people in villages?', 'Should children be taught to help others at school?', 'Should people be paid for doing community work?'],
`a sense of community = tinh thần cộng đồng
be in a hurry = đang vội
set an example = làm gương
volunteer = tình nguyện viên, làm tình nguyện
expect something in return = mong được đáp lại`,
`Generally speaking, ... = Nói chung, ...
On the other hand, ... = Mặt khác, ...`,
['I think it depends on how people were brought up. If parents help their neighbours, their children will probably do the same. Another reason is time. Many people would like to help, but they are in a hurry or they are afraid that it might be a trick.',
'Generally speaking, yes. In a village everybody knows each other, so there is a strong sense of community. In a big city you might not even know the person next door. On the other hand, when there is a serious problem, such as a flood, people in cities often help in large numbers.',
'Definitely, but not only by reading about it in a book. It would be better if they did something practical, like visiting old people or cleaning a park. Teachers can also set an example, because children copy what adults do.',
'In my view, most community work should be free, since the whole idea is that you do not expect something in return. However, if somebody works many hours every week, it seems fair to pay for their transport and food at least.']),

part3(27, 'Thành phố và không gian công cộng', ['Why are parks important in a city?', 'What makes a city a pleasant place to live?', 'Why do many young people move from the countryside to cities?', 'How do you think cities will change in the next twenty years?'],
`green space = không gian xanh
public transport = giao thông công cộng
the cost of living = chi phí sinh hoạt
air pollution = ô nhiễm không khí
overcrowded = quá đông đúc`,
`One of the main reasons is ... = Một trong những lý do chính là ...
Cities are likely to ... = Các thành phố có khả năng sẽ ...`,
['Parks give people a place to relax and exercise without paying. This is especially important for families who live in small flats. Trees also make the air cooler and cleaner, so a park is good even for people who never visit it.',
'I would say that good public transport is the most important thing, because it saves time and reduces air pollution. Safety matters a lot as well. A city can have beautiful buildings, but if people are afraid to go out at night, they will not enjoy living there.',
'One of the main reasons is work. There are more jobs in cities, and they are often better paid. Education is another reason, since most universities are there. Some young people also want more freedom, although they may be surprised by the high cost of living.',
'Cities are likely to become larger, and I hope they will also become greener. There may be more electric buses and fewer private cars in the centre. If governments do not plan carefully, though, many places could become overcrowded and very expensive.']),

part3(28, 'Du lịch', ['Why do people like to travel?', 'What problems can tourism cause for local people?', 'Is it better to travel alone or in a group?', 'Do you think people will travel more or less in the future?'],
`explore = khám phá
local culture = văn hóa địa phương
create jobs = tạo việc làm
have a bad effect on = có ảnh hưởng xấu tới
broaden your horizons = mở rộng tầm hiểu biết`,
`It has both advantages and disadvantages. = Nó có cả ưu điểm và nhược điểm.
Compared with ..., ... = So với ..., ...`,
['Most people want a break from their daily routine. A new place gives them different food, different views and new experiences. For some, it is also a way to broaden their horizons, because they can see how other people live.',
'It has both advantages and disadvantages. It creates jobs, but prices often go up, so local people cannot afford to live in the centre any more. Tourists can also leave a lot of rubbish. In some small towns, the visitors have had a bad effect on the environment.',
'I suppose it depends on your personality. Compared with a group tour, travelling alone gives you more freedom, and you are more likely to talk to local people. A group is safer and often cheaper, so it might be better for somebody who has never been abroad.',
'I think they will travel more, because flights are easier to book and more people have money for holidays. However, they may choose places closer to home, since many people are worried about climate change.']),

part3(29, 'Đồ vật và tiêu dùng', ['Why do people keep old things that they no longer use?', 'Do people today buy more than they need?', 'How does advertising influence what people buy?', 'Is it better to repair something or to buy a new one?'],
`sentimental value = giá trị tình cảm
throw away = vứt đi
persuade = thuyết phục
last a long time = dùng được lâu
be out of fashion = lỗi thời`,
`There is no doubt that ... = Không nghi ngờ gì là ...
In many cases, ... = Trong nhiều trường hợp, ...`,
['In many cases, the things have sentimental value. An old toy or a letter reminds people of their childhood or of somebody they love. Other people simply think that they might need the thing one day, although that day never comes.',
'Yes, I think so, at least in cities. Clothes are a good example. They are so cheap that people buy them, wear them once or twice and then throw them away. My grandparents had far fewer things, but they took better care of them.',
'There is no doubt that it has a strong influence. Advertisements do not only describe a product. They persuade us that we will be happier or more attractive if we buy it. This works especially well with teenagers, who worry about what their friends think.',
'It is usually better for the environment to repair things. The problem is the price. Sometimes repairing a phone costs almost as much as a new one. If companies made products that lasted longer and were easier to repair, people would not have to choose.']),

part3(30, 'Phim, sách và giải trí', ['Why do some people prefer films to books?', 'Can people learn about history from films?', 'Do you think fewer young people read books these days?', 'Will cinemas still exist in fifty years?'],
`use your imagination = dùng trí tưởng tượng
be accurate = chính xác
a special effect = kỹ xảo
the big screen = màn ảnh rộng
short attention span = khả năng tập trung ngắn`,
`This may be because ... = Điều này có thể là vì ...
It is true that ..., but ... = Đúng là ..., nhưng ...`,
['A film is quicker and easier. You can enjoy a whole story in two hours, and you do not need to concentrate as hard as when you read. Films are also something you can share with friends, while reading is usually something you do alone.',
'They can, but only to some extent. A good film can make people interested in a period of history, and it shows how people dressed and lived. However, films are not always accurate, because the director wants to tell an exciting story. It is better to check the facts afterwards.',
'It is true that they buy fewer printed books, but I am not sure that they read less. They read articles, stories and messages on their phones all day. What has changed, perhaps, is that they have a shorter attention span, so a long novel seems difficult.',
'I hope so. Watching at home is cheaper and more comfortable, and this may be why some cinemas have closed. But people still like going out together, and the big screen makes special effects much more exciting. There will probably be fewer cinemas, and they may be more expensive.']),

part3(31, 'Công nghệ', ['How has technology changed the way people communicate?', 'Do older people find it harder to use new technology?', 'What are the disadvantages of relying on technology?', 'Could computers replace teachers one day?'],
`face to face = trực tiếp, mặt đối mặt
keep up with = theo kịp
personal data = dữ liệu cá nhân
artificial intelligence = trí tuệ nhân tạo
lose the ability to = mất khả năng`,
`The biggest change is that ... = Thay đổi lớn nhất là ...
I doubt that ... = Tôi không tin rằng ...`,
['The biggest change is that distance no longer matters. You can see the face of a friend on the other side of the world for free. On the other hand, people sometimes sit in the same room and look at their phones, so they may talk less face to face.',
'Many of them do, because they did not grow up with it. My grandparents were afraid of pressing the wrong button. But I do not think that it is only about age. If somebody shows them slowly and patiently, most older people can learn what they need.',
'One disadvantage is that we lose the ability to do simple things ourselves, like finding our way without a map on the phone. Another problem is security. Companies have a lot of our personal data, and it can be stolen.',
'I doubt that they could replace teachers completely. Artificial intelligence can explain a rule or correct an exercise very quickly. But a teacher notices when a student is sad or bored, and can encourage them. In my opinion, the two should work together.']),

part3(32, 'Môi trường', ['What are the main environmental problems in your country?', 'Who should be responsible for protecting the environment, governments or individuals?', 'Why do some people not care about the environment?', 'How can schools teach children to protect nature?'],
`exhaust fumes = khói xe
pass a law = thông qua luật
take responsibility for = chịu trách nhiệm về
in the long term = về lâu dài
raise awareness = nâng cao nhận thức`,
`Both ... and ... have a part to play. = Cả ... và ... đều có vai trò.
Unless ..., ... = Trừ khi ..., ...`,
['Air pollution is probably the most serious one, especially in the big cities, where there are millions of motorbikes. Plastic waste is another problem. You can see it in rivers and on beaches, and it is harmful to fish and birds.',
'Both governments and individuals have a part to play. A government can pass laws and build better public transport, which one person cannot do. But laws do not work unless ordinary people take responsibility for their own rubbish and energy use.',
'I think that some people do not see the effects directly. If the air in your town is clean, climate change sounds far away. Others are simply too busy earning money for their families, and they cannot think about problems in the long term.',
'Lessons in the classroom can raise awareness, but children remember more when they do something. For example, they could plant trees or grow vegetables in the school garden. If they have looked after a plant themselves, they are more likely to respect nature later.']),

part3(33, 'Thời gian và sự kiên nhẫn', ['Are people less patient today than in the past?', 'In what jobs is patience especially important?', 'Why do some people always arrive late?', 'Does modern life give people more free time or less?'],
`instant = ngay lập tức
be used to = quen với
lose your temper = mất bình tĩnh, nổi nóng
manage your time = quản lý thời gian
household chores = việc nhà`,
`These days, people expect ... = Ngày nay, mọi người mong ...
It might seem that ..., but in fact ... = Có vẻ như ..., nhưng thật ra ...`,
['I believe they are. These days, people expect everything to be instant. If a page takes ten seconds to open, they get annoyed. In the past, people waited a week for a letter, and it was completely normal.',
'Teaching is a good example, particularly with young children, who need to hear the same thing many times. Nurses and people who work in customer service also need a lot of patience. If they lose their temper, the situation only gets worse.',
'Some of them are not good at managing their time. They think that a journey will take twenty minutes when it really takes forty. For others it is a question of culture or habit. In some places, arriving ten minutes late is not considered rude.',
'It might seem that we have more, because machines do many of our household chores. But in fact a lot of people feel busier than ever. They answer work messages in the evening, and they spend hours on their phones, so their free time disappears before they notice.']),

part3(34, 'Học tập suốt đời', ['Is it easier to learn new things when you are young?', 'Should schools teach practical skills such as cooking?', 'Is it better to learn from a teacher or on your own?', 'Why do some adults go back to studying?'],
`lifelong learning = học tập suốt đời
self-discipline = tính tự giác
change careers = đổi nghề
get feedback = nhận góp ý
have a clear goal = có mục tiêu rõ ràng`,
`In some ways ..., but in other ways ... = Ở vài mặt ..., nhưng ở mặt khác ...
It would be useful if ... = Sẽ có ích nếu ...`,
['In some ways it is. Children are not afraid of making mistakes, and they can copy the sounds of a language very well. But in other ways adults have an advantage. They have more experience and usually a clear goal, so they work harder.',
'Yes, I think it would be useful if every student learned a few basic skills, such as cooking and looking after money. Some people say that parents should teach these things, but not all parents have the time. One lesson a week would be enough.',
'For most people a teacher is better at the beginning, because they can get feedback and avoid bad habits. Learning on your own is cheaper and you can choose your own speed, but it needs a lot of self-discipline. Many people stop after a few weeks.',
'Often they want to change careers or get a better job. Technology changes so fast that something you learned twenty years ago may not be useful now. There are also people who study only for pleasure, for example after they have retired.']),

part3(35, 'Quyết định và lựa chọn', ['What important decisions do young people have to make?', 'Should parents make decisions for their teenage children?', 'Is it better to make decisions quickly or slowly?', 'Why do some people find it difficult to choose?'],
`take advice from = nghe lời khuyên của
a long-term effect = ảnh hưởng lâu dài
learn from your mistakes = học từ lỗi của mình
have too many options = có quá nhiều lựa chọn
be afraid of = sợ`,
`It depends on how important ... is. = Tùy ... quan trọng tới mức nào.
Rather than ..., they should ... = Thay vì ..., họ nên ...`,
['The biggest one is probably what to study after school, because it affects their future job. They also have to decide where to live and which friends to spend time with. These choices can have a long-term effect, even if they do not realise it at the time.',
'I do not think so, except when there is real danger. Rather than deciding for them, parents should ask questions and give advice. Teenagers need to practise making choices, and sometimes they learn more from their mistakes than from success.',
'It depends on how important the decision is. It is silly to spend an hour choosing a meal. But if you want to buy a house or change your job, you should take your time and talk to people you trust.',
'One reason is that we often have too many options. If there are two kinds of rice, it is easy, but with thirty kinds you worry about choosing the wrong one. Some people are also afraid of what others will think of their choice.']),

part3(36, 'Truyền thống và lễ hội', ['Why are festivals important to a country?', 'Are traditional festivals becoming less popular with young people?', 'Do people spend too much money on celebrations?', 'How can a country protect its traditions?'],
`bring people together = gắn kết mọi người
be passed down = được truyền lại
national identity = bản sắc dân tộc
commercial = nặng tính buôn bán
keep a tradition alive = giữ cho truyền thống còn sống`,
`They play an important role in ... = Chúng đóng vai trò quan trọng trong ...
There is a risk that ... = Có nguy cơ là ...`,
['They play an important role in bringing people together. Families meet, neighbours talk to each other, and everyone has a break from work. Festivals are also part of our national identity, because the stories and customs have been passed down for hundreds of years.',
'Some of them are. Young people often prefer concerts or parties, and they may not know what an old ceremony means. However, big celebrations such as the New Year are still very popular, perhaps because they include good food and a holiday.',
'In my opinion, many people do. They feel that they have to buy expensive presents or invite hundreds of guests to a wedding, even if they need to borrow money. There is a risk that a celebration becomes commercial and people forget its real meaning.',
'Schools can teach children traditional songs and crafts, and the government can support small festivals with money. But the most important thing is that families keep the traditions alive at home. If children enjoy them, they will continue them when they grow up.']),

part3(37, 'Việc làm', ['What makes a job a good job?', 'Is a high salary more important than free time?', 'How has the way people work changed in recent years?', 'What jobs might disappear in the future?'],
`work-life balance = cân bằng công việc và cuộc sống
work from home = làm việc ở nhà
be replaced by = bị thay thế bởi
job security = sự ổn định của công việc
flexible hours = giờ làm linh hoạt`,
`For some people ..., while for others ... = Với một số người ..., còn với người khác ...
It is hard to say, but ... = Khó nói chắc, nhưng ...`,
['For some people it is the salary, while for others it is interesting work. I think that good colleagues and a fair manager are just as important, because you see them every day. Job security also matters, especially when you have a family.',
'It depends on your situation. Somebody who has debts or young children may need the money. But once people have enough for a comfortable life, I think a good work-life balance is more valuable. You can earn more money, but you cannot get your time back.',
'The biggest change is that many people can now work from home, at least part of the week. They have more flexible hours, and they do not waste time in traffic. On the other hand, some feel lonely, and it is harder to stop working in the evening.',
'It is hard to say, but simple jobs that follow the same steps every day will probably go first. For example, many shops already use machines instead of cashiers. Jobs that need care or creativity, such as nursing, are less likely to be replaced by machines.']),
];
