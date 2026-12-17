"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowUpRightIcon,
  ArrowRightIcon,
  CodeBracketIcon,
  CursorArrowRaysIcon,
  DevicePhoneMobileIcon,
  GlobeAltIcon,
  Squares2X2Icon,
  SparklesIcon,
  XMarkIcon,
  Bars3Icon,
  CheckIcon,
  ShoppingBagIcon,
  MagnifyingGlassIcon,
  WrenchScrewdriverIcon,
  BoltIcon,
  PhoneIcon,
  EnvelopeIcon,
  ChatBubbleLeftRightIcon,
  MegaphoneIcon,
} from "@heroicons/react/24/outline";

const siteContact = {
  phone: "+66 44 111 681",
  phoneHref: "tel:+6644111681",
  email: "easyfastsite69@gmail.com",
  facebook: "https://www.facebook.com/easyfastsite",
};
const serviceHighlights = [
  "ออกแบบเว็บไซต์ให้เหมาะกับธุรกิจและแบรนด์",
  "รับทำเว็บไซต์บริษัท ร้านค้าออนไลน์ และ Landing Page",
  "ปรับปรุงเว็บไซต์เดิม พร้อม SEO เบื้องต้น",
  "ตั้งค่า Google Ads และระบบวัดผล Conversion",
  "เชื่อมต่อ LINE และช่องทางโซเชียลมีเดียให้พร้อมใช้งาน",
  "ส่งมอบสิทธิ์ Admin พร้อมแนะนำการใช้งาน",
  "ให้คำปรึกษาและดูแลหลังส่งมอบ",
];
const services = [
  {
    icon: GlobeAltIcon,
    category: "BUSINESS WEBSITE",
    title: "เว็บไซต์ธุรกิจและองค์กร",
    description:
      "สร้างภาพลักษณ์ให้แบรนด์ พร้อมนำเสนอบริการและข้อมูลที่ลูกค้าต้องการอย่างชัดเจน",
    features: [
      "หน้าแนะนำธุรกิจและบริการ",
      "แบบฟอร์มติดต่อและแผนที่",
      "รองรับมือถือและแท็บเล็ต",
    ],
  },
  {
    icon: CursorArrowRaysIcon,
    category: "LANDING PAGE",
    title: "หน้าเว็บสำหรับแคมเปญ",
    description: "รวมจุดขายไว้ในหน้าเดียว ช่วยให้ผู้เข้าชมเข้าใจข้อเสนอและติดต่อได้สะดวก",
    features: [
      "ออกแบบตามเป้าหมายแคมเปญ",
      "ปุ่มติดต่อและฟอร์มรับข้อมูล",
      "เชื่อมเครื่องมือวัดผล",
    ],
  },
  {
    icon: ShoppingBagIcon,
    category: "E-COMMERCE",
    title: "ร้านค้าออนไลน์",
    description: "เปลี่ยนสินค้าให้เป็นหน้าร้านที่เลือกซื้อได้ง่าย พร้อมระบบจัดการสำหรับเจ้าของร้าน",
    features: [
      "แค็ตตาล็อกและหมวดหมู่สินค้า",
      "ตะกร้าและขั้นตอนสั่งซื้อ",
      "เชื่อมช่องทางชำระเงิน",
    ],
  },
  {
    icon: CodeBracketIcon,
    category: "WEB APPLICATION",
    title: "ระบบเว็บแอปตามโจทย์",
    description:
      "พัฒนาระบบให้เข้ากับวิธีทำงานของธุรกิจ ลดขั้นตอนที่ซ้ำและจัดการข้อมูลให้เป็นระเบียบ",
    features: [
      "ระบบสมาชิกและสิทธิ์ผู้ใช้งาน",
      "ระบบจองหรือรับคำร้อง",
      "เชื่อม API และฐานข้อมูล",
    ],
  },
  {
    icon: Squares2X2Icon,
    category: "CMS & DASHBOARD",
    title: "ระบบจัดการและแดชบอร์ด",
    description: "ให้ทีมอัปเดตเนื้อหาและติดตามข้อมูลสำคัญได้ด้วยตัวเอง ผ่านหน้าจอที่เข้าใจง่าย",
    features: [
      "จัดการบทความและเนื้อหา",
      "ตารางข้อมูลและตัวกรอง",
      "รายงานตามข้อมูลที่ธุรกิจมี",
    ],
  },
  {
    icon: SparklesIcon,
    category: "UI / UX & REDESIGN",
    title: "ออกแบบและปรับโฉมเว็บไซต์",
    description:
      "ทบทวนโครงสร้างและหน้าตาของเว็บ ให้สื่อสารแบรนด์ชัดขึ้นและใช้งานสะดวกกว่าเดิม",
    features: [
      "วางโครงสร้างหน้าและเส้นทางผู้ใช้",
      "ออกแบบหน้าจอและต้นแบบ",
      "ปรับการแสดงผลทุกอุปกรณ์",
    ],
  },
  {
    icon: MagnifyingGlassIcon,
    category: "TECHNICAL SEO",
    title: "วางพื้นฐาน SEO",
    description:
      "จัดโครงสร้างเว็บไซต์ให้เครื่องมือค้นหาเข้าใจเนื้อหา และพร้อมต่อยอดงานด้านการค้นหา",
    features: [
      "ชื่อหน้าและคำอธิบาย",
      "Sitemap และโครงสร้างหัวข้อ",
      "ข้อมูลสำหรับแชร์บนโซเชียล",
    ],
  },
  {
    icon: BoltIcon,
    category: "PERFORMANCE & ANALYTICS",
    title: "ปรับความเร็วและวัดผล",
    description:
      "ตรวจหาจุดที่ทำให้เว็บโหลดช้า พร้อมตั้งค่าการวัดผลเพื่อเข้าใจการใช้งานของผู้เข้าชม",
    features: [
      "ปรับรูปภาพและทรัพยากรหน้าเว็บ",
      "ตรวจประสบการณ์บนมือถือ",
      "ตั้งค่า Analytics และเหตุการณ์สำคัญ",
    ],
  },
  {
    icon: MegaphoneIcon,
    category: "GOOGLE ADS & CONVERSION",
    title: "ตั้งค่า Google Ads และ Conversion",
    description:
      "เตรียมแคมเปญโฆษณาและระบบวัดผลให้สอดคล้องกับเป้าหมายธุรกิจ เพื่อใช้ข้อมูลประกอบการปรับปรุงแคมเปญ",
    features: [
      "ตั้งค่าบัญชีและแคมเปญ Google Ads",
      "ติดตั้งและทดสอบ Conversion",
      "วัดผลการติดต่อและการสั่งซื้อ",
    ],
  },
  {
    icon: ChatBubbleLeftRightIcon,
    category: "LINE & SOCIAL INTEGRATION",
    title: "เชื่อมต่อ LINE และโซเชียลมีเดีย",
    description:
      "เชื่อมเว็บไซต์กับช่องทางที่ลูกค้าใช้งาน ให้การสอบถามและติดตามธุรกิจทำได้สะดวกจากทุกหน้า",
    features: [
      "ปุ่มติดต่อ LINE ตามบัญชีธุรกิจ",
      "เชื่อม Facebook และช่องทางโซเชียล",
      "ตรวจสอบลิงก์และการใช้งานบนมือถือ",
    ],
  },
  {
    icon: WrenchScrewdriverIcon,
    category: "CARE & SUPPORT",
    title: "ดูแลและต่อยอดเว็บไซต์",
    description:
      "ช่วยดูแลเว็บหลังเปิดใช้งาน ตั้งแต่แก้ไขเนื้อหาไปจนถึงพัฒนาฟีเจอร์เพิ่มเติมตามความต้องการ",
    features: [
      "อัปเดตเนื้อหาและแก้ไขปัญหา",
      "ตั้งค่าโดเมนและโฮสติ้ง",
      "ส่งมอบสิทธิ์ Admin พร้อมแนะนำการใช้งาน",
    ],
  },
];

