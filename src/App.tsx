import React, { useState, useEffect } from "react";

// ==========================================
// 👑 辰妍國際 / 小詩琦 終極題庫資料庫 (全主題 20/10/3/3 滿載擴充版)
// ==========================================
const QUESTION_BANK = {
  // 👶 1. 新生兒題庫
  newborn: {
    mcq: [
      // --- 品牌與SOP (共用) 10題 ---
      { id: "nb_s1", target: ["photo", "assist"], q: "辰妍國際的企業使命為何？", options: ["讓影像循環生命的美好", "永不止步的引領創新", "成為最大的攝影平台", "創造公平環境"], ans: 1 },
      { id: "nb_s2", target: ["photo", "assist"], q: "小詩琦的「四大核心」為專業、創新、陪伴以及？", options: ["高效", "熱情", "正能量", "同理心"], ans: 2 },
      { id: "nb_s3", target: ["photo", "assist"], q: "2026年小詩琦的具體業績目標，平均客單價需達到多少？", options: ["1.2萬元", "1.6萬元", "1.8萬元", "2.2萬元"], ans: 2 },
      { id: "nb_s4", target: ["photo", "assist"], q: "為了達成業績目標，團隊的「一挑張數」目標設定應達到幾張？", options: ["20張", "30張", "40-45張", "60張"], ans: 2 },
      { id: "nb_s5", target: ["photo", "assist"], q: "新生兒SOP 3.0 的標準拍攝流程，視覺變化目標需達幾種？", options: ["6種", "8種", "11種", "14種"], ans: 2 },
      { id: "nb_s6", target: ["photo", "assist"], q: "依據新生兒SOP，毛片縮圖觀看時，底層/中層至少需出現幾個不同色彩？", options: ["3個", "4個", "6個", "8個"], ans: 2 },
      { id: "nb_s7", target: ["photo", "assist"], q: "一個標準的新生兒拍攝案件，服務流程時間軸通常嚴格控管在多久內？", options: ["30分鐘", "50-60分鐘", "90分鐘", "120分鐘"], ans: 1 },
      { id: "nb_s8", target: ["photo", "assist"], q: "「一挑張數」的定義為何？", options: ["最後買單張數", "客戶尚未決定消費前願意留下的張數", "按快門總數", "濾圖後張數"], ans: 1 },
      { id: "nb_s9", target: ["photo", "assist"], q: "客戶挑片時，結案張數通常大約是「一挑張數」的多少比例？", options: ["10%", "30%", "50%", "80%"], ans: 2 },
      { id: "nb_s10", target: ["photo", "assist"], q: "小詩琦品牌強調的「同理心」服務，主要針對哪一個族群？", options: ["月中護理師", "產後媽咪", "嬰兒", "攝影同業"], ans: 1 },
      // --- 攝影專屬 12題 ---
      { id: "nb_p1", target: ["photo"], q: "攝影師出機僅配備「24-70mm F2.8」鏡頭。若要拍睫毛特寫應如何操作？", options: ["24mm貼近拍", "70mm最短對焦距離開大光圈", "放棄拍攝", "裁切照片"], ans: 1 },
      { id: "nb_p2", target: ["photo"], q: "拍攝全身角度時，依據焦段原理，建議使用哪一個焦段最合適？", options: ["24mm", "35mm", "50mm", "70mm"], ans: 1 },
      { id: "nb_p3", target: ["photo"], q: "若要拍攝半身角度，建議使用哪一個焦段？", options: ["24mm", "35mm", "50mm", "70mm"], ans: 2 },
      { id: "nb_p4", target: ["photo"], q: "相機快門速度安全底限應設定為多少以防頻閃與手震？", options: ["1/30s", "1/60s", "1/125s", "1/500s"], ans: 2 },
      { id: "nb_p5", target: ["photo"], q: "若亮度不足，第一優先調整的參數是？", options: ["開大光圈", "放慢快門", "提高ISO", "增加燈具出力"], ans: 2 },
      { id: "nb_p6", target: ["photo"], q: "小詩琦規定相機的「相片風格」需自定義為哪一個數值？", options: ["標準", "人像", "SCK-06", "中性"], ans: 2 },
      { id: "nb_p7", target: ["photo"], q: "為了保留畫面亮部細節，機身設定必須開啟哪項功能？", options: ["高ISO消除雜訊", "高光色調優先(D+)", "自動亮度優化", "鏡頭變形校正"], ans: 1 },
      { id: "nb_p8", target: ["photo"], q: "測光模式應統一設定為何種模式？", options: ["點測光", "中央重點測光", "權衡式測光", "局部測光"], ans: 2 },
      { id: "nb_p9", target: ["photo"], q: "設定自訂白平衡時，必須使用什麼工具？", options: ["現場衛生紙", "灰卡", "小詩琦特製小白袋", "白牆"], ans: 2 },
      { id: "nb_p10", target: ["photo"], q: "相機色彩空間應設定為何？", options: ["Adobe RGB", "sRGB", "ProPhoto", "CMYK"], ans: 1 },
      { id: "nb_p11", target: ["photo"], q: "雙燈架設的出力值基準為何？", options: ["主燈100%、跳燈100%", "主燈80%、跳燈60%", "主燈50%、跳燈50%", "主燈30%、跳燈80%"], ans: 1 },
      { id: "nb_p12", target: ["photo"], q: "關於「跳燈」的位置，下列何者正確？", options: ["放在主燈前方", "放置在主燈後面，高度不可超過主燈傘的上緣", "放在寶寶腳底", "放在寶寶正對面"], ans: 1 },
      // --- 安撫專屬照護 12題 ---
      { id: "nb_a1", target: ["assist"], q: "寶寶出生3-5天，臉上出現一顆顆白白如粉刺的疹子。這是？", options: ["毒性紅斑", "粟粒疹", "脂漏性皮膚炎", "汗疹"], ans: 1 },
      { id: "nb_a2", target: ["assist"], q: "寶寶身上出現不規則的藍灰色胎記。這是？", options: ["血管瘤", "蒙古斑", "產瘤", "濕疹"], ans: 1 },
      { id: "nb_a3", target: ["assist"], q: "關於「無肛症」寶寶，哪項服裝選擇最正確？", options: ["緊身褲", "連身式服裝，絕對不可壓迫造口", "脫光裸拍", "毛衣"], ans: 1 },
      { id: "nb_a4", target: ["assist"], q: "拍攝無肛症寶寶時，若需拍攝側躺姿，應如何操作？", options: ["強迫躺患側", "只能躺非患側", "拆掉排泄袋", "壓住袋子"], ans: 1 },
      { id: "nb_a5", target: ["assist"], q: "遇到「鎖骨骨折」寶寶，換穿衣服的口訣為何？", options: ["先脫患側後穿患側", "先穿患側、後脫患側", "隨意穿脫", "不穿衣服"], ans: 1 },
      { id: "nb_a6", target: ["assist"], q: "「唇顎裂」寶寶拍攝中，嚴禁使用哪種動物道具？", options: ["熊", "貓", "兔子", "狗"], ans: 2 },
      { id: "nb_a7", target: ["assist"], q: "寶寶口腔內有白色念珠菌感染「鵝口瘡」。團隊應注意什麼？", options: ["絕症拒拍", "具傳染風險，使用過道具需隔離獨立消毒", "濕紙巾擦掉", "不理會"], ans: 1 },
      { id: "nb_a8", target: ["assist"], q: "寶寶出現「溢奶」時，安撫師第一動作應為？", options: ["拍照", "側身拍拍避免嗆入氣管，並清潔", "大力搖晃", "叫救護車"], ans: 1 },
      { id: "nb_a9", target: ["assist"], q: "觸碰寶寶嘴角，轉頭尋找的反射動作是？", options: ["驚嚇反射", "尋乳反射", "抓握反射", "踏步反射"], ans: 1 },
      { id: "nb_a10", target: ["assist"], q: "雙手突然張開的不自主抽動，稱為？", options: ["尋乳反射", "莫羅氏反射(驚嚇反射)", "踏步反射", "抓握反射"], ans: 1 },
      { id: "nb_a11", target: ["assist"], q: "寶寶嚴重「腸絞痛」哭鬧，建議從什麼造型開始？", options: ["裸拍", "裹巾全包裹", "兩件式", "趴姿"], ans: 1 },
      { id: "nb_a12", target: ["assist"], q: "新生兒最佳室內拍攝溫度應控制在？", options: ["20-22度", "24-26度", "28-30度", "18度"], ans: 1 }
    ],
    fill: [
      { id: "nbf_s1", target: ["photo", "assist"], q: "2026年小詩琦的平均客單價目標為達到 ______ 萬元。", ans: "1.8" },
      { id: "nbf_s2", target: ["photo", "assist"], q: "一挑張數的目標設定為 ______ 張。", ans: "40" },
      { id: "nbf_s3", target: ["photo", "assist"], q: "標準流程的視覺變化目標需達 ______ 種。", ans: "11" },
      { id: "nbf_s4", target: ["photo", "assist"], q: "服務流程必須嚴格控管在 ______ 到 60 分鐘內完成。", ans: "50" },
      { id: "nbf_s5", target: ["photo", "assist"], q: "紫消間的標準消毒時間為 ______ 到 30 分鐘。", ans: "15" },
      { id: "nbf_s6", target: ["photo", "assist"], q: "團隊出勤時，攝影與安撫師應隨時保持良好的 ______ 交流，形成默契。", ans: "眼神" },
      { id: "nbf_p1", target: ["photo"], q: "直出濾圖標準，保留的有效照片比例低標為 ______%。", ans: "40" },
      { id: "nbf_p2", target: ["photo"], q: "團隊出機強制規定僅能使用攜帶的兩盞 ______ 持續燈。", ans: "LED" },
      { id: "nbf_p3", target: ["photo"], q: "攝影師出機唯一的鏡頭配置為焦段 ______ mm。", ans: "24-70" },
      { id: "nbf_p4", target: ["photo"], q: "設定自訂白平衡時，必須將「______」放置於受光處拍測試照。", ans: "小白袋" },
      { id: "nbf_p5", target: ["photo"], q: "相機的「相片風格」必須自定義為 ______。", ans: "SCK-06" },
      { id: "nbf_p6", target: ["photo"], q: "機身設定中必須開啟「 ______ 色調優先」以保留亮部細節。", ans: "高光" },
      { id: "nbf_a1", target: ["assist"], q: "臉上出現一顆顆白白如粉刺的疹子，稱為 ______。", ans: "粟粒疹" },
      { id: "nbf_a2", target: ["assist"], q: "出生易出現紅色斑點或白色膿皰的胎火，醫學上稱為 ______。", ans: "毒性紅斑" },
      { id: "nbf_a3", target: ["assist"], q: "鎖骨骨折穿脫衣物的口訣為：「先______患側，後脫患側」。", ans: "穿" },
      { id: "nbf_a4", target: ["assist"], q: "口腔內若有白色念珠菌感染，稱為 ______。", ans: "鵝口瘡" },
      { id: "nbf_a5", target: ["assist"], q: "新生兒最佳拍攝環境適溫為 ______ 到 26 度。", ans: "24" },
      { id: "nbf_a6", target: ["assist"], q: "安撫 5S 包含：包包巾、側身躺、白噪音、輕搖以及 ______。", ans: "吸吮" }
    ],
    short: [
      { id: "nbs_s1", target: ["photo", "assist"], q: "【業績目標】一挑張數與11種視覺變化有何關聯？", refAns: "標準流程產生11種視覺變化，若每個變化客戶挑4張(11x4=44張)，就能達成40張的一挑目標，進而達成業績。" },
      { id: "nbs_s2", target: ["photo", "assist"], q: "【團隊溝通】對擺姿有分歧時，最高準則為何？", refAns: "決策必須以「安撫師」的生理評估為主，貫徹「安全大於畫面」，攝影師需無條件配合。" },
      { id: "nbs_p1", target: ["photo"], q: "【曝光調整】若發現畫面亮度不足，SOP的調整優先順序？", refAns: "1.調高 ISO。2.調高 LED燈出力。3.開大光圈。4.放慢快門速度(不低於1/125s)。" },
      { id: "nbs_p2", target: ["photo"], q: "【直出標準】00 直出 (P) 檔案必須符合哪些標準？", refAns: "曝光亮暗差距小、白平衡無偏差、不需二次裁切、穿景狀況少。" },
      { id: "nbs_a1", target: ["assist"], q: "【安撫 5S】美國小兒科醫師提出的 5S 包含哪些？", refAns: "包包巾、側身躺、白噪音、輕輕搖擺、吸吮。" },
      { id: "nbs_a2", target: ["assist"], q: "【唇顎裂防護】道具與奶嘴的禁忌為何？", refAns: "嚴禁使用兔子相關道具。中重度顎裂易嗆咳，多數不建議使用奶嘴且嚴禁長時間吸吮。" }
    ],
    essay: [
      { id: "nbe_s1", target: ["photo", "assist"], q: "【時間管理】單一高難度造型超過5分鐘無效，該如何處置以保全流程？", refAns: "啟動果斷放棄機制，立刻切換回備用且高安全感的「全包裹」造型，以守住50-60分鐘的時間底線與保護寶寶情緒。" },
      { id: "nbe_s2", target: ["photo", "assist"], q: "【醫療情境溝通】拍攝無肛症寶寶時排泄袋微滲漏，團隊該如何提供情緒價值？", refAns: "安撫師溫水輕點清理；攝影師主動安撫：「媽媽不用緊張，這表示腸胃吸收很健康喔！安撫師會處理，我趁現在調光。」化解尷尬。" },
      { id: "nbe_p1", target: ["photo"], q: "【光源衝突】客戶強烈要求用落地窗自然光，該如何依SOP委婉說服？", refAns: "讚美光線很美，但說明自然光會隨雲層改變色溫讓膚色忽黃忽藍。引導客戶允許拉上窗簾打出專屬蘋果光以獲得最高質感。" },
      { id: "nbe_p2", target: ["photo"], q: "【白平衡災難】忘記用小白袋校準且混入黃光，會對修圖造成什麼災難？", refAns: "產生雙色溫污染，膚色一邊白一邊蠟黃，後期幾乎無法拉回，修圖成本暴增甚至變廢片。必須立刻重新自訂白平衡。" },
      { id: "nbe_a1", target: ["assist"], q: "【鎖骨骨折處置】寶寶鎖骨骨折（右側）且哭鬧，安撫與換裝SOP為何？", refAns: "啟動白噪音與全包裹。換裝嚴守「先穿右側、後脫右側」，放棄需要打開雙手或趴姿的動作，右手安全包覆胸前。" },
      { id: "nbe_a2", target: ["assist"], q: "【白噪音衛教】阿公阻止開白噪音怕吵壞耳朵，請運用醫學知識溫和衛教。", refAns: "「阿公您很疼孫子！這是模擬媽媽肚子羊水聲給寶寶安全感。音量嚴格控制60分貝並保持距離，絕對安全，我們試一分鐘好嗎？」" }
    ]
  },

  // 🤰 2. 孕寫真題庫
  maternity: {
    mcq: [
      // --- 品牌與SOP (共用) 10題 ---
      { id: "mat_s1", target: ["photo", "assist"], q: "辰妍國際的核心定位為何？", options: ["婚禮服務", "家庭生活資源整合", "個人寫真", "攝影器材銷售"], ans: 1 },
      { id: "mat_s2", target: ["photo", "assist"], q: "品牌服務版圖融合了親子、毛孩及哪一個族群？", options: ["青少年", "嬰幼兒", "樂齡層", "企業客戶"], ans: 2 },
      { id: "mat_s3", target: ["photo", "assist"], q: "辰妍國際的企業使命是什麼？", options: ["永不止步的引領創新", "成為最大連鎖影棚", "創造最高營收", "提供最便宜價格"], ans: 0 },
      { id: "mat_s4", target: ["photo", "assist"], q: "願景中，「行動傳遞」是透過專業服務傳遞什麼？", options: ["專業技術", "陪伴、信任與愛", "高效率", "創意"], ans: 1 },
      { id: "mat_s5", target: ["photo", "assist"], q: "具體目標中，邀約成功率的目標為？", options: ["50%", "60%", "70%", "80%"], ans: 2 },
      { id: "mat_s6", target: ["photo", "assist"], q: "標準服務流程要求為？", options: ["2服裝1造型", "3服裝2造型", "4服裝3造型", "1服裝1造型"], ans: 1 },
      { id: "mat_s7", target: ["photo", "assist"], q: "拍攝流程的標準場景數為？", options: ["3個", "5個", "7個", "9個"], ans: 2 },
      { id: "mat_s8", target: ["photo", "assist"], q: "一挑目標張數為？", options: ["30張", "40張", "50張", "60張"], ans: 2 },
      { id: "mat_s9", target: ["photo", "assist"], q: "拍攝流程中的隊形變化標準為？", options: ["1個", "2個", "3個", "4個"], ans: 1 },
      { id: "mat_s10", target: ["photo", "assist"], q: "若要達成門市兩萬方案，建議拍攝流程的變化數應超過？", options: ["30", "42", "51", "60"], ans: 2 },
      // --- 攝影專屬 12題 ---
      { id: "mat_p1", target: ["photo"], q: "關於「安全快門」與鏡頭焦段的關係，下列何者正確？", options: ["焦距越長手震越低", "要求快門速度應高於 1/125 秒", "廣角安全快門比望遠高", "與焦段無關"], ans: 1 },
      { id: "mat_p2", target: ["photo"], q: "拍攝全身比例使用 35mm 焦段時，為何鏡頭要與肚臍平行？", options: ["長腿效果", "避免仰角變形", "確保主體比例正確減少廣角失真", "捕捉腳部"], ans: 2 },
      { id: "mat_p3", target: ["photo"], q: "嚴禁使用小於 35mm 超廣角鏡頭近拍孕婦的原因是？", options: ["景深太淺", "會導致畫面邊角變形，使孕婦顯得比實際更胖", "快門變慢", "無法對焦"], ans: 1 },
      { id: "mat_p4", target: ["photo"], q: "低光環境為維持高快門速度，應採取什麼權衡策略？", options: ["改用慢快門", "犧牲畫質拉高ISO確保動作凍結", "增加閃燈保持ISO100", "減少光圈"], ans: 1 },
      { id: "mat_p5", target: ["photo"], q: "若客戶穿「蛋糕裙」孕肚不明顯，正確處置為？", options: ["換禮服", "強拉裙擺", "引導客戶用手壓裙子顯現肚型", "後製修圖"], ans: 2 },
      { id: "mat_p6", target: ["photo"], q: "關於「場景變化」，若場景包含「L角」，定義為何？", options: ["轉換視角算兩個", "從嚴定義，拍到一點L角仍算同一個", "換位置算兩個", "攝影師主觀判斷"], ans: 1 },
      { id: "mat_p7", target: ["photo"], q: "連續六張以上畫面，人形與光線未變動，應定義為？", options: ["多個場景", "一個場景", "算入姿勢計分", "無效畫面"], ans: 1 },
      { id: "mat_p8", target: ["photo"], q: "Evoto修圖轉存，若未正確建立子文件夾會？", options: ["畫質差", "無法上傳", "違反SOP導致歸檔混亂", "軟體停止"], ans: 2 },
      { id: "mat_p9", target: ["photo"], q: "黑白照片須留什麼？", options: ["修圖彩色照", "原始彩色照片", "不需要留", "底片"], ans: 1 },
      { id: "mat_p10", target: ["photo"], q: "攝影師確認記憶卡存儲位置是否為？", options: ["單一硬碟", "記錄至多個媒體", "雲端", "隨身碟"], ans: 1 },
      { id: "mat_p11", target: ["photo"], q: "關於魚尾禮服，為何不建議操作「抬腿躺姿」？", refAns: "受限於魚尾包覆", options: ["太性感", "腿部布料受限，強行抬腿會破壞禮服線條甚至損壞", "會顯胖", "光線難打"], ans: 1 },
      { id: "mat_p12", target: ["photo"], q: "拍攝當下發現高光過曝，應優先？", options: ["調亮螢幕", "縮光圈或加快快門", "提高ISO", "請模特兒閉眼"], ans: 1 },
      // --- 引導師專屬 12題 ---
      { id: "mat_a1", target: ["assist"], q: "客戶選擇「高領禮服」為何建議搭配「盤髮」？", options: ["顯奢華", "露出脖子線條避免視覺臃腫", "傳統習俗", "修飾手部"], ans: 1 },
      { id: "mat_a2", target: ["assist"], q: "造型師進行拍攝前電話聯繫的目的為何？", options: ["詢問午餐", "確認拍攝流程細節", "推銷", "隨便聊聊"], ans: 1 },
      { id: "mat_a3", target: ["assist"], q: "若客戶遲到超過多少分鐘將自動取消預約？", options: ["10分鐘", "15分鐘", "20分鐘", "30分鐘"], ans: 1 },
      { id: "mat_a4", target: ["assist"], q: "拍攝當日，測量體溫的順序為何？", options: ["男生先", "女生先", "大人至孩子", "隨機"], ans: 2 },
      { id: "mat_a5", target: ["assist"], q: "媽媽梳化時間約需多久？", options: ["30分鐘", "45分鐘", "75分鐘", "120分鐘"], ans: 2 },
      { id: "mat_a6", target: ["assist"], q: "關於「裸身拍攝」，下列何者正確？", options: ["隨時可拍", "需準備罩衫並維護隱私", "不需要溝通", "公開區域拍"], ans: 1 },
      { id: "mat_a7", target: ["assist"], q: "拍攝當日若遇到下雨，同仁應如何服務？", options: ["請客戶自理", "幫忙打開雨具或撐傘", "店內等", "改期"], ans: 1 },
      { id: "mat_a8", target: ["assist"], q: "媽媽拍攝中感到身體不適，應優先採取何種行動？", options: ["繼續拍攝", "請媽媽休息或暫停拍攝", "說服沒事", "忍耐"], ans: 1 },
      { id: "mat_a9", target: ["assist"], q: "臨時增加拍攝人數超過5位，每人加收多少費用？", options: ["500元", "1000元", "2000元", "不收費"], ans: 1 },
      { id: "mat_a10", target: ["assist"], q: "客戶詢問「為何要穿隔離衣」？", options: ["公司規定", "好看", "避免交叉感染", "防弄髒"], ans: 2 },
      { id: "mat_a11", target: ["assist"], q: "關於未佩戴口罩的客戶？", options: ["請離開", "櫃檯提供新口罩並提醒", "不管他", "拒拍"], ans: 1 },
      { id: "mat_a12", target: ["assist"], q: "客戶詢問「你們有外接嗎」？", options: ["有", "無，駐店造型師無外接", "看情況", "代問"], ans: 1 }
    ],
    fill: [
      { id: "matf_s1", target: ["photo", "assist"], q: "辰妍國際致力於成為連結家庭、品牌與社群的 ________ 平台。", ans: "中樞" },
      { id: "matf_s2", target: ["photo", "assist"], q: "企業使命是 ________ 的引領創新。", ans: "永不止步" },
      { id: "matf_s3", target: ["photo", "assist"], q: "拍攝流程目標：60% 是指 ________ 場景、2隊形、3姿勢。", ans: "7" },
      { id: "matf_s4", target: ["photo", "assist"], q: "服務流程目標：80% 是指 ________ 服裝、2造型。", ans: "3" },
      { id: "matf_s5", target: ["photo", "assist"], q: "一挑張數的一半等於 ________ 張數。", ans: "結案" },
      { id: "matf_s6", target: ["photo", "assist"], q: "邀約成功率是指完成 ________ 後的成功數字。", ans: "填寫問卷" },
      { id: "matf_p1", target: ["photo"], q: "ISO 產生的「電子雜訊」會導致照片出現彩色污點，稱之為 ________。", ans: "噪點" },
      { id: "matf_p2", target: ["photo"], q: "依照技術 SOP，全身拍攝角度應優先選用 ________ mm 焦段。", ans: "35" },
      { id: "matf_p3", target: ["photo"], q: "兩萬方案易達成的條件是流程變化數大於 ________。", ans: "51" },
      { id: "matf_p4", target: ["photo"], q: "失焦照片需 ________ (除非刻意且經客人同意)。", ans: "刪除" },
      { id: "matf_p5", target: ["photo"], q: "檔案上傳後，ERP應填入 Google Drive ________ 連結。", ans: "雲端交件區" },
      { id: "matf_p6", target: ["photo"], q: "需要極淺景深時，應將光圈設定為 ________。", ans: "大" },
      { id: "matf_a1", target: ["assist"], q: "嬰兒推車應放在大廳靠邊，並將 ________ 固定。", ans: "煞車" },
      { id: "matf_a2", target: ["assist"], q: "媽媽梳化時應提供保護標配，披上 ________，後續放披肩。", ans: "毛巾" },
      { id: "matf_a3", target: ["assist"], q: "前一月拍攝提醒，若客戶更改檔期需協助 ________。", ans: "調移" },
      { id: "matf_a4", target: ["assist"], q: "遇到拍攝延遲，為確保品質應依客戶的 ________ 調整場景。", ans: "喜好" },
      { id: "matf_a5", target: ["assist"], q: "拍攝裸身若有監視器，門口需放 ________。", ans: "提醒牌" },
      { id: "matf_a6", target: ["assist"], q: "拍攝前除毛的建議時間是 ________。", ans: "前一晚" }
    ],
    short: [
      { id: "mats_s1", target: ["photo", "assist"], q: "請說明一挑張數與技術團隊影像品質的關係。", refAns: "影像品質越高、情感捕捉越到位，畫面越豐富，客戶尚未消費前願意留下的照片數就越多，呈高度正相關。" },
      { id: "mats_s2", target: ["photo", "assist"], q: "為何標準拍攝要設定 3服裝2造型？", refAns: "為了確保畫面有足夠的變化與豐富度，提供門市充足的銷售籌碼，並給予客戶完整的孕期風格紀錄。" },
      { id: "mats_p1", target: ["photo"], q: "簡述「大 V 領」與「小 V 領」禮服修飾差異？", refAns: "大V領大幅拉長頸部線條，修飾臉型身型最顯著；小V領修飾效果適中，是最不挑人的安全選擇。" },
      { id: "mats_p2", target: ["photo"], q: "魚尾禮服為何不建議「抬腿躺姿」？", refAns: "因魚尾禮服下擺包覆性強，強行抬腿會破壞禮服優雅線條，甚至導致布料損壞。" },
      { id: "mats_a1", target: ["assist"], q: "當客戶問「一定都要拍這麼多套嗎？」該如何回應？", refAns: "委婉告知3套服裝能確保畫面豐富度。若體力無法負荷，隨時可為您調整休息時間，一切以身體狀況優先。" },
      { id: "mats_a2", target: ["assist"], q: "列舉拍攝前電話邀約的三個重要步驟。", refAns: "1.確認成員資訊與作息。2.提醒服裝及生理用品準備。3.確認拍攝流程細節。" }
    ],
    essay: [
      { id: "mate_s1", target: ["photo", "assist"], q: "為何一挑張數能直接影響門市銷售方案達成？", refAns: "高單價方案含較多組數。一挑張數（有效基數）不足，客戶挑片很快刪到基本組，門市便無籌碼銷售加挑或升級，因此高一挑是業績關鍵武器。" },
      { id: "mate_s2", target: ["photo", "assist"], q: "面對客戶執意刪減標準拍攝流程，該如何溝通？", refAns: "先同理孕婦體力，再以專業角度說明標準流程是為了確保影像品質與豐富的回憶，承諾會高效拍攝並隨時安排休息，以減輕其壓力。" },
      { id: "mate_p1", target: ["photo"], q: "強光下修圖發現暗部細節丟失，拍攝當下可能出什麼問題？", refAns: "為了壓高光而快門太快或ISO太低。應運用反光板/閃燈為暗部補光降低光比，並開啟機身「高光色調優先」保留細節，確保符合直出標準。" },
      { id: "mate_p2", target: ["photo"], q: "場景L角從嚴定義對「業績目標」的策略意義為何？", refAns: "逼迫攝影師不斷發掘真實的新場景，避免在同一角落灌水。高質量的真實變化能大幅提升畫面豐富度，進而提高客戶的一挑留片率與消費意願。" },
      { id: "mate_a1", target: ["assist"], q: "面對客戶詢問「你們有外接嗎？」，為何強調駐店服務？", refAns: "駐店能確保服務品質穩定與專業，團隊長期默契精準掌握SOP；且讓客戶感受實體門市的衛生安全保障，建立更高信任感。" },
      { id: "mate_a2", target: ["assist"], q: "臨時增加人數時，話術除了告知費用還需具備什麼？", refAns: "需具備同理心與專業度。說明加收費用是為了確保增加人數後，每位家庭成員在燈光、站位及畫面品質上，都能獲得攝影與引導團隊妥善的專業照顧。" }
    ]
  },

  // 🎈 3. 小童題庫
  toddler: {
    mcq: [
      // --- 品牌與SOP (共用) 10題 ---
      { id: "tod_s1", target: ["photo", "assist"], q: "醫學防窒息定量標準中，禁止 0-3 歲幼兒接觸的物件直徑小於：", options: ["1公分", "2公分", "3.17公分", "5公分"], ans: 2 },
      { id: "tod_s2", target: ["photo", "assist"], q: "拍攝環境建議室溫維持在：", options: ["20-22度", "24-26度", "28-30度", "18度"], ans: 1 },
      { id: "tod_s3", target: ["photo", "assist"], q: "若寶寶出現噴射狀嘔吐，應觀察神經學症狀的時間為：", options: ["1-2小時", "12-24小時", "24-48小時", "72小時"], ans: 2 },
      { id: "tod_s4", target: ["photo", "assist"], q: "最佳拍攝時機通常是寶寶：", options: ["剛睡醒且吃飽", "想睡覺時", "哭鬧時", "無聊時"], ans: 0 },
      { id: "tod_s5", target: ["photo", "assist"], q: "拍攝過程中，每個情境建議不超過：", options: ["5分鐘", "20分鐘", "1小時", "半天"], ans: 1 },
      { id: "tod_s6", target: ["photo", "assist"], q: "為了防止「嬰兒搖晃症候群」，嚴禁：", options: ["播放音樂", "拋接遊戲", "輕聲說話", "拍嗝"], ans: 1 },
      { id: "tod_s7", target: ["photo", "assist"], q: "當孩子表現出不耐煩時，團隊應：", options: ["強迫", "提供休息時間", "大罵", "關燈"], ans: 1 },
      { id: "tod_s8", target: ["photo", "assist"], q: "關於食物引逗的規定是：", options: ["公司提供", "客戶自備", "嚴禁飲食", "隨意餵食"], ans: 1 },
      { id: "tod_s9", target: ["photo", "assist"], q: "寶寶跌倒時大人應：", options: ["大聲驚叫", "不可有過大情緒表現", "責怪地板", "取消拍攝"], ans: 1 },
      { id: "tod_s10", target: ["photo", "assist"], q: "若阿公阿嬤在場拍完合照建議離開，是為了避免寶寶：", options: ["過度興奮", "睡著", "肚子餓", "無聊"], ans: 0 },
      // --- 攝影專屬 12題 ---
      { id: "tod_p1", target: ["photo"], q: "拍攝奔跑動態小童時，對焦模式應設定為：", options: ["AF-S 單次", "AF-C 連續伺服", "MF 手動", "自動"], ans: 1 },
      { id: "tod_p2", target: ["photo"], q: "為凍結小童奔跑瞬間，快門速度建議至少：", options: ["1/60s", "1/125s", "1/500s", "1/10s"], ans: 2 },
      { id: "tod_p3", target: ["photo"], q: "拍攝小童最能捕捉自然情感的視角為：", options: ["俯拍", "仰拍", "與小童眼睛平視", "上帝視角"], ans: 2 },
      { id: "tod_p4", target: ["photo"], q: "面對不受控到處跑的小童，構圖最安全的策略是：", options: ["使用特寫盲拍", "使用廣角帶景，預留裁切空間", "放棄拍攝", "強迫站好"], ans: 1 },
      { id: "tod_p5", target: ["photo"], q: "關於室內拍攝幼兒的閃光燈使用，何者正確？", options: ["盡量直打眼睛", "嚴禁直打，必須使用跳燈或柔光", "全程用內建閃燈", "不用燈"], ans: 1 },
      { id: "tod_p6", target: ["photo"], q: "為避免小童移動時脫焦，光圈設定建議為何？", options: ["f/1.2", "f/1.4", "適度縮至 f/4 或 f/5.6", "f/22"], ans: 2 },
      { id: "tod_p7", target: ["photo"], q: "追視攝影(Panning)技巧主要用來展現什麼？", options: ["靜止感", "主體清晰但背景具有強烈動態速度感", "淺景深", "色溫"], ans: 1 },
      { id: "tod_p8", target: ["photo"], q: "「上帝視角」的執行方式是？", options: ["躺在地上拍", "從正上方往下拍攝", "水平拍攝", "從背面拍"], ans: 1 },
      { id: "tod_p9", target: ["photo"], q: "若小童動作極快，機身應切換至什麼驅動模式？", options: ["單張拍攝", "2秒定時", "高速連拍", "靜音單張"], ans: 2 },
      { id: "tod_p10", target: ["photo"], q: "無窗光全室內環境，相機白平衡應？", options: ["自動", "自訂白平衡", "陰天模式", "螢光燈"], ans: 1 },
      { id: "tod_p11", target: ["photo"], q: "若要捕捉小童吹泡泡的夢幻瞬間，應運用什麼光線？", options: ["順光", "逆光或側逆光打亮泡泡", "頂光", "關燈"], ans: 1 },
      { id: "tod_p12", target: ["photo"], q: "引導師在前方吸引時，攝影師的鏡位應？", options: ["躲在引導師正後方或視線交會處", "站在旁邊", "站在背後", "隨意走動"], ans: 0 },
      // --- 引導師專屬 12題 ---
      { id: "tod_a1", target: ["assist"], q: "引導師的核心定位是寶寶的：", options: ["老師", "超級玩具", "保母", "攝影助理"], ans: 1 },
      { id: "tod_a2", target: ["assist"], q: "引導師應對「怕生型」寶寶的首要策略是：", options: ["熱情擁抱", "先拍全家福讓家長陪伴", "強行抱走", "給予糖果"], ans: 1 },
      { id: "tod_a3", target: ["assist"], q: "4-5個月趴姿穩定的標準是抬頭：", options: ["45度", "90度", "30度", "15度"], ans: 1 },
      { id: "tod_a4", target: ["assist"], q: "6-7個月寶寶的主要坐姿發展為：", options: ["獨立坐", "三角撐坐", "跪坐", "站立"], ans: 1 },
      { id: "tod_a5", target: ["assist"], q: "8-10個月最關鍵的發展特點是：", options: ["會說話", "獨立坐穩", "會跑", "認字"], ans: 1 },
      { id: "tod_a6", target: ["assist"], q: "面對 13-18 個月分離焦慮高峰，家長應：", options: ["直接跑掉", "原地靜止石化", "一直抱著", "大聲叫喚"], ans: 1 },
      { id: "tod_a7", target: ["assist"], q: "當 2 歲寶寶說「不要」時，最好的做法是：", options: ["嚴厲指責", "給予選擇權", "強制執行", "放棄拍攝"], ans: 1 },
      { id: "tod_a8", target: ["assist"], q: "面對被打斷而爆哭的 3 歲寶寶，應採取：", options: ["123木頭人", "轉換情緒法", "說笑話", "送玩具"], ans: 1 },
      { id: "tod_a9", target: ["assist"], q: "10-12歲兒童引導師應扮演什麼角色？", options: ["遊戲導演", "遊戲大師", "創意協作者", "嚴格家教"], ans: 2 },
      { id: "tod_a10", target: ["assist"], q: "移動 2-3 個月寶寶時最重要的是保護：", options: ["腳趾", "手掌", "頭頸部", "腰部"], ans: 2 },
      { id: "tod_a11", target: ["assist"], q: "關於幫寶椅的使用建議為：", options: ["長時間坐姿", "睡覺用", "極短暫道具", "取代趴姿"], ans: 2 },
      { id: "tod_a12", target: ["assist"], q: "寶寶懂媽媽不見會再回來，是因為發展了：", options: ["視力", "聽力", "物體恆存", "跑步"], ans: 2 }
    ],
    fill: [
      { id: "todf_s1", target: ["photo", "assist"], q: "直徑小於 ________ 公分的物件，絕對禁止 0-3 歲幼兒接觸。", ans: "3.17" },
      { id: "todf_s2", target: ["photo", "assist"], q: "拍攝環境建議溫度在 ________ 度左右。", ans: "24-26" },
      { id: "todf_s3", target: ["photo", "assist"], q: "神經學症狀觀察期為 ________ 小時。", ans: "24-48" },
      { id: "todf_s4", target: ["photo", "assist"], q: "為了避免等待，把孩子抱入場景前，引導與攝影都應 ________。", ans: "準備完成" },
      { id: "todf_s5", target: ["photo", "assist"], q: "每個拍攝情境建議不超過 ________ 分鐘以保新鮮感。", ans: "20" },
      { id: "todf_s6", target: ["photo", "assist"], q: "寶寶跌倒時，大人不可有過大 ________ 表現以免嚇到孩子。", ans: "情緒" },
      { id: "todf_p1", target: ["photo"], q: "拍攝奔跑動態，對焦模式應設為 AF-________ (連續伺服)。", ans: "C" },
      { id: "todf_p2", target: ["photo"], q: "凍結小童奔跑動作，快門至少需 ________ 秒以上。", ans: "1/500" },
      { id: "todf_p3", target: ["photo"], q: "室內嬰幼兒閃光燈嚴禁直打，必須使用 ________ 燈。", ans: "跳" },
      { id: "todf_p4", target: ["photo"], q: "為避免脫焦，光圈不宜全開，建議適度縮至 f/________ 左右。", ans: "4" },
      { id: "todf_p5", target: ["photo"], q: "拍攝小童最能捕捉自然情感的視角是與其眼睛 ________。", ans: "平視" },
      { id: "todf_p6", target: ["photo"], q: "動作極快時，應開啟相機的 ________ 模式捕捉瞬間。", ans: "高速連拍" },
      { id: "todf_a1", target: ["assist"], q: "抱起或移動寶寶時，必須時刻穩固托住寶寶的 ________。", ans: "頭部和頸部" },
      { id: "todf_a2", target: ["assist"], q: "6-7個月進入「________ 期」，對陌生人會害羞哭鬧。", ans: "認生" },
      { id: "todf_a3", target: ["assist"], q: "撤離家長時可用「________」技巧，用玩具鎖定視線替換位置。", ans: "狸貓換太子" },
      { id: "todf_a4", target: ["assist"], q: "社交發展從獨自玩進階到「________ 遊戲」。", ans: "平行" },
      { id: "todf_a5", target: ["assist"], q: "4-6歲段引導師需扮演充滿活力的「________」。", ans: "遊戲導演" },
      { id: "todf_a6", target: ["assist"], q: "對 7-12 歲兒童，聲音引導應從音效轉向分享 ________。", ans: "內容" }
    ],
    short: [
      { id: "tods_s1", target: ["photo", "assist"], q: "為什麼 10-12 歲兒童需要被平等對待？", refAns: "因其自我意識迅速增強，希望主導創作過程並獲得尊重感，平等對待能減少尷尬。" },
      { id: "tods_s2", target: ["photo", "assist"], q: "當寶寶過度興奮不受控時，團隊應如何調整心態？", refAns: "將不受控定義為充滿活力。任務不是強行控制，而是跟上他，提供奔跑目標滿足動能並抓拍。" },
      { id: "tods_p1", target: ["photo"], q: "拍攝小童動態時，為何建議稍微縮小光圈(如f/4)而非全開？", refAns: "小童移動快速且不可測，全開光圈景深過淺極易脫焦。適度縮光圈能增加景深範圍，大幅提高照片清晰成功率。" },
      { id: "tods_p2", target: ["photo"], q: "什麼是「上帝視角」構圖？", refAns: "攝影師由上往下俯視拍攝，利用地板或床面作為背景，創造出不同於日常平視的趣味性與藝術感。" },
      { id: "tods_a1", target: ["assist"], q: "針對「怕生型」寶寶，拍攝初期的策略為何？", refAns: "不急著引導寶寶笑，先拍全家福讓家長在場景內與寶寶玩，待熟悉後再請家長撤離至視線範圍。" },
      { id: "tods_a2", target: ["assist"], q: "什麼是「狸貓換太子」？", refAns: "引導師用玩具完全鎖定寶寶視線，主動切入原本照顧者的空隙，使照顧者能靜止撤離不被發現。" }
    ],
    essay: [
      { id: "tode_s1", target: ["photo", "assist"], q: "試分析「先玩後拍」在 3 歲階段的最佳時機點與意義？", refAns: "唯有在完全放鬆投入遊戲後，孩子展現的真實情緒才具感染力。若急於拍攝，會產生無聊的商業假笑或引起反抗。" },
      { id: "tode_s2", target: ["photo", "assist"], q: "論述「控制」而非「強制」在應對 2 歲叛逆期的重要性。", refAns: "直接制止會引發更大的反彈，利用誇張轉移或升級玩法，能讓寶寶在不自覺中回歸引導軌道，給予選擇權是最好的化解方式。" },
      { id: "tode_p1", target: ["photo"], q: "面對不受控滿場跑的 2 歲童，攝影師在對焦與構圖上應制定什麼綜合策略？", refAns: "對焦策略：開啟 AF-C 連續對焦與高速連拍，快門拉高至1/500s以上。構圖策略：切換廣角鏡頭，改採「帶景構圖」捕捉動態感，保留後期裁切空間，切忌死守特寫導致畫面頻頻爆框或脫焦。" },
      { id: "tode_p2", target: ["photo"], q: "為何室內拍攝嬰幼兒嚴禁閃燈直打？請論述安全打光與補光技巧。", refAns: "直打會對發育中的幼兒視網膜造成強烈刺激與潛在傷害。必須運用「跳燈」將光線打向天花板或白牆進行漫射，或加上柔光罩。這樣不僅安全，光線也更為均勻柔和，能拍出高質感的膚質。" },
      { id: "tode_a1", target: ["assist"], q: "請論述引導師如何落實「成為寶寶的超級玩具」這一核心理念？", refAns: "引導師需拋棄偶像包袱，不顧形象地透過遊戲與引逗帶出自然笑容。這需要情緒穩定、耐心、敏銳觀察寶寶信號，並與攝影師緊密配合，將拍攝過程轉化為真心陪伴與玩樂。" },
      { id: "tode_a2", target: ["assist"], q: "試分析「狸貓換太子」在分離焦慮高峰期的必要性與操作細節。", refAns: "13-18個月對照顧者移動極其敏感，直接離開會引發大哭。操作細節為：拿出高能量玩具發聲，確保寶寶視線死死鎖定玩具，引導師順勢切入擋住家長，家長再靜悄悄地撤出畫面。" }
    ]
  }
};

