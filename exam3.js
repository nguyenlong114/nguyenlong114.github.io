// Đề bổ sung đợt 3. Bài có src là bài rút gọn từ nguồn được dùng lại, câu hỏi do web tự soạn. Cấu trúc giống exam.js.
const letters = (s) => [...s].map((x) => [x, `Đoạn ${x}`]);
export default [
{ id: 'r9', k: 'R', part: 1, t: 'Lights along the coast', min: 20, src: ['History of Lighthouses in the United States, National Park Service (Mỹ)', 'https://www.nps.gov/articles/000/history-of-lighthouses.htm'], tip: 'Bài kể theo thời gian, giống Passage 1. Gạch chân các năm khi đọc lần đầu, sau đó tìm câu trả lời theo năm sẽ rất nhanh.', p: `
A   During the 1600s, the American colonies had to look after their own coasts. The simplest way to help ships was to light a fire on high ground. Soon after Newport was founded in 1639, for example, people built fires at a place called Beavertail Point to guide ships at night. These fires had a second purpose. A line of them along the shore could warn towns that enemy ships were coming. Boston used fires in the same way, but they could not guide a ship safely between the islands of its harbour.

B   It was trade that brought the first real lighthouse. In 1713 a group of merchants asked the local government to mark the entrance to Boston harbour. A small island was chosen as the site, and Boston Light was completed in 1716. Other colonies also needed guides to their ports, and eleven more lighthouses were built before 1789. One of these, at Sandy Hook in New Jersey, dates from 1764 and is still standing. It is the oldest lighthouse in the country.

C   When the United States government was formed in 1789, one of its first acts was to take control of all the lighthouses. By 1820 their number had grown to 55, although there seems to have been no formal plan. In that year they became the responsibility of Stephen Pleasonton, an official of the Treasury. He was careful with public money, but he had many other duties and no experience of the sea. The service suffered badly during his 32 years in charge. In 1838 naval officers examined the lighthouses and reported that many had been put in the wrong place, were badly built or gave a poor light. Nothing was done.

D   Ship owners and sailors continued to protest, and in 1851 a special group was finally asked to study the problem. On its advice, the Lighthouse Board was created in the following year. Its members were navy officers, army engineers and scientists. The Board divided the country into twelve districts, each with its own inspector, and gave the keepers detailed written instructions. In the past, keepers had often been given their jobs because of political friends. This gradually changed, and they became professional government workers.

E   The Board also improved the lights themselves. In France, Augustin-Jean Fresnel had designed a new kind of lens, which was made of many pieces of glass arranged in circles. The glass bent the light towards the centre and turned it into one powerful beam, far brighter than that of any other lens of the time. French lighthouses had used his invention since the early 1820s. The Americans were slow to follow, but by the time of the Civil War, in the 1860s, every lighthouse in the country had one.

F   In some places the water was too shallow for ships but no lighthouse could be built. The answer was the lightship, a boat with a lamp which stayed in one position. The first in the United States began work in Virginia in 1820. The early ones were made of wood and were not designed for heavy seas, and their crews often had little experience of sailing. New methods of building on sand and mud later allowed lighthouses to replace many of them, so that only 24 lightships were left by 1889. The number then rose again as iron ships driven by steam became common, and reached 56 in 1909. The last one stopped work in 1985.

G   In the twentieth century, electricity changed the work completely. The first lighthouses received it in 1900, but progress was slow until the 1920s because there were few power lines in such lonely places. A keeper who no longer had to carry oil and clean lamps had much less to do, and the number of workers fell. In the 1960s the Coast Guard, which had taken over the service in 1939, began to replace keepers with automatic equipment. By 1990 only one lighthouse still had a keeper. It was Boston Light, where the story had begun. It was made automatic in 1998, but because of a decision by Congress a keeper stayed there until 2023.
`, groups: [
    { do: 'Questions 1-7. TRUE, FALSE or NOT GIVEN?', q: [
      ['Fires on the coast were used only to guide ships.', 'F', 'Đoạn A: "These fires had a second purpose", là báo có tàu địch.'],
      ['Merchants wanted a lighthouse at the entrance to Boston harbour.', 'T', 'Đoạn B: "a group of merchants asked the local government to mark the entrance".'],
      ['The lighthouse at Sandy Hook cost more than Boston Light.', 'N', 'Đoạn B chỉ nói năm xây và việc nó còn đứng, không nói chi phí.'],
      ['Stephen Pleasonton had worked at sea before 1820.', 'F', 'Đoạn C: "no experience of the sea".'],
      ['The report of 1838 led to quick improvements.', 'F', 'Đoạn C: "Nothing was done."'],
      ['Scientists were among the members of the Lighthouse Board.', 'T', 'Đoạn D: "navy officers, army engineers and scientists".'],
      ['Keepers were paid more after the Lighthouse Board was created.', 'N', 'Đoạn D nói về hướng dẫn và cách tuyển, không nói về lương.'],
    ] },
    { do: 'Questions 8-13. Complete the notes. Choose ONE WORD AND/OR A NUMBER from the passage for each answer.', q: [
      ['The country was divided into ___ districts.', '=twelve|12', 'Đoạn D: "divided the country into twelve districts".'],
      ['Fresnel lens: pieces of ___ arranged in circles', '=glass', 'Đoạn E: "many pieces of glass arranged in circles".'],
      ['The light left the Fresnel lens as one strong ___.', '=beam', 'Đoạn E: "one powerful beam". Powerful đồng nghĩa với strong.'],
      ['Early lightships were built of ___.', '=wood', 'Đoạn F: "made of wood".'],
      ['The number of lightships had fallen to ___ by 1889.', '=24', 'Đoạn F: "only 24 lightships were left by 1889".'],
      ['Before electricity, keepers had to carry ___.', '=oil', 'Đoạn G: "no longer had to carry oil and clean lamps".'],
    ] },
  ] },

{ id: 'r10', k: 'R', part: 1, t: 'A river set free', min: 20, src: ['History of the Elwha và Restoration and Current Research, Olympic National Park, National Park Service (Mỹ)', 'https://www.nps.gov/olym/learn/nature/restoration-and-current-research.htm'], tip: 'Dạng nối tiêu đề: tìm ý chung của cả đoạn, không phải một chi tiết. Hai tiêu đề thừa thường nhắc tới một từ có trong bài để bẫy bạn.', p: `
A   The Elwha River begins in the mountains of Olympic National Park, in the north-west of the United States, and runs north to the sea. It was once one of the richest rivers for salmon in the region. All five kinds of Pacific salmon swam up it every year to lay their eggs, together with several kinds of trout. Bears, eagles and otters fed on them, and for the Lower Elwha Klallam Tribe, who lived along the banks, the fish were an important food and a part of their culture.

B   In the early 1900s a businessman called Thomas Aldwell looked at the same river and saw something else. Its narrow valleys were ideal for producing electricity, which could help the small town of Port Angeles to grow. He found investors in Chicago, and in 1910 work began on the Elwha Dam. From 1913 it supplied power to a factory that turned wood into paper. As industry grew, more energy was needed, and by 1927 a second dam, at Glines Canyon, stood eight miles further up the river.

C   The electricity helped the local economy, but the builders had not included any way for fish to get past the walls. Salmon returning from the sea could now use only the last five miles of the river. The dams also stopped the sand, mud and stones which a river normally carries. Without this material, the banks below the dams were worn away and the places where fish laid their eggs were damaged. Even the beach at the mouth of the river began to disappear. For the Klallam people the losses were not only economic, because the new lakes covered several of their holy places.

D   By the 1980s salmon were in danger all over the region, and people had begun to ask whether dams should be allowed inside a national park. After years of political argument, Congress passed a law in 1992 which allowed the government to buy both dams and do whatever was necessary to bring the river back to life. Experts studied the possibilities and decided that only the complete removal of the dams would be enough. Even then, almost twenty years of planning followed. A new plant for cleaning water had to be built first, because the town used the river and the work was certain to make it dirty.

E   The largest dam removal in the history of the country began in September 2011. At Glines Canyon, machines on floating platforms broke up the top of the wall. Workers then cut spaces in it, first on one side and then on the other, so that the lake drained slowly. From time to time the work stopped for a while to let the dirty water clear. The Elwha Dam was gone after about six months, and the last part of the other was removed in 2014. More than a hundred years of sand and mud moved down the river. Much of it reached the sea, where it built up new land and pushed the shore out by over 400 metres.

F   The empty lakes left several hundred acres of bare ground. Park workers and volunteers wanted to prevent the soil from being washed away and to keep out foreign weeds. At first they allowed seeds to arrive naturally from the forest nearby. Later they added about 320,000 young plants, all of local kinds, which had been grown in the park's own greenhouse. They found that plants did best where the soil was fine, because it held more water and food. On the rougher ground, only certain flowers were able to succeed.

G   The fish did not wait. Salmon were seen above the old dams only months after the barriers had gone, and more than 70 miles of river are now open to them. The results are uneven, however. Chinook salmon have done best, while the numbers of two other kinds are still extremely low. Scientists follow the fish by swimming with them, by attaching small radios to them and by looking for traces of their genes in the water. They believe that a full recovery will take at least a generation, and perhaps longer. What they learn will be useful elsewhere, since few people have ever had the chance to watch a large river come back to life.
`, groups: [
    { do: 'Questions 1-5. Choose the correct heading for each paragraph. There are more headings than you need.', options: [['i', 'i. Helping plants to return'], ['ii', 'ii. The harm caused by the dams'], ['iii', 'iii. How the walls were taken down'], ['iv', 'iv. A disagreement between scientists'], ['v', 'v. The long road to a decision'], ['vi', 'vi. A source of power for a growing town'], ['vii', 'vii. The cost of clean water']], q: [
      ['Paragraph B', '@vi', 'Aldwell xây đập để làm điện cho thị trấn Port Angeles đang lớn lên.'],
      ['Paragraph C', '@ii', 'Cả đoạn kể tác hại: cá không đi qua được, bờ sông xói mòn, nơi linh thiêng bị ngập.'],
      ['Paragraph D', '@v', 'Từ những năm 1980, tới luật năm 1992, rồi gần hai mươi năm lập kế hoạch. Tiêu đề vii chỉ là một chi tiết.'],
      ['Paragraph E', '@iii', 'Đoạn này tả cách phá hai con đập.'],
      ['Paragraph F', '@i', 'Trồng lại cây trên đáy hồ cũ.'],
    ] },
    { do: 'Questions 6-9. TRUE, FALSE or NOT GIVEN?', q: [
      ['The Elwha Dam was built with money from investors in Chicago.', 'T', 'Đoạn B: "He found investors in Chicago".'],
      ['The builders of the dams made a path for the salmon.', 'F', 'Đoạn C: "had not included any way for fish to get past the walls".'],
      ['Most people in Port Angeles wanted to keep the dams.', 'N', 'Bài nói có tranh cãi chính trị, không nói phần lớn người dân nghĩ gì.'],
      ['The work at Glines Canyon continued without a break until it was finished.', 'F', 'Đoạn E: "From time to time the work stopped for a while".'],
    ] },
    { do: 'Questions 10-13. Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['From 1913 the Elwha Dam gave power to a factory that made ___.', '=paper', 'Đoạn B: "a factory that turned wood into paper".'],
      ['At first, seeds reached the empty lakes from the ___ nearby.', '=forest', 'Đoạn F: "seeds to arrive naturally from the forest nearby".'],
      ['The new plants came from a ___ that belonged to the park.', '=greenhouse', 'Đoạn F: "grown in the park\'s own greenhouse".'],
      ['Scientists attach small ___ to fish in order to follow them.', '=radios', 'Đoạn G: "attaching small radios to them". Phải có s.'],
    ] },
  ] },

