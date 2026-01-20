__d("WebBloksIGOpenDatePickerActivityCenter", ["fbt", "IGDSBox.react", "IGDSButton.react", "PolarisDOBFieldSelect.react", "PolarisDateHelpers", "PolarisIGCoreSheetOrModal", "WebBloksModel", "WebBloksScreen", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = e.useState;

    function d(e) {
        var t = e.context,
            n = e.on_date_picked,
            a = e.seconds,
            i = e.title,
            l = c(p(a)),
            d = l[0],
            m = l[1];

        function p(e) {
            var t = new Date(1970, 0, 1);
            return t.setSeconds(e), o("PolarisDateHelpers").dateToDateType(t)
        }

        function _(e) {
            return Math.floor(e.getTime() / 1e3)
        }

        function f() {
            var e = o("PolarisDateHelpers").dateTypeToDate(d);
            t.executeCatch(n, [_(e)]), t.objectSet.navigationManager.pop()
        }
        return u.jsxs(o("PolarisIGCoreSheetOrModal").IGCoreSheetOrModal, {
            onBack: function() {
                return t.objectSet.navigationManager.pop()
            },
            onClose: function() {
                return t.objectSet.navigationManager.popAllModals()
            },
            stops: "50%",
            title: i,
            children: [u.jsx(r("IGDSBox.react"), {
                marginTop: 3,
                position: "relative",
                children: u.jsx(r("PolarisDOBFieldSelect.react"), {
                    date: d,
                    onDateChange: function(t) {
                        m(t)
                    }
                })
            }), u.jsx(r("IGDSBox.react"), {
                alignContent: "center",
                margin: 3,
                position: "relative",
                children: u.jsx(r("IGDSButton.react"), {
                    display: "block",
                    label: s._( /*BTDS*/ "Done"),
                    onClick: f,
                    size: "large"
                })
            })]
        })
    }
    d.displayName = d.name + " [from " + i.id + "]";

    function m(e, t, n, r) {
        var a = "bk.components.Flexbox",
            i = {
                flex_direction: "column",
                justify_content: "flex_start"
            },
            l = {
                isModal: !0,
                outerScreenComponent: function(a) {
                    return u.jsx(d, {
                        context: e,
                        on_date_picked: r,
                        seconds: t,
                        title: n
                    })
                }
            };
        e.objectSet.navigationManager.push(o("WebBloksScreen").WebBloksScreen.fromBloksModel(e.objectSet, new(o("WebBloksModel")).WebBloksModel(a, i), e.treeManager.initialTreeResources, l))
    }
    l.default = m
}), 226)