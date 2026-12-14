import {
  ABOUT,
  INFO,
  PROJECTS,
  STACK,
  type InfoConfig,
  type ProjectItem,
  type ProjectRepoLink,
  type StackColumn,
} from './config';

export type Lang = 'en' | 'th';

export const LANG_STORAGE_KEY = 'minip-lang';

export interface AppCopy {
  skipToContent: string;
  toasts: {
    photoRemoved: string;
    photoProcessing: string;
    photoUpdated: string;
    photoSessionOnly: string;
    photoReadError: string;
  };
  loader: {
    ariaLabel: string;
    subtitle: string;
  };
  header: {
    brandBackToTop: (nickname: string) => string;
    role: string;
    clockPrefix: string;
    navAriaLabel: string;
    navWork: string;
    navAbout: string;
    navContact: string;
    themeDark: string;
    themeLight: string;
    themeToLightAria: string;
    themeToDarkAria: string;
    langToggleAria: string;
  };
  hero: {
    sectionAriaLabel: string;
    caption: string;
    scrollCue: string;
    coverOpenAria: string;
    coverPrompt: string;
    vellumRole: string;
    callingCardStatus: string;
    callingCardRole: string;
    callingCardLocation: string;
    dossierHeading: string;
    fileNo: string;
    fields: {
      name: string;
      nickname: string;
      dob: string;
      address: string;
      phone: string;
      email: string;
      education: string;
    };
    photo: {
      addPlaceholder: string;
      addHint: string;
      changeHint: string;
      addPortraitAria: string;
      changePortraitAria: string;
      addPolaroidAria: string;
      changePolaroidAria: string;
      remove: string;
      removeAria: string;
      portraitAlt: (name: string, nickname: string) => string;
      polaroidAlt: (name: string, nickname: string) => string;
    };
  };
  projects: {
    heading: string;
    liveCountLabel: (count: string) => string;
    liveDemo: string;
    openLiveDemo: string;
    details: string;
    close: string;
    sourceCode: string;
    metaRole: string;
    metaYear: string;
    metaType: string;
    plateLive: string;
    plateArchive: string;
    plateProjectFallback: string;
    plateNotes: string;
    floatingLive: string;
    floatingArchive: string;
    privateArchiveNote: string;
    technologiesAria: string;
    forProjectNewTab: (name: string) => string;
    closeDetailsAria: (name: string) => string;
    viewDetailsAria: (name: string) => string;
    openDemoAria: (name: string) => string;
    previewAltFallback: (name: string) => string;
  };
  about: {
    heading: string;
    locationLabel: string;
    lead: string;
    body: string;
  };
  contact: {
    sectionLabel: string;
    availability: string;
    heading: string;
    copyEmail: string;
    copyPhone: string;
    copied: string;
    copyFallback: string;
    emailFieldName: string;
    phoneFieldName: string;
    copiedAnnouncement: (label: string) => string;
    fallbackAnnouncement: (label: string) => string;
    socialsAriaLabel: string;
    opensInNewTab: string;
  };
  footer: {
    copyright: (name: string, nickname: string) => string;
    backToTop: string;
  };
}

