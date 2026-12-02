import type { Metadata } from "next";
import { getAppConfig, getSafeDealershipConfig } from "@/lib/appConfig";

export type TradeInLocationKey =
  | "brampton"
  | "caledon"
  | "milton"
  | "mississauga"
  | "toronto";

export interface TradeInStep {
  title: string;
  description: string;
}

export interface TradeInFAQItem {
  question: string;
  answer: string;
}

export interface TradeInLocationPageConfig {
  cityKey: TradeInLocationKey;
  city: string;
  servingLabel: string;
  areasHeading: string;
  areas: string[];
  gettingHere: string;
  hours: string;
  meta: {
    url: string;
    canonical: string;
    title: string;
    description: string;
    ogTitle: string;
  };
  hero: {
    h1: string;
    intro: string;
    ctaLabel: string;
  };
  statementBanner: string;
  howTo: {
    heading: string;
    subline: string;
    steps: TradeInStep[];
  };
  comparison: {
    heading: string;
    otherDealerships: string[];
    grCars: string[];
    privateBuyers: string[];
  };
  localSection: {
    heading: string;
    body: string;
    ctaLabel: string;
    phoneDisplay: string;
    phoneHref: string;
  };
  faq: {
    heading: string;
    subline: string;
    items: TradeInFAQItem[];
  };
}