{ id: 'r11', k: 'R', part: 2, t: 'Cities that make rain', min: 20, src: ['Urban Rain, NASA Earth Observatory, 2006', 'https://science.nasa.gov/earth/earth-observatory/urban-rain/'], tip: 'Bài khoa học khó hơn, giống Passage 2 hoặc 3. "Downwind" là phía gió thổi tới, "upwind" là phía gió thổi từ đó đến. Đừng dừng lâu ở một câu, 20 phút trôi rất nhanh.', p: `
A   On many summer afternoons, office workers in Washington, D.C., hurry to get home before the storm. The morning is clear, the air grows hot and heavy, and by four or five o'clock the clouds have piled up and the rain begins. Marshall Shepherd, a weather scientist who worked for NASA, watched this happen year after year. Most people worry about what the rain may do to the city. Shepherd became interested in the opposite question: what was the city doing to the rain?

B   He came to the subject by accident. In 2001 he was studying small weather systems along the southern coast of the United States, where wind from the sea often produces storms. His information came from a satellite called TRMM, launched in 1997 by NASA and the Japanese space agency, which carried the first rain radar in space. Radar on the ground can only see a limited area. The satellite could observe the whole of the tropics and some of the land beyond, and because it used a single instrument, one city could fairly be compared with another. As Shepherd looked at three years of records, he noticed something strange. Downwind of several cities, it rained more than it should. When he searched older studies, he found that scientists had suspected this for more than a century, but nobody had explained it.

C   Three things are needed for rain, Shepherd says. The air near the ground must be warmer than the air above it, so that it goes on rising once it starts. Something must push it upwards, such as a mountain or a cold front. Finally, there must be enough water in the air. As it rises the air cools, and the water turns into drops. A city may help with the first two. Concrete, steel and dark roads take in heat, machines add more, and there are few trees to cool the streets, so that a city can be six to eight degrees Fahrenheit warmer than the country around it.

D   Buildings may be just as important. Wind that crosses an open field of wheat moves in a straight line, but tall buildings slow it down and make it pile up. Shepherd compares this to two trains that crash into each other: the front ends go up. A third idea is that a city divides a storm in two. The halves travel around it and meet again on the other side, where the air is once more forced to rise.

E   Dirty air plays a more complicated part. Water needs something to collect on, and in nature this is usually dust, sea salt or pollen. Pollution from traffic and factories supplies far more particles, and much smaller ones. As a result the water is shared among many tiny drops, which may be too light to fall. In this way pollution can prevent rain. Over very warm ground, however, the opposite may happen, according to Tom Bell of NASA. The tiny drops are carried so high that they turn to ice, and this gives out heat. The air then climbs even faster, and like a vacuum cleaner the storm pulls in more wet air from below.

F   To test his idea, Shepherd and two colleagues chose five cities in the south that were not near mountains, large rivers or the sea, since all of these affect the weather themselves. They divided the map into squares and worked out the average rain for each. In the squares downwind of the cities, as much as 20 per cent more rain fell each hour than in those upwind. Shepherd then placed rain gauges around Atlanta for a year in order to check the satellite, and the two sets of figures agreed. Later, working with Steve Burian of the University of Utah, he turned to Houston. On a computer, the scientists were able to take the city away completely. On one day when rain had really fallen, the model without Houston produced almost none.

G   There is still disagreement about which cause matters most, and the answer may be different in different places. In Phoenix, which lies in a desert, warm air from the city seems to meet air that flows down from the mountains. Size matters too. When the model was given a much larger Houston of the future, the rain fell on the city itself instead of beyond it. All this has practical value. Farmers, engineers and people who plan cities need to know where the water will come down. Yet when Shepherd did his research, many of the computer programs used for daily weather forecasts did not include cities at all. If they did, he argued, people could be warned about dangerous floods more accurately, and lives could be saved.
`, groups: [
    { do: 'Questions 1-5. Which paragraph contains the following information?', options: letters('ABCDEFG'), q: [
      ['a comparison between moving air and a railway accident', '@D', 'Đoạn D: hai đoàn tàu đâm vào nhau, phần đầu bị đẩy lên.'],
      ['an explanation of how pollution may stop rain from falling', '@E', 'Đoạn E: quá nhiều hạt nhỏ, giọt nước quá nhẹ nên không rơi.'],
      ['the reasons why certain cities were selected for a study', '@F', 'Đoạn F: năm thành phố không gần núi, sông lớn hay biển.'],
      ['the advantages of one instrument over others', '@B', 'Đoạn B: radar trên vệ tinh nhìn được vùng rộng và so sánh công bằng giữa các thành phố.'],
      ['groups of people who could use the findings', '@G', 'Đoạn G: nông dân, kỹ sư, người quy hoạch thành phố.'],
    ] },
    { do: 'Questions 6-9. Choose the correct answer, A, B, C or D.', q: [
      ['What was Shepherd studying when he noticed the pattern?', ['small weather systems near the coast', 'the growth of southern cities', 'floods in Washington, D.C.', 'faults in radar on the ground'], 'Đoạn B: "studying small weather systems along the southern coast".'],
      ['Why did Shepherd put rain gauges around Atlanta?', ['to see whether the satellite was right', 'to find out where the storms began', 'to replace the satellite records', 'to compare Atlanta with Houston'], 'Đoạn F: "in order to check the satellite".'],
      ['What happened when the scientists removed Houston from the model?', ['There was hardly any rain.', 'The storm became stronger.', 'The rain moved to the sea.', 'The rain fell later in the day.'], 'Đoạn F: "the model without Houston produced almost none".'],
      ['What did the model suggest about a larger Houston?', ['Rain would fall on the city itself.', 'The city would become drier.', 'Rain would fall further from the city.', 'The wind would divide around the city.'], 'Đoạn G: "the rain fell on the city itself instead of beyond it".'],
    ] },
    { do: 'Questions 10-13. Complete the summary. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['For rain to form, the air near the ground must be ___ than the air above.', '=warmer', 'Đoạn C: "must be warmer than the air above it".'],
      ['Cities are hot partly because they have few ___.', '=trees', 'Đoạn C: "there are few trees to cool the streets".'],
      ['In nature, water collects on dust, salt or ___.', '=pollen', 'Đoạn E: "dust, sea salt or pollen".'],
      ['When tiny drops become ice, they give out ___.', '=heat', 'Đoạn E: "they turn to ice, and this gives out heat".'],
    ] },
  ] },