const EN_COPY: AppCopy = {
  skipToContent: 'Skip to content',
  toasts: {
    photoRemoved: 'Portrait photo removed',
    photoProcessing: 'Processing photo…',
    photoUpdated: 'Portrait photo updated',
    photoSessionOnly: 'Photo updated for this session (storage unavailable)',
    photoReadError: 'Could not read that image. Try a JPG, PNG, or WebP file.',
  },
  loader: {
    ariaLabel: 'Loading portfolio',
    subtitle: 'File No. 001 · Portfolio 2026',
  },
  header: {
    brandBackToTop: (nickname) => `${nickname} — back to top`,
    role: 'Full-stack developer',
    clockPrefix: 'Local time in Thailand: ',
    navAriaLabel: 'Primary',
    navWork: 'Work',
    navAbout: 'About',
    navContact: 'Contact',
    themeDark: 'Dark',
    themeLight: 'Light',
    themeToLightAria: 'Switch to light theme',
    themeToDarkAria: 'Switch to dark theme',
    langToggleAria: 'Switch language to Thai',
  },
  hero: {
    sectionAriaLabel: 'Portfolio file folder',
    caption: 'Full-stack developer · Portfolio 2026',
    scrollCue: 'Scroll to open the file',
    coverOpenAria: 'Open portfolio file folder',
    coverPrompt: 'Scroll to open',
    vellumRole: 'Full-Stack Developer · Chaiyaphum',
    callingCardStatus: 'AVAILABLE · 2026',
    callingCardRole: 'Full-Stack Developer',
    callingCardLocation: 'Chaiyaphum, Thailand',
    dossierHeading: 'Personal dossier',
    fileNo: 'File No. 001 · 2026',
    fields: {
      name: 'Name',
      nickname: 'Nickname',
      dob: 'Date of birth',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      education: 'Education',
    },
    photo: {
      addPlaceholder: 'Add photo',
      addHint: 'Add photo',
      changeHint: 'Change photo',
      addPortraitAria: 'Add portrait photo',
      changePortraitAria: 'Change portrait photo',
      addPolaroidAria: 'Add cover polaroid photo',
      changePolaroidAria: 'Change cover polaroid photo',
      remove: 'Remove',
      removeAria: 'Remove uploaded photo',
      portraitAlt: (name, nickname) => `${name} (${nickname}) portrait`,
      polaroidAlt: (name, nickname) => `${name} (${nickname}) polaroid`,
    },
  },
  projects: {
    heading: 'Selected projects',
    liveCountLabel: (count) => `${count} LIVE`,
    liveDemo: 'Live Demo',
    openLiveDemo: 'Open Live Demo',
    details: 'Details',
    close: 'Close',
    sourceCode: 'Source Code',
    metaRole: 'Role',
    metaYear: 'Year',
    metaType: 'Type',
    plateLive: 'LIVE',
    plateArchive: 'ARCHIVE',
    plateProjectFallback: 'Project',
    plateNotes: 'Dossier Notes',
    floatingLive: 'Live Demo',
    floatingArchive: 'Archive',
    privateArchiveNote: 'Private production build · Architecture notes above',
    technologiesAria: 'Technologies used',
    forProjectNewTab: (name) => ` for ${name} (opens in new tab)`,
    closeDetailsAria: (name) => `Close ${name} details`,
    viewDetailsAria: (name) => `View ${name} details`,
    openDemoAria: (name) => `Open ${name} live demo (opens in new tab)`,
    previewAltFallback: (name) => `${name} interface preview`,
  },
  about: {
    heading: 'About',
    locationLabel: 'Chaiyaphum · GMT+7',
    lead: ABOUT.lead,
    body: ABOUT.body,
  },
  contact: {
    sectionLabel: 'Contact',
    availability: 'Available for select work',
    heading: "Let's talk",
    copyEmail: 'Copy email',
    copyPhone: 'Copy phone',
    copied: 'Copied',
    copyFallback: 'Selected — press ⌘C/Ctrl+C',
    emailFieldName: 'Email address',
    phoneFieldName: 'Phone number',
    copiedAnnouncement: (label) => `${label} copied to clipboard`,
    fallbackAnnouncement: (label) => `${label} selected. Press Command C or Control C to copy.`,
    socialsAriaLabel: 'Social links',
    opensInNewTab: ' (opens in new tab)',
  },
  footer: {
    copyright: (name, nickname) => `© 2026 ${name} (${nickname}). All rights reserved.`,
    backToTop: 'Back to top ↑',
  },
};

