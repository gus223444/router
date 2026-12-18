import type { Menu, Tab } from '../../type' // ✅ Tab 추가

export const categories: Tab[] = ["전체", "햄버거", "음료수", "커피", "사이드·디저트"]; // ✅ string[] → Tab[]


// category는 위 categories 중 하나예요
export const menus: Menu[] = [
    { id: 1, name: "불고기버거", category: "햄버거", price: 4500, emoji: "🍔", color: "#FDF2E9", desc: "햄버거의 기본인 불고기버거예요." },
    { id: 2, name: "치즈버거", category: "햄버거", price: 5500, emoji: "🍔", color: "#ECFDF5", desc: "치즈의 풍미가 가득한 치즈버거예요." },
    { id: 3, name: "치킨버거", category: "햄버거", price: 5500, emoji: "🍔", color: "#F1F5F9", desc: "바삭한 치킨이 들어간 치킨버거예요." },
    { id: 4, name: "더블 불고기버거", category: "햄버거", price: 5500, emoji: "🍔", color: "#FFE4E6", desc: "패티가 두개 들어간 불고기버거예요." },
    { id: 5, name: "감자튀김", category: "사이드·디저트", price: 2500, emoji: "🍟", color: "#F5F5F4", desc: "갓 튀긴 바삭바삭한 감자튀김이에요." },
    { id: 6, name: "치즈스틱", category: "사이드·디저트", price: 2500, emoji: "🧀", color: "#FFEDD5", desc: "갓 튀긴 바삭한 치즈스틱이에요." },
    { id: 7, name: "콜라", category: "음료수", price: 2500, emoji: "🍹", color: "#FCE7F3", desc: "톡 쏘는 맛있는 콜라예요." },
    { id: 8, name: "사이다", category: "음료수", price: 2500, emoji: "🍹", color: "#FEF9C3", desc: "톡 쏘는 맛있는 사이다예요." },
    { id: 9, name: "마운틴 듀", category: "음료수", price: 2500, emoji: "🍹", color: "#F7FEE7", desc: "톡 쏘는 맛있는 마운틴 듀예요." },
    { id: 10, name: "망고 주스", category: "음료수", price: 2500, emoji: "🥭", color: "#FFFBEB", desc: "갓 따온 듯한 달달한 망고 주스예요." },
    { id: 11, name: "오렌지 주스", category: "음료수", price: 2500, emoji: "🍊", color: "#FEE2E2", desc: "갓 따온 듯한 상큼한 오렌지 주스예요." },
    { id: 12, name: "아메리카노", category: "커피", price: 3000, emoji: "☕", color: "#FEF3C7", desc: "진한 에스프레소에 물을 더한 기본 커피예요." },
    { id: 13, name: "카페라테", category: "커피", price: 4000, emoji: "🥛", color: "#EDE9FE", desc: "에스프레소에 부드러운 우유를 듬뿍 넣었어요." },
    { id: 14, name: "바닐라 라테", category: "커피", price: 4500, emoji: "🍨", color: "#FAF5FF", desc: "바닐라 향을 더해 달콤하고 부드러운 라테예요." },
    { id: 15, name: "카라멜 마키아토", category: "커피", price: 5000, emoji: "🍮", color: "#FFF7ED", desc: "우유 거품 위에 달콤한 카라멜을 뿌렸어요." },
    { id: 16, name: "소프트콘", category: "사이드·디저트", price: 1000, emoji: "🍦", color: "#F5F5F4", desc: "바닐라향의 부드러운 소프트콘이에요." },
];