export const tradeInLocationPages: Record<TradeInLocationKey, TradeInLocationPageConfig> = {
  brampton: {
    cityKey: "brampton",
    city: "Brampton",
    servingLabel: "SERVING BRAMPTON",
    areasHeading: "Areas we serve in Brampton",
    areas: [
      "Bramalea",
      "Springdale",
      "Heart Lake",
      "Mount Pleasant",
      "Castlemore",
      "Sandalwood",
    ],
    gettingHere: "316 Orenda Rd, Brampton, ON L6T 1G1, just off Hwy 410",
    hours: "Mon-Fri 10 AM-6 PM · Sat 10 AM-4 PM · Sun closed",
    meta: {
      url: "https://www.grcars.ca/trade-in-my-car-in-brampton",
      canonical: "https://www.grcars.ca/trade-in-my-car-in-brampton",
      title: "Sell My Car Brampton | Firm Offer, Paid Fast | GR Cars",
      description:
        "Sell or trade in your car in Brampton at GR Cars, 316 Orenda Rd. Get a firm trade-in value online, then drop by to get paid or upgrade. Call 1-(905)-247-8040.",
      ogTitle: "Sell My Car in Brampton | GR Cars",
    },
    hero: {
      h1: "Sell My Car in Brampton – Get a Firm Offer at 316 Orenda Rd",
      intro:
        "Brampton is home for GR Cars, so a car trade-in in Brampton is as local as it gets. Our lot is at 316 Orenda Rd, just off Hwy 410, minutes from Bramalea, Springdale and Heart Lake. Check your number online first, then bring the car in and we’ll handle the rest. When you want to sell or trade in your car in Brampton without the runaround, start right here.",
      ctaLabel: "Sell My Car",
    },
    statementBanner:
      "Your neighbourhood trade-in dealership: firm offer online, payment in person, all in one visit.",
    howTo: {
      heading: "How to Sell My Car in Brampton",
      subline: "Get your number at home, finish the deal on Orenda Rd.",
      steps: [
        {
          title: "Check your value online",
          description:
            "Answer a few quick questions about your vehicle and see a firm offer in under two minutes.",
        },
        {
          title: "Gather your documents",
          description:
            "Have your proof of ownership and any other documents needed for the sale ready.",
        },
        {
          title: "Visit our Orenda Rd lot",
          description:
            "Schedule a drop-off that suits you, and leave with payment or your next vehicle.",
        },
      ],
    },
    comparison: {
      heading: "Sell My Car in Brampton: Why Drivers Choose GR Cars",
      otherDealerships: [
        "Offers that shift after a “second look”.",
        "Long waits for an appraiser to free up.",
        "Pressure to buy before they’ll talk trade value.",
        "Payment can take a week or more.",
        "Extra fees that shrink your number.",
      ],
      grCars: [
        "One firm offer, no haggling.",
        "Paid right away once papers are signed.",
        "Same-day purchase is possible.",
        "No need to wash or detail the car first.",
      ],
      privateBuyers: [
        "No-shows and endless “is this still available?” messages.",
        "Hard bargaining on price.",
        "Unsafe meetups and payment fraud risk.",
        "You buy the UVIP and arrange the safety.",
        "It can take a month or more to sell.",
      ],
    },
    localSection: {
      heading: "What’s the Trade-In Value of My Car in Brampton?",
      body: "The trade-in value of your car in Brampton comes down to its make, model, year, kilometres, overall condition and current market demand. Because we’re based in Brampton, you can get your car trade-in value in Brampton online in under two minutes and then drop the car off at our lot without driving across the GTA. We see trade-ins from Bramalea, Springdale, Heart Lake, Mount Pleasant, Castlemore and Sandalwood, and every vehicle trade-in in Brampton gets the same firm, no-haggle offer.",
      ctaLabel: "Get My Trade-In Value",
      phoneDisplay: "Call 1-(905)-247-8040",
      phoneHref: "tel:+19052478040",
    },
    faq: {
      heading: "Sell My Car in Brampton: Questions Answered",
      subline: "Everything Brampton drivers ask before they trade in.",
      items: [
        {
          question: "Where is your trade-in dealership in Brampton?",
          answer:
            "We’re at 316 Orenda Rd, Brampton, ON L6T 1G1, close to Hwy 410 and Queen St E. You can call us at 1-(905)-247-8040.",
        },
        {
          question: "What are your hours for trade-ins?",
          answer:
            "We’re open Monday to Friday 10 AM to 6 PM and Saturday 10 AM to 4 PM. We’re closed Sundays.",
        },
        {
          question: "How is my trade-in value in Brampton worked out?",
          answer:
            "We base it on your vehicle’s make, model, year, kilometres, condition and current market demand, using current market trends for a transparent appraisal.",
        },
        {
          question: "Is the offer firm?",
          answer:
            "Yes. There’s no haggling at GR Cars. The offer you get is firm.",
        },
        {
          question: "How soon will I be paid for my auto trade-in in Brampton?",
          answer:
            "Immediately. We can purchase your car the same day you bring it in.",
        },
        {
          question: "Do I have to detail my car before I bring it in?",
          answer:
            "No. There’s no need to clean your car before you trade it in.",
        },
        {
          question: "Can I swap my car for one in your inventory?",
          answer:
            "Yes. Put your trade-in value toward your next vehicle and drive off in it.",
        },
        {
          question: "Can I sell my car to you without buying one?",
          answer:
            "Yes. You can trade in your car in Brampton and simply take payment. Buying from us is optional.",
        },
      ],
    },
  },

  caledon: {
    cityKey: "caledon",
    city: "Caledon",
    servingLabel: "SERVING CALEDON & BOLTON",
    areasHeading: "Areas we serve in Caledon",
    areas: [
      "Bolton",
      "Caledon East",
      "Caledon Village",
      "Mayfield West",
      "Inglewood",
      "Palgrave",
    ],
    gettingHere: "316 Orenda Rd, Brampton, ON L6T 1G1, via Hwy 10 or Hwy 410",
    hours: "Mon-Fri 10 AM-6 PM · Sat 10 AM-4 PM · Sun closed",
    meta: {
      url: "https://www.grcars.ca/trade-in-my-car-in-caledon",
      canonical: "https://www.grcars.ca/trade-in-my-car-in-caledon",
      title: "Sell My Car Caledon & Bolton | Firm Offer, Paid Fast | GR Cars",
      description:
        "Sell or trade in your car in Caledon and Bolton. Get a quick, firm trade-in value from GR Cars on any car, truck or SUV, just down Hwy 410.",
      ogTitle: "Sell My Car in Caledon | GR Cars",
    },
    hero: {
      h1: "Sell My Car in Caledon – Get a Firm Offer for Your Vehicle",
      intro:
        "Out in Caledon, your vehicle works hard, from gravel side roads to winter mornings on Hwy 10. When it’s time for something new, a car trade-in in Caledon shouldn’t mean weeks of waiting for a private buyer to make the drive. Get your firm offer online, then head down Hwy 410 to GR Cars to finish. Cars, trucks and SUVs are all welcome when you sell or trade in your car in Caledon.",
      ctaLabel: "Sell My Car",
    },
    statementBanner:
      "Trucks, SUVs, family cars: one firm offer for whatever’s in your Caledon driveway.",
    howTo: {
      heading: "How to Sell My Car in Caledon",
      subline: "No long drives back and forth. Get your number first, then make one trip.",
      steps: [
        {
          title: "Enter your vehicle details",
          description:
            "Add the year, make, model, kilometres and condition, and see a firm offer in under two minutes.",
        },
        {
          title: "Pack your paperwork",
          description:
            "Bring proof of ownership and any other documents needed for the sale.",
        },
        {
          title: "Come down Hwy 410",
          description:
            "Schedule a drop-off at a time that suits you, and head home with payment or your next vehicle.",
        },
      ],
    },
    comparison: {
      heading: "Sell My Car in Caledon: Why Bolton and Caledon Drivers Choose GR Cars",
      otherDealerships: [
        "Low trade-in numbers on trucks and older SUVs.",
        "Several trips before the deal is final.",
        "Offers that change after inspection.",
        "Payment that takes days to arrive.",
        "Pressure to buy before they’ll take your trade.",
      ],
      grCars: [
        "A firm offer you can count on.",
        "Payment right after signing.",
        "Same-day purchase available.",
        "No need to wash off the mud first.",
      ],
      privateBuyers: [
        "Few buyers willing to drive out to rural Caledon.",
        "Haggling over every kilometre and chip.",
        "Payment risks with people you don’t know.",
        "You arrange the UVIP and safety yourself.",
        "Long waits for the right buyer.",
      ],
    },
    localSection: {
      heading: "Car Trade-In for Bolton, Caledon East and Mayfield",
      body: "Whether you live in Bolton, Caledon East, Caledon Village, Mayfield West, Inglewood or Palgrave, you can trade in your car in Bolton or anywhere in Caledon with one simple process. Your car trade-in value in Caledon is based on the make, model, year, kilometres, overall condition and current market demand, and we use current market trends for a transparent appraisal. Check the trade-in value of your car online in under two minutes, then make the trip down Hwy 10 or Hwy 410. Every car trade-in from Bolton and Caledon, Ontario gets the same firm, no-haggle offer.",
      ctaLabel: "Get My Trade-In Value",
      phoneDisplay: "Call 1-(905)-247-8040",
      phoneHref: "tel:+19052478040",
    },
    faq: {
      heading: "Sell My Car in Caledon: Questions Answered",
      subline: "What Caledon and Bolton drivers want to know before trading in.",
      items: [
        {
          question: "What’s the trade-in value of my car in Caledon?",
          answer:
            "It depends on your vehicle’s make, model, year, kilometres, overall condition and current market demand. Enter your details in the tool on this page to get a real offer in under two minutes.",
        },
        {
          question: "Do you take trucks and SUVs on trade?",
          answer:
            "Yes. We appraise used cars, trucks and SUVs for a vehicle trade-in in Caledon.",
        },
        {
          question: "Is your offer negotiable?",
          answer: "Our offers are firm, so there’s no haggling.",
        },
        {
          question: "How quickly do I get paid?",
          answer:
            "Payment is immediate, and we can purchase your vehicle the same day.",
        },
        {
          question: "What should I bring to trade in my car?",
          answer:
            "Proof of ownership and any other documents needed to complete the sale.",
        },
        {
          question: "Does my truck need to be cleaned first?",
          answer:
            "No. You don’t need to clean your vehicle before trading it in.",
        },
        {
          question: "Can I put my trade-in toward another vehicle?",
          answer:
            "Yes. Use your trade-in value toward your next vehicle from our inventory.",
        },
        {
          question: "Can I trade in my car without buying one from you?",
          answer:
            "Yes. You can trade in your car in Caledon or sell it to GR Cars.",
        },
      ],
    },
  },

  milton: {
    cityKey: "milton",
    city: "Milton",
    servingLabel: "SERVING MILTON",
    areasHeading: "Areas we serve in Milton",
    areas: [
      "Old Milton",
      "Hawthorne Village",
      "Timberlea",
      "Dempsey",
      "Beaty",
    ],
    gettingHere: "316 Orenda Rd, Brampton, ON L6T 1G1, via Hwy 401 or Hwy 407",
    hours: "Mon-Fri 10 AM-6 PM · Sat 10 AM-4 PM · Sun closed",
    meta: {
      url: "https://www.grcars.ca/trade-in-my-car-in-milton",
      canonical: "https://www.grcars.ca/trade-in-my-car-in-milton",
      title: "Sell My Car Milton, ON | Firm Offer, Paid Fast | GR Cars",
      description:
        "Sell or trade in your car in Milton, Ontario. Get a fast, firm trade-in value from GR Cars online and get paid or upgrade, a short drive up Hwy 401.",
      ogTitle: "Sell My Car in Milton | GR Cars",
    },
    hero: {
      h1: "Sell My Car in Milton – Get a Firm Offer for Your Vehicle",
      intro:
        "Milton keeps growing, and so do a lot of families’ vehicle needs. If it’s time to move up from a compact to an SUV, or you just want to stop paying for a car you rarely drive, a car trade-in in Milton starts here. Check your firm offer online in a few minutes, then make one quick trip to GR Cars to finish. It’s the easiest way to sell or trade in your car in Milton without listing it yourself.",
      ctaLabel: "Sell My Car",
    },
    statementBanner:
      "Outgrown your car? Turn it into a firm offer and your next step, in a single visit.",
    howTo: {
      heading: "How to Sell My Car in Milton",
      subline: "From your driveway in Milton to a done deal, in three steps.",
      steps: [
        {
          title: "Share your car’s details",
          description:
            "Tell us the year, make, model, kilometres and condition to see your firm offer in under two minutes.",
        },
        {
          title: "Prepare your documents",
          description:
            "Get your proof of ownership and any other documents for the sale together.",
        },
        {
          title: "Make one trip",
          description:
            "Schedule a drop-off at a time that suits you, head over via Hwy 401 or Hwy 407, and leave with payment or your next vehicle.",
        },
      ],
    },
    comparison: {
      heading: "Sell My Car in Milton: Why Families Choose GR Cars",
      otherDealerships: [
        "Low first offers that need to be argued up.",
        "Trade-in held hostage to a new purchase.",
        "Multiple visits before anything is final.",
        "Waiting on approval for your payout.",
        "Surprise deductions at signing.",
      ],
      grCars: [
        "A firm offer, with no negotiating needed.",
        "Payment as soon as you sign.",
        "We can complete the purchase the same day.",
        "Bring it in as it is, kid mess and all.",
      ],
      privateBuyers: [
        "Weekends spent meeting buyers who don’t show up.",
        "Offers far below your asking price.",
        "Risk of fake payments and stolen identity.",
        "UVIP, safety and ownership transfer are all on you.",
        "Weeks with the car sitting unsold.",
      ],
    },
    localSection: {
      heading: "What’s My Car’s Trade-In Value in Milton?",
      body: "The trade-in value of your car in Milton depends on its make, model, year, kilometres, overall condition and current market demand. We use current market trends so the appraisal is transparent. Check your car trade-in value in Milton with our tool in under two minutes, so you know exactly what you’re working with before you go. We welcome every vehicle trade-in from Milton, Ontario, including Old Milton, Hawthorne Village, Timberlea, Dempsey and Beaty, and GR Cars is a no-haggle trade-in dealership for Milton drivers, a short drive east on Hwy 401.",
      ctaLabel: "Get My Trade-In Value",
      phoneDisplay: "Call 1-(905)-247-8040",
      phoneHref: "tel:+19052478040",
    },
    faq: {
      heading: "Sell My Car in Milton: Questions Answered",
      subline: "Answers for Milton drivers getting ready to trade in.",
      items: [
        {
          question: "How do I get a quick auto trade-in value in Milton?",
          answer:
            "Use the trade-in tool on this page. Enter your vehicle’s details and you’ll get a real offer in under two minutes.",
        },
        {
          question: "What decides my car’s trade-in value?",
          answer:
            "Its make, model, year, kilometres, overall condition and current market demand.",
        },
        {
          question: "Will I have to haggle?",
          answer: "No. Our offers are firm, with no haggling.",
        },
        {
          question: "When will I get my money?",
          answer:
            "Payment is immediate, and we can purchase your car the same day.",
        },
        {
          question: "What paperwork do I need to trade in my car in Milton?",
          answer:
            "Proof of ownership and any other documents needed for the sale.",
        },
        {
          question: "Can I choose when to drop off my car?",
          answer:
            "Yes. Schedule a drop-off at a time that suits you. You can reach us at 1-(905)-247-8040.",
        },
        {
          question: "Can I trade my car for another vehicle?",
          answer:
            "Yes. Use your trade-in value toward your next vehicle and drive off in it.",
        },
        {
          question: "Can I sell my car without buying from GR Cars?",
          answer: "Yes. You can trade in or sell your car to GR Cars.",
        },
      ],
    },
  },

  mississauga: {
    cityKey: "mississauga",
    city: "Mississauga",
    servingLabel: "SERVING MISSISSAUGA",
    areasHeading: "Areas we serve in Mississauga",
    areas: [
      "Meadowvale",
      "Malton",
      "Streetsville",
      "Erin Mills",
      "Port Credit",
      "City Centre",
    ],
    gettingHere: "316 Orenda Rd, Brampton, ON L6T 1G1, via Hwy 410",
    hours: "Mon-Fri 10 AM-6 PM · Sat 10 AM-4 PM · Sun closed",
    meta: {
      url: "https://www.grcars.ca/trade-in-my-car-in-mississauga",
      canonical: "https://www.grcars.ca/trade-in-my-car-in-mississauga",
      title: "Sell My Car Mississauga | Firm Vehicle Offer | GR Cars",
      description:
        "Sell or trade in your car in Mississauga, made simple. Check your car trade-in value with GR Cars, get a firm offer and get paid fast.",
      ogTitle: "Sell My Car in Mississauga | GR Cars",
    },
    hero: {
      h1: "Sell My Car in Mississauga – Get a Firm Offer on Your Vehicle",
      intro:
        "Thinking about a car trade-in in Mississauga? Start with the number that matters. Our online tool shows the trade-in value of your car in minutes, and the offer is firm, so there are no surprises when you arrive. From Meadowvale and Streetsville to Port Credit and the Square One area, GR Cars makes it easy to sell or trade in your car in Mississauga and move on to your next one.",
      ctaLabel: "Sell My Car",
    },
    statementBanner:
      "Know your car’s value before you drive anywhere, then lock it in.",
    howTo: {
      heading: "How to Sell My Car in Mississauga",
      subline: "A clear value up front, a quick visit, and you’re done.",
      steps: [
        {
          title: "Get your car trade-in value",
          description:
            "Share your vehicle’s details and condition and receive a firm offer in under two minutes.",
        },
        {
          title: "Line up your paperwork",
          description:
            "Provide proof of ownership and any other documents needed for the sale.",
        },
        {
          title: "Book your drop-off",
          description:
            "Choose a time that suits you, bring the car in, and leave with your payment or your next vehicle.",
        },
      ],
    },
    comparison: {
      heading:
        "Sell My Car in Mississauga: Why GR Cars Is the Trade-In Dealership to Choose",
      otherDealerships: [
        "Online estimates that don’t match the final offer.",
        "Trade value mixed into the new-car negotiation.",
        "Back-and-forth between the salesperson and manager.",
        "Slow payouts after you hand over the keys.",
        "Inspection lists that chip away at your value.",
      ],
      grCars: [
        "The value you see is the offer you get.",
        "Fast payment once the deal is signed.",
        "Purchase on the same day you visit.",
        "No cleaning or prep required.",
      ],
      privateBuyers: [
        "Buyers who want to haggle the price down in your driveway.",
        "Test drives with people you don’t know.",
        "Payment that might bounce or turn out fake.",
        "You’re responsible for the UVIP and safety certificate.",
        "No guarantee anyone will actually buy.",
      ],
    },
    localSection: {
      heading: "What’s My Car’s Trade-In Value in Mississauga?",
      body: "Your vehicle trade-in value in Mississauga is based on the make, model, year, kilometres, overall condition and current market demand for your car. We use current market trends so every appraisal is transparent and fair. Our tool gives you a firm car trade-in value for Mississauga in under two minutes, so you can plan your next purchase before you visit. We serve Meadowvale, Malton, Streetsville, Erin Mills, Port Credit and City Centre, and our lot at 316 Orenda Rd is a short drive up Hwy 410.",
      ctaLabel: "Get My Trade-In Value",
      phoneDisplay: "Call 1-(905)-247-8040",
      phoneHref: "tel:+19052478040",
    },
    faq: {
      heading: "Sell My Car in Mississauga: Questions Answered",
      subline: "What to know before you trade in your car in Mississauga.",
      items: [
        {
          question: "How do I find the trade-in value of my car in Mississauga?",
          answer:
            "Use the trade-in tool at the top of this page. Enter your vehicle’s details and you’ll get a real, firm offer in under two minutes.",
        },
        {
          question: "What affects my vehicle trade-in value in Mississauga?",
          answer:
            "The make, model, year, kilometres, overall condition and current market demand for your vehicle.",
        },
        {
          question: "Will the price change when I arrive?",
          answer: "No haggling. Our offers are firm.",
        },
        {
          question: "How fast is payment on an auto trade-in?",
          answer:
            "Payment is immediate, and we can buy your car the same day.",
        },
        {
          question:
            "What documents do I need for a vehicle trade-in in Mississauga?",
          answer:
            "Proof of ownership and any other documents needed to complete the sale.",
        },
        {
          question: "Do I need to get my car cleaned first?",
          answer: "No. You can bring it in as it is.",
        },
        {
          question: "Can I use my trade-in toward another car?",
          answer:
            "Yes. Apply your trade-in value to your next vehicle from our inventory.",
        },
        {
          question: "Can I just sell my car to you?",
          answer:
            "Yes. You can trade in your car in Mississauga or sell it to GR Cars outright.",
        },
      ],
    },
  },

  toronto: {
    cityKey: "toronto",
    city: "Toronto",
    servingLabel: "SERVING TORONTO",
    areasHeading: "Areas we serve in Toronto",
    areas: [
      "Etobicoke",
      "North York",
      "York",
      "Scarborough",
      "Downtown Toronto",
    ],
    gettingHere: "316 Orenda Rd, Brampton, ON L6T 1G1, via Hwy 427 or Hwy 410",
    hours: "Mon-Fri 10 AM-6 PM · Sat 10 AM-4 PM · Sun closed",
    meta: {
      url: "https://www.grcars.ca/trade-in-my-car-in-toronto",
      canonical: "https://www.grcars.ca/trade-in-my-car-in-toronto",
      title: "Sell My Car Toronto | Get a Firm Offer | GR Cars",
      description:
        "Sell your car in Toronto the easy way. Get a firm trade-in value from GR Cars in minutes and put it toward your next car, or take the cash.",
      ogTitle: "Sell My Car in Toronto | GR Cars",
    },
    hero: {
      h1: "Sell My Car in Toronto – Get a Firm Offer for Your Vehicle",
      intro:
        "A car trade-in in Toronto shouldn’t eat up your weekend. Skip the listing photos, the late-night messages and the strangers asking for test drives in your condo garage. Tell us about your vehicle, get a firm offer in minutes, and use it toward your next car or take the money. Whether you’re in Etobicoke, North York, Scarborough or downtown, GR Cars makes it simple to sell or trade in your car in Toronto.",
      ctaLabel: "Sell My Car",
    },
    statementBanner:
      "One firm number for your car, paid out fast. That’s how a Toronto trade-in should work.",
    howTo: {
      heading: "How to Sell My Car in Toronto",
      subline:
        "Three steps from “what’s it worth?” to money in hand, with no showings and no back-and-forth.",
      steps: [
        {
          title: "Tell us about your car",
          description:
            "Enter the year, make, model, kilometres and condition, and get a firm offer in under two minutes.",
        },
        {
          title: "Send your documents",
          description:
            "Provide proof of ownership and any other documents we need to complete the deal.",
        },
        {
          title: "Drop it off",
          description:
            "Schedule a drop-off at a time that suits you and leave with payment or your next vehicle.",
        },
      ],
    },
    comparison: {
      heading: "Sell My Car in Toronto: Why Drivers Choose GR Cars",
      otherDealerships: [
        "Your offer can drop once you’re at the desk.",
        "Trade value often gets buried in the new-car price.",
        "You may wait days for a manager to sign off.",
        "Appraisals can take hours on a busy Saturday.",
        "Money owed on your loan can stall the deal.",
      ],
      grCars: [
        "A firm offer that stays firm.",
        "Payment as soon as the deal is done.",
        "We can buy your car the same day.",
        "Bring it as it is; no detailing needed.",
      ],
      privateBuyers: [
        "Strangers want to see the car at your home or work.",
        "Lowball offers and haggling over every scratch.",
        "E-transfer and cheque scams are a real risk.",
        "You handle the UVIP, safety and paperwork.",
        "Listings can sit for weeks with no serious buyer.",
      ],
    },
    localSection: {
      heading: "What’s the Trade-In Value of My Car in Toronto?",
      body: "We work out your car trade-in value in Toronto from its make, model, year, kilometres, overall condition and current market demand, using today’s market trends so the appraisal stays transparent. Our tool gives you a real trade-in value for your Toronto vehicle in under two minutes, so you can compare it with any trade-in dealership in Toronto and decide with real numbers. We serve drivers across the city, from Etobicoke and York to North York and Scarborough, and our lot at 316 Orenda Rd is a quick trip up Hwy 427 or Hwy 410.",
      ctaLabel: "Get My Trade-In Value",
      phoneDisplay: "Call 1-(905)-247-8040",
      phoneHref: "tel:+19052478040",
    },
    faq: {
      heading: "Sell My Car in Toronto: Questions Answered",
      subline: "Straight answers before you trade in your car in Toronto.",
      items: [
        {
          question: "How is the trade-in value of my car in Toronto worked out?",
          answer:
            "We look at your vehicle’s make, model, year, kilometres, overall condition and current market demand. Our team uses current market trends for a transparent appraisal, so you get a fair number.",
        },
        {
          question: "How quickly can I get a car trade-in offer in Toronto?",
          answer:
            "In under two minutes. Enter your vehicle details in the trade-in tool at the top of this page and you’ll see a real offer right away.",
        },
        {
          question: "Can I negotiate the offer?",
          answer:
            "There’s no haggling. Our offers are firm, so the number you get is the number we pay.",
        },
        {
          question: "When do I get paid for my auto trade-in?",
          answer:
            "Right away. Payment is immediate, and we can purchase your car the same day.",
        },
        {
          question:
            "What documents do I need for a vehicle trade-in in Toronto?",
          answer:
            "Proof of ownership and any other documents needed to complete the sale. We’ll tell you exactly what to bring when you schedule your drop-off.",
        },
        {
          question: "Do I need to clean or prepare my car first?",
          answer:
            "No. You don’t need to clean your car before you trade it in.",
        },
        {
          question: "Can I trade in my car for another car?",
          answer:
            "Yes. Use your trade-in value toward your next vehicle from our inventory and drive off the same visit.",
        },
        {
          question: "Can I sell my car instead of trading it in?",
          answer:
            "Yes. You can trade in your car in Toronto or simply sell it to GR Cars.",
        },
      ],
    },
  },
};

