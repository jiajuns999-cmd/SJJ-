import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { useTheme } from "@/hooks/useTheme";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { LanguageContext } from "@/contexts/languageContext";

const companyData = {
    founded: 2010,
    headquarters: "上海",
    name: "湘诚",
    certifications: ["spnCarrier", "alibabaCertified", "fmcCertified"],

    statistics: [{
        value: "10+",
        label: "branchOffices"
    }, {
        value: "400+",
        label: "teamSize"
    }, {
        value: "10万+",
        label: "ownWarehouse"
    }, {
        value: "30000+",
        label: "servedClients"
    }, {
        value: "100+",
        label: "globalCities"
    }, {
        value: "13天",
        label: "fastestDelivery"
    }],

    services: [{
        title: "usFclDoor",
        icon: "fa-truck-fast",
        description: "usFclDoorDesc"
    }, {
        title: "airSeaLine",
        icon: "fa-plane",
        description: "airSeaLineDesc"
    }, {
        title: "oversizedTrucking",
        icon: "fa-truck",
        description: "oversizedTruckingDesc"
    }, {
        title: "ukAirSeaLine",
        icon: "fa-ship",
        description: "ukAirSeaLineDesc"
    }, {
        title: "amazonFba",
        icon: "fa-warehouse",
        description: "amazonFbaDesc"
    }, {
        title: "valueAdded",
        icon: "fa-boxes-stacked",
        description: "valueAddedDesc"
    }],

    values: [{
        value: "integrityPractical",
        icon: "fa-handshake"
    }, {
        value: "innovation",
        icon: "fa-lightbulb"
    }, {
        value: "gratitudeWinWin",
        icon: "fa-users"
    }, {
        value: "mutualHelp",
        icon: "fa-heart"
    }]
};

const companyImages = [
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=International%20logistics%20warehouse%2C%20professional%20workers%20sorting%20packages%2C%20modern%20facility&sign=cf05313b56e22a0059d567d57dad4218",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Cargo%20ship%20at%20port%2C%20international%20shipping%2C%20containers%20being%20loaded&sign=76b4f979c67d6de03dc6b80073e813f1",
    "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=Logistics%20company%20office%2C%20professional%20team%20working%20together%2C%20modern%20business%20environment&sign=d9ffeb7ea3dd28be82eecc84f48c5660"
];