const projects = [
  {
    title: "The Condo Decor",
    category: "Business",
    type: "INTERIOR & FURNITURE",
    image: "/images/projects/4.jpg",
    description:
      "เว็บไซต์นำเสนอแบรนด์ตกแต่งภายในและเฟอร์นิเจอร์ จัดวางคอลเลกชันและภาพบรรยากาศให้โดดเด่น",
    tags: ["ตกแต่งภายใน", "Brand Website"],
  },
  {
    title: "Packlnw Fulfillment",
    category: "Business",
    type: "LOGISTICS & FULFILLMENT",
    image: "/images/projects/3.jpg",
    description:
      "เว็บไซต์ธุรกิจคลังสินค้าและบริการ Fulfillment นำเสนอบริการ ขั้นตอนการทำงาน และช่องทางติดต่อ",
    tags: ["โลจิสติกส์", "เว็บไซต์บริษัท"],
  },
  {
    title: "Noelle Thailand",
    category: "Shop",
    type: "BEAUTY & SKINCARE",
    image: "/images/projects/5.jpg",
    description: "เว็บไซต์ผลิตภัณฑ์ดูแลผิว โทนสีธรรมชาติ พร้อมพื้นที่นำเสนอสินค้าและข้อมูลแบรนด์",
    tags: ["สกินแคร์", "สินค้าและแบรนด์"],
  },
  {
    title: "AAOO Group",
    category: "Business",
    type: "VETERINARY & PET CARE",
    image: "/images/projects/6.jpg",
    description:
      "เว็บไซต์ธุรกิจบริการเกี่ยวกับสัตว์เลี้ยง นำเสนอบริการ โปรแกรม และข้อมูลสำหรับผู้สนใจ",
    tags: ["สัตว์เลี้ยง", "เว็บไซต์ธุรกิจ"],
  },
  {
    title: "SW Roofing Engineering",
    category: "Business",
    type: "ENGINEERING & CONSTRUCTION",
    image: "/images/projects/8.jpg",
    description:
      "เว็บไซต์บริการงานหลังคาและวิศวกรรม นำเสนอขอบเขตงานและภาพโครงการสำหรับลูกค้าธุรกิจ",
    tags: ["งานวิศวกรรม", "เว็บไซต์บริษัท"],
  },
  {
    title: "LightPlus",
    category: "Shop",
    type: "LIGHTING SOLUTIONS",
    image: "/images/projects/17.jpg",
    description:
      "เว็บไซต์ผลิตภัณฑ์แสงสว่างและโคมไฟ จัดวางหมวดหมู่สินค้าและภาพการใช้งานในพื้นที่ต่าง ๆ",
    tags: ["โคมไฟ", "แค็ตตาล็อกสินค้า"],
  },
  {
    title: "Potato King",
    category: "Shop",
    type: "FOOD & SNACKS",
    image: "/images/projects/7.jpg",
    description:
      "เว็บไซต์แบรนด์อาหารและขนม นำเสนอสินค้าในรูปแบบที่จดจำง่าย พร้อมข้อมูลสำหรับผู้สนใจ",
    tags: ["อาหาร", "เว็บไซต์แบรนด์"],
  },
  {
    title: "MedTU Alumni",
    category: "Business",
    type: "ALUMNI & COMMUNITY",
    image: "/images/projects/9.jpg",
    description:
      "เว็บไซต์ชุมชนศิษย์เก่า รวบรวมข่าวสาร กิจกรรม และข้อมูลสำหรับสมาชิกไว้ในพื้นที่เดียว",
    tags: ["องค์กร", "ชุมชนและสมาชิก"],
  },
  {
    title: "Sena Korean",
    category: "Service",
    type: "EDUCATION & LANGUAGE",
    image: "/images/projects/10.jpg",
    description:
      "เว็บไซต์สถาบันสอนภาษาเกาหลี นำเสนอหลักสูตรและข้อมูลสำหรับผู้เรียน พร้อมช่องทางสอบถาม",
    tags: ["การศึกษา", "ธุรกิจบริการ"],
  },
  {
    title: "Chawispon",
    category: "Business",
    type: "INDUSTRIAL SOLUTIONS",
    image: "/images/projects/11.jpg",
    description:
      "เว็บไซต์สินค้าและบริการอุตสาหกรรม จัดกลุ่มผลิตภัณฑ์และข้อมูลบริษัทให้ค้นหาได้สะดวก",
    tags: ["อุตสาหกรรม", "เว็บไซต์บริษัท"],
  },
  {
    title: "FDN Furniture",
    category: "Shop",
    type: "FURNITURE & LIVING",
    image: "/images/projects/12.jpg",
    description:
      "เว็บไซต์เฟอร์นิเจอร์โทนเข้ม นำเสนอคอลเลกชันและภาพห้อง เพื่อสื่อถึงสไตล์ของแบรนด์",
    tags: ["เฟอร์นิเจอร์", "แค็ตตาล็อกสินค้า"],
  },
  {
    title: "Touch of Europe Travel",
    category: "Service",
    type: "TRAVEL & TOURISM",
    image: "/images/projects/13.jpg",
    description:
      "เว็บไซต์ธุรกิจท่องเที่ยว นำเสนอจุดหมายปลายทาง โปรแกรม และรายละเอียดบริการทัวร์",
    tags: ["ท่องเที่ยว", "ธุรกิจบริการ"],
  },
  {
    title: "THT Progress",
    category: "Business",
    type: "INDUSTRIAL PRODUCTS",
    image: "/images/projects/14.jpg",
    description:
      "เว็บไซต์สินค้าอุตสาหกรรม นำเสนอหมวดหมู่สินค้า แบรนด์ และข้อมูลสำหรับลูกค้าองค์กร",
    tags: ["สินค้าอุตสาหกรรม", "เว็บไซต์บริษัท"],
  },
  {
    title: "Immix Face",
    category: "Shop",
    type: "SCENT & THERAPY",
    image: "/images/projects/15.jpg",
    description:
      "เว็บไซต์แบรนด์น้ำหอมและผลิตภัณฑ์กลิ่นหอม นำเสนอสินค้าและบรรยากาศของแบรนด์ด้วยโทนสีอบอุ่น",
    tags: ["น้ำหอม", "เว็บไซต์แบรนด์"],
  },
  {
    title: "Labo Wood",
    category: "Shop",
    type: "AROMATHERAPY & WELLNESS",
    image: "/images/projects/16.jpg",
    description:
      "เว็บไซต์ผลิตภัณฑ์อโรม่าและน้ำมันหอมระเหย นำเสนอสินค้าและการใช้งานในสไตล์ธรรมชาติ",
    tags: ["อโรม่า", "สินค้าและแบรนด์"],
  },
  {
    title: "Luv Thai Food",
    category: "Service",
    type: "FOOD TRAILER & RESTAURANT",
    image: "/images/projects/18.jpg",
    description:
      "เว็บไซต์ร้านอาหารไทยแบบ Food Trailer แสดงเมนู บรรยากาศ และข้อมูลที่ลูกค้าต้องการก่อนสั่งอาหาร",
    tags: ["ร้านอาหาร", "ธุรกิจบริการ"],
  },
  {
    title: "ThaiTee Food",
    category: "Service",
    type: "THAI RESTAURANT",
    image: "/images/projects/19.jpg",
    description:
      "เว็บไซต์ร้านอาหารไทย นำเสนอเมนูเด่นและข้อมูลร้าน พร้อมพื้นที่เชื่อมต่อช่องทางติดต่อ",
    tags: ["ร้านอาหาร", "ธุรกิจบริการ"],
  },
  {
    title: "Bigfish",
    category: "Service",
    type: "BRANDING & CREATIVE",
    image: "/images/projects/20.jpg",
    description:
      "เว็บไซต์เอเจนซีสร้างแบรนด์ นำเสนองานสร้างสรรค์และบริการด้วยการจัดวางที่เน้นภาพผลงาน",
    tags: ["เอเจนซี", "งานสร้างสรรค์"],
  },
];
const steps = [
  { icon: SparklesIcon, title: "Discover", text: "เข้าใจโจทย์และเป้าหมาย" },
  { icon: CursorArrowRaysIcon, title: "Design", text: "ออกแบบประสบการณ์" },
  { icon: CodeBracketIcon, title: "Develop", text: "เปลี่ยนไอเดียเป็นโค้ด" },
  { icon: GlobeAltIcon, title: "Deliver", text: "พร้อมใช้งานจริง" },
];
const skillGroups = {
  ภาพลักษณ์ธุรกิจ: [
    "ดีไซน์ตามอัตลักษณ์แบรนด์",
    "นำเสนอบริการชัดเจน",
    "จัดหมวดหมู่เนื้อหา",
    "รองรับทุกหน้าจอ",
  ],
  การติดต่อและขาย: [
    "แบบฟอร์มรับลูกค้า",
    "ปุ่มติดต่อ LINE / โทรศัพท์",
    "แค็ตตาล็อกสินค้า",
    "วัดผลการใช้งาน",
  ],
  การดูแลต่อยอด: [
    "ระบบจัดการเนื้อหา",
    "พื้นฐาน SEO",
    "ปรับปรุงประสิทธิภาพ",
    "เพิ่มฟีเจอร์ตามโจทย์",
  ],
};

