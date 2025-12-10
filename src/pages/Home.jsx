import { Link } from "react-router-dom";
import { FaCode, FaLink, FaShieldAlt, FaRocket, FaLock, FaBolt } from "react-icons/fa";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 pt-24 pb-20">
        <div className="text-center mb-20">
          {/* Animated Badge */}
          <div className="inline-block mb-8 animate-bounce">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-full text-sm font-bold shadow-2xl inline-flex items-center gap-2">
              <FaRocket className="text-lg" />
              개발자를 위한 필수 도구
            </span>
          </div>

          {/* Main Title */}
          <div className="relative inline-block mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 blur-3xl opacity-20 animate-pulse"></div>
            <h1 className="relative text-6xl md:text-7xl lg:text-8xl font-black mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent leading-tight">
              WebTools
            </h1>
          </div>

          <p className="text-gray-600 text-2xl md:text-3xl max-w-3xl mx-auto leading-relaxed font-light">
            빠르고, 안전하고, 강력한<br />
            <span className="font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              프로페셔널 웹 유틸리티 플랫폼
            </span>
          </p>
        </div>

        {/* Tool Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">

          {/* Base64 Tool - Active */}
          <Link
            to="/base64"
            className="group relative bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-2 border-transparent hover:border-blue-200 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <div className="relative mb-6 inline-block">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-blue-600 to-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <FaCode className="text-4xl text-white" />
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-4 text-gray-800 group-hover:text-blue-600 transition-colors duration-300">
                Base64 변환기
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                텍스트와 Base64를 빠르게 인코딩/디코딩할 수 있는 강력한 도구
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500">✓</span>
                  <span>실시간 변환</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500">✓</span>
                  <span>한글 완벽 지원</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500">✓</span>
                  <span>클라이언트 처리</span>
                </div>
              </div>

              <div className="flex items-center text-blue-600 font-bold text-lg group-hover:gap-3 transition-all duration-300">
                <span>지금 사용하기</span>
                <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>
            </div>

            <div className="absolute top-6 right-6">
              <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                사용 가능
              </span>
            </div>
          </Link>

          {/* JSON Formatter - Active */}
          <Link
            to="/json"
            className="group relative bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 border-2 border-transparent hover:border-green-200 overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <div className="relative z-10">
              <div className="relative mb-6 inline-block">
                <div className="absolute inset-0 bg-gradient-to-br from-green-600 to-emerald-600 rounded-2xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-green-600 to-emerald-600 w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <FaShieldAlt className="text-4xl text-white" />
                </div>
              </div>

              <h2 className="text-3xl font-bold mb-4 text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                JSON 포매터
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                JSON 데이터를 보기 좋게 정렬하고 검증하는 스마트 도구
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500">✓</span>
                  <span>자동 들여쓰기</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500">✓</span>
                  <span>문법 검증</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <span className="text-green-500">✓</span>
                  <span>컬러 하이라이트</span>
                </div>
              </div>

              <div className="flex items-center text-green-600 font-bold text-lg group-hover:gap-3 transition-all duration-300">
                <span>지금 사용하기</span>
                <span className="transform translate-x-0 group-hover:translate-x-2 transition-transform duration-300">→</span>
              </div>
            </div>

            <div className="absolute top-6 right-6">
              <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                사용 가능
              </span>
            </div>
          </Link>

          {/* URL Encoder - Coming Soon ONLY */}
          <div className="relative bg-white/60 backdrop-blur-sm p-10 rounded-3xl shadow-lg border-2 border-gray-200 overflow-hidden">
            <div className="relative z-10 opacity-70">
              <div className="bg-gradient-to-br from-purple-500 to-pink-600 w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                <FaLink className="text-4xl text-white" />
              </div>

              <h2 className="text-3xl font-bold mb-4 text-gray-800">
                URL 인코더
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6 text-lg">
                URL 문자열을 안전하게 인코딩하고 디코딩하는 도구
              </p>

              <div className="space-y-2 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>◦</span>
                  <span>특수문자 처리</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>◦</span>
                  <span>양방향 변환</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <span>◦</span>
                  <span>즉시 복사</span>
                </div>
              </div>
            </div>

            <div className="absolute top-6 right-6">
              <span className="bg-gray-200 text-gray-600 px-3 py-1.5 rounded-full text-xs font-bold">
                준비 중
              </span>
            </div>

            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100 opacity-30"></div>
          </div>

        </div>

        {/* Feature Section */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl p-12 md:p-16 border border-gray-100 mb-20">
          <div className="text-center mb-16">
            <h3 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              왜 WebTools인가요?
            </h3>
            <p className="text-gray-600 text-xl max-w-2xl mx-auto">
              개발 워크플로우를 최적화하는 강력한 기능들
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

            <div className="text-center group">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-blue-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-blue-500 to-blue-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <FaBolt className="text-5xl text-white" />
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-800">번개같은 속도</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                클라이언트 사이드에서 즉시 처리되어 밀리초 단위의 초고속 변환 가능
              </p>
            </div>

            <div className="text-center group">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-indigo-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-indigo-500 to-purple-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <FaLock className="text-5xl text-white" />
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-800">완벽한 보안</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                모든 변환이 로컬에서 처리되어 100% 안전하고 프라이버시 보장
              </p>
            </div>

            <div className="text-center group">
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-green-500 rounded-3xl blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                <div className="relative bg-gradient-to-br from-green-500 to-emerald-600 w-24 h-24 rounded-3xl flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform duration-500">
                  <FaRocket className="text-5xl text-white" />
                </div>
              </div>
              <h4 className="text-2xl font-bold mb-4 text-gray-800">간편한 사용</h4>
              <p className="text-gray-600 leading-relaxed text-lg">
                어느 기기에서나 즉시 사용할 수 있는 놀랍도록 직관적인 UI
              </p>
            </div>

          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">

          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="text-5xl font-black mb-2">100%</div>
            <div className="text-xl font-semibold opacity-90">클라이언트 처리</div>
            <div className="text-sm opacity-75 mt-2">서버 전송 없음</div>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-pink-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="text-5xl font-black mb-2">0ms</div>
            <div className="text-xl font-semibold opacity-90">대기 시간</div>
            <div className="text-sm opacity-75 mt-2">즉시 실행</div>
          </div>

          <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-8 text-white shadow-2xl transform hover:scale-105 transition-transform duration-300">
            <div className="text-5xl font-black mb-2">∞</div>
            <div className="text-xl font-semibold opacity-90">무제한 사용</div>
            <div className="text-sm opacity-75 mt-2">제한 없음</div>
          </div>

        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-[2.5rem] p-12 md:p-16 text-center shadow-2xl">
          <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">
            지금 바로 시작하세요
          </h3>
          <p className="text-blue-100 text-xl max-w-2xl mx-auto">
            가입이나 설치 없이 바로 사용할 수 있습니다
          </p>
        </div>
      </div>
    </div>
  );
}
