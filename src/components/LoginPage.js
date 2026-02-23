import React from 'react';

const LoginPage = ({
loginId,
setLoginId,
loginPassword,
setLoginPassword,
loginError,
handleLogin
}) => {
return (
<div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
<div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
<div className="text-center mb-8">
<h1 className="text-3xl font-bold text-gray-800 mb-2">お弁当注文</h1>
<p className="text-gray-600">ログインしてください</p>
</div>

<div className="space-y-4">
<div>
<label className="block text-sm font-medium text-gray-700 mb-2">ログインID</label>
<input
type="text"
value={loginId}
onChange={(e) => setLoginId(e.target.value)}
className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
placeholder="ログインID"
/>
</div>

<div>
<label className="block text-sm font-medium text-gray-700 mb-2">パスワード</label>
<input
type="password"
value={loginPassword}
onChange={(e) => setLoginPassword(e.target.value)}
onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
placeholder="パスワード"
/>
</div>

{loginError && (
<div className="text-red-600 text-sm">{loginError}</div>
)}

<button
onClick={handleLogin}
className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
>
ログイン
</button>
</div>
</div>
</div>
);
};

export default LoginPage;