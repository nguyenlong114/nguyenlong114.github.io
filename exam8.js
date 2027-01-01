// Writing Task 2: w15-w26. Đề và bài mẫu đều tự soạn theo các dạng câu hỏi quen thuộc.
const lines = (s) => s.trim().split('\n').map((l) => `> ${l.trim()}`).join('\n');
// outline: mỗi dòng "Đoạn|Viết gì", phrases: "tiếng Anh = tiếng Việt"
const TYPES = {
  agree: ['Đồng ý hay không', 'Dạng *To what extent do you agree or disagree*: chọn một phía, hoặc đồng ý một phần. Nói rõ ý bạn ở mở bài, giữ nguyên đến kết bài.'],
  discuss: ['Bàn hai quan điểm', 'Dạng *Discuss both views and give your own opinion*: bàn *cả hai* phía, rồi nói rõ bạn nghiêng về phía nào. Thiếu một phần là mất điểm.'],
  weigh: ['Lợi nhiều hay hại nhiều', 'Dạng *outweigh* hoặc *positive or negative*: phải *cân hai bên* và nói rõ bên nào nặng hơn, không chỉ kể ra.'],
  both: ['Lợi ích và bất lợi', 'Dạng *Discuss the advantages and disadvantages*: mỗi bên một đoạn, dài gần bằng nhau. Đề không hỏi ý kiến, nên chỉ cần tóm lại ở kết bài.'],
  solve: ['Vấn đề và giải pháp', 'Dạng *causes/problems and solutions*: mỗi giải pháp nên *ứng với* một nguyên nhân hoặc vấn đề bạn đã nêu.'],
  two: ['Hai câu hỏi', 'Dạng *hai câu hỏi*: mỗi câu hỏi một đoạn thân bài. Trả lời ngắn cả hai câu ngay ở mở bài.'],
};
const task2 = (n, type, t, topic, question, outline, phrases, trap, sample) => ({ id: `w${n}`, k: 'W', part: 2, t: `Task 2: ${TYPES[type][0]}, ${t}`, limit: 40, min: 250,
  task: `You should spend about 40 minutes on this task.\n\n${topic}\n\n${question}\n\nGive reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
  tip: `\n${TYPES[type][1]}\n# Dàn ý\n|Đoạn|Viết gì\n${outline.trim()}\n# Cụm từ dùng được\n${lines(phrases)}\n! ${trap}\nBài mẫu là một cách trả lời, không phải đáp án duy nhất. Bạn có thể chọn ý khác, kể cả ý ngược lại.`, sample });
const AGREE = 'To what extent do you agree or disagree?', DISCUSS = 'Discuss both these views and give your own opinion.';

export default [
task2(15, 'agree', 'bài tập về nhà', 'Primary schools should stop giving homework to children under the age of eleven.', AGREE,
`|Mở bài|Đồng ý phần lớn, nhưng nên giữ việc đọc sách
|Thân bài 1|Trẻ nhỏ cần nghỉ và chơi sau giờ học
|Thân bài 2|Bài tập tạo bất công: không phải phụ huynh nào cũng giúp được
|Thân bài 3|Ngoại lệ: đọc sách ở nhà vẫn có ích
|Kết bài|Bỏ bài tập viết, giữ đọc sách`,
`I largely agree that = Tôi phần lớn đồng ý rằng
have little energy left = không còn nhiều sức
put pressure on = gây áp lực lên
a reasonable exception = một ngoại lệ hợp lý`,
'Đồng ý một phần vẫn phải rõ: đồng ý phần nào, không đồng ý phần nào.',
`Many primary schools expect even very young pupils to continue working after they get home. I largely agree that this practice should end, although I believe that reading for pleasure is a reasonable exception.

The main reason is that young children need time to rest and play. After six or seven hours at school, a child of eight has little energy left, so an extra page of sums is usually done slowly and without much thought. Time spent outdoors or with friends is not wasted, because it helps children to stay healthy and to learn how to share, solve arguments and make decisions. If evenings are filled with worksheets, these chances are lost.

Homework can also be unfair. Some parents have the time and knowledge to explain a difficult exercise, while others work at night or did not finish school themselves. As a result, the pupils who already have the most support gain even more from homework, and those who need help fall further behind. It may also put pressure on families, since tired parents and tired children often end up arguing about unfinished tasks.

However, I do not think that all learning at home should disappear. Reading a story for fifteen minutes before bed is enjoyable, improves vocabulary and does not require a parent who is good at mathematics. Children who do this regularly tend to find other subjects easier as well, because every subject depends on reading. Schools could lend books to families who have few of their own.

In conclusion, I believe that written homework does more harm than good at this age and should be removed. Encouraging children to read at home is a better way to support their progress without taking away their free time.`),

task2(16, 'agree', 'cấm ô tô ở trung tâm', 'Private cars should be banned from the centres of large cities.', AGREE,
`|Mở bài|Đồng ý, với điều kiện có phương tiện công cộng tốt trước
|Thân bài 1|Không khí sạch hơn, đường an toàn hơn
|Thân bài 2|Cửa hàng không nhất thiết mất khách
|Thân bài 3|Điều kiện: xe buýt, tàu, và ngoại lệ cho người khuyết tật
|Kết bài|Nên cấm từng bước`,
`provided that = với điều kiện là
It is often argued that = Nhiều người cho rằng
a gradual approach = cách làm từng bước
rely on = phụ thuộc vào`,
'Nêu ý phản đối rồi trả lời nó sẽ làm bài thuyết phục hơn, nhưng đừng để phần phản đối dài hơn phần của bạn.',
`Traffic is one of the most visible problems in large cities, and some people believe that private cars should no longer be allowed in central areas. I agree with this idea, provided that good public transport is available first.

The strongest argument is that a ban would make city centres healthier and safer. Cars produce harmful gases and noise, and these are worst in narrow streets where thousands of vehicles move slowly all day. If they were removed, people who live and work there would breathe cleaner air. Streets would also be less dangerous, so children and older people could walk or cycle without fear.

It is often argued that shops would lose customers. I understand this concern, but I am not convinced by it. A street without traffic is a more pleasant place to spend an afternoon, and people who walk past a shop window are more likely to stop than those who drive past it. In my own city, one road beside the lake is closed to vehicles at weekends, and the cafés there are always full.

Nevertheless, a ban would be unfair if it were introduced overnight. Many workers rely on their cars because buses in their area are slow or stop early in the evening. Governments should therefore improve bus and train services and build car parks at the edge of the city before the new rule begins. There should also be exceptions for disabled people, ambulances and delivery vans.

In conclusion, I believe that city centres would be better places without private cars. A gradual approach, which gives people a real alternative before taking away the old one, would bring these benefits without making daily life harder for those who have the least choice.`),

task2(17, 'agree', 'thuế đồ ăn không tốt', 'The best way to improve public health is to make unhealthy food and drinks more expensive.', AGREE,
`|Mở bài|Không đồng ý đây là cách *tốt nhất*, dù nó có ích
|Thân bài 1|Giá cao có tác dụng một phần
|Thân bài 2|Nhưng người nghèo chịu thiệt nhất
|Thân bài 3|Cách tốt hơn: đồ ăn tốt rẻ hơn, dạy nấu ăn, chỗ vận động
|Kết bài|Thuế chỉ nên là một phần`,
`have a limited effect = có tác dụng hạn chế
people on low incomes = người thu nhập thấp
deal with the cause = giải quyết nguyên nhân
on its own = chỉ một mình nó`,
'Chú ý chữ "the best way" trong đề. Bạn có thể nói cách này có ích, nhưng không phải tốt nhất.',
`Health problems linked to poor diet are growing in many countries, and raising the price of unhealthy products is often suggested as the answer. Although I accept that this can help, I disagree that it is the best solution.

Higher prices do influence what people buy. When a bottle of sweet drink costs much more than water, some customers, especially teenagers with little money, will choose water. The extra tax can also be used to pay for hospitals. For these reasons, I do not think that the idea should be rejected completely.

However, the measure has serious weaknesses. It affects people on low incomes far more than the rich, who will simply pay the new price. In addition, many families buy fast food not because they prefer it but because it is quick and filling after a long day at work. If the price rises while fresh vegetables remain expensive, these families will have less money and their diet will not improve.

A better approach would deal with the causes of unhealthy habits. Governments could make fruit and vegetables cheaper, for example by supporting local farmers and markets. Schools could teach every pupil to cook a few simple meals, which is a skill that lasts for life. Moreover, health does not depend on food alone. Safe parks and free sports grounds would encourage people of all ages to exercise, and this would bring benefits that no food tax can offer.

In conclusion, making unhealthy food more expensive may have a limited effect, but it is not the best way to improve public health on its own. Helping people to eat well and stay active is likely to be both fairer and more successful in the long term.`),

task2(18, 'discuss', 'chọn ngành học', 'Some people think that students should choose a university subject that they enjoy. Others believe that they should choose one that leads to a well-paid job.', DISCUSS,
`|Mở bài|Nêu hai phía và ý bạn: nên thích trước, rồi xem việc làm
|Thân bài 1|Vì sao nên chọn ngành lương cao
|Thân bài 2|Vì sao nên chọn ngành mình thích
|Thân bài 3|Ý bạn: chọn trong các ngành mình thích, rồi tìm hiểu việc làm
|Kết bài|Nhắc lại ý chính`,
`financial security = ổn định tài chính
pay back a loan = trả nợ vay
be motivated to = có động lực để
strike a balance between = cân bằng giữa`,
'Đừng để ý kiến của bạn chỉ xuất hiện ở kết bài. Giám khảo cần thấy nó từ đầu.',
`Choosing what to study at university is a difficult decision for many young people. While some argue that a future salary should come first, others say that interest in the subject matters more. In my opinion, enjoyment should be the starting point, but students should also find out what work their degree can lead to.

There are practical reasons for choosing a subject with good job prospects. University is expensive, and many students have to pay back a loan after they graduate. A degree in a field such as nursing or computer science makes it easier to find stable work and to support a family. In countries where parents depend on their children in old age, financial security is not a selfish goal but a duty.

On the other hand, students who like their subject are more likely to do well. A degree takes three or four years, and it is hard to work late at night on something that seems boring. Those who are interested read more, ask more questions and are motivated to continue when the course becomes difficult. Furthermore, the job market changes quickly. A subject that promises a high salary today may not do so in ten years, whereas a person who enjoys learning can adapt.

I believe that the two views can be combined. Most people are interested in more than one thing, so they can make a list of subjects that they enjoy and then compare the jobs connected with each of them. A student who loves drawing, for example, might choose architecture or design.

In conclusion, a good salary is important, but it is difficult to succeed in a field that one dislikes. Students should therefore begin with their interests and use information about jobs to make the final choice.`),

task2(19, 'discuss', 'trải nghiệm hay đồ vật', 'Some people prefer to spend their money on experiences such as travel and concerts. Others think it is better to buy things that they can keep.', DISCUSS,
`|Mở bài|Nêu hai phía và ý bạn: trải nghiệm đáng giá hơn khi đã đủ đồ cần thiết
|Thân bài 1|Vì sao mua đồ vật: dùng lâu, có thể bán lại
|Thân bài 2|Vì sao chọn trải nghiệm: kỷ niệm, học được điều mới
|Kết bài|Đủ đồ cơ bản trước, rồi ưu tiên trải nghiệm`,
`last for years = dùng được nhiều năm
get used to = quen với
bring people closer = làm mọi người gần nhau hơn
once basic needs have been met = khi nhu cầu cơ bản đã đủ`,
'Mỗi lý do cần một ví dụ cụ thể. "Travel is good" chưa phải là giải thích.',
`When people have some money left at the end of the month, they have to decide how to use it. Some choose to buy objects, while others pay for experiences. I believe that experiences are usually worth more, as long as basic needs have already been met.

Those who prefer to buy things point out that objects last. A good laptop or a motorbike can be used every day for years, and it may help its owner to study or earn money. Some items can even be sold later if the family needs cash. By contrast, a concert is over in two hours, and nothing remains except a ticket and a few photographs. For people with a low income, it is understandable that a washing machine seems a wiser choice than a weekend at the beach.

However, there are good reasons for spending money on experiences. First, people quickly get used to new possessions. A new phone is exciting for a few weeks, and then it becomes an ordinary object, whereas the memory of a special trip often becomes more valuable with time. Second, experiences teach us things. Someone who travels to another region tries new food, meets people with different customs and learns to solve unexpected problems. Finally, most experiences are shared. A family holiday or a football match brings people closer in a way that a new pair of shoes cannot.

In my view, the order matters. People should first make sure that they have what they need for daily life and work. After that, buying more and more objects adds little to their happiness, and the money is better spent on activities.

In conclusion, although useful possessions have clear value, I think that experiences give people more in the long run, because they bring knowledge, memories and stronger relationships.`),

task2(20, 'weigh', 'làm việc ở nhà', 'In many countries, more and more people work from home instead of travelling to an office every day.', 'Do the advantages of this trend outweigh the disadvantages?',
`|Mở bài|Nêu xu hướng. Ý bạn: lợi nhiều hơn hại
|Thân bài 1|Bất lợi: cô đơn, khó tách việc và đời sống
|Thân bài 2|Lợi ích: tiết kiệm giờ đi lại, chọn được nơi ở, giảm kẹt xe
|Thân bài 3|Vì sao lợi nặng hơn: bất lợi có thể khắc phục
|Kết bài|Chốt lại`,
`the benefits clearly outweigh the drawbacks = lợi ích rõ ràng nhiều hơn bất lợi
commute = đi lại hằng ngày để làm việc
feel isolated = thấy cô lập
can be reduced by = có thể giảm bằng cách`,
'Phải *giải thích vì sao* một bên nặng hơn. Chỉ viết "advantages outweigh" mà không có lý do là chưa đủ.',
`Thanks to fast internet connections, a large number of employees no longer need to go to an office every day. Although this change has some negative effects, I believe that its advantages are greater.

Working from home can certainly cause difficulties. Some people feel isolated, because they miss the short conversations that take place in an office, and new employees may find it harder to learn from their colleagues. It can also be difficult to stop working when the computer is always in the next room. As a result, some workers answer messages late at night and never feel completely free.

On the other hand, the benefits are significant. The most obvious one is time. A person who spends two hours a day on a bus saves ten hours a week, which can be used for sleep, exercise or family. Workers also have more choice about where to live, so a young couple can rent a larger home in a small town instead of an expensive room in the capital. Society benefits too, since fewer journeys mean less traffic and cleaner air for everyone.

In my opinion, the advantages outweigh the disadvantages because most of the problems can be solved. Loneliness can be reduced by asking staff to meet in the office once or twice a week, and companies can agree not to send messages after a certain hour. The time lost in traffic, however, can never be given back to people who have to travel every day.

In conclusion, working from home may harm social contact and make it harder to relax, but these effects can be controlled with sensible rules. Since it gives people more time and freedom and also reduces pollution, I consider it to be a positive trend overall.`),

task2(21, 'weigh', 'mua sắm trên mạng', 'Many people now buy most of the things they need online rather than in local shops.', 'Is this a positive or a negative development?',
`|Mở bài|Nêu xu hướng. Ý bạn: tốt cho người mua, nhưng hại cho cộng đồng nhiều hơn
|Thân bài 1|Mặt tốt: tiện, rẻ, nhiều lựa chọn
|Thân bài 2|Mặt xấu 1: cửa hàng nhỏ đóng cửa, mất việc
|Thân bài 3|Mặt xấu 2: rác bao bì, mua thứ không cần
|Kết bài|Chốt lại: phần lớn là tiêu cực`,
`compare prices in seconds = so sánh giá trong vài giây
be forced to close = buộc phải đóng cửa
encourage people to buy more than they need = khiến người ta mua nhiều hơn cần thiết
a mainly negative development = một thay đổi phần lớn là tiêu cực`,
'Đề hỏi "positive or negative", nên phải chọn. Viết "it has both sides" rồi dừng là chưa trả lời.',
`Shopping has changed a great deal in recent years, and many people now order almost everything on their phones. While this is convenient for individual customers, I think that it is a mainly negative development for society.

It is easy to understand why online shopping is popular. Customers can compare prices in seconds, read the opinions of other buyers and order at any time of day. This is particularly useful for people who live far from a city or who find it difficult to leave home. Products are also often cheaper, because online companies do not have to pay for a building in the town centre.

However, these low prices have a hidden cost. When customers move online, small local shops lose income and some are forced to close. Their owners and staff lose their jobs, and streets that used to be busy become empty. This matters because local shops are more than places to buy things. Older people, for example, often know the shopkeeper by name and depend on that daily conversation.

Online shopping is also bad for the environment and for people's habits. Each small order arrives in its own box, often with a lot of plastic inside, and this packaging is usually thrown away at once. In addition, websites are designed to encourage people to buy more than they need. With a single click and free delivery, it is very easy to order clothes that are worn once or never worn at all.

In conclusion, buying online saves time and money, but it weakens local communities and creates a large amount of waste. For this reason, I see it as a negative trend on the whole, and I would encourage people to use local shops whenever they can.`),

task2(22, 'both', 'nghỉ một năm trước đại học', 'In some countries, young people are encouraged to work or travel for a year between finishing school and starting university.', 'Discuss the advantages and disadvantages for young people who decide to do this.',
`|Mở bài|Viết lại đề, báo trước có cả hai mặt
|Thân bài 1|Lợi ích: trưởng thành hơn, biết mình thích gì, có tiền
|Thân bài 2|Bất lợi: mất thói quen học, tốn tiền, chậm hơn bạn bè
|Kết bài|Tóm lại: tốt khi có kế hoạch rõ`,
`take a year off = nghỉ một năm
become more independent = tự lập hơn
lose the habit of studying = mất thói quen học
depend largely on = phụ thuộc phần lớn vào`,
'Đề hỏi lợi và hại *cho người trẻ*. Đừng viết về lợi ích cho công ty hay đất nước.',
`After leaving school, some young people spend a year working or travelling before they begin their university course. This choice can bring important benefits, but it also involves certain risks.

One clear advantage is that a year away from study helps young people to become more independent. Those who travel have to plan their journeys, manage their money and deal with problems without their parents. Those who work learn to arrive on time, follow instructions and cooperate with people of different ages. These skills are rarely taught at school, yet they are useful both at university and later in life. A year off also gives students time to think about their future. Someone who works in a hospital for several months, for instance, may discover that a career in medicine is not suitable, and this is far better than finding out after two years of a degree. Finally, a job allows them to save some money for their studies.

There are, however, some disadvantages. The first is that students may lose the habit of studying. After a year without reading or writing essays, they can find it hard to concentrate, particularly in subjects such as mathematics that need regular practice. Some of them enjoy earning a salary so much that they never start their course at all. Cost is another problem, since travelling abroad is expensive and not every family can pay for it. Students may also feel left behind when they return and see that their school friends are already in their second year.

In conclusion, a year between school and university can make young people more mature and more certain about their plans, but it may also interrupt their education and use up their savings. Whether it is successful depends largely on how carefully the year has been planned.`),

task2(23, 'solve', 'rác thải sinh hoạt', 'The amount of rubbish that households produce is increasing in many cities.', 'What are the causes of this problem, and what can be done to solve it?',
`|Mở bài|Nêu vấn đề, báo trước nguyên nhân và giải pháp
|Thân bài 1|Nguyên nhân: đồ dùng một lần, đồ rẻ không bền
|Thân bài 2|Giải pháp ứng với từng nguyên nhân: tính tiền túi và hộp, sửa đồ, phân loại rác
|Kết bài|Cả công ty, chính quyền và người dân cùng làm`,
`single-use packaging = bao bì dùng một lần
throw away = vứt đi
charge a small fee = thu một khoản phí nhỏ
take responsibility for = chịu trách nhiệm về`,
'Giải pháp kiểu "people should be aware" quá chung. Hãy nói *ai* làm *gì*.',
`Cities around the world are finding it more and more difficult to deal with the rubbish that homes produce. There are several reasons for this increase, but there are also practical steps that governments, companies and residents can take.

The main cause is the way products are now sold and used. Busy people often buy meals and drinks to take away, and each of these comes in a plastic box or cup that is used for only a few minutes. Supermarkets also wrap fruit and vegetables in plastic, even though this is often unnecessary. A second cause is that many goods are cheap but do not last. When a fan or a pair of headphones breaks, buying a new one usually costs less than repairing the old one, so it is thrown away.

To reduce packaging, governments could charge a small fee for every plastic bag and disposable cup. Even a low price makes people think twice, and many would begin to carry their own bags and bottles. Companies should also take responsibility for what they sell. If they had to pay for collecting their empty packaging, they would soon find ways to use less of it.

The problem of goods that break quickly needs a different solution. Producers could be required to offer a longer guarantee and to sell spare parts, which would make repairs cheaper. At the same time, city councils could open repair centres and provide separate bins for paper, glass and food waste in every street, so that less rubbish is burned or buried.

In conclusion, household waste is growing because of single-use packaging and products that are not made to last. Small charges, stricter rules for producers and better recycling services would together make a real difference.`),

task2(24, 'solve', 'người trẻ rời nông thôn', 'In many countries, large numbers of young people are leaving the countryside to live in cities.', 'What problems does this cause in rural areas, and how could these problems be solved?',
`|Mở bài|Nêu xu hướng, báo trước vấn đề và giải pháp
|Thân bài 1|Vấn đề: thiếu người làm, người già sống một mình, trường đóng cửa
|Thân bài 2|Giải pháp: việc làm và internet, hỗ trợ nông dân trẻ, dịch vụ cho người già
|Kết bài|Làm cho nông thôn đáng sống`,
`a shortage of workers = thiếu lao động
be left behind = bị bỏ lại
set up a business = mở doanh nghiệp
give young people a reason to stay = cho người trẻ lý do để ở lại`,
'Đề hỏi vấn đề *ở nông thôn*. Viết về kẹt xe hay giá nhà ở thành phố là lạc đề.',
`It has become common for young people to move from villages to large cities in order to study or find work. This movement creates serious difficulties for the places they leave, but these could be reduced if life in the countryside offered more opportunities.

The most immediate problem is a shortage of workers. Farming is physically hard, and when young adults leave, older people have to continue working in the fields or give up their land. A second problem is that elderly parents are often left behind. They may live alone, far from a hospital, with nobody to help them if they become ill. Finally, as the number of families falls, village schools and shops have too few customers and begin to close. This makes the area even less attractive, so more people decide to go.

The best solution is to give young people a reason to stay. Many of them leave only because there are no suitable jobs nearby. If governments provided fast internet and low-cost loans, young people could work online or set up small businesses, such as guest houses for tourists or companies that sell local food. Support for modern farming would also help, because machines make the work less tiring and more profitable.

Those who remain need better services as well. Local authorities could send a doctor or nurse to each village on a regular day and organise transport to the nearest town. Small schools in neighbouring villages could share teachers instead of closing. These measures would cost money, but they would cost less than building new homes and roads for millions of people in the cities.

In conclusion, when young people leave rural areas, farms lose workers, older people lose support and local services disappear. Creating jobs and improving basic services would encourage more of them to build their future at home.`),

task2(25, 'two', 'ít thời gian cho gia đình', 'Many people today spend less time with their families than people did in the past.', 'Why is this happening? What effects does it have on family members?',
`|Mở bài|Nêu vấn đề, trả lời ngắn cả hai câu
|Thân bài 1|Vì sao: làm nhiều giờ, sống xa nhau, dùng điện thoại
|Thân bài 2|Ảnh hưởng: trẻ thiếu chỗ dựa, người già cô đơn, vợ chồng xa cách
|Kết bài|Tóm lại cả hai câu`,
`work long hours = làm việc nhiều giờ
live apart = sống xa nhau
pay attention to = chú ý đến
turn to their parents for advice = tìm đến cha mẹ để xin lời khuyên`,
'Đề hỏi *why* và *what effects*, không hỏi giải pháp. Đừng dành cả một đoạn cho giải pháp.',
`Family life has changed considerably over the last few decades, and many people see their relatives less than their parents or grandparents did. The main reasons are work and technology, and the effects can be felt by both the young and the old.

There are several explanations for this change. First, many adults work long hours, and in a growing number of families both parents have a job. By the time they have returned home, cooked and cleaned, there is little of the evening left. Second, relatives often live apart. People move to other cities for work, so grandparents, aunts and cousins who used to live in the same street may now meet only once or twice a year. Finally, even when a family is at home together, its members may not really spend time with each other. It is common to see four people in one room, each looking at a different screen.

This situation affects every member of the family. Children who rarely talk to their parents may not turn to them for advice when they have problems at school, and they may look for answers online instead. Their language and social skills can also suffer, because these develop through daily conversation. Older people are affected in another way. Without regular visits, they can become lonely, and nobody may notice when their health becomes worse. Couples are not protected either, since partners who are always busy or tired may slowly stop sharing their thoughts.

In conclusion, longer working hours, greater distances and the use of phones and computers have all reduced the time that families share. As a result, children receive less guidance, older relatives feel more alone, and the relationship between parents may become weaker.`),

task2(26, 'two', 'đi làm sau tuổi nghỉ hưu', 'In some countries, more people are continuing to work after the normal age of retirement.', 'What are the reasons for this? Do you think it is a good thing for society?',
`|Mở bài|Nêu xu hướng, trả lời ngắn cả hai câu
|Thân bài 1|Lý do: cần tiền, khỏe hơn, muốn có ích
|Thân bài 2|Tốt cho xã hội nếu là tự chọn: kinh nghiệm, đóng thuế
|Thân bài 3|Không tốt nếu bị buộc vì nghèo
|Kết bài|Chốt lại cả hai câu`,
`retirement age = tuổi nghỉ hưu
pass on their experience = truyền lại kinh nghiệm
out of choice = do tự chọn
a decent pension = lương hưu đủ sống`,
'Câu thứ hai hỏi ý kiến bạn. Phải có câu rõ ràng như "I think it is...".',
`In the past, most people stopped working at around sixty and spent their remaining years at home. Today, a growing number of them keep their jobs or find new ones. This is happening for both financial and personal reasons, and I think it is good for society when it is a free choice.

The first reason is money. People are living longer, so their savings have to last for twenty years or more, and in many countries the pension is too small to cover rent and medicine. The second reason is that people in their sixties are often healthier than earlier generations were. Since many modern jobs are done at a desk, age is less of a barrier than it was in factories or on farms. In addition, work gives people a daily routine, friends and the feeling of being useful, which some of them miss after they retire.

In my view, society gains a great deal from older workers. They have knowledge that cannot be learned from books, and they can pass on their experience to younger colleagues. An older nurse, for example, may notice small signs that a new nurse would not see. Older employees also continue to pay taxes, and this helps to support public services.

However, I do not think it is a good sign when people work only because they are poor. A woman of seventy who cleans offices at night to pay for her food is not enjoying an active old age. Governments should therefore make sure that everyone receives a decent pension, so that those who continue do so out of choice.

In conclusion, people work longer because they need money, feel healthy and wish to remain active. This is a positive trend as long as nobody is forced to do it.`),
];
