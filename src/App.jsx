import { useEffect, useState } from "react";
import {
  Activity,
  ArrowRight,
  Calendar,
  Compass,
  FileText,
  Heart,
  Home,
  Menu,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  Stethoscope,
  Sun,
  Users,
  X,
} from "lucide-react";
import "./App.css";

const brandLogo = "/logo.svg";

const navLinks = [
  { name: "我们的初衷", id: "visions" },
  { name: "服务内容", id: "framework" },
  { name: "服务流程", id: "mechanism" },
  { name: "核心权益", id: "benefits" },
];

const visions = [
  {
    id: 1,
    title: "找好医生不再是难事",
    desc: "生病时不再需要四处托人找关系。我们帮您直接对接国内外的好专家，安排好挂号、看病、住院的每一个环节。",
    icon: Compass,
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "不在父母身边也放心",
    desc: "您在外打拼，我们替您在父母身边尽孝。从按时吃药到日常起居，甚至家里有突发情况，都有专业管家第一时间照看。",
    icon: Sun,
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 3,
    title: "把健康变成家族的底气",
    desc: "除了留给下一代财富，更要留下好身体和防范风险的意识。我们帮您把全家人的健康档案管起来，防患于未然。",
    icon: Sparkles,
    color: "bg-blue-100 text-blue-600",
  },
];

const services = [
  {
    category: "法律保障",
    title: "意定监护与资产规划",
    desc: "提供意定监护人服务、亲子鉴定、遗嘱公证及婚姻问题咨询。为您量身定制养老资金规划、资产传承、信托构建与资产保护。",
    icon: ShieldCheck,
    img: "/images/legal-planning.svg",
    bgColor: "bg-[#FFF4E6]",
    textColor: "text-[#994000]",
  },
  {
    category: "寻医问药",
    title: "医疗对接与器械监控",
    desc: "包含私人医师链接、专家预定机制、全天候体征监测、适老设备警报与120联动，确保突发情况极速响应。",
    icon: Stethoscope,
    img: "/images/medical-service.svg",
    bgColor: "bg-[#E6F0FF]",
    textColor: "text-[#003380]",
  },
  {
    category: "日常调理",
    title: "健康管理与营养学",
    desc: "提供上门助浴、中医理疗、术后康复及心理陪诊。由专业营养师定制药物指导、保健品搭配及专属日常饮食建议。",
    icon: Activity,
    img: "/images/health-management.svg",
    bgColor: "bg-[#FFF4E6]",
    textColor: "text-[#994000]",
  },
  {
    category: "居家养老",
    title: "家政与接送跑腿",
    desc: "提供高品质日常打扫、住家保姆、月嫂及深度清洁。包含代拿药、跑腿，以及护士定时上门打针换药。",
    icon: Home,
    img: "/images/home-care.svg",
    bgColor: "bg-[#E6F0FF]",
    textColor: "text-[#003380]",
  },
  {
    category: "充实生活",
    title: "旅行类与回馈活动",
    desc: "组织有随团医生护航的高端国内外游。定期举办科普讲座、展销会及圈层社交活动，为您提供高情绪价值的老年服务。",
    icon: Star,
    img: "/images/travel-community.svg",
    bgColor: "bg-[#E6F0FF]",
    textColor: "text-[#003380]",
  },
];

const mechanisms = [
  {
    step: "1",
    title: "全面体检建档",
    desc: "仔细梳理家人身体状况，建立详细的健康档案，把小毛病防在前面。",
  },
  {
    step: "2",
    title: "医生定期上门",
    desc: "私人医生每个季度都会上门一趟，像老朋友一样看看身体有什么新变化。",
  },
  {
    step: "3",
    title: "专家联合会诊",
    desc: "遇到拿不准的指标，我们会拿着数据找大医院的专家团队一起讨论，不盲目下结论。",
  },
  {
    step: "4",
    title: "全程陪诊陪护",
    desc: "如果需要去医院，挂号、找熟人、陪床这些麻烦事，我们全部包揽。",
  },
  {
    step: "5",
    title: "全方位生活管家",
    desc: "不只是看病，我们还包揽家政跑腿等便利服务、法律资产等专业规划、营养康复等增值调理，以及旅行社交等回馈活动，把家人照顾妥当。",
  },
];

