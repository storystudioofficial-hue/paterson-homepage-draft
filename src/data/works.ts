// 리디자인 시안용 작품 목록. 팔레트는 기존 사이트(index.astro)의 작품별 색점과 같다.
export type Season = 'spring' | 'summer' | 'autumn' | 'winter';

export interface Work {
  file: string;
  title: string;
  year: number;
  group: string;
  season: Season;
  alt: string;
  palette: string[];
}

export const works: Work[] = [
  { file: 'season-spring.jpg', title: 'Tulip Ripple', year: 2026, group: 'Simple & Round', season: 'spring', alt: '튤립 꽃밭과 나무 아래 토끼 두 마리', palette: ['#547231', '#91ac55', '#bcc94c', '#f4ce90', '#d2ebed'] },
  { file: 'w-picnic.jpg', title: 'Picinic With', year: 2026, group: 'Simple & Round', season: 'spring', alt: '잔디밭에서 강아지와 소풍하는 여성', palette: ['#74b16b', '#bac972', '#b4895a', '#d0d0b1', '#f0ead3'] },
  { file: 'w-sprouting.jpg', title: 'Memories, Sprouting', year: 2026, group: 'Oil Pastel Texture', season: 'spring', alt: '온실과 분수, 꽃밭이 있는 수목원 풍경', palette: ['#94b148', '#d58c6c', '#f6d0b7', '#cce5d9', '#f1f6f7'] },
  { file: 'w-tennis.jpg', title: 'Tennis court', year: 2026, group: 'Simple & Round', season: 'spring', alt: '숲속 테니스 코트에서 테니스 치는 사람들', palette: ['#3b6b3a', '#518d53', '#70ac6f', '#94b994', '#f4fcf8'] },
  { file: 'season-summer.jpg', title: '능소화의 계절', year: 2025, group: 'Green & Red', season: 'summer', alt: '능소화 덩굴 아래 파라솔 테이블에 앉은 두 사람', palette: ['#336c2a', '#759031', '#b1af8f', '#d4c9b2', '#f4f8f7'] },
  { file: 'w-beach.jpg', title: 'Beach Explorer', year: 2026, group: 'Oil Pastel Texture', season: 'summer', alt: '바닷가에서 모래놀이하는 아이들', palette: ['#3092d3', '#8dcbfc', '#d9b48a', '#f4d1a9', '#f0f6fa'] },
  { file: 'w-jeep.jpg', title: 'Jeep, Camp, and Us', year: 2025, group: 'Green & Red', season: 'summer', alt: '빨간 지프와 캠핑하는 커플, 강아지', palette: ['#708c37', '#90b2ac', '#b4cfc8', '#ae0a11', '#edf4f3'] },
  { file: 'w-flowershop.jpg', title: '패터슨 할아버지의 꽃집', year: 2026, group: 'Simple & Round', season: 'summer', alt: '꽃집 앞에서 물 주는 할아버지', palette: ['#6ab06e', '#faa871', '#ca796b', '#cdd2d4', '#edf4f2'] },
  { file: 'w-florist.jpg', title: "The Florist's Studio", year: 2025, group: 'Oil Pastel Texture', season: 'autumn', alt: '꽃집 안의 플로리스트와 손님', palette: ['#486e38', '#8b572d', '#a7754c', '#d6b189', '#f3edd9'] },
  { file: 'w-hongkong.jpg', title: 'Hongkong', year: 2026, group: 'Green & Red', season: 'autumn', alt: '빨간 2층 트램이 지나가는 홍콩 거리', palette: ['#2c5315', '#49752a', '#716954', '#928975', '#b0a995'] },
  { file: 'w-ramen.jpg', title: 'La Vie Ramen', year: 2025, group: 'Blue & Brown', season: 'autumn', alt: '발코니에서 컵라면 먹는 커플', palette: ['#323130', '#8b9193', '#aeb2b3', '#f0d3af', '#eff6f9'] },
  { file: 'w-matcha.jpg', title: 'Matcha Girlie', year: 2026, group: 'Spot Illustration', season: 'autumn', alt: '말차 메뉴 조각 그림 모음', palette: ['#719052', '#94b171', '#b0c592', '#eab5ca', '#f9f7f4'] },
  { file: 'w-wintercoming.jpg', title: 'Winter Is Coming', year: 2025, group: 'Winter Mood', season: 'winter', alt: '눈 내리는 밤 파리 건물과 창 속 사람들', palette: ['#162b4e', '#34466f', '#ab8f73', '#d0b493', '#e6d8c8'] },
  { file: 'w-attic.jpg', title: 'Cozy Winter Attic', year: 2025, group: 'Winter Mood', season: 'winter', alt: '다락방의 커플과 잠든 강아지', palette: ['#162b4e', '#a41c19', '#907664', '#c6b2a5', '#e6d9d1'] },
  { file: 'w-frosty.jpg', title: 'Four Kids and a Frosty Friend', year: 2025, group: 'Winter Mood', season: 'winter', alt: '눈사람과 아이들', palette: ['#0e340e', '#546b4c', '#74896e', '#accde5', '#eff0f1'] },
  { file: 'w-seollal.jpg', title: '눈오는 설날', year: 2026, group: 'Blue & Brown', season: 'winter', alt: '눈 덮인 한옥 앞 한복 차림 두 사람과 고양이', palette: ['#772d10', '#908f8f', '#b4b4b2', '#d0d1d1', '#f5f7f8'] },
  { file: 'season-winter.jpg', title: '자작나무 숲 속에 사슴 한 마리', year: 2025, group: 'Blue & Brown', season: 'winter', alt: '눈 덮인 자작나무 숲의 새끼 사슴', palette: ['#1a5773', '#3083a8', '#afb0b0', '#d1d3d2', '#f2f3f4'] },
];