const Home: React.FC = () => {
    const {
        theme,
        toggleTheme,
        isDark
    } = useTheme();

    const {
        language,
        setLanguage,
        t
    } = useContext(LanguageContext);

    const [scrolled, setScrolled] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const checkOnlineStatus = () => {
            if (!navigator.onLine) {
                console.log("当前处于离线模式，可能无法加载部分图片资源");
            }
        };

        window.addEventListener("online", checkOnlineStatus);
        window.addEventListener("offline", checkOnlineStatus);
        checkOnlineStatus();

        return () => {
            window.removeEventListener("online", checkOnlineStatus);
            window.removeEventListener("offline", checkOnlineStatus);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex(prevIndex => (prevIndex + 1) % companyImages.length);
        }, 5000);

        return () => clearInterval(interval);
    }, []);

    const toggleLanguage = () => {
        setLanguage(language === "zh" ? "en" : "zh");
    };

    const fadeIn = {
        hidden: {
            opacity: 0,
            y: 20
        },

        visible: {
            opacity: 1,
            y: 0
        }
    };

    const staggerContainer = {
        hidden: {
            opacity: 0
        },

        visible: {
            opacity: 1,

            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div
            className={cn(
                "min-h-screen font-sans",
                isDark ? "bg-gray-900 text-gray-100" : "bg-gray-50 text-gray-900"
            )}>
            {}
            <motion.nav
                className={cn(
                    "fixed w-full z-50 transition-all duration-300",
                    scrolled ? isDark ? "bg-gray-900/90 backdrop-blur-md shadow-lg" : "bg-white/90 backdrop-blur-md shadow-lg" : "bg-transparent"
                )}
                initial={{
                    opacity: 0,
                    y: -20
                }}
                animate={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: 0.5
                }}>
                <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                    <motion.div
                        className="flex items-center gap-2"
                        whileHover={{
                            scale: 1.05
                        }}>
                        <i className="fa-solid fa-ship text-blue-600 text-2xl"></i>
                        <h1 className="text-xl font-bold tracking-tight">
                            <span className="text-blue-600">{companyData.name}</span>
                        </h1>
                    </motion.div>
                    <div className="flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className={cn(
                                "p-2 rounded-full transition-colors",
                                isDark ? "bg-gray-800 text-blue-400" : "bg-gray-200 text-blue-700"
                            )}
                            aria-label="Toggle language">
                            {language === "zh" ? "EN" : "中"}
                        </button>
                        <button
                            onClick={toggleTheme}
                            className={cn(
                                "p-2 rounded-full transition-colors",
                                isDark ? "bg-gray-800 text-yellow-400" : "bg-gray-200 text-gray-700"
                            )}
                            aria-label="Toggle theme">
                            {isDark ? <i className="fa-solid fa-sun"></i> : <i className="fa-solid fa-moon"></i>}
                        </button>
                    </div>
                </div>
            </motion.nav>
            {}
            <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <motion.img
                        src={companyImages[currentImageIndex]}
                        alt="湘诚国际物流"
                        className="w-full h-full object-cover opacity-20"
                        initial={{
                            opacity: 0
                        }}
                        animate={{
                            opacity: 0.2
                        }}
                        transition={{
                            duration: 1
                        }}
                        key={currentImageIndex} />
                    <div
                        className="absolute inset-0 bg-gradient-to-b from-blue-600/20 to-indigo-900/20"></div>
                </div>
                <div className="container mx-auto px-4 py-8 md:py-12 relative z-10">
                    <motion.div
                        className="max-w-3xl mx-auto text-center"
                        initial="hidden"
                        animate="visible"
                        variants={staggerContainer}>
                        <motion.div variants={fadeIn}>
                            <span
                                className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-4 bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                                {t("professionalSolution")}
                            </span>
                        </motion.div>
                        <motion.h1
                            variants={fadeIn}
                            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 tracking-tight leading-tight">
                            {t("companyName")}
                            <br />
                            <span className="text-blue-600 dark:text-blue-400">{t("tagline")}</span>
                        </motion.h1>
                        <motion.p
                            variants={fadeIn}
                            className="text-lg md:text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                            {t("aboutCompany")}
                        </motion.p>
                    </motion.div>
                </div>
                <motion.div
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                    animate={{
                        y: [0, 10, 0]
                    }}
                    transition={{
                        repeat: Infinity,
                        duration: 2
                    }}>
                    <i
                        className="fa-solid fa-chevron-down text-blue-600 dark:text-blue-400 text-xl"></i>
                </motion.div>
            </section>
            {}
            <section className={cn("py-16", isDark ? "bg-gray-800" : "bg-white")}>
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <h2 className="text-3xl font-bold mb-4">{t("professionalTeam")}</h2>
                        <p className="text-gray-600 dark:text-gray-300">
                            {t("teamDesc")}
                        </p>
                    </motion.div>
                    <motion.div
                        className="max-w-5xl mx-auto"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <div
                            className={cn(
                                "relative p-6 md:p-8 rounded-2xl shadow-xl overflow-hidden",
                                isDark ? "bg-gradient-to-br from-gray-700/90 via-gray-800 to-gray-900/90" : "bg-gradient-to-br from-blue-50 via-white to-gray-50"
                            )}>
                            {}
                            <div
                                className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full filter blur-3xl opacity-5"></div>
                            <div
                                className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600 rounded-full filter blur-3xl opacity-5"></div>
                            <div
                                className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-600 rounded-full filter blur-3xl opacity-5"></div>
                            <div
                                className="flex flex-col md:flex-row gap-8 items-start md:items-center relative z-10 w-full">
                                <div
                                    className="w-64 h-80 md:w-80 md:h-96 overflow-hidden border-4 border-blue-500 shadow-xl shadow-blue-500/20 transform transition-all duration-300 hover:scale-105 hover:shadow-2xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900 dark:to-indigo-900"
                                    style={{
                                        objectFit: "contain"
                                    }}>
                                    <img
                                        src="https://s.coze.cn/t/oQVYY-pD9oM/"
                                        alt="业务经理沈家俊"
                                        className="w-full h-full object-contain" />
                                </div>
                                <div className="flex-1 w-full max-w-3xl">
                                    <div className="text-center md:text-left">
                                        <h3
                                            className="text-2xl md:text-3xl font-bold mb-2 text-blue-600 dark:text-blue-400">{t("managerName")}</h3>
                                        <p
                                            className={cn("text-lg font-semibold mb-4", isDark ? "text-blue-300" : "text-blue-700")}>
                                            {t("managerTitle")}
                                        </p>
                                    </div>
                                    <div className="space-y-4 mt-3">
                                        <p
                                            className={cn("leading-relaxed", isDark ? "text-gray-300" : "text-gray-700")}>
                                            <span className={cn("font-bold", isDark ? "text-gray-100" : "text-black")}>{t("managerExp1")}</span>
                                        </p>
                                        <p
                                            className={cn("leading-relaxed", isDark ? "text-gray-300" : "text-gray-700")}>
                                            <span className={cn("font-bold", isDark ? "text-gray-100" : "text-black")}>{t("managerExp2")}</span>
                                        </p>
                                    </div>
                                    <div className="mt-6">
                                        <button
                                            className="px-5 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 hover:bg-blue-700 transition-all duration-300 transform hover:-translate-y-1"
                                            onClick={() => {
                                                navigator.clipboard.writeText("15856928662").then(() => {
                                                    toast("电话号码已复制到剪贴板", {
                                                        duration: 3000
                                                    });
                                                });
                                            }}>
                                            <i className="fa-solid fa-phone mr-2"></i>{language === "zh" ? "15856928662" : "+86 15856928662"}
                                        </button>
                                    </div>
                                    <div className="mt-4">
                                        <a
                                            href="https://v.douyin.com/QJXVvs9o5f8/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 px-5 py-3 bg-blue-100 text-blue-600 font-medium rounded-lg shadow-md hover:shadow-lg hover:bg-blue-200 transition-all duration-300 transform hover:-translate-y-1">
                                            <i className="fa-brands fa-tiktok"></i>{t("learnMore")}
                                        </a>
                                    </div>
                                    {}
                                    <div className="mt-8">
                                        <div
                                            className={cn(
                                                "text-lg font-medium mb-4 text-center md:text-left",
                                                isDark ? "text-gray-300" : "text-gray-700"
                                            )}>
                                            {t("contactMethods")}
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {}
                                            <motion.div
                                                className={cn(
                                                    "flex flex-col items-center p-6 rounded-xl border-2 relative overflow-hidden",
                                                    isDark ? "border-blue-800 bg-gray-700/50" : "border-blue-100 bg-white/70"
                                                )}
                                                whileHover={{
                                                    scale: 1.03
                                                }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 300
                                                }}>
                                                {}
                                                <div
                                                    className="absolute top-0 right-0 w-24 h-24 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                                                <div
                                                    className="absolute bottom-0 left-0 w-24 h-24 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <i className="fa-brands fa-weixin text-green-500 text-xl"></i>
                                                    <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">{t("wechatConsult")}</h4>
                                                </div>
                                                <div
                                                    className="w-48 h-48 rounded-lg overflow-hidden bg-white p-3 shadow-lg border border-gray-200 dark:border-gray-700 relative z-10">
                                                    <img
                                                        src="https://lf-code-agent.coze.cn/obj/x-ai-cn/315172962050/attachment/91051c9faa38d56118f15bac1a77561a_20251129135742.jpg"
                                                        alt="微信二维码"
                                                        className="w-full h-full object-cover" />
                                                </div>
                                            </motion.div>
                                            {}
                                            <motion.div
                                                className={cn(
                                                    "flex flex-col items-center p-6 rounded-xl border-2 relative overflow-hidden",
                                                    isDark ? "border-blue-800 bg-gray-700/50" : "border-blue-100 bg-white/70"
                                                )}
                                                whileHover={{
                                                    scale: 1.03
                                                }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 300
                                                }}>
                                                {}
                                                <div
                                                    className="absolute top-0 left-0 w-24 h-24 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                                                <div
                                                    className="absolute bottom-0 right-0 w-24 h-24 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <i className="fa-brands fa-whatsapp text-green-500 text-xl"></i>
                                                    <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">{t("whatsappConsult")}</h4>
                                                </div>
                                                <div
                                                    className="w-48 h-48 rounded-lg overflow-hidden bg-white p-3 shadow-lg border border-gray-200 dark:border-gray-700 relative z-10">
                                                    <img
                                                        src="https://lf-code-agent.coze.cn/obj/x-ai-cn/315172962050/attachment/xw_20251129151534_20251129151544.png"
                                                        alt="WhatsApp二维码"
                                                        className="w-full h-full object-cover" />
                                                </div>
                                            </motion.div>
                                            {}
                                            <motion.div
                                                className={cn(
                                                    "flex flex-col items-center p-6 rounded-xl border-2 relative overflow-hidden",
                                                    isDark ? "border-blue-800 bg-gray-700/50" : "border-blue-100 bg-white/70"
                                                )}
                                                whileHover={{
                                                    scale: 1.03
                                                }}
                                                transition={{
                                                    type: "spring",
                                                    stiffness: 300
                                                }}>
                                                {}
                                                <div
                                                    className="absolute top-0 right-0 w-24 h-24 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                                                <div
                                                    className="absolute bottom-0 left-0 w-24 h-24 bg-blue-600 rounded-full filter blur-3xl opacity-10"></div>
                                                <div className="flex items-center gap-2 mb-3">
                                                    <i className="fa-brands fa-weixin text-green-500 text-xl"></i>
                                                    <h4 className="text-lg font-semibold text-blue-600 dark:text-blue-400">{t("videoAccountConsult")}</h4>
                                                </div>
                                                <div
                                                    className="w-48 h-48 rounded-lg overflow-hidden bg-white p-3 shadow-lg border border-gray-200 dark:border-gray-700 relative z-10">
                                                    <img
                                                        src="https://lf-code-agent.coze.cn/obj/x-ai-cn/315172962050/attachment/xw_20251129151859_20251129151906.png"
                                                        alt="视频号二维码"
                                                        className="w-full h-full object-cover" />
                                                </div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                    {}
                    <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[{
                            title: "usLine",
                            icon: "fa-plane",
                            description: "usLineDesc"
                        }, {
                            title: "oversizedTransport",
                            icon: "fa-truck",
                            description: "oversizedTransportDesc"
                        }, {
                            title: "fbaFirstMile",
                            icon: "fa-warehouse",
                            description: "fbaFirstMileDesc"
                        }, {
                            title: "machineryTransport",
                            icon: "fa-cogs",
                            description: "machineryTransportDesc"
                        }].map((skill, index) => <motion.div
                            key={index}
                            className={cn(
                                "p-6 rounded-xl shadow-md flex flex-col items-center text-center border border-blue-100 hover:border-blue-300 transition-all duration-300",
                                isDark ? "bg-gray-700 hover:bg-gray-650" : "bg-white hover:shadow-lg"
                            )}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                margin: "-100px"
                            }}
                            variants={fadeIn}
                            transition={{
                                delay: index * 0.1
                            }}
                            whileHover={{
                                y: -5,

                                transition: {
                                    duration: 0.2
                                }
                            }}>
                            <div
                                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                                <i
                                    className={`fa-solid ${skill.icon} text-blue-600 dark:text-blue-400 text-xl`}></i>
                            </div>
                            <h3 className="text-xl font-semibold mb-2 text-blue-600 dark:text-blue-400">{t(skill.title)}</h3>
                            <p className={cn("text-sm", isDark ? "text-gray-400" : "text-gray-600")}>
                                {t(skill.description)}
                            </p>
                        </motion.div>)}
                    </div>
                </div>
            </section>
            {}
            <section className={cn("py-16", isDark ? "bg-gray-800" : "bg-white")}>
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <h2 className="text-3xl font-bold mb-4">{t("certifications")}</h2>
                        <p className={cn("text-gray-600 dark:text-gray-300")}>
                            {t("certificationsDesc")}
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {companyData.certifications.map((cert, index) => <motion.div
                            key={index}
                            className={cn(
                                "p-6 rounded-xl shadow-lg text-center",
                                isDark ? "bg-gray-700 hover:bg-gray-650" : "bg-gray-50 hover:bg-gray-100"
                            )}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                margin: "-100px"
                            }}
                            variants={fadeIn}
                            transition={{
                                delay: index * 0.1
                            }}
                            whileHover={{
                                y: -5,

                                transition: {
                                    duration: 0.2
                                }
                            }}>
                            <div
                                className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                                <i
                                    className="fa-solid fa-certificate text-blue-600 dark:text-blue-400 text-2xl"></i>
                            </div>
                            <h3 className="text-xl font-semibold mb-2">{t(cert)}</h3>
                        </motion.div>)}
                    </div>
                </div>
            </section>
            {}
            <section className={cn("py-16", isDark ? "bg-gray-900" : "bg-gray-50")}>
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <h2 className="text-3xl font-bold mb-4">{t("companyScale")}</h2>
                        <p className={cn("text-gray-600 dark:text-gray-300")}>
                            {t("companyScaleDesc")}
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                        {companyData.statistics.map((stat, index) => <motion.div
                            key={index}
                            className={cn(
                                "p-4 md:p-6 rounded-xl text-center",
                                isDark ? "bg-gray-800" : "bg-white shadow-md"
                            )}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                margin: "-100px"
                            }}
                            variants={fadeIn}
                            transition={{
                                delay: index * 0.05
                            }}
                            whileHover={{
                                scale: 1.05,

                                transition: {
                                    duration: 0.2
                                }
                            }}>
                            <p
                                className="text-3xl md:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
                                {stat.value}
                            </p>
                            <p
                                className={cn("text-sm md:text-base", isDark ? "text-gray-400" : "text-gray-600")}>
                                {t(stat.label)}
                            </p>
                        </motion.div>)}
                    </div>
                    <motion.div
                        className="mt-12 p-6 md:p-8 rounded-xl relative overflow-hidden"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <div
                            className={cn(
                                "p-6 md:p-8 rounded-xl relative z-10",
                                isDark ? "bg-blue-900/30 backdrop-blur-sm" : "bg-blue-50"
                            )}>
                            <h3 className="text-2xl font-bold mb-4">{t("serviceNetwork")}</h3>
                            <p className={cn("text-gray-600 dark:text-gray-300 mb-4")}>
                                {t("serviceNetworkDesc")}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {[{
                                    zh: "上海",
                                    en: "shanghai"
                                }, {
                                    zh: "深圳",
                                    en: "shenzhen"
                                }, {
                                    zh: "青岛",
                                    en: "qingdao"
                                }, {
                                    zh: "厦门",
                                    en: "xiamen"
                                }, {
                                    zh: "长沙",
                                    en: "changsha"
                                }, {
                                    zh: "合肥",
                                    en: "hefei"
                                }, {
                                    zh: "武汉",
                                    en: "wuhan"
                                }, {
                                    zh: "岳阳",
                                    en: "yueyang"
                                }, {
                                    zh: "常德",
                                    en: "changde"
                                }, {
                                    zh: "六安",
                                    en: "liuan"
                                }].map((city, index) => <span
                                    key={index}
                                    className={cn(
                                        "px-3 py-1 rounded-full text-sm",
                                        isDark ? "bg-blue-800 text-blue-200" : "bg-blue-100 text-blue-800"
                                    )}>
                                    {t(city.en)}
                                </span>)}
                            </div>
                        </div>
                        <div
                            className="absolute right-0 bottom-0 w-64 h-64 bg-blue-600 rounded-full filter blur-3xl opacity-10 -z-0"></div>
                    </motion.div>
                </div>
            </section>
            {}
            <section className={cn("py-16", isDark ? "bg-gray-800" : "bg-white")}>
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <h2 className="text-3xl font-bold mb-4">{t("servicesChannels")}</h2>
                        <p className={cn("text-gray-600 dark:text-gray-300")}>
                            {t("servicesChannelsDesc")}
                        </p>
                    </motion.div>
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={staggerContainer}>
                        {companyData.services.map((service, index) => <motion.div
                            key={index}
                            className={cn(
                                "p-6 rounded-xl shadow-lg flex flex-col",
                                isDark ? "bg-gray-700 hover:bg-gray-650" : "bg-gray-50 hover:bg-gray-100"
                            )}
                            variants={fadeIn}
                            whileHover={{
                                y: -5,

                                transition: {
                                    duration: 0.2
                                }
                            }}>
                            <div
                                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                                <i
                                    className={`fa-solid ${service.icon} text-blue-600 dark:text-blue-400 text-xl`}></i>
                            </div>
                            <h3 className="text-xl font-semibold mb-3">{t(service.title)}</h3>
                            <p className={cn("flex-grow", isDark ? "text-gray-400" : "text-gray-600")}>
                                {t(service.description)}
                            </p>
                        </motion.div>)}
                    </motion.div>
                    <motion.div
                        className="mt-12 p-6 rounded-xl bg-blue-600 text-white text-center"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <h3 className="text-2xl font-bold mb-4">{t("worryFreeService")}</h3>
                        <p className="max-w-3xl mx-auto mb-6 text-blue-100">
                            {t("worryFreeServiceDesc")}
                        </p>
                        <div className="flex flex-wrap justify-center gap-4">
                            {["DDP", "DDU", "LDP"].map((term, index) => <span
                                key={index}
                                className="px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm text-white font-medium">
                                {t("supportTradeTerms", {
                                    term
                                })}
                            </span>)}
                        </div>
                    </motion.div>
                </div>
            </section>
            {}
            <section className={cn("py-16", isDark ? "bg-gray-900" : "bg-gray-50")}>
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-3xl mx-auto text-center mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <h2 className="text-3xl font-bold mb-4">{t("coreValues")}</h2>
                        <p className={cn("text-gray-600 dark:text-gray-300")}>
                            {t("coreValuesDesc")}
                        </p>
                    </motion.div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                        {companyData.values.map((value, index) => <motion.div
                            key={index}
                            className={cn(
                                "p-6 rounded-xl text-center",
                                isDark ? "bg-gray-800" : "bg-white shadow-md"
                            )}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                margin: "-100px"
                            }}
                            variants={fadeIn}
                            transition={{
                                delay: index * 0.1
                            }}
                            whileHover={{
                                scale: 1.05,

                                transition: {
                                    duration: 0.2
                                }
                            }}>
                            <div
                                className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-blue-100 dark:bg-blue-900 mb-4">
                                <i
                                    className={`fa-solid ${value.icon} text-blue-600 dark:text-blue-400 text-xl`}></i>
                            </div>
                            <h3 className="text-lg font-semibold">{t(value.value)}</h3>
                        </motion.div>)}
                    </div>
                </div>
            </section>
            {}
            <section className={cn("py-16", isDark ? "bg-gray-800" : "bg-white")}>
                <div className="container mx-auto px-4">
                    <motion.div
                        className="max-w-4xl mx-auto"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            margin: "-100px"
                        }}
                        variants={fadeIn}>
                        <div
                            className={cn(
                                "p-8 rounded-2xl relative overflow-hidden",
                                isDark ? "bg-gradient-to-br from-blue-900 to-indigo-900" : "bg-gradient-to-br from-blue-500 to-indigo-600"
                            )}>
                            <div
                                className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full filter blur-3xl"></div>
                            <div
                                className="absolute bottom-0 left-0 w-64 h-64 bg-white/10 rounded-full filter blur-3xl"></div>
                            <div className="relative z-10 text-center text-white">
                                <h2 className="text-3xl font-bold mb-4">{t("chooseXiangCheng")}</h2>
                                <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
                                    {t("chooseXiangChengDesc")}
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
            {}
            <section className={cn("py-12", isDark ? "bg-gray-900" : "bg-gray-50")}>
                <div className="container mx-auto px-4 text-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true
                        }}
                        variants={fadeIn}>
                        <></>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;