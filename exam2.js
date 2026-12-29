// Đề bổ sung, web tự soạn theo khuôn IELTS. Cấu trúc giống exam.js.
const letters = (s) => [...s].map((x) => [x, `Đoạn ${x}`]);
export default [
{ id: 'r5', k: 'R', part: 1, t: 'The tea bag', min: 20, tip: 'Bài này dễ hơn các bài khác, giống Passage 1 trong đề thật. Câu TRUE, FALSE, NOT GIVEN đi theo thứ tự bài. FALSE là bài nói ngược lại. NOT GIVEN là bài không nói gì về ý đó.', p: `
A   Few everyday objects are as simple as the tea bag, and few have a history that is so uncertain. For centuries, people who wanted a cup of tea put loose leaves in a pot, added boiling water and then tried to keep the leaves out of their cups. Metal containers with small holes were sold for this purpose in the nineteenth century, but they were awkward to fill and unpleasant to clean. What was needed was something cheap that could be used once and thrown away.

B   Two women from Milwaukee, in the United States, understood this early. In 1901 Roberta Lawson and Mary McLaren applied for a patent for what they called a tea leaf holder. They complained that making a whole pot for one person was wasteful, and that much of the tea went stale before anyone drank it. Their answer was a small bag of cotton mesh, which was open enough to let water pass through but close enough to hold the leaves. The patent was granted in 1903. The design was remarkably similar to the modern product, yet the two women never became famous, and little is known about how many of their bags were sold.

C   The man who usually receives the credit is Thomas Sullivan, a tea merchant in New York. According to the popular story, in about 1908 he began sending samples to his customers in small silk bags instead of the usual tins, simply in order to save money. The customers were supposed to open the bags and empty out the leaves. Some of them did not realise this and dropped the whole bag into the pot. They liked the result, and when their orders arrived without bags, they complained. It is an attractive tale, but historians point out that there is hardly any evidence from the period to support it.

D   Whoever was first, the idea spread quickly in America, where drinkers valued convenience. Silk was too expensive for large-scale production, so manufacturers turned to gauze and later to paper. Early paper bags had a serious weakness: they were held together with glue, which gave the tea a strange taste. The problem was solved around 1930, when bags began to be sealed by heat instead. During the First World War, a German company had supplied soldiers with tea in small cotton bags, which the men are said to have called tea bombs. The same company later developed a machine for producing bags with two chambers, which allowed water to reach the leaves from more sides.

E   The British, who drank far more tea than the Americans, were slow to change. Many regarded the bag as an insult to a national tradition, and shortages of materials during the Second World War delayed its arrival further. The company Tetley introduced tea bags to Britain in 1953, but even in the early 1960s they made up less than three per cent of the market. What finally changed people's minds was not flavour but housework. In the 1950s, new household products were advertised as ways of saving time, and a bag that removed the need to empty a teapot fitted this picture perfectly. Today the great majority of cups drunk in Britain are made with bags.

F   Shape has also been a matter of competition. Square bags were followed by round ones, which were promoted as a better fit for the cup, and in the 1990s by bags in the form of a pyramid, whose makers claimed that the extra space let the leaves move more freely. Whether ordinary drinkers can taste the difference is doubtful. The contents matter more. Most bags are filled with very small pieces of leaf, known in the trade as fannings and dust. These colour the water within a minute or two, but they lose some of the delicate flavours that larger leaves keep.

G   The latest arguments concern the environment. Many paper bags contain a small amount of plastic, which helps the edges to stick together when heated. Gardeners who put used bags on their compost have found that the leaves disappear while a thin skeleton of plastic remains in the soil. Several producers have therefore switched to materials made from plants, although some of these break down only at the high temperatures of an industrial plant and not in a garden. A growing number of drinkers have chosen a simpler solution, and have gone back to loose leaves and a pot. The tea bag, invented to avoid waste, is now criticised for creating it.
`, groups: [
    { do: 'Questions 1-7. TRUE, FALSE or NOT GIVEN?', q: [
      ['Metal tea containers in the nineteenth century were easy to clean.', 'F', 'Đoạn A: "unpleasant to clean".'],
      ['Lawson and McLaren thought that making a full pot for one person wasted tea.', 'T', 'Đoạn B: "making a whole pot for one person was wasteful".'],
      ['Lawson and McLaren sold their patent to a larger company.', 'N', 'Bài chỉ nói bằng sáng chế được cấp năm 1903, không nói có bán hay không.'],
      ['Sullivan used silk bags because he wanted to spend less.', 'T', 'Đoạn C: "simply in order to save money".'],
      ['There is strong evidence that the story about Sullivan is true.', 'F', 'Đoạn C: "there is hardly any evidence". Hardly any nghĩa là gần như không có.'],
      ['Tea bags were popular in Britain by the early 1960s.', 'F', 'Đoạn E: chưa tới ba phần trăm thị trường.'],
      ['Pyramid bags cost more to produce than square ones.', 'N', 'Đoạn F nói về hình dạng, không nói về chi phí sản xuất.'],
    ] },
    { do: 'Questions 8-13. Complete the notes. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['Lawson and McLaren made their bag from cotton ___.', '=mesh', 'Đoạn B: "a small bag of cotton mesh".'],
      ['The ___ in early paper bags affected the taste of the tea.', '=glue', 'Đoạn D: "held together with glue, which gave the tea a strange taste".'],
      ['From about 1930, bags were closed by using ___.', '=heat', 'Đoạn D: "sealed by heat". Sealed đồng nghĩa với closed.'],
      ['German soldiers are said to have called their tea bags tea ___.', '=bombs', 'Đoạn D: "tea bombs". Phải có s.'],
      ['The British accepted the tea bag because it reduced ___.', '=housework', 'Đoạn E: "not flavour but housework".'],
      ['Some tea bags leave ___ in the soil of gardens.', '=plastic', 'Đoạn G: "a thin skeleton of plastic remains in the soil".'],
    ] },
  ] },

