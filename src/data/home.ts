import type { ImageGalleryItem } from '@/components/blocks/ImageGalleryBlock';
import type { ScrollServiceCard } from '@/components/blocks/ScrollAnimatedServices';
import type { AwardSlide, HeroBannerProps, LogoSlide } from '@/lib/block-types';
import { CORE_COMPANY_AWARDS } from '@/data/shared';

export const HOME_EXHIBITOR_LOGOS: LogoSlide[] = [
    {
        "src":  "/images/diemex-exhibitors/bhat_metals.png",
        "alt":  "Bhat Metals logo"
    },
    {
        "src":  "/images/diemex-exhibitors/cad-cam%20-%20Copy.jpeg",
        "alt":  "CAD-CAM logo"
    },
    {
        "src":  "/images/diemex-exhibitors/catouni.jpg",
        "alt":  "Catouni logo"
    },
    {
        "src":  "/images/diemex-exhibitors/febtech.png",
        "alt":  "Febtech logo"
    },
    {
        "src":  "/images/diemex-exhibitors/goel-carbon.png",
        "alt":  "Goel Carbon logo"
    },
    {
        "src":  "/images/diemex-exhibitors/hemnav.png",
        "alt":  "Hemnav logo"
    },
    {
        "src":  "/images/diemex-exhibitors/hps.jpg",
        "alt":  "HPS logo"
    },
    {
        "src":  "/images/diemex-exhibitors/idemi.png",
        "alt":  "Idemi logo"
    },
    {
        "src":  "/images/diemex-exhibitors/institute-for-injectionmolding.png",
        "alt":  "Institute For Injectionmolding logo"
    },
    {
        "src":  "/images/diemex-exhibitors/jayambe.jpg",
        "alt":  "Jayambe logo"
    },
    {
        "src":  "/images/diemex-exhibitors/jig-engineering.png",
        "alt":  "Jig Engineering logo"
    },
    {
        "src":  "/images/diemex-exhibitors/ksdkraft-systems.png",
        "alt":  "Ksdkraft Systems logo"
    },
    {
        "src":  "/images/diemex-exhibitors/logic-loom.png",
        "alt":  "Logic Loom logo"
    },
    {
        "src":  "/images/diemex-exhibitors/mechmatrix.png",
        "alt":  "Mechmatrix logo"
    },
    {
        "src":  "/images/diemex-exhibitors/monotech.png",
        "alt":  "Monotech logo"
    },
    {
        "src":  "/images/diemex-exhibitors/oemupdate.jpg",
        "alt":  "OEM Update logo"
    },
    {
        "src":  "/images/diemex-exhibitors/prime-graphite.png",
        "alt":  "Prime Graphite logo"
    },
    {
        "src":  "/images/diemex-exhibitors/quad.png",
        "alt":  "Quad logo"
    },
    {
        "src":  "/images/diemex-exhibitors/rainbowtechnologies.jpg",
        "alt":  "Rainbowtechnologies logo"
    },
    {
        "src":  "/images/diemex-exhibitors/raj.png",
        "alt":  "Raj logo"
    },
    {
        "src":  "/images/diemex-exhibitors/rajamane.png",
        "alt":  "Rajamane logo"
    },
    {
        "src":  "/images/diemex-exhibitors/rajdhaniprofiles.png",
        "alt":  "Rajdhaniprofiles logo"
    },
    {
        "src":  "/images/diemex-exhibitors/reologist.png",
        "alt":  "Reologist logo"
    },
    {
        "src":  "/images/diemex-exhibitors/sac.png",
        "alt":  "SAC logo"
    },
    {
        "src":  "/images/diemex-exhibitors/sani-moulds.png",
        "alt":  "Sani Moulds logo"
    },
    {
        "src":  "/images/diemex-exhibitors/sec-logo.png",
        "alt":  "SEC logo"
    },
    {
        "src":  "/images/diemex-exhibitors/senor.png",
        "alt":  "Senor logo"
    },
    {
        "src":  "/images/diemex-exhibitors/shree-ganesh-enterprises.png",
        "alt":  "Shree Ganesh Enterprises logo"
    },
    {
        "src":  "/images/diemex-exhibitors/sp.png",
        "alt":  "SP logo"
    },
    {
        "src":  "/images/diemex-exhibitors/star-laser.jpeg",
        "alt":  "Star Laser logo"
    },
    {
        "src":  "/images/diemex-exhibitors/stiack.png",
        "alt":  "Stiack logo"
    },
    {
        "src":  "/images/diemex-exhibitors/sunwards-technologies.png",
        "alt":  "Sunwards Technologies logo"
    },
    {
        "src":  "/images/diemex-exhibitors/tooling-about-diemex.png",
        "alt":  "Tooling About Diemex logo"
    },
    {
        "src":  "/images/diemex-exhibitors/tooling-technology.jpeg",
        "alt":  "Tooling Technology logo"
    },
    {
        "src":  "/images/diemex-exhibitors/ventura-alloy-and-steels.png",
        "alt":  "Ventura Alloy And Steels logo"
    },
    {
        "src":  "/images/diemex-exhibitors/Voestalpine.png",
        "alt":  "Voestalpine logo"
    }
];
export const HOME_AWARDS: AwardSlide[] = CORE_COMPANY_AWARDS;

