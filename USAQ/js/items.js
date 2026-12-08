// 문항 목록입니다. 메모장 등으로 열어 UTF-8로 저장하면 됩니다.
// text: 화면에 보이는 문장 (큰따옴표 대신 작은따옴표를 쓰세요)
// reverse: true이면 역채점 문항 (원 척도 채점 기준)
// 20개를 유지해야 합니다.
const ITEMS = [
  { text: "칭찬을 받으면 내가 더 가치있는 사람인 것처럼 느껴진다.", reverse: true },
  { text: "내가 중요하게 여기는 목표를 이루지 못했더라도 나는 충분히 가치 있는 사람이라고 느낀다.", reverse: false },
  { text: "비판적인 피드백을 받으면 나 자신을 개선할 기회로 받아들인다.", reverse: false },
  { text: "어떤 사람은 다른 사람보다 더 가치 있다고 느낀다.", reverse: true },
  { text: "큰 실수를 하면 실망스럽겠지만, 그렇다고 나 자신에 대한 전반적인 생각이 달라지지는 않을 것이다.", reverse: false },
  { text: "가끔 내가 좋은 사람인지 나쁜 사람인지 생각한다.", reverse: true },
  { text: "내가 충분히 가치 있는 사람이라고 느끼려면 나에게 중요한 사람들에게 사랑받아야 한다.", reverse: true },
  { text: "내 목표는 스스로 행복해지는 것이다.", reverse: false },
  { text: "여러 가지를 잘해야 좋은 사람이 될 수 있다고 생각한다.", reverse: true },
  { text: "내 자아존중감은 다른 사람과 나를 비교한 결과에 크게 좌우된다.", reverse: true },
  { text: "나는 인간이라는 이유만으로 충분히 가치 있는 존재라고 믿는다.", reverse: false },
  { text: "비판적인 피드백을 받으면 상대가 나에 대해 하는 말을 열린 마음으로 듣기 어려울 때가 많다.", reverse: true },
  { text: "내 목표는 타인에게 내 가치를 증명하는 것이다.", reverse: true },
  { text: "무언가를 못하면 내가 가치없는 사람인 것처럼 느껴진다.", reverse: true },
  { text: "성공한 사람은 더 가치 있는 사람이라고 생각한다.", reverse: true },
  { text: "칭찬받는 것의 가장 좋은 점은 내 강점이 무엇인지 알게 해 준다는 것이다.", reverse: false },
  { text: "다른 사람들이 나를 못마땅해하더라도 나는 가치 있는 사람이라고 느낀다.", reverse: false },
  { text: "나는 내가 가치 있는 사람인지 판단하기 위해 다른 사람과 나를 비교하는 일을 피한다.", reverse: false },
  { text: "비판을 받거나 어떤 일에 실패하면 나 자신이 못난 사람인 것처럼 느껴진다.", reverse: true },
  { text: "사람으로서의 내 가치를 판단하는 것은 바람직하지 않다고 생각한다.", reverse: false },
];

if (typeof module !== "undefined") module.exports = ITEMS;