{ id: 'r6', k: 'R', part: 2, t: 'A bank for the world\'s crops', min: 20, tip: 'Dạng nối tiêu đề (matching headings): đọc câu đầu và câu cuối của đoạn trước, rồi mới chọn. Có hai tiêu đề thừa. Đừng chọn chỉ vì thấy trùng một từ.', p: `
A   On the Norwegian island of Spitsbergen, about 1,300 kilometres from the North Pole, a narrow concrete entrance stands out from the side of a mountain. Behind it, a tunnel leads more than one hundred metres into the rock and ends in three large rooms. Nobody works there from day to day, and visitors are rarely allowed in. Yet the Svalbard Global Seed Vault, which opened in February 2008, contains something of enormous value: spare copies of the seeds on which the world's food depends.

B   Seeds have been collected for a long time. There are more than 1,700 collections, or gene banks, around the world, and they protect old and unusual varieties that farmers no longer grow. These varieties matter because modern agriculture relies on a small number of highly productive plants. If a new disease attacks one of them, breeders must search for resistance elsewhere, often in a forgotten variety with poor harvests but useful genes. A plant which seems worthless today may be the one that saves a harvest in fifty years' time.

C   Unfortunately, gene banks are themselves at risk. Collections in Iraq and Afghanistan were destroyed or robbed during wars, and one in the Philippines was damaged first by a flood and later by a fire. Dramatic events of this kind attract attention, but the more common threats are dull ones. Refrigerators break down, electricity bills are not paid, and staff who retire are not replaced. When a unique sample dies because of a faulty freezer, the loss is as permanent as the loss of an animal species.

D   The place was chosen with care. The islands are remote but have an airport with regular flights. The rooms lie well above the present level of the sea, so that they should stay dry even if a great deal of polar ice melted. The area is politically calm. Above all, the ground is permanently frozen. Machines cool the rooms to minus 18 degrees Celsius, the temperature recommended for storing seeds, but if the power failed, the surrounding rock would keep them below zero for a long time. The system is not perfect. In 2016, unusually warm weather sent water into the entrance tunnel, where it froze. No seeds were harmed, but the Norwegian government later paid for the tunnel to be rebuilt and made waterproof.

E   The vault works like a safe deposit box in an ordinary bank. Norway owns the building, but the seeds remain the property of the institutions that send them, and only the depositor may ask for a box to be opened. Storage is free of charge. Countries that are hardly on speaking terms have boxes on the same shelves. Seeds are dried, sealed in special packets and placed in boxes, which arrive on a few fixed dates each year. More than a million samples are now held there, and there is room for about 4.5 million.

F   Many people imagined that the vault would be needed only after some global catastrophe. In fact the first withdrawal came in 2015, only seven years after the opening. An international research centre near the Syrian city of Aleppo had looked after one of the most important collections of wheat, barley and lentils in the world, all adapted to dry conditions. When fighting made it impossible to work there, the scientists asked for the return of the copies they had sent to the Arctic. They planted them in Lebanon and Morocco, harvested new seeds and, within a few years, sent fresh samples back to the mountain. The system had done exactly what it was designed to do.

G   Not everyone is satisfied. Some critics argue that seeds in a freezer are frozen in time, while plants in a field continue to adapt to new pests and a changing climate. They would prefer more money to go to farmers who still grow traditional varieties. Others note that seeds do not live for ever, even in ideal conditions, and that each sample must eventually be replaced by growing it again. Supporters accept these points but reply that the vault was never intended to replace fields or other gene banks. It is a final insurance policy, and like any insurance it is best judged by what would happen without it.
`, groups: [
    { do: 'Questions 1-5. Choose the correct heading for each paragraph. There are more headings than you need.', options: [['i', 'i. Rules about ownership and access'], ['ii', 'ii. An unexpected early test'], ['iii', 'iii. The high price of storing seeds'], ['iv', 'iv. Reasons for choosing the location'], ['v', 'v. Why old varieties are still useful'], ['vi', 'vi. The dangers facing seed collections'], ['vii', 'vii. A new method of growing wheat']], q: [
      ['Paragraph B', '@v', 'Giống cũ có gen hữu ích: "a forgotten variety with poor harvests but useful genes".'],
      ['Paragraph C', '@vi', '"gene banks are themselves at risk": chiến tranh, lũ, cháy, tủ đông hỏng.'],
      ['Paragraph D', '@iv', '"The place was chosen with care", rồi nêu từng lý do.'],
      ['Paragraph E', '@i', 'Hạt giống thuộc về nơi gửi, chỉ người gửi được yêu cầu mở hộp. Tiêu đề iii sai vì "Storage is free of charge".'],
      ['Paragraph F', '@ii', 'Mọi người nghĩ chỉ cần kho sau thảm họa lớn, nhưng chỉ bảy năm sau đã phải dùng.'],
    ] },
    { do: 'Questions 6-9. TRUE, FALSE or NOT GIVEN?', q: [
      ['Scientists live in the vault throughout the year.', 'F', 'Đoạn A: "Nobody works there from day to day".'],
      ['Most seeds are lost because of wars.', 'F', 'Đoạn C: mối đe dọa phổ biến hơn là những chuyện nhàm chán như tủ lạnh hỏng, thiếu tiền điện.'],
      ['The water that entered the tunnel in 2016 did not damage any seeds.', 'T', 'Đoạn D: "No seeds were harmed".'],
      ['Norway has sent more seeds to the vault than any other country.', 'N', 'Bài nói Norway sở hữu tòa nhà, không nói nước nào gửi nhiều nhất.'],
    ] },
    { do: 'Questions 10-13. Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['Even without power, the ___ around the rooms would keep the seeds frozen.', '=rock', 'Đoạn D: "the surrounding rock would keep them below zero".'],
      ['After 2016 the tunnel was rebuilt so that it was ___.', '=waterproof', 'Đoạn D: "rebuilt and made waterproof".'],
      ['The Syrian collection contained crops suited to ___ conditions.', '=dry', 'Đoạn F: "adapted to dry conditions". Adapted to đồng nghĩa với suited to.'],
      ['Supporters describe the vault as a kind of ___.', '=insurance', 'Đoạn G: "a final insurance policy".'],
    ] },
  ] },

