/*
 PDL MARKET 360
 AMPIS Nepal Agriculture Market Integration
 Official source: https://ampis.gov.np/
*/

window.PDL_AMPIS = {

    name: "AMPIS Nepal",

    country: "Nepal",

    homepage: "https://ampis.gov.np/",

    commodityList:
        "https://ampis.gov.np/available-commodity",

    technicalNote:
        "https://www.ampis.gov.np/technical-note",

    currency: "NPR",

    marketType: "Wholesale",

    dataStatus: "SOURCE_LINK_ONLY",

    async getPrices() {

        /*
         Official AMPIS public API has not yet
         been verified for external integration.
         No fabricated prices are returned.
        */

        return [];

    },

    formatPrice(price) {

        if (
            price === null ||
            price === undefined ||
            price === ""
        ) {
            return "हाल डेटा प्राप्त छैन";
        }

        return "रु. " + Number(price).toLocaleString("ne-NP");

    },

    getSourceInfo() {

        return {
            source: this.name,
            url: this.homepage,
            country: this.country,
            currency: this.currency,
            type: this.marketType
        };

    }

};
