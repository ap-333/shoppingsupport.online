import {
  ShoppingBag, ClipboardList, Package, CreditCard, Navigation, Headset,
  ShieldCheck, MessageSquareText, Users, Eye,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  icon: LucideIcon;
  covers: string;
  questions: string[];
  avoid: string;
  limits: string;
};

export const services: Service[] = [
  {
    slug: "online-shopping-guidance",
    title: "Online Shopping Guidance",
    short: "Understand common online shopping procedures and learn where to find relevant information.",
    icon: ShoppingBag,
    covers:
      "General explanations of how online shopping typically works, including browsing, creating an account on a shopping site, comparing listings, and understanding common terms you may see during a purchase.",
    questions: [
      "How do online checkout steps usually work?",
      "Where do shopping sites usually publish their policies?",
      "What do common listing terms mean?",
    ],
    avoid: "Passwords, payment card numbers, verification codes, or security answers.",
    limits:
      "This is general, informational guidance. We cannot see or act on your accounts and do not speak for any retailer or marketplace.",
  },
  {
    slug: "order-information-assistance",
    title: "Order Information Assistance",
    short: "Get guidance on locating order information and understanding common purchase-related processes.",
    icon: ClipboardList,
    covers:
      "Guidance on where order details, confirmations and receipts are commonly found, and what the typical information on an order record means.",
    questions: [
      "Where can I usually find an order confirmation?",
      "What does a common order status label generally mean?",
      "Which details are useful to have ready before contacting a seller?",
    ],
    avoid: "Account logins, full card numbers, and one-time codes sent to your phone or email.",
    limits:
      "We cannot look up, change, cancel or verify your orders. Only the seller or platform you purchased from can do that.",
  },
  {
    slug: "delivery-information-guidance",
    title: "Delivery Information Guidance",
    short: "Learn where to find delivery information and relevant shipment-related resources.",
    icon: Package,
    covers:
      "Pointers to the places delivery details are commonly published, such as confirmation messages, order pages and carrier tracking resources, and an explanation of common shipping terms.",
    questions: [
      "Where is tracking information usually shown?",
      "What do common delivery terms mean?",
      "Who should I contact about a delivery question?",
    ],
    avoid: "Passwords, verification codes, and payment details.",
    limits:
      "We cannot track packages on your behalf, change delivery details, or influence shipment outcomes.",
  },
  {
    slug: "purchase-process-guidance",
    title: "Purchase Process Guidance",
    short: "Understand common steps involved in navigating online purchases and related shopping procedures.",
    icon: CreditCard,
    covers:
      "A plain-language walk-through of common steps in an online purchase, from adding items to a cart to reviewing a confirmation, including what information is typically requested and why.",
    questions: [
      "What are the usual steps in an online purchase?",
      "What should I review before confirming an order?",
      "How do sellers typically describe return and refund policies?",
    ],
    avoid: "Card numbers, bank details, security codes, and account passwords.",
    limits:
      "We do not process payments, issue refunds, or take part in any transaction. Refund and return decisions belong to the seller.",
  },
  {
    slug: "marketplace-navigation",
    title: "Marketplace Navigation",
    short: "Find guidance on navigating shopping platforms and locating relevant assistance resources.",
    icon: Navigation,
    covers:
      "Help understanding how large shopping platforms are typically organized and where their help sections, policy pages and contact options are commonly located.",
    questions: [
      "Where do shopping platforms usually put their help centers?",
      "How do I find a seller's contact options?",
      "What is the difference between a seller and a platform?",
    ],
    avoid: "Login credentials or verification codes for any platform.",
    limits:
      "We are not affiliated with, endorsed by, or acting for any marketplace, and we cannot contact them on your behalf.",
  },
  {
    slug: "general-shopping-inquiries",
    title: "General Shopping Inquiries",
    short: "Get independent guidance for general questions about online shopping and consumer processes.",
    icon: Headset,
    covers:
      "Independent guidance on general consumer questions about online shopping that do not fit a single category, so you can understand your options and likely next steps.",
    questions: [
      "Who is the right party to contact about my question?",
      "What information should I gather first?",
      "How can I recognize and avoid common online shopping scams?",
    ],
    avoid: "Any sensitive account information, passwords, or payment credentials.",
    limits:
      "Guidance is informational only and does not guarantee any outcome from a third party.",
  },
];