{ id: 'r7', k: 'R', part: 1, t: 'Otters, urchins and kelp', min: 20, tip: 'Câu "which paragraph contains" không theo thứ tự bài, nên làm sau cùng. Đánh dấu từ khóa của từng đoạn khi đọc lần đầu sẽ nhanh hơn.', p: `
A   Kelp is a large brown seaweed that grows in cold, shallow water. Where conditions are good, it forms underwater forests as tall as a building, and some kinds can grow by half a metre in a day. Fish hide among the leaves, seals hunt there and the plants reduce the force of the waves before they reach the shore. In other places with the same water, the same light and the same kind of rock, there is almost no kelp at all, only bare stone covered with sea urchins, small round animals protected by sharp spines. For a long time, nobody could explain the contrast.

B   An important clue came from the sea otter. This animal has no thick layer of fat to protect it from the cold, unlike seals and whales. Instead, it has the densest fur of any mammal, and it must eat about a quarter of its own weight every day in order to stay warm. Sea urchins are among its favourite foods. The otter brings them to the surface, lies on its back and often breaks open hard shells with a stone that it balances on its chest.

C   The same fur almost caused its disappearance. From the middle of the eighteenth century, hunters killed otters in huge numbers all around the North Pacific, because the skins fetched extremely high prices in China. By 1911, when an international agreement finally gave the species some protection, perhaps 2,000 animals were left out of a population that may once have been 150 times larger. They survived in a few isolated groups. As numbers slowly recovered, some islands in the Aleutian chain, west of Alaska, had plenty of otters while others still had none.

D   In the early 1970s a young American biologist, James Estes, realised that this accident of history had created a natural experiment. He dived at islands of both kinds. Around those with otters he found rich kelp forests and few urchins, most of them small. Around those without otters, the sea floor was covered with large urchins and the kelp had been eaten. His explanation, published in 1974 with John Palmisano, was simple. Otters eat urchins and urchins eat kelp, so that by controlling the urchins the otters allow the forest to grow.

E   This idea was more surprising than it sounds today. Most ecologists of the period believed that nature was controlled from below. Sunlight and nutrients decided how many plants there were, the plants decided how many plant-eaters could live, and hunters at the top were merely passengers who took what was available. Estes had shown that influence could also travel downwards, from a predator through its prey to the plants. Similar chains have since been described in lakes, in grasslands and in forests, although scientists still disagree about how common they are.

F   The story then took an unexpected turn. During the 1990s, otters in the Aleutians began to vanish again, and in some areas nine out of ten disappeared within a decade. There was no sign of disease or hunger, and few bodies were found. Estes and his colleagues concluded that killer whales had begun to eat them, perhaps because the larger animals they normally hunted had become scarce. Not all experts accept this explanation, but the effect on the sea floor was clear. The urchins multiplied, and the forests which divers had studied for twenty years were reduced to bare rock.

G   The lesson has practical value. Kelp forests shelter young fish which are later caught by commercial boats, and because the plants grow so fast they also take in carbon dioxide. Where otters have returned to parts of California and Canada, however, not everybody has welcomed them. They compete with fishermen for crabs and other valuable shellfish, and the income that is lost is easy to count, while the benefits of a healthy forest are spread among many people and are much harder to measure. A study of the west coast of Canada has suggested that the gains, including those from tourism, are considerably larger than the losses. The difficulty is that the people who gain are not the same as the people who pay.
`, groups: [
    { do: 'Questions 1-5. Which paragraph contains the following information?', options: letters('ABCDEFG'), q: [
      ['a description of how an animal uses a tool', '@B', 'Đoạn B: rái cá dùng hòn đá để đập vỏ cứng.'],
      ['a reference to a widely held view that was challenged', '@E', 'Đoạn E: phần lớn nhà sinh thái tin rằng thiên nhiên được điều khiển từ dưới lên.'],
      ['a possible reason for a sudden fall in numbers', '@F', 'Đoạn F: cá voi sát thủ có thể đã bắt đầu ăn rái cá.'],
      ['a conflict between different groups of people', '@G', 'Đoạn G: ngư dân mất thu nhập, người khác được lợi.'],
      ['the commercial reason why otters were hunted', '@C', 'Đoạn C: da bán được giá rất cao ở Trung Quốc.'],
    ] },
    { do: 'Questions 6-9. Choose the correct answer, A, B, C or D.', q: [
      ['According to paragraph B, how does the sea otter keep warm?', ['It has thick fur and eats a great deal.', 'It has a layer of fat like a seal.', 'It stays out of the water for most of the day.', 'It lives in groups in shallow water.'], 'Lông dày nhất trong các loài thú, và mỗi ngày ăn khoảng một phần tư cân nặng.'],
      ['Why were the Aleutian Islands useful to Estes?', ['Some had otters and others did not.', 'They were easy to reach by boat.', 'Hunting had never taken place there.', 'Their water was warmer than elsewhere.'], 'Đoạn C và D: đảo có, đảo không, nên thành "a natural experiment".'],
      ['What did Estes conclude in 1974?', ['Otters help kelp by eating urchins.', 'Kelp grows best where urchins are large.', 'Otters eat both urchins and kelp.', 'Urchins protect kelp from waves.'], 'Đoạn D: "by controlling the urchins the otters allow the forest to grow".'],
      ['What does the writer say about the killer whale explanation?', ['Some specialists are not convinced by it.', 'It has been proved by the bodies that were found.', 'Estes himself later rejected it.', 'It cannot explain the loss of kelp.'], 'Đoạn F: "Not all experts accept this explanation".'],
    ] },
    { do: 'Questions 10-13. Complete the summary. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['Kelp forests weaken the ___ before they arrive at the coast.', '=waves', 'Đoạn A: "reduce the force of the waves before they reach the shore".'],
      ['The bodies of sea urchins are protected by sharp ___.', '=spines', 'Đoạn A: "protected by sharp spines".'],
      ['Fishermen dislike otters because both want crabs and other ___.', '=shellfish', 'Đoạn G: "crabs and other valuable shellfish".'],
      ['In Canada, one of the gains from the return of otters is ___.', '=tourism', 'Đoạn G: "the gains, including those from tourism".'],
    ] },
  ] },

