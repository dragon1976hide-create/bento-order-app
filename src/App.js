import React, { useState, useEffect } from 'react';
import { auth, db } from './firebase';
import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword,
signOut,
onAuthStateChanged
} from 'firebase/auth';
import {
collection,
addDoc,
updateDoc,
deleteDoc,
doc,
getDocs,
query,
where,
onSnapshot,
setDoc,
getDoc
} from 'firebase/firestore';

import LoginPage from './components/LoginPage';
import UserPage from './components/UserPage';
import StaffPage from './components/StaffPage';
import UserFormModal from './components/UserFormModal';

const BentoOrderApp = () => {
const [currentUser, setCurrentUser] = useState(null);
const [userProfile, setUserProfile] = useState(null);
const [view, setView] = useState('login');
const [loading, setLoading] = useState(true);

const [loginId, setLoginId] = useState('');
const [loginPassword, setLoginPassword] = useState('');
const [loginError, setLoginError] = useState('');

const [menus, setMenus] = useState([]);
const [orders, setOrders] = useState([]);
const [selectedMenu, setSelectedMenu] = useState('');

const [allUsers, setAllUsers] = useState([]);

const [showUserForm, setShowUserForm] = useState(false);
const [editingUser, setEditingUser] = useState(null);
const [userFormData, setUserFormData] = useState({
name: '',
loginId: '',
password: '',
role: 'user',
allergies: ''
});

const [editingMenu, setEditingMenu] = useState(false);
const [tempMenus, setTempMenus] = useState([]);
const [newMenuName, setNewMenuName] = useState('');
const [newMenuStock, setNewMenuStock] = useState('');
const [newMenuAllergens, setNewMenuAllergens] = useState('');

// 認証状態の監視
useEffect(() => {
const unsubscribe = onAuthStateChanged(auth, async (user) => {
if (user) {
setCurrentUser(user);
const userDoc = await getDoc(doc(db, 'users', user.uid));
if (userDoc.exists()) {
const profile = userDoc.data();
setUserProfile(profile);
setView(profile.role === 'staff' ? 'staff' : 'user');
}
} else {
setCurrentUser(null);
setUserProfile(null);
setView('login');
}
setLoading(false);
});

return () => unsubscribe();
}, []);

// メニューのリアルタイム取得
useEffect(() => {
const unsubscribe = onSnapshot(collection(db, 'menus'), (snapshot) => {
const menuData = snapshot.docs.map(doc => ({
id: doc.id,
...doc.data()
}));
setMenus(menuData);
});

return () => unsubscribe();
}, []);

// 注文のリアルタイム取得
useEffect(() => {
const today = new Date().toLocaleDateString('ja-JP');
const q = query(
collection(db, 'orders'),
where('date', '==', today)
);

const unsubscribe = onSnapshot(q, (snapshot) => {
const orderData = snapshot.docs.map(doc => ({
id: doc.id,
...doc.data()
}));
setOrders(orderData);
});

return () => unsubscribe();
}, []);

// 全ユーザーの取得
useEffect(() => {
if (userProfile?.role === 'staff') {
const unsubscribe = onSnapshot(collection(db, 'users'), (snapshot) => {
const userData = snapshot.docs.map(doc => ({
uid: doc.id,
...doc.data()
}));
setAllUsers(userData);
});

return () => unsubscribe();
}
}, [userProfile]);

// ログイン処理
const handleLogin = async () => {
setLoginError('');

try {
const usersSnapshot = await getDocs(collection(db, 'users'));
const userDoc = usersSnapshot.docs.find(doc => doc.data().loginId === loginId);

if (!userDoc) {
setLoginError('IDが正しくありません');
return;
}

const email = userDoc.data().email;
await signInWithEmailAndPassword(auth, email, loginPassword);
} catch (error) {
console.error('Login error:', error);
setLoginError('IDまたはパスワードが違います');
}
};

// ログアウト
const handleLogout = async () => {
await signOut(auth);
setLoginId('');
setLoginPassword('');
};

// 注文処理
const handleOrder = async () => {
const now = new Date();
const currentHour = now.getHours();



if (!selectedMenu) {
alert('お弁当を選択してください');
return;
}

const today = now.toLocaleDateString('ja-JP');
const existingOrder = orders.find(o =>
o.userId === currentUser.uid &&
o.date === today
);

if (existingOrder) {
alert('本日は既に注文済みです');
return;
}

const menuItem = menus.find(m => m.id === selectedMenu);
if (menuItem.stock <= 0) {
alert('在庫がありません');
return;
}

try {
await addDoc(collection(db, 'orders'), {
userId: currentUser.uid,
userName: userProfile.name,
menuId: selectedMenu,
menuName: menuItem.name,
date: today,
time: now.toLocaleTimeString('ja-JP'),
prepared: false,
timestamp: now
});

await updateDoc(doc(db, 'menus', selectedMenu), {
stock: menuItem.stock - 1
});

alert('注文が完了しました！');
setSelectedMenu('');
} catch (error) {
console.error('Order error:', error);
alert('注文に失敗しました');
}
};

// 準備完了切り替え
const togglePrepared = async (orderId, currentStatus) => {
try {
await updateDoc(doc(db, 'orders', orderId), {
prepared: !currentStatus
});
} catch (error) {
console.error('Update error:', error);
}
};

// メニュー編集関数
const updateMenuInTemp = (id, field, value) => {
setTempMenus(tempMenus.map(m =>
m.id === id ? { ...m, [field]: value } : m
));
};

const deleteMenuFromTemp = (id) => {
if (window.confirm('このメニューを削除しますか？')) {
setTempMenus(tempMenus.filter(m => m.id !== id));
}
};

const addNewMenu = () => {
if (!newMenuName.trim()) {
alert('メニュー名を入力してください');
return;
}

const allergenArray = newMenuAllergens
.split(',')
.map(a => a.trim())
.filter(a => a);

setTempMenus([...tempMenus, {
id: `new-${Date.now()}`,
name: newMenuName.trim(),
stock: parseInt(newMenuStock) || 0,
allergens: allergenArray
}]);

setNewMenuName('');
setNewMenuStock('');
setNewMenuAllergens('');
};

const saveMenus = async () => {
try {
for (const menu of tempMenus) {
if (menu.id.startsWith('new-')) {
const { id, ...menuData } = menu;
await addDoc(collection(db, 'menus'), menuData);
} else {
await updateDoc(doc(db, 'menus', menu.id), {
name: menu.name,
stock: menu.stock,
allergens: menu.allergens || []
});
}
}

const deletedMenus = menus.filter(m =>
!tempMenus.find(tm => tm.id === m.id)
);
for (const menu of deletedMenus) {
await deleteDoc(doc(db, 'menus', menu.id));
}

setEditingMenu(false);
setNewMenuName('');
setNewMenuStock('');
setNewMenuAllergens('');
alert('メニューを更新しました');
} catch (error) {
console.error('Save error:', error);
alert('更新に失敗しました');
}
};

// ユーザー管理関数
const openUserForm = (user = null) => {
if (user) {
setEditingUser(user);
setUserFormData({
name: user.name,
loginId: user.loginId,
password: '',
role: user.role,
allergies: (user.allergies || []).join(', ')
});
} else {
setEditingUser(null);
setUserFormData({
name: '',
loginId: '',
password: '',
role: 'user',
allergies: ''
});
}
setShowUserForm(true);
};

const closeUserForm = () => {
setShowUserForm(false);
setEditingUser(null);
setUserFormData({
name: '',
loginId: '',
password: '',
role: 'user',
allergies: ''
});
};

const saveUser = async () => {
try {
const allergenArray = userFormData.allergies
.split(',')
.map(a => a.trim())
.filter(a => a);

if (editingUser) {
await updateDoc(doc(db, 'users', editingUser.uid), {
name: userFormData.name,
loginId: userFormData.loginId,
role: userFormData.role,
allergies: allergenArray
});
alert('利用者情報を更新しました');
} else {
if (!userFormData.password) {
alert('パスワードを入力してください');
return;
}

const email = `user${userFormData.loginId}@bento.local`;

const userCredential = await createUserWithEmailAndPassword(
auth,
email,
userFormData.password
);

await setDoc(doc(db, 'users', userCredential.user.uid), {
name: userFormData.name,
loginId: userFormData.loginId,
email: email,
role: userFormData.role,
allergies: allergenArray
});

alert('新しい利用者を登録しました');
}

closeUserForm();
} catch (error) {
console.error('Save user error:', error);
if (error.code === 'auth/email-already-in-use') {
alert('このログインIDは既に使用されています');
} else {
alert('利用者の保存に失敗しました');
}
}
};

const deleteUser = async (user) => {
if (!window.confirm(`${user.name}さんを削除しますか？`)) {
return;
}

try {
await deleteDoc(doc(db, 'users', user.uid));
alert('利用者を削除しました');
} catch (error) {
console.error('Delete user error:', error);
alert('削除に失敗しました');
}
};

if (loading) {
return (
<div className="min-h-screen bg-gray-100 flex items-center justify-center">
<div className="text-xl text-gray-600">読み込み中...</div>
</div>
);
}

if (view === 'login') {
return (
<LoginPage
loginId={loginId}
setLoginId={setLoginId}
loginPassword={loginPassword}
setLoginPassword={setLoginPassword}
loginError={loginError}
handleLogin={handleLogin}
/>
);
}

if (view === 'user') {
return (
<UserPage
userProfile={userProfile}
handleLogout={handleLogout}
orders={orders}
currentUser={currentUser}
menus={menus}
selectedMenu={selectedMenu}
setSelectedMenu={setSelectedMenu}
handleOrder={handleOrder}
/>
);
}

if (view === 'staff') {
return (
<>
<StaffPage
handleLogout={handleLogout}
menus={menus}
orders={orders}
allUsers={allUsers}
togglePrepared={togglePrepared}
editingMenu={editingMenu}
setEditingMenu={setEditingMenu}
tempMenus={tempMenus}
setTempMenus={setTempMenus}
updateMenuInTemp={updateMenuInTemp}
deleteMenuFromTemp={deleteMenuFromTemp}
newMenuName={newMenuName}
setNewMenuName={setNewMenuName}
newMenuStock={newMenuStock}
setNewMenuStock={setNewMenuStock}
newMenuAllergens={newMenuAllergens}
setNewMenuAllergens={setNewMenuAllergens}
addNewMenu={addNewMenu}
saveMenus={saveMenus}
openUserForm={openUserForm}
deleteUser={deleteUser}
/>
<UserFormModal
showUserForm={showUserForm}
editingUser={editingUser}
userFormData={userFormData}
setUserFormData={setUserFormData}
saveUser={saveUser}
closeUserForm={closeUserForm}
/>
</>
);
}

return null;
};

export default BentoOrderApp;