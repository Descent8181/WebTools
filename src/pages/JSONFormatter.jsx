import { useState } from "react";
import { FaCopy, FaTrash, FaCheckCircle, FaTimesCircle, FaCompress, FaExpand } from "react-icons/fa";

export default function JSONFormatter() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [indentSize, setIndentSize] = useState(2);

  const formatJSON = () => {
    if (!input.trim()) {
      setOutput("입력값을 입력해주세요.");
      setError(true);
      setErrorMessage("JSON 데이터를 입력해주세요.");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const formatted = JSON.stringify(parsed, null, indentSize);
      setOutput(formatted);
      setError(false);
      setErrorMessage("");
    } catch (e) {
      setOutput("JSON 파싱 오류: 올바른 JSON 형식이 아닙니다.");
      setError(true);
      setErrorMessage(e.message);
    }
  };

  const minifyJSON = () => {
    if (!input.trim()) {
      setOutput("입력값을 입력해주세요.");
      setError(true);
      setErrorMessage("JSON 데이터를 입력해주세요.");
      return;
    }

    try {
      const parsed = JSON.parse(input);
      const minified = JSON.stringify(parsed);
      setOutput(minified);
      setError(false);
      setErrorMessage("");
    } catch (e) {
      setOutput("JSON 파싱 오류: 올바른 JSON 형식이 아닙니다.");
      setError(true);
      setErrorMessage(e.message);
    }
  };

  const validateJSON = () => {
    if (!input.trim()) {
      setOutput("입력값을 입력해주세요.");
      setError(true);
      setErrorMessage("JSON 데이터를 입력해주세요.");
      return;
    }

    try {
      JSON.parse(input);
      setOutput("✅ 유효한 JSON입니다!");
      setError(false);
      setErrorMessage("");
    } catch (e) {
      setOutput("❌ 유효하지 않은 JSON입니다.");
      setError(true);
      setErrorMessage(e.message);
    }
  };

  const handleCopy = async () => {
    if (!output || error) return;
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      alert("복사에 실패했습니다.");
    }
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setError(false);
    setErrorMessage("");
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    setError(false);
    setErrorMessage("");
  };

  const loadSample = () => {
    const sample = `{
  "name": "홍길동",
  "age": 30,
  "email": "hong@example.com",
  "address": {
    "city": "서울",
    "country": "대한민국"
  },
  "hobbies": ["독서", "운동", "여행"]
}`;
    setInput(sample);
    setError(false);
    setErrorMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-green-600 to-emerald-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">📋</span>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
            JSON 포매터
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            JSON 데이터를 정렬하고 검증하는 강력한 도구
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden">
          {/* Control Bar */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-8 py-6 border-b border-gray-100">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={formatJSON}
                  disabled={!input.trim()}
                  className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 flex items-center gap-2"
                >
                  <FaExpand /> 정렬하기
                </button>
                <button
                  onClick={minifyJSON}
                  disabled={!input.trim()}
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 flex items-center gap-2"
                >
                  <FaCompress /> 압축하기
                </button>
                <button
                  onClick={validateJSON}
                  disabled={!input.trim()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2.5 rounded-xl font-bold hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300"
                >
                  검증하기
                </button>
                <button
                  onClick={loadSample}
                  className="bg-gray-100 text-gray-700 px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-200 hover:scale-105 transition-all duration-300"
                >
                  샘플 로드
                </button>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl shadow-sm">
                  <label className="text-sm font-semibold text-gray-700">들여쓰기:</label>
                  <select
                    value={indentSize}
                    onChange={(e) => setIndentSize(Number(e.target.value))}
                    className="border border-gray-200 rounded-lg px-2 py-1 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-green-500"
                  >
                    <option value={2}>2칸</option>
                    <option value={4}>4칸</option>
                    <option value={8}>8칸</option>
                  </select>
                </div>
                <button
                  onClick={handleClear}
                  className="bg-red-50 text-red-600 py-2.5 px-5 rounded-xl font-semibold hover:bg-red-100 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-sm"
                >
                  <FaTrash className="text-sm" /> 전체 삭제
                </button>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Input Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <label className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  📝 JSON 입력
                </label>
                <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-lg">
                  {input.length} 문자
                </span>
              </div>
              <div className="relative">
                <textarea
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && e.ctrlKey) {
                      formatJSON();
                    }
                  }}
                  placeholder='여기에 JSON 데이터를 입력하세요...

