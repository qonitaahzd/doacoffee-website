(() => {
/* DOA COFFEE — shared interactions and offline translation dictionary. */
const translations = {
  "t1": {
    "id": "Semua Varian",
    "en": "All varieties",
    "zh": "全部品种"
  },
  "t2": {
    "id": "Specialty Arabica",
    "en": "Specialty Arabica",
    "zh": "精品阿拉比卡"
  },
  "t3": {
    "id": "Fine Robusta",
    "en": "Fine Robusta",
    "zh": "优质罗布斯塔"
  },
  "t4": {
    "id": "Rare Varietal / Wine",
    "en": "Rare varieties / Wine",
    "zh": "稀有品种 / 酒香"
  },
  "t5": {
    "id": "Katalog Resmi 2026",
    "en": "Official Catalog 2026",
    "zh": "2026官方产品目录"
  },
  "t6": {
    "id": "Katalog Kopi Signature Argopuro",
    "en": "Argopuro Signature Coffee Catalog",
    "zh": "阿尔戈普罗招牌咖啡目录"
  },
  "t7": {
    "id": "Kemasan Pouch Aluminium Foil Bersertifikasi (Ukuran Standard 200 Gram) – Fresh Roasted Daily. Pesan langsung tanpa registrasi rumit via WhatsApp Resmi DOA COFFEE.",
    "en": "Certified aluminum foil pouch packaging (standard 200 g) — fresh roasted daily. Order directly through the official DOA COFFEE WhatsApp, without complicated registration.",
    "zh": "认证铝箔袋包装（标准200克）——每日新鲜烘焙。通过DOA COFFEE官方WhatsApp直接订购，无需复杂注册。"
  },
  "t8": {
    "id": "Menerima Pengiriman ke Seluruh Indonesia & Layanan Delivery Local Bondowoso 24 Jam",
    "en": "Shipping across Indonesia & 24-hour local delivery in Bondowoso",
    "zh": "印度尼西亚全国配送及邦多沃索24小时本地配送"
  },
  "t9": {
    "id": "Perpaduan rasa manis, aroma citrus segar, dan keasaman seimbang khas varietal langka.",
    "en": "Sweetness, fresh citrus aroma and balanced acidity characteristic of this rare variety.",
    "zh": "甜味、清新的柑橘香气和均衡酸度，展现稀有品种特色。"
  },
  "t10": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t11": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t12": {
    "id": "Karakter kopi Arabika istimewa, cita rasa sangat lembut, aroma khas, dan kepekatan kompleks.",
    "en": "An exceptional Arabica with a very smooth taste, distinctive aroma and complex richness.",
    "zh": "优质阿拉比卡咖啡，口感柔和，香气独特，层次丰富。"
  },
  "t13": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t14": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t15": {
    "id": "Pengeringan buah ceri utuh, mempertahankan karakter fruity segar dan rasa manis alami.",
    "en": "Whole-cherry drying retains a fresh fruity character and natural sweetness.",
    "zh": "整颗咖啡果干燥，保留清新的果香与天然甜味。"
  },
  "t16": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t17": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t18": {
    "id": "Karakter kuat, body tebal pekat, keasaman rendah, serta aroma nutty khas pemanggangan presisi.",
    "en": "Bold character, full body, low acidity and a nutty aroma from precise roasting.",
    "zh": "浓郁饱满、低酸度，精细烘焙带来坚果香气。"
  },
  "t19": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t20": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t21": {
    "id": "Fermentasi khusus, sentuhan fruity intens, aroma kompleks khas wine tanpa kandungan alkohol.",
    "en": "Special fermentation, intense fruitiness and a complex wine-like aroma without alcohol.",
    "zh": "特殊发酵带来浓郁果香和复杂的葡萄酒般香气，不含酒精。"
  },
  "t22": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t23": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t24": {
    "id": "Perpaduan nuansa buah-buahan eksotis, keasaman unik, dan aroma rempah alami yang kaya.",
    "en": "Exotic fruit nuances, distinctive acidity and rich natural spice aromas.",
    "zh": "异域果香、独特酸度与丰富的天然香料气息。"
  },
  "t25": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t26": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t27": {
    "id": "Kejernihan rasa tinggi, karakter bersih, keasaman cerah (bright acidity), dan kesan elegan.",
    "en": "High clarity, clean character, bright acidity and an elegant finish.",
    "zh": "风味清晰纯净，酸度明亮，余韵优雅。"
  },
  "t28": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t29": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t30": {
    "id": "Dipetik khusus dari ceri kuning matang pohon, menghasilkan rasa manis madu alami dan aroma menyegarkan.",
    "en": "Selected from ripe yellow cherries, producing natural honey sweetness and a refreshing aroma.",
    "zh": "精选成熟黄色咖啡果，带来自然蜂蜜甜味与清新香气。"
  },
  "t31": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t32": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t33": {
    "id": "Wholesale / Cafe Supplier",
    "en": "Wholesale / Cafe Supplier",
    "zh": "批发 / 咖啡馆供应"
  },
  "t34": {
    "id": "Butuh Kemasan Bulk (1Kg) atau Pasokan Kedai Kopi?",
    "en": "Need bulk packaging (1 kg) or coffee shop supplies?",
    "zh": "需要1公斤大包装或咖啡馆供应？"
  },
  "t35": {
    "id": "Dapatkan katalog harga grosir khusus B2B dan layanan kustom profil roasting sesuai kebutuhan coffee shop Anda.",
    "en": "Get special B2B wholesale prices and roasting profiles tailored to your coffee shop.",
    "zh": "获取B2B批发优惠价格及适合咖啡馆的定制烘焙方案。"
  },
  "t36": {
    "id": "Hubungi Tim Wholesale ➔",
    "en": "Contact Wholesale ➔",
    "zh": "联系批发团队 ➔"
  },
  "t37": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t38": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t39": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t40": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t41": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t42": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t43": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t44": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t45": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t46": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t47": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t48": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t49": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t50": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t51": {
    "id": "Semua Varian",
    "en": "All varieties",
    "zh": "全部品种"
  },
  "t52": {
    "id": "Specialty Arabica",
    "en": "Specialty Arabica",
    "zh": "精品阿拉比卡"
  },
  "t53": {
    "id": "Fine Robusta",
    "en": "Fine Robusta",
    "zh": "优质罗布斯塔"
  },
  "t54": {
    "id": "Rare Varietal / Wine",
    "en": "Rare varieties / Wine",
    "zh": "稀有品种 / 酒香"
  },
  "t55": {
    "id": "Katalog Resmi 2026",
    "en": "Official Catalog 2026",
    "zh": "2026官方产品目录"
  },
  "t56": {
    "id": "Katalog Kopi Signature Argopuro",
    "en": "Argopuro Signature Coffee Catalog",
    "zh": "阿尔戈普罗招牌咖啡目录"
  },
  "t57": {
    "id": "Kemasan Pouch Aluminium Foil Bersertifikasi (Ukuran Standard 200 Gram) – Fresh Roasted Daily. Pesan langsung tanpa registrasi rumit via WhatsApp Resmi DOA COFFEE.",
    "en": "Certified aluminum foil pouch packaging (standard 200 g) — fresh roasted daily. Order directly through the official DOA COFFEE WhatsApp, without complicated registration.",
    "zh": "认证铝箔袋包装（标准200克）——每日新鲜烘焙。通过DOA COFFEE官方WhatsApp直接订购，无需复杂注册。"
  },
  "t58": {
    "id": "Menerima Pengiriman ke Seluruh Indonesia & Layanan Delivery Local Bondowoso 24 Jam",
    "en": "Shipping across Indonesia & 24-hour local delivery in Bondowoso",
    "zh": "印度尼西亚全国配送及邦多沃索24小时本地配送"
  },
  "t59": {
    "id": "Fermentasi khusus, sentuhan fruity intens, aroma kompleks khas wine tanpa kandungan alkohol.",
    "en": "Special fermentation, intense fruitiness and a complex wine-like aroma without alcohol.",
    "zh": "特殊发酵带来浓郁果香和复杂的葡萄酒般香气，不含酒精。"
  },
  "t60": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t61": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t62": {
    "id": "Karakter kopi Arabika istimewa, cita rasa sangat lembut, aroma khas, dan kepekatan kompleks.",
    "en": "An exceptional Arabica with a very smooth taste, distinctive aroma and complex richness.",
    "zh": "优质阿拉比卡咖啡，口感柔和，香气独特，层次丰富。"
  },
  "t63": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t64": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t65": {
    "id": "Pengeringan buah ceri utuh, mempertahankan karakter fruity segar dan rasa manis alami.",
    "en": "Whole-cherry drying retains a fresh fruity character and natural sweetness.",
    "zh": "整颗咖啡果干燥，保留清新的果香与天然甜味。"
  },
  "t66": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t67": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t68": {
    "id": "Kejernihan rasa tinggi, karakter bersih, keasaman cerah (bright acidity), dan kesan elegan.",
    "en": "High clarity, clean character, bright acidity and an elegant finish.",
    "zh": "风味清晰纯净，酸度明亮，余韵优雅。"
  },
  "t69": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t70": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t71": {
    "id": "Wholesale / Cafe Supplier",
    "en": "Wholesale / Cafe Supplier",
    "zh": "批发 / 咖啡馆供应"
  },
  "t72": {
    "id": "Butuh Kemasan Bulk (1Kg) atau Pasokan Kedai Kopi?",
    "en": "Need bulk packaging (1 kg) or coffee shop supplies?",
    "zh": "需要1公斤大包装或咖啡馆供应？"
  },
  "t73": {
    "id": "Dapatkan katalog harga grosir khusus B2B dan layanan kustom profil roasting sesuai kebutuhan coffee shop Anda.",
    "en": "Get special B2B wholesale prices and roasting profiles tailored to your coffee shop.",
    "zh": "获取B2B批发优惠价格及适合咖啡馆的定制烘焙方案。"
  },
  "t74": {
    "id": "Hubungi Tim Wholesale ➔",
    "en": "Contact Wholesale ➔",
    "zh": "联系批发团队 ➔"
  },
  "t75": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t76": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t77": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t78": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t79": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t80": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t81": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t82": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t83": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t84": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t85": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t86": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t87": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t88": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t89": {
    "id": "Semua Varian",
    "en": "All varieties",
    "zh": "全部品种"
  },
  "t90": {
    "id": "Specialty Arabica",
    "en": "Specialty Arabica",
    "zh": "精品阿拉比卡"
  },
  "t91": {
    "id": "Fine Robusta",
    "en": "Fine Robusta",
    "zh": "优质罗布斯塔"
  },
  "t92": {
    "id": "Rare Varietal / Wine",
    "en": "Rare varieties / Wine",
    "zh": "稀有品种 / 酒香"
  },
  "t93": {
    "id": "Katalog Resmi 2026",
    "en": "Official Catalog 2026",
    "zh": "2026官方产品目录"
  },
  "t94": {
    "id": "Katalog Kopi Signature Argopuro",
    "en": "Argopuro Signature Coffee Catalog",
    "zh": "阿尔戈普罗招牌咖啡目录"
  },
  "t95": {
    "id": "Kemasan Pouch Aluminium Foil Bersertifikasi (Ukuran Standard 200 Gram) – Fresh Roasted Daily. Pesan langsung tanpa registrasi rumit via WhatsApp Resmi DOA COFFEE.",
    "en": "Certified aluminum foil pouch packaging (standard 200 g) — fresh roasted daily. Order directly through the official DOA COFFEE WhatsApp, without complicated registration.",
    "zh": "认证铝箔袋包装（标准200克）——每日新鲜烘焙。通过DOA COFFEE官方WhatsApp直接订购，无需复杂注册。"
  },
  "t96": {
    "id": "Menerima Pengiriman ke Seluruh Indonesia & Layanan Delivery Local Bondowoso 24 Jam",
    "en": "Shipping across Indonesia & 24-hour local delivery in Bondowoso",
    "zh": "印度尼西亚全国配送及邦多沃索24小时本地配送"
  },
  "t97": {
    "id": "Karakter kuat, body tebal pekat, keasaman rendah, serta aroma nutty khas pemanggangan presisi.",
    "en": "Bold character, full body, low acidity and a nutty aroma from precise roasting.",
    "zh": "浓郁饱满、低酸度，精细烘焙带来坚果香气。"
  },
  "t98": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t99": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t100": {
    "id": "Wholesale / Cafe Supplier",
    "en": "Wholesale / Cafe Supplier",
    "zh": "批发 / 咖啡馆供应"
  },
  "t101": {
    "id": "Butuh Kemasan Bulk (1Kg) atau Pasokan Kedai Kopi?",
    "en": "Need bulk packaging (1 kg) or coffee shop supplies?",
    "zh": "需要1公斤大包装或咖啡馆供应？"
  },
  "t102": {
    "id": "Dapatkan katalog harga grosir khusus B2B dan layanan kustom profil roasting sesuai kebutuhan coffee shop Anda.",
    "en": "Get special B2B wholesale prices and roasting profiles tailored to your coffee shop.",
    "zh": "获取B2B批发优惠价格及适合咖啡馆的定制烘焙方案。"
  },
  "t103": {
    "id": "Hubungi Tim Wholesale ➔",
    "en": "Contact Wholesale ➔",
    "zh": "联系批发团队 ➔"
  },
  "t104": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t105": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t106": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t107": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t108": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t109": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t110": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t111": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t112": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t113": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t114": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t115": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t116": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t117": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t118": {
    "id": "Semua Varian",
    "en": "All varieties",
    "zh": "全部品种"
  },
  "t119": {
    "id": "Specialty Arabica",
    "en": "Specialty Arabica",
    "zh": "精品阿拉比卡"
  },
  "t120": {
    "id": "Fine Robusta",
    "en": "Fine Robusta",
    "zh": "优质罗布斯塔"
  },
  "t121": {
    "id": "Rare Varietal / Wine",
    "en": "Rare varieties / Wine",
    "zh": "稀有品种 / 酒香"
  },
  "t122": {
    "id": "Katalog Resmi 2026",
    "en": "Official Catalog 2026",
    "zh": "2026官方产品目录"
  },
  "t123": {
    "id": "Katalog Kopi Signature Argopuro",
    "en": "Argopuro Signature Coffee Catalog",
    "zh": "阿尔戈普罗招牌咖啡目录"
  },
  "t124": {
    "id": "Kemasan Pouch Aluminium Foil Bersertifikasi (Ukuran Standard 200 Gram) – Fresh Roasted Daily. Pesan langsung tanpa registrasi rumit via WhatsApp Resmi DOA COFFEE.",
    "en": "Certified aluminum foil pouch packaging (standard 200 g) — fresh roasted daily. Order directly through the official DOA COFFEE WhatsApp, without complicated registration.",
    "zh": "认证铝箔袋包装（标准200克）——每日新鲜烘焙。通过DOA COFFEE官方WhatsApp直接订购，无需复杂注册。"
  },
  "t125": {
    "id": "Menerima Pengiriman ke Seluruh Indonesia & Layanan Delivery Local Bondowoso 24 Jam",
    "en": "Shipping across Indonesia & 24-hour local delivery in Bondowoso",
    "zh": "印度尼西亚全国配送及邦多沃索24小时本地配送"
  },
  "t126": {
    "id": "Perpaduan rasa manis, aroma citrus segar, dan keasaman seimbang khas varietal langka.",
    "en": "Sweetness, fresh citrus aroma and balanced acidity characteristic of this rare variety.",
    "zh": "甜味、清新的柑橘香气和均衡酸度，展现稀有品种特色。"
  },
  "t127": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t128": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t129": {
    "id": "Perpaduan nuansa buah-buahan eksotis, keasaman unik, dan aroma rempah alami yang kaya.",
    "en": "Exotic fruit nuances, distinctive acidity and rich natural spice aromas.",
    "zh": "异域果香、独特酸度与丰富的天然香料气息。"
  },
  "t130": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t131": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t132": {
    "id": "Dipetik khusus dari ceri kuning matang pohon, menghasilkan rasa manis madu alami dan aroma menyegarkan.",
    "en": "Selected from ripe yellow cherries, producing natural honey sweetness and a refreshing aroma.",
    "zh": "精选成熟黄色咖啡果，带来自然蜂蜜甜味与清新香气。"
  },
  "t133": {
    "id": "UKURAN 200G",
    "en": "SIZE 200G",
    "zh": "规格 200克"
  },
  "t134": {
    "id": "Pesan via WA ➔",
    "en": "Order via WA ➔",
    "zh": "WhatsApp订购 ➔"
  },
  "t135": {
    "id": "Wholesale / Cafe Supplier",
    "en": "Wholesale / Cafe Supplier",
    "zh": "批发 / 咖啡馆供应"
  },
  "t136": {
    "id": "Butuh Kemasan Bulk (1Kg) atau Pasokan Kedai Kopi?",
    "en": "Need bulk packaging (1 kg) or coffee shop supplies?",
    "zh": "需要1公斤大包装或咖啡馆供应？"
  },
  "t137": {
    "id": "Dapatkan katalog harga grosir khusus B2B dan layanan kustom profil roasting sesuai kebutuhan coffee shop Anda.",
    "en": "Get special B2B wholesale prices and roasting profiles tailored to your coffee shop.",
    "zh": "获取B2B批发优惠价格及适合咖啡馆的定制烘焙方案。"
  },
  "t138": {
    "id": "Hubungi Tim Wholesale ➔",
    "en": "Contact Wholesale ➔",
    "zh": "联系批发团队 ➔"
  },
  "t139": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t140": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t141": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t142": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t143": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t144": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t145": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t146": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t147": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t148": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t149": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t150": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t151": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t152": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t153": {
    "id": "🌱 Petik Merah • Lereng Argopuro 1.400 MDPL",
    "en": "🌱 Ripe cherries • Argopuro slopes 1,400 m",
    "zh": "🌱 成熟红果 • 阿尔戈普罗山坡 海拔1400米"
  },
  "t154": {
    "id": "Cerita Kopi Pegunungan",
    "en": "Coffee Stories from the",
    "zh": "山地咖啡故事"
  },
  "t155": {
    "id": "Mengangkat potensi kopi lokal Bondowoso sejak 2014. Dipetik merah sempurna, disangrai presisi, dan disajikan dengan kehangatan doa dari lereng pegunungan.",
    "en": "Celebrating local Bondowoso coffee since 2014. Perfectly ripe cherries, precisely roasted, and served with the warmth of prayer from the mountains.",
    "zh": "自2014年推广邦多沃索本地咖啡。精选成熟红果，精细烘焙，将山间的温暖祝福呈现在每一杯。"
  },
  "t156": {
    "id": "Jelajahi Katalog Kopi ➔",
    "en": "Explore Coffee Catalog ➔",
    "zh": "探索咖啡目录 ➔"
  },
  "t157": {
    "id": "Cerita Kami",
    "en": "Our story",
    "zh": "我们的故事"
  },
  "t158": {
    "id": "PROFIL UTAMA // SINGLE ORIGIN",
    "en": "FEATURED PROFILE // SINGLE ORIGIN",
    "zh": "主打产品 // 单一产地"
  },
  "t159": {
    "id": "Proses:",
    "en": "Process:",
    "zh": "工艺："
  },
  "t160": {
    "id": "Elevasi:",
    "en": "Elevation:",
    "zh": "海拔："
  },
  "t161": {
    "id": "Pesan Varian Ini ➔",
    "en": "Order This Variety ➔",
    "zh": "订购此品种 ➔"
  },
  "t162": {
    "id": "PERJALANAN KAMI SINCE 2014",
    "en": "OUR JOURNEY SINCE 2014",
    "zh": "自2014年的发展历程"
  },
  "t163": {
    "id": "\"Secangkir Kopi Menginspirasi\"",
    "en": "\"An Inspiring Cup of Coffee\"",
    "zh": "“一杯启发灵感的咖啡”"
  },
  "t164": {
    "id": "Setiap butir kopi DOA COFFEE dipanen langsung dari kemitraan erat bersama kelompok tani lereng Argopuro, menjaga kualitas dari hulu hingga hilir.",
    "en": "Every DOA COFFEE bean is harvested through close partnerships with farmers on the Argopuro slopes, maintaining quality from farm to cup.",
    "zh": "DOA COFFEE的每颗咖啡豆均来自与阿尔戈普罗山坡农户的紧密合作，从种植到杯中保持品质。"
  },
  "t165": {
    "id": "Perjalanan Mengawal Kualitas Sejak 2014",
    "en": "A Journey of Quality Since 2014",
    "zh": "自2014年守护咖啡品质"
  },
  "t166": {
    "id": "DOA COFFEE tumbuh dari komitmen mendalam untuk membawa kejayaan kopi Argopuro Bondowoso ke tingkat nasional maupun internasional. Kami memberdayakan petani lokal melalui pemetikan presisi ceri merah matang, pengolahan pascapanen teruji, hingga penyangraian bernilai tinggi.",
    "en": "DOA COFFEE grew from a deep commitment to bringing Bondowoso Argopuro coffee to national and international markets. We empower local farmers through precise ripe-cherry picking, proven post-harvest processing and high-value roasting.",
    "zh": "DOA COFFEE致力于将邦多沃索阿尔戈普罗咖啡推向国内外市场。通过精准采摘成熟红果、成熟的采后加工与高品质烘焙赋能本地农户。"
  },
  "t167": {
    "id": "Berdiri & Berkelanjutan",
    "en": "Founded & growing",
    "zh": "成立与持续发展"
  },
  "t168": {
    "id": "Selengkapnya Tentang Kami ➔",
    "en": "More About Us ➔",
    "zh": "了解更多 ➔"
  },
  "t169": {
    "id": "PENCAPAIAN & GALERI",
    "en": "ACHIEVEMENTS & GALLERY",
    "zh": "成就与图库"
  },
  "t170": {
    "id": "Jejak Langkah DOA COFFEE",
    "en": "The DOA COFFEE Journey",
    "zh": "DOA COFFEE发展足迹"
  },
  "t171": {
    "id": "Pameran INACRAFT 2026",
    "en": "INACRAFT Exhibition 2026",
    "zh": "2026 INACRAFT展会"
  },
  "t172": {
    "id": "Membawa nama kopi Argopuro Bondowoso di panggung pameran kerajinan & komoditas terbesar Indonesia.",
    "en": "Bringing Bondowoso Argopuro coffee to Indonesia’s major craft and commodity exhibition.",
    "zh": "在印度尼西亚大型工艺品与商品展会上推广邦多沃索阿尔戈普罗咖啡。"
  },
  "t173": {
    "id": "Podcast Pecah Telur",
    "en": "Pecah Telur Podcast",
    "zh": "Pecah Telur播客"
  },
  "t174": {
    "id": "Liputan inspiratif perjalanan mendirikan DOA COFFEE dan memberdayakan komunitas petani lokal.",
    "en": "An inspiring story of founding DOA COFFEE and empowering local farmers.",
    "zh": "分享创立DOA COFFEE及赋能当地农户的故事。"
  },
  "t175": {
    "id": "Kolaborasi Kampus",
    "en": "University Collaboration",
    "zh": "高校合作"
  },
  "t176": {
    "id": "Riset dan pendampingan teknologi pascapanen bersama akademisi universitas ternama.",
    "en": "Research and post-harvest technology support with university academics.",
    "zh": "与高校研究人员开展采后技术研究与支持。"
  },
  "t177": {
    "id": "Kopi Spesialti Nusantara",
    "en": "Indonesian Specialty Coffee",
    "zh": "印度尼西亚精品咖啡"
  },
  "t178": {
    "id": "Aktif berpartisipasi dalam event cupping & business matching kopi spesialti tingkat nasional.",
    "en": "Actively participating in national specialty coffee cupping and business matching events.",
    "zh": "积极参加全国精品咖啡杯测与商务对接活动。"
  },
  "t179": {
    "id": "\"Aroma Winey Memikat, Karakter Fruity Segar, & Aftertaste Halus Murni\"",
    "en": "\"Captivating winey aroma, fresh fruity character & a smooth, pure aftertaste\"",
    "zh": "“迷人的酒香、清新的果香与柔和纯净的余韵”"
  },
  "t180": {
    "id": "Diuji secara independen sesuai kriteria Specialty Coffee Association of Indonesia (SCAI). Menghasilkan rasa manis alami tanpa bahan kimia tambahan.",
    "en": "Independently tested according to Specialty Coffee Association of Indonesia (SCAI) criteria. Natural sweetness without added chemicals.",
    "zh": "按印度尼西亚精品咖啡协会（SCAI）标准独立测试，呈现天然甜味，不添加化学物质。"
  },
  "t181": {
    "id": "Kenali Karakter Kopi ➔",
    "en": "Explore Coffee Character ➔",
    "zh": "了解咖啡风味 ➔"
  },
  "t182": {
    "id": "Kopi signature proses fermentasi alami. Cita rasa winey, fruity, dan manis karamel alami.",
    "en": "Signature coffee with natural fermentation. Winey, fruity flavors and natural caramel sweetness.",
    "zh": "自然发酵招牌咖啡，带有酒香、果香与天然焦糖甜味。"
  },
  "t183": {
    "id": "Harga Retail",
    "en": "Retail price",
    "zh": "零售价"
  },
  "t184": {
    "id": "Pesan via WA",
    "en": "Order via WA",
    "zh": "WhatsApp订购"
  },
  "t185": {
    "id": "\"Kopi Arabica Wine dari DOA COFFEE rasanya sangat konsisten. Notes fruity-nya dapet banget dan wangi!\"",
    "en": "\"DOA COFFEE’s Arabica Wine tastes very consistent. The fruity notes really come through and smell wonderful!\"",
    "zh": "“DOA COFFEE的Arabica Wine风味稳定，果香明显，非常香！”"
  },
  "t186": {
    "id": "\"Suplai bean untuk cafe kami selalu stabil dan cupping score-nya terjamin. Pelayanan ramah.\"",
    "en": "\"The bean supply for our café is always stable and the cupping score is reliable. Friendly service.\"",
    "zh": "“我们咖啡馆的咖啡豆供应一直稳定，杯测评分可靠，服务友好。”"
  },
  "t187": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t188": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t189": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t190": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t191": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t192": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t193": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t194": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t195": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t196": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t197": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t198": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t199": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t200": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t201": {
    "id": "Filosofi & Dedikasi Kami",
    "en": "Our Philosophy & Dedication",
    "zh": "我们的理念与奉献"
  },
  "t202": {
    "id": "Cerita Dibalik Secangkir Kopi DOA COFFEE",
    "en": "The Story Behind a Cup of DOA COFFEE",
    "zh": "一杯DOA COFFEE背后的故事"
  },
  "t203": {
    "id": "\"Secangkir Kopi Menginspirasi\" – Komitmen berkelanjutan memberdayakan petani lokal lereng Argopuro, Kabupaten Bondowoso sejak tahun 2014.",
    "en": "\"An Inspiring Cup of Coffee\" — a continued commitment to empowering local farmers on the Argopuro slopes, Bondowoso Regency, since 2014.",
    "zh": "“一杯启发灵感的咖啡”——自2014年持续赋能邦多沃索阿尔戈普罗山坡的本地农户。"
  },
  "t204": {
    "id": "Dari tanah lereng pegunungan Argopuro yang kaya nutrisi vulkanik, kami menyalurkan ketelitian proses pascapamen dan kehangatan doa dalam setiap butir biji kopi pilihan. DOA COFFEE hadir bukan hanya sebagai minuman, melainkan pengantar cerita dan dedikasi.",
    "en": "From the volcanic nutrient-rich slopes of Argopuro, we bring careful post-harvest processing and the warmth of prayer to every selected bean. DOA COFFEE is more than a drink: it carries stories and dedication.",
    "zh": "来自富含火山矿物质的阿尔戈普罗山坡，我们将精细的采后加工和温暖祝福融入每颗精选咖啡豆。DOA COFFEE不仅是一种饮品，更承载故事与奉献。"
  },
  "t205": {
    "id": "Proses Presisi Dari Kebun Hingga Cangkir",
    "en": "Precision from Farm to Cup",
    "zh": "从农场到杯中的精细工艺"
  },
  "t206": {
    "id": "Seleksi & Petik Merah",
    "en": "Selection & Ripe Cherry Picking",
    "zh": "精选与成熟红果采摘"
  },
  "t207": {
    "id": "Pemetikan selektif 100% ceri merah matang pohon oleh kelompok petani mitra di lereng Argopuro ketinggian 1.200 - 1.800 mdpl.",
    "en": "Selective picking of 100% tree-ripened red cherries by partner farmers on the Argopuro slopes at 1,200–1,800 m.",
    "zh": "合作农户在海拔1200–1800米的阿尔戈普罗山坡精选100%树上成熟红果。"
  },
  "t208": {
    "id": "Eksperimen Pascapanen",
    "en": "Post-Harvest Experimentation",
    "zh": "采后加工实验"
  },
  "t209": {
    "id": "Pengolahan teliti melalui teknik Natural, Honey, Full Wash, Wine Process fermentasi khusus, hingga Fine Robusta.",
    "en": "Careful processing using Natural, Honey, Full Wash, special Wine Process fermentation and Fine Robusta methods.",
    "zh": "采用日晒、蜜处理、全水洗、特殊酒香发酵及优质罗布斯塔等精细工艺。"
  },
  "t210": {
    "id": "Quality Control & Cupping",
    "en": "Quality Control & Cupping",
    "zh": "质量控制与杯测"
  },
  "t211": {
    "id": "Penyangraian presisi skala mikro, uji organoleptik, serta cupping test terstandar SCAI untuk menjaga konsistensi rasa.",
    "en": "Precise micro-batch roasting, organoleptic evaluation and standardized SCAI cupping tests to maintain flavor consistency.",
    "zh": "精细小批量烘焙、感官评估及SCAI标准杯测，保持风味一致。"
  },
  "t212": {
    "id": "Penyeduhan & Serving",
    "en": "Brewing & Serving",
    "zh": "冲煮与供应"
  },
  "t213": {
    "id": "Ekstraksi sempurna di kedai fisik 24 jam Bondowoso maupun dalam kemasan pouch aluminium foil fresh roasted daily.",
    "en": "Careful extraction at the 24-hour Bondowoso store and fresh daily roasted coffee in aluminum foil pouches.",
    "zh": "邦多沃索24小时门店精心萃取，并提供每日新鲜烘焙的铝箔袋装咖啡。"
  },
  "t214": {
    "id": "Jaminan Kualitas Halal Resmi",
    "en": "Official Halal Quality Assurance",
    "zh": "官方清真品质保障"
  },
  "t215": {
    "id": "Seluruh proses produksi dari penanganan biji mentah hingga pengemasan telah tersertifikasi Halal Indonesia untuk memberikan rasa aman dan kenyamanan maksimal bagi setiap konsumen.",
    "en": "All production processes, from green bean handling to packaging, have been certified Halal Indonesia to provide customers with peace of mind.",
    "zh": "从生豆处理到包装的全部生产流程均获印度尼西亚清真认证，为消费者提供安心保障。"
  },
  "t216": {
    "id": "Cupping Score 85.0 SCAI",
    "en": "SCAI Cupping Score 85.0",
    "zh": "SCAI杯测评分85.0"
  },
  "t217": {
    "id": "Kopi Arabica Wine kami teruji secara profesional oleh penilai terlisensi dengan skor di atas 85.0, mengukuhkan posisinya dalam kategori Specialty Coffee Nusantara.",
    "en": "Our Arabica Wine coffee has been professionally assessed by licensed evaluators with a score above 85.0, establishing its place in Indonesian specialty coffee.",
    "zh": "我们的Arabica Wine由持证评审专业评估，评分超过85.0，属于印度尼西亚精品咖啡。"
  },
  "t218": {
    "id": "\"Menjaga konsistensi rasa dari Cupping Score 85 adalah komitmen harian kami. Kopi bukan hanya sekadar komoditas dagang, tapi doa dan dedikasi para petani Argopuro yang kami bawa dengan bangga ke cangkir Anda.\"",
    "en": "\"Maintaining consistent flavor at a cupping score of 85 is our daily commitment. Coffee is more than a commodity; it carries the prayers and dedication of Argopuro farmers proudly into your cup.\"",
    "zh": "“保持杯测85分的稳定风味是我们的日常承诺。咖啡不仅是商品，更承载阿尔戈普罗农户的祝福与奉献，我们自豪地将它带入您的杯中。”"
  },
  "t219": {
    "id": "Mengawal standar mutu biji mentah (green beans), proses sangrai presisi, hingga penyajian di meja konsumen.",
    "en": "Overseeing quality standards from green beans and precise roasting to serving consumers.",
    "zh": "监督从生豆、精细烘焙到消费者杯中的质量标准。"
  },
  "t220": {
    "id": "Milestone Perjalanan DOA COFFEE",
    "en": "DOA COFFEE Milestones",
    "zh": "DOA COFFEE发展里程碑"
  },
  "t221": {
    "id": "Awal Perjalanan di Lereng Argopuro",
    "en": "The Beginning on Argopuro’s Slopes",
    "zh": "始于阿尔戈普罗山坡"
  },
  "t222": {
    "id": "Memulai kemitraan pertama dengan kelompok tani lokal di Bondowoso untuk pemetikan ceri merah matang.",
    "en": "Established our first partnership with local farmers in Bondowoso to pick ripe red cherries.",
    "zh": "与邦多沃索当地农户建立首个成熟红果采摘合作。"
  },
  "t223": {
    "id": "Pengembangan Varian Pascapanen",
    "en": "Development of Post-Harvest Varieties",
    "zh": "采后处理品种研发"
  },
  "t224": {
    "id": "Riset mendalam mengenai metode fermentasi khusus Arabica Wine dan standarisasi Fine Robusta.",
    "en": "Research into special Arabica Wine fermentation methods and Fine Robusta standardization.",
    "zh": "深入研究Arabica Wine特殊发酵方法及优质罗布斯塔标准化。"
  },
  "t225": {
    "id": "Ekspansi Nasional & Digital Storefront",
    "en": "National Expansion & Digital Storefront",
    "zh": "全国拓展与数字门店"
  },
  "t226": {
    "id": "Kehadiran di Pameran INACRAFT 2026, liputan media nasional, dan peluncuran katalog digital terintegrasi WhatsApp.",
    "en": "Participation in INACRAFT 2026, national media coverage and launch of the WhatsApp-integrated digital catalog.",
    "zh": "参与2026 INACRAFT展会，获得全国媒体报道，并推出整合WhatsApp的数字产品目录。"
  },
  "t227": {
    "id": "Tertarik Menjadi Mitra Coffee Shop / Wholesale?",
    "en": "Interested in becoming a coffee shop / wholesale partner?",
    "zh": "有意成为咖啡馆或批发合作伙伴？"
  },
  "t228": {
    "id": "Kami menyediakan penawaran harga khusus untuk kemasan bulk (1Kg) dan kustom profil sangrai.",
    "en": "Special offers for bulk 1 kg packaging and customized roasting profiles.",
    "zh": "提供1公斤大包装优惠与定制烘焙方案。"
  },
  "t229": {
    "id": "Hubungi Tim Management ➔",
    "en": "Contact Management ➔",
    "zh": "联系管理团队 ➔"
  },
  "t230": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t231": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t232": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t233": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t234": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t235": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t236": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t237": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t238": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t239": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t240": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t241": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t242": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t243": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t244": {
    "id": "Edukasi & Profil Rasa",
    "en": "Education & Taste Profiles",
    "zh": "咖啡知识与风味"
  },
  "t245": {
    "id": "Kenali Karakter Kopi Pegunungan Argopuro",
    "en": "Discover the Coffee Character of the Argopuro Mountains",
    "zh": "了解阿尔戈普罗山脉咖啡特色"
  },
  "t246": {
    "id": "Setiap cangkir kopi menyimpan cerita unik tentang ketinggian tanah (MDPL), kondisi geografis lereng Argopuro, proses pascapamen yang teliti, dan kompleksitas cita rasanya.",
    "en": "Each cup tells a unique story of elevation, the geography of Argopuro, careful post-harvest processing and complex flavors.",
    "zh": "每杯咖啡都讲述海拔、阿尔戈普罗地理环境、精细采后加工和复杂风味的故事。"
  },
  "t247": {
    "id": "Varietal Biji Kopi & Elevasi Tanam",
    "en": "Coffee Bean Varieties & Growing Elevation",
    "zh": "咖啡豆品种与种植海拔"
  },
  "t248": {
    "id": "Elevasi: 300 - 800 MDPL",
    "en": "Elevation: 300 - 800 m",
    "zh": "海拔： 300 - 800 米"
  },
  "t249": {
    "id": "01. Kopi Robusta",
    "en": "01. Robusta Coffee",
    "zh": "01. 罗布斯塔咖啡"
  },
  "t250": {
    "id": "Ditanam pada area dataran menengah. Memiliki karakter rasa yang mantap dan kuat, body tebal pekat, keasaman rendah, serta keseimbangan pahit-manis alami yang dominan.",
    "en": "Grown at medium elevations. Bold, strong character, full body, low acidity and a prominent natural bittersweet balance.",
    "zh": "生长于中等海拔，风味浓郁饱满，酸度低，天然苦甜平衡突出。"
  },
  "t251": {
    "id": "KARAKTER: STRONG & BOLD",
    "en": "CHARACTER: STRONG & BOLD",
    "zh": "风味： STRONG & BOLD"
  },
  "t252": {
    "id": "Elevasi: 1.200 - 1.800 MDPL",
    "en": "Elevation: 1.200 - 1.800 m",
    "zh": "海拔： 1.200 - 1.800 米"
  },
  "t253": {
    "id": "02. Kopi Arabika",
    "en": "02. Arabica Coffee",
    "zh": "02. 阿拉比卡咖啡"
  },
  "t254": {
    "id": "Ditanam di puncak dingin lereng Argopuro. Memiliki kompleksitas aroma floral yang tinggi, keasaman segar yang cerah (bright acidity), serta manis alami buah-buahan yang kaya.",
    "en": "Grown on the cool high slopes of Argopuro. Complex floral aromas, bright fresh acidity and rich natural fruit sweetness.",
    "zh": "生长于阿尔戈普罗凉爽高山，花香复杂、酸度明亮清新，富含天然水果甜味。"
  },
  "t255": {
    "id": "KARAKTER: COMPLEX & AROMATIC",
    "en": "CHARACTER: COMPLEX & AROMATIC",
    "zh": "风味： COMPLEX & AROMATIC"
  },
  "t256": {
    "id": "Elevasi: 300 - 900 MDPL",
    "en": "Elevation: 300 - 900 m",
    "zh": "海拔： 300 - 900 米"
  },
  "t257": {
    "id": "03. Kopi Excelsa",
    "en": "03. Excelsa Coffee",
    "zh": "03. 埃克塞尔萨咖啡"
  },
  "t258": {
    "id": "Varietal langka dan unik. Memberikan profil cita rasa beda dari Arabika maupun Robusta, yaitu gabungan antara rasa buah-buahan segar, rempah alami, dan aroma eksotis.",
    "en": "A rare, distinctive variety with a different profile from Arabica and Robusta, combining fresh fruit, natural spice and exotic aromas.",
    "zh": "稀有独特品种，风味不同于阿拉比卡与罗布斯塔，融合新鲜果香、天然香料与异域香气。"
  },
  "t259": {
    "id": "KARAKTER: EXOTIC & FRUITY",
    "en": "CHARACTER: EXOTIC & FRUITY",
    "zh": "风味： EXOTIC & FRUITY"
  },
  "t260": {
    "id": "Panduan Membaca Indicator Taste Profile",
    "en": "How to Read Taste Profile Indicators",
    "zh": "如何阅读风味指标"
  },
  "t261": {
    "id": "Body (Ketebalan Rasa)",
    "en": "Body",
    "zh": "醇厚度"
  },
  "t262": {
    "id": "Skala 8.5/10",
    "en": "Scale 8.5/10",
    "zh": "评分 8.5/10"
  },
  "t263": {
    "id": "Tingkat ketebalan dan kepekatan tekstur cairan kopi saat menyentuh rongga mulut.",
    "en": "The thickness and richness of coffee texture in the mouth.",
    "zh": "咖啡液在口中的厚度与浓郁程度。"
  },
  "t264": {
    "id": "Acidity (Keasaman Segar)",
    "en": "Acidity",
    "zh": "酸度"
  },
  "t265": {
    "id": "Skala 7.5/10",
    "en": "Scale 7.5/10",
    "zh": "评分 7.5/10"
  },
  "t266": {
    "id": "Sensasi kesegaran alami mirip buah-buahan yang memberikan kejernihan rasa.",
    "en": "Natural fruit-like freshness that brings clarity to the flavor.",
    "zh": "类似水果的自然清新感，使风味更加清晰。"
  },
  "t267": {
    "id": "Sweetness (Kemanisan Alami)",
    "en": "Sweetness",
    "zh": "甜度"
  },
  "t268": {
    "id": "Skala 8.0/10",
    "en": "Scale 8.0/10",
    "zh": "评分 8.0/10"
  },
  "t269": {
    "id": "Manis karamel atau gula aren alami yang tercipta dari karamelisasi gula saat penyangraian.",
    "en": "Natural caramel or palm sugar sweetness from sugar caramelization during roasting.",
    "zh": "烘焙时糖分焦糖化带来的天然焦糖或棕榈糖甜味。"
  },
  "t270": {
    "id": "Aftertaste (Kesan Rasa)",
    "en": "Aftertaste",
    "zh": "余韵"
  },
  "t271": {
    "id": "Skala 9.0/10",
    "en": "Scale 9.0/10",
    "zh": "评分 9.0/10"
  },
  "t272": {
    "id": "Jejak rasa dan keharuman lembut yang tertinggal lama di tenggorokan setelah diminum.",
    "en": "The lasting flavor and soft aroma remaining after drinking.",
    "zh": "饮用后持续留在口中的风味与柔和香气。"
  },
  "t273": {
    "id": "Detail Cupping Score & Flavor Notes",
    "en": "Cupping Scores & Flavor Notes",
    "zh": "杯测评分与风味描述"
  },
  "t274": {
    "id": "Proses: Dry Process & Hulling",
    "en": "Process: Dry Process & Hulling",
    "zh": "工艺： Dry Process & Hulling"
  },
  "t275": {
    "id": "Beli ➔",
    "en": "Buy ➔",
    "zh": "购买 ➔"
  },
  "t276": {
    "id": "Proses: Fermented Wine & Dry",
    "en": "Process: Fermented Wine & Dry",
    "zh": "工艺： Fermented Wine & Dry"
  },
  "t277": {
    "id": "Beli ➔",
    "en": "Buy ➔",
    "zh": "购买 ➔"
  },
  "t278": {
    "id": "Proses: Natural & Dry Hulling",
    "en": "Process: Natural & Dry Hulling",
    "zh": "工艺： Natural & Dry Hulling"
  },
  "t279": {
    "id": "Beli ➔",
    "en": "Buy ➔",
    "zh": "购买 ➔"
  },
  "t280": {
    "id": "Proses: Fullwash Process",
    "en": "Process: Fullwash Process",
    "zh": "工艺： Fullwash Process"
  },
  "t281": {
    "id": "Beli ➔",
    "en": "Buy ➔",
    "zh": "购买 ➔"
  },
  "t282": {
    "id": "Proses: Dry Process & Hulling",
    "en": "Process: Dry Process & Hulling",
    "zh": "工艺： Dry Process & Hulling"
  },
  "t283": {
    "id": "Beli ➔",
    "en": "Buy ➔",
    "zh": "购买 ➔"
  },
  "t284": {
    "id": "Proses: Wild Luwak Process",
    "en": "Process: Wild Luwak Process",
    "zh": "工艺： Wild Luwak Process"
  },
  "t285": {
    "id": "Beli ➔",
    "en": "Buy ➔",
    "zh": "购买 ➔"
  },
  "t286": {
    "id": "Sudah Menemukan Profil Rasa Favorit Anda?",
    "en": "Found Your Favorite Taste Profile?",
    "zh": "找到您喜欢的咖啡风味了吗？"
  },
  "t287": {
    "id": "Pesan biji kopi pilihan Anda secara langsung tanpa pendaftaran via WhatsApp Official.",
    "en": "Order selected coffee beans directly through our official WhatsApp, without registration.",
    "zh": "无需注册，通过官方WhatsApp直接订购精选咖啡豆。"
  },
  "t288": {
    "id": "Pesan Biji Kopi di Katalog ➔",
    "en": "Order Coffee Beans in the Catalog ➔",
    "zh": "前往目录订购咖啡豆 ➔"
  },
  "t289": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t290": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t291": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t292": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t293": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t294": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t295": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t296": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t297": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t298": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t299": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t300": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t301": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t302": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  },
  "t303": {
    "id": "Hubungi DOA COFFEE",
    "en": "Contact DOA COFFEE",
    "zh": "联系DOA COFFEE"
  },
  "t304": {
    "id": "Kami Siap Melayani Anda 24 Jam Nonstop",
    "en": "We Are Here to Help, 24 Hours a Day",
    "zh": "全天24小时为您服务"
  },
  "t305": {
    "id": "Ada pertanyaan mengenai pemesanan ritel, kerjasama pasokan wholesale coffee shop, atau petunjuk arah ke kedai fisik kami di Bondowoso? Hubungi kami melalui channel resmi berikut.",
    "en": "Questions about retail orders, wholesale supply for coffee shops or directions to our Bondowoso store? Reach us through the following official channels.",
    "zh": "关于零售订单、咖啡馆批发供应或邦多沃索门店路线有疑问？请通过以下官方渠道联系我们。"
  },
  "t306": {
    "id": "Pemesanan Cepat & Customer Care Layanan Pelanggan Ritel.",
    "en": "Fast Ordering & Customer Care. Retail customer service.",
    "zh": "快速订购与客户服务。零售客户支持。"
  },
  "t307": {
    "id": "Chat WhatsApp Sekarang ➔",
    "en": "Chat on WhatsApp ➔",
    "zh": "WhatsApp联系 ➔"
  },
  "t308": {
    "id": "Pembaruan Harian, Event Pameran & Business Matching.",
    "en": "Daily updates, exhibitions & business matching.",
    "zh": "每日动态、展会与商务对接。"
  },
  "t309": {
    "id": "Kunjungi Instagram ➔",
    "en": "Visit Instagram ➔",
    "zh": "访问Instagram ➔"
  },
  "t310": {
    "id": "Edukasi Biji Kopi, Konten Brewing & Behind The Scenes.",
    "en": "Coffee bean education, brewing and behind-the-scenes content.",
    "zh": "咖啡豆知识、冲煮及幕后内容。"
  },
  "t311": {
    "id": "Ikuti TikTok ➔",
    "en": "Follow TikTok ➔",
    "zh": "关注TikTok ➔"
  },
  "t312": {
    "id": "Hub Seluruh Tautan Resmi & Katalog Terintegrasi.",
    "en": "Hub of all official links and the integrated catalog.",
    "zh": "官方链接与整合产品目录。"
  },
  "t313": {
    "id": "Buka Linktree ➔",
    "en": "Open Linktree ➔",
    "zh": "打开Linktree ➔"
  },
  "t314": {
    "id": "LIVE LOCATION // KEDAI FISIK BONDOWOSO",
    "en": "LIVE LOCATION // BONDOWOSO STORE",
    "zh": "位置 // 邦多沃索门店"
  },
  "t315": {
    "id": "Buka Petunjuk Arah ➔",
    "en": "Open Directions ➔",
    "zh": "打开路线 ➔"
  },
  "t316": {
    "id": "⏰ Jam Operasional Kedai",
    "en": "⏰ Store opening hours",
    "zh": "⏰ 门店营业时间"
  },
  "t317": {
    "id": "Senin - Minggu (24 Jam Nonstop)",
    "en": "Monday–Sunday (24 hours nonstop)",
    "zh": "周一至周日（全天24小时）"
  },
  "t318": {
    "id": "Layanan Fisik Kedai: Dine-in, Takeaway, dan Delivery Local Bondowoso.",
    "en": "Store services: dine-in, takeaway and local Bondowoso delivery.",
    "zh": "门店服务：堂食、外带及邦多沃索本地配送。"
  },
  "t319": {
    "id": "Layanan Penawaran Kerjasama B2B Wholesale & Informasi Kemitraan.",
    "en": "B2B wholesale offers and partnership information.",
    "zh": "B2B批发报价与合作信息。"
  },
  "t320": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t321": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t322": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t323": {
    "id": "Kenali Kopi",
    "en": "Coffee Guide",
    "zh": "咖啡指南"
  },
  "t324": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t325": {
    "id": "Beranda",
    "en": "Home",
    "zh": "首页"
  },
  "t326": {
    "id": "Tentang",
    "en": "About",
    "zh": "关于我们"
  },
  "t327": {
    "id": "Katalog",
    "en": "Catalog",
    "zh": "产品目录"
  },
  "t328": {
    "id": "Kontak",
    "en": "Contact",
    "zh": "联系我们"
  },
  "t329": {
    "id": "\"Secangkir Kopi Menginspirasi - Kopi dari Pegunungan Argopuro, dengan ketelitian proses dan kehangatan doa.\"",
    "en": "\"An inspiring cup of coffee — coffee from the Argopuro Mountains, crafted with care and the warmth of prayer.\"",
    "zh": "“一杯启发灵感的咖啡——来自阿尔戈普罗山脉，以精心工艺与温暖祝福制成。”"
  },
  "t330": {
    "id": "📍 Kedai Fisik & Office",
    "en": "📍 Store & Office",
    "zh": "📍 门店与办公室"
  },
  "t331": {
    "id": "📞 Phone/WA:",
    "en": "📞 Phone/WA:",
    "zh": "📞 电话/WhatsApp："
  },
  "t332": {
    "id": "⏰ Operasional",
    "en": "⏰ Opening hours",
    "zh": "⏰ 营业时间"
  },
  "t333": {
    "id": "Open 24 Jam Nonstop",
    "en": "Open 24 hours",
    "zh": "全天24小时营业"
  }
};

function applyLanguage(lang) {
  if (!['id','en','zh'].includes(lang)) lang = 'id';
  document.documentElement.lang = lang === 'zh' ? 'zh-Hans' : lang;
  document.querySelectorAll('[data-i18n]').forEach(node => {
    const item = translations[node.dataset.i18n];
    if (item) node.textContent = item[lang];
  });
  document.querySelectorAll('[data-lang]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.lang === lang));
  });
  try { localStorage.setItem('doa-language', lang); } catch (_) {}
}
let preferred = 'id';
try { preferred = localStorage.getItem('doa-language') || 'id'; } catch (_) {}
applyLanguage(preferred);
document.querySelectorAll('[data-lang]').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.lang)));
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('#site-nav');
if (toggle && nav) {
  const closeMenu = () => { toggle.setAttribute('aria-expanded','false'); nav.classList.remove('open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
}

})();