{ id: 'r12', k: 'R', part: 3, t: 'Is there too much choice?', min: 20, tip: 'Bài này giống Passage 3: các nhà nghiên cứu không đồng ý với nhau. Ghi nhanh cạnh mỗi tên người một câu: họ tin gì. Sau đó mới làm phần nối ý với người.', p: `
A   Most of us would say that choice is a good thing. Economists have usually agreed. A person who can choose between thirty products, they reason, must be at least as happy as a person who can choose between three, since the extra products can simply be ignored. The modern supermarket is built on this belief. So are many ideas about schools, health care and pensions, where giving people more options is often presented as a way of respecting them.

B   In 2000 the psychologists Sheena Iyengar and Mark Lepper published an experiment that seemed to show the opposite. In an expensive food shop in California, they set up a table where customers could taste jam. At some hours the table offered 24 kinds, and at others only six. The larger display attracted more people. When it came to buying, however, the result was reversed. About 30 per cent of those who had stopped at the small display bought a jar, compared with only 3 per cent of those who had seen the large one. Too many options, it appeared, had prevented people from making up their minds.

C   The story spread far beyond universities, and one of the people who made it famous was Barry Schwartz. In a popular book of 2004, he argued that choice can harm us even when we do manage to decide. Every option that we reject continues to trouble us, because we can easily imagine that it would have been better. With so many products available, we also expect one of them to be perfect, and when it is not, we blame ourselves. Schwartz divided people into two types. Some look for something that is good enough and then stop. Others must examine everything in order to find the best. The second group, he claimed, often get better results but feel worse about them.

D   Then came the doubts. In 2010 Benjamin Scheibehenne and his colleagues collected fifty experiments on the subject, including several that had never been published. Some had found that a large number of options was harmful, others that it was helpful, and when all of them were put together the average effect was close to zero. This did not mean that the jam experiment was false, but it suggested that it could not be treated as a general law. Critics also pointed out that shops which reduce their range do not usually see their sales rise ten times.

E   Was there really nothing to explain? Alexander Chernev thought that the wrong question had been asked. In a study published in 2015, he and two others looked again at the evidence and asked not whether too much choice is a problem, but when. They found four conditions that mattered. Choice becomes a burden when the options are difficult to compare, when the decision itself is hard, for example because time is short, when people do not know what they like, and when they want to finish the task quickly. A coffee lover standing before forty kinds of coffee is in heaven. A tired visitor who only wants something hot is not.

F   For those who design shops, forms and websites, this is more useful than a simple rule. Often the solution is not to remove options but to arrange them. Forty films in one long list are tiring, while the same forty in five groups are easy to look through. Another method is to suggest an answer that applies if a person does nothing. The effect can be enormous. In 2003 Eric Johnson and Daniel Goldstein compared European countries with different systems for giving organs after death. Where people had to sign a form in order to join, few did. Where they were included unless they objected, almost everyone stayed in. The choice was the same in both cases, and only the starting point was different.

G   Such methods raise a question of their own. If the person who writes the form can guide the result so easily, how free is the choice? Some writers fear that companies will use the same tools to sell us things we do not need. Yet some starting point is always necessary, and a list must have some order. A more honest position, perhaps, is to admit that no arrangement is neutral, and to ask in whose interest it was made. The number of jars on the table was never the whole story. What matters is whether somebody has helped us to tell them apart.
`, groups: [
    { do: 'Questions 1-4. Choose the correct answer, A, B, C or D.', q: [
      ['According to paragraph A, why have economists supported more choice?', ['People can ignore what they do not want.', 'It makes products cheaper.', 'It helps small companies to grow.', 'People enjoy comparing products.'], 'Đoạn A: "the extra products can simply be ignored".'],
      ['What did the jam experiment show about the large display?', ['It drew more people but sold less.', 'It was visited by fewer people.', 'It sold as much as the small one.', 'It made customers stay longer.'], 'Đoạn B: "attracted more people", nhưng chỉ 3 phần trăm mua.'],
      ['What did the study of fifty experiments suggest?', ['The jam result does not apply everywhere.', 'The jam experiment had been invented.', 'More choice is always helpful.', 'Published studies were badly planned.'], 'Đoạn D: "it could not be treated as a general law".'],
      ['What is the writer\'s conclusion in the final paragraph?', ['We should ask who benefits from the way options are arranged.', 'Companies should offer fewer products to help their customers.', 'Forms should be designed without any starting point.', 'People are able to choose freely in most cases.'], 'Đoạn G: "to ask in whose interest it was made". In somebody\'s interest là có lợi cho ai đó.'],
    ] },
    { do: 'Questions 5-9. Match each statement with the correct person or people.', options: [['A', 'A. Iyengar and Lepper'], ['B', 'B. Barry Schwartz'], ['C', 'C. Benjamin Scheibehenne'], ['D', 'D. Alexander Chernev'], ['E', 'E. Johnson and Goldstein']], q: [
      ['People who search for the best option may be less satisfied.', '@B', 'Đoạn C: nhóm thứ hai "often get better results but feel worse about them".'],
      ['The important thing is to know in which situations choice causes problems.', '@D', 'Đoạn E: hỏi "not whether too much choice is a problem, but when".'],
      ['What happens when people do nothing has a strong influence on the result.', '@E', 'Đoạn F: nơi mọi người được tính sẵn trừ khi phản đối thì gần như ai cũng ở lại.'],
      ['Taken together, the studies show almost no effect.', '@C', 'Đoạn D: "the average effect was close to zero".'],
      ['Customers were more likely to buy when they saw fewer products.', '@A', 'Đoạn B: 30 phần trăm so với 3 phần trăm.'],
    ] },
    { do: 'Questions 10-13. Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['When a product is not perfect, Schwartz says that people ___ themselves.', '=blame', 'Đoạn C: "we blame ourselves".'],
      ['Choice can be a burden if options are hard to ___.', '=compare', 'Đoạn E: "difficult to compare".'],
      ['A long list of films is easier to use when it is divided into ___.', '=groups', 'Đoạn F: "the same forty in five groups are easy to look through".'],
      ['The writer believes that no arrangement is completely ___.', '=neutral', 'Đoạn G: "no arrangement is neutral".'],
    ] },
  ] },