export const HOME_HERO: HeroBannerProps = {
  id: 'block-6966266a4d053',
  fullHeight: true,
  borderBottomWhite: true,
  videoSrc: 'wp-content/uploads/2026/03/maxx-v2.mp4',
  overlayOpacity: 0.45,
  wideCol: true,
  heading: { level: 1, text: 'Creating Powerful Business Connections' },
  description:
    'Maxx Business Media connects industries through impactful exhibitions, conferences and media, creating opportunities for business growth, innovation and global partnerships.',
  cta: { label: 'Explore our work', href: '/our-work' },
};

export const HOME_SERVICES: ScrollServiceCard[] = [
  {
    title: 'Exhibitions & Trade Shows',
    href: '/our-work/integrated-live-experiences',
    description: [
      {
        type: 'p',
        children: [
          'We conceptualise, plan and deliver industry-focused exhibitions and trade shows that bring businesses, manufacturers, technology providers and industry professionals together. From strategic planning and exhibitor management to marketing, visitor engagement and on-ground execution, we create platforms that showcase innovation, facilitate networking and generate valuable business opportunities.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/integrated-live-experiences',
    imageSrc: '/wp-content/uploads/2026/Exhibitions/Exhibitions and Trade Shows.webp',
    imageAlt: 'Exhibition stands at Cisco World of Solutions',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Conferences & Summits',
    href: '/our-work/conferences',
    description: [
      {
        type: 'p',
        children: [
          'We organise industry-focused conferences, summits and business forums that bring together industry leaders, experts, decision-makers and professionals. From concept development and speaker coordination to programme management, sponsorships and event execution, we deliver engaging platforms for knowledge sharing, networking, collaboration and business growth.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/conferences',
    imageSrc: '/wp-content/uploads/2026/conference/conference and summit.webp',
    imageAlt: 'RCOG World Congress Event',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Industry Networking & Business Forums',
    href: '/our-work/professional-exhibition-organisers',
    description: [
      {
        type: 'p',
        children: [
          'We create opportunities for meaningful business connections through industry networking events, B2B meetings and business forums. By bringing manufacturers, suppliers, technology providers and decision-makers together, we encourage collaboration, strengthen industry relationships and open doors to new business opportunities.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/professional-exhibition-organisers',
    imageSrc: '/wp-content/uploads/2026/Networking/Business Forum.webp',
    imageAlt: 'BCI exhibition stand',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Events',
    href: '/our-work/events',
    description: [
      {
        type: 'p',
        children: [
          'We create and organise engaging public events and consumer-focused festivals that bring communities, brands and enthusiasts together. From fitness festivals and food festivals to pet exhibitions, dog shows and lifestyle events, we deliver exciting experiences that promote participation, entertainment, brand engagement and community connections.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/events',
    imageSrc: '/wp-content/uploads/2026/Events/Events.webp',
    imageAlt: 'Audi Pro Track and Graduation',
    imageWidth: '2072',
    imageHeight: '1596',
  },
  {
    title: 'Sponsorship & Brand Partnerships',
    href: '/our-work/sponsorship-activation',
    description: [
      {
        type: 'p',
        children: [
          'We connect brands with the right audiences through strategic sponsorship opportunities and brand partnerships across our exhibitions, conferences and festivals. From sponsorship planning and customised packages to brand visibility, promotional activities and on-ground activation, we help partners strengthen their market presence, engage target audiences and maximise business value.',
        ],
      },
    ],
    ctaLabel: 'Learn more',
    ctaHref: '/our-work/sponsorship-activation',
    imageSrc: '/wp-content/uploads/2026/sponsorship/sponsorship activation.webp',
    imageAlt: 'Sponsorship and brand partnerships',
    imageWidth: '2072',
    imageHeight: '1596',
  },
];

export const HOME_WORK_GALLERY: ImageGalleryItem[] = [
  {
    src: '/wp-content/uploads/2026/our-work/Outside 1.webp',
    alt: '',
    width: '3200',
    height: '2400',
    caption: 'Sibos',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside 2.webp',
    alt: 'Swift stand at Sibos',
    width: '3200',
    height: '2400',
    caption: 'Swift stand at Sibos',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside 3.webp',
    alt: 'Exhibition stands at Cisco World of Solutions',
    width: '3200',
    height: '2400',
    caption: 'Cisco Live World of Solutions',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside 4.webp',
    alt: 'PRI in Person',
    width: '3200',
    height: '2400',
    caption: 'PRI in Person',
  },
  {
    src: '/wp-content/uploads/2026/our-work/Outside 5.webp',
    alt: 'RCOG World Congress',
    width: '3200',
    height: '2400',
    caption: 'RCOG World Congress',
  },
];