{ id: 'r8', k: 'R', part: 3, t: 'Do open offices work?', min: 20, tip: 'Bài này giống Passage 3: nhiều ý kiến, nhiều lập luận. Với câu nối ý với người, hãy tìm tên người trước, rồi đọc kỹ câu ngay quanh tên đó.', p: `
A   The open-plan office was born with noble intentions. In the 1950s two German brothers, Eberhard and Wolfgang Schnelle, proposed removing the long corridors and closed doors that separated managers from clerks. Desks would be arranged in natural groups, divided by plants and low screens, so that information could move freely and nobody would seem more important than anybody else. The idea was admired around the world. As it spread, however, the plants tended to disappear and the desks moved closer together. Companies had noticed that people without walls take up much less space.

B   Today the great majority of office workers in many countries share a large room, and the official reason is still communication. Take away the walls, the argument goes, and colleagues will talk, exchange ideas and solve problems together. For decades this was assumed more often than it was tested. The research that did exist relied mainly on questionnaires, and people are not very good at remembering how often they spoke to someone last week.

C   In 2018 Ethan Bernstein and Stephen Turban of Harvard published a study which avoided this weakness. They followed employees at two large companies that were changing from traditional offices to open ones. Before and after the move, volunteers wore small electronic badges which recorded when they were facing another person and whether they were speaking, although not what they said. The researchers also counted emails and other messages. If the theory was right, conversation should have increased. In fact the time spent in face-to-face contact dropped by roughly 70 per cent, while the use of electronic messages rose.

D   How could removing barriers make people talk less? Bernstein argues that human beings need a certain amount of privacy, and when buildings do not provide it, they create it for themselves. They put on large headphones, look firmly at their screens and send a message to a colleague who is sitting three metres away. A conversation that everyone can hear feels like a performance. Many people would rather not perform, and they also hesitate to disturb the dozens of others who are trying to concentrate.

E   Noise is the complaint heard most often, but the volume is not the main problem. The psychologist Simon Banbury and others have shown that what damages concentration is speech that can be understood. The brain appears to process words whether we want it to or not, and it finds half of a telephone call particularly hard to ignore. A steady hum of the same loudness has little effect. For this reason some firms play a soft, continuous sound through the ceiling, which does not make a room quieter but makes distant voices harder to follow.

F   There may be consequences for health as well. A Danish survey of more than 2,400 employees, led by Jan Pejtersen, found that those in open-plan offices reported 62 per cent more days of sick leave than those with a room of their own. Shared air and shared surfaces are an obvious explanation, but stress and a lack of control over light and temperature may be equally important. The authors were careful to say that a survey of this type cannot prove what the cause is. People with their own rooms are often senior staff, who differ from others in many ways.

G   Does this mean that the walls should go back up? Probably not everywhere. For teams whose members must react to each other quickly, such as journalists before a deadline, a shared room can be ideal. The mistake is to believe that one arrangement suits every task. A programmer searching for an error and a sales team celebrating a contract should not be expected to share the same few square metres. Many designers now recommend a mixture of quiet rooms, meeting areas and open desks, among which employees can move as their work changes. Such a layout needs more space per person than a simple hall full of desks. It is therefore more expensive, and here lies the real test. A company which says it values communication but will only pay for the cheapest arrangement has told its staff, without a word, what it values most.
`, groups: [
    { do: 'Questions 1-4. Choose the correct answer, A, B, C or D.', q: [
      ['In paragraph A, the writer suggests that open offices became popular mainly because they', ['saved companies space.', 'were more attractive to clients.', 'contained many plants.', 'gave managers more control.'], '"Companies had noticed that people without walls take up much less space."'],
      ['What was wrong with earlier research on communication in offices?', ['It depended on people\'s memories.', 'It was paid for by large companies.', 'It studied only managers.', 'It ignored traditional offices.'], 'Đoạn B: dựa vào bảng hỏi, mà con người nhớ không chính xác.'],
      ['Why do some firms play a continuous soft sound?', ['To make speech less easy to understand.', 'To reduce the total level of noise.', 'To help staff relax after work.', 'To hide the noise of machines.'], 'Đoạn E: "makes distant voices harder to follow". Bẫy: bài nói rõ là không làm phòng yên hơn.'],
      ['What is the writer\'s main point in the final paragraph?', ['Different kinds of work need different spaces.', 'Every worker should have a private room.', 'Open offices should be made illegal.', 'Journalists work better alone.'], 'Đoạn G: "The mistake is to believe that one arrangement suits every task."'],
    ] },
    { do: 'Questions 5-9. Match each statement with the correct person or people.', options: [['A', 'A. The Schnelle brothers'], ['B', 'B. Bernstein and Turban'], ['C', 'C. Simon Banbury'], ['D', 'D. Jan Pejtersen']], q: [
      ['Words that we can understand harm our ability to concentrate.', '@C', 'Đoạn E: "what damages concentration is speech that can be understood".'],
      ['Office design should make differences in rank less visible.', '@A', 'Đoạn A: "nobody would seem more important than anybody else".'],
      ['People in shared offices take more time off because of illness.', '@D', 'Đoạn F: 62 phần trăm nhiều ngày nghỉ ốm hơn.'],
      ['Employees replaced conversations with electronic messages.', '@B', 'Đoạn C: gặp mặt giảm khoảng 70 phần trăm, tin nhắn điện tử tăng.'],
      ['The findings do not show the reason for the pattern that was observed.', '@D', 'Đoạn F: khảo sát kiểu này "cannot prove what the cause is".'],
    ] },
    { do: 'Questions 10-13. Complete the summary. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['In the Harvard study, workers wore electronic ___.', '=badges', 'Đoạn C: "small electronic badges".'],
      ['Bernstein believes that everybody needs some ___.', '=privacy', 'Đoạn D: "human beings need a certain amount of privacy".'],
      ['Workers use ___ to avoid talking to the people around them.', '=headphones', 'Đoạn D: "They put on large headphones".'],
      ['A mixed layout costs more because it requires more ___ for each worker.', '=space', 'Đoạn G: "needs more space per person". Per person đồng nghĩa với for each worker.'],
    ] },
  ] },

