/*
 PDL MARKET 360
 Verified-price policy
 AMPIS Nepal source integration
*/

window.PDL_DATA = {
  source: "https://ampis.gov.np/",
  date: null,
  retrieved: null,
  currency: "NPR",

  dataStatus: "NO_VERIFIED_DATA",

  items: [],

  tomatoMarkets: [],

  message: {
    ne: "हाल डेटा प्राप्त छैन",
    en: "No data available at this time"
  },

  formatPrice: function (price) {
    if (
      price === null ||
      price === undefined ||
      price === ""
    ) {
      return this.message.ne;
    }

    return "रु. " + Number(price).toLocaleString("ne-NP");
  }
};
