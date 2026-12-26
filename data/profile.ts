export interface ProfileData {
  name: string;
  nativeName?: string;
  primaryRole: string;
  primaryRoleTitle: string;
  secondaryRole: string;
  secondaryRoleDetail: string;
  location: string;
  hometown: string;
  work: Array<{
    organization: string;
    role: string;
    period?: string;
    description: string;
    logoSrc: string;
    logoAlt: string;
    logoWidth: number;
    logoHeight: number;
  }>;
  education: Array<{
    institution: string;
    location?: string;
  }>;
  photos: Array<{
    id: string;
    src: string;
    alt: string;
    caption: string;
    width: number;
    height: number;
    objectFit?: "contain" | "cover";
    srcSet: string;
  }>;
  publicServiceImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  socials: {
    facebook: string;
    whatsapp: string;
    whatsappPhone: string;
    email: string;
  };
  overview: {
    paragraph1: string;
    paragraph2: string;
  };
}

export const PROFILE_DATA: ProfileData = {
  name: "Sheikh Mohammad Hamza Khalifa",
  nativeName: "شیخ محمد حمزہ خلیفہ",
  primaryRole: "Hamza Motors - HQ",
  primaryRoleTitle: "Owner & CEO",
  secondaryRole: "Former Member of National Assembly",
  secondaryRoleDetail: "PMLN - MNA from NA/316",
  location: "Islamabad, Pakistan",
  hometown: "Jizan",

  work: [
    {
      organization: "Hamza Motors - HQ",
      role: "Owner & CEO",
      period: "June 3, 2017 – Present",
      description: "Directing strategic vision, luxury automobile acquisitions, dealership operations, and corporate ventures at Hamza Motors Headquarters.",
      logoSrc: "/images/hamza-motors-hq-logo.png",
      logoAlt: "Hamza Motors HQ shield logo",
      logoWidth: 855,
      logoHeight: 768
    },
    {
      organization: "National Assembly of Pakistan",
      role: "Former Member of the National Assembly",
      description: "Served as a member of the National Assembly of Pakistan, representing constituency NA-316 under the Pakistan Muslim League (N).",
      logoSrc: "/images/national-assembly-of-pakistan-emblem.png",
      logoAlt: "National Assembly of Pakistan emblem",
      logoWidth: 467,
      logoHeight: 428
    }
  ],

  education: [
    {
      institution: "Aga Khan University",
      location: "Karachi, Pakistan"
    },
    {
      institution: "The London School of Economics and Political Science (LSE)",
      location: "London, United Kingdom"
    }
  ],

  photos: [
    {
      id: "photo-1",
      src: "/images/sheikh-mohammad-hamza-khalifa-portrait.webp",
      alt: "Sheikh Mohammad Hamza Khalifa in a traditional outfit at an official event",
      caption: "Professional portrait",
      width: 520,
      height: 650,
      srcSet: "/images/variants/sheikh-mohammad-hamza-khalifa-portrait-320.webp 320w, /images/variants/sheikh-mohammad-hamza-khalifa-portrait-520.webp 520w"
    },
    {
      id: "photo-2",
      src: "/images/sheikh-mohammad-hamza-khalifa-public-speaking.webp",
      alt: "Sheikh Mohammad Hamza Khalifa speaking at a podium",
      caption: "Public speaking",
      width: 1024,
      height: 1024,
      srcSet: "/images/variants/sheikh-mohammad-hamza-khalifa-public-speaking-320.webp 320w, /images/variants/sheikh-mohammad-hamza-khalifa-public-speaking-640.webp 640w, /images/variants/sheikh-mohammad-hamza-khalifa-public-speaking-1024.webp 1024w"
    },
    {
      id: "photo-3",
      src: "/images/sheikh-mohammad-hamza-khalifa-full-event.webp",
      alt: "Sheikh Mohammad Hamza Khalifa seated at a gathering with other attendees",
      caption: "Seated at a public gathering",
      width: 870,
      height: 1024,
      objectFit: "contain",
      srcSet: "/images/variants/sheikh-mohammad-hamza-khalifa-full-event-320.webp 320w, /images/variants/sheikh-mohammad-hamza-khalifa-full-event-640.webp 640w, /images/variants/sheikh-mohammad-hamza-khalifa-full-event-870.webp 870w"
    }
  ],

  publicServiceImage: {
    src: "/images/national-assembly-of-pakistan-public-service.png",
    alt: "National Assembly of Pakistan emblem",
    width: 386,
    height: 460
  },

  socials: {
    facebook: "https://www.facebook.com/share/1Kp9pTLXgr/",
    whatsapp: "https://wa.me/923028044408?text=Hello%20Sheikh%20Mohammad%20Hamza%20Khalifa",
    whatsappPhone: "+923028044408",
    email: "smhk.official@gmail.com"
  },

  overview: {
    paragraph1: "Sheikh Mohammad Hamza Khalifa is the Owner and Chief Executive Officer of Hamza Motors - HQ. He is based in Islamabad, Pakistan.",
    paragraph2: "He previously served as a Member of the National Assembly of Pakistan, representing NA-316 under the Pakistan Muslim League (N)."
  }
};
