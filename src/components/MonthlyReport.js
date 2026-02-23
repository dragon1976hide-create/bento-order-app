import React, { useState, useEffect } from 'react';
import { Calendar, TrendingUp, Award, Users } from 'lucide-react';
import { collection, query, where, getDocs } from 'firebase/firestore';
import { db } from '../firebase';

const MonthlyReport = ({ allUsers }) => {
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [reportData, setReportData] = useState(null);
  const [loading, setLoading] = useState(false);

  // レポートデータの取得
  const fetchReportData = async (targetMonth) => {
    setLoading(true);
    
    try {
      const year = targetMonth.getFullYear();
      const month = targetMonth.getMonth();
      
      // 月の最初と最後の日付
      const startDate = new Date(year, month, 1);
      const endDate = new Date(year, month + 1, 0);
      
      // 注文データを取得
      const ordersRef = collection(db, 'orders');
      const q = query(ordersRef);
      const snapshot = await getDocs(q);
      
      // 対象月の注文をフィルター
      const monthOrders = snapshot.docs
        .map(doc => ({
          id: doc.id,
          ...doc.data(),
          timestamp: doc.data().timestamp?.toDate() || new Date(doc.data().date)
        }))
        .filter(order => {
          const orderDate = order.timestamp;
          return orderDate >= startDate && orderDate <= endDate;
        });

      // 日別注文数の集計
      const dailyOrders = {};
      for (let d = 1; d <= endDate.getDate(); d++) {
        dailyOrders[d] = 0;
      }
      
      monthOrders.forEach(order => {
        const day = order.timestamp.getDate();
        dailyOrders[day] = (dailyOrders[day] || 0) + 1;
      });

      // メニュー別集計
      const menuStats = {};
      monthOrders.forEach(order => {
        if (!menuStats[order.menuName]) {
          menuStats[order.menuName] = 0;
        }
        menuStats[order.menuName]++;
      });

      // 人気順にソート
      const topMenus = Object.entries(menuStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

      // 利用者別集計
      const userStats = {};
      monthOrders.forEach(order => {
        if (!userStats[order.userName]) {
          userStats[order.userName] = 0;
        }
        userStats[order.userName]++;
      });

      const topUsers = Object.entries(userStats)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

      setReportData({
        totalOrders: monthOrders.length,
        dailyOrders,
        topMenus,
        topUsers,
        daysInMonth: endDate.getDate()
      });
      
    } catch (error) {
      console.error('Report fetch error:', error);
      alert('レポートの取得に失敗しました');
    } finally {
      setLoading(false);
    }
  };

  // 月が変わったらデータ取得
  useEffect(() => {
    fetchReportData(selectedMonth);
  }, [selectedMonth]);

  // 月の選択
  const changeMonth = (direction) => {
    const newMonth = new Date(selectedMonth);
    newMonth.setMonth(newMonth.getMonth() + direction);
    setSelectedMonth(newMonth);
  };

  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-xl p-6">
        <div className="text-center py-12 text-gray-600">
          レポートを生成中...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      {/* 月選択 */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <button
            onClick={() => changeMonth(-1)}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
          >
            ← 前月
          </button>
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">
            {selectedMonth.getFullYear()}年 {selectedMonth.getMonth() + 1}月
          </h3>
          <button
            onClick={() => changeMonth(1)}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition"
            disabled={selectedMonth >= new Date()}
          >
            次月 →
          </button>
        </div>
      </div>

      {/* 合計注文数 */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-2">
          <TrendingUp className="text-blue-600" size={24} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">月間合計</h3>
        </div>
        <p className="text-4xl font-bold text-blue-600">{reportData?.totalOrders || 0} 件</p>
      </div>

      {/* 日別注文数グラフ */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-4">
          <Calendar className="text-purple-600" size={24} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">日別注文数</h3>
        </div>
        <div className="overflow-x-auto">
          <div className="flex items-end gap-1 h-48 min-w-max">
            {reportData && Object.entries(reportData.dailyOrders).map(([day, count]) => {
              const maxCount = Math.max(...Object.values(reportData.dailyOrders));
              const height = maxCount > 0 ? (count / maxCount) * 100 : 0;
              
              return (
                <div key={day} className="flex flex-col items-center gap-1 flex-1 min-w-[20px]">
                  <div className="text-xs text-gray-600 font-semibold">{count}</div>
                  <div
                    className="w-full bg-blue-500 rounded-t transition-all hover:bg-blue-600"
                    style={{ height: `${height}%`, minHeight: count > 0 ? '4px' : '0' }}
                  />
                  <div className="text-xs text-gray-500">{day}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 人気メニューランキング */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-4">
          <Award className="text-yellow-600" size={24} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">人気メニュー TOP5</h3>
        </div>
        <div className="space-y-3">
          {reportData?.topMenus.map(([menuName, count], index) => (
            <div key={menuName} className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-white ${
                index === 0 ? 'bg-yellow-500' :
                index === 1 ? 'bg-gray-400' :
                index === 2 ? 'bg-orange-600' :
                'bg-gray-300'
              }`}>
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-semibold text-gray-800">{menuName}</p>
              </div>
              <div className="text-xl font-bold text-blue-600">{count}回</div>
            </div>
          ))}
          {(!reportData?.topMenus || reportData.topMenus.length === 0) && (
            <p className="text-center text-gray-500 py-4">この月の注文はありません</p>
          )}
        </div>
      </div>

      {/* 利用者別注文回数 */}
      <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6">
        <div className="flex items-center gap-3 mb-4">
          <Users className="text-green-600" size={24} />
          <h3 className="text-lg sm:text-xl font-bold text-gray-800">利用者別注文回数</h3>
        </div>
        <div className="space-y-2">
          {reportData?.topUsers.map(([userName, count]) => (
            <div key={userName} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="font-semibold text-gray-800">{userName}</span>
              <span className="text-lg font-bold text-green-600">{count}回</span>
            </div>
          ))}
          {(!reportData?.topUsers || reportData.topUsers.length === 0) && (
            <p className="text-center text-gray-500 py-4">この月の注文はありません</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MonthlyReport;