const benefits = [
  {
    title: "每年4次名医上门",
    desc: "不用去医院排队，大医院的好医生直接请到家里来。全家人都能看，还能帮着把厚厚的体检报告讲清楚。",
    icon: Calendar,
  },
  {
    title: "24小时随叫随到",
    desc: "半夜不舒服？需要加急挂个号？打个电话，您的专属管家马上动用资源帮您安排妥当，陪诊陪护全包揽。",
    icon: PhoneCall,
  },
  {
    title: "终身家庭档案",
    desc: "家里人得过什么病、对什么药过敏，我们都记在专属档案里。以后不管去哪看病，医生一目了然，不走弯路。",
    icon: FileText,
  },
  {
    title: "省心生活大管家",
    desc: "找靠谱保姆月嫂、安排全屋深度保洁，甚至跑腿代开药、家里防摔防滑改造，家里的繁琐小事我们统统搞定。",
    icon: Home,
  },
  {
    title: "家族财富智囊团",
    desc: "联合经验丰富的律师和理财专家，帮您提前规划好资产传承、信托和遗嘱，让家族财富稳稳当当地交接。",
    icon: ShieldCheck,
  },
  {
    title: "长辈开心社交圈",
    desc: "安排有医生全程跟着的安心旅游，组织长辈们喜欢的健康讲座和老友聚会，让爸妈的退休生活有滋有味。",
    icon: Users,
  },
];

function BrandLogo({ className = "" }) {
  return (
    <img
      src={brandLogo}
      alt="星溪生命品牌 Logo"
      className={`h-11 w-auto select-none sm:h-12 ${className}`}
    />
  );
}

