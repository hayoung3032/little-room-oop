
// 1. 개별 취미의 정보와 동작을 관리하는 클래스
class Hobby {
    constructor(name, description, category, icon) {

        // 필수 정보 유효성 검사
        if (!name.trim() || !description.trim()) {
            throw new Error("Name and description are required.");
        }

        if (!["Creative", "Lifestyle"].includes(category)) {
            throw new Error("Invalid category.");
        }

        this.name = name;
        this.description = description;
        this.category = category;
        this.icon = icon;
    }

    // 검색어와 카테고리가 일치하는지 확인
    matches(keyword, category) {
        const matchesKeyword = this.name
            .toLowerCase()
            .includes(keyword.toLowerCase().trim());

        const matchesCategory =
            category === "All" || this.category === category;

        return matchesKeyword && matchesCategory;
    }
}


// 2. 전체 취미 목록을 관리하는 클래스
class HobbyManager {
    constructor() {
        this.hobbies = [];
    }

    // 새로운 취미 객체 추가
    addHobby(hobby) {
        if (!(hobby instanceof Hobby)) {
            throw new Error("Invalid hobby object.");
        }

        this.hobbies.push(hobby);
    }

    // 조건에 맞는 취미 목록 반환
    search(keyword, category) {
        return this.hobbies.filter(
            hobby => hobby.matches(keyword, category)
        );
    }
}


// 3. 취미 카드를 화면에 표시하는 클래스
class HobbyRenderer {
    constructor(container) {
        this.container = container;
    }

    render(hobbies) {

        // 기존 표시 내용 초기화
        this.container.replaceChildren();

        // 검색 결과가 없는 경우
        if (hobbies.length === 0) {
            this.container.textContent = "No hobbies found.";
            return;
        }

        // 취미 객체를 이용하여 카드 자동 생성
        hobbies.forEach(hobby => {
            const card = document.createElement("article");
            card.className = "card";

            const icon = document.createElement("div");
            icon.className = "emoji";
            icon.textContent = hobby.icon;

            const title = document.createElement("h3");
            title.textContent = hobby.name;

            const category = document.createElement("small");
            category.textContent = hobby.category;

            const description = document.createElement("p");
            description.textContent = hobby.description;

            card.append(icon, title, category, description);
            this.container.appendChild(card);
        });
    }
}


// 4. 섹션의 펼침 상태를 관리하는 클래스
class Section {
    constructor(button, content) {
        this.button = button;
        this.content = content;
        this.isOpen = true;

        this.button.addEventListener("click", () => {
            this.toggle();
        });

        this.update();
    }

    // 자신의 상태만 변경
    toggle() {
        this.isOpen = !this.isOpen;
        this.update();
    }

    // 변경된 상태를 화면에 반영
    update() {
        this.content.hidden = !this.isOpen;

        this.button.textContent =
            this.isOpen ? "Hide −" : "Show +";

        this.button.setAttribute(
            "aria-expanded", String(this.isOpen)
        );
    }
}


// 5. 취미 객체 생성 및 등록
const manager = new HobbyManager();

manager.addHobby(new Hobby(
    "Knitting",
    "Creating something meaningful, one stitch at a time.",
    "Creative",
    "🧶"
));

manager.addHobby(new Hobby(
    "Journaling",
    "Writing down my thoughts and little memories.",
    "Creative",
    "📓"
));

manager.addHobby(new Hobby(
    "Organizing",
    "Making my room a cozy and peaceful space.",
    "Lifestyle",
    "🪴"
));


// 6. 객체 간 협력을 통한 화면 갱신
const renderer = new HobbyRenderer(
    document.getElementById("hobbyCards")
);

const searchInput = document.getElementById("hobbySearch");
const categorySelect = document.getElementById("categoryFilter");

function updateHobbies() {
    const results = manager.search(
        searchInput.value,
        categorySelect.value
    );

    renderer.render(results);

    document.getElementById("resultCount").textContent =
        results.length + " hobbies found";
}


// 7. 사용자 요청 처리
searchInput.addEventListener("input", updateHobbies);
categorySelect.addEventListener("change", updateHobbies);

document.getElementById("resetFilter")
    .addEventListener("click", () => {
        searchInput.value = "";
        categorySelect.value = "All";
        updateHobbies();
    });


// 8. 각각의 섹션 객체 생성
document.querySelectorAll(".toggle-btn").forEach(button => {
    const content = document.getElementById(
        button.dataset.target
    );

    new Section(button, content);
});


// 9. 초기 화면 표시
updateHobbies();