{ id: 'l7', k: 'L', t: 'Part 1: Lost property', min: 10, tip: 'Trước khi nghe, đoán loại từ của từng chỗ trống: tên, số, màu hay đồ vật. Số điện thoại và tên riêng chỉ đọc một lần trong đề thật.', s: [
    ['A', 'Good afternoon, City Trains lost property office. How can I help?'],
    ['B', 'Hello. I left my bag on a train yesterday, and I am hoping that someone has found it.'],
    ['A', 'I am sorry to hear that. Let me take some details. What is your name?'],
    ['B', 'Laura Benton. That is B, E, N, T, O, N.'],
    ['A', 'Thank you. And a phone number?'],
    ['B', 'It is 0 7 7, 4 1 2, 9 6 5.'],
    ['A', 'Which train were you on?'],
    ['B', 'I was going to Oxford. I usually take the 8:15 train, but yesterday I was late, so it was the 8:45.'],
    ['A', 'The 8:45. And where were you sitting?'],
    ['B', 'Near the front, in the second carriage. I put the bag under the seat, and I forgot it because I was talking on the phone.'],
    ['A', 'It happens every day. What does the bag look like?'],
    ['B', 'It is a small backpack. It is dark green, with a black pocket on the front.'],
    ['A', 'Is it made of leather?'],
    ['B', 'No, it is cotton. It is quite old.'],
    ['A', 'And what was inside?'],
    ['B', 'My lunch, but that is not important. There was a pair of glasses, and a library book. I am most worried about the camera, because it was a present from my father.'],
    ['A', 'I understand. Was there any money in it?'],
    ['B', 'No, my purse was in my coat, luckily.'],
    ['A', 'Good. Now, I can see that three bags came in last night. One of them is green, but I have to check it. Is there anything with your name on it?'],
    ['B', 'Yes, there is a card from my gym in the pocket.'],
    ['A', 'Perfect. I will look for that. If it is yours, you can collect it from our office at Central Station. We are next to the bank.'],
    ['B', 'Is there anything to pay?'],
    ['A', 'Yes, there is a charge of 5 pounds for a bag. It was 3 pounds last year, but it has gone up.'],
    ['B', 'That is fine. When are you open?'],
    ['A', 'From nine until half past five, Monday to Saturday. Please bring some identification, such as a driving licence.'],
    ['B', 'I will. And if the bag is not there?'],
    ['A', 'We keep everything for 60 days, so call us again next week. I will ring you this evening in any case.'],
    ['B', 'Thank you so much for your help.'],
  ], groups: [{ do: 'Questions 1-10. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
    ['Name: Laura ___', '=benton', 'Đánh vần: B, E, N, T, O, N.'],
    ['Time of the train: ___', '=8:45|8.45', '"I usually take the 8:15 train", nhưng hôm qua trễ nên đi chuyến 8:45.'],
    ['The bag was left under the ___.', '=seat', '"I put the bag under the seat".'],
    ['Colour of the bag: dark ___', '=green', '"It is dark green, with a black pocket". Màu đen chỉ là cái túi nhỏ.'],
    ['The bag is made of ___.', '=cotton', 'Không phải da: "No, it is cotton".'],
    ['Most important thing in the bag: a ___', '=camera', '"I am most worried about the camera".'],
    ['Her name is on a card from her ___.', '=gym', '"a card from my gym in the pocket".'],
    ['The office is next to the ___.', '=bank', '"We are next to the bank".'],
    ['Charge: £___', '=5|five', 'Năm ngoái là 3 bảng, nay là 5.'],
    ['Bags are kept for ___ days.', '=60|sixty', '"We keep everything for 60 days".'],
  ] }] },

