// Writing Task 1: w3-w14. Số liệu, hình và bài mẫu đều tự soạn, tên nơi chốn là hư cấu. Hình vẽ rộng 360 để chữ vẫn đọc được trên điện thoại.
const COLORS = ['#8ea2ff', '#5fcf92', '#f2b84b', '#ff8fb3', '#6fd3ee', '#c9a2ff'];
const svg = (caption, label, h, body) => `<figure><figcaption>${caption}</figcaption>
<svg viewBox="0 0 360 ${h}" role="img" aria-label="${label}">${body}</svg></figure>`;
const say = (names, series, unit) => series.map(([n, v]) => `${n}: ${v.map((p, i) => `${names[i]} ${p}${unit}`).join(', ')}`).join('. ');
const legend = (names, y) => names.map((n, i) => `<rect x="${14 + (i % 2) * 175}" y="${y + (i >> 1) * 20}" width="11" height="11" rx="2" fill="${COLORS[i]}"/><text x="${31 + (i % 2) * 175}" y="${y + 10 + (i >> 1) * 20}">${n}</text>`).join('');
const axis = (max, step, y) => Array.from({ length: max / step + 1 }, (_, i) => i * step).map((v) => `<path d="M38 ${y(v)}H352" stroke="#33363f"/><text x="32" y="${y(v) + 4}" text-anchor="end">${v}</text>`).join('');

function bars(caption, cats, series, max, step, unit = '') {
  const y = (v) => 190 - (v / max) * 170;
  const group = 314 / cats.length;
  const w = Math.min(24, (group - 14) / series.length);
  const body = cats.map((c, i) => series.map(([, v], k) => {
    const x = 38 + group * i + (group - w * series.length) / 2 + w * k;
    return `<rect x="${x + 1}" y="${y(v[i])}" width="${w - 2}" height="${190 - y(v[i])}" fill="${COLORS[k]}"/><text x="${x + w / 2}" y="${y(v[i]) - 4}" text-anchor="middle" style="font-size:10px">${v[i]}</text>`;
  }).join('') + `<text x="${38 + group * (i + 0.5)}" y="207" text-anchor="middle">${c}</text>`).join('');
  return svg(caption, say(cats, series, unit), 222 + (series.length > 1 ? Math.ceil(series.length / 2) * 20 : 0), axis(max, step, y) + body + (series.length > 1 ? legend(series.map((s) => s[0]), 222) : ''));
}
function graph(caption, years, series, max, step, unit = '') {
  const y = (v) => 190 - (v / max) * 170;
  const x = (i) => 55 + (i * 280) / (years.length - 1);
  return svg(caption, say(years, series, unit), 222 + Math.ceil(series.length / 2) * 20, axis(max, step, y)
    + years.map((t, i) => `<text x="${x(i)}" y="207" text-anchor="middle">${t}</text>`).join('')
    + series.map(([, v], k) => `<polyline points="${v.map((p, i) => `${x(i)},${y(p)}`).join(' ')}" fill="none" stroke="${COLORS[k]}" stroke-width="2.5"/>${v.map((p, i) => `<circle cx="${x(i)}" cy="${y(p)}" r="3.5" fill="${COLORS[k]}"/>`).join('')}`).join('')
    + legend(series.map((s) => s[0]), 222));
}
function pie(caption, parts) {
  let at = 0;
  const point = (share, r) => `${(100 + r * Math.sin(share * 2 * Math.PI)).toFixed(1)} ${(100 - r * Math.cos(share * 2 * Math.PI)).toFixed(1)}`;
  const body = parts.map(([n, v], i) => {
    const a = at / 100;
    at += v;
    const b = at / 100;
    const [tx, ty] = point((a + b) / 2, 60).split(' ');
    return `<path d="M100 100L${point(a, 88)}A88 88 0 ${v > 50 ? 1 : 0} 1 ${point(b, 88)}Z" fill="${COLORS[i]}" stroke="#0d1020" stroke-width="2"/><text x="${tx}" y="${+ty + 4}" text-anchor="middle" style="fill:#0d1020;font-weight:700">${v}%</text>
<rect x="206" y="${34 + i * 24}" width="11" height="11" rx="2" fill="${COLORS[i]}"/><text x="223" y="${44 + i * 24}">${n}</text>`;
  }).join('');
  return svg(caption, `${caption}: ${parts.map(([n, v]) => `${n} ${v}%`).join(', ')}`, 200, body);
}
// Mỗi ô: [chữ, x, y, rộng, cao, màu]
function plan(caption, label, boxes, extra = '') {
  return svg(caption, `${caption}: ${label}`, 240, `<rect x="1" y="1" width="358" height="238" fill="none" stroke="#4a557d"/>${boxes.map(([t, x, y, w, h, c]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${c}" fill-opacity=".22" stroke="${c}"/>${t.split('/').map((l, i, all) => `<text x="${x + w / 2}" y="${y + h / 2 + 4 + (i - (all.length - 1) / 2) * 15}" text-anchor="middle">${l}</text>`).join('')}`).join('')}${extra}`);
}
function steps(caption, list, last) {
  const h = 52;
  return svg(caption, list.map((s, i) => `${i + 1}. ${s}`).join('; ') + `; ${last}`, list.length * h + 22, list.map((s, i) => `<rect x="10" y="${4 + i * h}" width="340" height="32" rx="6" fill="${COLORS[i % 2]}" fill-opacity=".16" stroke="${COLORS[i % 2]}"/><text x="24" y="${24 + i * h}">${i + 1}. ${s}</text>${i < list.length - 1 ? `<path d="M180 ${38 + i * h}v12m-4 -4l4 4l4 -4" fill="none" stroke="#a9b1cc"/>` : ''}`).join('') + `<text x="180" y="${list.length * h + 10}" text-anchor="middle">${last}</text>`);
}

const lines = (s) => s.trim().split('\n').map((l) => `> ${l.trim()}`).join('\n');
// plan: dàn ý từng dòng "Đoạn|Viết gì", phrases: "tiếng Anh = tiếng Việt"
const task1 = (n, t, desc, fig, how, outline, phrases, trap, sample) => ({ id: `w${n}`, k: 'W', part: 1, t: `Task 1: ${t}`, limit: 20, min: 150, fig,
  task: `You should spend about 20 minutes on this task.\n\n${desc}\n\nSummarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.`,
  tip: `\n${how}\n# Dàn ý\n|Đoạn|Viết gì\n${outline.trim()}\n# Cụm từ dùng được\n${lines(phrases)}\n! ${trap}\nSố liệu và tên nơi chốn là hư cấu, dùng để luyện.`, sample });
