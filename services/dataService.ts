
import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  updateDoc, 
  onSnapshot,
  query,
  orderBy,
  enableIndexedDbPersistence
} from 'firebase/firestore';
import { Hen, EggLog } from '../types';

/**
 * 🛠️ 配置说明：
 * 1. 访问 https://console.firebase.google.com/
 * 2. 创建项目并添加 "Web" 应用
 * 3. 将你看到的 firebaseConfig 对象内容替换到下方
 */
const firebaseConfig = {
  // 请在此处粘贴你从 Firebase 控制台获取的内容
  apiKey: "AIzaSyAB5f3D3IDRN7UYf7SvMp5YEjdVGG2Zuz4", // 示例 Key
  authDomain: "alexaistudio.firebaseapp.com",
  projectId: "alexaistudio",
  storageBucket: "alexaistudio.firebasestorage.app",
  messagingSenderId: "192808989938",
  appId: "1:192808989938:web:3bf8e6e2727e590c0d4c6b"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 开启离线支持：即使在鸡舍里没信号，也能先保存数据，联网后自动同步
try {
  enableIndexedDbPersistence(db).catch((err) => {
    if (err.code === 'failed-precondition') {
      // 可能是开启了多个页签
      console.warn("Multiple tabs open, persistence can only be enabled in one tab at a time.");
    } else if (err.code === 'unimplemented') {
      // 浏览器不支持
      console.warn("The current browser does not support all of the features required to enable persistence");
    }
  });
} catch (err) {
  console.warn("Persistence setup error", err);
}

export const dataService = {
  // 实时订阅母鸡列表：当任何手机增加或删除了母鸡，所有设备都会同步更新
  subscribeHens: (callback: (hens: Hen[]) => void) => {
    const q = query(collection(db, 'hens'), orderBy('created_at', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const hens = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Hen));
      callback(hens);
    }, (error) => {
      console.error("Hens subscription error:", error);
    });
  },

  // 实时订阅产蛋记录
  subscribeLogs: (callback: (logs: EggLog[]) => void) => {
    const q = query(collection(db, 'egg_logs'), orderBy('timestamp', 'desc'));
    return onSnapshot(q, (snapshot) => {
      const logs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as EggLog));
      callback(logs);
    }, (error) => {
      console.error("Logs subscription error:", error);
    });
  },

  addHen: async (name: string, breed: string) => {
    const newHen = {
      name,
      breed,
      avatar_url: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`, // 使用更有趣的头像
      created_at: Date.now()
    };
    return await addDoc(collection(db, 'hens'), newHen);
  },

  deleteHen: async (id: string) => {
    await deleteDoc(doc(db, 'hens', id));
  },

  logEgg: async (henId: string) => {
    const newLog = {
      hen_id: henId,
      weight: null,
      timestamp: Date.now()
    };
    const docRef = await addDoc(collection(db, 'egg_logs'), newLog);
    return docRef.id;
  },

  updateEggWeight: async (logId: string, weight: number) => {
    const logRef = doc(db, 'egg_logs', logId);
    await updateDoc(logRef, { weight });
  }
};
