import React from 'react';

const UserFormModal = ({
showUserForm,
editingUser,
userFormData,
setUserFormData,
saveUser,
closeUserForm
}) => {
if (!showUserForm) return null;

return (
<div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
<div className="bg-white rounded-2xl p-6 w-full max-w-md">
<h3 className="text-xl font-bold text-gray-800 mb-4">
{editingUser ? '利用者情報編集' : '新規利用者登録'}
</h3>

<div className="space-y-4">
<div>
<label className="block text-sm font-medium text-gray-700 mb-2">名前</label>
<input
type="text"
value={userFormData.name}
onChange={(e) => setUserFormData({...userFormData, name: e.target.value})}
className="w-full px-3 py-2 border border-gray-300 rounded-lg"
placeholder="例: 山田太郎"
/>
</div>

<div>
<label className="block text-sm font-medium text-gray-700 mb-2">ログインID</label>
<input
type="text"
value={userFormData.loginId}
onChange={(e) => setUserFormData({...userFormData, loginId: e.target.value})}
className="w-full px-3 py-2 border border-gray-300 rounded-lg"
placeholder="例: 6"
/>
</div>

{!editingUser && (
<div>
<label className="block text-sm font-medium text-gray-700 mb-2">パスワード</label>
<input
type="password"
value={userFormData.password}
onChange={(e) => setUserFormData({...userFormData, password: e.target.value})}
className="w-full px-3 py-2 border border-gray-300 rounded-lg"
placeholder="初期パスワード"
/>
</div>
)}

<div>
<label className="block text-sm font-medium text-gray-700 mb-2">アレルギー情報</label>
<input
type="text"
value={userFormData.allergies}
onChange={(e) => setUserFormData({...userFormData, allergies: e.target.value})}
className="w-full px-3 py-2 border border-gray-300 rounded-lg"
placeholder="例: 小麦, 卵, 乳"
/>
<p className="text-xs text-gray-500 mt-1">カンマ区切りで入力</p>
</div>

<div className="flex gap-2 pt-4">
<button
onClick={saveUser}
className="flex-1 bg-purple-600 text-white py-2 rounded-lg hover:bg-purple-700 transition"
>
{editingUser ? '更新' : '登録'}
</button>
<button
onClick={closeUserForm}
className="flex-1 bg-gray-400 text-white py-2 rounded-lg hover:bg-gray-500 transition"
>
キャンセル
</button>
</div>
</div>
</div>
</div>
);
};

export default UserFormModal;