export default function Portfolio() {
  const [menu, setMenu] = useState(false);
  const [contactSubject, setContactSubject] = useState("");
  const [filter, setFilter] = useState("All");
  const [visibleProjects, setVisibleProjects] = useState(6);
  const [skill, setSkill] = useState("ภาพลักษณ์ธุรกิจ");
  const [selected, setSelected] = useState(null);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const dialog = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (selected) {
      previousFocus.current = document.activeElement;
      dialog.current.showModal();
    } else if (dialog.current?.open) {
      dialog.current.close();
    }
  }, [selected]);

  async function sendMessage(event) {
    event.preventDefault();
    setStatus("sending");
    setError("");
    const form = event.currentTarget;
    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await response.json();
      if (!response.ok)
        throw new Error(data.error || "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้ง");
      setStatus("sent");
      form.reset();
      setContactSubject("");
    } catch (err) {
      setStatus("error");
      setError(err.message);
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        ข้ามไปยังเนื้อหา
      </a>
      <header className="site-header">
        <nav className="wrap nav" aria-label="เมนูหลัก">
          <a href="#" className="wordmark" aria-label="Easyfastsite หน้าแรก">
            Easyfastsite<span className="logo-dot">.</span>
          </a>
          <div className={`nav-links ${menu ? "is-open" : ""}`}>
            {[
              ["#services", "บริการ"],
              ["#about", "ทำไมเลือกเรา"],
              ["#projects", "ผลงาน"],
              ["#process", "วิธีทำงาน"],
            ].map(([href, text]) => (
              <a key={href} href={href} onClick={() => setMenu(false)}>
                {text}
              </a>
            ))}
            <a
              href="#contact"
              className="mobile-contact"
              onClick={() => setMenu(false)}
            >
              คุยเรื่องโปรเจกต์ <ArrowUpRightIcon />
            </a>
          </div>
          <div className="nav-right">
            <span className="nav-note">BUSINESS WEB DESIGN</span>
            <a href="#contact" className="button button-small">
              ปรึกษาทำเว็บไซต์ <ArrowUpRightIcon />
            </a>
          </div>
          <button
            className="menu-toggle"
            aria-label={menu ? "ปิดเมนู" : "เปิดเมนู"}
            aria-expanded={menu}
            onClick={() => setMenu(!menu)}
          >
            {menu ? <XMarkIcon /> : <Bars3Icon />}
          </button>
        </nav>
      </header>

      <main id="main">
        <section className="business-hero">
          <div className="hero-glow" />
          <div className="wrap">
            <div className="business-hero-grid">
              <div className="business-hero-copy">
                <span className="eyebrow">
                  EASYFASTSITE · BUSINESS WEB DESIGN
                </span>
                <h1>
                  ออกแบบเว็บไซต์
                  <br />
                  ให้ธุรกิจคุณ
                  <br />
                  <span className="gradient-text">ดูดี พร้อมเติบโต</span>
                </h1>
                <p>
                  สร้างความประทับใจตั้งแต่คลิกแรก ด้วยเว็บไซต์ที่สื่อสารแบรนด์ชัดเจน ใช้งานง่าย
                  และช่วยให้ลูกค้าติดต่อธุรกิจคุณได้สะดวก
                </p>
                <div className="hero-actions">
                  <a href="#contact" className="button">
                    ปรึกษาเว็บไซต์ของคุณ <ArrowUpRightIcon />
                  </a>
                  <a href="#services" className="text-button">
                    สำรวจบริการ <ArrowDown />
                  </a>
                </div>
                <ul className="business-promises">
                  <li>
                    <CheckIcon />
                    ออกแบบให้เข้ากับแบรนด์
                  </li>
                  <li>
                    <CheckIcon />
                    รองรับมือถือ
                  </li>
                  <li>
                    <CheckIcon />
                    พร้อมต่อยอดธุรกิจ
                  </li>
                </ul>
              </div>
              <div className="business-showcase">
                <div className="sample-browser">
                  <div className="browser-bar">
                    <span className="window-dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span>your-business.co.th</span>
                    <GlobeAltIcon />
                  </div>
                  <div className="sample-site">
                    <div className="sample-nav">
                      <strong>
                        YOUR<span>BUSINESS</span>
                      </strong>
                      <span>เกี่ยวกับเรา &nbsp; บริการ</span>
                      <a href="#contact">ติดต่อเรา ↗</a>
                    </div>
                    <div className="sample-hero">
                      <div>
                        <span className="sample-eyebrow">
                          DESIGNED FOR YOUR NEXT CHAPTER
                        </span>
                        <h2>
                          ธุรกิจที่คุณสร้าง
                          <br />
                          เว็บไซต์ที่ใช่
                        </h2>
                        <p>
                          บอกเล่าตัวตน นำเสนอสิ่งที่คุณทำ
                          <br />
                          เชื่อมต่อกับลูกค้าได้ทุกวัน
                        </p>
                        <a href="#contact">
                          เริ่มต้นพูดคุย <ArrowUpRightIcon />
                        </a>
                      </div>
                      <div className="sample-art" aria-hidden="true">
                        <div className="art-arch" />
                        <div className="art-plinth" />
                        <div className="art-sphere" />
                        <span>
                          MAKE
                          <br />
                          YOUR
                          <br />
                          MARK.
                        </span>
                      </div>
                    </div>
                    <div className="sample-features">
                      <span>
                        <GlobeAltIcon /> Brand presence
                      </span>
                      <span>
                        <DevicePhoneMobileIcon /> Mobile ready
                      </span>
                      <span>
                        <CursorArrowRaysIcon /> Easy to connect
                      </span>
                    </div>
                  </div>
                </div>
                <div className="showcase-caption">
                  <span className="status-dot" />
                  <span>ตัวอย่างแนวทางเว็บไซต์ธุรกิจ</span>
                  <span>DESIGNED TO CONNECT</span>
                </div>
              </div>
            </div>
            <div className="business-foundations">
              <span>
                เว็บไซต์ที่คิดจาก
                <br />
                <strong>เป้าหมายของธุรกิจคุณ</strong>
              </span>
              <div>
                <span>01</span>
                <strong>สร้างความน่าเชื่อถือ</strong>
                <p>ให้ลูกค้ารู้จักและเข้าใจแบรนด์</p>
              </div>
              <div>
                <span>02</span>
                <strong>นำเสนอสินค้าและบริการ</strong>
                <p>จัดข้อมูลให้ค้นหาและตัดสินใจง่าย</p>
              </div>
              <div>
                <span>03</span>
                <strong>เปิดทางให้ลูกค้าติดต่อ</strong>
                <p>เชื่อมจากความสนใจสู่บทสนทนา</p>
              </div>
            </div>
          </div>
        </section>
        <div className="toolkit-strip wrap business-industries">
          <span>ออกแบบให้เหมาะกับธุรกิจที่แตกต่าง</span>
          <div>
            บริษัทและองค์กร <i>✳</i> ธุรกิจบริการ <i>✳</i> ร้านค้าออนไลน์ <i>✳</i>{" "}
            แบรนด์และ SME
          </div>
        </div>

        <section id="services" className="services-section">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <span className="eyebrow">WHAT WE CAN BUILD FOR YOU</span>
                <h2>
                  ครบเรื่องเว็บไซต์{" "}
                  <span className="gradient-text">พร้อมเติบโตไปด้วยกัน</span>
                </h2>
                <p>เลือกบริการที่เหมาะกับธุรกิจ ตั้งแต่เริ่มต้นสร้างเว็บ จนถึงดูแลและต่อยอด</p>
              </div>
              <span className="services-total">
                {String(services.length).padStart(2, "0")} SERVICES{" "}
                <ArrowDown />
              </span>
            </div>
            <div className="services-grid">
              {services.map(
                (
                  { icon: Icon, category, title, description, features },
                  index,
                ) => (
                  <article className="service-card" key={category}>
                    <div className="service-top">
                      <span
                        className={`service-icon service-tone-${index % 3}`}
                      >
                        <Icon />
                      </span>
                      <span className="service-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="micro-label">{category}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                    <ul>
                      {features.map((feature) => (
                        <li key={feature}>
                          <CheckIcon />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="#contact"
                      className="service-link"
                      aria-label={`สอบถามบริการ${title}`}
                      onClick={() => {
                        setContactSubject(`สอบถามบริการ${title}`);
                        setStatus("idle");
                        setError("");
                      }}
                    >
                      คุยเรื่องบริการนี้ <ArrowUpRightIcon />
                    </a>
                  </article>
                ),
              )}
            </div>
            <div className="services-consult">
              <div>
                <strong>ยังไม่แน่ใจว่าควรเริ่มจากตรงไหน?</strong>
                <p>เล่าเป้าหมายของคุณ แล้วมาช่วยกันเลือกแนวทางที่เหมาะสม</p>
              </div>
              <a href="#contact" className="button button-small">
                ปรึกษาเรื่องเว็บไซต์ <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </section>

        <section
          className="business-inclusions wrap"
          aria-labelledby="inclusions-heading"
        >
          <div>
            <span className="eyebrow">DESIGN · CONNECT · HANDOVER</span>
            <h2 id="inclusions-heading">
              ดูแลตั้งแต่ดีไซน์
              <br />
              <span className="gradient-text">จนถึงส่งมอบ</span>
            </h2>
            <p>วางแผนสิ่งที่เว็บไซต์ต้องทำให้ธุรกิจ พร้อมเตรียมคุณให้ดูแลเว็บไซต์ต่อได้</p>
          </div>
          <ul>
            {serviceHighlights.map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="section wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SELECTED PROJECTS</span>
              <h2>
                เว็บไซต์ที่ดี เริ่มจาก<span className="gradient-text">ความตั้งใจ</span>
              </h2>
              <p>
                สำรวจตัวอย่างงานออกแบบและรูปแบบการใช้งาน เพื่อหาแนวทางที่เหมาะกับธุรกิจคุณ
              </p>
            </div>
            <span className="section-index">01 / WORK</span>
          </div>
          <div className="project-toolbar">
            <div className="filter-group" role="group" aria-label="ประเภทผลงาน">
              {[
                ["All", "ทั้งหมด"],
                ["Business", "ธุรกิจและองค์กร"],
                ["Shop", "สินค้าและแบรนด์"],
                ["Service", "ธุรกิจบริการ"],
              ].map(([value, label]) => (
                <button
                  key={value}
                  aria-pressed={filter === value}
                  className={filter === value ? "selected" : ""}
                  onClick={() => {
                    setFilter(value);
                    setVisibleProjects(6);
                  }}
                >
                  {label}
                  <span>
                    {String(
                      projects.filter(
                        (project) =>
                          value === "All" || project.category === value,
                      ).length,
                    ).padStart(2, "0")}
                  </span>
                </button>
              ))}
            </div>
            <span className="project-count">
              {String(
                projects.filter(
                  (p) => filter === "All" || p.category === filter,
                ).length,
              ).padStart(2, "0")}{" "}
              projects.
            </span>
          </div>
          <div className="project-grid">
            {projects
              .filter((p) => filter === "All" || p.category === filter)
              .slice(0, visibleProjects)
              .map((project) => (
                <button
                  className="project-card"
                  key={project.title}
                  onClick={() => setSelected(project)}
                >
                  <div className="project-image">
                    <Image
                      src={project.image}
                      alt={`ตัวอย่างผลงาน ${project.title}`}
                      width={1920}
                      height={1080}
                      sizes="(max-width: 700px) 100vw, 50vw"
                    />
                    <span className="project-open">
                      <ArrowUpRightIcon />
                    </span>
                  </div>
                  <div className="project-info">
                    <span className="micro-label">{project.type}</span>
                    <h3>{project.title}</h3>
                    <div className="project-tags">
                      {project.tags.map((tag) => (
                        <span key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
          </div>
          <div className="project-pagination" aria-live="polite">
            <p>
              แสดง{" "}
              {Math.min(
                visibleProjects,
                projects.filter(
                  (p) => filter === "All" || p.category === filter,
                ).length,
              )}{" "}
              จาก{" "}
              {
                projects.filter(
                  (p) => filter === "All" || p.category === filter,
                ).length
              }{" "}
              โปรเจกต์
            </p>
            {visibleProjects <
              projects.filter((p) => filter === "All" || p.category === filter)
                .length && (
              <button
                className="button"
                onClick={() => setVisibleProjects((count) => count + 6)}
              >
                ดูผลงานเพิ่มเติม <ArrowDown />
              </button>
            )}
          </div>
        </section>

        <section id="about" className="about-section">
          <div className="wrap about-grid">
            <div className="about-art">
              <div className="art-grid" />
              <span className="art-label">
                YOUR BUSINESS, THOUGHTFULLY DESIGNED
              </span>
              <div className="monogram">
                e<span>.</span>
              </div>
              <div className="floating-tag tag-design">
                <CursorArrowRaysIcon /> Designed for your brand
              </div>
              <div className="floating-tag tag-code">
                <CodeBracketIcon /> Built for your business
              </div>
              <span className="art-footer">
                <span className="status-dot" /> Your next chapter starts here.
              </span>
            </div>
            <div className="about-copy">
              <span className="eyebrow">WHY EASYFASTSITE</span>
              <h2>
                เข้าใจธุรกิจ
                <br />
                ใส่ใจ<span className="gradient-text">ทุกประสบการณ์</span>
              </h2>
              <p>
                Easyfastsite ให้บริการออกแบบและพัฒนาเว็บไซต์สำหรับธุรกิจ
                โดยเริ่มจากเข้าใจแบรนด์ กลุ่มลูกค้า และสิ่งที่คุณอยากให้เว็บไซต์ช่วยทำ
              </p>
              <p>
                เราวางทั้งเนื้อหา ดีไซน์ และฟังก์ชันให้ทำงานร่วมกัน
                เพื่อให้เว็บไซต์เป็นพื้นที่นำเสนอธุรกิจที่คุณดูแลและต่อยอดได้
              </p>
              <div
                className="skill-tabs"
                role="group"
                aria-label="สิ่งที่เว็บไซต์ช่วยธุรกิจได้"
              >
                {Object.keys(skillGroups).map((tab) => (
                  <button
                    key={tab}
                    aria-pressed={skill === tab}
                    className={skill === tab ? "active" : ""}
                    onClick={() => setSkill(tab)}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div className="skill-tags">
                {skillGroups[skill].map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="process" className="section wrap">
          <div className="section-heading">
            <div>
              <span className="eyebrow">OUR PROCESS</span>
              <h2>
                ร่วมคิด ลงมือทำ{" "}
                <span className="gradient-text">ไปให้ถึงเป้าหมาย</span>
              </h2>
              <p>กระบวนการเรียบง่าย ที่ให้ความสำคัญกับคุณในทุกขั้นตอน</p>
            </div>
            <span className="section-index">02 / PROCESS</span>
          </div>
          <div className="process-grid">
            {steps.map(({ icon: Icon, title }, i) => (
              <article key={title}>
                <div className="process-top">
                  <span className="gradient-text">0{i + 1}</span>
                  <Icon />
                </div>
                <h3>{title}</h3>
                <p>
                  {
                    [
                      "เริ่มจากพูดคุย รับฟังไอเดีย และทำความเข้าใจเป้าหมายของโปรเจกต์",
                      "วางโครงสร้างและออกแบบหน้าตา ให้สวยงามพร้อมตอบโจทย์การใช้งาน",
                      "พัฒนาด้วยเทคโนโลยีที่เหมาะสม ใส่ใจประสิทธิภาพในทุกอุปกรณ์",
                      "ทดสอบการใช้งาน ส่งมอบสิทธิ์ Admin พร้อมแนะนำการใช้งาน และให้คำปรึกษาหลังส่งมอบ",
                    ][i]
                  }
                </p>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section wrap business-faq"
          aria-labelledby="faq-heading"
        >
          <div>
            <span className="eyebrow">BEFORE WE START</span>
            <h2 id="faq-heading">
              เริ่มทำเว็บไซต์
              <br />
              <span className="gradient-text">ต้องรู้อะไรบ้าง?</span>
            </h2>
            <p>ข้อมูลเบื้องต้น เพื่อวางแผนโปรเจกต์ของคุณ</p>
          </div>
          <div className="faq-list">
            {[
              [
                "ค่าออกแบบเว็บไซต์คิดอย่างไร?",
                "ประเมินตามจำนวนหน้า รูปแบบดีไซน์ ฟังก์ชัน และเนื้อหาที่ต้องจัดเตรียม เมื่อทราบโจทย์แล้วจึงสรุปขอบเขตงานและเสนอราคาให้พิจารณาก่อนเริ่มงาน",
              ],
              [
                "ต้องเตรียมอะไรบ้างก่อนเริ่ม?",
                "เตรียมข้อมูลธุรกิจ โลโก้ รายละเอียดสินค้าและบริการ ช่องทางติดต่อ และตัวอย่างเว็บไซต์ที่ชอบ หากยังไม่มีเนื้อหาครบ สามารถพูดคุยเพื่อวางแผนร่วมกันได้",
              ],
              [
                "ใช้เวลาทำเว็บไซต์นานแค่ไหน?",
                "ขึ้นอยู่กับขอบเขตงานและความพร้อมของข้อมูล โดยจะวางแผนขั้นตอนและกำหนดเวลาร่วมกันก่อนเริ่ม เพื่อให้คุณทราบช่วงออกแบบ พัฒนา และตรวจรับงาน",
              ],
              [
                "มีเว็บไซต์เดิมอยู่แล้ว ปรับใหม่ได้ไหม?",
                "สามารถส่งเว็บไซต์เดิมและสิ่งที่อยากปรับปรุงมาให้ประเมินได้ ทั้งด้านหน้าตา โครงสร้างเนื้อหา การแสดงผลบนมือถือ และฟังก์ชันที่ต้องการเพิ่มเติม",
              ],
            ].map(([question, answer]) => (
              <details key={question}>
                <summary>
                  {question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="wrap contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">LET’S MAKE IT HAPPEN</span>
              <h2>
                พร้อมสร้างเว็บไซต์
                <br />
                ให้<span className="gradient-text">ธุรกิจของคุณ?</span>
              </h2>
              <p>
                เล่าประเภทธุรกิจ เว็บไซต์ที่ต้องการ และเป้าหมายของคุณ
                <br />
                เพื่อประเมินแนวทาง ขอบเขตงาน และงบประมาณที่เหมาะสม
              </p>
              <ContactChannels />
            </div>
            <form className="contact-form" onSubmit={sendMessage}>
              <div className="form-heading">
                <span>ขอคำปรึกษาเว็บไซต์ธุรกิจ</span>
                <ArrowUpRightIcon />
              </div>
              <label htmlFor="email">
                อีเมลของคุณ
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  maxLength={254}
                />
              </label>
              <label htmlFor="subject">
                บริการที่สนใจ
                <input
                  value={contactSubject}
                  onChange={(event) => setContactSubject(event.target.value)}
                  id="subject"
                  name="subject"
                  placeholder="เว็บไซต์บริษัท / ร้านค้าออนไลน์ / ปรับโฉมเว็บไซต์"
                  required
                  maxLength={200}
                />
              </label>
              <label htmlFor="message">
                รายละเอียดเพิ่มเติม
                <textarea
                  id="message"
                  name="message"
                  placeholder="ประเภทธุรกิจ ฟังก์ชันที่ต้องการ งบประมาณหรือช่วงเวลาโดยประมาณ..."
                  rows={3}
                  required
                  maxLength={5000}
                />
              </label>
              <button
                className="button"
                disabled={status === "sending"}
                type="submit"
              >
                {status === "sending" ? "กำลังส่งข้อความ..." : "ส่งข้อความ"}
                <ArrowUpRightIcon />
              </button>
              <div className="form-status" aria-live="polite">
                {status === "sent" && (
                  <p className="success-message">
                    ได้รับข้อความแล้ว ขอบคุณที่ติดต่อมาครับ
                  </p>
                )}
                {status === "error" && (
                  <p className="error-message" role="alert">
                    {error} ติดต่อโดยตรงได้ทางโทรศัพท์ อีเมล หรือ Facebook
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <div>
          <a className="wordmark" href="#">
            Easyfastsite<span className="logo-dot">.</span>
          </a>
          <p>เว็บไซต์ที่ใช่ สำหรับธุรกิจของคุณ</p>
          <ContactChannels compact />
        </div>
        <span>© {new Date().getFullYear()} Easyfastsite</span>
        <a href="#" className="back-top">
          กลับด้านบน <ArrowUpRightIcon />
        </a>
      </footer>
      <dialog
        ref={dialog}
        className="project-dialog"
        onClick={(event) => {
          if (event.target === dialog.current) setSelected(null);
        }}
        onClose={() => {
          setSelected(null);
          previousFocus.current?.focus();
        }}
        aria-labelledby="project-title"
      >
        {selected && (
          <div className="dialog-inner">
            <button
              className="dialog-close"
              onClick={() => setSelected(null)}
              aria-label="ปิดรายละเอียดผลงาน"
              autoFocus
            >
              <XMarkIcon />
            </button>
            <Image
              src={selected.image}
              width={1280}
              height={720}
              alt={`ตัวอย่าง ${selected.title}`}
            />
            <div className="dialog-copy">
              <span className="eyebrow">{selected.type}</span>
              <h2 id="project-title">{selected.title}</h2>
              <p>{selected.description}</p>
              <div className="project-tags">
                {selected.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <a
                href="#contact"
                className="text-button"
                onClick={() => setSelected(null)}
              >
                สนใจสร้างโปรเจกต์แบบนี้ <ArrowRightIcon />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function ArrowDown() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M12 4v16m-6-6 6 6 6-6" />
    </svg>
  );
}

function ContactChannels({ compact = false }) {
  return (
    <div
      className={
        compact
          ? "contact-channels contact-channels-compact"
          : "contact-channels"
      }
      aria-label="ช่องทางติดต่อ Easyfastsite"
    >
      <a href={siteContact.phoneHref}>
        <PhoneIcon />
        <span>
          {!compact && <small>โทรคุยเรื่องเว็บไซต์</small>}
          {siteContact.phone}
        </span>
        <ArrowUpRightIcon />
      </a>
      <a href={`mailto:${siteContact.email}`}>
        <EnvelopeIcon />
        <span>
          {!compact && <small>ส่งรายละเอียดทางอีเมล</small>}
          {siteContact.email}
        </span>
        <ArrowUpRightIcon />
      </a>
      <a href={siteContact.facebook} target="_blank" rel="noopener noreferrer">
        <ChatBubbleLeftRightIcon />
        <span>
          {!compact && <small>พูดคุยผ่าน Facebook</small>}Facebook: Easyfastsite
        </span>
        <ArrowUpRightIcon />
      </a>
    </div>
  );
}