export const features = [
  { icon: ShieldCheck, title: "Independent Assistance", body: "An independently operated service with transparent business positioning." },
  { icon: MessageSquareText, title: "Clear Communication", body: "Understand available resources and possible next steps through straightforward guidance." },
  { icon: Users, title: "Customer-Focused Approach", body: "Designed around common consumer questions and shopping-related inquiries." },
  { icon: Eye, title: "Transparent Service", body: "Clear information about what our service can and cannot provide." },
];

export const canHelp = [
  "Understanding common shopping processes.",
  "Locating relevant information resources.",
  "Navigating general shopping procedures.",
  "Understanding where to find order details.",
  "Identifying appropriate delivery information resources.",
  "General shopping-related guidance.",
];

export const cannotDo = [
  "Access customer accounts.",
  "Request account passwords or verification codes.",
  "Process payments or refunds.",
  "Directly cancel or modify purchases.",
  "Control deliveries or shipment outcomes.",
  "Represent third-party marketplaces or retailers.",
];

export const steps = [
  { n: "01", title: "Contact Our Team", body: "Reach out to our independent assistance team with your general shopping-related inquiry." },
  { n: "02", title: "Explain Your Question", body: "Describe the kind of guidance you are looking for. Do not share passwords, payment credentials or sensitive account information." },
  { n: "03", title: "Understand Your Options", body: "Our team can explain available resources and help you identify relevant next steps." },
];

export type Faq = { q: string; a: string; category: string; home?: boolean };

export const faqCategories = [
  "General Questions",
  "Shopping Assistance",
  "Account and Transaction Limitations",
  "Privacy and Security",
] as const;

