// 계산기툴 공통 헬퍼
window.Calc = {
  // 숫자 → "1,234,567"
  num: function (n) { return Math.round(n).toLocaleString("ko-KR"); },
  // 숫자 → "1,234,567원"
  won: function (n) { return Math.round(n).toLocaleString("ko-KR") + "원"; },
  // 원 → "약 123만 원"
  manwon: function (n) { return Math.round(n / 10000).toLocaleString("ko-KR") + "만 원"; },
  // 입력칸에 천단위 콤마 자동 표시 (숫자만 추출해 반환)
  bindComma: function (input) {
    input.addEventListener("input", function () {
      var raw = input.value.replace(/[^0-9]/g, "");
      input.value = raw ? parseInt(raw, 10).toLocaleString("ko-KR") : "";
    });
  },
  // 콤마 들어간 입력값 → 숫자
  parse: function (input) {
    return parseInt((input.value || "").replace(/[^0-9]/g, ""), 10) || 0;
  }
};
