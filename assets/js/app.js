document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-all-item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-all-question");
    const answer = item.querySelector(".faq-all-answer");
    const toggle = item.querySelector(".faq-toggle");

    questionBtn.addEventListener("click", function () {
      const isOpen = item.classList.contains("open");

      // 全て閉じる（他の開いているパネルを閉じる）
      faqItems.forEach((el) => {
        el.classList.remove("open");
        el.querySelector(".faq-all-answer").style.maxHeight = null;
        el.querySelector(".faq-toggle").textContent = "＋";
      });

      // 押された質問が開かれてなければ開く
      if (!isOpen) {
        item.classList.add("open");
        answer.style.maxHeight = answer.scrollHeight + "px"; // 高さを設定してアニメーション
        toggle.textContent = "−";
      }
    });
  });
});



function showForm(type) {
      const yesEstimate = document.getElementById("yesEstimateForm");
      const noEstimate = document.getElementById("noEstimateForm");

      // すべて非表示にする
      yesEstimate.classList.remove("active");
      noEstimate.classList.remove("active");

      // 選ばれた方を表示
      if (type === "yesEstimate") {
        yesEstimate.classList.add("active");
      } else if (type === "noEstimate") {
        noEstimate.classList.add("active");
      }
    }

const buttons = document.querySelectorAll('.Estimate-btn');

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    // まず全てのボタンからactiveを外す
    buttons.forEach(b => b.classList.remove('active'));
    // クリックされたボタンにactiveを付与
    btn.classList.add('active');
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu");
  const menuLinks = document.querySelectorAll(".menu-list a");

  // 開閉ボタンのクリックで切り替え
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });

  // リンクをクリックしたら閉じる
  menuLinks.forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
});