const TH_COPY: AppCopy = {
  skipToContent: 'ข้ามไปยังเนื้อหาหลัก',
  toasts: {
    photoRemoved: 'ลบรูปโปรไฟล์แล้ว',
    photoProcessing: 'กำลังประมวลผลรูปภาพ…',
    photoUpdated: 'อัปเดตรูปโปรไฟล์แล้ว',
    photoSessionOnly: 'อัปเดตรูปสำหรับเซสชันนี้แล้ว (ไม่สามารถบันทึกลงเบราว์เซอร์ได้)',
    photoReadError: 'ไม่สามารถอ่านไฟล์รูปภาพนี้ได้ กรุณาลองใช้ไฟล์ JPG, PNG หรือ WebP',
  },
  loader: {
    ariaLabel: 'กำลังโหลดพอร์ตโฟลิโอ',
    subtitle: 'แฟ้มหมายเลข 001 · พอร์ตโฟลิโอ 2026',
  },
  header: {
    brandBackToTop: (nickname) => `${nickname} — กลับขึ้นด้านบน`,
    role: 'Full-stack developer',
    clockPrefix: 'เวลาท้องถิ่นประเทศไทย: ',
    navAriaLabel: 'เมนูหลัก',
    navWork: 'ผลงาน',
    navAbout: 'เกี่ยวกับ',
    navContact: 'ติดต่อ',
    themeDark: 'มืด',
    themeLight: 'สว่าง',
    themeToLightAria: 'เปลี่ยนเป็นธีมสว่าง',
    themeToDarkAria: 'เปลี่ยนเป็นธีมมืด',
    langToggleAria: 'เปลี่ยนภาษาเป็นภาษาอังกฤษ',
  },
  hero: {
    sectionAriaLabel: 'แฟ้มประวัติและผลงาน',
    caption: 'Full-stack developer · Portfolio 2026',
    scrollCue: 'เลื่อนลงเพื่อเปิดแฟ้ม',
    coverOpenAria: 'เปิดแฟ้มประวัติและผลงาน',
    coverPrompt: 'เลื่อนเพื่อเปิดแฟ้ม',
    vellumRole: 'นักพัฒนา Full-Stack · ชัยภูมิ',
    callingCardStatus: 'พร้อมรับงาน · 2026',
    callingCardRole: 'นักพัฒนา Full-Stack',
    callingCardLocation: 'ชัยภูมิ, ประเทศไทย',
    dossierHeading: 'แฟ้มประวัติส่วนตัว',
    fileNo: 'แฟ้มหมายเลข 001 · 2026',
    fields: {
      name: 'ชื่อ-นามสกุล',
      nickname: 'ชื่อเล่น',
      dob: 'วันเดือนปีเกิด',
      address: 'ที่อยู่',
      phone: 'เบอร์โทรศัพท์',
      email: 'อีเมล',
      education: 'การศึกษา',
    },
    photo: {
      addPlaceholder: 'เพิ่มรูปภาพ',
      addHint: 'เพิ่มรูป',
      changeHint: 'เปลี่ยนรูป',
      addPortraitAria: 'เพิ่มรูปโปรไฟล์',
      changePortraitAria: 'เปลี่ยนรูปโปรไฟล์',
      addPolaroidAria: 'เพิ่มรูปหน้าปกโพลารอยด์',
      changePolaroidAria: 'เปลี่ยนรูปหน้าปกโพลารอยด์',
      remove: 'ลบรูป',
      removeAria: 'ลบรูปที่อัปโหลด',
      portraitAlt: (name, nickname) => `รูปโปรไฟล์ ${name} (${nickname})`,
      polaroidAlt: (name, nickname) => `รูปโพลารอยด์ ${name} (${nickname})`,
    },
  },
  projects: {
    heading: 'ผลงานที่คัดสรร',
    liveCountLabel: (count) => `${count} ออนไลน์`,
    liveDemo: 'ดูเดโม',
    openLiveDemo: 'เปิดเดโมใช้งานจริง',
    details: 'รายละเอียด',
    close: 'ปิด',
    sourceCode: 'ซอร์สโค้ด',
    metaRole: 'บทบาท',
    metaYear: 'ปี',
    metaType: 'ประเภท',
    plateLive: 'ออนไลน์',
    plateArchive: 'คลังผลงาน',
    plateProjectFallback: 'โปรเจกต์',
    plateNotes: 'บันทึกโปรเจกต์',
    floatingLive: 'ดูเดโม',
    floatingArchive: 'คลังผลงาน',
    privateArchiveNote: 'โปรเจกต์ภายในองค์กร · ดูรายละเอียดโครงสร้างด้านบน',
    technologiesAria: 'เทคโนโลยีที่ใช้',
    forProjectNewTab: (name) => ` ของ ${name} (เปิดในแท็บใหม่)`,
    closeDetailsAria: (name) => `ปิดรายละเอียด ${name}`,
    viewDetailsAria: (name) => `ดูรายละเอียด ${name}`,
    openDemoAria: (name) => `เปิดเดโมใช้งานจริงของ ${name} (เปิดในแท็บใหม่)`,
    previewAltFallback: (name) => `ภาพตัวอย่างหน้าจอ ${name}`,
  },
  about: {
    heading: 'เกี่ยวกับฉัน',
    locationLabel: 'ชัยภูมิ · GMT+7',
    lead: 'บัณฑิตสาขาวิทยาการคอมพิวเตอร์ ที่มีประสบการณ์ฝึกงานด้านการพัฒนาซอฟต์แวร์ โดยได้เรียนรู้และลงมือใช้เทคโนโลยีอย่าง Go, React, Docker และ Rust',
    body: 'มีประสบการณ์ด้านการวิเคราะห์ระบบ การทดสอบฟังก์ชันการทำงาน การตรวจสอบโครงสร้างข้อมูลเพื่อเตรียมความพร้อมสำหรับการย้ายข้อมูล (Data Migration) รวมถึงการรายงานข้อผิดพลาดของระบบ มีความสนใจด้านการพัฒนาซอฟต์แวร์ และมุ่งมั่นพัฒนาทักษะการเขียนโปรแกรมพร้อมเรียนรู้เทคโนโลยีใหม่ๆ อย่างต่อเนื่องเพื่อนำไปประยุกต์ใช้ในงานจริง',
  },
  contact: {
    sectionLabel: 'ติดต่อ',
    availability: 'พร้อมรับโอกาสและงานพัฒนาซอฟต์แวร์',
    heading: 'ติดต่อได้ที่',
    copyEmail: 'คัดลอกอีเมล',
    copyPhone: 'คัดลอกเบอร์โทร',
    copied: 'คัดลอกแล้ว',
    copyFallback: 'เลือกข้อความแล้ว — กด ⌘C/Ctrl+C',
    emailFieldName: 'ที่อยู่อีเมล',
    phoneFieldName: 'เบอร์โทรศัพท์',
    copiedAnnouncement: (label) => `คัดลอก${label}ไปยังคลิปบอร์ดแล้ว`,
    fallbackAnnouncement: (label) => `เลือก${label}แล้ว กด Command C หรือ Control C เพื่อคัดลอก`,
    socialsAriaLabel: 'ลิงก์โซเชียล',
    opensInNewTab: ' (เปิดในแท็บใหม่)',
  },
  footer: {
    copyright: (name, nickname) => `© 2026 ${name} (${nickname}) สงวนลิขสิทธิ์`,
    backToTop: 'กลับขึ้นด้านบน ↑',
  },
};

