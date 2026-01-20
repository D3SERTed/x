__d("XPolarisLoginControllerParamsRefineValidator", ["coerceRouteParams", "refine"], (function(t, n, r, o, a, i, l) {
    var e, s = (e = o("refine")).or(e.literal(null), e.string()),
        u = e.object({
            dyi_job_id: s,
            e_un: s,
            enable_fb_login: e.bool(),
            flo: e.bool(),
            force_authentication: e.bool(),
            force_login_igid: s,
            hl: s,
            is_from_rle: e.bool(),
            is_initiator_feta: s,
            is_profile_curation: e.bool(),
            logged_out_reporting_url: s,
            mtn: e.bool(),
            next: s,
            platform_app_id: s,
            request_id: s,
            source: s,
            target_user_id: s
        }),
        c = e.coercion(u),
        d = Object.freeze({
            force_authentication: {
                legacyNames: [],
                default: !1,
                coercibleType: "EXISTS"
            },
            target_user_id: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            force_login_igid: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            platform_app_id: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            logged_out_reporting_url: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            next: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            dyi_job_id: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            source: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            hl: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            e_un: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            enable_fb_login: {
                legacyNames: [],
                default: !1,
                coercibleType: "EXISTS"
            },
            request_id: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            },
            is_from_rle: {
                legacyNames: [],
                default: !1,
                coercibleType: "EXISTS"
            },
            is_profile_curation: {
                legacyNames: [],
                default: !1,
                coercibleType: "EXISTS"
            },
            mtn: {
                legacyNames: [],
                default: !1,
                coercibleType: "EXISTS"
            },
            flo: {
                legacyNames: [],
                default: !1,
                coercibleType: "BOOL"
            },
            is_initiator_feta: {
                legacyNames: [],
                default: null,
                coercibleType: "STRING"
            }
        });

    function m(e) {
        return c(r("coerceRouteParams")(e, d))
    }
    l.refineXPolarisLoginControllerParams = m
}), 98)