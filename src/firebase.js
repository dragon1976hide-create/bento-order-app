import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ここにあなたのFirebase設定を貼り付けます
const firebaseConfig = {
apiKey:  "AIzaSyCkIHCS_H_fYYdOu6_sTQ-i5zJH-JTfaZM",
authDomain: "bento-order-system-25a9e.firebaseapp.com",
projectId: "bento-order-system-25a9e",
storageBucket: "bento-order-system-25a9e.firebasestorage.app",
messagingSenderId: "436347027744",
appId: "1:436347027744:web:31fd2f636405bf09fb1745"
};

// Firebaseの初期化
const app = initializeApp(firebaseConfig);

// 認証とデータベースのインスタンス
export const auth = getAuth(app);
export const db = getFirestore(app);