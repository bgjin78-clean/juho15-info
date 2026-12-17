(function () {
  var articles = [
    { title: "2027년 1월 연말정산 간소화 일정과 달라진 공제", url: "/year-end-settlement-2027.html", keywords: "2027 연말정산 간소화 1월 15일 월세 공제 학원비 카드 한도 일괄제공" },
    { title: "2027년 최저임금 시급과 월급 환산, 미달 확인", url: "/minimum-wage-2027.html", keywords: "2027 최저임금 시급 10700 월급 환산 주휴수당 미달 알바" },
    { title: "2027년 기초연금 선정기준액과 지급액 확인 순서", url: "/basic-pension-2027.html", keywords: "2027 기초연금 선정기준액 지급액 38만원 1962년생 신청 부부감액" },
    { title: "2027년 5월 종합소득세 신고 대상과 홈택스 순서", url: "/global-income-tax.html", keywords: "2027 종합소득세 신고기간 5월 프리랜서 홈택스 모두채움 대상" },
    { title: "4월 건강보험료가 달라지는 이유와 고지서 보는 법", url: "/health-premium-april.html", keywords: "4월 건강보험료 인상 정산 보수총액 연말정산 환급 분할납부 직장" },
    { title: "연말정산 미리보기로 11~12월에 환급 늘리는 법", url: "/year-end-preview.html", keywords: "연말정산 미리보기 11월 12월 환급 카드 연금저축 IRP" },
    { title: "육아휴직급여 신청방법과 월 수령액 확인", url: "/parental-leave-benefit.html", keywords: "육아휴직급여 육아휴직 신청 수령액 고용24 6+6" },
    { title: "부모급여·첫만남이용권·아동수당 한 번에 정리", url: "/parent-benefit.html", keywords: "부모급여 첫만남이용권 아동수당 출산 지원금 행복출산" },
    { title: "겨울철 난방비 지원 총정리: 에너지바우처·등유·연탄", url: "/heating-cost-support.html", keywords: "난방비 지원 등유바우처 연탄쿠폰 도시가스 감면 겨울" },
    { title: "청년 월세 지원 신청 자격과 준비 서류", url: "/youth-rent-support.html", keywords: "청년 월세 지원 월세 특별지원 청년 주거 복지로 자격" },
    { title: "청년도약계좌 조건과 만기 수령액 계산", url: "/youth-leap-account.html", keywords: "청년도약계좌 조건 만기 수령액 정부기여금 비과세 중도해지" },
    { title: "독감 무료 예방접종 대상과 지정의료기관 찾기", url: "/flu-vaccine-free.html", keywords: "독감 무료 예방접종 인플루엔자 대상 65세 어린이 임신부 지정의료기관" },
    { title: "긴급복지지원 신청 대상과 생계비 지원 받는 법", url: "/emergency-welfare.html", keywords: "긴급복지지원 생계비 긴급지원 129 위기 실직 의료비" },
    { title: "국민내일배움카드 발급 조건과 훈련비 지원 사용법", url: "/naeil-learning-card.html", keywords: "국민내일배움카드 내일배움카드 발급 훈련비 고용24 국비지원" },
    { title: "K-패스 교통비 환급 조건과 가입 방법", url: "/kpass-transport-refund.html", keywords: "K패스 케이패스 교통비 환급 대중교통 알뜰교통카드 청년 저소득" },
    { title: "근로장려금 신청방법", url: "/earned-income-credit.html", keywords: "근로장려금 장려금 홈택스" },
    { title: "근로장려금 지급이 늦을 때", url: "/earned-income-delay.html", keywords: "근로장려금 지급 지연 입금 심사" },
    { title: "근로장려금 2026 신청기간", url: "/earned-income-2026.html", keywords: "근로장려금 2026 신청기간 반기 정기" },
    { title: "근로장려금 단독 맞벌이 기준", url: "/earned-income-household.html", keywords: "근로장려금 단독 홑벌이 맞벌이 소득" },
    { title: "근로장려금 안내문 없이 신청", url: "/earned-income-no-letter.html", keywords: "근로장려금 안내문 없이" },
    { title: "자녀장려금 신청자격", url: "/child-tax-credit.html", keywords: "자녀장려금" },
    { title: "자녀장려금 2026 일정", url: "/child-tax-2026.html", keywords: "자녀장려금 2026 신청" },
    { title: "근로장려금 환수 대처", url: "/earned-income-repayment.html", keywords: "근로장려금 환수 오지급" },
    { title: "에너지바우처 신청방법", url: "/energy-voucher.html", keywords: "에너지바우처 난방 냉방" },
    { title: "예금 이자 계산", url: "/deposit-interest.html", keywords: "예금 이자 세후 단리 복리 금리" },
    { title: "적금 이자 계산", url: "/savings-interest.html", keywords: "적금 이자 월납입 세후 만기" },
    { title: "청년내일저축계좌", url: "/youth-savings-account.html", keywords: "청년내일저축계좌 청년" },
    { title: "청년내일저축 자격", url: "/youth-savings-eligibility.html", keywords: "청년내일저축계좌 소득 연령 자격" },
    { title: "소상공인 지원금", url: "/small-business-support.html", keywords: "소상공인 지원금" },
    { title: "2026 소상공인 정책자금", url: "/small-business-policy-loan-2026.html", keywords: "소상공인 정책자금 대출 직접대출 대리대출 대환 소진공" },
    { title: "실업급여 신청방법", url: "/unemployment-benefit.html", keywords: "실업급여 고용보험" },
    { title: "실업급여 신청 전 서류", url: "/unemployment-documents.html", keywords: "실업급여 서류 체크리스트 이직확인서" },
    { title: "자발적 퇴사 시 실업급여", url: "/unemployment-voluntary.html", keywords: "자발적 퇴사 실업급여 사직" },
    { title: "이직확인서 이직사유", url: "/unemployment-leaving-code.html", keywords: "이직확인서 이직사유 실업급여" },
    { title: "실업급여 재취업 조기취업수당", url: "/unemployment-early-reemploy.html", keywords: "실업급여 재취업 조기취업수당" },
    { title: "국가장학금 신청방법", url: "/national-scholarship.html", keywords: "국가장학금 장학금" },
    { title: "국가장학금 감액 탈락", url: "/national-scholarship-cut.html", keywords: "국가장학금 감액 탈락 성적" },
    { title: "기초생활수급자 혜택", url: "/basic-livelihood.html", keywords: "기초생활수급자 생계급여" },
    { title: "주거급여 신청방법", url: "/housing-benefit.html", keywords: "주거급여 월세" },
    { title: "교육급여 신청대상", url: "/education-benefit.html", keywords: "교육급여" },
    { title: "차상위계층 혜택", url: "/near-poor-benefits.html", keywords: "차상위계층 차상위" },
    { title: "차상위계층 신청 방법", url: "/near-poor-application.html", keywords: "차상위 신청 서류" },
    { title: "기초수급 vs 차상위", url: "/basic-livelihood-vs-near-poor.html", keywords: "기초수급 차상위 차이" },
    { title: "주거급여 탈락", url: "/housing-benefit-rejection.html", keywords: "주거급여 탈락 재신청" },
    { title: "자가 주거급여 수선유지", url: "/housing-benefit-owner.html", keywords: "자가 주거급여 수선유지급여" },
    { title: "한부모가족 지원금", url: "/single-parent-support.html", keywords: "한부모가족" },
    { title: "장애수당 지원대상", url: "/disability-allowance.html", keywords: "장애수당" },
    { title: "장애인연금 신청방법", url: "/disability-pension.html", keywords: "장애인연금" },
    { title: "장애인연금 vs 장애수당", url: "/disability-pension-vs-allowance.html", keywords: "장애인연금 장애수당 차이" },
    { title: "통신비 감면", url: "/telecom-discount.html", keywords: "통신비 감면 휴대폰" },
    { title: "통신비 감면 서류", url: "/telecom-discount-documents.html", keywords: "통신비 감면 서류 신청처" },
    { title: "전기요금 할인", url: "/electricity-discount.html", keywords: "전기요금 할인" },
    { title: "전기요금 할인 서류", url: "/electricity-discount-documents.html", keywords: "전기요금 복지할인 서류" },
    { title: "기초연금 수급자격", url: "/basic-pension.html", keywords: "기초연금 노인연금" },
    { title: "기초연금 탈락 재신청", url: "/basic-pension-rejection.html", keywords: "기초연금 탈락 재신청 소득인정액" },
    { title: "기초연금 재신청 시기", url: "/basic-pension-reapply-timing.html", keywords: "기초연금 재신청 시기 소득 재산 변동" },
    { title: "기초연금 소득인정액 계산", url: "/basic-pension-income.html", keywords: "기초연금 소득인정액 계산 재산" },
    { title: "부부 기초연금", url: "/basic-pension-couple.html", keywords: "부부 기초연금 감액" },
    { title: "배우자 사망 후 기초연금", url: "/basic-pension-spouse-death.html", keywords: "배우자 사망 기초연금 유족연금" },
    { title: "국민연금 예상수령액", url: "/national-pension.html", keywords: "국민연금 연금" },
    { title: "국민연금 조기수령 연기수령", url: "/national-pension-early.html", keywords: "국민연금 조기수령 연기수령" },
    { title: "국민연금 공백 추후납부", url: "/national-pension-gap.html", keywords: "국민연금 공백 추후납부" },
    { title: "국민연금 납부예외 유예", url: "/national-pension-defer.html", keywords: "국민연금 납부예외 납부유예" },
    { title: "국민연금 반환일시금", url: "/national-pension-lump-sum.html", keywords: "국민연금 반환일시금 일시금" },
    { title: "퇴직연금 조회방법", url: "/retirement-pension.html", keywords: "퇴직연금" },
    { title: "퇴직연금 중도인출", url: "/retirement-pension-withdrawal.html", keywords: "퇴직연금 중도인출" },
    { title: "노인일자리 신청방법", url: "/senior-job.html", keywords: "노인일자리" },
    { title: "노인일자리와 기초연금", url: "/senior-job-basic-pension.html", keywords: "노인일자리 기초연금 활동비" },
    { title: "장기요양보험 등급", url: "/longterm-care.html", keywords: "장기요양보험 요양등급" },
    { title: "장기요양 등급 변경", url: "/longterm-care-grade-change.html", keywords: "장기요양 등급 갱신 변경" },
    { title: "건강보험 환급금 조회", url: "/health-insurance-refund.html", keywords: "건강보험 환급금" },
    { title: "환급금 사칭 문자 구별", url: "/health-refund-scam.html", keywords: "환급금 사기 스미싱" },
    { title: "본인부담상한제 환급", url: "/health-copay-cap.html", keywords: "본인부담상한제 환급 시기" },
    { title: "에너지바우처 vs 전기할인", url: "/energy-vs-electricity.html", keywords: "에너지바우처 전기요금 할인 비교" },
    { title: "연말정산 환급 체크리스트", url: "/year-end-refund-tips.html", keywords: "연말정산 공제 환급 늘리기" },
    { title: "건강보험료 계산방법", url: "/health-insurance-premium.html", keywords: "건강보험료" },
    { title: "건보료 경감 분할납부", url: "/health-premium-reduction.html", keywords: "건강보험료 경감 분할납부 체납" },
    { title: "피부양자 자격 상실", url: "/health-dependent-change.html", keywords: "건강보험 피부양자 상실 지역가입자" },
    { title: "국가건강검진 대상자", url: "/medical-checkup.html", keywords: "건강검진" },
    { title: "건강검진 놓쳤을 때", url: "/medical-checkup-missed.html", keywords: "건강검진 재검진 놓침" },
    { title: "국가암검진 대상자", url: "/cancer-screening.html", keywords: "암검진" },
    { title: "암검진 놓쳤을 때", url: "/cancer-screening-missed.html", keywords: "암검진 놓침 기간" },
    { title: "실손보험 청구방법", url: "/insurance-claim.html", keywords: "실손보험" },
    { title: "신용점수 조회방법", url: "/credit-score.html", keywords: "신용점수 신용등급" },
    { title: "자동차세 환급", url: "/car-tax-refund.html", keywords: "자동차세" },
    { title: "연말정산 환급금 조회", url: "/year-end-tax-refund.html", keywords: "연말정산 환급" },
    { title: "고용보험 가입이력 조회", url: "/employment-insurance.html", keywords: "고용보험" }
  ];

  var input = document.getElementById("site-search");
  var results = document.getElementById("search-results");
  if (!input || !results) return;

  input.addEventListener("input", function () {
    var q = input.value.trim().toLowerCase();
    results.innerHTML = "";
    if (!q) return;

    var matched = articles.filter(function (a) {
      return a.title.toLowerCase().indexOf(q) !== -1 || a.keywords.toLowerCase().indexOf(q) !== -1;
    }).slice(0, 8);

    matched.forEach(function (a) {
      var link = document.createElement("a");
      link.href = a.url;
      link.textContent = a.title;
      results.appendChild(link);
    });

    if (!matched.length) {
      results.textContent = "검색 결과가 없습니다.";
    }
  });
})();
