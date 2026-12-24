import React, { useState } from 'react';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { StoreInfo } from '../types/store';

interface AdminLoginViewProps {
  storeInfo: StoreInfo;
  onLogin: (id: string, password: string) => boolean;
  onBackToStore: () => void;
}

export const AdminLoginView: React.FC<AdminLoginViewProps> = ({
  storeInfo,
  onLogin,
  onBackToStore,
}) => {
  const [adminId, setAdminId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminId.trim() || !password) {
      setError('관리자 아이디와 비밀번호를 모두 입력해 주세요.');
      return;
    }
    const ok = onLogin(adminId.trim(), password);
    if (!ok) {
      setError('아이디 또는 비밀번호가 일치하지 않습니다. 다시 확인해 주세요.');
      return;
    }
    setError('');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-8 flex items-center justify-between">
        <div className="flex items-baseline gap-2">
          <span className="text-[17px] font-bold text-slate-900">{storeInfo.brandNameKo}</span>
          <span className="text-[13px] text-slate-500 font-medium">관리자 시스템</span>
        </div>
        <button
          type="button"
          onClick={onBackToStore}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-slate-200 bg-white text-[13px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          쇼핑몰로 돌아가기
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-[420px] bg-white border border-slate-200 rounded-xl shadow-[0_12px_36px_rgba(15,23,42,0.06)] p-7 sm:p-8 animate-fade-slide-up">
          <div className="w-11 h-11 rounded-lg bg-slate-900 text-white inline-flex items-center justify-center mb-5">
            <Lock className="w-5 h-5" />
          </div>

          <h1 className="text-[22px] font-bold tracking-tight text-slate-900">
            관리자 로그인
          </h1>
          <p className="mt-1.5 text-[13.5px] leading-[1.6] text-slate-500">
            상품 등록·수정 및 업체 정보 관리를 위해 인증된 관리자 계정으로 로그인해 주세요.
          </p>

          <form onSubmit={handleSubmit} className="mt-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-login-id"
                className="block text-[13px] font-medium text-slate-700 mb-1.5"
              >
                관리자 아이디
              </label>
              <input
                id="admin-login-id"
                type="text"
                autoComplete="username"
                value={adminId}
                onChange={(e) => {
                  setAdminId(e.target.value);
                  if (error) setError('');
                }}
                placeholder="아이디 입력"
                className="w-full h-11 px-3.5 rounded-md border border-slate-300 bg-white text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
              />
            </div>

            <div>
              <label
                htmlFor="admin-login-pw"
                className="block text-[13px] font-medium text-slate-700 mb-1.5"
              >
                비밀번호
              </label>
              <div className="relative">
                <input
                  id="admin-login-pw"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="비밀번호 입력"
                  className="w-full h-11 pl-3.5 pr-11 rounded-md border border-slate-300 bg-white text-[14px] text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 inline-flex items-center justify-center text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label={showPassword ? '비밀번호 숨기기' : '비밀번호 보기'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {error && (
              <div
                role="alert"
                className="p-3 rounded-md bg-red-50 border border-red-200 text-[13px] font-medium text-red-700"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full h-11 mt-2 rounded-md bg-slate-900 text-white text-[14px] font-semibold hover:bg-slate-800 transition-colors cursor-pointer"
            >
              로그인
            </button>
          </form>

          <p className="mt-6 pt-5 border-t border-slate-100 text-[12px] text-slate-500 leading-[1.6]">
            미로그인 상태에서는 상품 편집 및 업체 설정 화면에 접근할 수 없습니다. 로그인 후 계정 설정에서 비밀번호를 변경할 수 있습니다.
          </p>
        </div>
      </main>
    </div>
  );
};