export const COPY: Record<Lang, AppCopy> = {
  en: EN_COPY,
  th: TH_COPY,
};

const TH_INFO_OVERRIDES: Partial<InfoConfig> = {
  name: 'ยุพารัตน์ ขวกเขียว',
  nickname: 'ปาล์ม',
  address: 'ชัยภูมิ ประเทศไทย',
  education: 'วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์\nคณะวิทยาการสารสนเทศ มหาวิทยาลัยมหาสารคาม',
};

interface ProjectTranslation {
  description: string;
  role?: string;
  category?: string;
  imageAlt?: string;
  highlights?: string[];
  repoLabels?: Record<string, string>;
}

const TH_PROJECTS_BY_INDEX: Record<string, ProjectTranslation> = {
  '01': {
    description:
      'แอปพลิเคชันมือถือสำหรับค้นหาและจองหอพัก รองรับผู้ใช้งาน 3 บทบาท (ผู้เช่า เจ้าของหอพัก และผู้ดูแลระบบ) พร้อมระบบแผนที่และจัดการห้องพัก',
    role: 'นักพัฒนา Full-Stack',
    category: 'โปรเจกต์จบการศึกษา · แอปมือถือ',
    imageAlt: 'หน้าจอแอปพลิเคชันมือถือ Just Booking แสดงการค้นหาหอพัก รายการแนะนำ และการจองห้องพัก',
    highlights: [
      'ค้นหาและเรียกดูรายการหอพักพร้อมแสดงตำแหน่งที่ตั้งบนแผนที่แบบโต้ตอบ',
      'จัดการข้อมูลหอพัก รายละเอียดห้องพัก และขั้นตอนการจองห้องพักแบบครบวงจร',
      'ระบบจัดการสิทธิ์ผู้ใช้งานแยกตามบทบาท สำหรับผู้เช่า เจ้าของหอพัก และผู้ดูแลระบบ',
    ],
    repoLabels: {
      'Frontend Code': 'โค้ดฝั่ง Frontend',
      'Backend Code': 'โค้ดฝั่ง Backend',
    },
  },
  '02': {
    description:
      'แอปพลิเคชันมือถือสำหรับรับ-ส่งพัสดุ พร้อมระบบติดตามตำแหน่งไรเดอร์บนแผนที่แบบเรียลไทม์ด้วย Firebase และ Backend API เฉพาะทาง',
    role: 'นักพัฒนาแอปมือถือ Full-Stack',
    category: 'แอปพลิเคชันมือถือ',
    imageAlt: 'หน้าจอแอปพลิเคชันมือถือ Move Delivery แสดงหน้าเริ่มต้น การเลือกบทบาท และเมนูรับ-ส่งพัสดุ',
    highlights: [
      'แสดงแผนที่แบบเรียลไทม์และติดตามตำแหน่งไรเดอร์ระหว่างการจัดส่งพัสดุผ่าน Firebase',
      'ออกแบบขั้นตอนการใช้งานแยกสำหรับผู้ใช้ทั่วไปและไรเดอร์ รองรับทั้งการส่งและรับพัสดุ',
      'เชื่อมต่อฝั่งไคลเอนต์ Flutter กับเซิร์ฟเวอร์ Node.js, TypeScript และ Express.js อย่างครบถ้วน',
    ],
    repoLabels: {
      'Frontend Code': 'โค้ดฝั่ง Frontend',
      'Backend Code': 'โค้ดฝั่ง Backend',
    },
  },
  '03': {
    description:
      'เว็บแอปพลิเคชันร้านค้าเกมออนไลน์แบบแยกโครงสร้าง Frontend และ Backend รองรับระบบเข้าสู่ระบบ การจัดการแคตตาล็อกสินค้า และการสั่งซื้อ',
    role: 'หัวหน้าฝั่ง Frontend และร่วมพัฒนา Backend',
    category: 'โปรเจกต์ทีมรายวิชา · เว็บแอป',
    imageAlt: 'เว็บแอปพลิเคชันร้านค้าเกมออนไลน์ GameShop แสดงผลบนหน้าจอแล็ปท็อปและแท็บเล็ต',
    highlights: [
      'รับผิดชอบหลักในการพัฒนาฝั่ง Frontend ด้วย Angular และ TypeScript พร้อมร่วมพัฒนาฟีเจอร์ API ฝั่ง Backend ภายในทีม',
      'พัฒนาระบบยืนยันตัวตน (เข้าสู่ระบบ) การเลือกดูแคตตาล็อกเกม การเพิ่มสินค้า และขั้นตอนการสั่งซื้อ',
      'แยกสถาปัตยกรรม Frontend และ REST Backend ชัดเจน โดยใช้ Node.js, Express.js และ MySQL',
    ],
    repoLabels: {
      'Frontend Code': 'โค้ดฝั่ง Frontend',
      'Backend Code': 'โค้ดฝั่ง Backend',
    },
  },
  '04': {
    description:
      'เว็บแอปพลิเคชันค้นหาภาพยนตร์ที่เชื่อมต่อ OMDb API สำหรับค้นหาด้วยชื่อเรื่องหรือรหัส IMDb พร้อมระบบแบ่งหน้าและหน้ารายละเอียดภาพยนตร์',
    role: 'นักพัฒนา Frontend',
    category: 'โปรเจกต์รายวิชา · เว็บแอป',
    imageAlt: 'เว็บแอปพลิเคชัน Movie Explorer แสดงรายการแนะนำและผลการค้นหาภาพยนตร์บนแล็ปท็อปและแท็บเล็ต',
    highlights: [
      'ค้นหาภาพยนตร์ด้วยชื่อเรื่องหรือรหัส IMDb พร้อมดึงข้อมูลสดจาก OMDb API ภายนอก',
      'รองรับการแบ่งหน้าผลการค้นหา (Pagination) และแสดงรายละเอียดภาพยนตร์พร้อมคะแนนเรตติ้งและข้อมูลครบถ้วน',
      'ออกแบบหน้าแรกแสดงภาพยนตร์แนะนำที่รองรับการใช้งานทั้งบนหน้าจอเดสก์ท็อปและแท็บเล็ต',
    ],
  },
};