// 패프 11월 벽난로 그림(인스타 2026-11-18)에서 뽑은 겨울 팔레트
export const fireplace = ['#677d57', '#59573d', '#e4d9cb', '#fcb6d0', '#aa9c76', '#34231f'];

// 예시 영상: 패프 인스타 릴스에서 자른 클립(로컬 시안 전용, 저장소에 올리지 않음)
export const clips = {
  hands: { src: '/sample-media/atelier-hands.mp4', poster: '/sample-media/atelier-hands.jpg', title: '오일 파스텔 질감 살리기', reel: 'https://www.instagram.com/reel/Da0D7e1PmXk/' },
  brush: { src: '/sample-media/atelier-brush.mp4', poster: '/sample-media/atelier-brush.jpg', title: '기본 브러시 커스텀', reel: 'https://www.instagram.com/reel/Da0D7e1PmXk/' },
  daynight: { src: '/sample-media/daynight.mp4', poster: '/sample-media/daynight.jpg', title: '낮 그림을 밤으로', reel: 'https://www.instagram.com/reel/Da7JWUjPeDu/' },
  daynightEnd: { src: '/sample-media/daynight-end.mp4', poster: '/sample-media/daynight-end.jpg', title: '낮 vs 밤', reel: 'https://www.instagram.com/reel/Da7JWUjPeDu/' },
  seasons: { src: '/sample-media/seasons-swap.mp4', poster: '/sample-media/seasons-swap.jpg', title: '봄 vs 가을, 두 가지 버전', reel: 'https://www.instagram.com/reel/DfqwbESPrnS/' },
  xmas: { src: '/sample-media/winter-xmas.mp4', poster: '/sample-media/winter-xmas.jpg', title: '우리들의 크리스마스 루틴', reel: 'https://www.instagram.com/reel/DfYos5BvWtK/' },
  coffee: { src: '/sample-media/coffee-loop.mp4', poster: '/sample-media/coffee-loop.jpg', title: '날 위해 내리는 커피 한잔', reel: 'https://www.instagram.com/reel/DfRQ8i3vkDM/' },
};
