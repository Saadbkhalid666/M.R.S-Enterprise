// All business content, copied from the original components. Source of truth for every section.
import elimg from '../assets/images/electrical.jpeg';
import mechimg from '../assets/images/mechanical.jpeg';
import liftimg from '../assets/images/lifting.jpeg';
import toolimg from '../assets/images/measuring.jpeg';
import safetyimg from '../assets/images/safety.webp';
import industialimg from '../assets/images/industrial.webp';
import lubricantsimg from '../assets/images/lubricants.webp';
import wallimg from '../assets/images/wall-fitting.webp';
import rotameterimg from '../assets/images/sensors.webp';
import azkoimg from '../assets/images/akzonobel.webp';
import fojifreshimg from '../assets/images/fojifreshandfreeze.webp';
import paecimg from '../assets/images/paec.webp';
import faujicementimg from '../assets/images/fauji.webp';
import govtimg from '../assets/images/govt.webp';
import indimg from '../assets/images/industrial-chain.webp';
import aboutimg from '../assets/images/about-image.png';
import abb from '../assets/logos/abb.jpeg';
import honeywell from '../assets/logos/honeywell.jpeg';
import schneider from '../assets/logos/schneider.jpeg';
import mitutoyo from '../assets/logos/mitutoyo.jpeg';
import rigid from '../assets/logos/rigid.jpeg';
import unit from '../assets/logos/unit.jpeg';
import intes from '../assets/logos/intes.jpeg';
import tense from '../assets/logos/tense.jpeg';
import insize from '../assets/logos/insize.jpeg';
import moteck from '../assets/logos/moteck.jpeg';
import fluke from '../assets/logos/fluke.jpeg';
import innerpack from '../assets/logos/innerpack.jpeg';

export const NAV_SERVICES = [
  'Electrical Components', 'Mechanical Parts', 'Lifting Equipment',
  'Measuring Tools', 'Safety Gears', 'Industrial Consumables',
  'Lubricants & Oils', 'Wall Fittings', 'Rotameters & Sensors',
  'Control Systems', 'Testing Equipment', 'Custom Solutions',
];

export const HERO = {
  headline: 'Premium Industrial Solutions from Global Leaders',
  text: 'M.R.S Enterprises delivers high-quality industrial components and equipment sourced directly from premium manufacturers in Italy, France, Germany, USA, UAE, and China. As a trusted government contractor and certified importer, we supply electrical components, mechanical parts, and safety gears to over 100+ clients across Pakistan.',
  badges: ['NTN Registered', 'STN Certified', 'Chamber Member', "Gov't Contractor"],
};

export const ABOUT = {
  title: 'About M.R.S Enterprises',
  image: aboutimg,
  imageAlt: 'M.R.S Enterprises office in Lahore, Pakistan',
  p1: "Founded in 2015 by Mr. Abdul Raheem, M.R.S Enterprises is a trusted industrial importer, government contractor, and general order supplier based in Lahore, Pakistan. With a strong focus on quality and client satisfaction, we proudly serve industries across the country. Under the leadership of CEO Abdul Raheem, we've grown from a regional business into a nationwide industrial solutions provider.",
  p2: 'What sets us apart is our direct relationship with world-leading manufacturers. We source exclusively from trusted global brands including ABB, Honeywell, Schneider Electric, Mitutoyo, and Fluke. This direct sourcing eliminates middlemen, ensuring competitive pricing without compromising quality. Every product is thoroughly inspected to guarantee compliance with international standards.',
  journeyTitle: 'Our Journey',
  journey: [
    { year: '2015', text: 'Founded by Mr. Abdul Raheem' },
    { year: '2018', text: 'Certified Government Contractor' },
    { year: '2020', text: '50+ Active Clients Nationwide' },
    { year: '2024', text: '14+ Trusted Industrial Partners' },
  ],
  missionTitle: 'Our Mission',
  mission: "To serve as Pakistan's most reliable industrial solutions provider by delivering premium imported components, ensuring on-time delivery, maintaining strict quality standards, and building long-term partnerships.",
  credentialsTitle: 'Official Credentials',
  credentials: [
    { label: 'NTN Registered', desc: "Officially registered with Pakistan's tax authority" },
    { label: 'STN Certified', desc: 'Compliant with all sales tax regulations' },
    { label: 'Chamber Member', desc: 'Active member of Lahore Chamber of Commerce' },
    { label: "Gov't Contractor", desc: 'Approved contractor for government projects' },
  ],
  stats: [
    { label: 'Years Experience', value: 9, suffix: '+' },
    { label: 'Trusted Partners', value: 14, suffix: '+' },
    { label: 'Product Categories', value: 60, suffix: '+' },
    { label: 'Global Suppliers', value: 40, suffix: '+' },
  ],
};

