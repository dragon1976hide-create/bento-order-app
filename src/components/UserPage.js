import React from 'react';
import { LogOut, Clock, CheckCircle, AlertCircle } from 'lucide-react';

const UserPage = ({
  userProfile,
  handleLogout,
  orders,
  currentUser,
  menus,
  selectedMenu,
  setSelectedMenu,
  handleOrder
}) => {
  const todayOrder = orders.find(o => o.userId === currentUser.uid);
  const userAllergies = userProfile?.allergies || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-3 sm:p-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 mb-3 sm:mb-4">
          <div className="flex justify-between items-center mb-3 sm:mb-4">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-800">
              {userProfile?.name}さん
            </h2>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 text-gray-600 hover:text-gray-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              <LogOut size={20} />
              <span className="hidden sm:inline">ログアウト</span>
            </button>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
            <Clock size={16} />
            <span>注文締切: 午前10時</span>
          </div>

          {userAllergies.length > 0 && (
            <div className="mt-3 flex items-start gap-2 text-sm text-orange-700 bg-orange-50 p-3 rounded-lg">
              <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
              <div>
                <span className="font-semibold">登録アレルギー: </span>
                {userAllergies.join(', ')}
              </div>
            </div>
          )}
        </div>

        {todayOrder ? (
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="text-center">
              <CheckCircle className="mx-auto mb-4 text-green-500" size={64} />
              <h3 className="text-2xl font-bold text-gray-800 mb-2">注文完了</h3>
              <p className="text-gray-600 mb-4">本日の注文</p>
              <div className="bg-green-50 rounded-lg p-6 text-left">
                <p className="text-lg font-semibold text-gray-800 mb-2">{todayOrder.menuName}</p>
                <p className="text-sm text-gray-600">注文時刻: {todayOrder.time}</p>
                {todayOrder.prepared && (
                  <p className="mt-2 text-green-600 font-semibold">✓ 準備完了</p>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
            <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-4">本日のメニュー</h3>
            
            <div className="space-y-3 mb-6">
              {menus.map(item => {
                const hasAllergen = userAllergies.some(a => 
                  item.allergens?.includes(a)
                );

                return (
                  <label
                    key={item.id}
                    className={`flex flex-col p-4 sm:p-5 border-2 rounded-xl cursor-pointer transition active:scale-98 ${
                      selectedMenu === item.id
                        ? 'border-blue-500 bg-blue-50 shadow-md'
                        : 'border-gray-200 hover:border-blue-300 active:border-blue-400'
                    } ${item.stock <= 0 ? 'opacity-50 cursor-not-allowed' : ''} ${
                      hasAllergen ? 'border-orange-300 bg-orange-50' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3 flex-1">
                        <input
                          type="radio"
                          name="menu"
                          value={item.id}
                          checked={selectedMenu === item.id}
                          onChange={(e) => setSelectedMenu(e.target.value)}
                          disabled={item.stock <= 0}
                          className="w-6 h-6 sm:w-5 sm:h-5"
                        />
                        <span className="text-lg sm:text-xl font-semibold text-gray-800">{item.name}</span>
                      </div>
                      <span className={`text-sm font-medium ${item.stock > 0 ? 'text-gray-600' : 'text-red-600'}`}>
                        残り{item.stock}個
                      </span>
                    </div>

                    {item.allergens && item.allergens.length > 0 && (
                      <div className="ml-9 sm:ml-8 flex items-center gap-2 text-xs sm:text-sm text-gray-600">
                        <AlertCircle size={14} className={hasAllergen ? 'text-orange-600' : ''} />
                        <span className={hasAllergen ? 'text-orange-600 font-semibold' : ''}>
                          アレルゲン: {item.allergens.join(', ')}
                        </span>
                      </div>
                    )}
                  </label>
                );
              })}
            </div>

            <button
              onClick={handleOrder}
              disabled={!selectedMenu}
              className="w-full bg-blue-600 text-white py-4 sm:py-5 rounded-xl font-bold text-lg sm:text-xl hover:bg-blue-700 active:bg-blue-800 transition disabled:bg-gray-300 disabled:cursor-not-allowed shadow-lg disabled:shadow-none"
            >
              注文する
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserPage;