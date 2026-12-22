import type { Card } from '../types'

/**
 * A small starter deck of N3-level words.
 * The example sentences were written for this project.
 * Add your own cards here: keep every `id` unique.
 */
export const cards: Card[] = [
  // daily life
  { id: 'junbi', word: '準備', reading: 'じゅんび', meaning: 'preparation', example: '旅行の準備はもう終わりましたか。', exampleMeaning: 'Have you finished getting ready for the trip?', category: 'daily' },
  { id: 'katazukeru', word: '片付ける', reading: 'かたづける', meaning: 'to tidy up', example: '部屋を片付けてから出かけます。', exampleMeaning: 'I will tidy my room before I go out.', category: 'daily' },
  { id: 'todokeru', word: '届ける', reading: 'とどける', meaning: 'to deliver', example: 'この荷物を友達に届けてください。', exampleMeaning: 'Please deliver this package to my friend.', category: 'daily' },
  { id: 'kinjo', word: '近所', reading: 'きんじょ', meaning: 'neighborhood', example: '近所に新しいカフェができました。', exampleMeaning: 'A new café opened in my neighborhood.', category: 'daily' },
  { id: 'yogoreru', word: '汚れる', reading: 'よごれる', meaning: 'to get dirty', example: '雨で靴が汚れてしまった。', exampleMeaning: 'My shoes got dirty in the rain.', category: 'daily' },
  { id: 'waribiki', word: '割引', reading: 'わりびき', meaning: 'discount', example: '学生は二割引で買えます。', exampleMeaning: 'Students can buy it at 20% off.', category: 'daily' },

  // work
  { id: 'shimekiri', word: '締め切り', reading: 'しめきり', meaning: 'deadline', example: 'レポートの締め切りは金曜日です。', exampleMeaning: 'The report deadline is Friday.', category: 'work' },
  { id: 'keiken', word: '経験', reading: 'けいけん', meaning: 'experience', example: '海外で働いた経験があります。', exampleMeaning: 'I have experience working abroad.', category: 'work' },
  { id: 'tantou', word: '担当', reading: 'たんとう', meaning: 'being in charge of', example: 'このプロジェクトの担当は私です。', exampleMeaning: 'I am in charge of this project.', category: 'work' },
  { id: 'soudan', word: '相談', reading: 'そうだん', meaning: 'talking something over; advice', example: '困ったときは先輩に相談します。', exampleMeaning: 'When I have a problem, I talk to a senior colleague.', category: 'work' },
  { id: 'kakunin', word: '確認', reading: 'かくにん', meaning: 'check; confirmation', example: '送る前にもう一度確認してください。', exampleMeaning: 'Please check once more before sending.', category: 'work' },
  { id: 'mensetsu', word: '面接', reading: 'めんせつ', meaning: 'interview', example: '来週、会社の面接を受けます。', exampleMeaning: 'I have a job interview next week.', category: 'work' },

  // feelings
  { id: 'kinchou', word: '緊張', reading: 'きんちょう', meaning: 'nervousness', example: '面接の前はいつも緊張します。', exampleMeaning: 'I always get nervous before an interview.', category: 'feelings' },
  { id: 'anshin', word: '安心', reading: 'あんしん', meaning: 'relief; peace of mind', example: '無事に着いたと聞いて安心しました。', exampleMeaning: 'I was relieved to hear you arrived safely.', category: 'feelings' },
  { id: 'hazukashii', word: '恥ずかしい', reading: 'はずかしい', meaning: 'embarrassed', example: '人の前で歌うのは恥ずかしい。', exampleMeaning: 'Singing in front of people is embarrassing.', category: 'feelings' },
  { id: 'natsukashii', word: '懐かしい', reading: 'なつかしい', meaning: 'nostalgic', example: 'この歌を聞くと、子供の頃を思い出して懐かしくなる。', exampleMeaning: 'This song reminds me of my childhood and makes me nostalgic.', category: 'feelings' },
  { id: 'kuyashii', word: '悔しい', reading: 'くやしい', meaning: 'frustrated; bitter', example: '試合に負けて本当に悔しかった。', exampleMeaning: 'I was really frustrated to lose the match.', category: 'feelings' },
  { id: 'gaman', word: '我慢', reading: 'がまん', meaning: 'patience; putting up with', example: '痛くても少し我慢してください。', exampleMeaning: 'Please bear with it a little, even if it hurts.', category: 'feelings' },

  // time
  { id: 'saikin', word: '最近', reading: 'さいきん', meaning: 'recently', example: '最近、日本語の勉強を始めました。', exampleMeaning: 'I recently started studying Japanese.', category: 'time' },
  { id: 'shourai', word: '将来', reading: 'しょうらい', meaning: 'the future', example: '将来は日本で働きたいです。', exampleMeaning: 'In the future, I want to work in Japan.', category: 'time' },
  { id: 'tochuu', word: '途中', reading: 'とちゅう', meaning: 'on the way; midway', example: '駅へ行く途中で雨が降り出した。', exampleMeaning: 'It started to rain on the way to the station.', category: 'time' },
  { id: 'izen', word: '以前', reading: 'いぜん', meaning: 'before; formerly', example: '以前この町に住んでいました。', exampleMeaning: 'I used to live in this town.', category: 'time' },
  { id: 'kyuuni', word: '急に', reading: 'きゅうに', meaning: 'suddenly', example: '急に予定が変わりました。', exampleMeaning: 'The plan changed suddenly.', category: 'time' },
  { id: 'fudan', word: '普段', reading: 'ふだん', meaning: 'usually', example: '普段は七時に起きます。', exampleMeaning: 'I usually get up at seven.', category: 'time' },
]