export function getTradeInLocationPage(
  cityKey: TradeInLocationKey
): TradeInLocationPageConfig {
  return tradeInLocationPages[cityKey];
}

export function buildTradeInSchemas(data: TradeInLocationPageConfig) {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: "Sell my car / car trade-in",
    name: `Sell My Car in ${data.city}`,
    url: data.meta.url,
    areaServed: {
      "@type": "City",
      name: data.city,
      containedInPlace: {
        "@type": "State",
        name: "Ontario",
      },
    },
    provider: {
      "@type": "AutoDealer",
      name: "GR Cars",
      url: "https://www.grcars.ca",
      telephone: "+1-905-247-8040",
      address: {
        "@type": "PostalAddress",
        streetAddress: "316 Orenda Rd",
        addressLocality: "Brampton",
        addressRegion: "ON",
        postalCode: "L6T 1G1",
        addressCountry: "CA",
      },
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.grcars.ca/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Sell/Trade",
        item: "https://www.grcars.ca/trade-in-my-car",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: data.city,
        item: data.meta.url,
      },
    ],
  };

  return { serviceSchema, faqSchema, breadcrumbSchema };
}

export async function getTradeInLocationMetadata(
  cityKey: TradeInLocationKey
): Promise<Metadata> {
  const data = getTradeInLocationPage(cityKey);
  const appConfig = await getAppConfig();
  const safeD = getSafeDealershipConfig(appConfig.dealership);
  const images = [safeD.dealership_logo];

  return {
    title: data.meta.title,
    description: data.meta.description,
    metadataBase: new URL("https://www.grcars.ca"),
    alternates: {
      canonical: data.meta.canonical,
    },
    robots: {
      index: true,
      follow: true,
    },
    openGraph: {
      title: data.meta.ogTitle,
      description: data.meta.description,
      url: data.meta.url,
      siteName: "GR Cars",
      locale: "en_CA",
      images,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: data.meta.ogTitle,
      description: data.meta.description,
      images,
    },
  };
}