{ id: 'l3', k: 'L', t: 'Part 1: Renting a flat', min: 10, tip: 'Part 1 dễ nhất, nên cố lấy 8-10 câu. Cẩn thận khi người nói đổi ý: đáp án thường là thông tin nói sau. Tên riêng được đánh vần.', s: [
    ['A', 'Good morning, Parkside Homes. How can I help you?'],
    ['B', 'Hello. I am looking for a flat to rent. I start a new job here next month.'],
    ['A', 'Congratulations. Can I take your name, please?'],
    ['B', 'Yes, it is David Colman. That is C, O, L, M, A, N.'],
    ['A', 'Thank you. And what is your new job?'],
    ['B', 'I am going to be a nurse at the children\'s hospital.'],
    ['A', 'Lovely. How many bedrooms do you need?'],
    ['B', 'I was thinking of one, but my brother may visit, so two would be better.'],
    ['A', 'Two bedrooms. And what is the most you can pay each month?'],
    ['B', 'I would like to pay about 600 pounds. I could go up to 750, but no more than that.'],
    ['A', 'Fine, 750 at the most. Which part of the city would you prefer?'],
    ['B', 'Not the centre, because it is too noisy. Somewhere near the river would be nice.'],
    ['A', 'I have a flat in Bridge Street that may suit you. It is on the third floor, and it is quite new.'],
    ['B', 'Is there a lift?'],
    ['A', 'Yes, there is. It also has a small balcony, but I am afraid there is no garden.'],
    ['B', 'That is all right. Does it have furniture?'],
    ['A', 'It has beds, a sofa and a table. The kitchen has a cooker and a fridge, but you would have to buy a washing machine.'],
    ['B', 'OK. And are the bills included in the rent?'],
    ['A', 'Water is included. You pay for electricity yourself.'],
    ['B', 'I see. I also have a bicycle. Is there anywhere to keep it?'],
    ['A', 'Yes, you can leave it in the basement. It is locked at night.'],
    ['B', 'Great. When can I see the flat?'],
    ['A', 'How about Wednesday at four?'],
    ['B', 'I am working on Wednesday. Could we make it Friday?'],
    ['A', 'Friday at half past four, then. Please bring your passport with you.'],
    ['B', 'I will. Thank you very much.'],
  ], groups: [{ do: 'Questions 1-10. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
    ['Name: David ___', '=colman', 'Đánh vần: C-O-L-M-A-N.'],
    ['New job: ___', '=nurse', '"I am going to be a nurse".'],
    ['Number of bedrooms: ___', '=2|two', 'Bẫy: lúc đầu nghĩ một phòng, sau đổi thành hai.'],
    ['Highest rent: £___ a month', '=750', '600 là mức mong muốn, 750 là mức cao nhất.'],
    ['Preferred area: near the ___', '=river', '"Somewhere near the river would be nice."'],
    ['The flat has a small ___.', '=balcony', '"It also has a small balcony". Không có vườn.'],
    ['Tenant must buy: a ___ machine', '=washing', '"you would have to buy a washing machine".'],
    ['Tenant pays for: ___', '=electricity', 'Nước đã gồm trong tiền thuê. Điện thì tự trả.'],
    ['Bicycles are kept in the ___.', '=basement', '"you can leave it in the basement".'],
    ['Day of visit: ___', '=friday', 'Bẫy: Wednesday bị từ chối vì bận làm.'],
  ] }] },