export const faqs: Faq[] = [
  // General
  { category: "General Questions", home: true, q: "What is Shopping Support?",
    a: "Shopping Support is an independently operated assistance service that provides general guidance on online shopping questions, purchase-related processes, order information and delivery resources." },
  { category: "General Questions", q: "What services do you provide?",
    a: "We provide informational guidance in six areas: online shopping guidance, order information assistance, delivery information guidance, purchase process guidance, marketplace navigation and general shopping inquiries. Our assistance is explanatory; we do not act on your accounts or transactions." },
  { category: "General Questions", q: "Who operates Shopping Support?",
    a: "Shopping Support is operated as an independent business. Our verified business details are listed on the Contact page and in the footer once published. We are not a retailer, marketplace or branch of any other company." },
  { category: "General Questions", home: true, q: "Is Shopping Support affiliated with any retailer?",
    a: "No. Shopping Support is an independently operated assistance service and is not affiliated with, endorsed by, or sponsored by any retailer, online marketplace or other third-party shopping platform." },
  { category: "General Questions", q: "Are you an official retailer customer service department?",
    a: "No. We are an independent third-party service. We do not represent, operate, or act on behalf of any retailer or online marketplace. If you need an official decision about an order, you will need to contact the seller or platform directly." },
  // Assistance
  { category: "Shopping Assistance", home: true, q: "What type of assistance can I receive?",
    a: "You can receive general guidance on shopping processes, where to find order and delivery information, how shopping platforms are typically organized, and which parties may be able to help with your question." },
  { category: "Shopping Assistance", q: "Can you help me understand online shopping procedures?",
    a: "Yes. We can explain common online shopping steps and terms in plain language and point you to the types of resources where official information is usually published." },
  { category: "Shopping Assistance", q: "Can you guide me in locating purchase information?",
    a: "Yes. We can explain where order confirmations, receipts and purchase details are commonly found. We cannot look up or view your orders ourselves." },
  { category: "Shopping Assistance", q: "Can you help me find delivery information?",
    a: "We can explain where delivery and tracking details are typically shown and what common shipping terms mean. We cannot track packages for you or change how a delivery is handled." },
  { category: "Shopping Assistance", q: "Can you help me understand marketplace navigation?",
    a: "Yes. We can describe how shopping platforms are generally organized and where help sections, policies and contact options are usually found." },
  // Limits
  { category: "Account and Transaction Limitations", home: true, q: "Can you access my online shopping account?",
    a: "No. We do not log into, view or control any customer account on any shopping platform, and we will never ask you for your password or verification codes." },
  { category: "Account and Transaction Limitations", q: "Can you log into my account?",
    a: "No. We never log into customer accounts. Please keep your login details private and do not share them with anyone claiming to help." },
  { category: "Account and Transaction Limitations", q: "Can you modify my order?",
    a: "No. Only the seller or platform that holds your order can modify it. We can explain where to look for the relevant options." },
  { category: "Account and Transaction Limitations", home: true, q: "Can you process refunds or cancellations?",
    a: "No. We cannot process refunds, issue credits, or cancel purchases. These decisions are made by the seller or platform. We can help you understand the general process and who to contact." },
  { category: "Account and Transaction Limitations", q: "Can you issue refunds?",
    a: "No. Shopping Support does not hold or move customer funds and cannot issue refunds of any kind." },
  { category: "Account and Transaction Limitations", q: "Can you cancel purchases?",
    a: "No. We have no ability to cancel a purchase. We can explain common cancellation steps so you know what to look for with your seller." },
  { category: "Account and Transaction Limitations", q: "Can you process payments?",
    a: "No. We do not accept, process or handle payments for any third-party purchase." },
  // Privacy
  { category: "Privacy and Security", home: true, q: "Is my payment information required?",
    a: "No. We never need your card number, bank details or security codes to provide guidance. Please do not share them with us by phone, email or through our forms." },
  { category: "Privacy and Security", q: "Do I need to share my password?",
    a: "No. We will never ask for a password. If anyone asks for your password while claiming to help with an order, do not share it." },
  { category: "Privacy and Security", q: "Should I share a verification code?",
    a: "No. One-time verification codes protect your accounts. Never share them with us or with anyone else." },
  { category: "Privacy and Security", q: "Do you require my full card details?",
    a: "No. We do not require, request or store payment card details." },
  { category: "Privacy and Security", q: "How is submitted contact information handled?",
    a: "Information you submit through our forms is used to respond to your inquiry. See our Privacy Policy for details on use, sharing, retention and your choices." },
  // Contact / outcome (home)
  { category: "General Questions", home: true, q: "How can I contact your team?",
    a: "Use the contact details and form on our Contact page. The phone number and email are published there as soon as they are active." },
  { category: "General Questions", home: true, q: "Does your service guarantee a particular outcome?",
    a: "No. Our assistance is informational and does not guarantee any particular outcome from a third-party retailer or marketplace." },
];

const HOME_ORDER = [
  "What is Shopping Support?",
  "Is Shopping Support affiliated with any retailer?",
  "What type of assistance can I receive?",
  "Can you access my online shopping account?",
  "Can you process refunds or cancellations?",
  "Is my payment information required?",
  "How can I contact your team?",
  "Does your service guarantee a particular outcome?",
];
export const homeFaqs: Faq[] = HOME_ORDER.map((q) => faqs.find((f) => f.q === q)!);

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "Services" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms and Conditions" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/advertiser-disclosure", label: "Advertiser Disclosure" },
  { href: "/do-not-sell", label: "Do Not Sell or Share My Personal Information" },
];

export const independenceNote =
  "Shopping Support is an independently operated assistance service and is not affiliated with any retailer or online marketplace.";

export const footerDisclosure =
  "Shopping Support is an independently operated third-party assistance service. We are not affiliated with, endorsed by, sponsored by, or officially connected to any retailer, marketplace or other third-party shopping platform. All third-party trademarks and brand names remain the property of their respective owners.";

export const outcomeNote =
  "Assistance is informational in nature and does not guarantee any particular outcome from a third-party retailer or marketplace.";