export const PRODUCTS_INTRO = {
  title: 'Our Industrial Product Categories',
  text: 'M.R.S Enterprises specializes in importing and supplying a comprehensive range of industrial components and equipment. Whether you need electrical components for power systems, precision mechanical parts, or safety equipment, we have you covered. Browse our 12+ categories sourced from premium global manufacturers.',
};

export const PRODUCTS = [
  { title: 'Electrical Components', image: elimg, desc: 'High-quality electrical components including breakers, switches, contactors, relays, and distribution equipment from ABB, Schneider Electric, and Honeywell.' },
  { title: 'Mechanical Parts', image: mechimg, desc: 'Precision mechanical components including bearings, gears, shafts, couplings, seals, and fasteners for demanding industrial applications.' },
  { title: 'Lifting Equipment', image: liftimg, desc: 'Professional-grade lifting solutions including hoists, chain blocks, wire ropes, slings, and rigging equipment with safety certifications.' },
  { title: 'Measuring Tools & Instruments', image: toolimg, desc: 'Precision measuring instruments from Mitutoyo including digital calipers, micrometers, depth gauges, and measuring scales.' },
  { title: 'Safety Gears & PPE', image: safetyimg, desc: 'Complete range of safety equipment including safety helmets, gloves, harnesses, eye protection, respirators, and industrial clothing.' },
  { title: 'Industrial Consumables', image: industialimg, desc: 'Regular-use industrial supplies including cleaning agents, maintenance products, spare parts, and operational consumables.' },
  { title: 'Lubricants & Industrial Oils', image: lubricantsimg, desc: 'Premium lubricants and industrial oils for machinery maintenance and protection, ensuring proper viscosity grades.' },
  { title: 'Wall Fittings & Hardware', image: wallimg, desc: 'Durable wall-mounted fittings, brackets, anchors, and hardware solutions for heavy-duty industrial installations.' },
  { title: 'Rotameters & Flow Sensors', image: rotameterimg, desc: 'Precision flow measurement instruments including rotameters and electronic sensors for industrial processes.' },
];
export const PRODUCT_CTA = 'Learn More';

export const SUPPLIERS = {
  title: 'Trusted Global Manufacturers',
  text: 'At M.R.S Enterprises, we work exclusively with internationally recognized manufacturers. Our sourcing relationships span across the globe, ensuring access to premium products at competitive prices. Every brand is carefully selected for quality, reliability, and compliance.',
  brands: [
    { name: 'ABB', desc: 'Electrical & Automation', logo: abb },
    { name: 'Honeywell', desc: 'Controls & Sensors', logo: honeywell },
    { name: 'Schneider', desc: 'Power Distribution', logo: schneider },
    { name: 'Mitutoyo', desc: 'Precision Instruments', logo: mitutoyo },
    { name: 'Rigid', desc: 'Professional Tools', logo: rigid },
    { name: 'Unit-T', desc: 'Industrial Components', logo: unit },
    { name: 'Intelis', desc: 'Electrical Solutions', logo: intes },
    { name: 'Tense', desc: 'Industrial Products', logo: tense },
    { name: 'Insize', desc: 'Measuring Tools', logo: insize },
    { name: 'Moteck', desc: 'Industrial Equipment', logo: moteck },
    { name: 'Fluke', desc: 'Testing & Diagnostic', logo: fluke },
    { name: 'Innerpack', desc: 'Protective Solutions', logo: innerpack },
  ],
  networkTitle: 'Global Sourcing Network',
  countries: [
    { name: 'Italy', desc: 'Premium manufacturers' },
    { name: 'France', desc: 'Industrial specialists' },
    { name: 'Germany', desc: 'Engineering excellence' },
    { name: 'USA', desc: 'Advanced technology' },
    { name: 'UAE', desc: 'Middle East hub' },
    { name: 'China', desc: 'Competitive manufacturing' },
  ],
  benefits: [
    { title: 'Direct Sourcing', desc: 'Direct relationships eliminate middlemen, ensuring competitive pricing without quality compromises.' },
    { title: 'Quality Assured', desc: 'Every product undergoes rigorous inspection. All items come with certifications and guarantees.' },
    { title: 'Reliable Delivery', desc: 'Established logistics partnerships ensure on-time delivery across Pakistan with proper tracking.' },
  ],
};