{ id: 'l8', k: 'L', t: 'Part 2: A walk around a museum', min: 10, tip: 'Người nói thường nhắc cả ba lựa chọn, nhưng chỉ một cái đúng với câu hỏi. Khi nghe "but" hoặc "however", hãy chú ý ngay phần sau.', s: [
    ['A', 'Good morning, everyone, and welcome to the Museum of the Sea. My name is Peter, and I am one of the guides here.'],
    ['A', 'Before you go in, let me tell you a little about the building. Many visitors think it was a church, because of the tall windows. In fact it was a fish market until 1970.'],
    ['A', 'After that it stood empty for ten years, and then the city bought it and opened the museum.'],
    ['A', 'We have just finished some important changes. Last year we made the cafe bigger, and this spring we put in a new lift.'],
    ['A', 'So for the first time, visitors in wheelchairs can reach every floor.'],
    ['A', 'Now, tickets. The museum itself is free, as it has always been. The only thing you pay for is the film about whales, which costs 4 pounds.'],
    ['A', 'It lasts twenty minutes, and it starts every hour. I recommend the one at eleven, because the later ones are often full of school groups.'],
    ['A', 'Let me describe what you will find. On the ground floor, on your left, is the boat hall. Children love it, because they can climb into a real fishing boat.'],
    ['A', 'On your right is the shop. Please leave that until the end, because large bags are not allowed upstairs.'],
    ['A', 'On the first floor we have our collection of maps. Some of them are more than four hundred years old, so the light is kept low to protect them.'],
    ['A', 'You may take photographs everywhere else in the museum, but not in that room, please.'],
    ['A', 'The second floor is about life under the water. This is my own favourite, because of the tank with more than two hundred fish. They are fed at half past two, and it is well worth watching.'],
    ['A', 'Finally, on the top floor, there is a small room where you can listen to sailors telling their own stories. We recorded them ourselves, over about six years.'],
    ['A', 'From there a door leads out to the roof. You get a wonderful view of the harbour, but if there is a strong wind, we have to close it.'],
    ['A', 'A few practical things. If you have a coat or an umbrella, you can leave it in the lockers near the entrance. You need a coin for the locker, but you get it back.'],
    ['A', 'The cafe is behind the boat hall. It serves hot food until two, and after that there are only drinks and cakes.'],
    ['A', 'If you would like to know more, ask at the desk for an audio guide. It comes in eight languages, and this month it is free for students.'],
    ['A', 'We also have a drawing competition for children under twelve. The first prize is a day on a sailing boat with the whole family.'],
    ['A', 'The museum closes at five today. I hope that you enjoy your visit.'],
  ], groups: [
    { do: 'Questions 1-6. Choose the correct answer, A, B or C.', q: [
      ['What was the building in the past?', ['a fish market', 'a church', 'a school'], '"In fact it was a fish market until 1970". Nhiều người tưởng là nhà thờ.'],
      ['What did the museum add this spring?', ['a lift', 'a cafe', 'a new entrance'], '"this spring we put in a new lift". Quán cà phê được mở rộng năm ngoái.'],
      ['What must visitors pay for?', ['the film', 'the museum ticket', 'the map room'], '"The only thing you pay for is the film about whales".'],
      ['Why does Peter recommend the film at eleven?', ['It is less crowded.', 'It is cheaper.', 'It is longer.'], '"the later ones are often full of school groups".'],
      ['Where are photographs not allowed?', ['in the map room', 'in the boat hall', 'near the fish tank'], '"You may take photographs everywhere else in the museum, but not in that room".'],
      ['When is the roof closed?', ['when it is windy', 'when it is raining', 'when it is busy'], '"if there is a strong wind, we have to close it".'],
    ] },
    { do: 'Questions 7-10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
      ['To use a locker you need a ___.', '=coin', '"You need a coin for the locker".'],
      ['The cafe serves hot food until ___.', '=2|two', '"It serves hot food until two".'],
      ['The audio guide is free this month for ___.', '=students', '"this month it is free for students". Phải có s.'],
      ['The museum has a ___ competition for children.', '=drawing', '"a drawing competition for children under twelve".'],
    ] },
  ] },

