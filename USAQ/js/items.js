// 문항 목록입니다. 메모장 등으로 열어 UTF-8로 저장하면 됩니다.
// text: 화면에 보이는 문장 (큰따옴표 대신 작은따옴표를 쓰세요)
// reverse: true이면 역채점 문항 (원 척도 채점 기준)
// 20개를 유지해야 합니다.
const ITEMS = [
  { text: "칭찬을 받으면 칭찬받은 나의 강점이나 능력보다는 상대방이 나를 어떻게 생각할지에 대해 더 신경쓴다.", reverse: true },
  { text: "중요한 목표를 이루지 못했더라도 나는 가치 있는 사람이다.", reverse: false },
  { text: "비판적인 피드백을 받으면 자신을 개선할 기회로 활용한다.", reverse: false },
  { text: "사람 중에는 더 가치 있는 사람과 그렇지 않은 사람이 있다.", reverse: true },
  { text: "큰 실수를 하면 실망스럽겠지만, 나 자신에 대한 전반적인 생각은 변하지 않을 것이다.", reverse: false },
  { text: "스스로를 좋은 사람인지 나쁜 사람인지 판단한다.", reverse: true },
  { text: "중요한 사람들로부터 사랑받아야 나는 가치 있는 사람이다.", reverse: true },
  { text: "내 목표는 내가 행복해지는 것이다.", reverse: false },
  { text: "무엇이든 잘 하는 것이 좋은 사람의 조건이다.", reverse: true },
  { text: "내 자아존중감은 다른 사람과 나를 비교한 결과에 크게 좌우된다.", reverse: true },
  { text: "나는 인간이라는 이유만으로 충분히 가치 있다.", reverse: false },
  { text: "내게 비판적인 피드백을 한 사람의 말을 열린 마음으로 받아들이기 어렵다.", reverse: true },
  { text: "내 목표는 타인에게 내 가치를 증명하는 것이다.", reverse: true },
  { text: "어떤 일을 잘 못하면 나라는 사람의 가치가 떨어진다고 생각한다.", reverse: true },
  { text: "성공한 사람은 더 가치 있는 사람이라고 생각한다.", reverse: true },
  { text: "칭찬받는 것의 가장 좋은 점은 내 강점이 무엇인지 알게 해 준다는 것이다.", reverse: false },
  { text: "다른 사람들이 나를 인정해주지 않더라도 나는 가치 있는 사람이다.", reverse: false },
  { text: "나는 내가 가치 있는 사람인지 판단하기 위해 다른 사람과 비교하지 않는다.", reverse: false },
  { text: "비판 받거나 실패하면 나 자신이 못난 사람인 것처럼 느껴진다.", reverse: true },
  { text: "나라는 사람의 가치를 점수 매기듯 따지는 일은 바람직하지 않다.", reverse: false },
];

if (typeof module !== "undefined") module.exports = ITEMS;