export const PROJECTS_INTRO = {
  title: 'Featured Projects & Success Stories',
  text: "M.R.S Enterprises has successfully completed projects for Pakistan's most demanding organizations. From power generation facilities to manufacturing plants, we've consistently delivered quality products on schedule.",
};
export const PROJECT_TABS = ['All Projects', 'Government', 'Private Sector', 'Chemicals', 'Food'];
export const PROJECTS = [
  { id: 1, logo: true, client: 'Pakistan Atomic Energy Commission (PAEC)', title: 'Precision Instrumentation Supply for Power Generation', category: 'Government', featured: true, image: paecimg, desc: "Supplied precision measuring instruments, control systems, and electrical components for PAEC's power generation facility. Project included 200+ precision instruments, automated control systems, and comprehensive technical support.", metrics: ['200+ Instruments', 'On-schedule Delivery', '100% Certified'] },
  { id: 2, logo: true, client: 'Fauji Cement Ltd.', title: 'Industrial Equipment & Components Supply', category: 'Private Sector', image: faujicementimg, desc: 'Complete industrial equipment package including mechanical parts, lifting equipment, and safety gears supporting 24/7 cement production.' },
  { id: 3, logo: true, client: 'Azko Nobel Pakistan', title: 'Specialized Chemical Processing Equipment', category: 'Chemicals', image: azkoimg, desc: 'Sourced specialized equipment for chemical manufacturing including precision measuring instruments, flow sensors, and control systems.' },
  { id: 4, logo: true, client: 'Fauji Fresh & Freeze', title: 'Food Processing Equipment & Automation', category: 'Food', image: fojifreshimg, desc: 'Supplied refrigeration components, conveyor equipment, safety systems, and quality control instruments.' },
  { id: 5, client: 'Various Govt Organizations', title: 'Multi-Ministry Equipment Sourcing', category: 'Government', image: govtimg, desc: 'Approved government contractor supplying equipment to multiple federal and provincial organizations.' },
  { id: 6, client: 'Multiple Private Industries', title: 'Diversified Industrial Supply Chain', category: 'Private Sector', image: indimg, desc: 'Ongoing supply contracts with 50+ private sector industries including textile mills, automotive suppliers, and engineering firms.' },
];
export const PROJECT_CTA = { featured: 'View Full Case Study', regular: 'Read Case Study', badge: 'Featured Case Study' };

export const TESTIMONIALS_INTRO = {
  title: "Trusted by Pakistan's Leading Organizations",
  text: "M.R.S Enterprises has earned the trust of Pakistan's most demanding organizations. From government agencies to leading private companies, our clients rely on us for consistent quality and reliable delivery.",
};
export const CLIENTS = ['PAEC', 'Fauji Cement', 'Azko Nobel', 'Fauji Fresh & Freeze', 'Nestle', 'Engro', 'Honda', 'Toyota', 'Packages Ltd', 'Dawlance'];
export const TESTIMONIALS = [
  { name: 'Engr. Muhammad Hassan', title: 'Project Manager', quote: 'M.R.S Enterprises has been our reliable partner for precision instruments and electrical components. Their commitment to quality and on-time delivery is exceptional. Highly recommended for any industrial procurement needs.' },
  { name: 'Ayesha Khan', title: 'Operations Director', quote: "Working with M.R.S Enterprises for our manufacturing equipment needs has been a game-changer. Their technical knowledge and dedication to customer service are outstanding. We've saved costs while maintaining quality." },
  { name: 'Rashid Ahmad', title: 'Supply Chain Manager', quote: 'M.R.S Enterprises stands out for their international sourcing capabilities and regulatory compliance expertise. Dealing with chemical processing equipment requires precision—they deliver both flawlessly.' },
  { name: 'Dr. Saeed Ahmad', title: 'Head of Engineering', quote: 'As an ISO-certified manufacturer, we require suppliers who understand quality standards. M.R.S Enterprises delivers exactly that. Their certification documentation has made our compliance processes seamless.' },
];