{ id: 'l9', k: 'L', t: 'Part 3: Choosing a research project', min: 10, tip: 'Part 3 hỏi ý kiến: ai thích gì, ai lo gì, cuối cùng cả hai quyết định gì. Đừng chọn ý được nêu ra rồi bị bác.', s: [
    ['A', 'Hi, Daniel. Have you thought about our geography project? We have to tell Doctor Lewis our topic on Friday.'],
    ['B', 'Yes, I have. My first idea was tourism on the coast, but half of the class is doing that.'],
    ['A', 'I know. I would like something about food. We throw away so much of it.'],
    ['B', 'Food waste in general is a huge subject, Sara. We only have 3,000 words.'],
    ['A', 'Then let us make it smaller. How about food waste in the university restaurant? We can go there every day.'],
    ['B', 'That is a good idea. It is close, and it costs us nothing. Is there enough to read, though?'],
    ['A', 'I looked in the library this morning. There are plenty of articles about homes and supermarkets, but only two about universities.'],
    ['B', 'That might be an advantage. It means that our project would add something new.'],
    ['A', 'True. So how do we collect the information? We could interview the students.'],
    ['B', 'I am not sure. People feel guilty about waste, so they may not give honest answers. I would rather weigh it.'],
    ['A', 'Weigh the food that people leave on their plates?'],
    ['B', 'Yes. The kitchen staff could put it in one box, and we weigh the box after lunch each day.'],
    ['A', 'I like that. We would need permission from the manager. My cousin works there, so I can ask her who to speak to.'],
    ['B', 'Great. How long should we do it for? A week?'],
    ['A', 'The menu changes every week, so one week would not tell us much. I would say three.'],
    ['B', 'All right, three weeks. And then what do we compare?'],
    ['A', 'We could try a small change in the middle. For example, in the second week they could use smaller plates.'],
    ['B', 'I have read about that. In one hotel it reduced waste by about 20 per cent.'],
    ['A', 'In the third week they could go back to the usual plates, and we see whether the waste goes up again.'],
    ['B', 'That is clever. My only worry is the weather. When it is sunny, many students eat outside in the park.'],
    ['A', 'Then we must also count the customers each day. The cash desk will have the number.'],
    ['B', 'Good point. Who will write what? I am happy to do the tables and charts.'],
    ['A', 'Fine, and I will write the introduction. We can do the conclusion together.'],
    ['B', 'Doctor Lewis said that last year many groups lost marks because their references were not complete.'],
    ['A', 'Yes, so let us write down every source from the beginning. I will make a shared document tonight.'],
    ['B', 'Perfect. Shall we meet again on Thursday, before we see her?'],
    ['A', 'Yes. Let us meet in the library at ten.'],
  ], groups: [
    { do: 'Questions 1-6. Choose the correct answer, A, B or C.', q: [
      ['Why does Daniel reject the topic of tourism?', ['Many other students have chosen it.', 'It is too expensive to study.', 'He does not find it interesting.'], '"half of the class is doing that".'],
      ['What does Daniel think about the small number of articles?', ['It could be a good thing.', 'It will make the project impossible.', 'It shows that the topic is boring.'], '"That might be an advantage".'],
      ['Why does Daniel not want to interview students?', ['They may not tell the truth.', 'They will be too busy.', 'He is too shy.'], '"they may not give honest answers".'],
      ['Why do they decide to collect information for three weeks?', ['The menu is different every week.', 'The teacher asked for three weeks.', 'The kitchen is closed on some days.'], '"The menu changes every week, so one week would not tell us much".'],
      ['What will be different in the second week?', ['the size of the plates', 'the price of the food', 'the place where students eat'], '"in the second week they could use smaller plates".'],
      ['Why did some groups lose marks last year?', ['Their references were incomplete.', 'Their work was over the word limit.', 'They handed in their work late.'], '"their references were not complete". Not complete đồng nghĩa với incomplete.'],
    ] },
    { do: 'Questions 7-10. Complete the notes. Write ONE WORD ONLY for each answer.', q: [
      ['Sara will ask her ___ who to speak to.', '=cousin', '"My cousin works there, so I can ask her who to speak to".'],
      ['In good weather many students eat in the ___.', '=park', '"many students eat outside in the park".'],
      ['Sara will write the ___.', '=introduction', '"I will write the introduction". Phần kết luận viết chung.'],
      ['They will meet again on ___.', '=thursday', '"Shall we meet again on Thursday". Thứ Sáu là ngày báo đề tài.'],
    ] },
  ] },

