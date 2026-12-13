// 產品資訊集中在這裡。App 上架、內容數量變動時同步更新。

/** 上架後填入商店網址；空字串會顯示「即將上架」。 */
export const STORE_LINKS = {
  appStore: "",
  googlePlay: "",
};

/**
 * 支援頁與隱私權政策「歡迎來信」連結的信箱。
 * 頁面上不顯示信箱文字，只放連結；拆開寫，靜態 HTML 裡也不會出現完整信箱，
 * 減少被爬蟲收集去寄垃圾信。
 */
export const CONTACT_EMAIL = ["tinydoer.com", "gmail.com"].join("@");

/** 與 App 內容一致（tinydoer-mobile/lib/features/skill_tree/data/）。 */
export const CONTENT_STATS = {
  trees: 7,
  skills: 48,
  exercises: 45,
};
