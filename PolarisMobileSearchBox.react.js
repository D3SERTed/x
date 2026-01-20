__d("PolarisMobileSearchBox.react", ["fbt", "IGDSBox.react", "IGDSButton.react", "PolarisGenericStrings", "PolarisIGCoreSearchInput.react", "PolarisReactRedux.react", "PolarisRoutes", "PolarisSearchActions", "PolarisSearchConstants", "browserHistory_DO_NOT_USE", "debounce", "polarisLogAction", "react"], (function(t, n, r, o, a, i, l, s) {
    "use strict";
    var e, u = e || (e = o("react")),
        c = 250,
        d = s._( /*BTDS*/ "Search"),
        m = (function(e) {
            function t(t) {
                var n, a;
                return a = e.call(this, t) || this, a.$3 = u.createRef(), a.$6 = function(e) {
                    var t = a.props,
                        n = t.disableResultKeyboardNav,
                        r = n === void 0 ? !1 : n,
                        i = t.results,
                        l = t.selectedIndex;
                    r || (!e.altKey && e.key === "ArrowDown" ? (l == null ? a.props.onSelectResult(0, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD) : l < i.length - 1 && a.props.onSelectResult(l + 1, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD), e.preventDefault()) : !e.altKey && e.key === "ArrowUp" && (l != null && l > 0 && a.props.onSelectResult(l - 1, o("PolarisSearchConstants").SEARCH_SELECTED_METHOD.SELECTED_WITH_KEYBOARD), e.preventDefault()))
                }, a.$7 = function(e) {
                    a.$1 && (a.setState({
                        pendingQuery: e.target.value
                    }, a.$1), a.props.onUpdatePendingQuery && a.props.onUpdatePendingQuery(e.target.value))
                }, a.$2 = function() {
                    if (a.$1) {
                        var e = a.props,
                            t = e.analyticsContext,
                            n = e.currentTab,
                            i = e.discoverToken,
                            l = e.rankToken,
                            s = e.searchContext,
                            u = {
                                analyticsContext: String(t),
                                discoverToken: i
                            };
                        a.props.onSearch(s != null ? s : o("PolarisSearchConstants").SEARCH_CONTEXT.BLENDED, a.state.pendingQuery, l, n, u), r("polarisLogAction")("search", {
                            rankToken: a.props.rankToken,
                            source: t
                        })
                    }
                }, a.$8 = function() {
                    a.state.hasFocus || (a.props.onFocus != null && a.props.onFocus(), r("polarisLogAction")("searchBoxFocus", {
                        rankToken: a.props.rankToken,
                        source: a.props.analyticsContext
                    }), a.props.onInitiateSearchSession != null && a.props.onInitiateSearchSession()), a.props.isActive !== !0 && o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisRoutes").DISCOVER_SEARCH_PATH), a.setState({
                        hasFocus: !0
                    })
                }, a.$9 = function() {
                    a.setState({
                        pendingQuery: ""
                    }), a.props.onClearSearch(), a.$3.current && a.$3.current.select()
                }, a.handleCancel = function() {
                    a.setState({
                        hasFocus: !1,
                        pendingQuery: ""
                    }), r("polarisLogAction")("searchBoxCancel"), a.props.onClearSearch(), o("browserHistory_DO_NOT_USE").browserHistory.push(o("PolarisRoutes").DISCOVER_MEDIA_PATH)
                }, a.state = {
                    hasFocus: !1,
                    pendingQuery: (n = t.searchedForQuery) != null ? n : ""
                }, a.$1 = r("debounce")(a.$2, c), a
            }
            babelHelpers.inheritsLoose(t, e);
            var n = t.prototype;
            return n.componentWillUnmount = function() {
                this.$1 && (this.$1 = null)
            }, n.componentDidUpdate = function(t) {
                this.state.pendingQuery !== this.props.searchedForQuery && this.props.currentTab !== t.currentTab && this.$1 && this.$1()
            }, n.$4 = function() {
                return this.props.isActive === !0 || this.state.hasFocus
            }, n.$5 = function() {
                return this.props.hideCancelButton === !0
            }, n.render = function() {
                var e = this.props,
                    t = e.isActive,
                    n = e.loading,
                    a = e.placeholder,
                    i = this.state.pendingQuery;
                return u.jsxs(r("IGDSBox.react"), {
                    direction: "row",
                    position: "relative",
                    children: [u.jsx(r("IGDSBox.react"), {
                        flex: "grow",
                        position: "relative",
                        children: u.jsx(r("PolarisIGCoreSearchInput.react"), {
                            autoFocus: t,
                            loading: n,
                            onChange: this.$7,
                            onClear: this.$9,
                            onFocus: this.$8,
                            onKeyDown: this.$6,
                            placeholder: a,
                            ref: this.$3,
                            value: i
                        })
                    }), this.$4() && !this.$5() && u.jsx(r("IGDSBox.react"), {
                        flex: "none",
                        justifyContent: "center",
                        marginStart: 3,
                        position: "relative",
                        children: u.jsx(r("IGDSButton.react"), {
                            display: "block",
                            label: o("PolarisGenericStrings").CANCEL_TEXT,
                            onClick: this.handleCancel,
                            variant: "secondary_link"
                        })
                    })]
                })
            }, t
        })(u.Component);
    m.defaultProps = {
        placeholder: d,
        searchContext: o("PolarisSearchConstants").SEARCH_CONTEXT.BLENDED
    };

    function p(e) {
        return {
            onUpdatePendingQuery: function(n) {
                e(o("PolarisSearchActions").updatePendingQuery(n))
            }
        }
    }
    var _ = o("PolarisReactRedux.react").connect(null, p, null, {
        forwardRef: !0
    })(m);
    l.default = _
}), 226)