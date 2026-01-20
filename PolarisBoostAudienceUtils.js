__d("PolarisBoostAudienceUtils", ["fbt", "$InternalEnum", "CometRelay", "PolarisBoostAdvantageAudienceUtils", "PolarisBoostAudienceSelectionScreenStrings", "PolarisBoostAudienceUtils_parseAudiences.graphql", "PolarisBoostDefaultValues", "PolarisBoostObjectiveUtils"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = 18,
        c = 1e3,
        d = 20,
        m = 65,
        p = "IG_PROMOTED_POST_AUTO",
        _ = "AUTO_TARGETING",
        f = "Everyone who engaged with this account",
        g = n("$InternalEnum")({
            REGIONAL: "regional",
            LOCAL: "local"
        });

    function h(e) {
        var t = e.length === 0 || e.includes("ALL"),
            n = e.includes("FEMALE"),
            r = e.includes("MALE");
        return t || r && n ? "ALL" : n ? "FEMALE" : "MALE"
    }

    function y(e) {
        return e.map(function(e) {
            return {
                country_code: null,
                display_name: e,
                key: e,
                latitude: null,
                location_type: "COUNTRY",
                longitude: null,
                primary_city_key: null,
                radius: null,
                region_key: null
            }
        })
    }

    function C(e) {
        return e.map(function(e) {
            return {
                id: e,
                name: e
            }
        })
    }

    function b(e) {
        return (e != null ? e : []).map(function(e) {
            var t;
            return {
                actions: ((t = e.available_actions) != null ? t : []).map(function(e) {
                    var t, n;
                    return {
                        ctaText: e.cta_text,
                        granular_to_consolidated_interests: (t = e.granular_to_consolidated_interests) != null ? t : [],
                        url: (n = e.url) != null ? n : null
                    }
                }),
                entity_ranges: e.entity_ranges,
                level: e.status,
                message: e.display_message,
                title: e.title
            }
        })
    }

    function v(e, t) {
        var n, r = (n = e == null ? void 0 : e.filter(function(e) {
                return e.audience_id === t || (t === "" || t == null) && e.audience_type === "AUTOMATIC_AUDIENCE"
            })) != null ? n : [],
            o = r.length > 0 ? r[0] : null;
        return o == null ? void 0 : o.compliance_guidance_data
    }

    function S(e, t) {
        var n, r, a, i, l, s, u, c, d, m, p, _, f;
        return {
            advantageAudience: o("PolarisBoostAdvantageAudienceUtils").getAdvantageAudienceWithDefault(e == null ? void 0 : e.advantage_audience),
            audienceCode: (n = e == null ? void 0 : e.audience_code) != null ? n : void 0,
            audienceComplianceData: t,
            audienceID: (r = e == null ? void 0 : e.audience_id) != null ? r : null,
            displayName: (a = e == null ? void 0 : e.display_name) != null ? a : o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.displayName,
            geoLocations: y((i = e == null ? void 0 : e.geo_locations) != null ? i : []),
            interests: C((l = e == null ? void 0 : e.interests) != null ? l : []),
            maxAge: (s = e == null ? void 0 : e.max_age) != null ? s : o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.maxAge,
            minAge: (u = e == null ? void 0 : e.min_age) != null ? u : o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.minAge,
            subjectToDSA: (c = e == null ? void 0 : e.subject_to_dsa) != null ? c : !1,
            targetGenders: h((d = e == null ? void 0 : e.genders) != null ? d : []),
            targetingSpecCountryCodes: (m = e == null ? void 0 : e.targeting_spec_country_codes) != null ? m : [],
            targetRelaxOption: (p = e == null ? void 0 : e.target_relax_option) != null ? p : "NONE",
            targetSpec: (_ = e == null ? void 0 : e.target_spec_string) != null ? _ : null,
            validationMessages: b((f = e == null ? void 0 : e.validation_responses) != null ? f : [])
        }
    }

    function R(e) {
        var t, n, r, a, i, l, s, u, c, d, m, p = e.xfb_ig_boost_auto_targeting_audience_edit_or_create,
            _ = p == null ? void 0 : p.target_spec,
            f = (t = _ == null || (n = _.interests) == null ? void 0 : n.edges) != null ? t : [],
            g = f.map(function(e) {
                var t, n, r, o;
                return {
                    id: (t = (n = e.node) == null ? void 0 : n.id) != null ? t : "",
                    name: (r = (o = e.node) == null ? void 0 : o.name) != null ? r : ""
                }
            }),
            y = (r = _ == null || (a = _.geo_locations) == null ? void 0 : a.edges) != null ? r : [],
            C = y.map(function(e) {
                var t, n, r, o, a, i, l, s, u, c, d, m, p, _, f, g, h, y;
                return {
                    country_code: (t = (n = e.node) == null ? void 0 : n.country_code) != null ? t : null,
                    display_name: (r = (o = e.node) == null ? void 0 : o.display_name) != null ? r : "",
                    key: (a = (i = e.node) == null ? void 0 : i.key) != null ? a : "",
                    latitude: (l = (s = e.node) == null ? void 0 : s.latitude) != null ? l : null,
                    location_type: (u = (c = e.node) == null ? void 0 : c.location_type) != null ? u : "COUNTRY",
                    longitude: (d = (m = e.node) == null ? void 0 : m.longitude) != null ? d : null,
                    primary_city_key: (p = (_ = e.node) == null ? void 0 : _.primary_city_key) != null ? p : null,
                    radius: (f = (g = e.node) == null ? void 0 : g.radius) != null ? f : null,
                    region_key: (h = (y = e.node) == null ? void 0 : y.region_key) != null ? h : null
                }
            }),
            b = _ == null ? void 0 : _.age_range,
            v = (b == null ? void 0 : b.length) === 2 ? b[0] : (i = _ == null ? void 0 : _.min_age) != null ? i : o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.minAge,
            S = (b == null ? void 0 : b.length) === 2 ? b[1] : (l = _ == null ? void 0 : _.max_age) != null ? l : o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.maxAge;
        return {
            advantageAudience: {
                advantage_audience_status: "ON",
                min_age_constraint: (s = _ == null ? void 0 : _.min_age) != null ? s : 18
            },
            audienceCode: "AUTO_TARGETING",
            audienceComplianceData: null,
            audienceID: (u = p == null ? void 0 : p.id) != null ? u : null,
            displayName: (c = p == null ? void 0 : p.name) != null ? c : o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.displayName,
            geoLocations: C,
            interests: g,
            maxAge: S,
            minAge: v,
            subjectToDSA: !1,
            targetGenders: h((d = _ == null ? void 0 : _.genders) != null ? d : []),
            targetingSpecCountryCodes: [],
            targetRelaxOption: (m = _ == null ? void 0 : _.targeting_relax_option) != null ? m : "NONE",
            targetSpec: null,
            validationMessages: []
        }
    }

    function L(e, t, n) {
        var r, a;
        if (t === "DIRECT_MESSAGE" && e.minAge < u) return {
            actions: [],
            entity_ranges: null,
            level: "ERROR",
            message: s._( /*BTDS*/ "Must be {Minimum legal age to promote on IG}+ for ads using Direct Messages", [s._param("Minimum legal age to promote on IG", u)]).toString(),
            title: null
        };
        var i = (r = e.validationMessages) == null ? void 0 : r.find(function(e) {
            return e.level === "ERROR"
        });
        if (i) return e.displayName !== f ? i : {
            actions: [],
            entity_ranges: null,
            level: "ERROR",
            message: o("PolarisBoostAudienceSelectionScreenStrings").ENGAGEMENT_AUDIENCE_ESTIMATED_REACH_TOO_LOW_ERROR.toString(),
            title: null
        };
        if (n === !0) return {
            actions: [],
            entity_ranges: null,
            level: "WARNING",
            message: o("PolarisBoostAudienceSelectionScreenStrings").ENGAGEMENT_AUDIENCE_ESTIMATED_REACH_TOO_LOW_WARNING.toString(),
            title: null
        };
        var l = (a = e.validationMessages) == null ? void 0 : a.find(function(e) {
            return e.level === "WARNING"
        });
        if (l) return l
    }

    function E(e) {
        return e.goal === o("PolarisBoostObjectiveUtils").DIRECT_MESSAGE || e.shouldForce === !0
    }

    function k(e, t) {
        return e.key === t.key ? !0 : e.location_type === t.location_type ? !1 : e.location_type === "COUNTRY" ? e.key === t.country_code : e.location_type === "REGION" ? (t.location_type === "CITY" || t.location_type === "ZIP") && e.key === t.region_key : e.location_type === "CITY" ? (t.location_type === "REGION" || t.location_type === "ZIP") && e.key === t.primary_city_key : !1
    }

    function I(e, t) {
        return k(e, t) || k(t, e)
    }

    function T(e) {
        for (var t = new Set, n = [], r = 0; r < e.length; r++)
            for (var o = 0; o < r; o++)
                if (!t.has(e[o].key) && I(e[r], e[o])) {
                    n.push(e[r]), t.add(e[r].key);
                    break
                } return n
    }

    function D(e) {
        return e.audience_code === p
    }

    function x(e) {
        return e.audience_code === _
    }

    function $(e) {
        return e.audienceCode === _
    }

    function P(e) {
        return e.display_name === f
    }

    function N(e, t) {
        if (e == null || t == null) return !1;
        var n = e.filter(function(e) {
            return e.audience_id === t
        });
        return n.length === 1 && P(n[0])
    }

    function M(e) {
        switch (e) {
            case "CUSTOM_LOCATION":
                return s._( /*BTDS*/ "Address").toString();
            case "CITY":
                return s._( /*BTDS*/ "City").toString();
            case "COUNTRY":
                return s._( /*BTDS*/ "Country").toString();
            case "REGION":
                return s._( /*BTDS*/ "Region").toString();
            case "ZIP":
                return s._( /*BTDS*/ "ZIP code").toString();
            default:
                return ""
        }
    }
    var w = function(t) {
            var e;
            if (t == null) {
                var n;
                return (n = o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.audienceCode) != null ? n : "IG_PROMOTED_POST_AUTO"
            }
            switch (t) {
                case "AUTOMATIC_AUDIENCE":
                    return "IG_PROMOTED_POST_AUTO";
                case "CUSTOM_AUDIENCE":
                    return "SAVED_AUDIENCE";
                case "HEC_AUDIENCE":
                    return "HEC_AUDIENCE";
                case "NCPP_AUDIENCE":
                    return "NCPP";
                case "AUTO_TARGETING_AUDIENCE":
                    return "AUTO_TARGETING";
                default:
                    return (e = o("PolarisBoostDefaultValues").DEFAULT_AUDIENCE.audienceCode) != null ? e : "IG_PROMOTED_POST_AUTO"
            }
        },
        A = function(t) {
            switch (t) {
                case "SAVED_AUDIENCE":
                    return "CUSTOM_AUDIENCE";
                case "HEC_AUDIENCE":
                    return "HEC_AUDIENCE";
                case "NCPP":
                    return "NCPP_AUDIENCE";
                case "AUTO_TARGETING":
                    return "AUTO_TARGETING_AUDIENCE";
                default:
                case "IG_PROMOTED_POST_AUTO":
                    return "AUTOMATIC_AUDIENCE"
            }
        },
        F = function(t, n) {
            return t == null || n === "AUTOMATIC_AUDIENCE" ? null : t
        };

    function O(e) {
        return (e.latitude == null || e.latitude === 0) && (e.longitude == null || e.longitude === 0)
    }

    function B(e) {
        return e.targetGenders === "ALL" || e.targetGenders.length === 0 ? [] : [e.targetGenders]
    }

    function W(e) {
        var t, n, r, a, i, l, s = e.geoLocations && e.geoLocations.find(function(e) {
                return e.location_type === "CUSTOM_LOCATION"
            }),
            u = s ? null : (t = e.geoLocations) == null ? void 0 : t.filter(function(e) {
                return e.location_type === "COUNTRY"
            }).map(function(e) {
                return e.key
            }),
            c = s ? null : (n = e.geoLocations) == null ? void 0 : n.filter(function(e) {
                return e.location_type === "CITY"
            }).map(function(e) {
                return e.key
            }),
            d = s ? null : (r = e.geoLocations) == null ? void 0 : r.filter(function(e) {
                return e.location_type === "REGION"
            }).map(function(e) {
                return e.key
            }),
            m = s == null ? void 0 : s.latitude,
            p = s == null ? void 0 : s.longitude,
            _ = (a = s == null ? void 0 : s.radius) != null ? a : o("PolarisBoostDefaultValues").DEFAULT_CUSTOM_LOCATION_RADIUS,
            f = (i = s == null ? void 0 : s.display_name) != null ? i : "",
            g = m != null && p != null ? [{
                address_string: f,
                latitude: m,
                longitude: p,
                radius: _
            }] : null,
            h = s ? null : (l = e.geoLocations) == null ? void 0 : l.filter(function(e) {
                return e.location_type === "ZIP"
            }).map(function(e) {
                return e.key
            });
        return {
            city_keys: c,
            countries: u,
            custom_locations: g,
            region_keys: d,
            zip_keys: h
        }
    }

    function q(e) {
        var t = babelHelpers.extends({}, e.advantageAudience),
            n = (t == null ? void 0 : t.advantage_audience_status) === "ON",
            r = e.maxAge,
            o = e.minAge;
        if (!n) return {
            age_max: r,
            age_min: o,
            age_range: null,
            targeting_automation: {
                advantage_audience: "OFF"
            }
        };
        var a = t.min_age_constraint,
            i = Math.max(a != null ? a : o, o),
            l = [i, r];
        return {
            age_max: m,
            age_min: a != null ? a : o,
            age_range: l,
            targeting_automation: {
                advantage_audience: "ON"
            }
        }
    }

    function U(e) {
        return e ? "EXPANSION" : "NONE"
    }

    function V(e, t) {
        var n, r = (n = e.interests) == null ? void 0 : n.map(function(e) {
                return e.id
            }),
            o = B(e),
            a = q(e),
            i = a.age_max,
            l = a.age_min,
            s = a.age_range,
            u = a.targeting_automation,
            c = U(!1),
            d = t.filter(function(e) {
                return e.location_type === "COUNTRY"
            }).map(function(e) {
                return e.key
            }),
            m = {
                city_keys: null,
                countries: d,
                custom_locations: null,
                region_keys: null,
                zip_keys: null
            };
        return {
            age_max: i,
            age_min: l,
            age_range: s,
            genders: o,
            geo_locations: m,
            interest_ids: r,
            target_relax_option: c,
            targeting_automation: u
        }
    }

    function H(e, t) {
        var n, r = (n = e.interests) == null ? void 0 : n.map(function(e) {
                return e.id
            }),
            o = B(e),
            a = W(e),
            i = q(e),
            l = i.age_max,
            s = i.age_min,
            u = i.age_range,
            c = i.targeting_automation,
            d = U(t);
        return {
            age_max: l,
            age_min: s,
            age_range: u,
            genders: o,
            geo_locations: a,
            interest_ids: r,
            target_relax_option: d,
            targeting_automation: c
        }
    }

    function G(e) {
        switch (e) {
            case "CREDIT":
                return "CREDIT";
            case "EMPLOYMENT":
                return "EMPLOYMENT";
            case "FINANCIAL_PRODUCTS_SERVICES":
                return "FINANCIAL_PRODUCTS_SERVICES";
            case "HOUSING":
                return "HOUSING";
            case "ISSUES_ELECTIONS_POLITICS":
                return "ISSUES_ELECTIONS_POLITICS";
            case "NONE":
                return "NONE";
            case "SOCIAL_ISSUES":
            case "EDUCATION":
            case "ELECTIONS_POLITICS":
            case "ONLINE_GAMBLING_AND_GAMING":
                return null;
            default:
                return null
        }
    }

    function z(e) {
        switch (e) {
            case "CREDIT":
                return "CREDIT";
            case "EMPLOYMENT":
                return "EMPLOYMENT";
            case "FINANCIAL_PRODUCTS_SERVICES":
                return "FINANCIAL_PRODUCTS_SERVICES";
            case "HOUSING":
                return "HOUSING";
            case "ISSUES_ELECTIONS_POLITICS":
                return "ISSUES_ELECTIONS_POLITICS";
            case "NONE":
                return "NONE";
            default:
                return null
        }
    }

    function j(e) {
        return e.map(G).filter(function(e) {
            return e != null
        }).map(z).filter(function(e) {
            return e != null
        })
    }

    function K(t) {
        var r = t.flatMap(function(t) {
            return o("CometRelay").readInlineData(e !== void 0 ? e : e = n("PolarisBoostAudienceUtils_parseAudiences.graphql"), t)
        });
        if (r == null) return [];
        var a = r == null ? void 0 : r.map(function(e) {
            var t, n, r, a, i, l, s, u, c = e == null || (t = e.advantage_audience) == null ? void 0 : t.advantage_audience_status,
                d = e == null || (n = e.advantage_audience) == null ? void 0 : n.min_age_constraint,
                m = ((r = e == null ? void 0 : e.geolocations) != null ? r : []).map(function(e) {
                    return e == null ? void 0 : e.name
                }).filter(Boolean),
                p = (a = e.validation_responses) == null ? void 0 : a.map(function(e, t) {
                    var n, r, o, a = Q(e.message_type);
                    return {
                        available_actions: e.available_actions.map(function(e) {
                            var t;
                            return {
                                cta_text: (t = e.cta_text) != null ? t : "",
                                granular_to_consolidated_interests: e.granular_to_consolidated_interests.map(function(e) {
                                    return {
                                        consolidated_interest_id: e.consolidated_interest_id,
                                        consolidated_interest_name: e.consolidated_interest_name,
                                        granular_interest_id: e.granular_interest_id
                                    }
                                }),
                                url: e.url
                            }
                        }),
                        display_message: (n = e.display_message) != null ? n : "",
                        entity_ranges: (r = e.display_message_with_entities) == null || (r = r.ranges) == null ? void 0 : r.map(function(n) {
                            var r, o, a, i;
                            return {
                                length: (r = n.length) != null ? r : 0,
                                offset: (o = n.offset) != null ? o : 0,
                                url: (a = (i = e.entity_urls) == null ? void 0 : i[t]) != null ? a : ""
                            }
                        }),
                        status: a,
                        title: (o = e.display_message) != null ? o : ""
                    }
                });
            return {
                advantage_audience: c != null && d != null ? o("PolarisBoostAdvantageAudienceUtils").getAdvantageAudienceWithDefault({
                    advantage_audience_status: c,
                    min_age_constraint: d
                }) : o("PolarisBoostDefaultValues").DEFAULT_ADVANTAGE_AUDIENCE,
                audience_code: w(e == null ? void 0 : e.audience_type),
                audience_id: F(e == null ? void 0 : e.audience_id, e == null ? void 0 : e.audience_type),
                display_name: (i = e == null ? void 0 : e.display_name) != null ? i : "",
                genders: (l = e == null ? void 0 : e.genders) != null ? l : [],
                geo_locations: m,
                interests: (s = e == null ? void 0 : e.interests) != null ? s : [],
                max_age: e == null ? void 0 : e.max_age,
                min_age: e == null ? void 0 : e.min_age,
                subject_to_dsa: e == null ? void 0 : e.subject_to_dsa,
                target_relax_option: e == null ? void 0 : e.targeting_relax_option,
                target_spec_string: e == null ? void 0 : e.targeting_spec_string,
                targeting_spec_country_codes: (u = e == null ? void 0 : e.targeting_spec_country_codes) != null ? u : [],
                validation_responses: p
            }
        });
        return a
    }

    function Q(e) {
        var t = "WARNING";
        if (e != null) switch (e) {
            case "WARNING":
                t = "WARNING";
                break;
            case "ERROR":
                t = "ERROR";
                break;
            default:
                t = "WARNING";
                break
        }
        return t
    }
    l.MIN_AUDIENCE_SIZE_FOR_ENGAGEMENT_AUDIENCE = c, l.MIN_AUDIENCE_SIZE_FOR_AD_CREATION = d, l.LocationType = g, l.parseComplianceData = v, l.parseAudience = S, l.parseDefaultAdvantagePlusAudienceForEditingFlowOnly = R, l.getAudienceValidationMessage = L, l.isEligibleForAudienceExpansionCheck = E, l.getOverlappingLocations = T, l.getIsAutomaticAudience = D, l.getIsDefaultAdvantagePlusAudience = x, l.getIsDefaultAdvantagePlusAudienceFromAudience = $, l.getIsEngagementCustomAudience = P, l.getIsEngagementCustomAudienceFromAudienceID = N, l.formatLocationType = M, l.getAudienceCodeFromAudienceType = w, l.getAudienceTypeFromAudienceCode = A, l.getAudienceID = F, l.isNullIsland = O, l.getGenders = B, l.getAdCustomTargettingOptions = q, l.generateUpdateSuggestedAudienceTargetSpec = V, l.generateCreateAudienceTargetSpec = H, l.xDTAdproRegulatedCategoryToIGBoostRegulatedCategory = G, l.iGBoostAdproRegulatedCategoryToAdproRegulatedCategory = z, l.fromDistilleryRegulatedCategories = j, l.parseProhibitionAudiencesFetch = K
}), 226)