const GREEN = '#5fcf92', BLUE = '#6fd3ee', GOLD = '#f2b84b', VIOLET = '#8ea2ff', PINK = '#ff8fb3';
const north = '<path d="M338 30V12m-4 5l4 -5l4 5" fill="none" stroke="#a9b1cc"/><text x="338" y="43" text-anchor="middle">N</text>';

export default [
task1(3, 'Biểu đồ cột, so sánh ba thành phố', 'The bar chart below shows how workers in three cities usually travelled to work in 2022.',
bars('Main means of transport to work in three cities, 2022 (% of workers)', ['Norvale', 'Kestrin', 'Tarnby'], [['Car', [62, 35, 28]], ['Bus', [18, 22, 16]], ['Train', [12, 33, 14]], ['Bicycle', [8, 10, 42]]], 80, 20, '%'),
'Biểu đồ chỉ có *một năm*, nên không có tăng hay giảm. Việc cần làm là *so sánh*: cái nào lớn nhất, hơn kém bao nhiêu lần.',
`|Mở bài|Viết lại đề bằng từ khác
|Tổng quan|Ô tô đứng đầu ở hai thành phố, xe đạp đứng đầu ở Tarnby. Xe buýt không đứng đầu ở đâu
|Thân bài 1|Ô tô và xe đạp: Norvale ngược với Tarnby
|Thân bài 2|Tàu và xe buýt: Kestrin nổi bật nhất`,
`almost twice the figure for = gần gấp đôi con số của
by a small margin = hơn một chút
ranging from 16% to 22% = trong khoảng từ 16% đến 22%
The figure for Tarnby was five times as high. = Con số của Tarnby cao gấp năm lần.`,
'Đừng viết "the car increased". Không có thời gian thì không có tăng giảm.',
`The bar chart compares the ways in which workers in Norvale, Kestrin and Tarnby normally got to work in 2022.

Overall, the car was the most common choice in Norvale and, by a small margin, in Kestrin, whereas in Tarnby the bicycle came first. The bus was not the main form of transport in any of the three cities.

Norvale depended heavily on the car, which was used by 62% of its workers. This was almost twice the figure for Kestrin (35%) and more than double that for Tarnby (28%). By contrast, only 8% of people in Norvale cycled to work, while the figure for Tarnby was about five times as high, at 42%.

Trains played the largest role in Kestrin. A third of workers there (33%) travelled by rail, which was only slightly below the proportion who drove. In the other two cities, trains carried far fewer people, at 12% in Norvale and 14% in Tarnby. The figures for buses were much closer to each other, ranging from 16% in Tarnby to 22% in Kestrin.`),

task1(4, 'Biểu đồ cột, hai năm', 'The bar chart below shows the number of visitors to four museums in one city in 2012 and 2022.',
bars('Visitors to four museums, 2012 and 2022 (thousands)', ['Science', 'Art', 'History', 'Transport'], [['2012', [420, 550, 300, 150]], ['2022', [610, 480, 310, 330]]], 800, 200),
'Biểu đồ chỉ có *hai năm*. Hãy nói điểm đầu và điểm cuối, không viết "tăng đều", vì bạn không biết các năm ở giữa.',
`|Mở bài|Viết lại đề
|Tổng quan|Ba bảo tàng đông hơn, chỉ Art giảm. Science thay Art đứng đầu
|Thân bài 1|Hai bảo tàng lớn: Science và Art đổi chỗ
|Thân bài 2|Hai bảo tàng nhỏ: Transport tăng mạnh, History gần như không đổi`,
`The opposite was true of = Điều ngược lại xảy ra với
more than doubled = tăng hơn gấp đôi
remained almost unchanged = gần như không đổi
overtook = vượt qua`,
'Đơn vị là nghìn người. Viết "610,000 visitors", không viết "610 visitors".',
`The bar chart gives information about how many people visited four museums in the same city in 2012 and in 2022.

Overall, three of the four museums attracted more people in 2022 than ten years earlier, and the only one that lost visitors was the Art Museum. As a result, the Science Museum became the most popular of the four.

In 2012, the Art Museum was in first place with 550,000 visitors, compared with 420,000 at the Science Museum. By 2022, however, their positions had been reversed. The number of people going to the Science Museum had grown by 190,000 to reach 610,000, while the figure for the Art Museum had fallen to 480,000.

The greatest relative change was seen at the Transport Museum. It had been the least visited in 2012, with only 150,000 people, but this number more than doubled to 330,000. It therefore overtook the History Museum, where the total remained almost unchanged, at 300,000 in the first year and 310,000 in the second.`),

task1(5, 'Biểu đồ đường, bốn nguồn điện', 'The line graph below shows the share of electricity produced from four sources in one country between 1990 and 2020.',
graph('Electricity production by source, 1990-2020 (%)', [1990, 2000, 2010, 2020], [['Coal', [65, 50, 34, 12]], ['Gas', [10, 24, 36, 33]], ['Nuclear', [22, 21, 18, 15]], ['Wind and solar', [3, 5, 12, 40]]], 80, 20, '%'),
'Bốn đường thì nhóm lại: đường *giảm* (than, hạt nhân) và đường *tăng* (khí, gió và mặt trời). Đừng tả từng năm.',
`|Mở bài|Viết lại đề
|Tổng quan|Than từ đầu bảng xuống cuối bảng, gió và mặt trời từ cuối lên đầu
|Thân bài 1|Hai nguồn giảm: than giảm mạnh, hạt nhân giảm nhẹ
|Thân bài 2|Hai nguồn tăng: khí tăng trước, gió và mặt trời tăng vọt sau 2010`,
`fell steadily from 65% to 12% = giảm đều từ 65% xuống 12%
peaked at 36% in 2010 = đạt đỉnh 36% vào năm 2010
more than tripled = tăng hơn gấp ba
accounted for = chiếm`,
'Dùng "the share of" hoặc "the proportion of". Biểu đồ nói về phần trăm, không nói tổng lượng điện tăng hay giảm.',
`The line graph illustrates how the proportion of electricity generated from coal, gas, nuclear power, and wind and solar energy changed in one country over thirty years from 1990.

Overall, coal went from being the main source of electricity to the least important one, while wind and solar power moved in the opposite direction. The share of gas also grew, whereas that of nuclear power declined slightly.

In 1990, coal accounted for 65% of all electricity. This figure then fell steadily in every decade and stood at only 12% in 2020. Nuclear power was the second largest source at the beginning, with 22%, but its share dropped slowly to 15% by the end of the period.

Gas followed a different pattern. Its share rose from 10% to a peak of 36% in 2010, when it was slightly higher than that of coal, before falling back to 33%. The most striking change, however, was in wind and solar energy. Together they produced just 3% of electricity in 1990 and 12% in 2010, but their share then more than tripled to reach 40%, the highest figure in 2020.`),

task1(6, 'Biểu đồ đường, có dự báo', 'The line graph below shows the percentage of the population aged 65 and over in three countries from 1980 to 2020, with predictions until 2060.',
graph('People aged 65 and over, 1980-2060 (% of population, figures after 2020 are predictions)', [1980, 2000, 2020, 2040, 2060], [['Averia', [14, 16, 20, 24, 26]], ['Belmar', [6, 8, 13, 25, 34]], ['Corvia', [4, 5, 6, 9, 15]]], 40, 10, '%'),
'Có phần *dự báo*, nên phải đổi cách viết: trước 2020 dùng quá khứ, sau 2020 dùng "is expected to", "is predicted to".',
`|Mở bài|Viết lại đề, nhắc có dự báo
|Tổng quan|Cả ba nước già đi. Belmar được dự báo vượt Averia
|Thân bài 1|1980-2020, thì quá khứ: Averia cao nhất
|Thân bài 2|2020-2060, dự báo: Belmar tăng nhanh nhất, Corvia vẫn thấp nhất`,
`is expected to reach 34% = được dự báo đạt 34%
is predicted to overtake = được dự báo sẽ vượt
throughout the period = trong suốt giai đoạn
By 2060, the figure will have risen to 15%. = Đến 2060, con số sẽ tăng lên 15%.`,
'Lỗi mất điểm hay gặp nhất ở dạng này: viết "rose to 34% in 2060". Năm 2060 chưa tới.',
`The line graph shows the proportion of people aged 65 and over in Averia, Belmar and Corvia between 1980 and 2020, together with predictions for the following forty years.

Overall, the share of older people increased in all three countries and is expected to go on rising. Averia had the highest figure in the past, but Belmar is predicted to overtake it by 2040.

In 1980, 14% of people in Averia were at least 65 years old, which was more than double the figure for Belmar (6%) and over three times that for Corvia (4%). By 2020, the proportion had reached 20% in Averia and 13% in Belmar, while it had hardly changed in Corvia, where it stood at 6%.

The greatest change is forecast for Belmar. Its figure is expected to almost double between 2020 and 2040, from 13% to 25%, and then to reach 34% in 2060. Growth in Averia is likely to be much slower, with an increase to 26% by the end of the period. Corvia will probably still have the youngest population, although its share of older people is predicted to rise to 15%.`),

task1(7, 'Hai biểu đồ tròn, hai năm', 'The pie charts below show how the average household in one country spent its money in 1990 and 2020.',
pie('Household spending in 1990', [['Housing', 24], ['Food', 32], ['Transport', 14], ['Leisure', 10], ['Clothing', 12], ['Other', 8]]) + pie('Household spending in 2020', [['Housing', 34], ['Food', 18], ['Transport', 16], ['Leisure', 17], ['Clothing', 6], ['Other', 9]]),
'Hai biểu đồ tròn khác năm thì viết như biểu đồ có thay đổi: nhóm phần *tăng*, nhóm phần *giảm*, rồi phần gần như giữ nguyên.',
`|Mở bài|Viết lại đề
|Tổng quan|Nhà ở thay thức ăn thành khoản lớn nhất. Ăn mặc chiếm phần nhỏ hơn hẳn
|Thân bài 1|Phần giảm: thức ăn, quần áo
|Thân bài 2|Phần tăng: nhà ở, giải trí, và hai phần đổi ít`,
`the largest share of spending = phần chi tiêu lớn nhất
fell by almost half = giảm gần một nửa
made up = chiếm
rose by ten percentage points = tăng mười điểm phần trăm`,
'Phần trăm giảm không có nghĩa là số tiền giảm. Viết "the share spent on food fell", đừng viết "people spent less money on food".',
`The pie charts compare the way in which a typical household in one country divided its spending in 1990 and in 2020.

Overall, housing replaced food as the largest item in the family budget. The share spent on basic goods such as food and clothing became much smaller, while leisure took a larger part than before.

In 1990, almost a third of household spending (32%) went on food, but by 2020 this had fallen to 18%. The proportion spent on clothing was cut in half over the same period, from 12% to only 6%, which made it the smallest category in the second chart.

The opposite trend can be seen in housing, which rose by ten percentage points from 24% to 34%. This means that in 2020 about one third of all spending was on people's homes. Leisure also became more important, as its share increased from 10% to 17% and was almost equal to that of food. There was little change in the remaining categories. Transport went up slightly from 14% to 16%, and other costs made up 8% and 9% respectively.`),

task1(8, 'Hai biểu đồ tròn, hai nước', 'The pie charts below show how water is used in the average home in two countries.',
pie('Household water use in Havria', [['Showers and baths', 34], ['Toilet', 26], ['Washing clothes', 18], ['Garden', 8], ['Kitchen', 14]]) + pie('Household water use in Lomia', [['Showers and baths', 20], ['Toilet', 14], ['Washing clothes', 12], ['Garden', 41], ['Kitchen', 13]]),
'Hai nước, không có năm: dùng *thì hiện tại* và so sánh. Tìm chỗ khác nhau nhiều nhất trước, rồi chỗ giống nhau.',
`|Mở bài|Viết lại đề
|Tổng quan|Havria dùng nhiều nhất cho phòng tắm, Lomia dùng nhiều nhất cho vườn
|Thân bài 1|Vườn: khác nhau rõ nhất
|Thân bài 2|Tắm, toilet, giặt: Havria cao hơn. Bếp: gần bằng nhau`,
`the biggest difference lies in = khác biệt lớn nhất nằm ở
by far the largest use = mục dùng nhiều nhất, hơn hẳn
in both countries = ở cả hai nước
a similar proportion = một tỉ lệ tương tự`,
'Bạn có thể cộng hai phần để có ý hay (34% + 26% là 60%), nhưng phải cộng đúng.',
`The pie charts compare the purposes for which water is used in an average home in Havria and Lomia.

Overall, most of the water in Havria is used in the bathroom, whereas in Lomia the garden is by far the largest use. The kitchen is the only area in which the two countries are very similar.

The biggest difference lies in the amount of water that goes to gardens. In Lomia this makes up 41% of the total, which is about five times as high as the figure for Havria, where it is the smallest category at just 8%.

In contrast, homes in Havria use a larger share of their water for washing and hygiene. Showers and baths account for 34% and toilets for a further 26%, so these two uses together represent 60% of the total. In Lomia, the equivalent figures are only 20% and 14%. Washing clothes also takes a bigger share in Havria, at 18% compared with 12%. Finally, a similar proportion of water is used in the kitchen in both countries, with 14% in Havria and 13% in Lomia.`),

task1(9, 'Bảng số liệu', `The table below shows the average number of hours per week that people in four age groups spent on different free-time activities in one country in 2021.

Activity  15-24  25-44  45-64  65+
Watching TV  8  12  17  28
Going online  24  14  9  5
Doing sport  6  3  3  4
Reading  3  3  5  9`, undefined,
'Bảng có 16 số, đừng chép hết. Nhìn từng *hàng* để tìm xu hướng theo tuổi, rồi khoanh số lớn nhất và nhỏ nhất.',
`|Mở bài|Viết lại đề
|Tổng quan|Càng lớn tuổi càng xem TV nhiều, lên mạng ít. Hai việc này chiếm nhiều giờ nhất
|Thân bài 1|TV và mạng: hai xu hướng ngược nhau
|Thân bài 2|Thể thao và đọc sách: ít giờ hơn`,
`increased with age = tăng theo tuổi
three and a half times as many hours = nhiều giờ gấp ba lần rưỡi
the youngest group = nhóm trẻ nhất
showed the opposite pattern = cho thấy xu hướng ngược lại`,
'Nhóm tuổi không phải thời gian. Viết "older people watched more TV", đừng viết "TV watching rose from 15 to 65".',
`The table gives information about how long people of different ages spent on four free-time activities each week in 2021.

Overall, watching television and going online took up far more time than sport or reading. The amount of television that people watched increased with age, while time spent online showed the opposite pattern.

People aged 65 and over watched television for 28 hours a week, which was three and a half times as many hours as the youngest group (8). The figures for the two middle groups were 12 and 17 hours. In contrast, those aged 15 to 24 were online for 24 hours a week. This fell to 14 hours among people aged 25 to 44 and to just 5 hours in the oldest group.

Much less time was given to the other two activities. The youngest group did the most sport, at 6 hours, whereas the other groups exercised for only 3 or 4 hours. Reading was most popular among the oldest people, who spent 9 hours a week on it. This was three times the figure for each of the two groups under 45.`),

task1(10, 'Hai loại biểu đồ', 'The bar chart below shows the number of tourists who visited the island of Solane between 2004 and 2019. The pie chart shows their main reasons for visiting in 2019.',
bars('Tourists visiting Solane (thousands)', ['2004', '2009', '2014', '2019'], [['Tourists', [120, 180, 310, 450]]], 600, 100) + pie('Main reason for visiting in 2019', [['Beach holiday', 46], ['Walking and nature', 24], ['Seeing family', 17], ['Business', 13]]),
'Đề có hai hình. Mỗi hình một đoạn thân bài, và câu tổng quan phải nhắc *cả hai*.',
`|Mở bài|Nói cả hai hình cho biết gì
|Tổng quan|Khách tăng gần gấp bốn. Phần lớn đến để nghỉ ngơi
|Thân bài 1|Biểu đồ cột: số khách qua các năm
|Thân bài 2|Biểu đồ tròn: lý do đến năm 2019`,
`almost four times as many = nhiều gần gấp bốn
the main reason for visiting = lý do chính để đến
nearly half of all visitors = gần một nửa số khách
respectively = lần lượt`,
'Biểu đồ tròn chỉ nói về năm 2019. Đừng suy ra lý do khiến số khách tăng, vì đề không cho biết.',
`The bar chart shows how many tourists came to the island of Solane in four different years between 2004 and 2019, while the pie chart gives the main reasons for their visits in the final year.

Overall, the number of tourists was almost four times as high in 2019 as in 2004. In 2019, most people came to the island for a holiday, and only a small minority were there for work.

In 2004, Solane received 120,000 visitors, and this figure was 60,000 higher five years later. Growth was even stronger after that. The total reached 310,000 in 2014 and 450,000 in 2019, which means that the largest increase, of 140,000, took place in the last five years.

As for the reasons, beach holidays were clearly the most important and attracted nearly half of all visitors (46%). Walking and nature came second, at 24%, so these two types of holiday together accounted for 70% of visits. The remaining visitors came to see their family or to do business, and these groups made up 17% and 13% respectively.`),

task1(11, 'Bản đồ, một ngôi làng thay đổi', 'The maps below show the village of Elmford in 1990 and in 2020.',
plan('Elmford in 1990', 'river along the north; farmland in the north-west; woods in the north-east; main road from west to east through the middle; houses in the south-west; small shop next to the houses; school in the south-east', [['River', 8, 8, 310, 22, BLUE], ['Farmland', 12, 46, 155, 68, GOLD], ['Woods', 190, 46, 158, 68, GREEN], ['Main road', 1, 126, 358, 20, VIOLET], ['Houses', 12, 160, 100, 66, PINK], ['Shop', 122, 160, 50, 32, GOLD], ['School', 248, 160, 100, 66, VIOLET]], north)
+ plan('Elmford in 2020', 'river along the north with a new footbridge; housing estate in the north-west where the farmland was; car park and smaller woods in the north-east; main road unchanged; houses in the south-west; supermarket in place of the small shop; school in the south-east', [['River', 8, 8, 310, 22, BLUE], ['New housing/estate', 12, 46, 155, 68, PINK], ['Car park', 190, 46, 74, 68, VIOLET], ['Woods', 272, 46, 76, 68, GREEN], ['Main road', 1, 126, 358, 20, VIOLET], ['Houses', 12, 160, 100, 66, PINK], ['Supermarket', 122, 160, 104, 66, GOLD], ['School', 248, 160, 100, 66, VIOLET]], `${north}<path d="M236 4v36" stroke="#f2b84b" stroke-width="5"/><text x="244" y="42" style="font-size:10px">Footbridge</text>`),
'Dạng bản đồ không có số. Cần ba thứ: *cái gì mới*, *cái gì mất*, *cái gì giữ nguyên*, và nó nằm ở đâu.',
`|Mở bài|Viết lại đề
|Tổng quan|Làng có nhiều nhà và công trình hơn, mất bớt đất ruộng và rừng
|Thân bài 1|Phía bắc đường lớn: ruộng, rừng, cầu
|Thân bài 2|Phía nam đường lớn: cửa hàng đổi, nhà và trường giữ nguyên`,
`was replaced by = được thay bằng
in the north-west of the village = ở phía tây bắc ngôi làng
was cut down to make way for = bị chặt để nhường chỗ cho
remained the same = vẫn như cũ`,
'Dùng câu bị động: "A car park was built", không viết "A car park built".',
`The maps illustrate how the village of Elmford changed between 1990 and 2020.

Overall, the village became more built-up over the thirty years. Farmland and part of the woods were lost, and new homes and services for residents appeared, although the main road and the older buildings in the south hardly changed.

The most significant changes took place north of the main road. In 1990, there was a large area of farmland in the north-west, but by 2020 this had been replaced by a new housing estate. To the east of it, the woods had become about half their original size, because some of the trees had been cut down to make way for a car park. In addition, a footbridge had been built over the river, which runs along the northern edge of the village.

South of the road, the only difference was the shop beside the houses. This small building was replaced by a much larger supermarket on the same site. The houses in the south-west and the school in the south-east both remained in the same place.`),

task1(12, 'Bản đồ, kế hoạch sửa thư viện', 'The plans below show a public library now and the changes that are planned for next year.',
plan('The library now', 'office in the north-west; adult books along the west side; reading desks in the centre; children\'s books in the north-east; newspapers in the south-east; entrance in the south', [['Office', 10, 10, 110, 60, VIOLET], ['Adult books', 10, 76, 110, 140, GOLD], ['Reading/desks', 132, 72, 96, 84, GREEN], ['Children\'s/books', 240, 10, 110, 60, PINK], ['Newspapers', 240, 76, 110, 140, BLUE]], '<path d="M150 239h60" stroke="#ff8a5c" stroke-width="5"/><text x="180" y="229" text-anchor="middle">Entrance</text>')
+ plan('The library next year', 'study rooms in the north-west; smaller adult books area in the west; new computer area in the south-west; reading desks in the centre; larger children\'s area in the north-east; cafe in the south-east; entrance in the south', [['Study rooms', 10, 10, 110, 60, VIOLET], ['Adult books', 10, 76, 110, 66, GOLD], ['Computers', 10, 148, 110, 68, BLUE], ['Reading/desks', 132, 72, 96, 84, GREEN], ['Children\'s/area', 240, 10, 110, 106, PINK], ['Café', 240, 122, 110, 94, GOLD]], '<path d="M150 239h60" stroke="#ff8a5c" stroke-width="5"/><text x="180" y="229" text-anchor="middle">Entrance</text>'),
'Một hình là *hiện tại*, một hình là *kế hoạch*. Dùng hiện tại đơn cho hình đầu, "will be" hoặc "is going to be" cho hình sau.',
`|Mở bài|Viết lại đề
|Tổng quan|Thư viện sẽ có thêm chỗ học, máy tính và quán cà phê, bớt chỗ để sách người lớn
|Thân bài 1|Phía tây: văn phòng, sách người lớn
|Thân bài 2|Phía đông: khu trẻ em, báo. Cửa vào và bàn đọc giữ nguyên`,
`will be turned into = sẽ được đổi thành
will be extended = sẽ được mở rộng
at the expense of = đổi lại phải mất bớt
No changes are planned for = Không có kế hoạch thay đổi`,
'Trong hình không có hướng bắc nam, nên viết "top left corner", "on the right", "near the entrance".',
`The two plans show the present layout of a public library and the way it will look after the changes that are planned for next year.

Overall, the library is going to offer more places to study, use computers and relax, while less space will be given to adult books and newspapers. The entrance and the centre of the building will stay as they are.

On the left-hand side, the office in the top corner will be turned into study rooms. Below it, the area for adult books, which now takes up the rest of this side, will be reduced to about half its size. The space that becomes free will be used for a new computer area.

There will also be major changes on the right. The children's section in the top corner is going to be made much larger. This will be possible because the newspaper area, which is currently below it, will be removed, and a café will be opened in the remaining space near the entrance. No changes are planned for the reading desks in the middle of the room.`),

task1(13, 'Quy trình, tái chế chai thủy tinh', 'The diagram below shows how glass bottles are recycled.',
steps('How glass bottles are recycled', ['Used bottles are put in a bottle bank', 'A lorry takes them to a recycling plant', 'The glass is sorted by colour', 'It is washed to remove labels and dirt', 'It is crushed into small pieces', 'It is melted with sand at about 1,500°C', 'The liquid glass is shaped into bottles', 'New bottles are filled and sold in shops'], 'Then the process starts again from step 1'),
'Quy trình thì dùng *hiện tại đơn, câu bị động*: "The glass is washed". Tổng quan cho biết có mấy bước, bắt đầu và kết thúc ở đâu.',
`|Mở bài|Viết lại đề
|Tổng quan|Tám bước, từ lúc bỏ chai cũ đến lúc bán chai mới. Là vòng lặp
|Thân bài 1|Bước 1-4: thu gom và làm sạch
|Thân bài 2|Bước 5-8: làm thành chai mới`,
`At the first stage, = Ở bước đầu tiên,
Once the glass has been washed, it is crushed. = Khi thủy tinh được rửa xong, nó được nghiền.
after which = sau đó
The cycle then begins again. = Chu trình lại bắt đầu.`,
'Đừng chép nguyên chữ trong hình. Nối các bước, đừng viết tám câu rời nhau.',
`The diagram illustrates the process by which used glass bottles are turned into new ones.

Overall, this is a continuous cycle that consists of eight stages. It begins when people return their empty bottles and ends when new bottles are sold, after which the same glass can be used again.

At the first stage, empty bottles are collected in special containers known as bottle banks. They are then transported by lorry to a recycling plant, where the glass is separated according to its colour. Before it can be used again, it also has to be cleaned so that no labels or dirt remain.

Once the glass has been washed, it is broken into small pieces. These are mixed with sand and heated to a temperature of around 1,500°C until they melt. While the glass is still liquid, it is formed into the shape of new bottles. Finally, the bottles are filled with drinks and delivered to shops, where customers buy them. When they are empty, they can be taken back to a bottle bank, and the cycle begins again.`),

task1(14, 'Quy trình, vòng đời rùa biển', 'The diagram below shows the life cycle of a sea turtle.',
steps('The life cycle of a sea turtle (ages are approximate)', ['Female digs a nest and lays about 100 eggs', 'Eggs stay in warm sand for about 60 days', 'Baby turtles hatch and crawl to the sea', 'Young turtles live in open ocean, 5-10 years', 'They move to coastal waters to feed', 'They become adults at 20-30 years old', 'Adults swim back to the area of their birth', 'They mate and females return to the beach'], 'Then the cycle starts again from step 1'),
'Quy trình tự nhiên thì con vật *tự làm*, nên phần lớn là câu chủ động: "The turtles hatch". Chỉ dùng bị động khi có ai làm cho nó.',
`|Mở bài|Viết lại đề
|Tổng quan|Vòng đời có tám bước, mất 20-30 năm mới trưởng thành. Bắt đầu và kết thúc trên bãi biển
|Thân bài 1|Từ trứng đến khi xuống biển
|Thân bài 2|Lớn lên ở biển và quay về`,
`lay eggs = đẻ trứng
after approximately 60 days = sau khoảng 60 ngày
spend the next five to ten years = sống năm đến mười năm tiếp theo
reach adulthood = trưởng thành`,
'Nhớ s ở ngôi thứ ba số ít: "the female digs", nhưng "the turtles dig".',
`The diagram shows the different stages in the life of a sea turtle, from the egg to the adult animal.

Overall, the life cycle has eight stages and takes place both on land and in the sea. It is a slow process, since the animals need at least twenty years to become adults, and it begins and ends on the same type of beach.

The cycle starts when a female turtle digs a hole in the sand and lays around 100 eggs in it. The eggs remain in the warm sand for about 60 days. After that, the baby turtles break out of their shells and immediately crawl down to the water.

The young turtles then spend the next five to ten years in the open ocean. When they are bigger, they move closer to the coast, where they look for food. They do not reach adulthood until they are between 20 and 30 years old. At this point, they swim back to the area where they were born in order to mate. Finally, the females come out of the sea to make their own nests, and the whole cycle is repeated.`),
];
