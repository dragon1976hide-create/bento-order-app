import React, { useState } from 'react';
import { Calendar, Users, Package, LogOut, AlertCircle, UserPlus, Edit2, Trash2 } from 'lucide-react';

const StaffPage = ({
  handleLogout,
  menus,
  orders,
  allUsers,
  togglePrepared,
  editingMenu,
  setEditingMenu,
  tempMenus,
  setTempMenus,
  updateMenuInTemp,
  deleteMenuFromTemp,
  newMenuName,
  setNewMenuName,
  newMenuStock,
  setNewMenuStock,
  newMenuAllergens,
  setNewMenuAllergens,
  addNewMenu,
  saveMenus,
  openUserForm,
  deleteUser
}) => {
  const [staffTab, setStaffTab] = useState('orders');

  const orderSummary = menus.map(item => ({
    name: item.name,
    count: orders.filter(o => o.menuId === item.id).length
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-3 sm:p-4">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 mb-3 sm:mb-4">
          <div className="flex justify-between items-center">
            <h2 className="text-lg sm:text-2xl font-bold text-gray-800 flex items-center gap-2">
  <Users className="w-5 h-5 sm:w-7 sm:h-7" />
  <span>スタッフ管理画面</span>
</h2>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">ログアウト</span>
            </button>
          </div>
        </div>

        {/* タブメニュー - スマホ対応 */}
        <div className="bg-white rounded-2xl shadow-xl mb-3 sm:mb-4 overflow-x-auto">
          <div className="flex border-b min-w-max sm:min-w-0">
            <button
              onClick={() => setStaffTab('orders')}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-semibold transition whitespace-nowrap ${
                staffTab === 'orders'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              注文管理
            </button>
            <button
              onClick={() => setStaffTab('menu')}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-semibold transition whitespace-nowrap ${
                staffTab === 'menu'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              メニュー管理
            </button>
            <button
              onClick={() => setStaffTab('users')}
              className={`flex-1 px-4 sm:px-6 py-3 sm:py-4 font-semibold transition whitespace-nowrap ${
                staffTab === 'users'
                  ? 'text-purple-600 border-b-2 border-purple-600 bg-purple-50'
                  : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
              }`}
            >
              利用者管理
            </button>
          </div>
        </div>

        {/* 注文管理タブ */}
        {staffTab === 'orders' && (
          <div className="space-y-3 sm:space-y-4">
            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
  <Calendar className="w-5 h-5 sm:w-6 sm:h-6" />
  本日の注文集計
</h3>
              <div className="space-y-2 sm:space-y-3">
                {orderSummary.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                    <span className="font-semibold text-gray-800 text-sm sm:text-base">{item.name}</span>
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">{item.count}個</span>
                  </div>
                ))}
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg border-2 border-blue-200">
                  <span className="font-bold text-gray-800">合計</span>
                  <span className="text-xl sm:text-2xl font-bold text-blue-600">{orders.length}個</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">本日の注文一覧</h3>
              {orders.length === 0 ? (
                <p className="text-center text-gray-500 py-8">まだ注文がありません</p>
              ) : (
                <div className="space-y-2 sm:space-y-3">
                  {orders.map(order => (
                    <div
                      key={order.id}
                      className={`flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border-2 gap-3 ${
                        order.prepared ? 'bg-green-50 border-green-300' : 'bg-gray-50 border-gray-200'
                      }`}
                    >
                      <div className="flex-1">
                        <p className="font-bold text-gray-800 text-base sm:text-lg">{order.userName}</p>
                        <p className="text-gray-600">{order.menuName}</p>
                        <p className="text-sm text-gray-500">注文時刻: {order.time}</p>
                      </div>
                      <button
                        onClick={() => togglePrepared(order.id, order.prepared)}
                        className={`px-6 py-3 sm:py-2 rounded-lg font-semibold transition w-full sm:w-auto ${
                          order.prepared
                            ? 'bg-green-600 text-white hover:bg-green-700 active:bg-green-800'
                            : 'bg-gray-300 text-gray-700 hover:bg-gray-400 active:bg-gray-500'
                        }`}
                      >
                        {order.prepared ? '準備完了' : '準備中'}
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* メニュー管理タブ */}
        {staffTab === 'menu' && (
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
            <div className="flex justify-between items-center mb-4">
             <h3 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
  <Package className="w-5 h-5 sm:w-6 sm:h-6" />
  メニュー管理
</h3>
              {!editingMenu && (
                <button
                  onClick={() => {
                    setTempMenus([...menus]);
                    setEditingMenu(true);
                  }}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 active:bg-purple-800 transition text-sm sm:text-base"
                >
                  編集
                </button>
              )}
            </div>
            {editingMenu ? (
              <div>
                <div className="space-y-3 mb-4 max-h-96 overflow-y-auto">
                  {tempMenus.map(item => (
                    <div key={item.id} className="p-3 bg-gray-50 rounded-lg">
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 mb-2">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateMenuInTemp(item.id, 'name', e.target.value)}
                          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          placeholder="メニュー名"
                        />
                        <input
                          type="number"
                          value={item.stock}
                          onChange={(e) => updateMenuInTemp(item.id, 'stock', parseInt(e.target.value) || 0)}
                          className="w-full sm:w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                          min="0"
                          placeholder="在庫数"
                        />
                        <button
                          onClick={() => deleteMenuFromTemp(item.id)}
                          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 active:bg-red-700 text-sm transition"
                        >
                          削除
                        </button>
                      </div>
                      <input
                        type="text"
                        value={(item.allergens || []).join(', ')}
                        onChange={(e) => {
                          const allergens = e.target.value.split(',').map(a => a.trim()).filter(a => a);
                          updateMenuInTemp(item.id, 'allergens', allergens);
                        }}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        placeholder="アレルゲン (例: 小麦, 卵, 乳)"
                      />
                    </div>
                  ))}
                </div>
                
                <div className="mb-4 p-4 bg-blue-50 rounded-lg">
                  <p className="font-semibold text-gray-800 mb-3 text-sm">新しいメニューを追加</p>
                  <div className="space-y-2">
                    <input
                      type="text"
                      value={newMenuName}
                      onChange={(e) => setNewMenuName(e.target.value)}
                      placeholder="メニュー名"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                    />
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="number"
                        value={newMenuStock}
                        onChange={(e) => setNewMenuStock(e.target.value)}
                        placeholder="在庫数"
                        className="w-full sm:w-24 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                        min="0"
                      />
                      <input
                        type="text"
                        value={newMenuAllergens}
                        onChange={(e) => setNewMenuAllergens(e.target.value)}
                        placeholder="アレルゲン (例: 小麦, 卵)"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm"
                      />
                    </div>
                    <button
                      onClick={addNewMenu}
                      className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 active:bg-blue-800 text-sm transition"
                    >
                      追加
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={saveMenus}
                    className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 active:bg-green-800 transition"
                  >
                    保存
                  </button>
                  <button
                    onClick={() => setEditingMenu(false)}
                    className="flex-1 bg-gray-400 text-white py-3 rounded-lg hover:bg-gray-500 active:bg-gray-600 transition"
                  >
                    キャンセル
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                {menus.map(item => (
                  <div key={item.id} className="p-3 sm:p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-800 text-sm sm:text-base">{item.name}</span>
                      <span className="text-gray-600 text-sm sm:text-base">在庫: {item.stock}個</span>
                    </div>
                    {item.allergens && item.allergens.length > 0 && (
                      <div className="mt-1 text-xs text-gray-500">
                        アレルゲン: {item.allergens.join(', ')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* 利用者管理タブ */}
        {staffTab === 'users' && (
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-800 flex items-center gap-2">
  <Users className="w-5 h-5 sm:w-6 sm:h-6" />
  利用者管理
</h3>
              <button
                onClick={() => openUserForm()}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-purple-600 text-white px-4 py-3 sm:py-2 rounded-lg hover:bg-purple-700 active:bg-purple-800 transition"
              >
                <UserPlus size={20} />
                新規登録
              </button>
            </div>

            <div className="space-y-2 sm:space-y-3">
              {allUsers.filter(u => u.role === 'user').map(user => (
                <div key={user.uid} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-3">
                    <div className="flex-1 w-full">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                        <p className="font-bold text-gray-800 text-base sm:text-lg">{user.name}</p>
                        <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded whitespace-nowrap">
                          ID: {user.loginId}
                        </span>
                      </div>
                      {user.allergies && user.allergies.length > 0 && (
                        <div className="flex items-center gap-2 text-sm text-orange-700">
                          <AlertCircle size={14} className="flex-shrink-0" />
                          <span>アレルギー: {user.allergies.join(', ')}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <button
                        onClick={() => openUserForm(user)}
                        className="flex-1 sm:flex-none p-3 sm:p-2 text-blue-600 hover:bg-blue-50 active:bg-blue-100 rounded-lg transition"
                      >
                        <Edit2 size={18} />
                      </button>
                      <button
                        onClick={() => deleteUser(user)}
                        className="flex-1 sm:flex-none p-3 sm:p-2 text-red-600 hover:bg-red-50 active:bg-red-100 rounded-lg transition"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StaffPage;