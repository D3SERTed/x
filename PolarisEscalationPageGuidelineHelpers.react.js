__d("PolarisEscalationPageGuidelineHelpers.react", ["fbt", "IGDSBox.react", "IGDSTextVariants.react", "PolarisChallengeBulletList.react", "PolarisEscalationChallengeConstants", "PolarisExternalLink.react", "PolarisReportConstants", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react"));

    function c() {
        var e;
        return u.jsxs(e = r("IGDSBox.react"), {
            position: "relative",
            children: [u.jsx(e, {
                marginBottom: 1,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "We want to keep Instagram a safe place for everyone. We don't allow false information that could contribute to physical harm.")
                })
            }, "policyone"), u.jsx(e, {
                marginBottom: 1,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "In some cases, this includes information that recognized health organizations say could mislead people about how to cure or prevent a disease or that could discourage people from seeking medical treatment.")
                })
            }, "policytwo"), u.jsx(e, {
                marginBottom: 1,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "See more information about coronavirus (COVID-19) from the World Health Organization. {Learn more}", [s._param("Learn more", u.jsx(r("PolarisExternalLink.react"), {
                        href: o("PolarisEscalationChallengeConstants").worldHealthOrganizationLink,
                        children: s._( /*BTDS*/ "Go to who.int")
                    }))])
                })
            }, "policythree")]
        })
    }
    c.displayName = c.name + " [from " + i.id + "]";

    function d() {
        return u.jsxs(r("IGDSBox.react"), {
            position: "relative",
            children: [u.jsx(r("IGDSBox.react"), {
                marginBottom: 1,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "We want to keep Instagram a safe place for everyone. We don't allow false information that could contribute to physical harm.")
                })
            }, "policyone"), u.jsx(r("IGDSBox.react"), {
                marginBottom: 1,
                position: "relative",
                children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                    color: "secondaryText",
                    zeroMargin: !0,
                    children: s._( /*BTDS*/ "This includes information that recognized organizations with local or international knowledge have told us could incite violence or cause physical harm off Instagram.")
                })
            }, "policytwo")]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e, t, n) {
        if (n === void 0 && (n = o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.GENERIC), n === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.VIOLENCE_AND_INCITEMENT) return c();
        if (n === o("PolarisEscalationChallengeConstants").VIOLATION_CONTENT_GROUP.MISINFORMATION_AND_HARM) return d();
        var a = [];
        return a.push(u.jsx(r("PolarisChallengeBulletList.react"), {
            items: e
        })), t === "" && a.push(u.jsx(r("IGDSBox.react"), {
            marginBottom: 1,
            position: "relative",
            children: u.jsx(o("IGDSTextVariants.react").IGDSTextBody, {
                color: "secondaryText",
                zeroMargin: !0,
                children: s._( /*BTDS*/ "{Learn more} about what we remove.", [s._param("Learn more", u.jsx(r("PolarisExternalLink.react"), {
                    href: o("PolarisReportConstants").InstagramCommunityGuidelinesUrl,
                    children: s._( /*BTDS*/ "Learn more")
                }))])
            })
        }, "learnMore")), u.jsx(r("IGDSBox.react"), {
            position: "relative",
            children: a
        })
    }
    m.displayName = m.name + " [from " + i.id + "]", l.renderCommunityGuidelines = m
}), 226)