// Đề luyện theo khuôn IELTS Academic, câu hỏi tự soạn. Bài đọc có src là bài của cơ quan chính phủ Mỹ (thuộc phạm vi công cộng), đã rút gọn. Cách ghi câu hỏi: xem data1.js.
// Thêm một kiểu: "@B" là chọn B trong danh sách options của nhóm.
const PARAS = (s) => [...s].map((c) => [c, `Đoạn ${c}`]);

export const words = `
retain|giữ lại, ghi nhớ được|We retain more when we test ourselves.
decline|suy giảm; sự suy giảm|Memory declines sharply within a day.
subsequent|tiếp theo, sau đó|Subsequent studies confirmed the result.
substantial|đáng kể, lớn|The policy requires substantial investment.
contradict|mâu thuẫn với|The findings contradict popular belief.
interval|khoảng cách thời gian|Review the words at longer intervals.
phenomenon|hiện tượng|Urban heat is a well-known phenomenon.
deliberate|có chủ ý|Progress requires deliberate practice.
absorb|hấp thụ|Dark surfaces absorb heat.
vegetation|thảm thực vật|Vegetation cools the surrounding air.
moisture|hơi ẩm|Leaves release moisture.
density|mật độ|Population density is high in the centre.
vulnerable|dễ bị tổn thương|Elderly people are vulnerable to heat.
mitigate|giảm nhẹ (tác hại)|Trees can mitigate the effects of heat.
implement|thực hiện, triển khai|The city implemented the plan in 2016.
maintenance|sự bảo trì|Green roofs need regular maintenance.
initiative|sáng kiến, chương trình|The initiative created new jobs.
outweigh|lớn hơn, quan trọng hơn|The benefits outweigh the costs.
inevitable|không thể tránh khỏi|Some forgetting is inevitable.
widespread|phổ biến rộng rãi|There is widespread support for the plan.
evidence|bằng chứng (không đếm được)|There is strong evidence for this claim.
conventional|thông thường, truyền thống|Conventional roofs are dark.
alternative|lựa chọn thay thế|Bamboo is an alternative to steel.
adapt to|thích nghi với|Cities must adapt to hotter summers.`;

