/* ============================================================
 * 省電偵探事務所・網站設定（GitHub 版）
 * 以後常改的東西都在這個檔，改完存檔、上傳到 GitHub 就會生效（約 1～10 分鐘）。
 * 文字要用英文單引號 ' ' 包起來；每一行最後的逗號不要刪掉。
 * ============================================================ */
window.SITE_CONFIG = {
  // 合作單位 Logo 顯示期間（年-月-日）。超過 mitsubishiUntil 之後，三菱電機 Logo 自動不顯示
  mitsubishiFrom: '2026-10-20',
  mitsubishiUntil: '2026-12-31',

  // 永續教科書 Logo 只在活動當天（eventDate）顯示；true＝已取得同意
  eventDate: '2026-11-14',
  selectLogoApproved: true,

  // 校犬的名字（遊戲裡會出現）
  dogName: '力行校犬',

  // 打卡照、成功卡上的標籤文字
  hashtags: '#力行國小40週年 #省電偵探 #舒適節能行動',

  // 簽名板旁邊的「到學校表單留言」連結；留空就不顯示
  guestbookFormUrl: '',

  // 宣導模式的老師通行碼（只放雜湊，不放通行碼本身）。
  // 要換通行碼：用瀏覽器打開 tools/make-passcode.html，輸入新通行碼，把產生的兩行貼到這裡取代。
  teacherGate: {
    salt: '35dd139d0fd128b27b17af0a7d75d5f3',
    hash: '7090044396e5d796cc54cd2ed419966cce6b4c78ef2892764af8e25f4d24999e'
  }
};
