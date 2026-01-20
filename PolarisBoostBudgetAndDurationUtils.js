__d("PolarisBoostBudgetAndDurationUtils", ["BillingCurrencyAmount", "InstagramODS", "PolarisBoostBudgetAndDurationScreenStrings", "PolarisBoostDefaultValues", "PolarisBoostDurationType", "PolarisBoostGatingUtils", "PolarisBoostObjectiveUtils", "PolarisUA", "gkx", "polarisFormatDate", "qex"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e = 864e5,
        s = "D",
        u = "M j",
        c = "g:i A",
        d = 10,
        m = 2,
        p = 6;

    function _(t) {
        var n = new Date,
            r = new Date(Date.now() + e),
            a = g(t),
            i = g(n),
            l = g(r);
        switch (a) {
            case i:
                return o("PolarisBoostBudgetAndDurationScreenStrings").getAdScheduledDateTimeTodayText(t);
            case l:
                return o("PolarisBoostBudgetAndDurationScreenStrings").getAdScheduledDateTimeTomorrowText(t);
            default:
                return o("PolarisBoostBudgetAndDurationScreenStrings").getAdScheduledDateTimeText(t)
        }
    }

    function f(e) {
        return r("polarisFormatDate")(e, s)
    }

    function g(e) {
        return r("polarisFormatDate")(e, u)
    }

    function h(e) {
        return r("polarisFormatDate")(e, c)
    }

    function y(e, t, n) {
        return e != null && t === !0 && n !== r("PolarisBoostDurationType").INDEFINITE
    }

    function C(e, t, n, a, i) {
        return a || e ? r("PolarisBoostDurationType").SET_DURATION : t === !0 ? n != null ? n : o("PolarisBoostDefaultValues").DEFAULT_DURATION_TYPE : i != null && k() ? i ? r("PolarisBoostDurationType").INDEFINITE : r("PolarisBoostDurationType").SET_DURATION : r("PolarisBoostDurationType").INDEFINITE
    }
    var b = function(t, n, a) {
            n === void 0 && (n = "USD"), t === 0 && r("InstagramODS").incr("web.boost.budget.amountWithOffset_zero"), a === 0 && r("InstagramODS").incr("web.boost.budget.currencyOffset_zero");
            var e = o("BillingCurrencyAmount").getFromPBCurrencyQuantity({
                currency: n,
                offset_amount: t.toString(10)
            });
            return e == null ? (r("InstagramODS").incr("web.boost.budget.pbcurrency_null"), o("BillingCurrencyAmount").createZero(n)) : (e.getAmountWithPEOffset() === 0 && r("InstagramODS").incr("web.boost.budget.pbcurrency_zero"), e.getAmountWithPEOffset() === "0" && r("InstagramODS").incr("web.boost.budget.pecurrency_zero"), e)
        },
        v = function(t, n) {
            var e = n != null ? n : [];
            return e.length > 1 ? t * e.length : t
        },
        S = function(t, n, r, o, a) {
            if (t != null) return t;
            var e = n;
            return e === 0 && (e = r), (o || a) && e != null ? e : r
        },
        R = function(t) {
            var e = t.abTestMediaIDs,
                n = t.budgetOverride,
                r = t.currency,
                o = t.currencyOffset,
                a = t.defaultDailyBudget,
                i = t.initInfoDailyBudgetOptionsWithOffset,
                l = t.initInfoDailyBudgetWithOffset,
                s = t.prefillInfoDailyBudgetWithOffset;
            if (n != null) return n;
            var u = a;
            return i.find(function(e) {
                return e === s
            }) != null ? u = b(v(s != null ? s : 100, e), r, o) : i.find(function(e) {
                return e === l
            }) != null && (u = b(v(l != null ? l : 100, e), r, o)), u
        },
        L = function(t) {
            return T(t) && r("qex")._("4661") === !0
        },
        E = function(t) {
            return T(t) && r("qex")._("4661") === !1
        },
        k = function() {
            return r("qex")._("3833") === !0
        };

    function I() {
        if (o("PolarisUA").isDesktop()) {
            if (r("qex")._("2838") === !0) return [].concat(o("PolarisBoostDefaultValues").DEFAULT_DURATION_IN_DAYS_OPTIONS, [35, 40, 45, 50, 55, 60, 90, 120, 150, 180])
        } else if (r("gkx")("15009") || r("qex")._("3944") === !0) return [].concat(o("PolarisBoostDefaultValues").DEFAULT_DURATION_IN_DAYS_OPTIONS, [35, 40, 50, 60, 90]);
        return o("PolarisBoostDefaultValues").DEFAULT_DURATION_IN_DAYS_OPTIONS
    }
    var T = function(t) {
        return t === "OUTCOME_SALES"
    };

    function D(e, t, n, r) {
        var a;
        if (r || !n.has(t)) return e;
        var i = t === o("PolarisBoostObjectiveUtils").AUTOMATIC_DIRECT_MESSAGE_COMBO || t === o("PolarisBoostObjectiveUtils").AUTOMATIC_PROFILE_VISITS_COMBO,
            l = o("PolarisBoostGatingUtils").isEligibleFor2025H2BoostWebBundleTwoOrIsInPretestUniverse() || i;
        if (!l) return e;
        var s = (a = n.get(t)) != null ? a : e[0];
        return e.filter(function(e) {
            return e.compare(s) >= 0
        })
    }

    function x(e, t) {
        var n = Number(t.getAmountWithPEOffset()),
            r = e.map(function(e) {
                return Number(e.getAmountWithPEOffset())
            }),
            o = M(r, n);
        return o === -1 ? e[0] : e[o]
    }

    function $(e, t) {
        var n = e.map(function(e) {
                return Number(e.getAmountWithPEOffset())
            }),
            r = M(n, t);
        return r === -1 ? null : n[r]
    }

    function P(e, t) {
        var n = e.map(function(e) {
                return Number(e.getAmountWithPEOffset())
            }),
            r = Number(t.getAmountWithPEOffset()),
            o = M(n, r);
        return o === -1 ? null : o
    }

    function N(e, t) {
        var n = M(e, t);
        return n === -1 ? null : e[n]
    }

    function M(e, t) {
        if (e.length === 0) return -1;
        var n = e.map(function(e) {
                return Math.abs(e - t)
            }),
            r = Math.min.apply(Math, n);
        return n.indexOf(r)
    }

    function w(e) {
        var t = e.advertiserDefaultValue,
            n = e.flowDefaultValue;
        return t != null && t > n ? t : n
    }

    function A(e, t) {
        if (e == null || e.targeting_type == null || t === !0) return !1;
        switch (e.targeting_type) {
            case "FIRST_TIME_ADVERTISER":
                return o("PolarisUA").isMobile() ? r("qex")._("518") === !0 : r("qex")._("596") === !0;
            case "LOW_SPENDER":
                return o("PolarisUA").isMobile() ? r("qex")._("4314") === !0 : r("qex")._("4315") === !0;
            default:
                return !1
        }
    }
    l.SALES_OBJECTIVE_RECOMMENDED_DURATION = d, l.LOW_DURATION_WARNING_THRESHOLD = m, l.LOW_DURATION_WARNING_RECOMMENDED_DURATION = p, l.getDateTimeFbt = _, l.getDayOfWeekString = f, l.getDateString = g, l.getTimeString = h, l.isAdScheduled = y, l.getDefaultDurationType = C, l.getBillingCurrencyAmount = b, l.maybeIncreaseValueForABTest = v, l.getInitialDurationInDays = S, l.getInitialDailyBudget = R, l.isPurchaseObjectiveSABREnabled = L, l.isPurchaseObjectiveSABRDisabled = E, l.shouldMakeContinuousAdsSelectionSticky = k, l.getDynamicDurationOptions = I, l.isSalesObjective = T, l.filterDailyBudgetOptionsWithMinBudget = D, l.findClosestDailyBudget = x, l.findTheClosestBudgetWithOffsetFromBudgetOptions = $, l.findTheClosestBudgeIndexWithOffsetFromBudgetOptions = P, l.findTheClosestDurationInDaysFromDurationInDaysOptions = N, l.getNewDefaultBudgetDurationValueFromAdvertiserDefaultValue = w, l.isEligibleForBoostPackagesV2 = A
}), 98)