function XingxiWebsite() {
  const [hasScroll, setHasScroll] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setHasScroll(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showForm ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showForm]);

  const goTo = (event, targetId) => {
    event.preventDefault();
    setShowMenu(false);
    const section = document.getElementById(targetId);
    if (!section) return;

    const topOffset = section.offsetTop - 80;
    window.scrollTo({
      top: topOffset,
      behavior: "smooth",
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-orange-100">
      {showForm && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <div
            className="absolute inset-0 bg-[#00224D]/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowForm(false)}
          />
          <div className="animate-modal relative w-full max-w-lg rounded-[2.5rem] bg-white p-10 shadow-2xl sm:p-12">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-400 transition-colors hover:bg-orange-50 hover:text-orange-500"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="mb-6 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-orange-500" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-orange-500">
                Better Future Together
              </span>
            </div>
            <h3 className="mb-4 text-3xl font-black tracking-tight text-[#00224D]">
              告诉我们您的需求
            </h3>
            <p className="mb-8 text-base font-medium leading-7 text-slate-500">
              填好这个小表格，我们的专业顾问会尽快给您回个电话，聊聊怎么帮到您。
            </p>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="您的称呼"
                className="w-full rounded-2xl border-none bg-slate-50 px-6 py-4 font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                required
              />
              <div className="flex gap-4">
                <input
                  type="number"
                  min="1"
                  inputMode="numeric"
                  placeholder="您的年龄"
                  className="w-1/2 rounded-2xl border-none bg-slate-50 px-6 py-4 font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  required
                />
                <select
                  className="w-1/2 rounded-2xl border-none bg-slate-50 px-6 py-4 font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                  required
                  defaultValue=""
                >
                  <option value="" disabled>
                    您的性别
                  </option>
                  <option value="male">先生</option>
                  <option value="female">女士</option>
                </select>
              </div>
              <input
                type="tel"
                inputMode="tel"
                placeholder="您的联系电话"
                className="w-full rounded-2xl border-none bg-slate-50 px-6 py-4 font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20"
                required
              />
              <button
                type="submit"
                className="mt-4 w-full rounded-full bg-orange-500 px-8 py-4 text-lg font-black text-white shadow-xl shadow-orange-500/20 transition-all hover:-translate-y-1 hover:bg-orange-600"
              >
                提交并等待回电
              </button>
            </form>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setShowForm(true)}
        className="group fixed bottom-8 right-6 z-[90] flex animate-bounce items-center gap-3 rounded-full border-[3px] border-white bg-orange-500 px-5 py-3 font-black text-white shadow-2xl shadow-orange-500/40 transition-all hover:-translate-y-2 hover:animate-none hover:bg-orange-600 lg:right-12 lg:px-6 lg:py-4"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20 transition-transform group-hover:scale-110 lg:h-10 lg:w-10">
          <FileText className="h-5 w-5 text-white lg:h-6 lg:w-6" />
        </div>
        <span className="text-base tracking-tight lg:text-lg">获取专属方案</span>
      </button>

      <nav
        className={`fixed z-50 w-full transition-all duration-300 ${
          hasScroll
            ? "bg-white/95 py-3 shadow-sm backdrop-blur-md"
            : "bg-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-12">
          <button
            type="button"
            className="flex items-center"
            onClick={(event) => goTo(event, "hero")}
            aria-label="返回首页"
          >
            <BrandLogo className={hasScroll ? "h-10 sm:h-11" : "h-11 sm:h-12"} />
          </button>

          <div className="hidden items-center space-x-10 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => goTo(event, link.id)}
                className="text-base font-bold text-slate-600 transition-colors hover:text-orange-600"
              >
                {link.name}
              </a>
            ))}
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-full bg-orange-500 px-8 py-3 text-base font-bold text-white shadow-md shadow-orange-500/20 transition-all hover:bg-orange-600"
            >
              获取专属方案
            </button>
          </div>

          <div className="text-[#00224D] md:hidden">
            <button type="button" onClick={() => setShowMenu((open) => !open)} className="p-2">
              {showMenu ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
            </button>
          </div>
        </div>

        {showMenu && (
          <div className="mx-4 mt-4 rounded-[2rem] border border-slate-100 bg-white/95 p-6 shadow-xl backdrop-blur-md md:hidden">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(event) => goTo(event, link.id)}
                  className="rounded-2xl bg-slate-50 px-5 py-4 text-base font-bold text-slate-700 transition-colors hover:bg-orange-50 hover:text-orange-600"
                >
                  {link.name}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false);
                  setShowForm(true);
                }}
                className="mt-2 rounded-full bg-orange-500 px-8 py-4 text-base font-bold text-white transition-all hover:bg-orange-600"
              >
                获取专属方案
              </button>
            </div>
          </div>
        )}
      </nav>

      <section
        id="hero"
        className="relative flex min-h-[90vh] items-center justify-center overflow-hidden bg-white pb-32 pt-40 text-center lg:pb-48 lg:pt-56"
      >
        <div className="absolute right-0 top-0 -z-10 h-[600px] w-[600px] translate-x-1/3 rounded-full bg-blue-50 opacity-60 blur-[100px]" />
        <div className="absolute bottom-0 left-0 -z-10 h-[400px] w-[400px] -translate-x-1/3 rounded-full bg-orange-50 opacity-60 blur-[100px]" />

        <div className="z-10 mx-auto w-full max-w-5xl px-6 lg:px-12">
          <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-5 py-2 text-sm font-bold uppercase tracking-[0.28em] text-[#0047AB]">
            <Sparkles className="h-4 w-4" />
            像家人一样温暖，比家人更专业
          </div>

          <h1 className="mb-8 text-5xl font-black leading-[1.1] tracking-tight text-[#00224D] sm:text-6xl lg:text-[5.5rem]">
            为父母养老，
            <br />
            <span className="text-orange-500">为全家护航。</span>
          </h1>

          <p className="mx-auto mb-14 max-w-3xl text-lg font-medium leading-8 text-slate-500 sm:text-xl lg:text-2xl">
            我们帮您把复杂的看病就医、身体调理和老人日常照料，变成家人身边踏实、靠谱的日常陪伴。
          </p>

          <div className="flex flex-col items-center justify-center gap-5 sm:flex-row">
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="w-full rounded-full bg-orange-500 px-10 py-4 text-lg font-black text-white shadow-xl shadow-orange-500/20 transition-all hover:-translate-y-1 hover:bg-orange-600 sm:w-auto"
            >
              免费获取专属方案
            </button>
            <button
              type="button"
              onClick={(event) => goTo(event, "visions")}
              className="flex w-full items-center justify-center gap-2 rounded-full border-2 border-slate-100 bg-white px-10 py-4 text-lg font-black text-[#00224D] transition-all hover:bg-slate-50 sm:w-auto"
            >
              看看我们能做什么
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      <section
        id="visions"
        className="relative overflow-hidden border-y border-slate-100 bg-slate-50 py-24"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-16 text-center">
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
              The Vision
            </p>
            <h2 className="text-4xl font-black tracking-tight text-[#00224D] lg:text-5xl">
              我们希望为您解决这些烦恼
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {visions.map((vision) => {
              const Icon = vision.icon;
              return (
                <div
                  key={vision.id}
                  className="group rounded-[2.5rem] border border-slate-100 bg-white p-10 shadow-sm transition-all hover:shadow-xl"
                >
                  <div
                    className={`mb-8 flex h-16 w-16 items-center justify-center rounded-2xl transition-transform group-hover:scale-110 ${vision.color}`}
                  >
                    <Icon className="h-7 w-7" />
                  </div>
                  <h4 className="mb-4 text-2xl font-black tracking-tight text-[#00224D]">
                    {vision.title}
                  </h4>
                  <p className="text-base font-medium leading-7 text-slate-500">{vision.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="framework" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-24 text-center">
            <h2 className="mb-8 text-5xl font-black tracking-tight text-[#00224D] lg:text-6xl">
              我们提供哪些服务
            </h2>
            <p className="mx-auto max-w-2xl text-xl font-medium leading-8 text-slate-500">
              针对不同家庭的需要，我们把复杂的医疗和生活服务，变成好用、贴心的日常安排。
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className={`group relative flex flex-col overflow-hidden rounded-[2.5rem] shadow-lg shadow-slate-100/50 transition-all duration-500 hover:-translate-y-2 ${item.bgColor}`}
                >
                  <div className="relative h-60 overflow-hidden bg-white">
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-all duration-700 group-hover:scale-[1.03]"
                    />
                    <div className="absolute left-5 top-5 rounded-full bg-white/95 px-4 py-1.5 shadow-sm backdrop-blur-sm">
                      <span className="text-sm font-black tracking-tight text-[#00224D]">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="relative flex flex-1 flex-col p-8 lg:p-10">
                    <div className="mb-5 flex items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm">
                        <Icon
                          className={`h-8 w-8 ${
                            item.textColor === "text-[#003380]"
                              ? "text-[#0047AB]"
                              : "text-[#FF6B00]"
                          }`}
                        />
                      </div>
                      <h3 className={`text-2xl font-black tracking-tight ${item.textColor}`}>
                        {item.title}
                      </h3>
                    </div>
                    <p className={`flex-1 pb-4 text-base font-medium leading-7 opacity-80 ${item.textColor}`}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="group flex flex-col items-center justify-center rounded-[2.5rem] bg-[#00224D] p-10 text-center text-white shadow-2xl shadow-blue-900/20 transition-all duration-500 hover:-translate-y-2 lg:p-12"
            >
              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-white/10 transition-transform group-hover:scale-110">
                <MessageCircle className="h-10 w-10 text-orange-500" />
              </div>
              <h3 className="mb-6 text-3xl font-black tracking-tight lg:text-4xl">
                自由搭配您的服务
              </h3>
              <p className="mb-10 text-base font-medium leading-7 text-blue-100/80 lg:text-lg">
                我们可以根据您家里的具体情况，挑出最合适的几项服务，拼成一个专属方案。
              </p>
              <span className="w-full rounded-full bg-white py-4 text-lg font-black text-[#00224D] shadow-sm transition-colors group-hover:bg-orange-500 group-hover:text-white">
                跟管家聊一聊
              </span>
            </button>
          </div>
        </div>
      </section>

      <section id="mechanism" className="bg-slate-50 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="mb-20 flex flex-col items-end justify-between gap-8 text-center lg:flex-row lg:text-left">
            <div className="lg:w-1/2">
              <p className="mb-4 text-sm font-bold uppercase tracking-[0.3em] text-orange-500">
                How we work
              </p>
              <h2 className="text-4xl font-black leading-tight tracking-tight text-[#00224D] lg:text-6xl">
                我们是怎么为您服务的
              </h2>
            </div>
            <p className="text-lg font-medium leading-8 text-slate-500 lg:w-1/2 lg:border-l-4 lg:border-orange-500/20 lg:pl-10">
              从签下合同的那一天起，我们就把您的家人当成自己的长辈来照顾。
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {mechanisms.map((item) => (
              <div
                key={item.step}
                className="group flex flex-col rounded-[2rem] border border-slate-100 bg-white p-8 shadow-sm transition-all hover:border-blue-100 hover:shadow-xl"
              >
                <div className="mb-6 flex h-14 w-14 shrink-0 -rotate-3 items-center justify-center rounded-2xl bg-blue-50 text-2xl font-black text-[#0047AB] transition-all group-hover:bg-[#0047AB] group-hover:text-white">
                  {item.step}
                </div>
                <h4 className="mb-3 text-xl font-black tracking-tight text-[#00224D]">
                  {item.title}
                </h4>
                <p className="flex-1 text-[15px] font-medium leading-7 text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="overflow-hidden bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <div className="relative overflow-hidden rounded-[3rem] bg-[#00224D] p-10 text-white lg:rounded-[4rem] lg:p-20">
            <div className="absolute right-0 top-0 -mr-48 -mt-48 h-96 w-96 rounded-full bg-blue-500/10 blur-[100px]" />
            <div className="relative z-10">
              <div className="mb-12 flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 backdrop-blur lg:h-16 lg:w-16">
                  <Star className="h-7 w-7 fill-orange-500 text-orange-500 lg:h-8 lg:w-8" />
                </div>
                <h2 className="text-3xl font-black tracking-tight lg:text-5xl">
                  加入星溪，您将获得什么
                </h2>
              </div>

              <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
                {benefits.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="rounded-3xl border border-white/10 bg-white/5 p-8 transition-colors hover:bg-white/10"
                    >
                      <Icon className="mb-5 h-9 w-9 text-orange-500" />
                      <h4 className="mb-3 text-xl font-bold tracking-tight lg:text-2xl">
                        {item.title}
                      </h4>
                      <p className="text-[15px] font-medium leading-7 text-blue-100/80">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white px-6 py-16 lg:px-12 lg:py-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[3rem] bg-orange-500 p-10 text-center lg:rounded-[4rem] lg:p-20">
          <div className="absolute right-[-10%] top-[-20%] h-[400px] w-[400px] rounded-full bg-white opacity-10" />
          <div className="relative z-10 mx-auto max-w-2xl">
            <Heart className="mx-auto mb-8 h-14 w-14 fill-white text-white lg:h-16 lg:w-16" />
            <h2 className="mb-8 text-4xl font-black leading-[1.2] tracking-tight text-white lg:text-6xl">
              把烦恼交给我们，
              <br />
              把安心留给家人
            </h2>
            <p className="mb-12 text-lg font-medium leading-8 text-orange-50 lg:text-xl">
              花两分钟填个表，告诉我们您最担心的事。我们会安排最懂您的顾问，为您出一份实实在在的解决方案。
            </p>
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className="rounded-full bg-[#00224D] px-10 py-5 text-xl font-black text-white shadow-xl transition-all hover:-translate-y-1 hover:bg-slate-900 lg:px-12 lg:py-6 lg:text-2xl"
            >
              立刻填写需求
            </button>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-50 bg-white py-12 font-bold text-slate-400 lg:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 lg:px-12 md:flex-row">
          <button
            type="button"
            className="flex items-center transition-opacity hover:opacity-90"
            onClick={(event) => goTo(event, "hero")}
            aria-label="返回首页"
          >
            <BrandLogo className="h-11 sm:h-12" />
          </button>

          <div className="flex flex-wrap justify-center gap-8 text-sm font-black tracking-tight">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(event) => goTo(event, link.id)}
                className="transition-colors hover:text-orange-500"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={(event) => goTo(event, "contact")} className="transition-colors hover:text-orange-500">
              联系我们
            </a>
          </div>

          <p className="text-xs font-black uppercase opacity-60">
            © {new Date().getFullYear()} XINGXI LIFE. ALL RIGHTS RESERVED.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default XingxiWebsite;
