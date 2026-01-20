__d("PolarisQPContainer.react", ["PolarisLogger", "PolarisQPConstants", "nullthrows", "react"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = (function(e) {
            function t() {
                for (var t, n = arguments.length, r = new Array(n), a = 0; a < n; a++) r[a] = arguments[a];
                return t = e.call.apply(e, [this].concat(r)) || this, t.$4 = function() {
                    t.$3(o("PolarisQPConstants").OBJECT_IDS.primary)
                }, t.$5 = function() {
                    t.$3(o("PolarisQPConstants").OBJECT_IDS.secondary)
                }, t.$6 = function() {
                    t.$3(o("PolarisQPConstants").OBJECT_IDS.dismiss)
                }, babelHelpers.assertThisInitialized(t) || babelHelpers.assertThisInitialized(t)
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.$1 = function() {
                var e = this.props,
                    t = e.promotionId,
                    n = e.surfaceId;
                return {
                    nux_id: r("nullthrows")(n),
                    promotion_id: t
                }
            }, n.componentDidMount = function() {
                this.props.component && this.$2()
            }, n.$3 = function(t) {
                var e = this.$1();
                o("PolarisLogger").logQuickPromotionEvent(o("PolarisQPConstants").LOG_EVENTS.click, babelHelpers.extends({
                    object_id: t
                }, e))
            }, n.$2 = function() {
                o("PolarisLogger").logQuickPromotionEvent(o("PolarisQPConstants").LOG_EVENTS.view, this.$1())
            }, n.render = function() {
                var e = this.props.component,
                    t = this.props,
                    n = t.body,
                    r = t.bulletList,
                    o = t.dismissAction,
                    a = t.image,
                    i = t.imageSize,
                    l = t.parameters,
                    u = t.primaryAction,
                    c = t.refetchPromotions,
                    d = t.secondaryAction,
                    m = t.slot,
                    p = t.title;
                return e != null && s.jsx(e, {
                    body: n,
                    bulletList: r,
                    dismissAction: o,
                    image: a,
                    imageSize: i,
                    onDismissButtonClick: this.$6,
                    onPrimaryButtonClick: this.$4,
                    onSecondaryButtonClick: this.$5,
                    parameters: l,
                    primaryAction: u,
                    refetchPromotions: c,
                    secondaryAction: d,
                    slot: m,
                    title: p
                })
            }, t
        })(s.PureComponent);
    l.default = u
}), 98)