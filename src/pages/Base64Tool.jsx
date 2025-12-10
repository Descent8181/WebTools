import { useState } from "react";
import { FaExchangeAlt, FaCopy, FaTrash, FaCheckCircle, FaTimesCircle } from "react-icons/fa";

export default function Base64Tool() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [mode, setMode] = useState("encode");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState(false);

  const handleEncode = () => {
    try {
      const encoded = btoa(unescape(encodeURIComponent(input)));
      setOutput(encoded);
      setError(false);
    } catch (error) {
      setOutput("인코딩 오류: 올바른 텍스트를 입력해주세요.");
      setError(true);
    }
  };

  const handleDecode = () => {
    try {
      const decoded = decodeURIComponent(escape(atob(input)));
      setOutput(decoded);
      setError(false);
    } catch (error) {
      setOutput("디코딩 오류: 올바른 Base64 문자열을 입력해주세요.");
      setError(true);
    }
  };

  const handleConvert = () => {
    if (!input.trim()) {
      setOutput("입력값을 입력해주세요.");
      setError(true);
      return;
    }
    
    if (mode === "encode") {
      handleEncode();
    } else {
      handleDecode();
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
  };

  const handleSwap = () => {
    if (!output || error) return;
    setMode(mode === "encode" ? "decode" : "encode");
    setInput(output);
    setOutput("");
    setError(false);
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    setError(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gradient-to-br from-blue-600 to-indigo-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl">
                <span className="text-5xl">🔐</span>
              </div>
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Base64 변환기
          </h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            강력하고 빠른 Base64 인코딩/디코딩 도구
          </p>
        </div>

        {/* Main Card */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-gray-100 overflow-hidden">
          {/* Mode Toggle Bar */}
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-8 py-6 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="bg-white rounded-2xl p-1.5 shadow-lg inline-flex gap-1">
                  <button
                    onClick={() => { setMode("encode"); setOutput(""); setError(false); }}
                    className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                      mode === "encode"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md scale-105"
                        : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    인코딩
                  </button>
                  <button
                    onClick={() => { setMode("decode"); setOutput(""); setError(false); }}
                    className={`px-6 py-2.5 rounded-xl font-bold transition-all duration-300 ${
                      mode === "decode"
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md scale-105"
                        : "text-gray-600 hover:text-blue-600 hover:bg-blue-50"
                    }`}
                  >
                    디코딩
                  </button>
                </div>
                <div className="hidden md:block text-sm text-gray-500 bg-white px-4 py-2 rounded-xl shadow">
                  {mode === "encode" ? "텍스트 → Base64" : "Base64 → 텍스트"}
                </div>
              </div>
              <button
                onClick={handleClear}
                className="bg-red-50 text-red-600 py-2.5 px-5 rounded-xl font-semibold hover:bg-red-100 hover:scale-105 transition-all duration-300 flex items-center gap-2 shadow-sm"
              >
                <FaTrash className="text-sm" /> 전체 삭제
              </button>
            </div>
          </div>

          <div className="p-8 md:p-12">
            {/* Input Section */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <label className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  {mode === "encode" ? "📝 입력 텍스트" : "🔤 Base64 입력"}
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
                      handleConvert();
                    }
                  }}
                  placeholder={
                    mode === "encode"
                      ? "여기에 변환할 텍스트를 입력하세요...\n\n예시: Hello World! 안녕하세요!"
                      : "여기에 디코딩할 Base64 문자열을 입력하세요...\n\n예시: SGVsbG8gV29ybGQh"
                  }
                  className="w-full h-48 p-5 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-100 transition-all duration-300 resize-none text-gray-800 text-lg font-mono leading-relaxed shadow-sm"
                />
              </div>
            </div>

            {/* Action Button */}
            <div className="flex items-center justify-center gap-4 my-8">
              <button
                onClick={handleConvert}
                disabled={!input.trim()}
                className="group relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-5 px-12 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300"
              >
                <span className="relative z-10 flex items-center gap-3">
                  {mode === "encode" ? "🔒 인코딩 실행" : "🔓 디코딩 실행"}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              
              <button
                onClick={handleSwap}
                disabled={!output || error}
                className="bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 py-5 px-8 rounded-2xl font-bold hover:from-purple-200 hover:to-pink-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 transition-all duration-300 flex items-center gap-2 shadow-lg"
              >
                <FaExchangeAlt /> 입출력 전환
              </button>
            </div>

            {/* Output Section */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <label className="text-xl font-bold text-gray-800 flex items-center gap-2">
                  {mode === "encode" ? "🔤 Base64 결과" : "📝 변환된 텍스트"}
                  {output && !error && (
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
                {output && !error && (
                  <button
                    onClick={handleCopy}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold transition-all duration-300 shadow-sm ${
                      copied
                        ? "bg-green-100 text-green-700 scale-105"
                        : "bg-blue-100 text-blue-700 hover:bg-blue-200 hover:scale-105"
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
                  placeholder="변환 결과가 여기에 표시됩니다..."
                  className={`w-full h-48 p-5 rounded-2xl resize-none text-lg font-mono leading-relaxed focus:outline-none shadow-sm ${
                    error
                      ? "bg-red-50 border-2 border-red-200 text-red-700"
                      : "bg-gradient-to-br from-gray-50 to-blue-50 border-2 border-gray-200 text-gray-800"
                  }`}
                />
                {output && !error && (
                  <div className="absolute bottom-4 right-4 text-sm text-gray-500 bg-white px-3 py-1 rounded-lg shadow">
                    {output.length} 문자
                  </div>
                )}
              </div>
            </div>

            {/* Quick Tip */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
              <p className="text-sm text-gray-700">
                💡 <strong>팁:</strong> Ctrl + Enter를 눌러 빠르게 변환할 수 있습니다
              </p>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">⚡</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">초고속 변환</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              브라우저에서 즉시 처리되는 실시간 변환
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">🔒</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">완벽한 보안</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              데이터가 서버로 전송되지 않는 100% 안전한 변환
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">🌏</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">한글 완벽 지원</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              UTF-8 완벽 지원으로 모든 언어 변환 가능
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100">
            <div className="bg-gradient-to-br from-orange-500 to-red-600 w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <span className="text-3xl">🎯</span>
            </div>
            <h3 className="text-lg font-bold mb-2 text-gray-800">간편한 사용</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              직관적인 UI와 단축키로 더욱 빠른 작업
            </p>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-16 bg-white/80 backdrop-blur-sm rounded-3xl p-10 shadow-xl border border-gray-100">
          <h3 className="text-3xl font-bold mb-6 text-gray-800 flex items-center gap-3">
            <span className="text-4xl">💡</span>
            Base64 인코딩이란?
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">
                Base64는 바이너리 데이터를 ASCII 텍스트 형식으로 변환하는 인코딩 방식입니다. 
                이메일, 웹 개발, API 통신 등에서 널리 사용됩니다.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl">
                  <span className="text-blue-600 text-xl">✓</span>
                  <div>
                    <strong className="text-gray-800">64개의 안전한 문자</strong>
                    <p className="text-gray-600 text-sm mt-1">A-Z, a-z, 0-9, +, / 문자만 사용</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl">
                  <span className="text-blue-600 text-xl">✓</span>
                  <div>
                    <strong className="text-gray-800">안전한 데이터 전송</strong>
                    <p className="text-gray-600 text-sm mt-1">바이너리를 텍스트로 변환하여 안전하게 전송</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 bg-blue-50 p-4 rounded-xl">
                  <span className="text-blue-600 text-xl">✓</span>
                  <div>
                    <strong className="text-gray-800">보편적 호환성</strong>
                    <p className="text-gray-600 text-sm mt-1">모든 시스템에서 문제없이 처리 가능</p>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-4 text-gray-800">주요 사용 사례</h4>
              <div className="space-y-3">
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-100">
                  <strong className="text-gray-800">📧 이메일 첨부파일</strong>
                  <p className="text-gray-600 text-sm mt-1">파일을 텍스트로 변환하여 이메일에 포함</p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-100">
                  <strong className="text-gray-800">🖼️ 이미지 임베딩</strong>
                  <p className="text-gray-600 text-sm mt-1">HTML/CSS에 이미지를 직접 삽입</p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-100">
                  <strong className="text-gray-800">🔌 API 통신</strong>
                  <p className="text-gray-600 text-sm mt-1">JSON에 바이너리 데이터 포함</p>
                </div>
                <div className="bg-gradient-to-r from-purple-50 to-pink-50 p-4 rounded-xl border border-purple-100">
                  <strong className="text-gray-800">🔐 인증 토큰</strong>
                  <p className="text-gray-600 text-sm mt-1">JWT, OAuth 토큰에 사용</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}