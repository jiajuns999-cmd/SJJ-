import { createContext, useState, useEffect, ReactNode } from 'react';

// 定义支持的语言类型
type Language = 'zh' | 'en';

// 定义翻译文本接口
interface Translations {
  [key: string]: {
    zh: string;
    en: string;
  };
}

// 创建翻译文本
const translations: Translations = {
  companyName: {
    zh: '湘诚国际物流',
    en: 'Xiang Cheng International Logistics'
  },
  tagline: {
    zh: '安全出海的信赖之选',
    en: 'Your Trusted Partner for Safe Overseas Shipping'
  },
  professionalSolution: {
    zh: '专业国际物流解决方案提供商',
    en: 'Professional International Logistics Solutions Provider'
  },
  aboutCompany: {
    zh: '上海湘诚国际物流有限公司成立于2010年，总部坐落于上海，是一家深耕跨境电商物流领域的实力企业。',
    en: 'Founded in 2010 and headquartered in Shanghai, Shanghai Xiang Cheng International Logistics Co., Ltd. is a powerful enterprise deeply engaged in the cross-border e-commerce logistics field.'
  },
  learnMore: {
    zh: '了解更多服务',
    en: 'Learn More Services'
  },
  contactUs: {
    zh: '联系我们',
    en: 'Contact Us'
  },
  professionalTeam: {
    zh: '专业团队',
    en: 'Professional Team'
  },
  teamDesc: {
    zh: '资深业务经理为您提供定制化物流解决方案',
    en: 'Senior business managers provide you with customized logistics solutions'
  },
  managerName: {
    zh: '沈家俊',
    en: 'Shen Jiajun'
  },
  managerTitle: {
    zh: '资深业务经理',
    en: 'Senior Business Manager'
  },
  managerExp1: {
    zh: '在国际物流领域深耕5年，已累计服务超200家外贸企业。核心服务方向是美国专线，整柜双清包税到门，既能承接超大件、私人/商业地址的门到门运输，也能覆盖亚马逊FBA头程、美森/合德/OA普船等跨境物流渠道。',
    en: 'With 5 years of experience in the international logistics field, has served more than 200 foreign trade enterprises. The core service direction is the US dedicated line, with full container double clearance and tax-included door-to-door service, capable of handling oversized cargo, door-to-door transportation to private/commercial addresses, and also covering cross-border logistics channels such as Amazon FBA first-mile, Matson/Haddock/OA general cargo ships.'
  },
  managerExp2: {
    zh: '同时依托一手庄自主装柜资源，专精大型机械（激光机、焊接机）、托盘货、木箱货、服装整柜及汽车配件的专业运输，能帮企业匹配高效、适配的物流方案。',
    en: 'At the same time, relying on direct container loading resources, specializing in the professional transportation of large machinery (laser machines, welding machines), pallet goods, wooden box goods, full container clothing, and auto parts, we can help enterprises match efficient and suitable logistics solutions.'
  },
  contactMethods: {
    zh: '联系方式',
    en: 'Contact Methods'
  },
  wechatConsult: {
    zh: '微信咨询',
    en: 'WeChat Consultation'
  },
  whatsappConsult: {
    zh: 'WhatsApp咨询',
    en: 'WhatsApp Consultation'
  },
  usLine: {
    zh: '美国专线',
    en: 'US Dedicated Line'
  },
  usLineDesc: {
    zh: '整柜双清包税到门服务',
    en: 'Full Container Double Clearance and Tax-Included Door-to-Door Service'
  },
  oversizedTransport: {
    zh: '超大件运输',
    en: 'Oversized Cargo Transportation'
  },
  oversizedTransportDesc: {
    zh: '专业处理各类超大件货物',
    en: 'Professional Handling of Various Oversized Cargo'
  },
  fbaFirstMile: {
    zh: 'FBA头程',
    en: 'FBA First Mile'
  },
  fbaFirstMileDesc: {
    zh: '亚马逊仓库专业配送',
    en: 'Professional Delivery to Amazon Warehouses'
  },
  machineryTransport: {
    zh: '机械运输',
    en: 'Machinery Transportation'
  },
  machineryTransportDesc: {
    zh: '大型机械设备专业运输',
    en: 'Professional Transportation of Large Machinery and Equipment'
  },
  certifications: {
    zh: '权威资质，专业保障',
    en: 'Authoritative Qualifications, Professional Guarantee'
  },
  certificationsDesc: {
    zh: '我们拥有行业领先的专业资质，为您的货物安全出海提供有力保障',
    en: 'We have industry-leading professional qualifications to provide strong guarantees for the safe overseas shipping of your goods'
  },
  spnCarrier: {
    zh: '亚马逊SPN/ShipTrack承运商',
    en: 'Amazon SPN/ShipTrack Carrier'
  },
  alibabaCertified: {
    zh: '阿里国际认证物流商',
    en: 'Alibaba International Certified Logistics Provider'
  },
  fmcCertified: {
    zh: '美国FMC认证无船承运人',
    en: 'US FMC Certified NVOCC'
  },
  companyScale: {
    zh: '雄厚实力，广泛布局',
    en: 'Strong Strength, Wide Layout'
  },
  companyScaleDesc: {
    zh: '历经十余载发展，我们已搭建起覆盖全球的服务网络',
    en: 'After more than ten years of development, we have built a global service network'
  },
  branchOffices: {
    zh: '分子公司',
    en: 'Branch Offices'
  },
  teamSize: {
    zh: '团队规模',
    en: 'Team Size'
  },
  ownWarehouse: {
    zh: '自营分拨中心(尺)',
    en: 'Own Distribution Center (sq. ft)'
  },
  servedClients: {
    zh: '累计服务客户',
    en: 'Total Served Clients'
  },
  globalCities: {
    zh: '全球收货城市',
    en: 'Global Receiving Cities'
  },
  fastestDelivery: {
    zh: '美国专线最快签收',
    en: 'Fastest Delivery for US Line'
  },
  serviceNetwork: {
    zh: '广泛的服务网络',
    en: 'Extensive Service Network'
  },
  serviceNetworkDesc: {
    zh: '在上海、深圳、青岛、厦门、长沙、合肥、武汉、岳阳、常德、六安等地设立了10多家分公司，国内分拨中心已设立上海仓、青岛仓、华南仓。',
    en: 'We have established more than 10 branch offices in Shanghai, Shenzhen, Qingdao, Xiamen, Changsha, Hefei, Wuhan, Yueyang, Changde, Liuan and other places, and domestic distribution centers have established Shanghai Warehouse, Qingdao Warehouse and South China Warehouse.'
  },
  servicesChannels: {
    zh: '服务与渠道',
    en: 'Services and Channels'
  },
  servicesChannelsDesc: {
    zh: '我们专注于为客户提供全方位的国际物流解决方案',
    en: 'We focus on providing customers with comprehensive international logistics solutions'
  },
  usFclDoor: {
    zh: '美国整柜到门',
    en: 'US FCL Door-to-Door'
  },
  usFclDoorDesc: {
    zh: '提供专业的美国整柜运输服务，全程无忧',
    en: 'Provide professional US FCL transportation services, worry-free throughout'
  },
  airSeaLine: {
    zh: '空海派专线',
    en: 'Air-Sea Dedicated Line'
  },
  airSeaLineDesc: {
    zh: '高效的空运和海运专线，满足不同时效需求',
    en: 'Efficient air and sea dedicated lines to meet different time-sensitive needs'
  },
  oversizedTrucking: {
    zh: '超大件卡派',
    en: 'Oversized Trucking'
  },
  oversizedTruckingDesc: {
    zh: '专业处理超大件货物的卡派运输服务',
    en: 'Professional trucking service for oversized cargo'
  },
  ukAirSeaLine: {
    zh: '英国空海派',
    en: 'UK Air-Sea Line'
  },
  ukAirSeaLineDesc: {
    zh: '英国方向的空运和海运专线服务',
    en: 'Air and sea dedicated line services to the UK'
  },
  amazonFba: {
    zh: '亚马逊FBA头程',
    en: 'Amazon FBA First Mile'
  },
  amazonFbaDesc: {
    zh: '专业的亚马逊FBA头程物流解决方案',
    en: 'Professional Amazon FBA first-mile logistics solutions'
  },
  valueAdded: {
    zh: '增值服务',
    en: 'Value-Added Services'
  },
  valueAddedDesc: {
    zh: '贴标、换标、海外仓暂存、防潮处理等',
    en: 'Labeling, relabeling, overseas warehouse storage, moisture-proof treatment, etc.'
  },
  worryFreeService: {
    zh: '全程无忧的服务体验',
    en: 'Worry-Free Service Experience Throughout'
  },
  worryFreeServiceDesc: {
    zh: '核心团队提供顾问式、管家式、专业高效化及科技数字化四大服务体系，从上门取件、报关上船到清关提取、目的地签收，全流程标准化运转，真正实现"一个指令，全程无忧"。',
    en: 'The core team provides four major service systems: consulting, butler-style, professional efficiency, and technological digitalization. From door-to-door pick-up, customs declaration and boarding to customs clearance and extraction, and destination signature, the whole process is standardized, truly realizing "one instruction, worry-free throughout".'
  },
  supportTradeTerms: {
    zh: '支持{term}贸易条款',
    en: 'Support {term} Trade Terms'
  },
  coreValues: {
    zh: '核心价值观',
    en: 'Core Values'
  },
  coreValuesDesc: {
    zh: '我们始终秉持着以下价值观，致力于为客户创造价值',
    en: 'We always uphold the following values and are committed to creating value for customers'
  },
  integrityPractical: {
    zh: '诚信务实',
    en: 'Integrity and Practicality'
  },
  innovation: {
    zh: '开拓创新',
    en: 'Pioneering and Innovation'
  },
  gratitudeWinWin: {
    zh: '感恩共赢',
    en: 'Gratitude and Win-Win'
  },
  mutualHelp: {
    zh: '互助利他',
    en: 'Mutual Help and Altruism'
  },
  chooseXiangCheng: {
    zh: '安全出海，就选湘诚',
    en: 'Choose Xiang Cheng for Safe Overseas Shipping'
  },
  chooseXiangChengDesc: {
    zh: '湘诚国际物流，既是国际物流解决方案的提供者，也是国际供应链资源的整合者，始终以高品质服务与强劲实力，助力企业品牌扬帆全球。',
    en: 'Xiang Cheng International Logistics is both a provider of international logistics solutions and an integrator of international supply chain resources. With high-quality services and strong strength, we always help enterprise brands to sail globally.'
  },
  consultNow: {
    zh: '立即咨询',
    en: 'Consult Now'
  },
  getQuote: {
    zh: '获取报价',
    en: 'Get Quote'
  },
  allRightsReserved: {
    zh: '保留所有权利',
    en: 'All Rights Reserved'
  },
  // 添加视频号翻译文本
  videoAccountConsult: {
    zh: '视频号咨询',
    en: 'Video Account Consultation'
  },
  // 添加城市名称翻译
  shanghai: {
    zh: '上海',
    en: 'Shanghai'
  },
  shenzhen: {
    zh: '深圳',
    en: 'Shenzhen'
  },
  qingdao: {
    zh: '青岛',
    en: 'Qingdao'
  },
  xiamen: {
    zh: '厦门',
    en: 'Xiamen'
  },
  changsha: {
    zh: '长沙',
    en: 'Changsha'
  },
  hefei: {
    zh: '合肥',
    en: 'Hefei'
  },
  wuhan: {
    zh: '武汉',
    en: 'Wuhan'
  },
  yueyang: {
    zh: '岳阳',
    en: 'Yueyang'
  },
  changde: {
    zh: '常德',
    en: 'Changde'
  },
  liuan: {
    zh: '六安',
    en: 'Liuan'
  }
};

// 定义上下文接口
interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, params?: { [key: string]: string }) => string;
}

// 创建上下文
export const LanguageContext = createContext<LanguageContextType>({
  language: 'zh',
  setLanguage: () => {},
  t: () => ''
});

// 创建上下文提供者组件
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    // 尝试从localStorage获取语言设置
    const savedLang = localStorage.getItem('language') as Language;
    if (savedLang && ['zh', 'en'].includes(savedLang)) {
      return savedLang;
    }
    
    // 否则使用浏览器语言
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('zh')) {
      return 'zh';
    }
    
    return 'en';
  });

  // 保存语言设置到localStorage
  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  // 翻译函数，支持参数替换
  const t = (key: string, params: { [key: string]: string } = {}): string => {
    if (!translations[key]) {
      console.warn(`Translation key "${key}" not found`);
      return key;
    }
    
    let text = translations[key][language];
    
    // 替换参数
    Object.keys(params).forEach(paramKey => {
      text = text.replace(`{${paramKey}}`, params[paramKey]);
    });
    
    return text;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};