const MANAGER_PIN = "8888"; // 🔒 閱卷解鎖防呆密碼

// ==========================================
// 🛠️ 核心系統樣式
// ==========================================
const STYLES = `
  * { box-sizing: border-box; margin: 0; padding: 0; font-family: "Helvetica Neue", Helvetica, Arial, sans-serif; }
  body, html { background-color: #080808; color: #fff; line-height: 1.6; }
  .container { max-width: 900px; margin: 0 auto; padding: 40px 20px; }
  
  .brand-logo-text { font-family: "Montserrat", sans-serif; font-weight: 700; font-size: 2.8rem; letter-spacing: 5px; color: #d4af37; text-align: center; }
  .brand-subtitle { font-size: 0.9rem; font-weight: 600; letter-spacing: 2px; color: #888; text-align: center; margin-bottom: 40px; }
  
  .card { background: #121212; border: 1px solid #222; border-radius: 8px; padding: 30px; box-shadow: 0 10px 30px rgba(0,0,0,0.8); margin-bottom: 20px; }
  .input-field { width: 100%; padding: 15px; background: #000; border: 1px solid #333; color: #fff; border-radius: 4px; font-size: 1rem; margin-bottom: 20px; outline: none; }
  .input-field:focus { border-color: #d4af37; }
  
  .role-selector { display: flex; gap: 15px; margin-bottom: 25px; flex-wrap: wrap; }
  .role-label { flex: 1; min-width: 120px; padding: 15px; text-align: center; border: 1px solid #333; border-radius: 6px; cursor: pointer; transition: 0.2s; font-weight: bold; background: #0a0a0a; color: #888; }
  .role-label.active { border-color: #d4af37; background: rgba(212,175,55,0.1); color: #d4af37; }
  .role-label input { display: none; }

  .btn { width: 100%; padding: 15px; background: #d4af37; color: #000; border: none; border-radius: 4px; font-weight: bold; cursor: pointer; font-size: 1.1rem; transition: 0.2s; }
  .btn:hover { background: #f1c40f; }
  .btn.outline { background: transparent; border: 1px solid #d4af37; color: #d4af37; }
  
  .section-title { color: #d4af37; border-bottom: 1px solid #333; padding-bottom: 10px; margin: 30px 0 20px 0; font-size: 1.3rem; }
  .question-block { margin-bottom: 25px; padding: 20px; background: #0a0a0a; border-left: 3px solid #333; border-radius: 0 6px 6px 0; }
  .question-text { font-size: 1.05rem; margin-bottom: 15px; font-weight: bold; }
  
  .radio-group { display: flex; flex-direction: column; gap: 10px; }
  .radio-label { display: flex; align-items: center; gap: 10px; cursor: pointer; padding: 10px; border: 1px solid #222; border-radius: 4px; transition: 0.2s; }
  .radio-label:hover { background: #1a1a1a; }
  input[type="radio"] { accent-color: #d4af37; transform: scale(1.2); }
  
  .textarea-field { width: 100%; height: 100px; background: #000; border: 1px solid #333; color: #fff; padding: 15px; border-radius: 4px; resize: vertical; outline: none; font-size: 0.95rem; }
  .textarea-field:focus { border-color: #d4af37; }

  .score-display { text-align: center; margin: 30px 0; padding: 30px; border: 2px dashed #d4af37; border-radius: 8px; background: rgba(212,175,55,0.05); }
  .score-number { font-size: 4rem; color: #d4af37; font-weight: bold; line-height: 1; }
  
  .result-correct { border-left-color: #4CAF50; }
  .result-wrong { border-left-color: #f44336; }
  .ans-badge { display: inline-block; padding: 4px 10px; border-radius: 4px; font-size: 0.85rem; font-weight: bold; margin-top: 10px; }
  .bg-green { background: rgba(76,175,80,0.2); color: #4CAF50; border: 1px solid #4CAF50; }
  .bg-red { background: rgba(244,67,54,0.2); color: #f44336; border: 1px solid #f44336; }
  .bg-gold { background: rgba(212,175,55,0.1); color: #d4af37; border: 1px solid #d4af37; padding: 15px; display: block; margin-top: 15px; font-weight: normal; border-radius: 4px;}
  
  .grading-box { margin-top: 15px; padding: 15px; background: #111; border: 1px solid #333; border-radius: 6px; display: flex; align-items: center; justify-content: space-between;}
  .grading-input { width: 80px; padding: 8px; background: #000; border: 1px solid #d4af37; color: #d4af37; font-size: 1.1rem; font-weight: bold; text-align: center; border-radius: 4px; outline: none;}

  @media print {
    body, html { background: #fff !important; color: #000 !important; }
    .container { padding: 0 !important; max-width: 100% !important; }
    .card { border: none !important; box-shadow: none !important; padding: 0 !important; }
    .no-print { display: none !important; }
    .question-block { border-left-color: #ccc !important; background: #fff !important; margin-bottom: 20px !important; page-break-inside: avoid; border-bottom: 1px solid #eee; }
    .section-title { color: #000 !important; border-bottom-color: #000 !important; }
    .score-display { border-color: #000 !important; background: none !important; padding: 15px !important; }
    .score-number { color: #000 !important; }
    .bg-green { color: #000 !important; border-color: #000 !important; }
    .bg-red { color: #000 !important; border-color: #000 !important; text-decoration: line-through; }
    .bg-gold { color: #000 !important; border-color: #000 !important; }
    .grading-box { background: #f9f9f9 !important; border-color: #ddd !important; }
    .grading-input { border: none !important; color: #000 !important; background: transparent !important; }
    .brand-logo-text { color: #000 !important; }
  }
`;

