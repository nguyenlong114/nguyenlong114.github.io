// 24 từ học thuật, hai bài Writing và một bài Speaking đủ 3 phần theo khuôn IELTS Academic, web tự soạn. Đề Reading ở doc1-3.js, đề Listening ở nghe1-4.js.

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
