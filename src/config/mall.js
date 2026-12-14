
export const mall = {
  name: "Kumbakonam Premier Mall",

  address:
    "1/98, Sowdambika Nagar Road, near Kumbam Ceramics, Chettimandapam, Ullur, Kumbakonam, Tamil Nadu 612001, India",

  addressLines: [
    "Kumbakonam Premier Mall,",
    "1/98, Sowdambika Nagar Road,",
    "Near Kumbam Ceramics,",
    "Chettimandapam, Ullur,",
    "Kumbakonam, Tamil Nadu 612001, India."
  ],

  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Kumbakonam+Premier+Mall",

  phone: "",
  email: "",
  openingHours: "",

  tentativeHours: {
    timing: "Approximately 11:00 AM – 10:00 PM",
    disclaimer: "Timings are indicative and subject to confirmation."
  },

  inquiries: {
    general: {
      title: "General Inquiries",
      phone: "+91 12345 67890",
      phoneHref: "tel:+911234567890",
      email: "info@mallpremier.com",
      emailHref: "mailto:info@mallpremier.com"
    },
    leasing: {
      title: "Leasing Inquiries",
      phone: "+91 12345 67890",
      phoneHref: "tel:+911234567890",
      email: "info@mallpremier.com",
      emailHref: "mailto:info@mallpremier.com"
    }
  },

  social: [
    {
      name: "Facebook",
      handle: "facebook.com/premiermall",
      url: "https://facebook.com/premiermall"
    },
    {
      name: "Instagram",
      handle: "instagram.com/premiermall",
      url: "https://instagram.com/premiermall"
    }
  ],

  logo: "/assets/premier-mall-logo.png",

  cinema: {
    name: "VETRI E-SQUARE",
    // Switch activeProvider between verified providers: "district", "ticketnew", or "bookmyshow"
    activeProvider: "district",
    providers: {
      district: {
        platform: "District",
        url: "https://www.district.in/movies/vetri-e-square-kumbakonam-CD1102612",
        verified: true
      },
      ticketnew: {
        platform: "TicketNew",
        url: "https://ticketnew.com/movies/kumbakonam/vetri-e-square-kumbakonam-c/1102612",
        verified: true
      },
      bookmyshow: {
        platform: "BookMyShow",
        url: "",
        verified: false
      }
    }
  }
};

export function getCinemaBooking(cinema = mall.cinema) {
  const provider = cinema?.providers?.[cinema.activeProvider];
  if (!provider || !provider.verified || !provider.url) {
    return null;
  }
  return provider;
}