예시:
{"name": "홍길동", "age": 30}'
                  className="w-full h-64 p-5 border-2 border-gray-200 rounded-2xl focus:border-green-500 focus:outline-none focus:ring-4 focus:ring-green-100 transition-all duration-300 resize-none text-gray-800 text-base font-mono leading-relaxed shadow-sm"
                />
              </div>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-6 bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <div className="flex items-start gap-2 text-red-700">
                  <FaTimesCircle className="mt-1 flex-shrink-0" />
                  <div>
                    <strong className="font-bold">오류 상세:</strong>
                    <p className="text-sm mt-1 font-mono">{errorMessage}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Output Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  ✨ 결과
                  {output && !error && output !== "✅ 유효한 JSON입니다!" && (
                    <span className="text-green-600 text-base flex items-center gap-1">
                      <FaCheckCircle /> 성공
                    </span>
                  )}
                  {error && (
                    <span className="text-red-600 text-base flex items-center gap-1">
                      <FaTimesCircle /> 오류
                    </span>
                  )}
                </label>
                {output && !error && output !== "✅ 유효한 JSON입니다!" && (
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all duration-300 shadow-sm ${
                      copied
                        ? "bg-green-100 text-green-700 scale-105"
                        : "bg-green-100 text-green-700 hover:bg-green-200 hover:scale-105"
                    }`}
                  >
                    <FaCopy />
                    {copied ? "복사 완료!" : "결과 복사"}
                  </button>
                )}
              </div>
              <div className="relative">
                <textarea
                  value={output}
                  readOnly
                  placeholder="결과가 여기에 표시됩니다..."
                  className={`w-full h-64 p-5 rounded-2xl resize-none text-base font-mono leading-relaxed focus:outline-none shadow-sm ${
                    error
                      ? "bg-red-50 border-2 border-red-200 text-red-700"
                      : output === "✅ 유효한 JSON입니다!"
                      ? "bg-green-50 border-2 border-green-200 text-green-700 text-center flex items-center justify-center text-2xl font-bold"
                      : "bg-gradient-to-br from-gray-50 to-green-50 border-2 border-gray-200 text-gray-800"
                  }`}
                />
                {output && !error && output !== "✅ 유효한 JSON입니다!" && (
                  <div className="absolute bottom-4 right-4 text-sm text-gray-500 bg-white px-3 py-1 rounded-lg shadow">
                    {output.length} 문자
                  </div>
                )}
              </div>
            </div>

            {/* Quick Tip */}
            <div className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border border-green-100">
              <p className="text-sm text-gray-700">
                💡 <strong>팁:</strong> Ctrl + Enter를 눌러 빠르게 정렬할 수 있습니다
              </p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">✨</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">자동 정렬</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              복잡한 JSON을 보기 좋게 자동으로 정렬합니다
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">🔍</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">문법 검증</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              JSON 문법 오류를 즉시 찾아내고 알려줍니다
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">📦</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">압축 기능</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              불필요한 공백을 제거하여 최소 크기로 압축
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">⚙️</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">커스텀 설정</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              들여쓰기 크기를 자유롭게 조절 가능
            </p>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-3">
            <span className="text-4xl">💡</span>
            JSON이란?
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">
                JSON(JavaScript Object Notation)은 데이터를 저장하고 전송하기 위한 경량 데이터 포맷입니다. 
                사람이 읽고 쓰기 쉽고, 기계가 파싱하고 생성하기 쉬운 텍스트 기반 포맷입니다.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-xl">
                  <span className="text-green-600 text-xl">✓</span>
                  <div>
                    <strong className="text-gray-800">언어 독립적</strong>
                    <p className="text-gray-600 text-sm mt-1">대부분의 프로그래밍 언어에서 지원</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-xl">
                  <span className="text-green-600 text-xl">✓</span>
                  <div>
                    <strong className="text-gray-800">가벼운 용량</strong>
                    <p className="text-gray-600 text-sm mt-1">XML보다 간결하고 효율적</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-green-50 p-4 rounded-xl">
                  <span className="text-green-600 text-xl">✓</span>
                  <div>
                    <strong className="text-gray-800">높은 가독성</strong>
                    <p className="text-gray-600 text-sm mt-1">사람이 쉽게 읽고 이해할 수 있는 구조</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">주요 사용 사례</h4>
              <div className="space-y-3">
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-100">
                  <strong className="text-gray-800">🌐 API 통신</strong>
                  <p className="text-gray-600 text-sm mt-1">REST API에서 데이터 교환의 표준 포맷</p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-100">
                  <strong className="text-gray-800">⚙️ 설정 파일</strong>
                  <p className="text-gray-600 text-sm mt-1">애플리케이션 설정 저장에 널리 사용</p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-100">
                  <strong className="text-gray-800">💾 데이터 저장</strong>
                  <p className="text-gray-600 text-sm mt-1">NoSQL 데이터베이스의 기본 포맷</p>
                </div>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-xl border border-green-100">
                  <strong className="text-gray-800">📱 모바일 앱</strong>
                  <p className="text-gray-600 text-sm mt-1">서버-클라이언트 간 데이터 전송</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}