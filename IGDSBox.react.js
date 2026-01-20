__d("IGDSBox.react", ["react", "react-strict-dom"], (function(t, n, r, o, a, i, l) {
    "use strict";
    var e, s = e || (e = o("react")),
        u = 4,
        c = {
            border: {
                borderTopColor: "x5ur3kl",
                borderInlineEndColor: "x6usi7g",
                borderBottomColor: "x1bs97v6",
                borderInlineStartColor: "x18dxpii",
                borderTopStyle: "x13fuv20",
                borderInlineEndStyle: "x18b5jzi",
                borderBottomStyle: "x1q0q8m5",
                borderInlineStartStyle: "x1t7ytsu",
                borderTopWidth: "x178xt8z",
                borderInlineEndWidth: "x1lun4ml",
                borderBottomWidth: "xso031l",
                borderInlineStartWidth: "xpilrb4",
                $$css: !0
            },
            circle: {
                borderStartStartRadius: "x1c9tyrk",
                borderStartEndRadius: "xeusxvb",
                borderEndEndRadius: "x1pahc9y",
                borderEndStartRadius: "x1ertn4p",
                $$css: !0
            },
            dimensions: function(t, n, r, o, a, i) {
                return [{
                    height: (t != null ? t : null) != null ? "x16ye13r" : t != null ? t : null,
                    maxHeight: (n != null ? n : null) != null ? "x1jols5v" : n != null ? n : null,
                    maxWidth: (r != null ? r : null) != null ? "xf68679" : r != null ? r : null,
                    minHeight: (o != null ? o : null) != null ? "x82snj4" : o != null ? o : null,
                    minWidth: (a != null ? a : null) != null ? "xkj4a21" : a != null ? a : null,
                    width: (i != null ? i : null) != null ? "x5lhr3w" : i != null ? i : null,
                    $$css: !0
                }, {
                    "--x-height": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(t != null ? t : null),
                    "--x-maxHeight": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(n != null ? n : null),
                    "--x-maxWidth": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(r != null ? r : null),
                    "--x-minHeight": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(o != null ? o : null),
                    "--x-minWidth": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(a != null ? a : null),
                    "--x-width": (function(e) {
                        return typeof e == "number" ? e + "px" : e != null ? e : void 0
                    })(i != null ? i : null)
                }]
            },
            extraRounded: {
                borderStartStartRadius: "x6nl9eh",
                borderStartEndRadius: "x1a5l9x9",
                borderEndEndRadius: "x7vuprf",
                borderEndStartRadius: "x1mg3h75",
                $$css: !0
            },
            pill: {
                borderStartStartRadius: "x1rsuxf0",
                borderStartEndRadius: "xcgujcq",
                borderEndEndRadius: "x1igtfuo",
                borderEndStartRadius: "x13up0n2",
                $$css: !0
            },
            root: {
                boxSizing: "x9f619",
                $$css: !0
            },
            rounded: {
                borderStartStartRadius: "xjwep3j",
                borderStartEndRadius: "x1t39747",
                borderEndEndRadius: "x1wcsgtt",
                borderEndStartRadius: "x1pczhz8",
                $$css: !0
            },
            square: {
                borderStartStartRadius: "x15mokao",
                borderStartEndRadius: "x1ga7v0g",
                borderEndEndRadius: "x16uus16",
                borderEndStartRadius: "xbiv7yw",
                $$css: !0
            }
        },
        d = {
            alwaysWhite: {
                backgroundColor: "xz3rzyy",
                $$css: !0
            },
            highlightBackground: {
                backgroundColor: "x19g9edo",
                $$css: !0
            },
            primaryBackground: {
                backgroundColor: "xvbhtw8",
                $$css: !0
            },
            primaryButton: {
                backgroundColor: "x1tu34mt",
                $$css: !0
            },
            primaryText: {
                backgroundColor: "x124kx0k",
                $$css: !0
            },
            secondaryAction: {
                backgroundColor: "xk5f4mz",
                $$css: !0
            },
            secondaryBackground: {
                backgroundColor: "xnz67gz",
                $$css: !0
            },
            transparent: {
                backgroundColor: "xjbqb8w",
                $$css: !0
            }
        },
        m = {
            block: {
                display: "x1lliihq",
                $$css: !0
            },
            flex: {
                display: "x78zum5",
                $$css: !0
            },
            inlineBlock: {
                display: "x1rg5ohu",
                $$css: !0
            },
            none: {
                display: "x1s85apg",
                $$css: !0
            },
            visuallyHidden: {
                clip: "xzpqnlu",
                clipPath: "x1hyvwdk",
                height: "xjm9jq1",
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                position: "x10l6tqk",
                width: "x1i1rx1s",
                $$css: !0
            }
        },
        p = {
            1: {
                columnGap: "x17zd0t2",
                $$css: !0
            },
            2: {
                columnGap: "xfex06f",
                $$css: !0
            },
            3: {
                columnGap: "xtqikln",
                $$css: !0
            },
            4: {
                columnGap: "x40hh3e",
                $$css: !0
            },
            5: {
                columnGap: "x18hwk67",
                $$css: !0
            },
            6: {
                columnGap: "x1qgv0r9",
                $$css: !0
            },
            7: {
                columnGap: "x1kw9t8i",
                $$css: !0
            },
            8: {
                columnGap: "xjbmbcv",
                $$css: !0
            },
            9: {
                columnGap: "x1d9k050",
                $$css: !0
            },
            10: {
                columnGap: "x1wh94ac",
                $$css: !0
            }
        },
        _ = {
            1: {
                rowGap: "x1r0jzty",
                $$css: !0
            },
            2: {
                rowGap: "x3pnbk8",
                $$css: !0
            },
            3: {
                rowGap: "xp1r0qw",
                $$css: !0
            },
            4: {
                rowGap: "xgpatz3",
                $$css: !0
            },
            5: {
                rowGap: "x1kb72lq",
                $$css: !0
            },
            6: {
                rowGap: "x1na6gtj",
                $$css: !0
            },
            7: {
                rowGap: "x7oemit",
                $$css: !0
            },
            8: {
                rowGap: "xi32cqo",
                $$css: !0
            },
            9: {
                rowGap: "x1ra7mdn",
                $$css: !0
            },
            10: {
                rowGap: "xe93d63",
                $$css: !0
            }
        },
        f = {
            1: {
                marginTop: "x1gslohp",
                marginInlineEnd: "x2fvf9",
                marginBottom: "x12nagc",
                marginInlineStart: "xdwrcjd",
                $$css: !0
            },
            2: {
                marginTop: "x1xmf6yo",
                marginInlineEnd: "x1xegmmw",
                marginBottom: "x1e56ztr",
                marginInlineStart: "x13fj5qh",
                $$css: !0
            },
            3: {
                marginTop: "x14vqqas",
                marginInlineEnd: "xbmvrgn",
                marginBottom: "xod5an3",
                marginInlineStart: "x1diwwjn",
                $$css: !0
            },
            4: {
                marginTop: "xw7yly9",
                marginInlineEnd: "x1ys307a",
                marginBottom: "x1yztbdb",
                marginInlineStart: "xyqm7xq",
                $$css: !0
            },
            5: {
                marginTop: "x1sy10c2",
                marginInlineEnd: "x3aesyq",
                marginBottom: "xieb3on",
                marginInlineStart: "xqsn43r",
                $$css: !0
            },
            6: {
                marginTop: "xqui205",
                marginInlineEnd: "xpwdb9g",
                marginBottom: "x1hq5gj4",
                marginInlineStart: "xefazk8",
                $$css: !0
            },
            7: {
                marginTop: "xjv05ge",
                marginInlineEnd: "xlo4toe",
                marginBottom: "x1chd833",
                marginInlineStart: "x9pbi5e",
                $$css: !0
            },
            8: {
                marginTop: "xg87l8a",
                marginInlineEnd: "x1dqj196",
                marginBottom: "x1iymm2a",
                marginInlineStart: "xvc51xn",
                $$css: !0
            },
            9: {
                marginTop: "xseo6mj",
                marginInlineEnd: "x1sc9c76",
                marginBottom: "xvl6max",
                marginInlineStart: "x1e6ojxu",
                $$css: !0
            },
            10: {
                marginTop: "x1tfhste",
                marginInlineEnd: "x11gldyt",
                marginBottom: "x14ler8",
                marginInlineStart: "x11hdunq",
                $$css: !0
            },
            11: {
                marginTop: "x7y0ge5",
                marginInlineEnd: "x18xe386",
                marginBottom: "xx7atzb",
                marginInlineStart: "xpdvgm7",
                $$css: !0
            },
            12: {
                marginTop: "xx4vt8u",
                marginInlineEnd: "xbpxy8c",
                marginBottom: "x13ihpsm",
                marginInlineStart: "x19wmrak",
                $$css: !0
            },
            13: {
                marginTop: "x1oboqm0",
                marginInlineEnd: "x18ofunw",
                marginBottom: "x5u0ere",
                marginInlineStart: "x12ckx54",
                $$css: !0
            },
            14: {
                marginTop: "x1d7yc3v",
                marginInlineEnd: "x101kupi",
                marginBottom: "xk1wuvs",
                marginInlineStart: "x1wcviud",
                $$css: !0
            },
            15: {
                marginTop: "xvkph5b",
                marginInlineEnd: "xlq0j2n",
                marginBottom: "x1dtbblo",
                marginInlineStart: "x10rp43c",
                $$css: !0
            },
            16: {
                marginTop: "x8rgt9n",
                marginInlineEnd: "x1v920kf",
                marginBottom: "x16bybu0",
                marginInlineStart: "xzf9ole",
                $$css: !0
            },
            17: {
                marginTop: "xxqbpr",
                marginInlineEnd: "x36uph",
                marginBottom: "x17p1517",
                marginInlineStart: "xcs130v",
                $$css: !0
            },
            auto: {
                marginTop: "xr1yuqi",
                marginInlineEnd: "x11t971q",
                marginBottom: "x4ii5y1",
                marginInlineStart: "xvc5jky",
                $$css: !0
            }
        },
        g = {
            0: {
                marginTop: "xdj266r",
                $$css: !0
            },
            1: {
                marginTop: "x1gslohp",
                $$css: !0
            },
            2: {
                marginTop: "x1xmf6yo",
                $$css: !0
            },
            3: {
                marginTop: "x14vqqas",
                $$css: !0
            },
            4: {
                marginTop: "xw7yly9",
                $$css: !0
            },
            5: {
                marginTop: "x1sy10c2",
                $$css: !0
            },
            6: {
                marginTop: "xqui205",
                $$css: !0
            },
            7: {
                marginTop: "xjv05ge",
                $$css: !0
            },
            8: {
                marginTop: "xg87l8a",
                $$css: !0
            },
            9: {
                marginTop: "xseo6mj",
                $$css: !0
            },
            10: {
                marginTop: "x1tfhste",
                $$css: !0
            },
            11: {
                marginTop: "x7y0ge5",
                $$css: !0
            },
            12: {
                marginTop: "xx4vt8u",
                $$css: !0
            },
            13: {
                marginTop: "x1oboqm0",
                $$css: !0
            },
            14: {
                marginTop: "x1d7yc3v",
                $$css: !0
            },
            15: {
                marginTop: "xvkph5b",
                $$css: !0
            },
            16: {
                marginTop: "x8rgt9n",
                $$css: !0
            },
            17: {
                marginTop: "xxqbpr",
                $$css: !0
            },
            auto: {
                marginTop: "xr1yuqi",
                marginInlineEnd: "x11t971q",
                marginBottom: "x4ii5y1",
                marginInlineStart: "xvc5jky",
                $$css: !0
            }
        },
        h = {
            0: {
                marginBottom: "xat24cr",
                $$css: !0
            },
            1: {
                marginBottom: "x12nagc",
                $$css: !0
            },
            2: {
                marginBottom: "x1e56ztr",
                $$css: !0
            },
            3: {
                marginBottom: "xod5an3",
                $$css: !0
            },
            4: {
                marginBottom: "x1yztbdb",
                $$css: !0
            },
            5: {
                marginBottom: "xieb3on",
                $$css: !0
            },
            6: {
                marginBottom: "x1hq5gj4",
                $$css: !0
            },
            7: {
                marginBottom: "x1chd833",
                $$css: !0
            },
            8: {
                marginBottom: "x1iymm2a",
                $$css: !0
            },
            9: {
                marginBottom: "xvl6max",
                $$css: !0
            },
            10: {
                marginBottom: "x14ler8",
                $$css: !0
            },
            11: {
                marginBottom: "xx7atzb",
                $$css: !0
            },
            12: {
                marginBottom: "x13ihpsm",
                $$css: !0
            },
            13: {
                marginBottom: "x5u0ere",
                $$css: !0
            },
            14: {
                marginBottom: "xk1wuvs",
                $$css: !0
            },
            15: {
                marginBottom: "x1dtbblo",
                $$css: !0
            },
            16: {
                marginBottom: "x16bybu0",
                $$css: !0
            },
            17: {
                marginBottom: "x17p1517",
                $$css: !0
            },
            auto: {
                marginTop: "xr1yuqi",
                marginInlineEnd: "x11t971q",
                marginBottom: "x4ii5y1",
                marginInlineStart: "xvc5jky",
                $$css: !0
            }
        },
        y = {
            0: {
                marginInlineStart: "x1lziwak",
                $$css: !0
            },
            1: {
                marginInlineStart: "xdwrcjd",
                $$css: !0
            },
            2: {
                marginInlineStart: "x13fj5qh",
                $$css: !0
            },
            3: {
                marginInlineStart: "x1diwwjn",
                $$css: !0
            },
            4: {
                marginInlineStart: "xyqm7xq",
                $$css: !0
            },
            5: {
                marginInlineStart: "xqsn43r",
                $$css: !0
            },
            6: {
                marginInlineStart: "xefazk8",
                $$css: !0
            },
            7: {
                marginInlineStart: "x9pbi5e",
                $$css: !0
            },
            8: {
                marginInlineStart: "xvc51xn",
                $$css: !0
            },
            9: {
                marginInlineStart: "x1e6ojxu",
                $$css: !0
            },
            10: {
                marginInlineStart: "x11hdunq",
                $$css: !0
            },
            11: {
                marginInlineStart: "xpdvgm7",
                $$css: !0
            },
            12: {
                marginInlineStart: "x19wmrak",
                $$css: !0
            },
            13: {
                marginInlineStart: "x12ckx54",
                $$css: !0
            },
            14: {
                marginInlineStart: "x1wcviud",
                $$css: !0
            },
            15: {
                marginInlineStart: "x10rp43c",
                $$css: !0
            },
            16: {
                marginInlineStart: "xzf9ole",
                $$css: !0
            },
            17: {
                marginInlineStart: "xcs130v",
                $$css: !0
            },
            auto: {
                marginInlineStart: "xvc5jky",
                $$css: !0
            }
        },
        C = {
            0: {
                marginInlineEnd: "x14z9mp",
                $$css: !0
            },
            1: {
                marginInlineEnd: "x2fvf9",
                $$css: !0
            },
            2: {
                marginInlineEnd: "x1xegmmw",
                $$css: !0
            },
            3: {
                marginInlineEnd: "xbmvrgn",
                $$css: !0
            },
            4: {
                marginInlineEnd: "x1ys307a",
                $$css: !0
            },
            5: {
                marginInlineEnd: "x3aesyq",
                $$css: !0
            },
            6: {
                marginInlineEnd: "xpwdb9g",
                $$css: !0
            },
            7: {
                marginInlineEnd: "xlo4toe",
                $$css: !0
            },
            8: {
                marginInlineEnd: "x1dqj196",
                $$css: !0
            },
            9: {
                marginInlineEnd: "x1sc9c76",
                $$css: !0
            },
            10: {
                marginInlineEnd: "x11gldyt",
                $$css: !0
            },
            11: {
                marginInlineEnd: "x18xe386",
                $$css: !0
            },
            12: {
                marginInlineEnd: "xbpxy8c",
                $$css: !0
            },
            13: {
                marginInlineEnd: "x18ofunw",
                $$css: !0
            },
            14: {
                marginInlineEnd: "x101kupi",
                $$css: !0
            },
            15: {
                marginInlineEnd: "xlq0j2n",
                $$css: !0
            },
            16: {
                marginInlineEnd: "x1v920kf",
                $$css: !0
            },
            17: {
                marginInlineEnd: "x36uph",
                $$css: !0
            },
            auto: {
                marginInlineEnd: "x11t971q",
                $$css: !0
            }
        },
        b = {
            1: {
                paddingTop: "x1iorvi4",
                paddingInlineEnd: "x11lfxj5",
                paddingBottom: "xjkvuk6",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            2: {
                paddingTop: "x1y1aw1k",
                paddingInlineEnd: "xf159sx",
                paddingBottom: "xwib8y2",
                paddingInlineStart: "xmzvs34",
                $$css: !0
            },
            3: {
                paddingTop: "xz9dl7a",
                paddingInlineEnd: "xpdmqnj",
                paddingBottom: "xsag5q8",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            4: {
                paddingTop: "xyamay9",
                paddingInlineEnd: "xv54qhq",
                paddingBottom: "x1l90r2v",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            },
            5: {
                paddingTop: "x1cnzs8",
                paddingInlineEnd: "x1xnnf8n",
                paddingBottom: "xx6bls6",
                paddingInlineStart: "x106a9eq",
                $$css: !0
            },
            6: {
                paddingTop: "x1p5oq8j",
                paddingInlineEnd: "x64bnmy",
                paddingBottom: "xwxc41k",
                paddingInlineStart: "x13jy36j",
                $$css: !0
            },
            7: {
                paddingTop: "x7sb2j6",
                paddingInlineEnd: "xziim83",
                paddingBottom: "x84yb8i",
                paddingInlineStart: "x110972j",
                $$css: !0
            },
            8: {
                paddingTop: "x1miatn0",
                paddingInlineEnd: "xsfy40s",
                paddingBottom: "x1gan7if",
                paddingInlineStart: "x1mfogq2",
                $$css: !0
            },
            9: {
                paddingTop: "xijc0j3",
                paddingInlineEnd: "xjfo4ez",
                paddingBottom: "xq1608w",
                paddingInlineStart: "xf7qf19",
                $$css: !0
            },
            10: {
                paddingTop: "x13zrc24",
                paddingInlineEnd: "xp48ta0",
                paddingBottom: "x1t1ogtf",
                paddingInlineStart: "xtssl2i",
                $$css: !0
            },
            11: {
                paddingTop: "xlaft8j",
                paddingInlineEnd: "x8ozs88",
                paddingBottom: "x1m7pmia",
                paddingInlineStart: "x1mkiyxj",
                $$css: !0
            },
            12: {
                paddingTop: "x4i7bpe",
                paddingInlineEnd: "x15zmtp0",
                paddingBottom: "x1sgudl8",
                paddingInlineStart: "x1oiqv2n",
                $$css: !0
            },
            13: {
                paddingTop: "x1byr4rc",
                paddingInlineEnd: "xp3wktp",
                paddingBottom: "x1egpv2n",
                paddingInlineStart: "x70ekce",
                $$css: !0
            },
            14: {
                paddingTop: "xn2ks54",
                paddingInlineEnd: "xxh51pw",
                paddingBottom: "x161sli9",
                paddingInlineStart: "x1onydzz",
                $$css: !0
            },
            15: {
                paddingTop: "x1ow4hk9",
                paddingInlineEnd: "xh7rcd0",
                paddingBottom: "xefzj8c",
                paddingInlineStart: "x17smslp",
                $$css: !0
            }
        },
        v = {
            0: {
                paddingInlineEnd: "xyri2b",
                paddingInlineStart: "x1c1uobl",
                $$css: !0
            },
            1: {
                paddingInlineEnd: "x11lfxj5",
                paddingInlineStart: "x135b78x",
                $$css: !0
            },
            2: {
                paddingInlineEnd: "xf159sx",
                paddingInlineStart: "xmzvs34",
                $$css: !0
            },
            3: {
                paddingInlineEnd: "xpdmqnj",
                paddingInlineStart: "x1g0dm76",
                $$css: !0
            },
            4: {
                paddingInlineEnd: "xv54qhq",
                paddingInlineStart: "xf7dkkf",
                $$css: !0
            },
            5: {
                paddingInlineEnd: "x1xnnf8n",
                paddingInlineStart: "x106a9eq",
                $$css: !0
            },
            6: {
                paddingInlineEnd: "x64bnmy",
                paddingInlineStart: "x13jy36j",
                $$css: !0
            },
            7: {
                paddingInlineEnd: "xziim83",
                paddingInlineStart: "x110972j",
                $$css: !0
            },
            8: {
                paddingInlineEnd: "xsfy40s",
                paddingInlineStart: "x1mfogq2",
                $$css: !0
            },
            9: {
                paddingInlineEnd: "xjfo4ez",
                paddingInlineStart: "xf7qf19",
                $$css: !0
            },
            10: {
                paddingInlineEnd: "xp48ta0",
                paddingInlineStart: "xtssl2i",
                $$css: !0
            },
            11: {
                paddingInlineEnd: "x8ozs88",
                paddingInlineStart: "x1mkiyxj",
                $$css: !0
            },
            12: {
                paddingInlineEnd: "x15zmtp0",
                paddingInlineStart: "x1oiqv2n",
                $$css: !0
            },
            13: {
                paddingInlineEnd: "xp3wktp",
                paddingInlineStart: "x70ekce",
                $$css: !0
            },
            14: {
                paddingInlineEnd: "xxh51pw",
                paddingInlineStart: "x1onydzz",
                $$css: !0
            },
            15: {
                paddingInlineEnd: "xh7rcd0",
                paddingInlineStart: "x17smslp",
                $$css: !0
            }
        },
        S = {
            0: {
                paddingBottom: "x18d9i69",
                paddingTop: "xexx8yu",
                $$css: !0
            },
            1: {
                paddingBottom: "xjkvuk6",
                paddingTop: "x1iorvi4",
                $$css: !0
            },
            2: {
                paddingBottom: "xwib8y2",
                paddingTop: "x1y1aw1k",
                $$css: !0
            },
            3: {
                paddingBottom: "xsag5q8",
                paddingTop: "xz9dl7a",
                $$css: !0
            },
            4: {
                paddingBottom: "x1l90r2v",
                paddingTop: "xyamay9",
                $$css: !0
            },
            5: {
                paddingBottom: "xx6bls6",
                paddingTop: "x1cnzs8",
                $$css: !0
            },
            6: {
                paddingBottom: "xwxc41k",
                paddingTop: "x1p5oq8j",
                $$css: !0
            },
            7: {
                paddingBottom: "x84yb8i",
                paddingTop: "x7sb2j6",
                $$css: !0
            },
            8: {
                paddingBottom: "x1gan7if",
                paddingTop: "x1miatn0",
                $$css: !0
            },
            9: {
                paddingBottom: "xq1608w",
                paddingTop: "xijc0j3",
                $$css: !0
            },
            10: {
                paddingBottom: "x1t1ogtf",
                paddingTop: "x13zrc24",
                $$css: !0
            },
            11: {
                paddingBottom: "x1m7pmia",
                paddingTop: "xlaft8j",
                $$css: !0
            },
            12: {
                paddingBottom: "x1sgudl8",
                paddingTop: "x4i7bpe",
                $$css: !0
            },
            13: {
                paddingBottom: "x1egpv2n",
                paddingTop: "x1byr4rc",
                $$css: !0
            },
            14: {
                paddingBottom: "x161sli9",
                paddingTop: "xn2ks54",
                $$css: !0
            },
            15: {
                paddingBottom: "xefzj8c",
                paddingTop: "x1ow4hk9",
                $$css: !0
            }
        },
        R = {
            absolute: {
                position: "x10l6tqk",
                $$css: !0
            },
            bottom: {
                bottom: "x1ey2m1c",
                $$css: !0
            },
            fixed: {
                position: "xixxii4",
                $$css: !0
            },
            left: {
                insetInlineStart: "x1o0tod",
                left: null,
                right: null,
                $$css: !0
            },
            relative: {
                position: "x1n2onr6",
                $$css: !0
            },
            right: {
                insetInlineEnd: "xtijo5x",
                left: null,
                right: null,
                $$css: !0
            },
            static: {
                position: "x1uhb9sk",
                $$css: !0
            },
            sticky: {
                position: "x7wzq59",
                $$css: !0
            },
            top: {
                top: "x13vifvy",
                $$css: !0
            }
        },
        L = {
            auto: {
                overflowX: "xw2csxc",
                overflowY: "x1odjw0f",
                $$css: !0
            },
            hidden: {
                overflowX: "x6ikm8r",
                overflowY: "x10wlt62",
                $$css: !0
            },
            scroll: {
                overflowX: "x14aock7",
                overflowY: "x1rife3k",
                $$css: !0
            },
            scrollX: {
                overflowX: "x14aock7",
                overflowY: "x10wlt62",
                $$css: !0
            },
            scrollY: {
                overflowX: "x6ikm8r",
                overflowY: "x1rife3k",
                $$css: !0
            },
            visible: {
                overflowX: "x1plvlek",
                overflowY: "xryxfnj",
                $$css: !0
            }
        },
        E = {
            column: {
                flexDirection: "xdt5ytf",
                $$css: !0
            },
            columnReverse: {
                flexDirection: "x3ieub6",
                $$css: !0
            },
            grow: {
                flexGrow: "x1iyjqo2",
                minHeight: "x2lwn1j",
                minWidth: "xeuugli",
                $$css: !0
            },
            none: {
                flexGrow: "x1c4vz4f",
                flexShrink: "x2lah0s",
                $$css: !0
            },
            row: {
                flexDirection: "x1q0g3np",
                $$css: !0
            },
            rowReverse: {
                flexDirection: "x15zctf7",
                $$css: !0
            },
            shrink: {
                flexGrow: "x1c4vz4f",
                flexShrink: "xs83m0k",
                $$css: !0
            },
            wrap: {
                flexWrap: "x1a02dak",
                $$css: !0
            }
        },
        k = {
            around: {
                alignContent: "x1jpljmv",
                $$css: !0
            },
            between: {
                alignContent: "xcdzlcm",
                $$css: !0
            },
            center: {
                alignContent: "xc26acl",
                $$css: !0
            },
            end: {
                alignContent: "xnwe2h8",
                $$css: !0
            },
            start: {
                alignContent: "x8gbvx8",
                $$css: !0
            },
            stretch: {
                alignContent: "xqjyukv",
                $$css: !0
            }
        },
        I = {
            baseline: {
                alignItems: "x1pha0wt",
                $$css: !0
            },
            center: {
                alignItems: "x6s0dn4",
                $$css: !0
            },
            end: {
                alignItems: "xuk3077",
                $$css: !0
            },
            start: {
                alignItems: "x1cy8zhl",
                $$css: !0
            },
            stretch: {
                alignItems: "x1qjc9v5",
                $$css: !0
            }
        },
        T = {
            auto: {
                alignSelf: "x1oa3qoh",
                $$css: !0
            },
            baseline: {
                alignSelf: "xoi2r2e",
                $$css: !0
            },
            center: {
                alignSelf: "xamitd3",
                $$css: !0
            },
            end: {
                alignSelf: "xpvyfi4",
                $$css: !0
            },
            start: {
                alignSelf: "xqcrz7y",
                $$css: !0
            },
            stretch: {
                alignSelf: "xkh2ocl",
                $$css: !0
            }
        },
        D = {
            around: {
                justifyContent: "x1l1ennw",
                $$css: !0
            },
            between: {
                justifyContent: "x1qughib",
                $$css: !0
            },
            center: {
                justifyContent: "xl56j7k",
                $$css: !0
            },
            end: {
                justifyContent: "x13a6bvl",
                $$css: !0
            },
            start: {
                justifyContent: "x1nhvcw1",
                $$css: !0
            }
        };

    function x(e) {
        var t = e.accessibilityLabel,
            n = e.accessibilityLabelledBy,
            r = e.alignContent,
            a = r === void 0 ? "stretch" : r,
            i = e.alignItems,
            l = i === void 0 ? "stretch" : i,
            u = e.alignSelf,
            x = u === void 0 ? "auto" : u,
            $ = e.border,
            P = $ === void 0 ? !1 : $,
            N = e.bottom,
            M = N === void 0 ? !1 : N,
            w = e.children,
            A = e.color,
            F = A === void 0 ? "transparent" : A,
            O = e.columnGap,
            B = e.containerRef,
            W = e["data-imgperflogname"],
            q = e["data-testid"],
            U = e["data-visualcompletion"],
            V = e.direction,
            H = V === void 0 ? "column" : V,
            G = e.display,
            z = G === void 0 ? "flex" : G,
            j = e.flex,
            K = j === void 0 ? "none" : j,
            Q = e.height,
            X = e.id,
            Y = e.justifyContent,
            J = Y === void 0 ? "start" : Y,
            Z = e.left,
            ee = Z === void 0 ? !1 : Z,
            te = e.margin,
            ne = te === void 0 ? 0 : te,
            re = e.marginBottom,
            oe = e.marginEnd,
            ae = e.marginStart,
            ie = e.marginTop,
            le = e.maxHeight,
            se = e.maxWidth,
            ue = e.minHeight,
            ce = e.minWidth,
            de = e.onScroll,
            me = e.overflow,
            pe = me === void 0 ? "visible" : me,
            _e = e.padding,
            fe = _e === void 0 ? 0 : _e,
            ge = e.paddingX,
            he = e.paddingY,
            ye = e.position,
            Ce = ye === void 0 ? "static" : ye,
            be = e.right,
            ve = be === void 0 ? !1 : be,
            Se = e.rowGap,
            Re = e.shape,
            Le = Re === void 0 ? "square" : Re,
            Ee = e.top,
            ke = Ee === void 0 ? !1 : Ee,
            Ie = e.width,
            Te = e.wrap,
            De = Te === void 0 ? !1 : Te,
            xe = e.xstyle;
        return s.jsx(o("react-strict-dom").html.div, {
            "aria-label": t,
            "aria-labelledby": n,
            "data-testid": void 0,
            "data-visualcompletion": U,
            id: X,
            onScroll: de,
            ref: B,
            style: [c.root, c.dimensions(Q, le, se, ue, ce, Ie), F != null && d[F], z === "flex" && O != null && p[O], z === "flex" && Se != null && _[Se], z != null && m[z], P === !0 && c.border, Le != null && c[Le], ne != null && ne !== 0 && f[ne], ie != null && g[ie], re != null && h[re], ae != null && y[ae], oe != null && C[oe], fe != null && fe !== 0 && b[fe], ge != null && v[ge], he != null && S[he], Ce != null && R[Ce], M === !0 && R.bottom, ke === !0 && R.top, ee === !0 && R.left, ve === !0 && R.right, pe != null && L[pe], K != null && E[K], z === "flex" && H != null && E[H], z === "flex" && De === !0 && E.wrap, z === "flex" && a != null && k[a], z === "flex" && l != null && I[l], x != null && T[x], z === "flex" && J != null && D[J], xe],
            children: w
        })
    }
    x.displayName = x.name + " [from " + i.id + "]", l.default = x
}), 98)