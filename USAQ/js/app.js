(function () {
  "use strict";

  // 응답은 이 변수에만 보관합니다. 저장소·쿠키·네트워크를 쓰지 않습니다.
  var N = ITEMS.length;
  var answers, idx;

  var $ = function (s) { return document.querySelector(s); };
  var screens = { intro: $("#intro"), quiz: $("#quiz"), result: $("#result") };
  var question = $("#question");
  var scale = $("#scale");
  var progress = $("#progress");
  var back = $("#back");
  var next = $("#next");

  // 응답 선택지. 줄바꿈은 좁은 화면에서 원 아래에 맞추기 위한 것입니다.
  var CHOICES = [
    ["항상\n그렇지\n않다", "항상 그렇지 않다"],
    ["거의\n그렇지\n않다", "거의 그렇지 않다"],
    ["그렇지\n않은\n편이다", "그렇지 않은 편이다"],
    ["매번\n다르다", "매번 다르다"],
    ["그런\n편이다", "그런 편이다"],
    ["거의\n그렇다", "거의 그렇다"],
    ["항상\n그렇다", "항상 그렇다"],
  ];
  // 양 끝이 큰 7점 척도
  var SIZES = [2.5, 2.1, 1.75, 1.5, 1.75, 2.1, 2.5];

  var buttons = CHOICES.map(function (c, k) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", "false");
    b.setAttribute("aria-label", (k + 1) + " " + c[1]);
    b.dataset.v = k + 1;

    var wrap = document.createElement("span");
    wrap.className = "dot-wrap";
    var dot = document.createElement("span");
    dot.className = "dot";
    dot.style.setProperty("--d", SIZES[k] + "rem");
    wrap.appendChild(dot);

    var lab = document.createElement("span");
    lab.className = "lab";
    lab.textContent = c[0];

    b.appendChild(wrap);
    b.appendChild(lab);
    b.addEventListener("click", function () { pick(k + 1); });
    scale.appendChild(b);
    return b;
  });

  var segs = [];
  for (var i = 0; i < N; i++) {
    var s = document.createElement("span");
    progress.appendChild(s);
    segs.push(s);
  }
  progress.style.setProperty("grid-template-columns", "repeat(" + N + ", 1fr)");

  function show(name) {
    Object.keys(screens).forEach(function (k) { screens[k].hidden = k !== name; });
    window.scrollTo(0, 0);
  }

  function renderQuestion() {
    question.textContent = ITEMS[idx].text;
    buttons.forEach(function (b) {
      b.setAttribute("aria-checked", String(Number(b.dataset.v) === answers[idx]));
    });
    segs.forEach(function (s, k) { s.classList.toggle("done", k <= idx); });
    back.classList.toggle("off", idx === 0);
    back.disabled = idx === 0;
    next.disabled = answers[idx] == null;
    next.textContent = idx === N - 1 ? "결과 보기" : "다음";
  }

  function pick(value) {
    answers[idx] = value;
    renderQuestion();
  }

  function showResult() {
    var r = USAQ.score(answers, ITEMS);
    $("#value").textContent = r.mean.toFixed(1);
    var marker = $("#marker");
    marker.style.setProperty("--pos", "0");
    show("result");
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        marker.style.setProperty("--pos", String(((r.mean - 1) / 6) * 100));
      });
    });
  }

  function reset() {
    answers = new Array(N).fill(null);
    idx = 0;
    $("#value").textContent = "";
    show("intro");
  }

  $("#start").addEventListener("click", function () {
    show("quiz");
    renderQuestion();
    question.focus({ preventScroll: true });
  });

  back.addEventListener("click", function () {
    if (idx === 0) return;
    idx--;
    renderQuestion();
    question.focus({ preventScroll: true });
  });

  next.addEventListener("click", function () {
    if (answers[idx] == null) return;
    if (idx < N - 1) {
      idx++;
      renderQuestion();
      question.focus({ preventScroll: true });
    } else {
      showResult();
    }
  });

  $("#restart").addEventListener("click", reset);

  document.addEventListener("keydown", function (e) {
    if (screens.quiz.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key >= "1" && e.key <= "7") pick(Number(e.key));
  });

  // 뒤로가기·앞으로가기로 캐시된 화면이 복원되면 처음부터 다시 시작
  window.addEventListener("pageshow", function (e) { if (e.persisted) reset(); });

  reset();
})();