const TH_STACK_CATEGORIES: Record<string, string> = {
  'Programming Languages': 'ภาษาโปรแกรม',
  'Frontend Development': 'พัฒนาฝั่ง Frontend',
  'Backend Development': 'พัฒนาฝั่ง Backend',
  'Mobile Development': 'พัฒนาแอปพลิเคชันมือถือ',
  Database: 'ฐานข้อมูล',
  'Tools & Technologies': 'เครื่องมือและเทคโนโลยี',
};

export function getCopy(lang: Lang): AppCopy {
  return COPY[lang];
}

export function getLocalizedInfo(lang: Lang): InfoConfig {
  if (lang === 'en') return INFO;
  return {
    ...INFO,
    ...TH_INFO_OVERRIDES,
  };
}

export function getLocalizedProjects(lang: Lang): ProjectItem[] {
  if (lang === 'en') return PROJECTS;

  return PROJECTS.map((project) => {
    const th = TH_PROJECTS_BY_INDEX[project.index];
    if (!th) return project;

    const localizedRepos: ProjectRepoLink[] | undefined = project.repos?.map((repo) => ({
      ...repo,
      label: th.repoLabels?.[repo.label] ?? repo.label,
    }));

    return {
      ...project,
      description: th.description,
      role: th.role ?? project.role,
      category: th.category ?? project.category,
      imageAlt: th.imageAlt ?? project.imageAlt,
      highlights: th.highlights ?? project.highlights,
      repos: localizedRepos ?? project.repos,
    };
  });
}

export function getLocalizedStack(lang: Lang): StackColumn[] {
  if (lang === 'en') return STACK;
  return STACK.map((col) => ({
    ...col,
    category: TH_STACK_CATEGORIES[col.category] ?? col.category,
  }));
}