{ id: 'l4', k: 'L', t: 'Part 2: Volunteering on a city farm', min: 10, tip: 'Part 2 là một người nói về nơi chốn hoặc hoạt động. Với câu chọn A, B, C, cả ba ý thường đều được nhắc tới, nên hãy nghe xem ý nào đúng với câu hỏi.', s: [
    ['A', 'Good morning, everyone, and welcome to Hill Road City Farm.'],
    ['A', 'My name is Helen, and I look after our volunteers.'],
    ['A', 'First, a little history. People often think this place was always a farm, because the main building looks so old.'],
    ['A', 'In fact, it was a railway yard. When the trains stopped, local families cleaned the land and planted the first vegetables.'],
    ['A', 'We are open to visitors every day except Monday. On Mondays we clean the buildings and check the animals.'],
    ['A', 'Now, what will you do here? Some volunteers hope to work with the horses straight away.'],
    ['A', 'I am sorry, but that needs special training. In your first month, everyone works in the garden.'],
    ['A', 'After that, you can choose the animals, the shop or the school visits.'],
    ['A', 'Please think about your clothes. We will give you gloves and a green jacket.'],
    ['A', 'You must bring your own boots, because we do not have enough sizes for everybody.'],
    ['A', 'We cannot pay you, of course, but you will not go home with nothing.'],
    ['A', 'We used to offer a free lunch. That became too expensive, so now each volunteer gets a box of fresh vegetables every week.'],
    ['A', 'Let me tell you where things are. Please look at your map. You are at the main gate now.'],
    ['A', 'The office is just on your left, right beside the gate. Go there first each day and write your name in the book.'],
    ['A', 'If you walk straight on, you come to the pond in the middle of the farm. The cafe is next to the pond, so you can watch the ducks while you have a coffee.'],
    ['A', 'The shop used to be near the gate, but we moved it last year. It is now inside the old barn.'],
    ['A', 'The classroom for school groups is behind the greenhouse. It is a quiet corner, and the children love it.'],
    ['A', 'Finally, the tool store. Please remember this one. It is opposite the stables, where the horses live.'],
    ['A', 'Always return your tools there and lock the door. Now, are there any questions?'],
  ], groups: [
    { do: 'Questions 1-5. Choose the correct answer, A, B or C.', q: [
      ['Before it was a farm, the land was used for', ['trains.', 'houses.', 'a school.'], '"it was a railway yard". Railway yard là bãi tàu.'],
      ['The farm is closed to visitors on', ['Mondays.', 'Fridays.', 'Sundays.'], '"open to visitors every day except Monday".'],
      ['In the first month, all volunteers work', ['in the garden.', 'with the horses.', 'in the shop.'], 'Làm với ngựa cần huấn luyện riêng. Cửa hàng là lựa chọn sau tháng đầu.'],
      ['Volunteers have to bring', ['boots.', 'gloves.', 'a jacket.'], 'Găng tay và áo khoác được phát. Ủng thì tự mang.'],
      ['What do volunteers receive now?', ['Vegetables.', 'A free lunch.', 'A small payment.'], 'Bữa trưa miễn phí là trước đây ("used to").'],
    ] },
    { do: 'Questions 6-10. Where is each place? Choose the correct answer.', options: [['A', 'A. beside the main gate'], ['B', 'B. next to the pond'], ['C', 'C. inside the old barn'], ['D', 'D. behind the greenhouse'], ['E', 'E. opposite the stables'], ['F', 'F. near the car park']], q: [
      ['Office', '@A', '"right beside the gate".'],
      ['Cafe', '@B', '"The cafe is next to the pond".'],
      ['Shop', '@C', 'Trước đây gần cổng, giờ đã chuyển: "now inside the old barn".'],
      ['Classroom', '@D', '"behind the greenhouse".'],
      ['Tool store', '@E', '"opposite the stables, where the horses live".'],
    ] },
  ] },

