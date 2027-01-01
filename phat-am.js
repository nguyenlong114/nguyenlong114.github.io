// 10 bài phát âm cho người Việt. h: lý thuyết (cùng cách viết với bài ngữ pháp). words: từ = nghĩa. sents: câu = nghĩa.
// pairs: nghe rồi chọn một trong hai từ. ask: câu hỏi | đáp án đúng; sai; sai | giải thích.
const lesson = (t, h, words, sents, { pairs = '', ask = '' }) => {
  const two = (text) => text.trim().split('\n').map((l) => l.split(' = '));
  return { t, h, words: two(words), sents: two(sents), pairs: pairs.trim() ? pairs.trim().split(', ').map((p) => p.split('/')) : [], ask: ask.trim() ? ask.trim().split('\n').map((l) => { const [q, a, why] = l.split('|'); return [q, a.split(';'), why]; }) : [] };
};
export default [
lesson('Âm cuối: đừng nuốt mất', `
Tiếng Việt khép miệng ở cuối từ mà không bật hơi, nên người Việt hay bỏ âm cuối tiếng Anh. Khi đó *rice*, *ride* và *right* nghe giống hệt nhau.
# Cách làm
Đọc từ, rồi *đọc rõ thêm âm cuối* thật ngắn. Để tay trước miệng: với p, t, k, f, s bạn phải thấy có hơi.
| Âm cuối | Cách đặt miệng | Ví dụ |
| t, d | đầu lưỡi chạm lợi trên rồi thả | right, ride |
| k, g | cuống lưỡi chạm vòm rồi thả | back, bag |
| p, b | khép môi rồi thả | cap, cab |
| s, z | hơi xì qua răng | rice, rise |
| l | đầu lưỡi chạm lợi trên, giữ lại | feel, call |
! Đừng thêm nguyên âm vào sau. "Like" không đọc thành "lai-cờ". Âm cuối chỉ là hơi, rất nhẹ.
# Âm cuối hữu thanh và vô thanh
Nguyên âm đứng trước d, g, b, z, v *dài hơn* khi đứng trước t, k, p, s, f. "Bag" dài hơn "back".`, `
right = đúng
ride = đi xe
rice = gạo, cơm
back = lưng; trở lại
bag = túi
life = cuộc sống
live = sống
feel = cảm thấy`, `
I like to ride my bike at night. = Tôi thích đạp xe vào buổi tối.
Most people need eight hours of sleep. = Phần lớn mọi người cần ngủ tám tiếng.`, { pairs: 'right/ride, rice/rise, back/bag, cap/cab, life/live, leaf/leave, seat/seed, lock/log, white/wide, place/plays' }),
lesson('Đuôi -s và -es: ba cách đọc', `
Đuôi -s xuất hiện ở danh từ số nhiều, động từ ngôi he/she/it và sở hữu. Bỏ âm này, người nghe tưởng bạn sai ngữ pháp.
# Ba cách đọc
| Âm cuối của từ gốc | Đọc là | Ví dụ |
| p, t, k, f, θ | /s/ | stops, cats, books |
| s, z, ʃ, tʃ, dʒ | /ɪz/, thêm một âm tiết | buses, watches, changes |
| mọi âm còn lại | /z/ | cars, plays, friends |
! Xét theo *âm*, không theo chữ. "Laugh" viết gh nhưng đọc là /f/, nên "laughs" đọc /s/.
# Cách kiểm tra nhanh
Đặt tay lên cổ họng. Âm cuối của từ gốc *không rung* thì đọc /s/. Có rung thì đọc /z/.`, `
books = những quyển sách
cats = những con mèo
friends = những người bạn
plays = chơi
buses = những chiếc xe buýt
watches = xem; đồng hồ
changes = thay đổi
laughs = cười`, `
She watches films and reads books. = Cô ấy xem phim và đọc sách.
He works in an office and makes phone calls. = Anh ấy làm ở văn phòng và gọi điện thoại.`, { ask: `
Đuôi -s trong "books" đọc là gì?|/s/;/z/;/ɪz/|Book kết thúc bằng /k/, không rung.
Đuôi -s trong "friends" đọc là gì?|/z/;/s/;/ɪz/|Friend kết thúc bằng /d/, có rung.
Đuôi -es trong "watches" đọc là gì?|/ɪz/;/s/;/z/|Watch kết thúc bằng /tʃ/, phải thêm âm tiết.
Đuôi -s trong "laughs" đọc là gì?|/s/;/z/;/ɪz/|Laugh kết thúc bằng âm /f/.
Đuôi -s trong "plays" đọc là gì?|/z/;/s/;/ɪz/|Play kết thúc bằng nguyên âm, có rung.
Đuôi -s trong "changes" đọc là gì?|/ɪz/;/z/;/s/|Change kết thúc bằng /dʒ/.
Đuôi -s trong "stops" đọc là gì?|/s/;/z/;/ɪz/|Stop kết thúc bằng /p/.
Đuôi -s trong "roads" đọc là gì?|/z/;/s/;/ɪz/|Road kết thúc bằng /d/.
Từ "buses" có mấy âm tiết?|2;1;3|Bu-ses: đuôi /ɪz/ thêm một âm tiết.
Từ "makes" có mấy âm tiết?|1;2;3|Make kết thúc bằng /k/, chỉ thêm /s/, không thêm âm tiết.` }),
lesson('Đuôi -ed: ba cách đọc', `
Khi kể chuyện quá khứ ở Speaking Part 2, gần như câu nào cũng có -ed.
# Ba cách đọc
| Âm cuối của từ gốc | Đọc là | Ví dụ |
| t, d | /ɪd/, thêm một âm tiết | wanted, needed |
| p, k, f, s, ʃ, tʃ, θ | /t/ | stopped, worked, watched |
| mọi âm còn lại | /d/ | lived, played, opened |
! Lỗi hay gặp: đọc "worked" thành hai âm tiết "wơ-kịt". Từ này chỉ có *một* âm tiết.
# Ngoại lệ hay gặp
Một số tính từ đuôi -ed vẫn đọc /ɪd/: *naked, wicked, crowded, interested*. Hai từ đầu là ngoại lệ thật. Hai từ sau theo đúng quy tắc, vì có t hoặc d ở trước.`, `
worked = đã làm việc
watched = đã xem
stopped = đã dừng
lived = đã sống
played = đã chơi
wanted = đã muốn
needed = đã cần
decided = đã quyết định`, `
I visited my grandparents and stayed for a week. = Tôi đã thăm ông bà và ở lại một tuần.
We talked, laughed and watched old films. = Chúng tôi trò chuyện, cười và xem phim cũ.`, { ask: `
Đuôi -ed trong "worked" đọc là gì?|/t/;/d/;/ɪd/|Work kết thúc bằng /k/.
Đuôi -ed trong "wanted" đọc là gì?|/ɪd/;/t/;/d/|Want kết thúc bằng /t/, phải thêm âm tiết.
Đuôi -ed trong "lived" đọc là gì?|/d/;/t/;/ɪd/|Live kết thúc bằng /v/, có rung.
Đuôi -ed trong "watched" đọc là gì?|/t/;/d/;/ɪd/|Watch kết thúc bằng /tʃ/.
Đuôi -ed trong "decided" đọc là gì?|/ɪd/;/d/;/t/|Decide kết thúc bằng âm /d/.
Đuôi -ed trong "played" đọc là gì?|/d/;/t/;/ɪd/|Play kết thúc bằng nguyên âm.
Đuôi -ed trong "laughed" đọc là gì?|/t/;/d/;/ɪd/|Laugh kết thúc bằng âm /f/.
Đuôi -ed trong "opened" đọc là gì?|/d/;/ɪd/;/t/|Open kết thúc bằng /n/, có rung.
Từ "stopped" có mấy âm tiết?|1;2;3|Chỉ thêm /t/, không thêm âm tiết.
Từ "visited" có mấy âm tiết?|3;2;4|Vi-si-ted: visit kết thúc bằng /t/ nên thêm một âm tiết.` }),
lesson('Hai âm TH', `
Tiếng Việt không có hai âm này. Chữ "th" của tiếng Việt là âm khác, bật hơi mạnh, nên đừng dùng thay.
# Cách đặt lưỡi
Đặt *đầu lưỡi giữa hai hàm răng*, thò ra một chút, rồi thổi hơi qua khe. Nhìn gương phải thấy đầu lưỡi.
| Âm | Cổ họng | Ví dụ |
| /θ/ | không rung | think, three, health |
| /ð/ | rung | this, they, mother |
# Lỗi hay gặp
| Bạn đọc | Người nghe hiểu thành |
| think bằng s | sink: chìm |
| three bằng t | tree: cái cây |
| they bằng d | day: ngày |
! Với các từ nhỏ như the, this, that, chỉ cần chạm nhẹ lưỡi vào răng. Đừng nhấn mạnh.`, `
think = nghĩ
three = ba
health = sức khỏe
month = tháng
this = này
they = họ
mother = mẹ
weather = thời tiết`, `
I think the weather is better this month. = Tôi nghĩ tháng này thời tiết đẹp hơn.
They have three brothers. = Họ có ba anh em trai.`, { pairs: 'think/sink, three/tree, thank/tank, they/day, then/den, mouth/mouse, thick/sick, path/pass, those/doze, thin/tin' }),
lesson('SH, CH, J và S', `
Bốn âm này dễ lẫn vì nhiều vùng ở Việt Nam đọc s và x, ch và tr giống nhau.
| Âm | Chữ hay gặp | Cách làm | Ví dụ |
| /s/ | s, c | môi dẹt, lưỡi gần răng | see, city |
| /ʃ/ | sh, tion | *tròn môi*, lưỡi lùi lại | she, station |
| /tʃ/ | ch, tch | như /ʃ/ nhưng chặn hơi rồi bật ra | cheap, watch |
| /dʒ/ | j, ge | như /tʃ/ nhưng cổ họng rung | job, large |
# Mẹo
Với /ʃ/, hãy làm như đang bảo người khác im lặng: "shhh". Môi phải tròn và chu ra.
! Đuôi -tion luôn đọc là /ʃən/: station, education, population. Riêng question đọc là /tʃən/.`, `
she = cô ấy
see = nhìn thấy
cheap = rẻ
job = công việc
watch = xem
large = lớn
station = nhà ga
education = giáo dục`, `
She chose a cheap shop near the station. = Cô ấy chọn một cửa hàng rẻ gần nhà ga.
I should finish my education before I change jobs. = Tôi nên học xong trước khi đổi việc.`, { pairs: 'she/see, ship/sip, sheep/cheap, shop/chop, share/chair, cheap/jeep, choke/joke, rich/ridge, wash/watch, shoes/choose' }),
lesson('Ship và sheep: i ngắn, i dài', `
Hai âm này *khác cả độ dài lẫn khuôn miệng*. Chỉ kéo dài thôi thì chưa đủ.
| Âm | Cách làm | Ví dụ |
| /iː/ | kéo môi sang hai bên như cười, giữ lâu | sheep, leave, eat |
| /ɪ/ | miệng thả lỏng, ngắn, gần giữa "i" và "ê" | ship, live, it |
# Nhìn chữ để đoán
| Chữ | Thường đọc | Ví dụ |
| ee, ea | /iː/ | see, teach |
| i giữa hai phụ âm | /ɪ/ | sit, big |
! Có ngoại lệ: *bread, head, weather* viết ea nhưng đọc /e/. Women đọc là /ˈwɪmɪn/.`, `
sheep = con cừu
ship = con tàu
leave = rời đi
live = sống
eat = ăn
it = nó
cheap = rẻ
chip = khoai tây chiên`, `
I live near the sea but I want to leave. = Tôi sống gần biển nhưng tôi muốn rời đi.
Please sit in this seat. = Mời ngồi ghế này.`, { pairs: 'sheep/ship, leave/live, seat/sit, eat/it, cheap/chip, feel/fill, heat/hit, sleep/slip, steal/still, reach/rich' }),
lesson('Bed, bad và bud', `
Ba âm này đều bị đọc thành "e" hoặc "a" của tiếng Việt.
| Âm | Cách làm | Ví dụ |
| /e/ | miệng mở vừa, gần "e" tiếng Việt | bed, men, said |
| /æ/ | *há miệng rộng* và kéo sang hai bên | bad, man, have |
| /ʌ/ | miệng thả lỏng, ngắn, gần "ă" hoặc "â" | bud, much, some |
# Cách thử
Đọc *bed* rồi *bad* trước gương. Sang từ bad, hàm dưới phải hạ thấp hơn rõ rệt.
! Chữ o đôi khi đọc /ʌ/: *some, come, money, son, month*.`, `
bed = giường
bad = xấu
men = đàn ông (số nhiều)
man = đàn ông
cup = cái cốc
cap = mũ lưỡi trai
much = nhiều
money = tiền`, `
My dad had a bad day. = Bố tôi có một ngày tồi tệ.
Some men spend too much money. = Một số đàn ông tiêu quá nhiều tiền.`, { pairs: 'bed/bad, men/man, pen/pan, said/sad, cup/cap, run/ran, much/match, truck/track, head/had, hut/hat' }),
lesson('Cụm phụ âm: street, asked', `
Tiếng Anh cho phép hai, ba phụ âm đứng liền nhau. Người Việt hay bỏ bớt một âm, hoặc chèn thêm "ơ".
# Ở đầu từ
Kéo dài âm s, rồi trượt thẳng sang âm sau: *sss-top*, không đọc "xờ-tóp".
| Cụm | Ví dụ |
| st, sp, sk | stop, speak, school |
| tr, dr, pr | travel, drive, problem |
| str, spr | street, spring |
# Ở cuối từ
| Cụm | Ví dụ |
| -nt, -nd | want, friend |
| -st, -sk | most, task |
| -lp, -ld | help, world |
! Cụm quá khó thì người bản xứ cũng lược bớt: trong "asked" âm k gần như mất, nghe như "ast". Bạn giữ âm *cuối cùng* là quan trọng nhất.`, `
stop = dừng
school = trường học
street = đường phố
problem = vấn đề
friend = bạn
most = hầu hết
help = giúp đỡ
world = thế giới`, `
Most students travel to school by train. = Phần lớn học sinh đi học bằng tàu.
My best friend helped me to solve the problem. = Bạn thân nhất đã giúp tôi giải quyết vấn đề.`, { pairs: 'stop/top, train/rain, street/treat, sport/port, play/pay, cold/code, help/hell, most/mode, blow/below, friend/fend' }),
lesson('Trọng âm của từ', `
Từ có hai âm tiết trở lên có một âm tiết đọc *to hơn, dài hơn, cao hơn*. Đặt sai trọng âm khó hiểu hơn đọc sai một âm.
# Bốn quy tắc hay dùng
| Loại từ | Trọng âm | Ví dụ |
| danh từ, tính từ 2 âm tiết | thường âm 1 | TAble, HAPpy |
| động từ 2 âm tiết | thường âm 2 | deCIDE, reLAX |
| đuôi -tion, -sion, -ic, -ity | âm ngay trước đuôi | inforMAtion, ecoNOMic |
| danh từ ghép | phần đầu | BUS stop, HOMEwork |
! Đây là xu hướng, có ngoại lệ: hoTEL, ANswer. Từ mới thì tra từ điển, dấu ˈ đứng ngay trước âm tiết được nhấn.
# Cùng chữ, khác trọng âm
> REcord = bản ghi (danh từ)
> reCORD = ghi lại (động từ)`, `
information = thông tin
economic = thuộc về kinh tế
education = giáo dục
environment = môi trường
decide = quyết định
hotel = khách sạn
opportunity = cơ hội
comfortable = thoải mái`, `
Education gives people more opportunities. = Giáo dục cho mọi người nhiều cơ hội hơn.
We decided to stay in a comfortable hotel. = Chúng tôi quyết định ở một khách sạn thoải mái.`, { ask: `
"Information" nhấn vào đâu?|inforMAtion;INformation;inFORmation|Đuôi -tion: nhấn âm ngay trước đuôi.
"Economic" nhấn vào đâu?|ecoNOMic;eCOnomic;ECOnomic|Đuôi -ic: nhấn âm ngay trước đuôi.
"Ability" nhấn vào đâu?|aBILity;ABility;abiLIty|Đuôi -ity: nhấn âm ngay trước đuôi.
"Decide" nhấn vào đâu?|deCIDE;DEcide;nhấn đều hai âm|Động từ hai âm tiết thường nhấn âm 2.
"Table" nhấn vào đâu?|TAble;taBLE;nhấn đều hai âm|Danh từ hai âm tiết thường nhấn âm 1.
"Hotel" nhấn vào đâu?|hoTEL;HOtel;nhấn đều hai âm|Ngoại lệ: danh từ nhưng nhấn âm 2.
"Record" trong "Please record your voice" nhấn vào đâu?|reCORD;REcord;nhấn đều hai âm|Ở đây là động từ.
"Environment" nhấn vào đâu?|enVIronment;ENvironment;environMENT|Nhấn âm thứ hai: /ɪnˈvaɪrənmənt/.
"Opportunity" nhấn vào đâu?|opporTUnity;opPORtunity;OPportunity|Đuôi -ity: nhấn âm ngay trước đuôi.
"Homework" nhấn vào đâu?|HOMEwork;homeWORK;nhấn đều hai phần|Danh từ ghép nhấn phần đầu.` }),
lesson('Nhịp câu, nối âm và ngữ điệu', `
Người bản xứ không đọc đều từng từ. Họ *nhấn từ mang nghĩa* và lướt nhanh từ ngữ pháp. Nắm được điều này, phần Listening cũng dễ hơn.
| Thường nhấn | Thường lướt |
| danh từ, động từ chính, tính từ, trạng từ | a, the, to, of, and, can, was, he |
> I WENT to the SHOP to BUY some BREAD. = Tôi ra cửa hàng mua bánh mì.
# Nối âm
Từ trước kết thúc bằng phụ âm, từ sau bắt đầu bằng nguyên âm thì đọc liền.
> an apple, nghe như "a-napple" = một quả táo
> turn it off, nghe như "tur-ni-toff" = tắt nó đi
# Ngữ điệu
| Loại câu | Giọng cuối câu |
| câu kể | đi xuống |
| câu hỏi what, where, why | thường đi xuống |
| câu hỏi yes/no | thường đi lên |
! Ở Speaking, đọc đều đều như đọc bài sẽ nghe như học thuộc. Hãy nhấn từ quan trọng nhất trong câu.`, `
an apple = một quả táo
turn it off = tắt nó đi
pick it up = nhặt nó lên
a lot of = nhiều
kind of = kiểu như
as soon as = ngay khi`, `
I went to the shop to buy some bread. = Tôi ra cửa hàng mua bánh mì.
Can you turn it off? = Bạn tắt nó đi được không?
What do you do at the weekend? = Cuối tuần bạn làm gì?`, { ask: `
Từ nào thường được nhấn trong "I went to the shop"?|shop;to;the|Danh từ mang nghĩa chính.
Từ nào thường được lướt trong "a cup of tea"?|of;cup;tea|Giới từ là từ ngữ pháp.
Khi nói "turn it off", người bản xứ thường đọc thế nào?|nối liền ba từ;nghỉ sau mỗi từ;bỏ hẳn từ it|Phụ âm cuối nối sang nguyên âm đầu của từ sau.
Giọng cuối câu "Do you like music?" thường thế nào?|đi lên;đi xuống;giữ nguyên|Câu hỏi yes/no thường lên giọng.
Giọng cuối câu "Where do you live?" thường thế nào?|đi xuống;đi lên;giữ nguyên|Câu hỏi có từ để hỏi thường xuống giọng.
Cặp từ nào nối âm được?|an apple;a book;the car|An kết thúc bằng phụ âm, apple bắt đầu bằng nguyên âm.
"I can SWIM", từ can thường đọc thế nào?|ngắn và nhẹ;dài và rõ;to nhất câu|Can ở câu khẳng định được lướt.
Trong "I CAN'T swim", vì sao can't được nhấn?|Nó mang nghĩa phủ định.;Nó đứng thứ hai trong câu.;Nó là từ ngắn.|Từ phủ định làm đổi nghĩa cả câu nên phải rõ.
Giọng cuối câu "I live in Hanoi." thế nào?|đi xuống;đi lên;cao rồi giữ nguyên|Câu kể xuống giọng.
Hôm nay bạn đi bộ, người khác tưởng bạn đi xe buýt. Bạn nhấn từ nào trong "I WALKED to school today"?|walked;school;today|Nhấn thông tin mới hoặc cần sửa.` }),
];
