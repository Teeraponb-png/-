import { MenuItem, Review } from '../types';

export const APP_IMAGES = {
  logo: 'https://lh3.googleusercontent.com/aida/AP1WRLtuj1E_2rovlHfrl2T0bbimigFh-NbnIWq8lpFSVAub-xNKGGYBjslz5dc7yw7YFd0r9lf4pMSwdwmx1_3Ntqo7P83ssfdmV_w3CeQDUHBf11JYCDfvWQjuwi_mTnxjsOf60jDfcEjm4wW_2-tMpolaswwdknclbVO6WxlLwmpRM4Mg3XC3ndY6bQopUNfPxpxpM8imB2S6LFaEeblDrx69rFQJwTfaWpvWamlN2gxRVUa-IAwMWnSbHcXb',
  heroBg: 'https://lh3.googleusercontent.com/aida/AP1WRLtaeeNwn-th7Zq9coAaqm1Qz1ojTwHxABmB-kfwx9hsCC_jzTbNfnUrMQAnl3t5oKXFWcbPPDCLMpPySSqG0yhkKY_RxSMRVKYsR5Ta2KqB-K5i8TJMMbulvFB9ZPXlQTV2BVSBaNaJXnBwgMEWy05NBKIaMrnaNi-0coW5jXngHkHin8WwqO9hX_iBySulGjJO951l-XshfFgHvYhEITY01XzCNv1d_DFeg_0qxaC-TU1k570w0CmwzNPN',
  aboutBg: 'https://lh3.googleusercontent.com/aida/AP1WRLsr9Dpo2hCSQXfRJp-yeoI5OW-3Ek8NYErs9K9yIQxVzcFkG1Bh--9-jDeG8NZdTfHDmW24DHbP1mka_AoAuHlkgEKHJyqmFHUvqwBYVIq8H-RfdUgSt72_8o5DDuBtCW5-KBwGM1iT52It9TgNlnLmhMCwe2O8MxwkldNWWloxhTDvzjoNbVwls8mls3aZFWrNKvFGFDgJIpuCxilTp-8l6PvMOp-C_dD5wsORxlgA8sGp61frcZDwHG8w',
  recALaCarte: 'https://lh3.googleusercontent.com/aida/AP1WRLtiz60S8dPF5aGVxhl0xX62e8_uiPvKBldHhnPM2bb2okjmzzZ21XkAoKg593g7LKy5qtVnHCMjtP1TbUPzgOTAu2MLpWzQXVvKwtqhIABS68TULIDiO5ByC8YSLWVDl7yQKYA4_NJEGaLfUmHG8-e4LXg1sgeXWKF94ZPeCCzt7M-YVimtfRKcQY4eTDV03vdJ1vKQSBrl2MY64SLimD1ifOKn_jmAu6p21IhBgvE0GPlBukznsGWWhzNz',
  recMooKrata: 'https://lh3.googleusercontent.com/aida/AP1WRLvtZBUKGJADqP5mBW62sCWS0EQUf2PZwyAx6h31l946o4OK38IZd_nhGL-BGFQTdkAuTo6ox7Iv5EBD7uWuOu-H9nycRZwHUkIqcLvYCQeh_D8CWqdkJuS50RmPPeqVkHIQgfY3CIaNjbYzPGVg9w51gBjgf6eMHYfMYSa4DGXH8uo5PqwiaMdJ252Ex_MI-PCJEpLjkuRCWihAmywilmXhKROLSu_jx7WEWb_nedLtcxklKXv64uq0miTC',
  mapBg: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD10M79504NNvVZSiLNueGiXsEFKkh_qORGWi5yGR_Nr9BplgDg4c9YZ8ilMGP0EysQCTWqCLXUEMw05TfDZOhaZTG_66JSCRgA1oDcTT8ddJ9gazhIfSdALb6plaWWyZ01UNmrhjCLfZmrGU9UmN1GK7Bgud6LHw84T9-dOWSMtK945uXKpuOfAVtqOU085ZUjnrXDW841kscbiP8Qp6vJ2-6VHQZrLQ7Cg5_APuRFKwGzumKaZ3VGmg',
  gallery: [
    'https://lh3.googleusercontent.com/aida/AP1WRLtZ2xt7xwLEN8fX2nycIYGyhislsI-iIHqBxoZoAKYKBRUtzhEplYhmAcr0-44WQZQDggNfz3qDRt4ZtpxuA2bWmj-1bqf_M_CNb2QNAStRWsKxJRBrfuklqXYIdgP3UyeR2qWgieksxfHrfVQxQtpXYT33lWdwmxjkKfStWoVlYwy03emXP9evZvSHw2-USg9jDf0ARgHqAq19nqgqLA1uHfBPCrQ_6e3sncB6KyyGU34KnXS67JgyRok0',
    'https://lh3.googleusercontent.com/aida/AP1WRLuPgDYk_NzXdJYV0oh3q-Uer1_RP9rOWWqtEolhZFdzykD4Etkd97dnOmivkktPVRYVwOx31YZyeKagbmSyA2mu5sIgR22Mvn0lOjCf3k-9lqqivqKXKpSZf13Af18HvWSOiKUjSRk6gxwUofOrH5sOP26pixBoDJUZFQCdCIrAcRglET7X_67iDfpAM4HyyidkZy6UQEHAv1wwJG0Q5oMmq17auqWHPiGO2jm3IqH1oh5mFqvDAM4Ew1w',
    'https://lh3.googleusercontent.com/aida/AP1WRLumZwLY6fzl1oeJ7V4tbYrlj_x2gxYxJLW1Qnd7LvOHad1qic1InKq4-_mM6Vf5N11Mi4GdZMR5RR-bIctYhLSMPdLC62m59xfh3naA2QHWq0QXJLLNWIhXHQwOvGbM3pjLTmppJxGHWFI5zWmlZpQok1fdoZ8om2rycPgvncFETOm7EWizIP2YjGBYiu5UaU8rnZockhRCj_gxazxxsfAhA8JHaLuto8BHWuzzMWVD58FpTK-liUo9nskf',
    'https://lh3.googleusercontent.com/aida/AP1WRLtJDh8A7U_vlDtvtWrMlQgircdQAg00kOu937uDlrnJFenqZKoOoaCMD5T1rcTP73FiI4KAiSCPpO7hgt9FBTWsDnqwapJTnIXRWYTdpTVQjPOTRmDvGZGOq-RXo8LlID2hKHQpSbDq8fehD77gdKIhtBxatIkBxlFCT6N8HAiv959RU_cne7o8d3ed_AN1li7Tz8--2uPsPT6T9ovhontwk_ZFt6iwi9xoCZEAo3VUHNME2bKD5GhYNhdK',
    'https://lh3.googleusercontent.com/aida/AP1WRLsG57boR0zU5PMBj7lHNOSH2hcod7CAu_UAFWCbH-RdfOg9Pk_DrsseYGlrdpDb3BuO4lf_jGsN4WzkayZQRR5OJBmKellRxsJIqHFdzufqRJPTtrtQ9F3gymqwCBogTrqS6NFQCJSF5cz-QdGZ7_wPstQ0ls7rLSoRaSuHE9jwsMv6eR0Lyw70Bgp-JXwHUHqb5CQuSJJpBfYOuP3EI2pzTkmT5DV3O37ajtHbjkKtLdgy2bR1E47UGesu',
    'https://lh3.googleusercontent.com/aida/AP1WRLthGjmx6Rg-eq0zqUZI5Qq3m9xbmvUxNe5LXPLv4fll8dnnF6RQMd5tE_D25ySwiDA6GFXw7voNmK6QvNSPPrnUoFrQEH9oZ2gQEk9hoBvLDFTibyIuBIoSnB8pbp3SzS7X5BmcuNGNF1Ex8C3OKt2zIi-FxylQr-s6_qEIT9WFId0VSK1n94rtWg-Fr84j2eLu_3DpQx50xl4ok_6rvg4z2fqjzBwXI2e3lObUkU6N_AkGDO4cNEZCNh8'
  ]
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'm1',
    name: 'ต้มยำกุ้ง',
    category: 'side-dish',
    price: 180,
    description: 'ต้มยำกุ้งรสจัดจ้าน เครื่องแน่น กุ้งตัวโต สดใหม่ หอมกลิ่นสมุนไพร ข่า ตะไคร้ ใบมะกรูด',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhOZ6QqOvL01CgalqytP-dqIM2EMI8xkdGx4rakxofKL2LxTUbbtTbhoIdXhOc_I0KTQj1Cl6tJOYlrjTgJ7pC5tTBiQneXsGBdNKAKsFRMCDdBDnty5I-7rwBy1BcVpA7oy_xgrr6Ik-FMidQXAq-K-UQgNQRVzwQr4QcOJqBuOfSULEqrKkMN0V42Roq1LNDLdcl9OYxzsmv-AZeYP5j7vLX8GROvi0DyxVnrcMFyBVWYXy7Fq5gJQ',
    isRecommended: true,
    spiceLevel: 2,
    popular: true,
    tags: ['ยอดนิยม', 'เมนูแนะนำ', 'ซุป']
  },
  {
    id: 'm2',
    name: 'ผัดไทยกุ้งสด',
    category: 'single-dish',
    price: 120,
    description: 'ผัดไทยเส้นจันท์เหนียวนุ่ม ซอสสูตรพิเศษรสเข้มข้น กุ้งสดตัวโต ถั่วบดใหม่สดกรอบ',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB8n3x-W6Su_QeKJNxBGD5NNHB1sGP3xEcbNqT_H7D7NXG35dPvAUbxUW__qitxGQm71hR7pWmEqEM1HbFnCpJcdDO5uk32ZaJCNdF2e0qN82N80UzeJiel6sdeTWD0-Aa2yyNmbbLDC9oesvQUCXdtlawTUd46-1u-gWI9VJ0D-6fljUaVmzcwyhcXElEn8tpYP275q5kf2d4lI6YOnGcbTQdzTmd2PMOhoi2Ccuix2u69-LsBY9fyQw',
    isRecommended: true,
    spiceLevel: 1,
    popular: true,
    tags: ['เส้น', 'กุ้ง', 'เมนูยอดฮิต']
  },
  {
    id: 'm3',
    name: 'กะเพราหมูกรอบราดข้าว',
    category: 'single-dish',
    price: 80,
    description: 'หมูกรอบชิ้นโต หนังกรอบเนื้อนุ่ม ผัดกะเพรารสเด็ด จัดจ้าน หอมกลิ่นใบกะเพราสดใหม่',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLHVOQUi7z10_ie80HISIJl4Ef8wAHvqc7nQNCiC3orq_ttQtnPKUaxQBE1D1aGkU4vUu9gJWn0JK4j2d3GU1JixlrEX_gcgUZmC9uc7cjGYSEE1jfYSu6Z-bH0S8k15Nx5YRD5o6Kp204WnI7SGCZKxiBLaxGs4yx9fXKRqzi8EoTmxq3LZAto-VtjPCc6gY62FSdV9nDrzHX5izas3SxXqoQq-DtD4U0NYKQPprrRa-yLBMGKJVELQ',
    isRecommended: true,
    spiceLevel: 2,
    popular: true,
    tags: ['หมูกรอบ', 'จานเดียว', 'เผ็ดจัดจ้าน']
  },
  {
    id: 'm4',
    name: 'ชาไทยเย็น',
    category: 'beverage',
    price: 45,
    description: 'ชาไทยสูตรเข้มข้น หอมใบชาแท้ หวาน มัน ชื่นใจ ใส่นมสดหอมนุ่ม',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB99G1KEtTHl6UsElMGGZ4fwTDQ2wj3T6lXqnCweQxcKOKPgna-OZEJmoPj9N6JFsKJ7dNwVcRg22ia99kPYXwYnN4HEId2DoZ8IwVZkyGTE8xj4TKx7mCZ8G8yoLMSVv_cg-uW9G5OBNd5-5K7nbW4KzmmBeTxv9VzNO2SW-QySEDlaD1nmRFmLNFhoYP9y349cuJlUIsOJmEPBjCnW28TR7cWz6cCoEAQE2gzcfrMCxUj18LJ8fi1-Q',
    isRecommended: true,
    spiceLevel: 0,
    popular: true,
    tags: ['เครื่องดื่ม', 'ชาไทย', 'เย็น']
  },
  {
    id: 'm5',
    name: 'หมูกระทะชุดใหญ่ (จัดเต็ม)',
    category: 'moo-krata',
    price: 350,
    description: 'หมูกระทะชุดใหญ่ จัดเต็มทั้งเนื้อหมูหมักนุ่มๆ สามชั้น ซีฟู้ดสด ผักสดยกสวน น้ำจิ้มสูตรเด็ดครบรส',
    image: APP_IMAGES.recMooKrata,
    isRecommended: true,
    spiceLevel: 1,
    popular: true,
    tags: ['หมูกระทะ', 'ชุดใหญ่', 'ปาร์ตี้']
  },
  {
    id: 'm6',
    name: 'ข้าวผัดปูจานใหญ่',
    category: 'single-dish',
    price: 150,
    description: 'ข้าวผัดปูกลิ่นหอมกระทะ เนื้อปูสดหวานเต็มคำ ข้าวเป็นเม็ดสวย ผัดด้วยไข่และต้นหอม',
    image: APP_IMAGES.recALaCarte,
    isRecommended: false,
    spiceLevel: 0,
    popular: true,
    tags: ['ข้าวผัด', 'ซีฟู้ด']
  },
  {
    id: 'm7',
    name: 'ส้มตำไทยไข่เค็ม',
    category: 'side-dish',
    price: 70,
    description: 'ส้มตำไทยรสกลมกล่อม ครบรสเปรี้ยวหวานเค็มเผ็ด ใส่ไข่เค็มมันๆ กุ้งแห้งเกรดดี ถั่วลิสงคั่วเอง',
    image: 'https://images.unsplash.com/photo-1569562211203-7798838ef107?auto=format&fit=crop&q=80&w=800',
    isRecommended: false,
    spiceLevel: 2,
    tags: ['ส้มตำ', 'อาหารอีสาน']
  },
  {
    id: 'm8',
    name: 'ไก่ทอดสมุนไพร',
    category: 'side-dish',
    price: 120,
    description: 'ไก่กรอบนอกนุ่มใน หมักเครื่องเทศไทยและสมุนไพรหอม โรยด้วยตะไคร้และใบกะเพราทอดกรอบ',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&q=80&w=800',
    isRecommended: false,
    spiceLevel: 0,
    tags: ['ของทอด', 'กับข้าว']
  },
  {
    id: 'm9',
    name: 'หมูกระทะชุดเล็ก (สำหรับ 1-2 ท่าน)',
    category: 'moo-krata',
    price: 220,
    description: 'หมูกระทะชุดอิ่มกำลังดี หมูหมักนุ่ม ตับ วุ้นเส้น ผักสด และน้ำจิ้มสุกี้รสเด็ด',
    image: APP_IMAGES.recMooKrata,
    isRecommended: false,
    spiceLevel: 1,
    tags: ['หมูกระทะ', 'ชุดประหยัด']
  },
  {
    id: 'm10',
    name: 'อเมริกาโน่เย็น (1 แถม 1 เช็คอินร้าน)',
    category: 'beverage',
    price: 40,
    description: 'กาแฟอเมริกาโน่คั่วกลางหอมเข้ม โปรโมชั่นพิเศษ Buy 1 Get 1 เพียงเช็คอินที่ร้าน ครัวแม่อุบล',
    image: 'https://lh3.googleusercontent.com/aida/AP1WRLtJDh8A7U_vlDtvtWrMlQgircdQAg00kOu937uDlrnJFenqZKoOoaCMD5T1rcTP73FiI4KAiSCPpO7hgt9FBTWsDnqwapJTnIXRWYTdpTVQjPOTRmDvGZGOq-RXo8LlID2hKHQpSbDq8fehD77gdKIhtBxatIkBxlFCT6N8HAiv959RU_cne7o8d3ed_AN1li7Tz8--2uPsPT6T9ovhontwk_ZFt6iwi9xoCZEAo3VUHNME2bKD5GhYNhdK',
    isRecommended: true,
    spiceLevel: 0,
    popular: true,
    tags: ['โปรโมชั่น', '1แถม1', 'กาแฟ']
  },
  {
    id: 'm11',
    name: 'ข้าวกล่องจัดเลี้ยง (ชุดข้าวกะเพราไก่ + ไข่ดาว)',
    category: 'single-dish',
    price: 60,
    description: 'ข้าวกล่องคุณภาพสำหรับงานประชุม จัดเลี้ยง สัมมนา ปรุงสดใหม่ ใส่กล่องสะอาด รสชาติอร่อย',
    image: APP_IMAGES.gallery[0],
    isRecommended: true,
    spiceLevel: 2,
    tags: ['ข้าวกล่อง', 'จัดเลี้ยง']
  },
  {
    id: 'm12',
    name: 'ชาเขียวนมเย็น',
    category: 'beverage',
    price: 45,
    description: 'ชาเขียวมะลิกลิ่นหอมละมุน ชงสดใหม่ รสชาติหวานมันกลมกล่อม',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&q=80&w=800',
    isRecommended: false,
    spiceLevel: 0,
    tags: ['เครื่องดื่ม', 'ชาเขียว']
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: 'คุณสมชาย และครอบครัว',
    rating: 5,
    date: '3 วันที่แล้ว',
    comment: 'อาหารอร่อยมากกก! โดยเฉพาะต้มยำกุ้งกับหมูกระทะ น้ำจิ้มเด็ดมาก บรรยากาศเป็นกันเอง เหมือนทานข้าวบ้านคุณแม่เลยครับ',
    dishName: 'ต้มยำกุ้ง / หมูกระทะ',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'r2',
    author: 'คุณกิตติศักดิ์ (บริษัท สยามเทค)',
    rating: 5,
    date: '1 สัปดาห์ที่แล้ว',
    comment: 'สั่งข้าวกล่องจัดเลี้ยงสำหรับประชุม 80 กล่อง ส่งตรงเวลา อาหารยังร้อนๆ รสชาติอร่อย พนักงานชื่นชอบทุกคนครับ',
    dishName: 'ข้าวกล่องจัดเลี้ยง',
    avatar: 'https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'r3',
    author: 'คุณนภาวรรณ',
    rating: 5,
    date: '2 สัปดาห์ที่แล้ว',
    comment: 'กะเพราหมูกรอบอร่อยเหงื่อซึม หนังกรอบกร๊อบเลย ชาไทยก็เข้มข้นกำลังดี ราคาเป็นมิตรมาก จะมาอุดหนุนบ่อยๆ ค่ะ',
    dishName: 'กะเพราหมูกรอบ & ชาไทยเย็น',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  }
];