{ id: 'l5', k: 'L', t: 'Part 3: Planning a presentation', min: 10, tip: 'Part 3 là sinh viên bàn bài tập. Hãy nghe xem ai đề nghị, ai phản đối và cuối cùng họ thống nhất gì. Đáp án là ý cuối cùng, không phải ý nói đầu tiên.', s: [
    ['A', 'Hi, Ben. Shall we plan our presentation on food waste?'],
    ['B', 'Yes, good idea. I have read three articles already. I thought it would be boring, but I was really surprised.'],
    ['A', 'By the amount of food that people throw away?'],
    ['B', 'No, I knew about that. I was surprised that most of it comes from homes and not from shops or restaurants.'],
    ['A', 'Yes, I did not expect that. So what should our main question be? We could look at the whole world.'],
    ['B', 'That is too big for ten minutes. What about our own city?'],
    ['A', 'I looked, but there are almost no numbers for the city. Let us just study students at this university.'],
    ['B', 'Fine. We can collect the information ourselves. Shall we use an online survey?'],
    ['A', 'People do not always tell the truth in surveys. Dr Lane said we could ask students to keep a food diary for a week.'],
    ['B', 'That is better. They write down what they throw away each day. How many people do we need?'],
    ['A', 'Twenty would be enough, I think.'],
    ['B', 'My worry is time. The presentation is in four weeks, and some students will forget to write in the diary.'],
    ['A', 'We can send them a message every evening. That does not worry me. But I am nervous about speaking in front of the class.'],
    ['B', 'You will be fine. We can practise together. How should we begin the talk? With a graph?'],
    ['A', 'Everyone does that. A short film might be fun, but the sound in that room is terrible.'],
    ['B', 'Then let us bring a real bag of food waste and show it to them.'],
    ['A', 'I love it! People will remember that. Now, who does what?'],
    ['B', 'I can find the twenty students. I know lots of people in the football club.'],
    ['A', 'Good. Then I will write the instructions for the diary. I have done that kind of thing before.'],
    ['B', 'What about the slides? You are better at design than I am.'],
    ['A', 'Maybe, but I will already have a lot to do. Could you make them?'],
    ['B', 'All right, I will do the slides. And we should both work on the results. It is safer if two people check the numbers.'],
    ['A', 'I agree, we will do that together. And somebody has to book the room for our practice.'],
    ['B', 'Can you do that? The office is next to your department.'],
    ['A', 'Sure, I will go there this afternoon.'],
  ], groups: [
    { do: 'Questions 1-5. Choose the correct answer, A, B or C.', q: [
      ['What surprised Ben about food waste?', ['Where most of it comes from.', 'How much of it there is.', 'How much it costs.'], 'Ben đã biết về số lượng. Điều bất ngờ là phần lớn đến từ nhà ở.'],
      ['The students decide to study food waste', ['at their university.', 'in their city.', 'around the world.'], 'Thế giới thì quá rộng, thành phố thì không có số liệu.'],
      ['How will they collect information?', ['With a food diary.', 'With an online survey.', 'With interviews.'], 'Khảo sát bị bác vì người ta không phải lúc nào cũng nói thật.'],
      ['What is the woman worried about?', ['Speaking to the class.', 'Having too little time.', 'Students who forget the diary.'], 'Hai ý kia là nỗi lo của Ben.'],
      ['How will they begin the presentation?', ['By showing a real object.', 'By showing a graph.', 'By playing a film.'], '"bring a real bag of food waste and show it to them".'],
    ] },
    { do: 'Questions 6-10. Who will do each task?', options: [['A', 'A. the woman'], ['B', 'B. Ben'], ['C', 'C. both of them']], q: [
      ['Find people to take part', '@B', 'Ben: "I can find the twenty students."'],
      ['Write the instructions', '@A', 'Người nữ: "I will write the instructions for the diary."'],
      ['Make the slides', '@B', 'Bẫy: Ben nhờ người nữ, nhưng cuối cùng Ben nhận làm.'],
      ['Check the results', '@C', '"we should both work on the results", và người nữ đồng ý.'],
      ['Book a room', '@A', 'Người nữ: "Sure, I will go there this afternoon."'],
    ] },
  ] },

