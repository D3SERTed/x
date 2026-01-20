__d("polarisLocationsDirectoryReducer", [], (function(t, n, r, o, a, i) {
    "use strict";
    var e = {
        citiesById: {},
        cityPageDataById: {},
        countriesById: {},
        countryPageDataById: {},
        landingPageData: {
            countryIds: [],
            nextPage: null
        },
        locationsById: {}
    };

    function l(e, t) {
        return e.forEach(function(e) {
            return t[e.id] = e
        }), t
    }

    function s(t, n) {
        switch (t === void 0 && (t = e), n.type) {
            case "LOCATIONS_DIRECTORY_LANDING_PAGE_LOADED":
                return babelHelpers.extends({}, t, {
                    countriesById: l(n.countries, babelHelpers.extends({}, t.countriesById)),
                    landingPageData: babelHelpers.extends({}, t.landingPageData, {
                        countryIds: [].concat(t.landingPageData.countryIds, [n.countries.map(function(e) {
                            return e.id
                        })]),
                        nextPage: n.nextPage
                    })
                });
            case "LOCATIONS_DIRECTORY_COUNTRY_PAGE_LOADED": {
                var r, o, a = n.countryInfo.id,
                    i = t.countryPageDataById[a] ? t.countryPageDataById[a].cityIds : [];
                return babelHelpers.extends({}, t, {
                    citiesById: l(n.cities, babelHelpers.extends({}, t.citiesById)),
                    countriesById: babelHelpers.extends({}, t.countriesById, (r = {}, r[a] = n.countryInfo, r)),
                    countryPageDataById: babelHelpers.extends({}, t.countryPageDataById, (o = {}, o[a] = {
                        cityIds: [].concat(i, [n.cities.map(function(e) {
                            return e.id
                        })]),
                        countryId: a,
                        nextPage: n.nextPage
                    }, o))
                })
            }
            case "LOCATIONS_DIRECTORY_CITY_PAGE_LOADED": {
                var s, u, c, d = n.cityInfo.id,
                    m = t.cityPageDataById[d] ? t.cityPageDataById[d].locationIds : [];
                return babelHelpers.extends({}, t, {
                    citiesById: babelHelpers.extends({}, t.citiesById, (s = {}, s[d] = n.cityInfo, s)),
                    cityPageDataById: babelHelpers.extends({}, t.cityPageDataById, (u = {}, u[d] = {
                        cityId: d,
                        countryId: n.countryInfo.id,
                        locationIds: [].concat(m, [n.locations.map(function(e) {
                            return e.id
                        })]),
                        nextPage: n.nextPage
                    }, u)),
                    countriesById: babelHelpers.extends({}, t.countriesById, (c = {}, c[n.countryInfo.id] = n.countryInfo, c)),
                    locationsById: l(n.locations, babelHelpers.extends({}, t.locationsById))
                })
            }
            default:
                return t
        }
    }
    i.INITIAL_STATE = e, i.locationsDirectoryReducer = s
}), 66)