const shuffleAndPick = (array: any[], count: number) => {
  if (!array || array.length === 0) return [];
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, Math.min(count, array.length));
};

export default function App() {
  type Stage = "login" | "exam" | "grading_gate" | "grading" | "result";
  const [stage, setStage] = useState<Stage>("login");
  
  const [examCategory, setExamCategory] = useState<"newborn" | "maternity" | "toddler">("newborn");
  const [userRole, setUserRole] = useState<"photo" | "assist">("photo");
  
  const [userName, setUserName] = useState("");
  const [paper, setPaper] = useState({ mcq: [] as any[], fill: [] as any[], short: [] as any[], essay: [] as any[] });
  const [answers, setAnswers] = useState<Record<string, any>>({});
  
  const [objectiveScore, setObjectiveScore] = useState(0);
  const [managerScores, setManagerScores] = useState<Record<string, number>>({});
  const [pinInput, setPinInput] = useState("");

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (stage !== "login" && stage !== "result") {
        e.preventDefault(); e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => window.removeEventListener("beforeunload", handleBeforeUnload);
  }, [stage]);

  const getCategoryName = () => {
    if (examCategory === "newborn") return "新生兒";
    if (examCategory === "maternity") return "孕寫真";
    return "小童";
  };

  const getAssistRoleName = () => {
    if (examCategory === "newborn") return "🍼 安撫師";
    if (examCategory === "maternity") return "🤰 引導師";
    return "🎈 引導造型師";
  };

  const roleName = userRole === "photo" ? "攝影師" : getAssistRoleName().replace(/[^a-zA-Z\u4e00-\u9fa5]/g, '').trim();

  const handleStartExam = () => {
    if (!userName.trim()) { alert("請輸入受測者姓名！"); return; }
    
    const currentBank = QUESTION_BANK[examCategory];
    
    // 👑 嚴格分流：攝影抽[photo]與共用題，安撫引導抽[assist]與共用題
    const getAvailableQuestions = (pool: any[]) => {
      if(!pool) return []; 
      return pool.filter(q => userRole === "photo" ? q.target.includes("photo") : q.target.includes("assist"));
    };
    
    const mcqPool = getAvailableQuestions(currentBank.mcq);
    const fillPool = getAvailableQuestions(currentBank.fill);
    const shortPool = getAvailableQuestions(currentBank.short);
    const essayPool = getAvailableQuestions(currentBank.essay);

    // 🏆 精準抽出 20選 / 10填 / 3問 / 3申
    setPaper({
      mcq: shuffleAndPick(mcqPool, 20),
      fill: shuffleAndPick(fillPool, 10),
      short: shuffleAndPick(shortPool, 3),
      essay: shuffleAndPick(essayPool, 3)
    });
    
    setStage("exam");
    window.scrollTo(0, 0);
  };

  const handleAnswerChange = (qId: string, val: any) => { setAnswers(prev => ({ ...prev, [qId]: val })); };
  const handleManagerScoreChange = (qId: string, scoreStr: string) => { setManagerScores(prev => ({ ...prev, [qId]: parseInt(scoreStr, 10) || 0 })); };

  const handleSubmitExam = () => {
    const confirmSubmit = window.confirm("確認交卷？請於交卷後將設備交給主管進行評分。");
    if (!confirmSubmit) return;

    let score = 0;
    paper.mcq.forEach(q => { if (answers[q.id] === q.ans) score += 3; });
    paper.fill.forEach(q => {
      const userAns = (answers[q.id] || "").toString().replace(/\s+/g, '').toLowerCase();
      const refAns = q.ans.toString().replace(/\s+/g, '').toLowerCase();
      if (userAns === refAns) score += 4;
    });

    setObjectiveScore(score);
    setStage("grading_gate");
    window.scrollTo(0, 0);
  };

  const handleUnlockGrading = () => {
    if (pinInput === MANAGER_PIN) { setStage("grading"); window.scrollTo(0, 0); } 
    else { alert("閱卷密碼錯誤，請洽主管！"); }
  };

  const handleSubmitGrading = () => {
    if (window.confirm("確認完成評分？系統將自動結算總成績並進入匯出畫面。")) {
      setStage("result"); window.scrollTo(0, 0);
    }
  };

  const subjectiveTotal = Object.values(managerScores).reduce((a, b) => a + b, 0);
  const finalScore = objectiveScore + subjectiveTotal;
  
  const d = new Date();
  const dateStr = `${d.getFullYear()}/${d.getMonth()+1}/${d.getDate()} ${d.getHours()}:${d.getMinutes().toString().padStart(2,'0')}`;

  if (stage === "login") {
    return (
      <React.Fragment>
        <style>{STYLES}</style>
        <div className="container" style={{ display: 'flex', alignItems: 'center', minHeight: '100vh' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
            <h1 className="brand-logo-text">CHEN YAN</h1>
            <p className="brand-subtitle">內部培訓與考核系統</p>
            
            <div style={{ textAlign: 'left', color: '#aaa', fontSize: '0.9rem', margin: '0 0 25px 0', lineHeight: 1.8 }}>
              <p>📌 <b>考核與計分規範：</b></p>
              <p>• 系統將依據選擇的主題與職位，智慧抽取專屬考題。</p>
              <p>• 抽樣標準：選擇20題 / 填空10題 / 問答3題 / 申論3題。</p>
            </div>

            <div style={{ marginBottom: '10px', textAlign: 'left', color: '#d4af37', fontWeight: 'bold' }}>1. 選擇考核主題：</div>
            <div className="role-selector">
              <label className={`role-label ${examCategory === "newborn" ? "active" : ""}`}>
                <input type="radio" value="newborn" checked={examCategory === "newborn"} onChange={() => setExamCategory("newborn")} />
                👶 新生兒
              </label>
              <label className={`role-label ${examCategory === "maternity" ? "active" : ""}`}>
                <input type="radio" value="maternity" checked={examCategory === "maternity"} onChange={() => setExamCategory("maternity")} />
                🤰 孕寫真
              </label>
              <label className={`role-label ${examCategory === "toddler" ? "active" : ""}`}>
                <input type="radio" value="toddler" checked={examCategory === "toddler"} onChange={() => setExamCategory("toddler")} />
                🎈 小童
              </label>
            </div>

            <div style={{ marginBottom: '10px', textAlign: 'left', color: '#d4af37', fontWeight: 'bold' }}>2. 選擇報考職位：</div>
            <div className="role-selector">
              <label className={`role-label ${userRole === "photo" ? "active" : ""}`}>
                <input type="radio" value="photo" checked={userRole === "photo"} onChange={() => setUserRole("photo")} />
                📷 攝影師
              </label>
              <label className={`role-label ${userRole === "assist" ? "active" : ""}`}>
                <input type="radio" value="assist" checked={userRole === "assist"} onChange={() => setUserRole("assist")} />
                {getAssistRoleName()}
              </label>
            </div>

            <input className="input-field" placeholder="請輸入受測者姓名" value={userName} onChange={e => setUserName(e.target.value)} />
            <button className="btn" onClick={handleStartExam}>開始【{getCategoryName()} - {roleName}】測驗</button>
          </div>
        </div>
      </React.Fragment>
    );
  }

  if (stage === "grading_gate") {
    return (
      <React.Fragment>
        <style>{STYLES}</style>
        <div className="container" style={{ display: 'flex', alignItems: 'center', minHeight: '100vh' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', margin: '0 auto', textAlign: 'center' }}>
            <h1 className="brand-logo-text">CHEN YAN</h1>
            <p className="brand-subtitle" style={{color:'#ff4d4f'}}>【主管專屬閱卷區】</p>
            <p style={{marginBottom: '20px', color: '#aaa'}}>員工已交卷！請將設備交由主管輸入閱卷密碼解鎖。</p>
            <input type="password" inputMode="numeric" className="input-field" placeholder="請輸入4碼閱卷密碼" value={pinInput} onChange={e => setPinInput(e.target.value)} style={{textAlign:'center', fontSize:'1.5rem', letterSpacing:'5px'}} />
            <button className="btn" onClick={handleUnlockGrading}>解鎖閱卷面板</button>
          </div>
        </div>
      </React.Fragment>
    );
  }

  const isResult = stage === "result";

  return (
    <React.Fragment>
      <style>{STYLES}</style>
      <div className="container">
        <div className="card">
          <h1 className="brand-logo-text">CHEN YAN</h1>
          <p className="brand-subtitle" style={{marginBottom: '15px'}}>
            {stage === "exam" ? `【${getCategoryName()}】${roleName} 考核中` : stage === "grading" ? "主管閱卷評分系統" : `【${getCategoryName()}】${roleName} 成績報告`}
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', borderBottom: '1px solid #222', paddingBottom: '20px' }}>
            <span>受測者：<b style={{color: '#fff'}}>{userName} ({roleName})</b></span>
            <span>時間：{dateStr}</span>
          </div>

          {(stage === "grading" || isResult) && (
            <div className="score-display">
              <div style={{ fontSize: '1.1rem', color: '#888', marginBottom: '10px' }}>{isResult ? "考核最終總成績" : "目前客觀題得分"}</div>
              <div className="score-number">{isResult ? finalScore : objectiveScore}</div>
              {isResult && <div style={{ fontSize: '0.95rem', color: '#aaa', marginTop: '15px' }}>( 客觀題：{objectiveScore} 分 ＋ 主觀題：{subjectiveTotal} 分 )</div>}
            </div>
          )}

          {paper.mcq.length > 0 && <h2 className="section-title">一、選擇題 (每題3分)</h2>}
          {paper.mcq.map((q, i) => {
            const uAns = answers[q.id];
            const isReadonly = stage !== "exam";
            const isCorrect = uAns === q.ans;
            const statusClass = isReadonly ? (isCorrect ? "result-correct" : "result-wrong") : "";

            return (
              <div key={q.id} className={`question-block ${statusClass}`}>
                <div className="question-text">{i + 1}. {q.q}</div>
                <div className="radio-group">
                  {q.options.map((opt: string, optIdx: number) => (
                    <label key={optIdx} className="radio-label" style={{ pointerEvents: isReadonly ? 'none' : 'auto' }}>
                      <input type="radio" checked={uAns === optIdx} onChange={() => handleAnswerChange(q.id, optIdx)} />
                      <span>{opt}</span>
                    </label>
                  ))}
                </div>
                {isReadonly && (
                  <div style={{ marginTop: '15px' }}>
                    {isCorrect ? <span className="ans-badge bg-green">✓ 答對</span> : <><span className="ans-badge bg-red">✗ 答錯</span> <span className="ans-badge bg-green">正確解答：{q.options[q.ans]}</span></>}
                  </div>
                )}
              </div>
            );
          })}

          {paper.fill.length > 0 && <h2 className="section-title">二、填空題 (每題4分)</h2>}
          {paper.fill.map((q, i) => {
            const uAns = answers[q.id] || "";
            const isReadonly = stage !== "exam";
            const isCorrect = isReadonly && uAns.toString().replace(/\s+/g, '').toLowerCase() === q.ans.toString().replace(/\s+/g, '').toLowerCase();
            const statusClass = isReadonly ? (isCorrect ? "result-correct" : "result-wrong") : "";

            return (
              <div key={q.id} className={`question-block ${statusClass}`}>
                <div className="question-text">{i + 1}. {q.q}</div>
                <input className="input-field" style={{ marginBottom: 0 }} placeholder="請輸入答案..." disabled={isReadonly} value={uAns} onChange={(e) => handleAnswerChange(q.id, e.target.value)} />
                {isReadonly && (
                  <div style={{ marginTop: '15px' }}>
                    {isCorrect ? <span className="ans-badge bg-green">✓ 答對</span> : <><span className="ans-badge bg-red">✗ 答錯</span> <span className="ans-badge bg-green">正確解答：{q.ans}</span></>}
                  </div>
                )}
              </div>
            );
          })}

          {paper.short.length > 0 && <h2 className="section-title">三、問答題 (建議滿分10分/題)</h2>}
          {paper.short.map((q, i) => (
            <div key={q.id} className="question-block">
              <div className="question-text">{i + 1}. {q.q}</div>
              {stage === "exam" ? (
                <textarea className="textarea-field" placeholder="請輸入您的論述..." value={answers[q.id] || ""} onChange={(e) => handleAnswerChange(q.id, e.target.value)} />
              ) : (
                <>
                  <div style={{ padding: '15px', background: '#1a1a1a', borderRadius: '4px', color: '#ccc', whiteSpace: 'pre-wrap' }}><b>員工回答：</b><br/>{answers[q.id] || "(未作答)"}</div>
                  <div className="bg-gold"><b>💡 官方解答參考：</b><br/>{q.refAns}</div>
                  
                  {stage === "grading" && (
                    <div className="grading-box no-print">
                      <span style={{color: '#d4af37', fontWeight: 'bold'}}>主管請給分 ➔</span>
                      <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <input type="number" min="0" max="100" className="grading-input" placeholder="0" value={managerScores[q.id] || ""} onChange={(e) => handleManagerScoreChange(q.id, e.target.value)} /> 分
                      </div>
                    </div>
                  )}
                  {isResult && <div className="grading-box"><span style={{color: '#888'}}>本題主管核定得分：</span><span style={{color: '#d4af37', fontSize: '1.2rem', fontWeight: 'bold'}}>{managerScores[q.id] || 0} 分</span></div>}
                </>
              )}
            </div>
          ))}

          {paper.essay.length > 0 && <h2 className="section-title">四、申論情境題 (建議滿分20分/題)</h2>}
          {paper.essay.map((q, i) => (
            <div key={q.id} className="question-block">
              <div className="question-text">{i + 1}. {q.q}</div>
              {stage === "exam" ? (
                <textarea className="textarea-field" style={{ height: '150px' }} placeholder="請完整寫出應對策略..." value={answers[q.id] || ""} onChange={(e) => handleAnswerChange(q.id, e.target.value)} />
              ) : (
                <>
                  <div style={{ padding: '15px', background: '#1a1a1a', borderRadius: '4px', color: '#ccc', whiteSpace: 'pre-wrap' }}><b>員工回答：</b><br/>{answers[q.id] || "(未作答)"}</div>
                  <div className="bg-gold"><b>💡 官方解答參考：</b><br/>{q.refAns}</div>
                  
                  {stage === "grading" && (
                    <div className="grading-box no-print">
                      <span style={{color: '#d4af37', fontWeight: 'bold'}}>主管請給分 ➔</span>
                      <div style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <input type="number" min="0" max="100" className="grading-input" placeholder="0" value={managerScores[q.id] || ""} onChange={(e) => handleManagerScoreChange(q.id, e.target.value)} /> 分
                      </div>
                    </div>
                  )}
                  {isResult && <div className="grading-box"><span style={{color: '#888'}}>本題主管核定得分：</span><span style={{color: '#d4af37', fontSize: '1.2rem', fontWeight: 'bold'}}>{managerScores[q.id] || 0} 分</span></div>}
                </>
              )}
            </div>
          ))}

          <div className="no-print" style={{ marginTop: '40px', display: 'flex', gap: '20px' }}>
            {stage === "exam" && <button className="btn" onClick={handleSubmitExam}>✓ 檢查完畢，確認交卷</button>}
            {stage === "grading" && (
              <div style={{ width: '100%', padding: '20px', background: '#1a1a00', border: '1px solid #d4af37', borderRadius: '8px', textAlign: 'center' }}>
                <p style={{color: '#d4af37', marginBottom: '15px', fontWeight: 'bold'}}>確認所有主觀題皆已給分完畢？</p>
                <button className="btn" onClick={handleSubmitGrading}>結算總成績並輸出報告</button>
              </div>
            )}
            {isResult && (
              <>
                <button className="btn outline" onClick={() => window.location.reload()}>↺ 返回首頁 (重啟測驗)</button>
                <button className="btn" onClick={() => window.print()}>⬇️ 儲存 PDF 成績紀錄檔</button>
              </>
            )}
          </div>

        </div>
      </div>
    </React.Fragment>
  );
}