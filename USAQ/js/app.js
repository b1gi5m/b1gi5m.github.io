(function () {
  "use strict";

  // 응답은 이 변수에만 보관합니다. 저장소·쿠키·네트워크를 쓰지 않습니다.
  var N = ITEMS.length;
  var answers, idx, timer;

  var $ = function (s) { return document.querySelector(s); };
  var screens = { intro: $("#intro"), quiz: $("#quiz"), result: $("#result") };
  var question = $("#question");
  var scale = $("#scale");
  var progress = $("#progress");
  var back = $("#back");

  // 양 끝이 큰 7점 척도
  var SIZES = [2.5, 2.1, 1.75, 1.5, 1.75, 2.1, 2.5];
  var buttons = [];
  for (var v = 1; v <= 7; v++) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "radio");
    b.setAttribute("aria-checked", "false");
    b.setAttribute("aria-label", v === 1 ? "1, 거의 항상 아니다" : v === 7 ? "7, 거의 항상 그렇다" : String(v));
    b.style.setProperty("--d", SIZES[v - 1] + "rem");
    b.dataset.v = v;
    b.addEventListener("click", onPick);
    scale.appendChild(b);
    buttons.push(b);
  }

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
  }

  function pick(value) {
    if (timer) return;
    answers[idx] = value;
    renderQuestion();
    timer = setTimeout(function () {
      timer = null;
      if (idx < N - 1) {
        idx++;
        renderQuestion();
        question.focus({ preventScroll: true });
      } else {
        showResult();
      }
    }, 220);
  }

  function onPick(e) { pick(Number(e.currentTarget.dataset.v)); }

  function reading(mean) {
    if (mean < 3.5) return "자기 가치가 성과와 평가, 비교에 크게 좌우되는 편입니다.";
    if (mean <= 4.5) return "자기 가치가 상황에 따라 흔들리기도 하고 유지되기도 합니다.";
    return "성과나 다른 사람의 평가와 상관없이 자기 가치를 유지하는 편입니다.";
  }

  function showResult() {
    var r = USAQ.score(answers, ITEMS);
    $("#value").textContent = r.mean.toFixed(1);
    $("#reading").textContent = reading(r.mean);

    var strip = $("#strip");
    strip.textContent = "";
    strip.style.setProperty("grid-template-columns", "repeat(" + N + ", 1fr)");
    r.adjusted.forEach(function (a, k) {
      var bar = document.createElement("span");
      bar.style.setProperty("--h", String((a / 7) * 100));
      bar.title = (k + 1) + ". " + ITEMS[k].text;
      strip.appendChild(bar);
    });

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
    if (timer) { clearTimeout(timer); timer = null; }
    answers = new Array(N).fill(null);
    idx = 0;
    $("#strip").textContent = "";
    $("#value").textContent = "";
    $("#reading").textContent = "";
    show("intro");
  }

  $("#start").addEventListener("click", function () {
    show("quiz");
    renderQuestion();
    question.focus({ preventScroll: true });
  });

  back.addEventListener("click", function () {
    if (timer || idx === 0) return;
    idx--;
    renderQuestion();
    question.focus({ preventScroll: true });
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