{ id: 'l10', k: 'L', t: 'Part 4: Lecture on noise and animals', min: 10, src: ['Effects of Noise on Wildlife, National Park Service (Mỹ)', 'https://www.nps.gov/subjects/sound/effects_wildlife.htm'], tip: 'Bài giảng đi theo từng con vật: chim, ếch, dơi. Mỗi khi người nói đổi sang con vật khác là chuyển sang câu hỏi tiếp theo.', s: [
    ['A', 'Good morning. Last week we looked at light, and today we turn to noise. I want to show you how sounds made by people affect wild animals.'],
    ['A', 'Let us start with the reason why sound matters. Animals use it to find a partner, to protect their young and to hear danger.'],
    ['A', 'When the background becomes louder, the area in which an animal can hear is smaller. Scientists call this masking.'],
    ['A', 'Imagine an owl on a branch. On a quiet night it can hear a mouse a long way off. Near a busy road, it hears only what is close.'],
    ['A', 'Now, how do animals react? Some change the time when they are active.'],
    ['A', 'In noisy cities, for example, some robins have begun to sing at night, because the streets are quieter then.'],
    ['A', 'Others change the sound itself. In Australia, researchers studied a kind of frog that lives near roads.'],
    ['A', 'Where the traffic was heavy, the males called at a higher pitch, so that they could be heard above the cars.'],
    ['A', 'This solves one problem, but it may create another. The females prefer a low call, because it usually comes from a large male with more experience.'],
    ['A', 'A third group of animals simply leaves. Some bats find insects by listening for their footsteps, and these bats avoid hunting near roads.'],
    ['A', 'In the desert, an animal called the pronghorn keeps away from places where military jets often fly.'],
    ['A', 'You may think that national parks are quiet. Unfortunately, that is not always true.'],
    ['A', 'In one part of Yellowstone, planes raised the sound level by up to 5 decibels at busy times. That does not sound like much.'],
    ['A', 'However, it can reduce the area in which a hunter hears its prey by as much as 70 per cent.'],
    ['A', 'Noise is also a cause of stress. On its own, this may not kill an animal.'],
    ['A', 'But if you add a hard winter, disease or a lack of food, the effect on the whole population can be serious.'],
    ['A', 'So what can be done? Parks can ask visitors to turn off their engines when they stop.'],
    ['A', 'Some parks have replaced private cars with buses, and this reduces noise as well as pollution.'],
    ['A', 'Unlike many other kinds of damage, noise has one great advantage. When you stop it, it disappears at once.'],
    ['A', 'For next time, please read the article about whales, and think about how noise travels under water.'],
  ], groups: [{ do: 'Questions 1-10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
    ['Animals use sound to find a partner, protect their young and hear ___.', '=danger', '"to protect their young and to hear danger".'],
    ['Near a busy ___, an owl hears only what is close.', '=road', '"Near a busy road, it hears only what is close".'],
    ['In noisy cities some robins sing at ___.', '=night', '"some robins have begun to sing at night".'],
    ['Frogs near heavy traffic call at a ___ pitch.', '=higher', '"the males called at a higher pitch".'],
    ['Female frogs prefer a ___ call.', '=low', '"The females prefer a low call".'],
    ['Some bats find ___ by listening for their footsteps.', '=insects', '"Some bats find insects by listening for their footsteps".'],
    ['The pronghorn avoids places where military ___ fly.', '=jets', '"where military jets often fly". Phải có s.'],
    ['Extra noise can reduce the hearing area of a hunter by up to ___ per cent.', '=70|seventy', '"by as much as 70 per cent". Số 5 là số decibel.'],
    ['Some parks have replaced cars with ___.', '=buses', '"replaced private cars with buses".'],
    ['Next week: noise and ___', '=whales', '"please read the article about whales".'],
  ] }] },
];