{ id: 'l6', k: 'L', t: 'Part 4: Lecture on how animals sleep', min: 10, tip: 'Part 4 không có quãng nghỉ giữa bài. Đọc kỹ các ghi chú trước, gạch chân từ đứng ngay trước chỗ trống, và nghe các từ báo chuyển ý như "however", "finally".', s: [
    ['A', 'Today I want to talk about sleep in animals. Every animal that has been studied carefully seems to rest in some way, but the differences are enormous.'],
    ['A', 'Let us begin with size. Large animals that eat plants usually sleep very little, because they need so much time for eating.'],
    ['A', 'In 2017, scientists published a study of two wild elephants in Botswana. They placed a small recorder in the trunk of each animal, because an elephant that keeps its trunk still is probably asleep.'],
    ['A', 'The elephants slept for only about two hours a day, mostly at night. On some nights they did not sleep at all.'],
    ['A', 'Bats are very different. The little brown bat may sleep for about twenty hours a day. It hunts insects, and these are only active for a short time in the evening.'],
    ['A', 'So food is one important factor. The second factor is danger.'],
    ['A', 'Animals that are hunted cannot sleep deeply for long. When ducks sleep in a row, the birds at the ends of the row often keep one eye open.'],
    ['A', 'Half of the brain rests while the other half watches for enemies.'],
    ['A', 'Dolphins do something similar, but for another reason. A dolphin must come to the surface to breathe.'],
    ['A', 'If its whole brain slept, it could die. So one half stays awake and controls its breathing.'],
    ['A', 'Now, can a bird sleep while it is flying? For many years this was only a theory.'],
    ['A', 'Then, in 2016, researchers studied frigatebirds, which are large sea birds. They can stay in the air for weeks, but they cannot land on water because their feathers get wet.'],
    ['A', 'The team attached small devices to the birds and measured the activity of the brain. The birds did sleep in the air, but only for about forty two minutes a day.'],
    ['A', 'Most of this sleep happened while they were rising on warm air, so there was little risk of falling into the sea.'],
    ['A', 'On land, the same birds slept for more than twelve hours a day.'],
    ['A', 'What does all this tell us about the purpose of sleep? There are several ideas. One is that sleep saves energy.'],
    ['A', 'Another is that the brain uses this time to store memories.'],
    ['A', 'However, no single idea explains every animal. What we can say is that sleep must be extremely useful, because it is also dangerous.'],
    ['A', 'If animals could live without it, evolution would probably have removed it long ago. Next week, we will look at human sleep, and in particular the effect of light.'],
  ], groups: [{ do: 'Questions 1-10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
    ['Large plant-eating animals sleep little because they spend so much time ___.', '=eating', '"they need so much time for eating".'],
    ['Elephants: a recorder was placed in the ___.', '=trunk', '"a small recorder in the trunk of each animal".'],
    ['Elephants slept for about ___ hours a day.', '=2|two', '"only about two hours a day".'],
    ['Little brown bats eat ___, which are active for a short time.', '=insects', '"It hunts insects".'],
    ['Second factor that affects sleep: ___', '=danger', '"The second factor is danger."'],
    ['Ducks at the ends of a row keep one ___ open.', '=eye', '"often keep one eye open".'],
    ['Dolphins: half of the brain stays awake to control ___.', '=breathing', '"one half stays awake and controls its breathing".'],
    ['Frigatebirds cannot land on water because their ___ get wet.', '=feathers', '"because their feathers get wet". Phải có s.'],
    ['Frigatebirds usually slept while rising on ___ air.', '=warm', '"while they were rising on warm air".'],
    ['Possible purposes of sleep: saving energy and storing ___', '=memories', '"to store memories". Phải là số nhiều.'],
  ] }] },
];