export const WHY = {
  title: 'Why Choose M.R.S Enterprises?',
  text: "In Pakistan's competitive industrial market, choosing the right supplier matters. We stand out through our direct manufacturer relationships, regulatory compliance, customer-centric approach, and proven track record.",
  advantages: [
    { title: 'Direct Sourcing', desc: 'We maintain direct relationships with premium manufacturers globally. This eliminates middlemen and ensures competitive pricing without compromising quality.' },
    { title: 'Fully Compliant', desc: 'Officially registered (NTN, STN, Chamber) and an approved government contractor. All products come with proper documentation and certifications.' },
    { title: 'Best Pricing', desc: "Direct sourcing and 9+ years of industry relationships allow us to offer competitive pricing. You don't pay for middlemen markups." },
    { title: '100% On-Time', desc: 'Our 100% on-time delivery rate is our promise. Established logistics partnerships ensure your equipment arrives when you need it.' },
    { title: 'Expert Support', desc: 'Our team includes experienced engineers and product specialists who understand your requirements. We provide technical guidance and troubleshooting.' },
    { title: 'Wide Selection', desc: '12+ product categories covering electrical, mechanical, safety, and more. Whether standard or specialized items, we source solutions for your needs.' },
    { title: 'Fast Response', desc: 'Get quotations and technical information within 24 hours. Our responsive customer service team understands that in industry, time is money.' },
    { title: 'Proven Success', desc: '100+ satisfied clients including government agencies (PAEC) and leading companies (Fauji, Azko Nobel). 9+ years of reliable service.' },
  ],
  compareTitle: 'How We Compare',
  compareHead: ['Feature', 'M.R.S Enterprises', 'Typical Competitors'],
  comparison: [
    { feature: 'Direct Manufacturer Access', mrs: true, comp: false },
    { feature: 'Government Registration', mrs: true, comp: 'Sometimes' },
    { feature: '100% On-Time Delivery', mrs: true, comp: '~85%' },
    { feature: 'Technical Support Included', mrs: true, comp: 'Extra Cost' },
    { feature: 'Certification Documentation', mrs: 'Complete', comp: 'Partial' },
    { feature: 'Pricing Transparency', mrs: true, comp: 'Hidden Costs' },
    { feature: '24-Hour Response Time', mrs: true, comp: '48+ Hours' },
    { feature: 'Product Warranty', mrs: 'Full', comp: 'Limited' },
    { feature: 'Custom Sourcing Available', mrs: true, comp: 'Limited' },
  ],
};

export const CONTACT = {
  title: 'Get in Touch',
  address: { label: 'Address', text: 'M.R.S Enterprises, Lahore, Punjab, Pakistan', href: 'https://maps.google.com' },
  email: { label: 'Email', text: 'mrsenterprises29@gmail.com', href: 'mailto:mrsenterprises29@gmail.com' },
  phone: { label: 'Phone', text: '+92 3214243092', href: 'tel:+923214243092' },
  whatsapp: { label: 'WhatsApp', text: 'Send message on WhatsApp', href: 'https://wa.me/923214243092' },
  hours: { label: 'Business Hours', lines: ['Monday - Friday: 9:00 AM - 6:00 PM (PST)', 'Saturday: 10:00 AM - 2:00 PM'] },
  timezone: { label: 'Timezone', text: 'Pakistan Standard Time (PST) - UTC+5' },
};

export const FOOTER = {
  blurb: "Pakistan's trusted industrial importer and government contractor. Delivering premium components from global manufacturers to your facility.",
  productsTitle: 'Top Products',
  products: ['Electrical Components', 'Mechanical Parts', 'Lifting Equipment', 'Measuring Tools', 'Safety Gears', 'Control Systems'],
  companyTitle: 'Company',
  links: [
    { name: 'About Us', href: '#about' },
    { name: 'Our Suppliers', href: '#suppliers' },
    { name: 'Featured Projects', href: '#projects' },
    { name: 'Request Quotation', href: '#contact' },
  ],
  location: 'Lahore, Punjab, Pakistan',
  credit: { prefix: 'Designed & Developed by', name: 'Saad Bin Khalid | Full Stack Engineer', href: 'https://saadbinkhalid.vercel.app' },
};
