import React, { useState, useEffect } from "react";

// ==========================================
// 👑 辰妍國際 / 小詩琦 終極題庫資料庫 (含職位標籤)
// target: ["photo"] = 攝影專屬 | ["sooth"] = 安撫專屬 | ["photo", "sooth"] = 共同必考
// ==========================================
const QUESTION_BANK = {
  mcq: [
    // --- 品牌與SOP (共用) ---
    { id: "m1", target: ["photo", "sooth"], q: "辰妍國際的企業使命為何？", options: ["讓影像循環生命的美好", "永不止步的引領創新", "成為最大的攝影平台", "創造公平環境"], ans: 1 },
    { id: "m2", target: ["photo", "sooth"], q: "小詩琦的「四大核心」為專業、創新、陪伴以及？", options: ["高效", "熱情", "正能量", "同理心"], ans: 2 },
    { id: "m3", target: ["photo", "sooth"], q: "2026年小詩琦的具體業績目標，平均客單價需達到多少以利成為會員？", options: ["1.2萬元", "1.6萬元", "1.8萬元", "2.2萬元"], ans: 2 },
    { id: "m4", target: ["photo", "sooth"], q: "為了達成業績目標，攝影師的「一挑張數」目標設定應達到幾張？", options: ["20張", "30張", "40-45張", "60張"], ans: 2 },
    { id: "m5", target: ["photo", "sooth"], q: "新生兒SOP 3.0 的標準拍攝流程為「3裹巾、2服裝、1互動、1合照」，視覺變化目標需達幾種？", options: ["6種", "8種", "11種", "14種"], ans: 2 },
    // 🔥 修復：獨立題幹
    { id: "m6", target: ["photo", "sooth"], q: "依據新生兒SOP 3.0 標準拍攝流程，毛片縮圖觀看時，底層/中層至少需出現幾個不同色彩？", options: ["3個", "4個", "6個", "8個"], ans: 2 },
    { id: "m7", target: ["photo", "sooth"], q: "一個標準的新生兒拍攝案件，服務流程時間軸通常嚴格控管在多久內完成？", options: ["30分鐘", "50-60分鐘", "90分鐘", "120分鐘"], ans: 1 },
    { id: "m8", target: ["photo", "sooth"], q: "「一挑張數」的定義為何？", options: ["客戶最後買單的張數", "客戶尚未決定消費前，看到照片願意留下的張數", "攝影師按快門的總數", "攝影師濾圖後的張數"], ans: 1 },
    { id: "m9", target: ["photo", "sooth"], q: "客戶挑片時，依平均數據統計，結案張數通常大約是「一挑張數」的多少比例？", options: ["10%", "30%", "50%", "80%"], ans: 2 },
    { id: "m10", target: ["photo", "sooth"], q: "小詩琦品牌強調的「同理心」服務，主要針對哪一個族群提供關懷？", options: ["月中護理師", "產後媽咪", "嬰兒", "攝影同業"], ans: 1 },
    // --- 攝影專屬 (器材、參數、打光) ---
    { id: "m11", target: ["photo"], q: "攝影師出機僅配備「24-70mm F2.8」鏡頭。若要拍攝寶寶睫毛特寫，應如何操作？", options: ["使用24mm端貼近拍", "使用70mm端，靠近至最短對焦距離，開大光圈", "放棄拍攝", "裁切廣角照片"], ans: 1 },
    { id: "m12", target: ["photo"], q: "拍攝全身角度時，依據焦段原理，建議使用哪一個焦段最合適？", options: ["24mm", "35mm", "50mm", "70mm"], ans: 1 },
    { id: "m13", target: ["photo"], q: "若要拍攝半身角度，建議使用哪一個焦段？", options: ["24mm", "35mm", "50mm", "70mm"], ans: 2 },
    { id: "m14", target: ["photo"], q: "現場僅使用雙LED燈且「完全阻擋環境光」。相機的快門速度安全底限應設定為多少以防頻閃與手震？", options: ["1/30s", "1/60s", "1/125s", "1/500s"], ans: 2 },
    { id: "m15", target: ["photo"], q: "依據SOP，相機起始參數為 快門1/160、光圈f/3.5、ISO 1000。若亮度不足，第一優先調整的參數是？", options: ["開大光圈", "放慢快門", "提高ISO", "增加燈具出力"], ans: 2 },
    // 🔥 修復：獨立題幹
    { id: "m16", target: ["photo"], q: "若拍攝現場亮度不足，且 ISO 已達建議上限 (1600)，依據SOP，下一優先調整的步驟是？", options: ["放慢快門", "調整燈光出力", "開大光圈至f/2.8", "打開環境光"], ans: 1 },
    { id: "m17", target: ["photo"], q: "小詩琦規定相機的「相片風格」需自定義為哪一個數值？", options: ["標準", "人像", "SCK-06", "中性"], ans: 2 },
    { id: "m18", target: ["photo"], q: "為了保留畫面亮部細節，機身設定必須開啟哪項功能？", options: ["高ISO消除雜訊", "高光色調優先 (D+)", "自動亮度優化", "鏡頭變形校正"], ans: 1 },
    { id: "m19", target: ["photo"], q: "測光模式應統一設定為何種模式？", options: ["點測光", "中央重點測光", "權衡式測光", "局部測光"], ans: 2 },
    { id: "m20", target: ["photo"], q: "設定自訂白平衡(Custom WB)時，必須使用什麼工具？", options: ["現場衛生紙", "灰卡", "小詩琦特製小白袋", "白牆"], ans: 2 },
    { id: "m21", target: ["photo"], q: "使用小白袋校準白平衡時，最忌諱小白袋出現什麼狀況，會導致測試失準？", options: ["尺寸太小", "有摺痕或陰暗面", "放在寶寶臉旁", "燈光太亮"], ans: 1 },
    { id: "m22", target: ["photo"], q: "每次更換拍攝場地或更換隔離衣時，白平衡SOP規定應如何處置？", options: ["沿用上一個設定", "改回自動白平衡", "必須重新設定一次小白袋白平衡", "後期再調就好"], ans: 2 },
    { id: "m23", target: ["photo"], q: "曝光三要素中，控制景深深淺的主要參數是？", options: ["快門", "ISO", "光圈", "色溫"], ans: 2 },
    { id: "m24", target: ["photo"], q: "拍攝雙胞胎或全家福合照時，為確保所有人清晰，光圈應如何設定？", options: ["f/2.8", "f/4.0 - f/4.5", "f/1.4", "f/1.2"], ans: 1 },
    { id: "m25", target: ["photo"], q: "快門速度越短（如 1/1000s），對畫面中動態物體的影響是？", options: ["越模糊", "動作越瞬間(凝結)", "照片越亮", "景深越淺"], ans: 1 },
    { id: "m26", target: ["photo"], q: "拍攝時發現有「穿景」的狀況，依據「00直出」標準，攝影師應該？", options: ["當作沒看到", "現場精準構圖避免穿景", "換廣角鏡頭", "叫安撫師擋住"], ans: 1 },
    { id: "m27", target: ["photo"], q: "相機色彩空間應設定為何？", options: ["Adobe RGB", "sRGB", "ProPhoto", "CMYK"], ans: 1 },
    { id: "m28", target: ["photo"], q: "關於無腳架拍攝高難度合成動作（如托腮趴姿），攝影師的SOP是？", options: ["盲拍", "單手拿相機", "尋找現場固定參照物或倚靠自身維持穩定", "放棄該動作"], ans: 2 },
    { id: "m29", target: ["photo"], q: "ISO（感光度）越高，對畫質的影響為何？", options: ["畫質越細膩", "噪點越多、照片品質越差", "景深越淺", "顏色越鮮豔"], ans: 1 },
    { id: "m30", target: ["photo"], q: "當快門從 1/60s 調整為 1/125s，代表進光量發生了什麼變化？", options: ["增加一倍", "減少一半", "不變", "增加兩倍"], ans: 1 },
    { id: "m31", target: ["photo"], q: "小詩琦的燈光SOP規定，對於現場的「環境光」應如何處理？", options: ["盡量利用", "絕對禁止，完全由雙LED燈控光", "一半環境光一半LED", "隨意"], ans: 1 },
    { id: "m32", target: ["photo"], q: "雙燈架設的出力值基準為何？", options: ["主燈100%、跳燈100%", "主燈80%、跳燈60%", "主燈50%、跳燈50%", "主燈30%、跳燈80%"], ans: 1 },
    { id: "m33", target: ["photo"], q: "主燈柔光傘的角度應如何設定？", options: ["垂直往下打", "傘邊緣與鼻子平行，再傾斜45度向下", "朝天花板打", "緊貼寶寶臉部"], ans: 1 },
    { id: "m34", target: ["photo"], q: "攝影師俯拍觀察寶寶臉部光線時，標準的陰影處應落在哪裡？", options: ["鼻子正下方", "眼尾1/4處", "整個左半臉", "下巴邊緣"], ans: 1 },
    { id: "m35", target: ["photo"], q: "關於「跳燈」的位置，下列何者正確？", options: ["放在主燈前方", "放置在主燈後面，高度不可超過主燈傘的上緣", "放在寶寶腳底", "放在寶寶正對面"], ans: 1 },
    { id: "m36", target: ["photo"], q: "跳燈如果放置在主燈對向位置，會產生什麼災難性的錯誤？", options: ["光線太暗", "產生不自然的雙重影子", "寶寶會熱", "色溫會改變"], ans: 1 },
    { id: "m37", target: ["photo"], q: "主燈柔光傘的下緣最低處，必須與寶寶的臉部保持什麼高度關係？", options: ["低於寶貝的臉", "平行寶貝的臉", "高於寶貝的臉", "貼住寶貝的臉"], ans: 2 },
    { id: "m38", target: ["photo"], q: "拍攝合照時，若客人喜歡右臉，主燈應該放在客人的哪個方位？", options: ["右側", "左前側往客人方向打", "正面", "背後逆光"], ans: 1 },
    { id: "m39", target: ["photo"], q: "二景（容器）拍攝時，主燈與跳燈的出力值建議調整為何？", options: ["主燈100%、跳燈80%", "主燈50%、跳燈50%", "關閉跳燈", "主燈80%、跳燈60%"], ans: 0 },
    // --- 安撫防護與溝通 (共用與專屬) ---
    { id: "m40", target: ["photo", "sooth"], q: "架設燈光腳架時，變壓器應固定在哪裡以增加穩定度？", options: ["綁在傘上", "掛在身上", "固定至腳架下方位置", "丟在地上"], ans: 2 },
    { id: "m41", target: ["sooth"], q: "寶寶出生3-5天，臉上出現一顆顆白白如粉刺的疹子。這是？", options: ["毒性紅斑", "粟粒疹", "脂漏性皮膚炎", "汗疹"], ans: 1 },
    { id: "m42", target: ["sooth"], q: "寶寶身上出現不規則的藍灰色胎記。這是？", options: ["血管瘤", "蒙古斑", "產瘤", "濕疹"], ans: 1 },
    { id: "m43", target: ["sooth"], q: "關於「無肛症（合併造口）」寶寶，哪項服裝選擇最正確？", options: ["穿兩截式緊身褲", "以連身式服裝為主，絕對不可壓迫造口", "脫光裸拍", "穿厚重毛衣"], ans: 1 },
    { id: "m44", target: ["sooth"], q: "拍攝無肛症寶寶時，若需拍攝側躺姿，應如何操作？", options: ["強迫躺患側", "只能躺非患側", "拆掉排泄袋", "壓住袋子"], ans: 1 },
    { id: "m45", target: ["sooth"], q: "遇到「鎖骨骨折」寶寶，換穿衣服的口訣為何？", options: ["先脫患側、後穿患側", "先穿患側、後脫患側", "隨意穿脫", "不穿衣服"], ans: 1 },
    { id: "m46", target: ["sooth"], q: "「唇顎裂」寶寶拍攝中，嚴禁使用哪種動物道具？", options: ["熊", "貓", "兔子", "狗"], ans: 2 },
    // 🔥 修復：獨立題幹
    { id: "m47", target: ["sooth"], q: "拍攝「唇顎裂」寶寶若需安撫，對於奶嘴的給予原則是？", options: ["強迫塞入直到睡著", "中重度顎裂因吸吮困難易嗆咳，多數不建議使用，且不可長時間吸吮", "用膠帶固定奶嘴", "換大號奶嘴"], ans: 1 },
    { id: "m48", target: ["photo", "sooth"], q: "寶寶口腔內有白色念珠菌感染「鵝口瘡」。團隊應注意什麼？", options: ["絕症拒拍", "具傳染風險，使用過道具需隔離獨立消毒", "濕紙巾擦掉", "不理會"], ans: 1 },
    { id: "m49", target: ["sooth"], q: "寶寶出現「溢奶」時，安撫師第一動作應為？", options: ["拍照", "側身拍拍避免嗆入氣管，並清潔", "大力搖晃", "叫救護車"], ans: 1 },
    { id: "m50", target: ["sooth"], q: "寶寶有「髖關節脫臼」狀況，絕對禁止什麼動作？", options: ["拍照", "嚴禁拉扯腿部、不可側躺壓迫患側", "戴帽", "白噪音"], ans: 1 },
    { id: "m51", target: ["sooth"], q: "觸碰寶寶嘴角，轉頭尋找的反射動作是？", options: ["驚嚇反射", "尋乳反射", "抓握反射", "踏步反射"], ans: 1 },
    { id: "m52", target: ["sooth"], q: "趴著滑動脊柱一側，屁股往該側扭動的反射是？", options: ["巴賓斯反射", "加蘭特反射", "驚嚇", "ATNR"], ans: 1 },
    { id: "m53", target: ["sooth"], q: "為避免誘發「踏步反射」，拍攝立蛋時應注意？", options: ["腳底懸空", "避免腳底碰觸硬物蹬出", "緊壓腳底", "搔癢腳底"], ans: 1 },
    { id: "m54", target: ["sooth"], q: "黃疸寶寶道具選擇上應注意？", options: ["必須黃色", "避免大地色裹巾以免顯黃", "只能黑色", "紅色光"], ans: 1 },
    { id: "m55", target: ["sooth"], q: "寶寶因產道擠壓產生的「產瘤」，若家長介意可如何處理？", options: ["自己修", "按壓", "全程戴帽子做造型或利用角度避開", "拒拍"], ans: 2 },
    { id: "m56", target: ["sooth"], q: "寶寶體重在出生七天內下降，稱為？", options: ["營養不良", "生理性脫水", "腸絞痛", "黃疸"], ans: 1 },
    { id: "m57", target: ["sooth"], q: "寶寶嚴重「腸絞痛」哭鬧，建議從什麼造型開始？", options: ["裸拍", "裹巾包裹", "兩件式", "趴姿"], ans: 1 },
    { id: "m58", target: ["sooth"], q: "對「多指症/小耳症」，SOP建議應對為？", options: ["大驚小怪", "詢問客戶是否介意，介意則側躺戴帽包覆處理", "開刀", "拒拍"], ans: 1 },
    { id: "m59", target: ["sooth"], q: "寶寶鼻淚管阻塞產生分泌物，團隊應？", options: ["立刻擦拭減少後期修圖", "不理會", "點眼藥", "暫停"], ans: 0 },
    { id: "m60", target: ["sooth"], q: "新生兒最佳室內拍攝溫度應控制在？", options: ["20-22度", "24-26度", "28-30度", "18度"], ans: 1 },
    { id: "m61", target: ["sooth"], q: "安撫5S除了包包巾、側身躺、輕搖、吸吮，還有？", options: ["唱歌", "白噪音", "拍背", "喝水"], ans: 1 },
    { id: "m62", target: ["sooth"], q: "白噪音距離與音量SOP規定為何？", options: ["貼耳", "距離至少2公尺，不超過50-70分貝", "5公尺10分貝", "越近越好"], ans: 1 },
    { id: "m63", target: ["photo", "sooth"], q: "拍攝「托腮趴姿」，SOP嚴格規定必須如何完成？", options: ["自己撐", "單手輔助", "分兩張拍攝由後期合成，絕不讓頭懸空", "媽媽扶著"], ans: 2 },
    { id: "m64", target: ["sooth"], q: "擺姿核心是放鬆大肌肉群，絕對要避免移動哪裡？", options: ["臀部", "大腿", "肩膀", "手腕手指腳趾等末端"], ans: 3 },
    { id: "m65", target: ["sooth"], q: "基本裹巾包法不包含下列何者？", options: ["露腳", "扭結", "單邊旋轉", "倒立包法"], ans: 3 },
    { id: "m66", target: ["sooth"], q: "打大蝴蝶結裹巾時，為了正面朝上，打結訣竅是？", options: ["慣用手從下方穿出", "隨便拉", "死結", "綁背後"], ans: 0 },
    { id: "m67", target: ["sooth"], q: "從嬰兒車抱起寶寶的防驚嚇SOP為？", options: ["直接抱", "拆綁線脫單袖，往前壓住寶寶手包覆再抱起", "抓腳踝", "蓋頭"], ans: 1 },
    { id: "m68", target: ["sooth"], q: "新生兒衣服，2900-3200公克適合的尺寸是？", options: ["迷你", "小", "中", "大"], ans: 1 },
    { id: "m69", target: ["sooth"], q: "「立蛋」擺姿時，內層裹巾的作用為何？", options: ["裝飾", "固定雙腳盤腿姿勢", "變色", "吸水"], ans: 1 },
    { id: "m70", target: ["photo", "sooth"], q: "花材應擺在寶寶臉部的哪裡防止顏色折射？", options: ["亮面", "額頭", "暗處", "鼻子"], ans: 2 },
    { id: "m71", target: ["sooth"], q: "寶寶喝完奶後，建議等待多久再拍攝防溢奶？", options: ["5分", "10分", "30分", "1小時"], ans: 2 },
    { id: "m72", target: ["sooth"], q: "執行「側趴」防寶寶抓傷臉部，必須怎麼做？", options: ["戴手套", "雙手重疊順關節壓在下巴，下墊枕頭固定", "綁背後", "剪指甲"], ans: 1 },
    { id: "m73", target: ["sooth"], q: "木盆等二景容器底部必須放置何物確保安全？", options: ["配重物(沙袋)", "玩具", "水", "燈架"], ans: 0 },
    { id: "m74", target: ["sooth"], q: "奶嘴引導吸吮若吸不到，可頂觸寶寶哪裡？", options: ["嘴唇", "上顎/舌頭", "鼻子", "下巴"], ans: 1 },
    { id: "m75", target: ["photo", "sooth"], q: "高難度造型超過5分鐘無效，果斷放棄機制是？", options: ["硬凹", "立刻切換備用「全包裹」造型守住時間", "失敗", "怪家長"], ans: 1 },
    { id: "m76", target: ["sooth"], q: "寶寶深度睡眠或極度安靜不哭鬧，狀況評分為？", options: ["2分", "3分", "4分", "5分"], ans: 3 },
    { id: "m77", target: ["photo", "sooth"], q: "家長二寶以上意見多、態度消極，消費分數為？", options: ["0分", "1分", "3分", "5分"], ans: 1 },
    { id: "m78", target: ["photo", "sooth"], q: "色輪上相鄰三四色的和諧組合稱為？", options: ["互補色", "單色", "相似色", "分裂互補"], ans: 2 },
    { id: "m79", target: ["photo"], q: "空間較矮無法伸高，為了光線均勻可採何策略？", options: ["主燈反打＋跳燈打天花板補暗面", "關燈", "手電筒", "貼近打"], ans: 0 },
    { id: "m80", target: ["photo", "sooth"], q: "雙胞胎(A穩定B哭鬧)拍攝順序SOP為？", options: ["先拍B", "先強效包覆B，先拍A單人，B熟睡拍合照，最後B單", "一起拍", "放棄B"], ans: 1 },
    { id: "m81", target: ["photo", "sooth"], q: "進入客戶房間的第一個標準動作是？", options: ["架燈", "親切打招呼並進行手部酒精消毒", "收尾款", "抱寶寶"], ans: 1 },
    { id: "m82", target: ["photo", "sooth"], q: "家長想用手機頻繁側拍影響動線時，SOP應對為？", options: ["嚴厲禁止", "委婉引導至側邊「VIP專屬視角」側拍", "搶走", "暫停"], ans: 1 },
    { id: "m83", target: ["photo", "sooth"], q: "拍攝結束後，攝影師需在訂單填寫頭尾照片的？", options: ["光圈快門", "時間與編號", "色溫", "焦段"], ans: 1 },
    { id: "m84", target: ["photo", "sooth"], q: "拍攝回店上傳歸檔，必須核對什麼確認無誤？", options: ["照片大小", "頭尾照片編號及時間相符", "電量", "檔名"], ans: 1 },
    { id: "m85", target: ["photo"], q: "直出(P)上傳標準，下列何者為非？", options: ["曝光亮暗差距小", "白平衡偏差少", "需要大量二次裁切與修補穿景", "穿景狀況少"], ans: 2 },
    { id: "m86", target: ["photo", "sooth"], q: "家長需提前拿彌月卡照片，應上傳至哪個資料夾？", options: ["00 直出", "02 提前交件(1P)", "05 肖像權", "回收桶"], ans: 1 },
    { id: "m87", target: ["photo", "sooth"], q: "若發現道具需修補，處理流程為？", options: ["丟掉", "立即放置修補箱，擇日無拍時修補", "家長縫", "繼續用"], ans: 1 },
    { id: "m88", target: ["photo", "sooth"], q: "關於肖像權，絕對禁止發布哪種照片？", options: ["哭泣", "寶寶生殖器官露出的照片", "父母", "腳丫"], ans: 1 },
    { id: "m89", target: ["photo", "sooth"], q: "與客戶聊天時的「話題禁忌」包含？", options: ["長得像誰", "評論孩子的外貌與身形", "剖腹自然產", "奶量"], ans: 1 },
    { id: "m90", target: ["photo"], q: "濾圖標準中，單場保留的低標比例為？", options: ["10%", "20%", "40%", "80%"], ans: 2 },
    { id: "m91", target: ["photo"], q: "濾圖時，對焦點若不在哪裡則必須刪除？", options: ["鼻子", "嘴巴", "前眼", "耳朵"], ans: 2 },
    { id: "m92", target: ["photo", "sooth"], q: "攝影與安撫對擺姿安全性有分歧，最高準則是？", options: ["爭吵", "以安撫師生理評估為主，貫徹安全大於畫面", "聽攝影師", "問家長"], ans: 1 },
    { id: "m93", target: ["photo", "sooth"], q: "出機包物品回店需放進紫消間攤開消毒多久？", options: ["1分", "5分", "15-30分鐘", "60分"], ans: 2 },
    { id: "m94", target: ["photo", "sooth"], q: "訂單正反面翻拍後，應上傳至哪個資料夾？", options: ["00直出", "02提前交件", "05 肖像權同意書", "06 ERP"], ans: 2 },
    { id: "m95", target: ["photo", "sooth"], q: "與異業(月中)維繫離開前，必須怎麼做？", options: ["抱怨難拍", "誇獎寶寶「辛苦了」，答謝並道別", "推銷", "默默離開"], ans: 1 },
    { id: "m96", target: ["photo", "sooth"], q: "面對吃「全餐」的產婦，團隊應？", options: ["嘲笑", "具高度同理心，安排座位休息體諒身心", "強迫站", "趕快拍完"], ans: 1 },
    { id: "m97", target: ["photo", "sooth"], q: "拍攝前與家長說明流程時，需請家長挑選幾套服裝？", options: ["1套", "2套", "4套", "6套"], ans: 1 },
    { id: "m98", target: ["photo", "sooth"], q: "客戶問「脫皮嚴重怎麼辦？」專業回應是？", options: ["看醫生", "這是胎脂脫落正常，後期修圖會幫您精修處理", "拒拍", "剝皮"], ans: 1 },
    { id: "m99", target: ["photo", "sooth"], q: "在客戶家需要移動家具，SOP第一準則？", options: ["自己搬", "務必先徵求客戶同意，並承諾拍攝後復原", "不搬", "叫客戶搬"], ans: 1 },
    { id: "m100", target: ["photo", "sooth"], q: "標準化拍攝服務流程，確保一致性，屬於哪項核心體現？", options: ["創新", "專業", "陪伴", "正能量"], ans: 1 }
  ],
  fill: [
    { id: "f1", target: ["photo", "sooth"], q: "2026年小詩琦的平均客單價目標為達到 ______ 萬元。", ans: "1.8" },
    { id: "f2", target: ["photo", "sooth"], q: "一挑張數的目標設定為 ______ 張。", ans: "40" },
    { id: "f3", target: ["photo", "sooth"], q: "新生兒SOP 3.0 標準拍攝流程為：3裹巾、______服裝、1互動、1合照。", ans: "2" },
    { id: "f4", target: ["photo", "sooth"], q: "標準流程的視覺變化目標需達 ______ 種。", ans: "11" },
    { id: "f5", target: ["photo", "sooth"], q: "服務流程必須嚴格控管在 ______ 到 60 分鐘內完成。", ans: "50" },
    { id: "f6", target: ["sooth"], q: "新生兒最佳拍攝環境適溫為 ______ 到 26 度。", ans: "24" },
    { id: "f7", target: ["sooth"], q: "播放白噪音的音量推薦為不超過 ______ 到 70 分貝。", ans: "50" },
    { id: "f8", target: ["sooth"], q: "新生兒衣服尺寸「中」適合的體重區間為 ______ 到 3500 公克。", ans: "3300" },
    { id: "f9", target: ["photo", "sooth"], q: "紫消間的標準消毒時間為 ______ 到 30 分鐘。", ans: "15" },
    { id: "f10", target: ["photo"], q: "直出濾圖標準，保留的有效照片比例低標為 ______%。", ans: "40" },
    { id: "f11", target: ["photo"], q: "團隊出機強制規定不使用環境光，且僅能使用攜帶的兩盞 ______ 持續燈。", ans: "LED" },
    { id: "f12", target: ["photo"], q: "攝影師出機唯一的鏡頭配置為焦段 ______ mm、光圈 F2.8 的變焦鏡頭。", ans: "24-70" },
    { id: "f13", target: ["photo"], q: "設定自訂白平衡時，必須將「______」放置於寶寶受光處拍測試照。", ans: "小詩琦特製小白袋" },
    { id: "f14", target: ["photo"], q: "相機快門速度的安全底限絕對不得低於 1/______ 秒，以避開頻閃。", ans: "125" },
    { id: "f15", target: ["photo"], q: "相機的「相片風格」必須自定義為 ______。", ans: "SCK-06" },
    { id: "f16", target: ["photo"], q: "機身設定中必須開啟「 ______ 色調優先 (D+)」以保留亮部細節。", ans: "高光" },
    { id: "f17", target: ["photo"], q: "若現場亮度不足，曝光調整的第一優先順序為提高 ______。", ans: "ISO" },
    { id: "f18", target: ["photo"], q: "曝光三要素包含：光圈、快門與 ______。", ans: "ISO" },
    { id: "f19", target: ["photo"], q: "拍攝全身角度時，利用 24-70mm 鏡頭，建議使用 ______ mm 焦段。", ans: "35" },
    { id: "f20", target: ["photo"], q: "拍攝特寫角度時，建議轉至 ______ mm 焦段靠近極限。", ans: "70" },
    { id: "f21", target: ["photo"], q: "雙燈架設時，跳燈的高度絕對不可超過主燈柔光傘的 ______。", ans: "上緣" },
    { id: "f22", target: ["photo"], q: "測光模式應統一設定為 ______ 測光。", ans: "權衡式" },
    { id: "f23", target: ["photo"], q: "色彩空間必須設定為 ______。", ans: "sRGB" },
    { id: "f24", target: ["photo"], q: "拍攝合照時，為確保全家清晰，光圈應縮小至 f/______ 到 4.5 之間。", ans: "4.0" },
    { id: "f25", target: ["photo"], q: "雙燈架設的出力值基準為：主燈 80%，跳燈 ______%。", ans: "60" },
    { id: "f26", target: ["sooth"], q: "寶寶臉上出現一顆顆白白如粉刺的疹子，稱為 ______。", ans: "粟粒疹" },
    { id: "f27", target: ["sooth"], q: "出生3-5天容易出現紅色斑點或白色膿皰的胎火，醫學上稱為 ______。", ans: "毒性紅斑" },
    { id: "f28", target: ["sooth"], q: "寶寶臀部或下背部的藍灰色胎記稱為 ______。", ans: "蒙古斑" },
    { id: "f29", target: ["sooth"], q: "鎖骨骨折穿脫衣物的口訣為：「先______患側，後脫患側」。", ans: "穿" },
    { id: "f30", target: ["sooth"], q: "唇顎裂寶寶拍攝時，嚴禁使用帶有「______」形象的帽飾與道具。", ans: "兔子" },
    { id: "f31", target: ["sooth"], q: "無肛症寶寶若需側躺，只能躺 ______ 側，並嚴防壓迫造口。", ans: "非患" },
    { id: "f32", target: ["sooth"], q: "寶寶口腔內若有白色念珠菌感染，稱為 ______。", ans: "鵝口瘡" },
    { id: "f33", target: ["sooth"], q: "觸碰寶寶嘴角，寶寶會轉頭尋找的反射動作是 ______ 反射。", ans: "尋乳" },
    { id: "f34", target: ["sooth"], q: "雙手突然張開的不自主抽動，稱為 ______ 反射（驚嚇反射）。", ans: "莫羅氏" },
    { id: "f35", target: ["sooth"], q: "寶寶因產道擠壓造成的頭皮軟組織水腫稱為 ______。", ans: "產瘤" },
    { id: "f36", target: ["sooth"], q: "剛喝完奶後必須確實進行 ______ 動作，並等待約30分鐘再拍。", ans: "拍嗝" },
    { id: "f37", target: ["sooth"], q: "寶寶有黃疸時，道具裹巾應避開使用 ______ 色系以免顯黃。", ans: "大地" },
    { id: "f38", target: ["sooth"], q: "安撫 5S 包含：包包巾、側身躺、白噪音、輕輕搖擺以及 ______。", ans: "吸吮" },
    { id: "f39", target: ["sooth"], q: "操作擺姿的核心原則是「放鬆 ______ 群」。", ans: "大肌肉" },
    { id: "f40", target: ["photo", "sooth"], q: "拍攝高難度的托腮趴姿時，必須由後期 ______ 完成，絕不讓頭懸空。", ans: "合成" },
    { id: "f41", target: ["sooth"], q: "基本裹巾包法包含：露腳、扭結、打結、______、小蝴蝶結、旋轉式。", ans: "大蝴蝶結" },
    { id: "f42", target: ["sooth"], q: "放入木盆等二景容器時，底部必須放置 ______ 防翻覆。", ans: "配重物" },
    { id: "f43", target: ["photo", "sooth"], q: "單一高難度造型超過5分鐘無效，應果斷放棄切換至備用的「______」造型。", ans: "全包裹" },
    { id: "f44", target: ["photo", "sooth"], q: "花材道具應擺在寶寶臉部的 ______ 處，防止顏色折射影響膚色。", ans: "暗" },
    { id: "f45", target: ["sooth"], q: "打蝴蝶結時為確保正面朝上，慣用手應從 ______ 方穿出。", ans: "下" },
    { id: "f46", target: ["sooth"], q: "從嬰兒車抱起寶寶前，應先脫一邊袖子往前壓住寶寶的 ______ 包覆身體防驚嚇。", ans: "手" },
    { id: "f47", target: ["photo", "sooth"], q: "辰妍國際的企業願景：「讓影像 ______ 生命的美好。」", ans: "循環" },
    { id: "f48", target: ["photo", "sooth"], q: "拍攝前，必須與客戶預約後續的「______ 日期」。", ans: "挑片" },
    { id: "f49", target: ["photo", "sooth"], q: "遇到家長頻繁側拍，應引導家長至側邊的「______ 視角」以免擋光。", ans: "VIP專屬" },
    { id: "f50", target: ["photo", "sooth"], q: "發布社群前必須確認客戶已簽署「______ 同意書」。", ans: "肖像權" },
    { id: "f51", target: ["photo", "sooth"], q: "若家長急需彌月卡照片，應上傳至 ERP 的「______ 提前交件」資料夾。", ans: "02" },
    { id: "f52", target: ["photo", "sooth"], q: "拍攝結束後需在訂單上填寫頭尾照片的 ______ 與編號。", ans: "時間" },
    { id: "f53", target: ["photo", "sooth"], q: "對擺姿有分歧時，決策應以 ______ 師的生理評估為主。", ans: "安撫" },
    { id: "f54", target: ["photo", "sooth"], q: "上傳NAS並兩人核對無誤後，才可 ______ 記憶卡。", ans: "格式化" },
    { id: "f55", target: ["photo", "sooth"], q: "客戶評分中，「二寶以上，意見多、嫌棄表情」屬於 ______ 分。", ans: "1" },
    { id: "f56", target: ["photo", "sooth"], q: "寶寶評分中，「特殊姿勢、不哭不鬧、有表情」屬於 ______ 分。", ans: "5" },
    { id: "f57", target: ["photo", "sooth"], q: "在色輪上相鄰的三色或四色組合，稱為 ______ 配色法。", ans: "相似色" },
    { id: "f58", target: ["photo"], q: "濾圖標準中，對焦點若不在寶寶的 ______，則必須刪除(刻意脫焦除外)。", ans: "前眼" },
    { id: "f59", target: ["photo", "sooth"], q: "團隊出勤時，攝影師與安撫師應隨時保持良好的 ______ 交流，形成默契。", ans: "眼神" },
    { id: "f60", target: ["photo", "sooth"], q: "在客戶家中需要移動家具時，第一準則是務必先徵求客戶 ______。", ans: "同意" }
  ],
  short: [
    // --- 攝影專屬題 ---
    { id: "s1", target: ["photo"], q: "【光源控制SOP】小詩琦團隊出機時，針對「環境光（如窗光、室內燈）」與「攜帶燈具」有何嚴格規定？", refAns: "絕對禁止使用現場環境光，必須拉上窗簾並關閉室內燈阻擋環境光源。全程僅能使用團隊攜帶的「兩盞LED持續燈（主燈與跳燈）」進行控光，以確保光線的純淨度與色溫穩定。" },
    { id: "s2", target: ["photo"], q: "【焦段運用限制】在僅配備「24-70mm F2.8」變焦鏡頭且無微距鏡的狀況下，請分別說明拍攝「全身」、「半身」與「睫毛特寫」時應對應使用的焦段與操作技巧。", refAns: "全身：使用 35mm 焦段。半身：使用 50mm 焦段。特寫：將鏡頭轉至最望遠端 70mm，開啟最大光圈 f/2.8，攝影師靠近寶寶至鏡頭的「最短對焦距離」極限進行拍攝，利用長焦距營造壓縮感與淺景深。" },
    { id: "s3", target: ["photo"], q: "【曝光調整順序】使用LED燈拍攝時，若發現畫面亮度不足，請依序列出 SOP 規定的「4個調整優先順序」。", refAns: "1.優先調高 ISO（建議極限至1600）。2.調高 LED燈具出力值。3.開大光圈（極限至 f/2.8）。4.放慢快門速度（但絕對不得低於 1/125s 以防頻閃與手震）。" },
    { id: "s5", target: ["photo"], q: "【白平衡校準】請說明使用「小詩琦特製小白袋」設定自訂白平衡的正確時機與操作步驟，以及小白袋的外觀禁忌。", refAns: "時機：每次更換拍攝場景、改變燈位或更換隔離衣時。步驟：關閉環境光，開啟LED燈。將小白袋平放於寶寶即將受光的位置拍攝滿版畫面，設為機身白平衡基準。禁忌：表面絕對不可有摺痕、折線或明顯污漬。" },
    { id: "s9", target: ["photo"], q: "【跳燈架設禁忌】雙LED燈架設中，關於「跳燈」的位置與高度，請列出兩項絕對會破壞畫面的 NG（錯誤）設定。", refAns: "1.跳燈高度超過主燈柔光傘的上緣。2.跳燈位置超前主燈，甚至放置於寶寶對面反打，導致畫面上出現不自然的「雙重影子」。" },
    { id: "s11", target: ["photo"], q: "【直出標準】請列出小詩琦要求的「00 直出 (P)」檔案必須符合的 4 個影像品質標準。", refAns: "1.曝光亮暗差距小，光線穩定。2.白平衡偏差少（依賴小白袋精準設定）。3.不需要再二次裁切/二構（精準構圖）。4.實景穿景狀況少（減少後期修補）。" },
    { id: "s19", target: ["photo"], q: "【合照燈光設定】若在月子中心拍攝合照，遇到空間極矮、主燈架無法伸高的狀況，為了避免陰影過重，可以採用哪一種燈光補救打法？", refAns: "可以採用「主燈反打 ＋ 跳燈打天花板」的方式來補亮暗面。藉由光線在天花板的漫射反射，能讓整體光線變得較為均勻，避免直打造成強烈生硬的影子。" },
    
    // --- 安撫與共用題 ---
    { id: "s4", target: ["sooth"], q: "【安撫 5S】請列出美國小兒科醫師提出的「新生兒安撫 5S 口訣」包含哪五項動作？", refAns: "包包巾 (Swaddling)、側身躺 (Side)、白噪音 (Shushing)、輕輕搖擺 (Swinging)、吸吮 (Sucking)。" },
    { id: "s6", target: ["sooth"], q: "【唇顎裂防護】拍攝唇顎裂寶寶時，在「道具選擇」與「安撫奶嘴」的使用上有何 SOP 禁忌？", refAns: "道具禁忌：嚴禁使用任何「兔子」相關的帽飾與玩偶，道具亦不可壓迫到患處。奶嘴禁忌：中重度顎裂寶寶易嗆咳或脹氣，多數不建議使用安撫奶嘴，且嚴禁長時間吸吮。" },
    { id: "s7", target: ["sooth"], q: "【無肛症拍攝】遇到患有「無肛症(合併造口/排泄袋)」的寶寶，在服裝挑選與擺姿（如側躺）上有何注意事項？", refAns: "服裝：以連身衣為主；若穿兩截式，褲頭鬆緊帶絕對不可勒到造口與開口範圍。擺姿：若需側躺，只能躺「非患側」。需極度留意絕對不可壓迫到造口或排泄物袋。" },
    { id: "s8", target: ["sooth"], q: "【骨折與脫臼】寶寶若有「先天性鎖骨骨折」或「髖關節脫臼」，在換裝（穿脫衣褲）與抱起時的 SOP 規定為何？", refAns: "換裝口訣：「先穿患側，後脫患側」。抱起與擺姿：抱起時必須從頭、頸、背、臀部整體平穩托起。絕對嚴禁單獨抬手、拉扯腿部或扭轉髖關節。" },
    { id: "s10", target: ["sooth"], q: "【白噪音規範】播放白噪音時，SOP 規定的「音量」與「距離」限制為何？原因是什麼？", refAns: "音量：控制在 50~70 分貝內。距離：聲源需與寶寶保持至少 2 公尺的距離。原因：避免過大的音量與過近的距離對新生兒脆弱的聽力與腦部發育造成永久性傷害。" },
    { id: "s12", target: ["photo", "sooth"], q: "【業績與挑片目標】小詩琦的平均客單價目標為 1.8 萬元。為了達成此目標，SOP 要求單場的「一挑張數」必須達到幾張？這與「11種視覺變化」有何關聯？", refAns: "一挑張數目標：40~45張。關聯：標準流程能產生 11 種視覺變化。若每一個視覺變化客戶願意挑選 4 張，11 x 4 = 44 張，就能輕鬆跨越門檻，進而高機率達成業績目標。" },
    { id: "s13", target: ["photo", "sooth"], q: "【時間管理極限】一個標準新生兒拍攝案件，SOP 規定必須在多少分鐘內完成？若安撫單一高難度造型超過5分鐘無效，該如何處置？", refAns: "時間：必須在 50-60 分鐘內完成。處置：啟動「果斷放棄機制」，立刻停止高難度動作，切換回備用且最高安全感的「全包裹」造型，以守住時間底線與保護寶寶情緒。" },
    { id: "s14", target: ["photo", "sooth"], q: "【團隊溝通分歧】在客戶家中，若攝影師覺得畫面需要某個姿勢，但安撫師評估寶寶肌肉緊繃不適合，此時應如何溝通？最終聽誰的？", refAns: "絕對不可以在客戶面前發生口角爭執，應透過眼神或極微小的耳語溝通。決策必須以「安撫師」的生理評估為主，貫徹「安全大於畫面」的核心準則，攝影師需無條件配合放棄。" },
    { id: "s15", target: ["photo", "sooth"], q: "【交件資料夾】拍攝回店後歸檔，請說明「00」、「02」與「05」三個資料夾分別的用途。", refAns: "00直出(P)：上傳原圖只補穿景的標準檔案。02提前交件(1P)：針對家長急需彌月卡，提前挑選上傳的 1 張精修照片。05肖像權同意書：上傳客戶已簽署的訂單正反面照片。" },
    { id: "s16", target: ["photo", "sooth"], q: "【色彩學分類】在色輪上相鄰的三或四色組合，以及選擇對比最極端的顏色組合，分別稱為什麼？", refAns: "相鄰色組合稱為「相似色」配色法；對比極端的顏色組合稱為「互補色」組合。" },
    { id: "s17", target: ["photo", "sooth"], q: "【挑片時間說明】拍攝結束前，攝影師在現場與家長確認後續流程的SOP為何？為什麼不能隨意承諾成品的交件日期？", refAns: "應明確與客戶預約後續的「挑片時間」(2-3天內)。不能承諾交件日期是因為攝影師無權干涉後期修圖與客服排程，隨意承諾極易導致期待值落差與嚴重客訴。" },
    { id: "s18", target: ["sooth"], q: "【服裝尺寸認知】新生兒衣服尺寸分為 迷你、小、中、大、巨。請寫出「小」與「中」尺寸對應的寶寶體重區間。", refAns: "小：2900 - 3200 公克。中：3300 - 3500 公克。" },
    { id: "s20", target: ["photo", "sooth"], q: "【話題與禁忌】為了維持專業形象與良好氣氛，在與客戶聊天時，請列出 3 個 SOP 明文規定的「話題禁忌」。", refAns: "1.評論孩子的外貌與身形（如頭型、胖瘦）。2.探問家中經濟狀況或薪資。3.詢問爸媽的真實年齡。(宗教、政治黨派亦為絕對禁忌)。" }
  ],
  essay: [
    // --- 攝影專屬情境題 ---
    { id: "e1", target: ["photo"], q: "【光源衝突與談判】客廳有一大片絕美的落地窗自然光。客戶強烈要求：「外面陽光這麼美，我們就用自然光拍好嗎？」請依據SOP，論述你該如何委婉拒絕並說服客戶接受團隊燈光？", refAns: "「媽媽，您的落地窗光線真的很美！但自然光會隨著雲層瞬間改變亮度和色溫，容易讓寶寶膚色忽黃忽藍。我們專用的低溫LED柔光燈，不僅模擬最純淨陽光，還能修飾產後媽咪身形與隱藏寶寶泛紅。為了最高質感的作品，請容許我拉上窗簾為您打出專屬蘋果光，好嗎？」" },
    { id: "e2", target: ["photo"], q: "【無備機與快門卡死】拍攝全家福時相機快門突然死機，現場無備機，爸爸已站10分鐘顯得不耐煩。請寫出你當下完美的危機處理SOP與安撫話術。", refAns: "保持冷靜，拔電池重插記憶卡排障。「爸爸媽媽不好意思，剛連拍捕捉表情太密集，相機需要一分鐘散熱。請爸爸先坐下休息喝口水。為了確保接下來畫質完美，請給我一分鐘確認喔！」" },
    { id: "e4", target: ["photo"], q: "【鏡頭限制與構圖期望】你僅有24-70mm鏡頭，客戶拿出網紅的「睫毛微距數毛孔」極端照片要求照拍。該如何利用現有焦段應變並管理期待？", refAns: "「媽媽這照片很有趣！不過這種極端視角是特殊特效鏡頭拍的，有時會讓五官嚴重變形。小詩琦風格是純淨高級感，我會用頂級人像鏡頭拉到70mm端極度靠近寶寶，拍出帶有夢幻散景的精緻睫毛特寫，充滿柔和藝術感，我們試試看！」" },
    { id: "e6", target: ["photo"], q: "【產婦容貌焦慮與光線修飾】產後媽媽拒絕拍全家福：「我現在太醜了，拍寶寶就好。」如何結合雙LED光線特性與高情商話術說服她？", refAns: "將主燈移至側後方形成側逆光顯瘦。「媽媽我完全懂產後的辛苦，但這是給寶寶未來的無價禮物。請相信我的打光魔法，會用特殊側逆光把您修飾得非常柔和顯瘦。您甚至不用看鏡頭，閉眼聞著寶寶額頭就是最美畫面，試一張好嗎？」" },
    { id: "e8", target: ["photo"], q: "【白平衡災難與小白袋】月中護理師打開了黃色主燈，你忘記關掉繼續拍了20張且未用小白袋校準。這會對「00直出」與修圖造成什麼災難？預防SOP為何？", refAns: "災難：違反白平衡偏差少標準，產生「雙色溫污染」，膚色一邊白一邊蠟黃，後期幾乎無法拉回，修圖成本暴增甚至變廢片。預防：第一時間關閉黃光，若動到燈光必須強制拿出無折線小白袋放置受光處，重新自訂白平衡。" },
    { id: "e10", target: ["photo"], q: "【跳燈失誤與雙重影子】螢幕上發現寶寶鼻子出現極度不自然的「雙重影子」。請分析錯誤原因及現場調整解決方法？", refAns: "原因：跳燈架設錯誤，可能放太高(超過主燈傘上緣)或太靠前(對向反打)，違反單一光源邏輯。解決：立即將跳燈移至主燈正後方，並降低高度，確保僅作為背景與暗部柔化補光，不干涉主燈陰影。" },
    { id: "e14", target: ["photo"], q: "【器材受限與景深控制】在極小空間拍合照，光圈縮至f/4.5導致背景插座與摺痕超級清楚破壞畫面。不能換鏡頭下如何調整解決穿景雜亂？", refAns: "1.請爸媽抱著寶寶盡量往前走遠離背景。2.攝影師往後退，鏡頭轉至70mm望遠端，利用長焦壓縮感與淺景深虛化插座。3.主燈稍微移近爸媽，利用平方反比定律使主體亮、背景相對變暗來隱藏雜物。" },

    // --- 安撫與共用情境題 ---
    { id: "e3", target: ["photo", "sooth"], q: "【醫療情境：無肛症＋溢屎】拍攝無肛症寶寶時，排泄袋微滲漏弄髒背景。媽媽非常驚慌尷尬。攝影與安撫團隊該如何分工提供情緒價值？", refAns: "安撫師立即溫水輕點清理與更換備品；攝影師主動安撫化解尷尬：「媽媽完全不用緊張，這表示寶寶腸胃吸收得非常健康喔！這是很棒的財運！安撫師會用最輕柔方式清潔，我趁現在調整光線，您別擔心。」" },
    { id: "e5", target: ["photo", "sooth"], q: "【團隊溝通：擺姿的堅持與退讓】攝影師極度想拍「托腮趴姿」，但安撫師發現寶寶強烈抗拒，攝影師仍要求再試。會造成什麼後果？團隊默契該如何運作？", refAns: "後果：強硬操作會導致寶寶崩潰、破壞信任，導致拍攝失敗(0分)。運作：安撫師給予搖頭手勢，攝影師必須「無條件退讓」，切換回全包裹造型。攝影師向家長圓場：「寶寶不喜歡托腮很有主見喔！我們順應他換個超有安全感的包覆。」" },
    { id: "e7", target: ["sooth"], q: "【醫療情境：鎖骨骨折與高需求哭鬧】鎖骨骨折（右側）且極度缺乏安全感的1分哭鬧寶寶。請詳細規劃(1)安撫SOP (2)換裝SOP (3)造型取捨策略。", refAns: "(1)全程開啟白噪音，啟動最高強度5S全包裹。(2)嚴格遵守先穿右側、後脫右側，動作極度緩慢不拉扯。(3)果斷放棄需要打開雙手或趴姿的動作，全場以不同顏色裹巾變化為主，右手安全包覆在胸前。" },
    { id: "e9", target: ["photo", "sooth"], q: "【時間管理極限：1小時的抉擇】拍攝第45分鐘，準備換第2套服裝時寶寶大便狂哭，全家福還沒拍。身為主攝影師，如何指揮動態時間軸保住業績與體驗？", refAns: "保全家福，放棄第2套服裝。請安撫師溫水洗臀(5分鐘)，處理完後絕對不可強穿第2套，直接用最安穩布巾簡單包覆(1分鐘)。剩下9分鐘立刻邀請父母入鏡完成合照互動(達11種變化)。準時60分鐘收工保護寶寶。" },
    { id: "e11", target: ["photo", "sooth"], q: "【業績導向與拍攝策略】遇到無表情的3分寶寶且媽媽表明「只想拿贈送的一張不想多花錢」。如何在不強迫推銷下利用SOP與情緒引導逆轉消費意願？", refAns: "放棄言語推銷，徹底執行3裹巾2服裝的色彩衝擊。專注拍睫毛、小腳丫、捏手指等生命細節特寫。合照時引導爸媽深情互動營造催淚氛圍。客戶看到這些自己拍不出來、充滿情緒張力的幾十張精緻素材，自然捨不得刪而提升客單價。" },
    { id: "e12", target: ["photo", "sooth"], q: "【客訴預防：修圖期待值管理】寶寶臉長滿毒性紅斑與生理性脫皮。阿嬤心疼問：「紅紅花花照片能看嗎？不要修得假假的喔！」該如何專業回應確立修圖底線？", refAns: "「阿嬤您內行，這叫毒性紅斑跟胎脂脫落，表示寶寶足月很健康！我們專業修圖團隊會把這些暫時性紅疹脫皮修飾乾淨柔嫩。但為了保留真實生命印記，像胎記或雙眼皮會保留。保證修完像天然蘋果肌一樣高級不假，請放心期待！」" },
    { id: "e13", target: ["photo", "sooth"], q: "【唇顎裂寶寶的特殊應對】遇到極度焦慮自卑、帶著中度唇顎裂寶寶的新手父母。團隊從打招呼、道具、燈光與視角該如何給予最高規格溫暖體驗？", refAns: "態度：自然熱情不盯患處，狂讚漂亮部位(如眼睛大)。道具：絕不拿兔子相關物品。燈光視角：用70mm端對焦清澈眼睛，主燈柔光稍微「側臉或俯拍」避開患處正面，多拍包裹全身與大手牽小手。「寶寶眼睛真的會說話，這絕對是無價紀錄！」" },
    { id: "e15", target: ["photo", "sooth"], q: "【設備與安全：變壓器與電線危機】貪圖方便將變壓器懸空，且電線橫跨動線。請從安全防護角度檢討災難性後果，並寫出正確架設規範。", refAns: "後果：懸空導致燈架重心不穩易倒塌砸傷寶寶；橫跨動線極易絆倒抱寶寶的安撫師或產婦，造成重傷與公關危機。正確規範：變壓器必須固定於燈架最下方作配重。插座在哪燈就在哪側，電線沿牆邊走，絕不可橫跨拍攝區，必要時貼牆用延長線。" },
    { id: "e16", target: ["sooth"], q: "【動態時間軸：安撫師的補位】攝影師正耗費3分鐘調整場景光線，寶寶躺在推車上。身為安撫師，為了不浪費這黃金3分鐘，此時SOP標準動作與溝通任務是？", refAns: "動作：絕對不能發呆。應同步為寶寶進行下一套服裝或底層裹巾的預先包裹準備，並觀察呼吸。溝通：趁空檔與家長軟性聊天「媽媽寶寶剛表現超棒！趁攝影師調光我們聊聊寶寶喝多少奶？」降低家長焦慮並收集門市評分資訊。" },
    { id: "e17", target: ["photo", "sooth"], q: "【隱私與社群道德】拍到一張光影極神的裸身照但不小心露出寶寶生殖器官。客戶已簽肖像權，你興奮想立刻發IG。請依據SOP指出錯誤並說明正確流程。", refAns: "錯誤：即使有肖像權，也嚴禁發布未修飾露出私密部位的照片，這是侵犯隱私且違背道德。正確流程：必須先送交後期修圖團隊，利用PS巧妙遮蔽、霧化或柔化處理隱藏私密部位，確認符合純淨美好標準後才可上傳宣傳。" },
    { id: "e18", target: ["sooth"], q: "【白噪音的反對與衛教】準備開白噪音(60分貝)，阿公阻止：「沙沙沙太吵會把金孫耳朵吵壞！」請運用醫學知識溫和向阿公衛教說明。", refAns: "「阿公您真的很疼孫子！這叫白噪音，是模擬媽媽肚子裡羊水跟血流的聲音，能給寶寶安全感不哭。我們的音量嚴格控制在60分貝，像講話聲音一樣，距離也拉很開，絕對安全保護聽力，阿公我們試一分鐘看看效果好嗎？」" },
    { id: "e19", target: ["photo", "sooth"], q: "【直出標準與色彩學應用】拍攝明顯黃疸的寶寶。請運用「相似色」與「分裂互補色」概念，論述如何挑選裹巾與背景色以避開地雷維持高質感？", refAns: "避開地雷：絕對避開大地色、黃色、橘色等「相似色」，否則會讓膚色混為一體更顯蠟黃。色彩應用：運用「分裂互補色」或冷色調(如灰藍、薄荷綠、淡紫)來中和。冷色調能與偏黃膚色產生對比分離，讓臉部跳脫顯白皙，提升層次感。" },
    { id: "e20", target: ["photo", "sooth"], q: "【品牌價值實踐】艱難拍攝後寶寶吐奶、媽媽傷口痛皺眉。離開月子中心前，你按照SOP做了一套結尾服務，請論述具體動作與話術，成功扭轉疲憊實踐品牌願景？", refAns: "動作：安穩放回寶寶並與護理師交接膚況吐奶，將場地復原。話術走到床邊：「媽媽今天辛苦了傷口還在痛。寶寶雖然吐奶但非常勇敢！我們捕捉到他看著您的特寫充滿愛我好感動。您好好休息，精修交給我們。謝謝您把重要時刻交給我們！」" }
  ]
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
  
  /* 職位選擇器樣式 */
  .role-selector { display: flex; gap: 15px; margin-bottom: 25px; }
  .role-label { flex: 1; padding: 15px; text-align: center; border: 1px solid #333; border-radius: 6px; cursor: pointer; transition: 0.2s; font-weight: bold; background: #0a0a0a; color: #888; }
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
  const shuffled = [...array].sort(() => 0.5 - Math.random());
  // 🛡️ 動態防呆：若該職位題庫數小於預定抽取數，則自動取最大可用題數避免當機
  return shuffled.slice(0, Math.min(count, array.length));
};

export default function App() {
  type Stage = "login" | "exam" | "grading_gate" | "grading" | "result";
  const [stage, setStage] = useState<Stage>("login");
  
  const [userName, setUserName] = useState("");
  const [userRole, setUserRole] = useState<"photo" | "sooth">("photo");
  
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

  const handleStartExam = () => {
    if (!userName.trim()) { alert("請輸入受測者姓名！"); return; }
    
    // 👑 標籤分流引擎：自動過濾出符合該職位 (含共同題) 的題庫池
    const getAvailableQuestions = (pool: any[]) => {
      return pool.filter(q => userRole === "photo" || q.target.includes("sooth"));
    };

    setPaper({
      mcq: shuffleAndPick(getAvailableQuestions(QUESTION_BANK.mcq), 20),
      fill: shuffleAndPick(getAvailableQuestions(QUESTION_BANK.fill), 10),
      short: shuffleAndPick(getAvailableQuestions(QUESTION_BANK.short), 3),
      essay: shuffleAndPick(getAvailableQuestions(QUESTION_BANK.essay), 3)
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
  
  const roleName = userRole === "photo" ? "攝影師" : "安撫師";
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
            
            <div style={{ textAlign: 'left', color: '#aaa', fontSize: '0.9rem', marginBottom: '25px', lineHeight: 1.8 }}>
              <p>📌 <b>考核與計分規範：</b></p>
              <p>• 系統將依據您選擇的職位，智慧抽取專屬與共同考題。</p>
              <p>• 測驗與閱卷途中嚴禁重整網頁，否則成績直接歸零。</p>
            </div>

            <div className="role-selector">
              <label className={`role-label ${userRole === "photo" ? "active" : ""}`}>
                <input type="radio" value="photo" checked={userRole === "photo"} onChange={() => setUserRole("photo")} />
                📷 攝影師考核
              </label>
              <label className={`role-label ${userRole === "sooth" ? "active" : ""}`}>
                <input type="radio" value="sooth" checked={userRole === "sooth"} onChange={() => setUserRole("sooth")} />
                🍼 安撫師考核
              </label>
            </div>

            <input className="input-field" placeholder="請輸入受測者姓名" value={userName} onChange={e => setUserName(e.target.value)} />
            <button className="btn" onClick={handleStartExam}>開始測驗</button>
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
            {stage === "exam" ? `${roleName} 培訓測驗中` : stage === "grading" ? "主管閱卷評分系統" : `${roleName} 考核成績報告`}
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

          <h2 className="section-title">一、選擇題 (每題3分)</h2>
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

          <h2 className="section-title">二、填空題 (每題4分)</h2>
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

          <h2 className="section-title">三、問答題 (建議滿分10分/題)</h2>
          {paper.short.map((q, i) => {
            const isReadonly = stage !== "exam";
            return (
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
            );
          })}

          <h2 className="section-title">四、申論情境題 (建議滿分20分/題)</h2>
          {paper.essay.map((q, i) => {
            const isReadonly = stage !== "exam";
            return (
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
            );
          })}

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