const chart = (() => {
  const X = [2000, 2005, 2010, 2015, 2020];
  const S = [['Northland', [42, 61, 78, 88, 93], '#8ea2ff'], ['Eastia', [12, 24, 47, 69, 84], '#5fcf92'], ['Sudara', [3, 6, 14, 31, 52], '#f2b84b']];
  const x = (i) => 45 + i * 105;
  const y = (v) => 230 - v * 2;
  return `<figure><figcaption>Percentage of households with internet access in three countries, 2000-2020</figcaption>
<svg viewBox="0 0 560 262" role="img" aria-label="${S.map(([n, v]) => `${n}: ${v.map((p, i) => `${X[i]} ${p}%`).join(', ')}`).join('. ')}">
${[0, 25, 50, 75, 100].map((v) => `<path d="M45 ${y(v)}H465" stroke="#33363f"/><text x="36" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('')}
${X.map((t, i) => `<text x="${x(i)}" y="253" text-anchor="middle">${t}</text>`).join('')}
${S.map(([n, v, c]) => `<polyline points="${v.map((p, i) => `${x(i)},${y(p)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5"/>${v.map((p, i) => `<circle cx="${x(i)}" cy="${y(p)}" r="3.5" fill="${c}"/>`).join('')}<text x="475" y="${y(v[4]) + 4}" style="fill:${c}">${n}</text>`).join('')}
</svg></figure>`;
})();

export default [
{ id: 'r1', k: 'R', part: 2, t: 'Why we forget', min: 20, tip: 'Mục tiêu band 6.5: đúng khoảng 9 trên 13 câu trong 20 phút. Matching headings hỏi ý chính cả đoạn, nên đọc câu đầu và câu cuối của đoạn trước. Đừng chọn tiêu đề chỉ vì thấy trùng một từ.', p: `
A   In 1885, the German psychologist Hermann Ebbinghaus published the results of an unusual series of experiments in which he was the only participant. He wanted to study memory in its purest form, so he invented more than two thousand meaningless syllables, such as "ZOF" and "WID", and spent years learning lists of them by heart. He then measured how much effort he needed to relearn each list after different periods of time. Because the syllables had no meaning, he believed that his previous knowledge could not influence the results.

B   What he discovered is now known as the forgetting curve. Memory did not fade at a steady rate. Instead, the greatest loss took place almost immediately: within an hour, more than half of the benefit of his study had disappeared. After the first day, however, the decline became much slower, and what remained after a week was not very different from what remained after a month. Later researchers have repeated his work with larger groups and have found curves of a strikingly similar shape.

C   Ebbinghaus also noticed something more encouraging. When he spread his practice over several days, he needed far fewer repetitions than when he completed it all in one session. This advantage, called the spacing effect, has since been demonstrated in hundreds of studies involving everything from foreign vocabulary to surgical skills. The ideal gap between sessions depends on how long the information is needed. A student whose examination is a week away should review after a day or so, whereas someone who hopes to remember a fact for a year would do better to wait several weeks.

D   A second powerful technique is self-testing. In a well-known study published in 2006, Henry Roediger and Jeffrey Karpicke asked students to read a short passage. Some of them then read it again, while others tried to write down everything they could recall. Five minutes later, those who had reread the text performed slightly better. A week later the position was reversed, and the students who had tested themselves remembered considerably more. The act of searching for an answer, it seems, does not simply measure a memory but strengthens it.

E   If these methods are so effective, why do so few learners use them? One explanation is that they feel unpleasant. Rereading a chapter is comfortable, and the text soon becomes familiar, which students easily mistake for knowledge. Testing, by contrast, exposes mistakes. In one experiment, volunteers studied the styles of different painters, seeing either several works by one artist together or works by many artists mixed. The mixed order produced better results, yet most participants insisted that the other method had helped them more, even after they had seen their own scores.

F   It would be wrong, however, to regard forgetting merely as a failure. Some scientists argue that a memory which kept every detail would be a burden, since we would struggle to separate what is important from what is trivial. Letting go of outdated information, such as an old telephone number, allows us to find the current one more quickly. From this point of view, the aim of good study is not to defeat forgetting but to work with it, returning to an idea at the moment when it is about to slip away.

G   Technology has made this easier to organise. A number of computer programs now record how well a user remembers each item and calculate when it should next appear. Words which cause no difficulty are shown less and less often, while those which are repeatedly forgotten return the following day. Such programs are popular with medical students, who must learn thousands of terms, and with people studying foreign languages. Even so, teachers warn against expecting too much from them. A schedule can bring a word back at the right time, but it cannot supply the context that gives the word its meaning. Facts that are connected to a story, a picture or an existing interest are easier to recover than facts learned in isolation, as Ebbinghaus himself suspected. When he memorised lines of poetry instead of his invented syllables, he needed only about a tenth of the effort.`,
  groups: [
    { do: 'Questions 1-5. Choose the correct heading for each paragraph. There are more headings than you need.', options: [['i', 'i. The advantages of a limited memory'], ['ii', 'ii. An experiment with a single subject'], ['iii', 'iii. A rapid loss followed by a slower one'], ['iv', 'iv. How recalling information makes it last'], ['v', 'v. Why learners prefer weaker methods'], ['vi', 'vi. The influence of age on memory'], ['vii', 'vii. The benefits of dividing up practice']], q: [
      ['Paragraph B', '@iii', '"the greatest loss took place almost immediately... After the first day, however, the decline became much slower".'],
      ['Paragraph C', '@vii', '"spread his practice over several days" được viết lại thành dividing up practice.'],
      ['Paragraph D', '@iv', 'Ý chính: tự kiểm tra làm trí nhớ mạnh hơn ("strengthens it").'],
      ['Paragraph E', '@v', 'Cả đoạn trả lời câu "why do so few learners use them?". Thí nghiệm về tranh chỉ là ví dụ.'],
      ['Paragraph F', '@i', '"a memory which kept every detail would be a burden": quên cũng có lợi. Tiêu đề ii thuộc đoạn A.'],
    ] },
    { do: 'Questions 6-9. TRUE, FALSE or NOT GIVEN?', q: [
      ['Ebbinghaus used meaningless syllables to avoid the influence of what he already knew.', 'T', 'Đoạn A: "his previous knowledge could not influence the results".'],
      ['Later studies have produced results that differ greatly from those of Ebbinghaus.', 'F', 'Đoạn B: "curves of a strikingly similar shape", tức là rất giống.'],
      ['Roediger and Karpicke\'s students were paid to take part in the study.', 'N', 'Bài không nhắc gì đến việc trả tiền.'],
      ['Most people in the painting experiment judged correctly which method was better for them.', 'F', 'Đoạn E: cách trộn lẫn tốt hơn, nhưng phần lớn khẳng định cách kia giúp họ hơn.'],
    ] },
    { do: 'Questions 10-13. Complete the summary. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['Spacing helps people learn foreign vocabulary and even ___ skills.', '=surgical', 'Đoạn C: "from foreign vocabulary to surgical skills".'],
      ['If you need a fact for a year, you should wait several ___ before reviewing it.', '=weeks', 'Đoạn C: "wait several weeks". Phải có s.'],
      ['Reading a text again makes it seem ___, and students confuse this with knowledge.', '=familiar', 'Đoạn E: "the text soon becomes familiar, which students easily mistake for knowledge". Mistake for đồng nghĩa với confuse with.'],
      ['Some scientists believe that remembering every detail would be a ___.', '=burden', 'Đoạn F: "would be a burden".'],
    ] },
  ] },

{ id: 'r2', k: 'R', part: 3, t: 'Cooling the city', min: 20, tip: 'Mục tiêu band 6.5: đúng khoảng 9 trên 13 câu trong 20 phút. Câu hỏi "which paragraph contains" không theo thứ tự bài, nên làm sau cùng. Câu hoàn thành câu thì theo thứ tự.', p: `
A   Anyone who has walked from a park into a busy shopping street on a summer afternoon has felt the difference. Cities are hotter than the land around them, sometimes by several degrees, and the gap is often widest at night. The phenomenon is not new. In the early nineteenth century Luke Howard, an amateur scientist better known for naming the clouds, compared temperatures in London with those in the nearby countryside and concluded that the capital was artificially warm.

B   Several causes work together. Materials such as asphalt and concrete absorb energy from the sun during the day and release it slowly after dark. Tall buildings trap this heat and block the wind. Vehicles, factories and air conditioners add more warmth of their own. Above all, cities lack vegetation. Plants cool the air by releasing moisture through their leaves, a process that uses energy which would otherwise raise the temperature. When a field is covered with a car park, this natural cooling system is lost.

C   The consequences go beyond discomfort. Heatwaves kill more people in many countries than storms or floods do, although their victims rarely appear in dramatic photographs. Elderly people and those who work outdoors are particularly vulnerable. The burden is also shared unequally: poorer districts tend to have fewer trees, more traffic and homes with little insulation. Residents who cannot afford air conditioning suffer most, while those who can afford it push hot air into the street and make the problem slightly worse for everyone else.

D   Some of the simplest remedies involve colour. A conventional dark roof can become extremely hot in the sun, whereas a white one reflects much of the light and stays far cooler. Several cities have therefore encouraged owners to paint their roofs. Los Angeles has gone further and tested a pale coating on some of its roads. The surfaces did become cooler, but researchers found that people walking on them at midday could feel hotter, since the reflected light struck their bodies instead. Such results suggest that solutions must be tested in real streets and not only in laboratories.

E   Planting is more expensive but offers wider benefits. The Colombian city of Medellin began creating a network of green corridors in 2016, lining roads and waterways with thousands of trees and smaller plants. Local people from disadvantaged backgrounds were trained as gardeners to look after them. City officials have reported a fall of around two degrees in the areas concerned, and the corridors have also attracted birds and insects. Nevertheless, trees are not a quick answer. A young tree provides little shade for its first ten years or so, and many die early because nobody has budgeted for water and maintenance.

F   Planners increasingly agree that no single measure is enough. Shade matters most where people walk or wait, for example at bus stops, while reflective materials are better suited to large roofs that nobody sees. What is needed is a map showing where heat and vulnerable residents are found together, so that limited funds can be spent where they will save lives. Cities cannot avoid hotter summers altogether, but they can decide who will be protected from them.

G   There are signs that attitudes are changing. A growing number of cities have appointed a senior official whose only responsibility is heat, much as others have long employed people to prepare for floods. These officials open cool public buildings during heatwaves, send warnings to residents and check that new housing is designed for the climate of the future rather than that of the past. Critics reply that such posts achieve little without a budget, and that politicians prefer projects which can be photographed to quiet improvements such as better insulation. Both sides nevertheless accept that delay is costly. A building put up today may stand for sixty years or more, and correcting a poor design later is almost always more expensive than getting it right at the beginning.`,
  groups: [
    { do: 'Questions 1-4. Which paragraph contains the following information?', options: PARAS('ABCDEFG'), q: [
      ['a measure that had an unexpected effect on pedestrians', '@D', 'Đoạn D: đường phủ màu nhạt mát hơn nhưng người đi bộ lại thấy nóng hơn. Pedestrians là people walking.'],
      ['an early comparison of urban and rural temperatures', '@A', 'Đoạn A: Luke Howard so sánh London với nông thôn đầu thế kỷ 19.'],
      ['a suggestion for deciding where money should be used', '@F', 'Đoạn F: bản đồ để "limited funds can be spent where they will save lives".'],
      ['an example of employment created by an environmental project', '@E', 'Đoạn E: người dân khó khăn được đào tạo làm người chăm cây.'],
    ] },
    { do: 'Questions 5-8. Choose the correct answer, A, B, C or D.', q: [
      ['According to paragraph B, what is the main reason why cities are hot?', ['They have too few plants.', 'They contain too many vehicles.', 'Their buildings are too tall.', 'They use too much air conditioning.'], '"Above all, cities lack vegetation." Above all nghĩa là trên hết. Ba ý kia có nhắc, nhưng không phải nguyên nhân chính.'],
      ['What does the writer say about deaths caused by heatwaves?', ['They receive less attention than they deserve.', 'They are lower than deaths from floods.', 'They mostly occur in cold countries.', 'They are falling because of air conditioning.'], '"their victims rarely appear in dramatic photographs": ít được chú ý dù số người chết nhiều hơn.'],
      ['The writer mentions air conditioning in paragraph C to show that', ['one group\'s solution can harm others.', 'poor districts use too much electricity.', 'modern homes need less insulation.', 'technology has solved the problem.'], 'Người có máy lạnh đẩy hơi nóng ra đường, "make the problem slightly worse for everyone else".'],
      ['What is the writer\'s main point in paragraph F?', ['Different places need different solutions.', 'Reflective roofs are better than trees.', 'Cities will not become hotter in future.', 'Every street should receive equal funding.'], '"no single measure is enough", rồi nêu nơi hợp với từng cách.'],
    ] },
    { do: 'Questions 9-13. Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['Plants lower the temperature by releasing ___ from their leaves.', '=moisture', 'Đoạn B: "releasing moisture through their leaves".'],
      ['Homes in poorer areas often have little ___.', '=insulation', 'Đoạn C: "homes with little insulation".'],
      ['Los Angeles has tried a light-coloured ___ on certain roads.', '=coating', 'Đoạn D: "a pale coating". Pale đồng nghĩa với light-coloured.'],
      ['During its first ten years, a tree gives very little ___.', '=shade', 'Đoạn E: "provides little shade for its first ten years".'],
      ['Many trees die because no money is set aside for water and ___.', '=maintenance', 'Đoạn E: "nobody has budgeted for water and maintenance".'],
    ] },
  ] },

{ id: 'r3', k: 'R', part: 2, t: 'Giant sequoias and fire', min: 20, src: ['Giant Sequoias and Fire, National Park Service (Mỹ)', 'https://www.nps.gov/seki/learn/nature/giant-sequoias-and-fire.htm'], tip: 'Mục tiêu band 6.5: đúng khoảng 9 trên 13 câu trong 20 phút. Đây là bài viết thật, nên có vài từ chuyên ngành. Gặp từ lạ thì đọc tiếp: bài thường giải thích ngay sau đó, trong ngoặc hoặc sau dấu gạch.', p: `
A   To learn about the fire history of a sequoia grove, we need to go back in time much further than written or oral history records that span just one to two centuries. When trees can live for 2,000 to 3,000 years, it is important to understand the longer term history of fire in these forests, and how that history relates to climate. Many conifer tree species such as giant sequoias and pines can operate as "recorders" of fire events. When these trees are injured but not killed by fire, the healing process leaves accurate records as fire scars on their trunks. Each scar from a fire is associated with a specific tree ring. Thus, if the rings can be accurately dated to a calendar year, a record of fire scar dates can be created.

B   Dendrochronologists (scientists who use tree rings to date events) have produced chronologies of fire events for five different giant sequoia groves in the southern Sierra Nevada. In general, fires occurred more frequently during dry stretches of time and less frequently during wetter time frames. In the park's Giant Forest grove, widespread fires occurred at intervals ranging from about 6 to 35 years, depending on the time period. Fire occurred with the highest frequency at four of the five studied groves during the warm and drought-prone period from the years 800 to 1300.

C   During the century from the late 1800s until the late 1900s, fire was rare in many giant sequoia groves due to land use changes and many decades of fire suppression. What were the consequences for giant sequoias? Were there enough young trees to replace the older ones in future years? Scientists extracted pencil-width cores from 659 giant sequoias in three groves. They sanded these cores and used the tree rings to age the trees. They determined how many trees established each century between 500 B.C. through the 1900s and learned that the population was stable or increasing up through the 1800s. But in the 1900s, there was a massive failure of giant sequoia reproduction.

D   Why? Without fire, conditions did not favor growth and survival of young sequoias. Before the arrival of European settlers in the mid-1800s, successful establishment of mature sequoias depended on fires intense enough to kill the tree canopy in small areas, allowing enough light for young sequoias to grow and thrive. Giant sequoias are a pioneer species: they are among the first to take root after a disturbance occurs. Another consequence of the lack of periodic fire is that burnable material, or fuel, accumulates. When trees and shrubs become more dense and logs, sticks, and fallen leaves or needles build up on the ground, higher severity fire is more likely to occur.

E   As park managers learned about the importance of fire to giant sequoias, they began to gradually bring fire back to giant sequoia groves through prescribed fire. Prescribed fire is a planned fire ignited under optimal conditions by qualified park staff. It may be used to restore fire-dependent species, to create diverse habitats for plants and animals, or to reduce fuels and prevent a destructive fire. One part of managing a prescribed fire is monitoring the fire's behavior: what is it burning, how high are the flames, what is the rate of spread, and what are the weather conditions. This helps fire staff predict and manage the fire's spread.

F   Large wildfires that had unprecedented impacts on giant sequoia groves burned within and near Sequoia and Kings Canyon National Parks in 2020 and 2021. While these fires appear to have burned at low severity in most of the sequoia grove area, a large number of sequoias were killed, particularly in areas of high to moderate severity fire. Taken together, these fires are estimated to have killed 13 to 19 percent of the large giant sequoias in the entire Sierra Nevada population. In some areas that burned during these fires, previous prescribed fire work appears to have reduced fire severity. One example is the Garfield Grove, where managers did a prescribed burn in 1985.

G   Prescribed burning continues today, and where burns reduce the density of smaller trees and create sunlit gaps, young sequoia trees are taking root. One century of missed reproduction is not enough to threaten the future of these long-lived trees. But it remains a high priority to sustain frequent enough fire in these forests to produce many young sequoias and to reduce fuels, helping these groves be more resilient to the impacts of a warming climate and high-severity wildfire. Enough young trees must survive the challenges of insects, disease, drought, and occasional fire to become the monarch giant sequoias for future generations to enjoy. Even as fire gives birth to the next generation of sequoias, it can also play a role in the death of a big tree. Many large trees will eventually die by falling, triggered by wind or heavy snow, and often weakened by centuries of fire.`,
  groups: [
    { do: 'Questions 1-5. Choose the correct heading for each paragraph. There are more headings than you need.', options: [['i', 'i. A century without enough new trees'], ['ii', 'ii. Fire that is started on purpose'], ['iii', 'iii. How trees keep a record of the past'], ['iv', 'iv. The link between dry weather and fire'], ['v', 'v. Why young sequoias need fire'], ['vi', 'vi. Recent losses on a new scale'], ['vii', 'vii. The cost of fighting fires']], q: [
      ['Paragraph A', '@iii', '"recorders of fire events": vết sẹo cháy nằm trong từng vòng gỗ, nên cây lưu lại quá khứ.'],
      ['Paragraph B', '@iv', '"fires occurred more frequently during dry stretches of time".'],
      ['Paragraph C', '@i', '"in the 1900s, there was a massive failure of giant sequoia reproduction".'],
      ['Paragraph E', '@ii', '"Prescribed fire is a planned fire". Planned được viết lại thành on purpose.'],
      ['Paragraph F', '@vi', '"unprecedented impacts" và số cây chết. Unprecedented là chưa từng có. Tiêu đề v thuộc đoạn D.'],
    ] },
    { do: 'Questions 6-9. TRUE, FALSE or NOT GIVEN?', q: [
      ['Written records are enough to show the full fire history of a sequoia grove.', 'F', 'Đoạn A: cần đi xa hơn "much further than written or oral history records".'],
      ['The number of sequoias was falling before the 1900s.', 'F', 'Đoạn C: "the population was stable or increasing up through the 1800s".'],
      ['Prescribed fires are more expensive than putting out wildfires.', 'N', 'Bài không so sánh chi phí.'],
      ['The missing century of young trees will not by itself destroy the species.', 'T', 'Đoạn G: "One century of missed reproduction is not enough to threaten the future of these long-lived trees".'],
    ] },
    { do: 'Questions 10-13. Complete the summary. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['When a tree survives a fire, the burn leaves a ___ which can be dated.', '=scar', 'Đoạn A: "Each scar from a fire is associated with a specific tree ring".'],
      ['Intense fires kill part of the canopy, so that more ___ reaches young trees.', '=light', 'Đoạn D: "allowing enough light for young sequoias to grow".'],
      ['If there are no regular fires, ___ builds up and later fires are more severe.', '=fuel', 'Đoạn D: "burnable material, or fuel, accumulates". Accumulate đồng nghĩa với build up.'],
      ['Old trees often come down because of wind or heavy ___.', '=snow', 'Đoạn G: "triggered by wind or heavy snow".'],
    ] },
  ] },

{ id: 'r4', k: 'R', part: 2, t: 'What the honeybees noticed', min: 20, src: ['Buzzing about Climate Change, Rebecca Lindsey, NASA Earth Observatory, 2007', 'https://science.nasa.gov/earth/earth-observatory/buzzing-about-climate-change/'], tip: 'Mục tiêu band 6.5: đúng khoảng 9 trên 13 câu trong 20 phút. Bài viết thật, nên có nhiều lời trích dẫn. Khi gặp câu hỏi về ý kiến, hãy tìm đúng người nói câu đó. Bài viết năm 2007.', p: `
A   Several years ago, NASA oceanographer and amateur beekeeper Wayne Esaias realized he was overhearing a story about climate change, and it was coming from his bees. The 25-year NASA veteran has made a career studying patterns of plant growth in the world's oceans, first from ships, then from aircraft, and finally from satellites. But for the past year, he has been preoccupied with his bee hives, which started as a family project around 1990 when his son was in the Boy Scouts. According to his honeybees, big changes are underway in Maryland forests. The most important event in the life of flowering plants and their pollinators, flowering itself, is happening much earlier in the year than it used to.

B   Europeans imported the honeybee along with most of our food crops when they came to America more than 400 years ago. When it comes to America's agricultural productivity, it is almost impossible to overestimate how dependent we have become on honeybees. Some crops, such as the 700,000 acres of almonds in California, can only be pollinated by honeybees. In addition, our industrial-scale system of crop production hinges on huge numbers of pollinators being available in a very limited window of time, sometimes as short as a few days. That kind of uniformity is not natural for native pollinators, which need a diverse and season-long food supply.

C   From spring until fall, worker bees forage from dawn until twilight over a radius of up to about 5 kilometers from the hive, bringing back pollen and nectar from plants that are blooming. They turn the nectar into honey, which feeds the colony in the winter. As the bees stockpile honey, the hive weight goes up. "During the peak of the nectar flow, a good, strong colony can gain 10 to 20 pounds in one day," Esaias says. For the remainder of the year, the weight of the hive dwindles as bees sustain themselves on what they have stored. When the family collected their first hives, they were also given a large rectangular scale, and it was only later that Esaias realized what an important tool it was for checking the health of the colony.

D   "Nearly every night in the spring and summer someone would go out and weigh the hives," he said. "And I guess just because I am a scientist, I started writing these things down." One day he decided to plot the records on a graph, just out of curiosity. Although there was a lot of variability from year to year, there was a very noticeable long-term trend, with flowering and nectar flows getting earlier and earlier. He then found two older sets of data from the same area, one of them from 1922-23. Once he had adjusted for differences in elevation, the comparison showed an advance in peak flowering time of almost a month.

E   Esaias thinks that urbanization is mostly responsible for the changes. Urbanization creates a heat island, an area where surface temperatures are much higher than surrounding rural areas. Pavement, less soil moisture, air pollution, and heat generated by energy use can raise city temperatures as much as 10 degrees Fahrenheit (6 degrees Celsius) over surrounding areas. As cities get bigger, the urban heat island expands, too, and as temperatures rise, spring comes earlier. This would explain why flowering in Washington, D.C. seems to have been affected about 15 years before the trees near his own home, which is farther out from the city.

F   The fertility of most flowering plants, including nearly all fruits and vegetables, depends on pollination by animals. Some species of pollinators have evolved together with one species of plant, and the two time their cycles to coincide. The concern is that in thousands of cases, we do not really know what cues plants and pollinators use to manage this. According to ecologist David Inouye of the University of Maryland, some pairs in a particular area likely respond to the same cues, and will react similarly to climate change. But other pairs use different cues, the pollinator emerging in response to air temperature, for example, while the plant flowers in response to snow melt. Migratory pollinators, like hummingbirds, seem to be particularly at risk.

G   A national network of honeybee hives equipped with scales, Esaias believes, would reveal when flowering occurs now and help us better predict how ecosystems will adapt in the future. The area in which a hive's worker bees forage is the same size that many climate models use, and it also matches the scale of satellite images of vegetation. Such images are an excellent general indicator of seasonal change, but by themselves they do not show when plants are flowering. "The best part," Esaias says, "is that the observers we need are already out there! The bees are already collecting these data for us."`,
  groups: [
    { do: 'Questions 1-4. Which paragraph contains the following information?', options: PARAS('ABCDEFG'), q: [
      ['a reason why changes were seen in the city before the countryside', '@E', 'Đoạn E: đảo nhiệt lan dần ra ngoài, nên Washington bị ảnh hưởng trước khoảng 15 năm.'],
      ['a limitation of pictures taken from space', '@G', 'Đoạn G: ảnh vệ tinh "do not show when plants are flowering".'],
      ['a crop that relies completely on one kind of insect', '@B', 'Đoạn B: hạnh nhân ở California "can only be pollinated by honeybees".'],
      ['a comparison between new and much older measurements', '@D', 'Đoạn D: so với số liệu năm 1922-23.'],
    ] },
    { do: 'Questions 5-8. Choose the correct answer, A, B, C or D.', q: [
      ['What was Wayne Esaias\'s main field of work?', ['plant growth in the oceans', 'the behaviour of insects', 'the design of satellites', 'farming in Maryland'], 'Đoạn A: "made a career studying patterns of plant growth in the world\'s oceans". Nuôi ong chỉ là việc nghiệp dư (amateur).'],
      ['Why are native pollinators poorly suited to large farms?', ['They need varied food over a whole season.', 'They cannot fly far enough between the fields.', 'They are often killed by honeybees.', 'They only visit the flowers of almond trees.'], 'Đoạn B: "need a diverse and season-long food supply". Diverse đồng nghĩa với varied.'],
      ['Why did Esaias first put his records on a graph?', ['He was simply curious.', 'NASA had asked for the data.', 'His son needed it for school.', 'He wanted to prove a theory.'], 'Đoạn D: "just out of curiosity".'],
      ['What does David Inouye suggest about plants and pollinators?', ['Not all pairs will react to climate change in the same way.', 'Most pairs in the area have already stopped working together.', 'Pollinators adapt to higher temperatures faster than plants.', 'Snow melt affects every species equally.'], 'Đoạn F: một số cặp phản ứng giống nhau, "But other pairs use different cues".'],
    ] },
    { do: 'Questions 9-13. Complete the sentences. Choose ONE WORD ONLY from the passage for each answer.', q: [
      ['Bees change nectar into ___, which they eat in the winter.', '=honey', 'Đoạn C: "They turn the nectar into honey, which feeds the colony in the winter".'],
      ['The amount of stored food can be judged from the ___ of the hive.', '=weight', 'Đoạn C: "As the bees stockpile honey, the hive weight goes up".'],
      ['Before comparing the figures, Esaias allowed for differences in ___.', '=elevation', 'Đoạn D: "adjusted for differences in elevation". Allow for ở đây là tính đến.'],
      ['Birds such as hummingbirds may be in danger because they are ___.', '=migratory', 'Đoạn F: "Migratory pollinators, like hummingbirds, seem to be particularly at risk".'],
      ['Esaias would like to see a national ___ of hives with scales.', '=network', 'Đoạn G: "A national network of honeybee hives equipped with scales".'],
    ] },
  ] },

{ id: 'l1', k: 'L', t: 'Part 1: Joining an evening course', min: 10, tip: 'Mục tiêu band 6.5: đúng khoảng 7 trên 10 câu. Đọc hết 10 câu trong 40 giây trước khi nghe, đoán loại từ cần điền, rồi chọn tốc độ "Như thi" và chỉ nghe một lần.', s: [
    ['A', 'Good afternoon, Riverside College. Martin speaking.'],
    ['B', 'Oh, hello. I am ringing about your evening courses. I saw an advert for photography.'],
    ['A', 'Right. I am afraid photography is already full, but there are still places on the pottery course and the cookery course.'],
    ['B', 'Hmm. I did cookery last year, so let us say pottery.'],
    ['A', 'Lovely. Let me take some details. What is your surname?'],
    ['B', 'It is Hartley. H, A, R, T, L, E, Y.'],
    ['A', 'And your address?'],
    ['B', '52 Mill Lane. That is Mill with a double L.'],
    ['A', 'Thank you. And a contact number?'],
    ['B', 'My mobile is best. It is 0 7 7, 8 1 4, 3 6 2.'],
    ['A', 'Great. Now, the course runs on Tuesdays and Thursdays. Which would suit you?'],
    ['B', 'Tuesdays would be... oh, no, I have choir on Tuesdays. It will have to be Thursdays.'],
    ['A', 'Fine. It starts on the 14th of September and lasts for eight weeks.'],
    ['B', 'And what does it cost?'],
    ['A', 'The full price is 120 pounds, but if you book before the end of August you pay 95.'],
    ['B', 'Oh, I will book today, then. Does that include everything?'],
    ['A', 'It includes the clay and the use of the tools. The only thing you need to bring is an apron.'],
    ['B', 'I have got one of those. And where do I go on the first evening?'],
    ['A', 'Classes are in the studio, which is behind the library. Do not use the main entrance, because it is locked after six. Come in through the garden.'],
    ['B', 'Behind the library, through the garden. Got it. Is there somewhere to park?'],
    ['A', 'Not on site, unfortunately, but most people leave their cars at the station. It is free after five.'],
    ['B', 'Perfect. Thank you for your help.'],
  ], groups: [{ do: 'Questions 1-10. Complete the form. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
    ['Course: ___', '=pottery', 'Photography đã hết chỗ, cookery thì cô ấy học rồi.'],
    ['Surname: ___', '=hartley', 'Đánh vần: H-A-R-T-L-E-Y.'],
    ['Address: 52 ___ Lane', '=mill', '"Mill with a double L".'],
    ['Mobile: ___', '=077814362|077 814 362', 'Viết liền: 077814362.'],
    ['Day: ___', '=thursday|thursdays', 'Bẫy: chọn Tuesday rồi đổi vì bận hát.'],
    ['Length of course: ___ weeks', '=8|eight', '"lasts for eight weeks". Số 14 là ngày bắt đầu.'],
    ['Price to pay: £___', '=95|ninety five|ninety-five', '120 là giá đầy đủ. Đặt trước cuối tháng 8 thì trả 95.'],
    ['Bring: an ___', '=apron', '"The only thing you need to bring is an apron."'],
    ['The studio is behind the ___.', '=library', '"the studio, which is behind the library".'],
    ['Free parking after 5 pm at the ___', '=station', '"most people leave their cars at the station".'],
  ] }] },

{ id: 'l2', k: 'L', t: 'Part 4: Lecture on bamboo', min: 10, tip: 'Part 4 là phần khó nhất: một người nói liên tục, không nghỉ. Các ghi chú đi theo đúng thứ tự bài nói. Lỡ một câu thì bỏ qua ngay để kịp câu sau.', s: [
    ['A', 'Good morning, everyone. In today\'s lecture I am going to look at bamboo as a building material.'],
    ['A', 'Let me begin with a common misunderstanding. Although bamboo looks like a tree, it is in fact a type of grass.'],
    ['A', 'This matters because it explains its remarkable speed of growth. Certain species can grow as much as ninety centimetres in a single day.'],
    ['A', 'As a result, bamboo can be harvested after about five years, whereas many trees need several decades.'],
    ['A', 'What is more, the roots stay alive after cutting, so farmers do not need to plant it again, and the soil is protected.'],
    ['A', 'Turning now to its structure, the stem is hollow, which makes it light, and therefore cheap to transport.'],
    ['A', 'It is also flexible. For this reason, bamboo houses often perform well in earthquakes, because they bend instead of breaking.'],
    ['A', 'So why is it not used everywhere? Well, there are three main problems.'],
    ['A', 'The first is insects. Bamboo contains a large amount of starch, which insects love to eat, so untreated bamboo may last only a few years.'],
    ['A', 'Fortunately, this can be prevented by placing the stems in a solution of salt containing boron, which is fairly cheap and safe.'],
    ['A', 'The second problem is water. Bamboo should be kept off the ground, usually on a base made of stone, and covered by a wide roof.'],
    ['A', 'The third problem is that the stems are round and no two are identical. This makes the joints between them difficult to design.'],
    ['A', 'Engineers have responded by cutting the stems into strips and gluing them together, producing straight boards of a standard size.'],
    ['A', 'Finally, I would like to say a word about attitudes. In some regions, bamboo is still seen as a sign of poverty, and families prefer concrete as soon as they can afford it.'],
    ['A', 'This may be changing, as well-known architects have begun to use bamboo for schools, bridges and even an airport.'],
    ['A', 'Next week, we will look at how these buildings are tested for fire.'],
  ], groups: [{ do: 'Questions 1-10. Complete the notes. Write ONE WORD AND/OR A NUMBER for each answer.', q: [
    ['Bamboo is not a tree but a kind of ___.', '=grass', '"it is in fact a type of grass". In fact báo hiệu sự thật trái với điều thường nghĩ.'],
    ['Some species grow up to ___ cm per day.', '=90|ninety', '"ninety centimetres in a single day".'],
    ['Can be harvested after about ___ years.', '=5|five', '"after about five years". Several decades là của cây gỗ.'],
    ['Replanting is unnecessary because the ___ survive.', '=roots', '"the roots stay alive after cutting". Survive đồng nghĩa với stay alive.'],
    ['Performs well in ___ because it is flexible.', '=earthquakes', '"perform well in earthquakes, because they bend".'],
    ['Insects are attracted by the ___ in bamboo.', '=starch', '"a large amount of starch, which insects love to eat".'],
    ['Buildings should stand on a base made of ___.', '=stone', '"a base made of stone".'],
    ['Irregular round stems mean that ___ are hard to design.', '=joints', '"This makes the joints between them difficult to design".'],
    ['Modern method: strips are glued to make straight ___.', '=boards', '"producing straight boards of a standard size".'],
    ['In some places bamboo is associated with ___.', '=poverty', '"seen as a sign of poverty".'],
  ] }] },

{ id: 'w1', k: 'W', part: 1, t: 'Task 1: Biểu đồ đường, ba nước', limit: 20, min: 150, fig: chart, task: `You should spend about 20 minutes on this task.

The line graph shows the percentage of households with internet access in three countries between 2000 and 2020.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  tip: `
Số liệu là hư cấu, dùng để luyện. Muốn đạt band 6 trở lên, bài phải có *overview rõ ràng* và *số liệu chính xác*.
# Chọn ý, đừng liệt kê
Có 15 số trên biểu đồ. Bài tốt chỉ dùng khoảng 7-9 số: điểm đầu, điểm cuối, chỗ thay đổi mạnh nhất.
# Nhóm thông tin
> Northland and Eastia both exceeded 80% by 2020. = Gộp hai nước giống nhau vào một câu.
# Ba cách viết một thay đổi
> Access in Eastia rose sharply from 12% to 84%. = Động từ + trạng từ.
> There was a sharp rise in access in Eastia. = There was + tính từ + danh từ.
> Eastia experienced a sevenfold increase. = Nói số lần tăng.
# So sánh khoảng cách
> The gap between Northland and Eastia narrowed from 30 to 9 percentage points. = Dạng câu giúp ghi điểm.
! Percent và percentage points khác nhau. Từ 42% lên 93% là tăng 51 *percentage points*, không phải tăng 51%.`,
  sample: `The line graph compares the proportion of homes that had internet access in Northland, Eastia and Sudara over a period of twenty years from 2000.

Overall, internet access became far more common in all three countries. Northland had the highest figure throughout the period, while Sudara remained the lowest despite rapid growth in the final decade.

In 2000, 42% of households in Northland were already connected, compared with only 12% in Eastia. Both figures then rose steadily, but growth in Eastia was considerably faster. As a result, by 2020 the rates had reached 93% and 84% respectively, which means that the gap between the two countries had narrowed from 30 to just 9 percentage points.

The pattern in Sudara was different. Access was extremely rare at the beginning of the period, at 3%, and it had climbed to only 14% by 2010. After that, however, the figure rose sharply and stood at 52% in 2020. Even so, this was only slightly higher than the level which Northland had recorded two decades earlier.` },

{ id: 'w2', k: 'W', part: 2, t: 'Task 2: Bàn hai quan điểm, học phí đại học', limit: 40, min: 250, task: `You should spend about 40 minutes on this task.

Some people believe that university education should be free for all students. Others think that students should pay for their own studies.

Discuss both these views and give your own opinion.

Give reasons for your answer and include any relevant examples from your own knowledge or experience. Write at least 250 words.`,
  tip: `
Dạng *Discuss both views*: phải bàn *cả hai* quan điểm và nêu ý riêng. Thiếu một phần là mất điểm Task Response.
# Phân bổ 40 phút
5 phút lập dàn ý, 30 phút viết, 5 phút soát lỗi.
# Khung bài
Mở bài: diễn đạt lại đề và nêu ý kiến. Thân bài 1: quan điểm thứ nhất và lý do. Thân bài 2: quan điểm thứ hai, chính là ý bạn ủng hộ. Kết bài: chốt lại.
# Khác biệt giữa band 5 và band 6.5
> Band 5: Free university is good. Many people can study. = Nêu ý rồi dừng.
> Band 6.5: If fees were removed, talented students from low-income families, who might otherwise start work at eighteen, would be able to continue their studies. = Giải thích ai được lợi, vì sao và như thế nào.
# Nhượng bộ rồi phản biện
> While this argument has some merit, it overlooks the fact that... = Thừa nhận một phần rồi nêu điểm yếu.
! Đừng mở bài bằng câu học thuộc như "Nowadays, in this modern world". Giám khảo nhận ra ngay.`,
  sample: `Whether students should be charged for higher education is a question on which opinions differ sharply. While I understand why some people want universities to be free, I believe that graduates should contribute to the cost, provided that they pay only when they can afford it.

Those who support free education argue that it gives everyone an equal chance. If fees were removed, talented students from low-income families, who might otherwise start work at eighteen, would be able to continue their studies. Society as a whole would benefit from this, because it would gain more doctors, engineers and teachers. Supporters also point out that school is already free, so there is no obvious reason why education should suddenly become a private expense at the age of eighteen.

On the other hand, there are good reasons for asking students to pay. University graduates usually earn more than other workers, and it seems unfair that a shop assistant who never studied should pay higher taxes to support a future lawyer. Moreover, public money is limited. When universities depend entirely on the government, they often have to accept fewer students or allow classes to become overcrowded. In my view, the most reasonable solution is a loan that is repaid only after a graduate begins to earn a good salary. Under such a system, nobody is prevented from applying because of poverty, yet those who gain the most from a degree still help to pay for it.

In conclusion, although free university education is an attractive idea, I consider a system of fair loans to be both more affordable and more just. Governments should therefore focus on removing the barriers at the start of a course and not on removing the cost altogether.` },

{ id: 's1', k: 'S', part: 4, t: 'Bài thi nói đủ 3 phần', limit: 14, min: 200, task: `PART 1 (4-5 minutes)
1. Do you prefer to study in the morning or in the evening?
2. How has the area where you live changed in recent years?
3. What do you do when you need to relax?
4. Do you find it easy to remember new information?

PART 2 (1 minute to prepare, then speak for 1-2 minutes)
Describe a skill that took you a long time to learn.
You should say:
- what the skill is
- why you decided to learn it
- what difficulties you had
and explain how you felt when you finally learned it.

PART 3 (4-5 minutes)
1. Why do some people give up when they learn something difficult?
2. Are practical skills more important than academic knowledge?
3. How might the skills that employers want change in the next twenty years?`,
  tip: `
Bấm giờ và ghi âm một lần, không dừng lại sửa. Band 6-6.5 cần nói được *dài*, dù còn lỗi và ngập ngừng.
# Kéo dài câu trả lời Part 1
> I'm definitely more of an evening person, mainly because my house is too noisy during the day. = Trả lời + lý do trong một câu.
# Part 2: đi theo thời gian
Trước khi học, lúc khó nhất, lúc thành công. Kể bằng quá khứ, câu cuối về hiện tại.
> What I found most challenging was keeping my balance. = Câu nhấn mạnh, tự nhiên và ghi điểm ngữ pháp.
# Part 3: nói khái quát, có mức độ
> It depends on the field, but generally speaking... = Tránh trả lời tuyệt đối.
> Employers are likely to value... = Dự đoán bằng be likely to thay cho will.`,
  sample: `[Part 1] I'm definitely more of an evening person, mainly because my house is quite noisy during the day. After nine o'clock everyone goes to bed, so I can concentrate.

[Part 2] I'd like to talk about learning to swim, which took me almost two years. I decided to learn when I was fifteen, after a trip to the beach where all my friends were in the water and I was sitting alone on the sand. I felt so embarrassed that I joined a class the following week.

What I found most challenging was breathing. Every time I put my face in the water, I panicked and swallowed some of it. The other students, who were much younger than me, improved quickly, and I nearly gave up twice. Fortunately, my instructor was very patient. She told me to forget about distance and just practise breathing for ten minutes a day.

After a few months, it suddenly became natural. When I finally swam fifty metres without stopping, I was exhausted but incredibly proud. Looking back, I think the experience taught me that slow progress is still progress.

[Part 3] I suppose the main reason is that people expect results too soon. At the beginning you improve quickly, but then there's a period when nothing seems to change, and that's when many learners lose their motivation. Social media probably makes this worse, since we only see other people's success and not the hours of practice behind it.` },
];
