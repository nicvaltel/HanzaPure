(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod2) => function __require() {
    return mod2 || (0, cb[__getOwnPropNames(cb)[0]])((mod2 = { exports: {} }).exports, mod2), mod2.exports;
  };
  var __copyProps = (to2, from3, except2, desc) => {
    if (from3 && typeof from3 === "object" || typeof from3 === "function") {
      for (let key of __getOwnPropNames(from3))
        if (!__hasOwnProp.call(to2, key) && key !== except2)
          __defProp(to2, key, { get: () => from3[key], enumerable: !(desc = __getOwnPropDesc(from3, key)) || desc.enumerable });
    }
    return to2;
  };
  var __toESM = (mod2, isNodeMode, target) => (target = mod2 != null ? __create(__getProtoOf(mod2)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod2 || !mod2.__esModule ? __defProp(target, "default", { value: mod2, enumerable: true }) : target,
    mod2
  ));

  // node_modules/ansi-regex/index.js
  var require_ansi_regex = __commonJS({
    "node_modules/ansi-regex/index.js"(exports, module) {
      "use strict";
      module.exports = ({ onlyFirst = false } = {}) => {
        const pattern = [
          "[\\u001B\\u009B][[\\]()#;?]*(?:(?:(?:(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]+)*|[a-zA-Z\\d]+(?:;[-a-zA-Z\\d\\/#&.:=?%@~_]*)*)?\\u0007)",
          "(?:(?:\\d{1,4}(?:;\\d{0,4})*)?[\\dA-PR-TZcf-ntqry=><~]))"
        ].join("|");
        return new RegExp(pattern, onlyFirst ? void 0 : "g");
      };
    }
  });

  // node_modules/strip-ansi/index.js
  var require_strip_ansi = __commonJS({
    "node_modules/strip-ansi/index.js"(exports, module) {
      "use strict";
      var ansiRegex = require_ansi_regex();
      module.exports = (string) => typeof string === "string" ? string.replace(ansiRegex(), "") : string;
    }
  });

  // node_modules/is-fullwidth-code-point/index.js
  var require_is_fullwidth_code_point = __commonJS({
    "node_modules/is-fullwidth-code-point/index.js"(exports, module) {
      "use strict";
      var isFullwidthCodePoint = (codePoint) => {
        if (Number.isNaN(codePoint)) {
          return false;
        }
        if (codePoint >= 4352 && (codePoint <= 4447 || // Hangul Jamo
        codePoint === 9001 || // LEFT-POINTING ANGLE BRACKET
        codePoint === 9002 || // RIGHT-POINTING ANGLE BRACKET
        // CJK Radicals Supplement .. Enclosed CJK Letters and Months
        11904 <= codePoint && codePoint <= 12871 && codePoint !== 12351 || // Enclosed CJK Letters and Months .. CJK Unified Ideographs Extension A
        12880 <= codePoint && codePoint <= 19903 || // CJK Unified Ideographs .. Yi Radicals
        19968 <= codePoint && codePoint <= 42182 || // Hangul Jamo Extended-A
        43360 <= codePoint && codePoint <= 43388 || // Hangul Syllables
        44032 <= codePoint && codePoint <= 55203 || // CJK Compatibility Ideographs
        63744 <= codePoint && codePoint <= 64255 || // Vertical Forms
        65040 <= codePoint && codePoint <= 65049 || // CJK Compatibility Forms .. Small Form Variants
        65072 <= codePoint && codePoint <= 65131 || // Halfwidth and Fullwidth Forms
        65281 <= codePoint && codePoint <= 65376 || 65504 <= codePoint && codePoint <= 65510 || // Kana Supplement
        110592 <= codePoint && codePoint <= 110593 || // Enclosed Ideographic Supplement
        127488 <= codePoint && codePoint <= 127569 || // CJK Unified Ideographs Extension B .. Tertiary Ideographic Plane
        131072 <= codePoint && codePoint <= 262141)) {
          return true;
        }
        return false;
      };
      module.exports = isFullwidthCodePoint;
      module.exports.default = isFullwidthCodePoint;
    }
  });

  // node_modules/emoji-regex/index.js
  var require_emoji_regex = __commonJS({
    "node_modules/emoji-regex/index.js"(exports, module) {
      "use strict";
      module.exports = function() {
        return /\uD83C\uDFF4\uDB40\uDC67\uDB40\uDC62(?:\uDB40\uDC65\uDB40\uDC6E\uDB40\uDC67|\uDB40\uDC73\uDB40\uDC63\uDB40\uDC74|\uDB40\uDC77\uDB40\uDC6C\uDB40\uDC73)\uDB40\uDC7F|\uD83D\uDC68(?:\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68\uD83C\uDFFB|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFE])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D)?\uD83D\uDC68|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D[\uDC68\uDC69])\u200D(?:\uD83D[\uDC66\uDC67])|[\u2695\u2696\u2708]\uFE0F|\uD83D[\uDC66\uDC67]|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|(?:\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708])\uFE0F|\uD83C\uDFFB\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C[\uDFFB-\uDFFF])|(?:\uD83E\uDDD1\uD83C\uDFFB\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)\uD83C\uDFFB|\uD83E\uDDD1(?:\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1)|(?:\uD83E\uDDD1\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFF\u200D\uD83E\uDD1D\u200D(?:\uD83D[\uDC68\uDC69]))(?:\uD83C[\uDFFB-\uDFFE])|(?:\uD83E\uDDD1\uD83C\uDFFC\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB\uDFFC])|\uD83D\uDC69(?:\uD83C\uDFFE\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB-\uDFFD\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFC\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFD-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFB\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFC-\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFD\u200D(?:\uD83E\uDD1D\u200D\uD83D\uDC68(?:\uD83C[\uDFFB\uDFFC\uDFFE\uDFFF])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\u200D(?:\u2764\uFE0F\u200D(?:\uD83D\uDC8B\u200D(?:\uD83D[\uDC68\uDC69])|\uD83D[\uDC68\uDC69])|\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD])|\uD83C\uDFFF\u200D(?:\uD83C[\uDF3E\uDF73\uDF93\uDFA4\uDFA8\uDFEB\uDFED]|\uD83D[\uDCBB\uDCBC\uDD27\uDD2C\uDE80\uDE92]|\uD83E[\uDDAF-\uDDB3\uDDBC\uDDBD]))|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67]))|(?:\uD83E\uDDD1\uD83C\uDFFD\u200D\uD83E\uDD1D\u200D\uD83E\uDDD1|\uD83D\uDC69\uD83C\uDFFE\u200D\uD83E\uDD1D\u200D\uD83D\uDC69)(?:\uD83C[\uDFFB-\uDFFD])|\uD83D\uDC69\u200D\uD83D\uDC66\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC69\u200D(?:\uD83D[\uDC66\uDC67])|(?:\uD83D\uDC41\uFE0F\u200D\uD83D\uDDE8|\uD83D\uDC69(?:\uD83C\uDFFF\u200D[\u2695\u2696\u2708]|\uD83C\uDFFE\u200D[\u2695\u2696\u2708]|\uD83C\uDFFC\u200D[\u2695\u2696\u2708]|\uD83C\uDFFB\u200D[\u2695\u2696\u2708]|\uD83C\uDFFD\u200D[\u2695\u2696\u2708]|\u200D[\u2695\u2696\u2708])|(?:(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)\uFE0F|\uD83D\uDC6F|\uD83E[\uDD3C\uDDDE\uDDDF])\u200D[\u2640\u2642]|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:(?:\uD83C[\uDFFB-\uDFFF])\u200D[\u2640\u2642]|\u200D[\u2640\u2642])|\uD83C\uDFF4\u200D\u2620)\uFE0F|\uD83D\uDC69\u200D\uD83D\uDC67\u200D(?:\uD83D[\uDC66\uDC67])|\uD83C\uDFF3\uFE0F\u200D\uD83C\uDF08|\uD83D\uDC15\u200D\uD83E\uDDBA|\uD83D\uDC69\u200D\uD83D\uDC66|\uD83D\uDC69\u200D\uD83D\uDC67|\uD83C\uDDFD\uD83C\uDDF0|\uD83C\uDDF4\uD83C\uDDF2|\uD83C\uDDF6\uD83C\uDDE6|[#\*0-9]\uFE0F\u20E3|\uD83C\uDDE7(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEF\uDDF1-\uDDF4\uDDF6-\uDDF9\uDDFB\uDDFC\uDDFE\uDDFF])|\uD83C\uDDF9(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDED\uDDEF-\uDDF4\uDDF7\uDDF9\uDDFB\uDDFC\uDDFF])|\uD83C\uDDEA(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDED\uDDF7-\uDDFA])|\uD83E\uDDD1(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF7(?:\uD83C[\uDDEA\uDDF4\uDDF8\uDDFA\uDDFC])|\uD83D\uDC69(?:\uD83C[\uDFFB-\uDFFF])|\uD83C\uDDF2(?:\uD83C[\uDDE6\uDDE8-\uDDED\uDDF0-\uDDFF])|\uD83C\uDDE6(?:\uD83C[\uDDE8-\uDDEC\uDDEE\uDDF1\uDDF2\uDDF4\uDDF6-\uDDFA\uDDFC\uDDFD\uDDFF])|\uD83C\uDDF0(?:\uD83C[\uDDEA\uDDEC-\uDDEE\uDDF2\uDDF3\uDDF5\uDDF7\uDDFC\uDDFE\uDDFF])|\uD83C\uDDED(?:\uD83C[\uDDF0\uDDF2\uDDF3\uDDF7\uDDF9\uDDFA])|\uD83C\uDDE9(?:\uD83C[\uDDEA\uDDEC\uDDEF\uDDF0\uDDF2\uDDF4\uDDFF])|\uD83C\uDDFE(?:\uD83C[\uDDEA\uDDF9])|\uD83C\uDDEC(?:\uD83C[\uDDE6\uDDE7\uDDE9-\uDDEE\uDDF1-\uDDF3\uDDF5-\uDDFA\uDDFC\uDDFE])|\uD83C\uDDF8(?:\uD83C[\uDDE6-\uDDEA\uDDEC-\uDDF4\uDDF7-\uDDF9\uDDFB\uDDFD-\uDDFF])|\uD83C\uDDEB(?:\uD83C[\uDDEE-\uDDF0\uDDF2\uDDF4\uDDF7])|\uD83C\uDDF5(?:\uD83C[\uDDE6\uDDEA-\uDDED\uDDF0-\uDDF3\uDDF7-\uDDF9\uDDFC\uDDFE])|\uD83C\uDDFB(?:\uD83C[\uDDE6\uDDE8\uDDEA\uDDEC\uDDEE\uDDF3\uDDFA])|\uD83C\uDDF3(?:\uD83C[\uDDE6\uDDE8\uDDEA-\uDDEC\uDDEE\uDDF1\uDDF4\uDDF5\uDDF7\uDDFA\uDDFF])|\uD83C\uDDE8(?:\uD83C[\uDDE6\uDDE8\uDDE9\uDDEB-\uDDEE\uDDF0-\uDDF5\uDDF7\uDDFA-\uDDFF])|\uD83C\uDDF1(?:\uD83C[\uDDE6-\uDDE8\uDDEE\uDDF0\uDDF7-\uDDFB\uDDFE])|\uD83C\uDDFF(?:\uD83C[\uDDE6\uDDF2\uDDFC])|\uD83C\uDDFC(?:\uD83C[\uDDEB\uDDF8])|\uD83C\uDDFA(?:\uD83C[\uDDE6\uDDEC\uDDF2\uDDF3\uDDF8\uDDFE\uDDFF])|\uD83C\uDDEE(?:\uD83C[\uDDE8-\uDDEA\uDDF1-\uDDF4\uDDF6-\uDDF9])|\uD83C\uDDEF(?:\uD83C[\uDDEA\uDDF2\uDDF4\uDDF5])|(?:\uD83C[\uDFC3\uDFC4\uDFCA]|\uD83D[\uDC6E\uDC71\uDC73\uDC77\uDC81\uDC82\uDC86\uDC87\uDE45-\uDE47\uDE4B\uDE4D\uDE4E\uDEA3\uDEB4-\uDEB6]|\uD83E[\uDD26\uDD37-\uDD39\uDD3D\uDD3E\uDDB8\uDDB9\uDDCD-\uDDCF\uDDD6-\uDDDD])(?:\uD83C[\uDFFB-\uDFFF])|(?:\u26F9|\uD83C[\uDFCB\uDFCC]|\uD83D\uDD75)(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u261D\u270A-\u270D]|\uD83C[\uDF85\uDFC2\uDFC7]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66\uDC67\uDC6B-\uDC6D\uDC70\uDC72\uDC74-\uDC76\uDC78\uDC7C\uDC83\uDC85\uDCAA\uDD74\uDD7A\uDD90\uDD95\uDD96\uDE4C\uDE4F\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1C\uDD1E\uDD1F\uDD30-\uDD36\uDDB5\uDDB6\uDDBB\uDDD2-\uDDD5])(?:\uD83C[\uDFFB-\uDFFF])|(?:[\u231A\u231B\u23E9-\u23EC\u23F0\u23F3\u25FD\u25FE\u2614\u2615\u2648-\u2653\u267F\u2693\u26A1\u26AA\u26AB\u26BD\u26BE\u26C4\u26C5\u26CE\u26D4\u26EA\u26F2\u26F3\u26F5\u26FA\u26FD\u2705\u270A\u270B\u2728\u274C\u274E\u2753-\u2755\u2757\u2795-\u2797\u27B0\u27BF\u2B1B\u2B1C\u2B50\u2B55]|\uD83C[\uDC04\uDCCF\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE1A\uDE2F\uDE32-\uDE36\uDE38-\uDE3A\uDE50\uDE51\uDF00-\uDF20\uDF2D-\uDF35\uDF37-\uDF7C\uDF7E-\uDF93\uDFA0-\uDFCA\uDFCF-\uDFD3\uDFE0-\uDFF0\uDFF4\uDFF8-\uDFFF]|\uD83D[\uDC00-\uDC3E\uDC40\uDC42-\uDCFC\uDCFF-\uDD3D\uDD4B-\uDD4E\uDD50-\uDD67\uDD7A\uDD95\uDD96\uDDA4\uDDFB-\uDE4F\uDE80-\uDEC5\uDECC\uDED0-\uDED2\uDED5\uDEEB\uDEEC\uDEF4-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])|(?:[#\*0-9\xA9\xAE\u203C\u2049\u2122\u2139\u2194-\u2199\u21A9\u21AA\u231A\u231B\u2328\u23CF\u23E9-\u23F3\u23F8-\u23FA\u24C2\u25AA\u25AB\u25B6\u25C0\u25FB-\u25FE\u2600-\u2604\u260E\u2611\u2614\u2615\u2618\u261D\u2620\u2622\u2623\u2626\u262A\u262E\u262F\u2638-\u263A\u2640\u2642\u2648-\u2653\u265F\u2660\u2663\u2665\u2666\u2668\u267B\u267E\u267F\u2692-\u2697\u2699\u269B\u269C\u26A0\u26A1\u26AA\u26AB\u26B0\u26B1\u26BD\u26BE\u26C4\u26C5\u26C8\u26CE\u26CF\u26D1\u26D3\u26D4\u26E9\u26EA\u26F0-\u26F5\u26F7-\u26FA\u26FD\u2702\u2705\u2708-\u270D\u270F\u2712\u2714\u2716\u271D\u2721\u2728\u2733\u2734\u2744\u2747\u274C\u274E\u2753-\u2755\u2757\u2763\u2764\u2795-\u2797\u27A1\u27B0\u27BF\u2934\u2935\u2B05-\u2B07\u2B1B\u2B1C\u2B50\u2B55\u3030\u303D\u3297\u3299]|\uD83C[\uDC04\uDCCF\uDD70\uDD71\uDD7E\uDD7F\uDD8E\uDD91-\uDD9A\uDDE6-\uDDFF\uDE01\uDE02\uDE1A\uDE2F\uDE32-\uDE3A\uDE50\uDE51\uDF00-\uDF21\uDF24-\uDF93\uDF96\uDF97\uDF99-\uDF9B\uDF9E-\uDFF0\uDFF3-\uDFF5\uDFF7-\uDFFF]|\uD83D[\uDC00-\uDCFD\uDCFF-\uDD3D\uDD49-\uDD4E\uDD50-\uDD67\uDD6F\uDD70\uDD73-\uDD7A\uDD87\uDD8A-\uDD8D\uDD90\uDD95\uDD96\uDDA4\uDDA5\uDDA8\uDDB1\uDDB2\uDDBC\uDDC2-\uDDC4\uDDD1-\uDDD3\uDDDC-\uDDDE\uDDE1\uDDE3\uDDE8\uDDEF\uDDF3\uDDFA-\uDE4F\uDE80-\uDEC5\uDECB-\uDED2\uDED5\uDEE0-\uDEE5\uDEE9\uDEEB\uDEEC\uDEF0\uDEF3-\uDEFA\uDFE0-\uDFEB]|\uD83E[\uDD0D-\uDD3A\uDD3C-\uDD45\uDD47-\uDD71\uDD73-\uDD76\uDD7A-\uDDA2\uDDA5-\uDDAA\uDDAE-\uDDCA\uDDCD-\uDDFF\uDE70-\uDE73\uDE78-\uDE7A\uDE80-\uDE82\uDE90-\uDE95])\uFE0F|(?:[\u261D\u26F9\u270A-\u270D]|\uD83C[\uDF85\uDFC2-\uDFC4\uDFC7\uDFCA-\uDFCC]|\uD83D[\uDC42\uDC43\uDC46-\uDC50\uDC66-\uDC78\uDC7C\uDC81-\uDC83\uDC85-\uDC87\uDC8F\uDC91\uDCAA\uDD74\uDD75\uDD7A\uDD90\uDD95\uDD96\uDE45-\uDE47\uDE4B-\uDE4F\uDEA3\uDEB4-\uDEB6\uDEC0\uDECC]|\uD83E[\uDD0F\uDD18-\uDD1F\uDD26\uDD30-\uDD39\uDD3C-\uDD3E\uDDB5\uDDB6\uDDB8\uDDB9\uDDBB\uDDCD-\uDDCF\uDDD1-\uDDDD])/g;
      };
    }
  });

  // node_modules/string-width/index.js
  var require_string_width = __commonJS({
    "node_modules/string-width/index.js"(exports, module) {
      "use strict";
      var stripAnsi = require_strip_ansi();
      var isFullwidthCodePoint = require_is_fullwidth_code_point();
      var emojiRegex = require_emoji_regex();
      var stringWidth = (string) => {
        if (typeof string !== "string" || string.length === 0) {
          return 0;
        }
        string = stripAnsi(string);
        if (string.length === 0) {
          return 0;
        }
        string = string.replace(emojiRegex(), "  ");
        let width = 0;
        for (let i = 0; i < string.length; i++) {
          const code = string.codePointAt(i);
          if (code <= 31 || code >= 127 && code <= 159) {
            continue;
          }
          if (code >= 768 && code <= 879) {
            continue;
          }
          if (code > 65535) {
            i++;
          }
          width += isFullwidthCodePoint(code) ? 2 : 1;
        }
        return width;
      };
      module.exports = stringWidth;
      module.exports.default = stringWidth;
    }
  });

  // node_modules/astral-regex/index.js
  var require_astral_regex = __commonJS({
    "node_modules/astral-regex/index.js"(exports, module) {
      "use strict";
      var regex2 = "[\uD800-\uDBFF][\uDC00-\uDFFF]";
      var astralRegex = (options) => options && options.exact ? new RegExp(`^${regex2}$`) : new RegExp(regex2, "g");
      module.exports = astralRegex;
    }
  });

  // node_modules/color-name/index.js
  var require_color_name = __commonJS({
    "node_modules/color-name/index.js"(exports, module) {
      "use strict";
      module.exports = {
        "aliceblue": [240, 248, 255],
        "antiquewhite": [250, 235, 215],
        "aqua": [0, 255, 255],
        "aquamarine": [127, 255, 212],
        "azure": [240, 255, 255],
        "beige": [245, 245, 220],
        "bisque": [255, 228, 196],
        "black": [0, 0, 0],
        "blanchedalmond": [255, 235, 205],
        "blue": [0, 0, 255],
        "blueviolet": [138, 43, 226],
        "brown": [165, 42, 42],
        "burlywood": [222, 184, 135],
        "cadetblue": [95, 158, 160],
        "chartreuse": [127, 255, 0],
        "chocolate": [210, 105, 30],
        "coral": [255, 127, 80],
        "cornflowerblue": [100, 149, 237],
        "cornsilk": [255, 248, 220],
        "crimson": [220, 20, 60],
        "cyan": [0, 255, 255],
        "darkblue": [0, 0, 139],
        "darkcyan": [0, 139, 139],
        "darkgoldenrod": [184, 134, 11],
        "darkgray": [169, 169, 169],
        "darkgreen": [0, 100, 0],
        "darkgrey": [169, 169, 169],
        "darkkhaki": [189, 183, 107],
        "darkmagenta": [139, 0, 139],
        "darkolivegreen": [85, 107, 47],
        "darkorange": [255, 140, 0],
        "darkorchid": [153, 50, 204],
        "darkred": [139, 0, 0],
        "darksalmon": [233, 150, 122],
        "darkseagreen": [143, 188, 143],
        "darkslateblue": [72, 61, 139],
        "darkslategray": [47, 79, 79],
        "darkslategrey": [47, 79, 79],
        "darkturquoise": [0, 206, 209],
        "darkviolet": [148, 0, 211],
        "deeppink": [255, 20, 147],
        "deepskyblue": [0, 191, 255],
        "dimgray": [105, 105, 105],
        "dimgrey": [105, 105, 105],
        "dodgerblue": [30, 144, 255],
        "firebrick": [178, 34, 34],
        "floralwhite": [255, 250, 240],
        "forestgreen": [34, 139, 34],
        "fuchsia": [255, 0, 255],
        "gainsboro": [220, 220, 220],
        "ghostwhite": [248, 248, 255],
        "gold": [255, 215, 0],
        "goldenrod": [218, 165, 32],
        "gray": [128, 128, 128],
        "green": [0, 128, 0],
        "greenyellow": [173, 255, 47],
        "grey": [128, 128, 128],
        "honeydew": [240, 255, 240],
        "hotpink": [255, 105, 180],
        "indianred": [205, 92, 92],
        "indigo": [75, 0, 130],
        "ivory": [255, 255, 240],
        "khaki": [240, 230, 140],
        "lavender": [230, 230, 250],
        "lavenderblush": [255, 240, 245],
        "lawngreen": [124, 252, 0],
        "lemonchiffon": [255, 250, 205],
        "lightblue": [173, 216, 230],
        "lightcoral": [240, 128, 128],
        "lightcyan": [224, 255, 255],
        "lightgoldenrodyellow": [250, 250, 210],
        "lightgray": [211, 211, 211],
        "lightgreen": [144, 238, 144],
        "lightgrey": [211, 211, 211],
        "lightpink": [255, 182, 193],
        "lightsalmon": [255, 160, 122],
        "lightseagreen": [32, 178, 170],
        "lightskyblue": [135, 206, 250],
        "lightslategray": [119, 136, 153],
        "lightslategrey": [119, 136, 153],
        "lightsteelblue": [176, 196, 222],
        "lightyellow": [255, 255, 224],
        "lime": [0, 255, 0],
        "limegreen": [50, 205, 50],
        "linen": [250, 240, 230],
        "magenta": [255, 0, 255],
        "maroon": [128, 0, 0],
        "mediumaquamarine": [102, 205, 170],
        "mediumblue": [0, 0, 205],
        "mediumorchid": [186, 85, 211],
        "mediumpurple": [147, 112, 219],
        "mediumseagreen": [60, 179, 113],
        "mediumslateblue": [123, 104, 238],
        "mediumspringgreen": [0, 250, 154],
        "mediumturquoise": [72, 209, 204],
        "mediumvioletred": [199, 21, 133],
        "midnightblue": [25, 25, 112],
        "mintcream": [245, 255, 250],
        "mistyrose": [255, 228, 225],
        "moccasin": [255, 228, 181],
        "navajowhite": [255, 222, 173],
        "navy": [0, 0, 128],
        "oldlace": [253, 245, 230],
        "olive": [128, 128, 0],
        "olivedrab": [107, 142, 35],
        "orange": [255, 165, 0],
        "orangered": [255, 69, 0],
        "orchid": [218, 112, 214],
        "palegoldenrod": [238, 232, 170],
        "palegreen": [152, 251, 152],
        "paleturquoise": [175, 238, 238],
        "palevioletred": [219, 112, 147],
        "papayawhip": [255, 239, 213],
        "peachpuff": [255, 218, 185],
        "peru": [205, 133, 63],
        "pink": [255, 192, 203],
        "plum": [221, 160, 221],
        "powderblue": [176, 224, 230],
        "purple": [128, 0, 128],
        "rebeccapurple": [102, 51, 153],
        "red": [255, 0, 0],
        "rosybrown": [188, 143, 143],
        "royalblue": [65, 105, 225],
        "saddlebrown": [139, 69, 19],
        "salmon": [250, 128, 114],
        "sandybrown": [244, 164, 96],
        "seagreen": [46, 139, 87],
        "seashell": [255, 245, 238],
        "sienna": [160, 82, 45],
        "silver": [192, 192, 192],
        "skyblue": [135, 206, 235],
        "slateblue": [106, 90, 205],
        "slategray": [112, 128, 144],
        "slategrey": [112, 128, 144],
        "snow": [255, 250, 250],
        "springgreen": [0, 255, 127],
        "steelblue": [70, 130, 180],
        "tan": [210, 180, 140],
        "teal": [0, 128, 128],
        "thistle": [216, 191, 216],
        "tomato": [255, 99, 71],
        "turquoise": [64, 224, 208],
        "violet": [238, 130, 238],
        "wheat": [245, 222, 179],
        "white": [255, 255, 255],
        "whitesmoke": [245, 245, 245],
        "yellow": [255, 255, 0],
        "yellowgreen": [154, 205, 50]
      };
    }
  });

  // node_modules/color-convert/conversions.js
  var require_conversions = __commonJS({
    "node_modules/color-convert/conversions.js"(exports, module) {
      var cssKeywords = require_color_name();
      var reverseKeywords = {};
      for (const key of Object.keys(cssKeywords)) {
        reverseKeywords[cssKeywords[key]] = key;
      }
      var convert = {
        rgb: { channels: 3, labels: "rgb" },
        hsl: { channels: 3, labels: "hsl" },
        hsv: { channels: 3, labels: "hsv" },
        hwb: { channels: 3, labels: "hwb" },
        cmyk: { channels: 4, labels: "cmyk" },
        xyz: { channels: 3, labels: "xyz" },
        lab: { channels: 3, labels: "lab" },
        lch: { channels: 3, labels: "lch" },
        hex: { channels: 1, labels: ["hex"] },
        keyword: { channels: 1, labels: ["keyword"] },
        ansi16: { channels: 1, labels: ["ansi16"] },
        ansi256: { channels: 1, labels: ["ansi256"] },
        hcg: { channels: 3, labels: ["h", "c", "g"] },
        apple: { channels: 3, labels: ["r16", "g16", "b16"] },
        gray: { channels: 1, labels: ["gray"] }
      };
      module.exports = convert;
      for (const model of Object.keys(convert)) {
        if (!("channels" in convert[model])) {
          throw new Error("missing channels property: " + model);
        }
        if (!("labels" in convert[model])) {
          throw new Error("missing channel labels property: " + model);
        }
        if (convert[model].labels.length !== convert[model].channels) {
          throw new Error("channel and label counts mismatch: " + model);
        }
        const { channels, labels } = convert[model];
        delete convert[model].channels;
        delete convert[model].labels;
        Object.defineProperty(convert[model], "channels", { value: channels });
        Object.defineProperty(convert[model], "labels", { value: labels });
      }
      convert.rgb.hsl = function(rgb) {
        const r = rgb[0] / 255;
        const g = rgb[1] / 255;
        const b = rgb[2] / 255;
        const min4 = Math.min(r, g, b);
        const max4 = Math.max(r, g, b);
        const delta = max4 - min4;
        let h;
        let s;
        if (max4 === min4) {
          h = 0;
        } else if (r === max4) {
          h = (g - b) / delta;
        } else if (g === max4) {
          h = 2 + (b - r) / delta;
        } else if (b === max4) {
          h = 4 + (r - g) / delta;
        }
        h = Math.min(h * 60, 360);
        if (h < 0) {
          h += 360;
        }
        const l = (min4 + max4) / 2;
        if (max4 === min4) {
          s = 0;
        } else if (l <= 0.5) {
          s = delta / (max4 + min4);
        } else {
          s = delta / (2 - max4 - min4);
        }
        return [h, s * 100, l * 100];
      };
      convert.rgb.hsv = function(rgb) {
        let rdif;
        let gdif;
        let bdif;
        let h;
        let s;
        const r = rgb[0] / 255;
        const g = rgb[1] / 255;
        const b = rgb[2] / 255;
        const v = Math.max(r, g, b);
        const diff = v - Math.min(r, g, b);
        const diffc = function(c) {
          return (v - c) / 6 / diff + 1 / 2;
        };
        if (diff === 0) {
          h = 0;
          s = 0;
        } else {
          s = diff / v;
          rdif = diffc(r);
          gdif = diffc(g);
          bdif = diffc(b);
          if (r === v) {
            h = bdif - gdif;
          } else if (g === v) {
            h = 1 / 3 + rdif - bdif;
          } else if (b === v) {
            h = 2 / 3 + gdif - rdif;
          }
          if (h < 0) {
            h += 1;
          } else if (h > 1) {
            h -= 1;
          }
        }
        return [
          h * 360,
          s * 100,
          v * 100
        ];
      };
      convert.rgb.hwb = function(rgb) {
        const r = rgb[0];
        const g = rgb[1];
        let b = rgb[2];
        const h = convert.rgb.hsl(rgb)[0];
        const w = 1 / 255 * Math.min(r, Math.min(g, b));
        b = 1 - 1 / 255 * Math.max(r, Math.max(g, b));
        return [h, w * 100, b * 100];
      };
      convert.rgb.cmyk = function(rgb) {
        const r = rgb[0] / 255;
        const g = rgb[1] / 255;
        const b = rgb[2] / 255;
        const k = Math.min(1 - r, 1 - g, 1 - b);
        const c = (1 - r - k) / (1 - k) || 0;
        const m = (1 - g - k) / (1 - k) || 0;
        const y = (1 - b - k) / (1 - k) || 0;
        return [c * 100, m * 100, y * 100, k * 100];
      };
      function comparativeDistance(x, y) {
        return (x[0] - y[0]) ** 2 + (x[1] - y[1]) ** 2 + (x[2] - y[2]) ** 2;
      }
      convert.rgb.keyword = function(rgb) {
        const reversed = reverseKeywords[rgb];
        if (reversed) {
          return reversed;
        }
        let currentClosestDistance = Infinity;
        let currentClosestKeyword;
        for (const keyword of Object.keys(cssKeywords)) {
          const value = cssKeywords[keyword];
          const distance = comparativeDistance(rgb, value);
          if (distance < currentClosestDistance) {
            currentClosestDistance = distance;
            currentClosestKeyword = keyword;
          }
        }
        return currentClosestKeyword;
      };
      convert.keyword.rgb = function(keyword) {
        return cssKeywords[keyword];
      };
      convert.rgb.xyz = function(rgb) {
        let r = rgb[0] / 255;
        let g = rgb[1] / 255;
        let b = rgb[2] / 255;
        r = r > 0.04045 ? ((r + 0.055) / 1.055) ** 2.4 : r / 12.92;
        g = g > 0.04045 ? ((g + 0.055) / 1.055) ** 2.4 : g / 12.92;
        b = b > 0.04045 ? ((b + 0.055) / 1.055) ** 2.4 : b / 12.92;
        const x = r * 0.4124 + g * 0.3576 + b * 0.1805;
        const y = r * 0.2126 + g * 0.7152 + b * 0.0722;
        const z = r * 0.0193 + g * 0.1192 + b * 0.9505;
        return [x * 100, y * 100, z * 100];
      };
      convert.rgb.lab = function(rgb) {
        const xyz = convert.rgb.xyz(rgb);
        let x = xyz[0];
        let y = xyz[1];
        let z = xyz[2];
        x /= 95.047;
        y /= 100;
        z /= 108.883;
        x = x > 8856e-6 ? x ** (1 / 3) : 7.787 * x + 16 / 116;
        y = y > 8856e-6 ? y ** (1 / 3) : 7.787 * y + 16 / 116;
        z = z > 8856e-6 ? z ** (1 / 3) : 7.787 * z + 16 / 116;
        const l = 116 * y - 16;
        const a = 500 * (x - y);
        const b = 200 * (y - z);
        return [l, a, b];
      };
      convert.hsl.rgb = function(hsl) {
        const h = hsl[0] / 360;
        const s = hsl[1] / 100;
        const l = hsl[2] / 100;
        let t2;
        let t3;
        let val;
        if (s === 0) {
          val = l * 255;
          return [val, val, val];
        }
        if (l < 0.5) {
          t2 = l * (1 + s);
        } else {
          t2 = l + s - l * s;
        }
        const t1 = 2 * l - t2;
        const rgb = [0, 0, 0];
        for (let i = 0; i < 3; i++) {
          t3 = h + 1 / 3 * -(i - 1);
          if (t3 < 0) {
            t3++;
          }
          if (t3 > 1) {
            t3--;
          }
          if (6 * t3 < 1) {
            val = t1 + (t2 - t1) * 6 * t3;
          } else if (2 * t3 < 1) {
            val = t2;
          } else if (3 * t3 < 2) {
            val = t1 + (t2 - t1) * (2 / 3 - t3) * 6;
          } else {
            val = t1;
          }
          rgb[i] = val * 255;
        }
        return rgb;
      };
      convert.hsl.hsv = function(hsl) {
        const h = hsl[0];
        let s = hsl[1] / 100;
        let l = hsl[2] / 100;
        let smin = s;
        const lmin = Math.max(l, 0.01);
        l *= 2;
        s *= l <= 1 ? l : 2 - l;
        smin *= lmin <= 1 ? lmin : 2 - lmin;
        const v = (l + s) / 2;
        const sv = l === 0 ? 2 * smin / (lmin + smin) : 2 * s / (l + s);
        return [h, sv * 100, v * 100];
      };
      convert.hsv.rgb = function(hsv) {
        const h = hsv[0] / 60;
        const s = hsv[1] / 100;
        let v = hsv[2] / 100;
        const hi = Math.floor(h) % 6;
        const f = h - Math.floor(h);
        const p = 255 * v * (1 - s);
        const q = 255 * v * (1 - s * f);
        const t = 255 * v * (1 - s * (1 - f));
        v *= 255;
        switch (hi) {
          case 0:
            return [v, t, p];
          case 1:
            return [q, v, p];
          case 2:
            return [p, v, t];
          case 3:
            return [p, q, v];
          case 4:
            return [t, p, v];
          case 5:
            return [v, p, q];
        }
      };
      convert.hsv.hsl = function(hsv) {
        const h = hsv[0];
        const s = hsv[1] / 100;
        const v = hsv[2] / 100;
        const vmin = Math.max(v, 0.01);
        let sl;
        let l;
        l = (2 - s) * v;
        const lmin = (2 - s) * vmin;
        sl = s * vmin;
        sl /= lmin <= 1 ? lmin : 2 - lmin;
        sl = sl || 0;
        l /= 2;
        return [h, sl * 100, l * 100];
      };
      convert.hwb.rgb = function(hwb) {
        const h = hwb[0] / 360;
        let wh = hwb[1] / 100;
        let bl = hwb[2] / 100;
        const ratio = wh + bl;
        let f;
        if (ratio > 1) {
          wh /= ratio;
          bl /= ratio;
        }
        const i = Math.floor(6 * h);
        const v = 1 - bl;
        f = 6 * h - i;
        if ((i & 1) !== 0) {
          f = 1 - f;
        }
        const n = wh + f * (v - wh);
        let r;
        let g;
        let b;
        switch (i) {
          default:
          case 6:
          case 0:
            r = v;
            g = n;
            b = wh;
            break;
          case 1:
            r = n;
            g = v;
            b = wh;
            break;
          case 2:
            r = wh;
            g = v;
            b = n;
            break;
          case 3:
            r = wh;
            g = n;
            b = v;
            break;
          case 4:
            r = n;
            g = wh;
            b = v;
            break;
          case 5:
            r = v;
            g = wh;
            b = n;
            break;
        }
        return [r * 255, g * 255, b * 255];
      };
      convert.cmyk.rgb = function(cmyk) {
        const c = cmyk[0] / 100;
        const m = cmyk[1] / 100;
        const y = cmyk[2] / 100;
        const k = cmyk[3] / 100;
        const r = 1 - Math.min(1, c * (1 - k) + k);
        const g = 1 - Math.min(1, m * (1 - k) + k);
        const b = 1 - Math.min(1, y * (1 - k) + k);
        return [r * 255, g * 255, b * 255];
      };
      convert.xyz.rgb = function(xyz) {
        const x = xyz[0] / 100;
        const y = xyz[1] / 100;
        const z = xyz[2] / 100;
        let r;
        let g;
        let b;
        r = x * 3.2406 + y * -1.5372 + z * -0.4986;
        g = x * -0.9689 + y * 1.8758 + z * 0.0415;
        b = x * 0.0557 + y * -0.204 + z * 1.057;
        r = r > 31308e-7 ? 1.055 * r ** (1 / 2.4) - 0.055 : r * 12.92;
        g = g > 31308e-7 ? 1.055 * g ** (1 / 2.4) - 0.055 : g * 12.92;
        b = b > 31308e-7 ? 1.055 * b ** (1 / 2.4) - 0.055 : b * 12.92;
        r = Math.min(Math.max(0, r), 1);
        g = Math.min(Math.max(0, g), 1);
        b = Math.min(Math.max(0, b), 1);
        return [r * 255, g * 255, b * 255];
      };
      convert.xyz.lab = function(xyz) {
        let x = xyz[0];
        let y = xyz[1];
        let z = xyz[2];
        x /= 95.047;
        y /= 100;
        z /= 108.883;
        x = x > 8856e-6 ? x ** (1 / 3) : 7.787 * x + 16 / 116;
        y = y > 8856e-6 ? y ** (1 / 3) : 7.787 * y + 16 / 116;
        z = z > 8856e-6 ? z ** (1 / 3) : 7.787 * z + 16 / 116;
        const l = 116 * y - 16;
        const a = 500 * (x - y);
        const b = 200 * (y - z);
        return [l, a, b];
      };
      convert.lab.xyz = function(lab) {
        const l = lab[0];
        const a = lab[1];
        const b = lab[2];
        let x;
        let y;
        let z;
        y = (l + 16) / 116;
        x = a / 500 + y;
        z = y - b / 200;
        const y2 = y ** 3;
        const x2 = x ** 3;
        const z2 = z ** 3;
        y = y2 > 8856e-6 ? y2 : (y - 16 / 116) / 7.787;
        x = x2 > 8856e-6 ? x2 : (x - 16 / 116) / 7.787;
        z = z2 > 8856e-6 ? z2 : (z - 16 / 116) / 7.787;
        x *= 95.047;
        y *= 100;
        z *= 108.883;
        return [x, y, z];
      };
      convert.lab.lch = function(lab) {
        const l = lab[0];
        const a = lab[1];
        const b = lab[2];
        let h;
        const hr = Math.atan2(b, a);
        h = hr * 360 / 2 / Math.PI;
        if (h < 0) {
          h += 360;
        }
        const c = Math.sqrt(a * a + b * b);
        return [l, c, h];
      };
      convert.lch.lab = function(lch) {
        const l = lch[0];
        const c = lch[1];
        const h = lch[2];
        const hr = h / 360 * 2 * Math.PI;
        const a = c * Math.cos(hr);
        const b = c * Math.sin(hr);
        return [l, a, b];
      };
      convert.rgb.ansi16 = function(args, saturation = null) {
        const [r, g, b] = args;
        let value = saturation === null ? convert.rgb.hsv(args)[2] : saturation;
        value = Math.round(value / 50);
        if (value === 0) {
          return 30;
        }
        let ansi = 30 + (Math.round(b / 255) << 2 | Math.round(g / 255) << 1 | Math.round(r / 255));
        if (value === 2) {
          ansi += 60;
        }
        return ansi;
      };
      convert.hsv.ansi16 = function(args) {
        return convert.rgb.ansi16(convert.hsv.rgb(args), args[2]);
      };
      convert.rgb.ansi256 = function(args) {
        const r = args[0];
        const g = args[1];
        const b = args[2];
        if (r === g && g === b) {
          if (r < 8) {
            return 16;
          }
          if (r > 248) {
            return 231;
          }
          return Math.round((r - 8) / 247 * 24) + 232;
        }
        const ansi = 16 + 36 * Math.round(r / 255 * 5) + 6 * Math.round(g / 255 * 5) + Math.round(b / 255 * 5);
        return ansi;
      };
      convert.ansi16.rgb = function(args) {
        let color = args % 10;
        if (color === 0 || color === 7) {
          if (args > 50) {
            color += 3.5;
          }
          color = color / 10.5 * 255;
          return [color, color, color];
        }
        const mult = (~~(args > 50) + 1) * 0.5;
        const r = (color & 1) * mult * 255;
        const g = (color >> 1 & 1) * mult * 255;
        const b = (color >> 2 & 1) * mult * 255;
        return [r, g, b];
      };
      convert.ansi256.rgb = function(args) {
        if (args >= 232) {
          const c = (args - 232) * 10 + 8;
          return [c, c, c];
        }
        args -= 16;
        let rem2;
        const r = Math.floor(args / 36) / 5 * 255;
        const g = Math.floor((rem2 = args % 36) / 6) / 5 * 255;
        const b = rem2 % 6 / 5 * 255;
        return [r, g, b];
      };
      convert.rgb.hex = function(args) {
        const integer = ((Math.round(args[0]) & 255) << 16) + ((Math.round(args[1]) & 255) << 8) + (Math.round(args[2]) & 255);
        const string = integer.toString(16).toUpperCase();
        return "000000".substring(string.length) + string;
      };
      convert.hex.rgb = function(args) {
        const match = args.toString(16).match(/[a-f0-9]{6}|[a-f0-9]{3}/i);
        if (!match) {
          return [0, 0, 0];
        }
        let colorString = match[0];
        if (match[0].length === 3) {
          colorString = colorString.split("").map((char2) => {
            return char2 + char2;
          }).join("");
        }
        const integer = parseInt(colorString, 16);
        const r = integer >> 16 & 255;
        const g = integer >> 8 & 255;
        const b = integer & 255;
        return [r, g, b];
      };
      convert.rgb.hcg = function(rgb) {
        const r = rgb[0] / 255;
        const g = rgb[1] / 255;
        const b = rgb[2] / 255;
        const max4 = Math.max(Math.max(r, g), b);
        const min4 = Math.min(Math.min(r, g), b);
        const chroma = max4 - min4;
        let grayscale;
        let hue;
        if (chroma < 1) {
          grayscale = min4 / (1 - chroma);
        } else {
          grayscale = 0;
        }
        if (chroma <= 0) {
          hue = 0;
        } else if (max4 === r) {
          hue = (g - b) / chroma % 6;
        } else if (max4 === g) {
          hue = 2 + (b - r) / chroma;
        } else {
          hue = 4 + (r - g) / chroma;
        }
        hue /= 6;
        hue %= 1;
        return [hue * 360, chroma * 100, grayscale * 100];
      };
      convert.hsl.hcg = function(hsl) {
        const s = hsl[1] / 100;
        const l = hsl[2] / 100;
        const c = l < 0.5 ? 2 * s * l : 2 * s * (1 - l);
        let f = 0;
        if (c < 1) {
          f = (l - 0.5 * c) / (1 - c);
        }
        return [hsl[0], c * 100, f * 100];
      };
      convert.hsv.hcg = function(hsv) {
        const s = hsv[1] / 100;
        const v = hsv[2] / 100;
        const c = s * v;
        let f = 0;
        if (c < 1) {
          f = (v - c) / (1 - c);
        }
        return [hsv[0], c * 100, f * 100];
      };
      convert.hcg.rgb = function(hcg) {
        const h = hcg[0] / 360;
        const c = hcg[1] / 100;
        const g = hcg[2] / 100;
        if (c === 0) {
          return [g * 255, g * 255, g * 255];
        }
        const pure7 = [0, 0, 0];
        const hi = h % 1 * 6;
        const v = hi % 1;
        const w = 1 - v;
        let mg = 0;
        switch (Math.floor(hi)) {
          case 0:
            pure7[0] = 1;
            pure7[1] = v;
            pure7[2] = 0;
            break;
          case 1:
            pure7[0] = w;
            pure7[1] = 1;
            pure7[2] = 0;
            break;
          case 2:
            pure7[0] = 0;
            pure7[1] = 1;
            pure7[2] = v;
            break;
          case 3:
            pure7[0] = 0;
            pure7[1] = w;
            pure7[2] = 1;
            break;
          case 4:
            pure7[0] = v;
            pure7[1] = 0;
            pure7[2] = 1;
            break;
          default:
            pure7[0] = 1;
            pure7[1] = 0;
            pure7[2] = w;
        }
        mg = (1 - c) * g;
        return [
          (c * pure7[0] + mg) * 255,
          (c * pure7[1] + mg) * 255,
          (c * pure7[2] + mg) * 255
        ];
      };
      convert.hcg.hsv = function(hcg) {
        const c = hcg[1] / 100;
        const g = hcg[2] / 100;
        const v = c + g * (1 - c);
        let f = 0;
        if (v > 0) {
          f = c / v;
        }
        return [hcg[0], f * 100, v * 100];
      };
      convert.hcg.hsl = function(hcg) {
        const c = hcg[1] / 100;
        const g = hcg[2] / 100;
        const l = g * (1 - c) + 0.5 * c;
        let s = 0;
        if (l > 0 && l < 0.5) {
          s = c / (2 * l);
        } else if (l >= 0.5 && l < 1) {
          s = c / (2 * (1 - l));
        }
        return [hcg[0], s * 100, l * 100];
      };
      convert.hcg.hwb = function(hcg) {
        const c = hcg[1] / 100;
        const g = hcg[2] / 100;
        const v = c + g * (1 - c);
        return [hcg[0], (v - c) * 100, (1 - v) * 100];
      };
      convert.hwb.hcg = function(hwb) {
        const w = hwb[1] / 100;
        const b = hwb[2] / 100;
        const v = 1 - b;
        const c = v - w;
        let g = 0;
        if (c < 1) {
          g = (v - c) / (1 - c);
        }
        return [hwb[0], c * 100, g * 100];
      };
      convert.apple.rgb = function(apple) {
        return [apple[0] / 65535 * 255, apple[1] / 65535 * 255, apple[2] / 65535 * 255];
      };
      convert.rgb.apple = function(rgb) {
        return [rgb[0] / 255 * 65535, rgb[1] / 255 * 65535, rgb[2] / 255 * 65535];
      };
      convert.gray.rgb = function(args) {
        return [args[0] / 100 * 255, args[0] / 100 * 255, args[0] / 100 * 255];
      };
      convert.gray.hsl = function(args) {
        return [0, 0, args[0]];
      };
      convert.gray.hsv = convert.gray.hsl;
      convert.gray.hwb = function(gray) {
        return [0, 100, gray[0]];
      };
      convert.gray.cmyk = function(gray) {
        return [0, 0, 0, gray[0]];
      };
      convert.gray.lab = function(gray) {
        return [gray[0], 0, 0];
      };
      convert.gray.hex = function(gray) {
        const val = Math.round(gray[0] / 100 * 255) & 255;
        const integer = (val << 16) + (val << 8) + val;
        const string = integer.toString(16).toUpperCase();
        return "000000".substring(string.length) + string;
      };
      convert.rgb.gray = function(rgb) {
        const val = (rgb[0] + rgb[1] + rgb[2]) / 3;
        return [val / 255 * 100];
      };
    }
  });

  // node_modules/color-convert/route.js
  var require_route = __commonJS({
    "node_modules/color-convert/route.js"(exports, module) {
      var conversions = require_conversions();
      function buildGraph() {
        const graph = {};
        const models = Object.keys(conversions);
        for (let len = models.length, i = 0; i < len; i++) {
          graph[models[i]] = {
            // http://jsperf.com/1-vs-infinity
            // micro-opt, but this is simple.
            distance: -1,
            parent: null
          };
        }
        return graph;
      }
      function deriveBFS(fromModel) {
        const graph = buildGraph();
        const queue = [fromModel];
        graph[fromModel].distance = 0;
        while (queue.length) {
          const current = queue.pop();
          const adjacents = Object.keys(conversions[current]);
          for (let len = adjacents.length, i = 0; i < len; i++) {
            const adjacent = adjacents[i];
            const node = graph[adjacent];
            if (node.distance === -1) {
              node.distance = graph[current].distance + 1;
              node.parent = current;
              queue.unshift(adjacent);
            }
          }
        }
        return graph;
      }
      function link(from3, to2) {
        return function(args) {
          return to2(from3(args));
        };
      }
      function wrapConversion(toModel, graph) {
        const path = [graph[toModel].parent, toModel];
        let fn = conversions[graph[toModel].parent][toModel];
        let cur = graph[toModel].parent;
        while (graph[cur].parent) {
          path.unshift(graph[cur].parent);
          fn = link(conversions[graph[cur].parent][cur], fn);
          cur = graph[cur].parent;
        }
        fn.conversion = path;
        return fn;
      }
      module.exports = function(fromModel) {
        const graph = deriveBFS(fromModel);
        const conversion = {};
        const models = Object.keys(graph);
        for (let len = models.length, i = 0; i < len; i++) {
          const toModel = models[i];
          const node = graph[toModel];
          if (node.parent === null) {
            continue;
          }
          conversion[toModel] = wrapConversion(toModel, graph);
        }
        return conversion;
      };
    }
  });

  // node_modules/color-convert/index.js
  var require_color_convert = __commonJS({
    "node_modules/color-convert/index.js"(exports, module) {
      var conversions = require_conversions();
      var route = require_route();
      var convert = {};
      var models = Object.keys(conversions);
      function wrapRaw(fn) {
        const wrappedFn = function(...args) {
          const arg0 = args[0];
          if (arg0 === void 0 || arg0 === null) {
            return arg0;
          }
          if (arg0.length > 1) {
            args = arg0;
          }
          return fn(args);
        };
        if ("conversion" in fn) {
          wrappedFn.conversion = fn.conversion;
        }
        return wrappedFn;
      }
      function wrapRounded(fn) {
        const wrappedFn = function(...args) {
          const arg0 = args[0];
          if (arg0 === void 0 || arg0 === null) {
            return arg0;
          }
          if (arg0.length > 1) {
            args = arg0;
          }
          const result = fn(args);
          if (typeof result === "object") {
            for (let len = result.length, i = 0; i < len; i++) {
              result[i] = Math.round(result[i]);
            }
          }
          return result;
        };
        if ("conversion" in fn) {
          wrappedFn.conversion = fn.conversion;
        }
        return wrappedFn;
      }
      models.forEach((fromModel) => {
        convert[fromModel] = {};
        Object.defineProperty(convert[fromModel], "channels", { value: conversions[fromModel].channels });
        Object.defineProperty(convert[fromModel], "labels", { value: conversions[fromModel].labels });
        const routes = route(fromModel);
        const routeModels = Object.keys(routes);
        routeModels.forEach((toModel) => {
          const fn = routes[toModel];
          convert[fromModel][toModel] = wrapRounded(fn);
          convert[fromModel][toModel].raw = wrapRaw(fn);
        });
      });
      module.exports = convert;
    }
  });

  // node_modules/ansi-styles/index.js
  var require_ansi_styles = __commonJS({
    "node_modules/ansi-styles/index.js"(exports, module) {
      "use strict";
      var wrapAnsi16 = (fn, offset) => (...args) => {
        const code = fn(...args);
        return `\x1B[${code + offset}m`;
      };
      var wrapAnsi256 = (fn, offset) => (...args) => {
        const code = fn(...args);
        return `\x1B[${38 + offset};5;${code}m`;
      };
      var wrapAnsi16m = (fn, offset) => (...args) => {
        const rgb = fn(...args);
        return `\x1B[${38 + offset};2;${rgb[0]};${rgb[1]};${rgb[2]}m`;
      };
      var ansi2ansi = (n) => n;
      var rgb2rgb = (r, g, b) => [r, g, b];
      var setLazyProperty = (object, property, get) => {
        Object.defineProperty(object, property, {
          get: () => {
            const value = get();
            Object.defineProperty(object, property, {
              value,
              enumerable: true,
              configurable: true
            });
            return value;
          },
          enumerable: true,
          configurable: true
        });
      };
      var colorConvert;
      var makeDynamicStyles = (wrap2, targetSpace, identity8, isBackground) => {
        if (colorConvert === void 0) {
          colorConvert = require_color_convert();
        }
        const offset = isBackground ? 10 : 0;
        const styles = {};
        for (const [sourceSpace, suite] of Object.entries(colorConvert)) {
          const name2 = sourceSpace === "ansi16" ? "ansi" : sourceSpace;
          if (sourceSpace === targetSpace) {
            styles[name2] = wrap2(identity8, offset);
          } else if (typeof suite === "object") {
            styles[name2] = wrap2(suite[targetSpace], offset);
          }
        }
        return styles;
      };
      function assembleStyles() {
        const codes = /* @__PURE__ */ new Map();
        const styles = {
          modifier: {
            reset: [0, 0],
            // 21 isn't widely supported and 22 does the same thing
            bold: [1, 22],
            dim: [2, 22],
            italic: [3, 23],
            underline: [4, 24],
            inverse: [7, 27],
            hidden: [8, 28],
            strikethrough: [9, 29]
          },
          color: {
            black: [30, 39],
            red: [31, 39],
            green: [32, 39],
            yellow: [33, 39],
            blue: [34, 39],
            magenta: [35, 39],
            cyan: [36, 39],
            white: [37, 39],
            // Bright color
            blackBright: [90, 39],
            redBright: [91, 39],
            greenBright: [92, 39],
            yellowBright: [93, 39],
            blueBright: [94, 39],
            magentaBright: [95, 39],
            cyanBright: [96, 39],
            whiteBright: [97, 39]
          },
          bgColor: {
            bgBlack: [40, 49],
            bgRed: [41, 49],
            bgGreen: [42, 49],
            bgYellow: [43, 49],
            bgBlue: [44, 49],
            bgMagenta: [45, 49],
            bgCyan: [46, 49],
            bgWhite: [47, 49],
            // Bright color
            bgBlackBright: [100, 49],
            bgRedBright: [101, 49],
            bgGreenBright: [102, 49],
            bgYellowBright: [103, 49],
            bgBlueBright: [104, 49],
            bgMagentaBright: [105, 49],
            bgCyanBright: [106, 49],
            bgWhiteBright: [107, 49]
          }
        };
        styles.color.gray = styles.color.blackBright;
        styles.bgColor.bgGray = styles.bgColor.bgBlackBright;
        styles.color.grey = styles.color.blackBright;
        styles.bgColor.bgGrey = styles.bgColor.bgBlackBright;
        for (const [groupName, group3] of Object.entries(styles)) {
          for (const [styleName, style] of Object.entries(group3)) {
            styles[styleName] = {
              open: `\x1B[${style[0]}m`,
              close: `\x1B[${style[1]}m`
            };
            group3[styleName] = styles[styleName];
            codes.set(style[0], style[1]);
          }
          Object.defineProperty(styles, groupName, {
            value: group3,
            enumerable: false
          });
        }
        Object.defineProperty(styles, "codes", {
          value: codes,
          enumerable: false
        });
        styles.color.close = "\x1B[39m";
        styles.bgColor.close = "\x1B[49m";
        setLazyProperty(styles.color, "ansi", () => makeDynamicStyles(wrapAnsi16, "ansi16", ansi2ansi, false));
        setLazyProperty(styles.color, "ansi256", () => makeDynamicStyles(wrapAnsi256, "ansi256", ansi2ansi, false));
        setLazyProperty(styles.color, "ansi16m", () => makeDynamicStyles(wrapAnsi16m, "rgb", rgb2rgb, false));
        setLazyProperty(styles.bgColor, "ansi", () => makeDynamicStyles(wrapAnsi16, "ansi16", ansi2ansi, true));
        setLazyProperty(styles.bgColor, "ansi256", () => makeDynamicStyles(wrapAnsi256, "ansi256", ansi2ansi, true));
        setLazyProperty(styles.bgColor, "ansi16m", () => makeDynamicStyles(wrapAnsi16m, "rgb", rgb2rgb, true));
        return styles;
      }
      Object.defineProperty(module, "exports", {
        enumerable: true,
        get: assembleStyles
      });
    }
  });

  // node_modules/slice-ansi/index.js
  var require_slice_ansi = __commonJS({
    "node_modules/slice-ansi/index.js"(exports, module) {
      "use strict";
      var isFullwidthCodePoint = require_is_fullwidth_code_point();
      var astralRegex = require_astral_regex();
      var ansiStyles = require_ansi_styles();
      var ESCAPES = [
        "\x1B",
        "\x9B"
      ];
      var wrapAnsi = (code) => `${ESCAPES[0]}[${code}m`;
      var checkAnsi = (ansiCodes, isEscapes, endAnsiCode) => {
        let output = [];
        ansiCodes = [...ansiCodes];
        for (let ansiCode of ansiCodes) {
          const ansiCodeOrigin = ansiCode;
          if (ansiCode.includes(";")) {
            ansiCode = ansiCode.split(";")[0][0] + "0";
          }
          const item = ansiStyles.codes.get(Number.parseInt(ansiCode, 10));
          if (item) {
            const indexEscape = ansiCodes.indexOf(item.toString());
            if (indexEscape === -1) {
              output.push(wrapAnsi(isEscapes ? item : ansiCodeOrigin));
            } else {
              ansiCodes.splice(indexEscape, 1);
            }
          } else if (isEscapes) {
            output.push(wrapAnsi(0));
            break;
          } else {
            output.push(wrapAnsi(ansiCodeOrigin));
          }
        }
        if (isEscapes) {
          output = output.filter((element, index3) => output.indexOf(element) === index3);
          if (endAnsiCode !== void 0) {
            const fistEscapeCode = wrapAnsi(ansiStyles.codes.get(Number.parseInt(endAnsiCode, 10)));
            output = output.reduce((current, next) => next === fistEscapeCode ? [next, ...current] : [...current, next], []);
          }
        }
        return output.join("");
      };
      module.exports = (string, begin, end) => {
        const characters = [...string];
        const ansiCodes = [];
        let stringEnd = typeof end === "number" ? end : characters.length;
        let isInsideEscape = false;
        let ansiCode;
        let visible = 0;
        let output = "";
        for (const [index3, character] of characters.entries()) {
          let leftEscape = false;
          if (ESCAPES.includes(character)) {
            const code = /\d[^m]*/.exec(string.slice(index3, index3 + 18));
            ansiCode = code && code.length > 0 ? code[0] : void 0;
            if (visible < stringEnd) {
              isInsideEscape = true;
              if (ansiCode !== void 0) {
                ansiCodes.push(ansiCode);
              }
            }
          } else if (isInsideEscape && character === "m") {
            isInsideEscape = false;
            leftEscape = true;
          }
          if (!isInsideEscape && !leftEscape) {
            visible++;
          }
          if (!astralRegex({ exact: true }).test(character) && isFullwidthCodePoint(character.codePointAt())) {
            visible++;
            if (typeof end !== "number") {
              stringEnd++;
            }
          }
          if (visible > begin && visible <= stringEnd) {
            output += character;
          } else if (visible === begin && !isInsideEscape && ansiCode !== void 0) {
            output = checkAnsi(ansiCodes);
          } else if (visible >= stringEnd) {
            output += checkAnsi(ansiCodes, true, ansiCode);
            break;
          }
        }
        return output;
      };
    }
  });

  // node_modules/table/dist/src/getBorderCharacters.js
  var require_getBorderCharacters = __commonJS({
    "node_modules/table/dist/src/getBorderCharacters.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getBorderCharacters = void 0;
      var getBorderCharacters = (name2) => {
        if (name2 === "honeywell") {
          return {
            topBody: "\u2550",
            topJoin: "\u2564",
            topLeft: "\u2554",
            topRight: "\u2557",
            bottomBody: "\u2550",
            bottomJoin: "\u2567",
            bottomLeft: "\u255A",
            bottomRight: "\u255D",
            bodyLeft: "\u2551",
            bodyRight: "\u2551",
            bodyJoin: "\u2502",
            headerJoin: "\u252C",
            joinBody: "\u2500",
            joinLeft: "\u255F",
            joinRight: "\u2562",
            joinJoin: "\u253C",
            joinMiddleDown: "\u252C",
            joinMiddleUp: "\u2534",
            joinMiddleLeft: "\u2524",
            joinMiddleRight: "\u251C"
          };
        }
        if (name2 === "norc") {
          return {
            topBody: "\u2500",
            topJoin: "\u252C",
            topLeft: "\u250C",
            topRight: "\u2510",
            bottomBody: "\u2500",
            bottomJoin: "\u2534",
            bottomLeft: "\u2514",
            bottomRight: "\u2518",
            bodyLeft: "\u2502",
            bodyRight: "\u2502",
            bodyJoin: "\u2502",
            headerJoin: "\u252C",
            joinBody: "\u2500",
            joinLeft: "\u251C",
            joinRight: "\u2524",
            joinJoin: "\u253C",
            joinMiddleDown: "\u252C",
            joinMiddleUp: "\u2534",
            joinMiddleLeft: "\u2524",
            joinMiddleRight: "\u251C"
          };
        }
        if (name2 === "ramac") {
          return {
            topBody: "-",
            topJoin: "+",
            topLeft: "+",
            topRight: "+",
            bottomBody: "-",
            bottomJoin: "+",
            bottomLeft: "+",
            bottomRight: "+",
            bodyLeft: "|",
            bodyRight: "|",
            bodyJoin: "|",
            headerJoin: "+",
            joinBody: "-",
            joinLeft: "|",
            joinRight: "|",
            joinJoin: "|",
            joinMiddleDown: "+",
            joinMiddleUp: "+",
            joinMiddleLeft: "+",
            joinMiddleRight: "+"
          };
        }
        if (name2 === "void") {
          return {
            topBody: "",
            topJoin: "",
            topLeft: "",
            topRight: "",
            bottomBody: "",
            bottomJoin: "",
            bottomLeft: "",
            bottomRight: "",
            bodyLeft: "",
            bodyRight: "",
            bodyJoin: "",
            headerJoin: "",
            joinBody: "",
            joinLeft: "",
            joinRight: "",
            joinJoin: "",
            joinMiddleDown: "",
            joinMiddleUp: "",
            joinMiddleLeft: "",
            joinMiddleRight: ""
          };
        }
        throw new Error('Unknown border template "' + name2 + '".');
      };
      exports.getBorderCharacters = getBorderCharacters;
    }
  });

  // node_modules/table/dist/src/utils.js
  var require_utils = __commonJS({
    "node_modules/table/dist/src/utils.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.isCellInRange = exports.areCellEqual = exports.calculateRangeCoordinate = exports.flatten = exports.extractTruncates = exports.sumArray = exports.sequence = exports.distributeUnevenly = exports.countSpaceSequence = exports.groupBySizes = exports.makeBorderConfig = exports.splitAnsi = exports.normalizeString = void 0;
      var slice_ansi_1 = __importDefault(require_slice_ansi());
      var string_width_1 = __importDefault(require_string_width());
      var strip_ansi_1 = __importDefault(require_strip_ansi());
      var getBorderCharacters_1 = require_getBorderCharacters();
      var normalizeString = (input) => {
        return input.replace(/\r\n/g, "\n");
      };
      exports.normalizeString = normalizeString;
      var splitAnsi = (input) => {
        const lengths = (0, strip_ansi_1.default)(input).split("\n").map(string_width_1.default);
        const result = [];
        let startIndex = 0;
        lengths.forEach((length4) => {
          result.push(length4 === 0 ? "" : (0, slice_ansi_1.default)(input, startIndex, startIndex + length4));
          startIndex += length4 + 1;
        });
        return result;
      };
      exports.splitAnsi = splitAnsi;
      var makeBorderConfig = (border) => {
        return {
          ...(0, getBorderCharacters_1.getBorderCharacters)("honeywell"),
          ...border
        };
      };
      exports.makeBorderConfig = makeBorderConfig;
      var groupBySizes = (array, sizes) => {
        let startIndex = 0;
        return sizes.map((size3) => {
          const group3 = array.slice(startIndex, startIndex + size3);
          startIndex += size3;
          return group3;
        });
      };
      exports.groupBySizes = groupBySizes;
      var countSpaceSequence = (input) => {
        var _a, _b;
        return (_b = (_a = input.match(/\s+/g)) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0;
      };
      exports.countSpaceSequence = countSpaceSequence;
      var distributeUnevenly = (sum3, length4) => {
        const result = Array.from({ length: length4 }).fill(Math.floor(sum3 / length4));
        return result.map((element, index3) => {
          return element + (index3 < sum3 % length4 ? 1 : 0);
        });
      };
      exports.distributeUnevenly = distributeUnevenly;
      var sequence2 = (start, end) => {
        return Array.from({ length: end - start + 1 }, (_, index3) => {
          return index3 + start;
        });
      };
      exports.sequence = sequence2;
      var sumArray = (array) => {
        return array.reduce((accumulator, element) => {
          return accumulator + element;
        }, 0);
      };
      exports.sumArray = sumArray;
      var extractTruncates = (config) => {
        return config.columns.map(({ truncate }) => {
          return truncate;
        });
      };
      exports.extractTruncates = extractTruncates;
      var flatten = (array) => {
        return [].concat(...array);
      };
      exports.flatten = flatten;
      var calculateRangeCoordinate = (spanningCellConfig) => {
        const { row, col, colSpan = 1, rowSpan = 1 } = spanningCellConfig;
        return {
          bottomRight: {
            col: col + colSpan - 1,
            row: row + rowSpan - 1
          },
          topLeft: {
            col,
            row
          }
        };
      };
      exports.calculateRangeCoordinate = calculateRangeCoordinate;
      var areCellEqual = (cell1, cell2) => {
        return cell1.row === cell2.row && cell1.col === cell2.col;
      };
      exports.areCellEqual = areCellEqual;
      var isCellInRange = (cell, { topLeft, bottomRight }) => {
        return topLeft.row <= cell.row && cell.row <= bottomRight.row && topLeft.col <= cell.col && cell.col <= bottomRight.col;
      };
      exports.isCellInRange = isCellInRange;
    }
  });

  // node_modules/table/dist/src/alignString.js
  var require_alignString = __commonJS({
    "node_modules/table/dist/src/alignString.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.alignString = void 0;
      var string_width_1 = __importDefault(require_string_width());
      var utils_1 = require_utils();
      var alignLeft = (subject, width) => {
        return subject + " ".repeat(width);
      };
      var alignRight = (subject, width) => {
        return " ".repeat(width) + subject;
      };
      var alignCenter = (subject, width) => {
        return " ".repeat(Math.floor(width / 2)) + subject + " ".repeat(Math.ceil(width / 2));
      };
      var alignJustify = (subject, width) => {
        const spaceSequenceCount = (0, utils_1.countSpaceSequence)(subject);
        if (spaceSequenceCount === 0) {
          return alignLeft(subject, width);
        }
        const addingSpaces = (0, utils_1.distributeUnevenly)(width, spaceSequenceCount);
        if (Math.max(...addingSpaces) > 3) {
          return alignLeft(subject, width);
        }
        let spaceSequenceIndex = 0;
        return subject.replace(/\s+/g, (groupSpace) => {
          return groupSpace + " ".repeat(addingSpaces[spaceSequenceIndex++]);
        });
      };
      var alignString = (subject, containerWidth, alignment) => {
        const subjectWidth = (0, string_width_1.default)(subject);
        if (subjectWidth === containerWidth) {
          return subject;
        }
        if (subjectWidth > containerWidth) {
          throw new Error("Subject parameter value width cannot be greater than the container width.");
        }
        if (subjectWidth === 0) {
          return " ".repeat(containerWidth);
        }
        const availableWidth = containerWidth - subjectWidth;
        if (alignment === "left") {
          return alignLeft(subject, availableWidth);
        }
        if (alignment === "right") {
          return alignRight(subject, availableWidth);
        }
        if (alignment === "justify") {
          return alignJustify(subject, availableWidth);
        }
        return alignCenter(subject, availableWidth);
      };
      exports.alignString = alignString;
    }
  });

  // node_modules/table/dist/src/alignTableData.js
  var require_alignTableData = __commonJS({
    "node_modules/table/dist/src/alignTableData.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.alignTableData = void 0;
      var alignString_1 = require_alignString();
      var alignTableData = (rows, config) => {
        return rows.map((row, rowIndex) => {
          return row.map((cell, cellIndex) => {
            var _a;
            const { width, alignment } = config.columns[cellIndex];
            const containingRange = (_a = config.spanningCellManager) === null || _a === void 0 ? void 0 : _a.getContainingRange({
              col: cellIndex,
              row: rowIndex
            }, { mapped: true });
            if (containingRange) {
              return cell;
            }
            return (0, alignString_1.alignString)(cell, width, alignment);
          });
        });
      };
      exports.alignTableData = alignTableData;
    }
  });

  // node_modules/table/dist/src/wrapString.js
  var require_wrapString = __commonJS({
    "node_modules/table/dist/src/wrapString.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.wrapString = void 0;
      var slice_ansi_1 = __importDefault(require_slice_ansi());
      var string_width_1 = __importDefault(require_string_width());
      var wrapString = (subject, size3) => {
        let subjectSlice = subject;
        const chunks = [];
        do {
          chunks.push((0, slice_ansi_1.default)(subjectSlice, 0, size3));
          subjectSlice = (0, slice_ansi_1.default)(subjectSlice, size3).trim();
        } while ((0, string_width_1.default)(subjectSlice));
        return chunks;
      };
      exports.wrapString = wrapString;
    }
  });

  // node_modules/table/dist/src/wrapWord.js
  var require_wrapWord = __commonJS({
    "node_modules/table/dist/src/wrapWord.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.wrapWord = void 0;
      var slice_ansi_1 = __importDefault(require_slice_ansi());
      var strip_ansi_1 = __importDefault(require_strip_ansi());
      var calculateStringLengths = (input, size3) => {
        let subject = (0, strip_ansi_1.default)(input);
        const chunks = [];
        const re = new RegExp("(^.{1," + String(Math.max(size3, 1)) + "}(\\s+|$))|(^.{1," + String(Math.max(size3 - 1, 1)) + "}(\\\\|/|_|\\.|,|;|-))");
        do {
          let chunk;
          const match = re.exec(subject);
          if (match) {
            chunk = match[0];
            subject = subject.slice(chunk.length);
            const trimmedLength = chunk.trim().length;
            const offset = chunk.length - trimmedLength;
            chunks.push([trimmedLength, offset]);
          } else {
            chunk = subject.slice(0, size3);
            subject = subject.slice(size3);
            chunks.push([chunk.length, 0]);
          }
        } while (subject.length);
        return chunks;
      };
      var wrapWord = (input, size3) => {
        const result = [];
        let startIndex = 0;
        calculateStringLengths(input, size3).forEach(([length4, offset]) => {
          result.push((0, slice_ansi_1.default)(input, startIndex, startIndex + length4));
          startIndex += length4 + offset;
        });
        return result;
      };
      exports.wrapWord = wrapWord;
    }
  });

  // node_modules/table/dist/src/wrapCell.js
  var require_wrapCell = __commonJS({
    "node_modules/table/dist/src/wrapCell.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.wrapCell = void 0;
      var utils_1 = require_utils();
      var wrapString_1 = require_wrapString();
      var wrapWord_1 = require_wrapWord();
      var wrapCell = (cellValue, cellWidth, useWrapWord) => {
        const cellLines = (0, utils_1.splitAnsi)(cellValue);
        for (let lineNr = 0; lineNr < cellLines.length; ) {
          let lineChunks;
          if (useWrapWord) {
            lineChunks = (0, wrapWord_1.wrapWord)(cellLines[lineNr], cellWidth);
          } else {
            lineChunks = (0, wrapString_1.wrapString)(cellLines[lineNr], cellWidth);
          }
          cellLines.splice(lineNr, 1, ...lineChunks);
          lineNr += lineChunks.length;
        }
        return cellLines;
      };
      exports.wrapCell = wrapCell;
    }
  });

  // node_modules/table/dist/src/calculateCellHeight.js
  var require_calculateCellHeight = __commonJS({
    "node_modules/table/dist/src/calculateCellHeight.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.calculateCellHeight = void 0;
      var wrapCell_1 = require_wrapCell();
      var calculateCellHeight = (value, columnWidth, useWrapWord = false) => {
        return (0, wrapCell_1.wrapCell)(value, columnWidth, useWrapWord).length;
      };
      exports.calculateCellHeight = calculateCellHeight;
    }
  });

  // node_modules/table/dist/src/calculateRowHeights.js
  var require_calculateRowHeights = __commonJS({
    "node_modules/table/dist/src/calculateRowHeights.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.calculateRowHeights = void 0;
      var calculateCellHeight_1 = require_calculateCellHeight();
      var utils_1 = require_utils();
      var calculateRowHeights = (rows, config) => {
        const rowHeights = [];
        for (const [rowIndex, row] of rows.entries()) {
          let rowHeight = 1;
          row.forEach((cell, cellIndex) => {
            var _a;
            const containingRange = (_a = config.spanningCellManager) === null || _a === void 0 ? void 0 : _a.getContainingRange({
              col: cellIndex,
              row: rowIndex
            });
            if (!containingRange) {
              const cellHeight = (0, calculateCellHeight_1.calculateCellHeight)(cell, config.columns[cellIndex].width, config.columns[cellIndex].wrapWord);
              rowHeight = Math.max(rowHeight, cellHeight);
              return;
            }
            const { topLeft, bottomRight, height } = containingRange;
            if (rowIndex === bottomRight.row) {
              const totalOccupiedSpanningCellHeight = (0, utils_1.sumArray)(rowHeights.slice(topLeft.row));
              const totalHorizontalBorderHeight = bottomRight.row - topLeft.row;
              const totalHiddenHorizontalBorderHeight = (0, utils_1.sequence)(topLeft.row + 1, bottomRight.row).filter((horizontalBorderIndex) => {
                var _a2;
                return !((_a2 = config.drawHorizontalLine) === null || _a2 === void 0 ? void 0 : _a2.call(config, horizontalBorderIndex, rows.length));
              }).length;
              const cellHeight = height - totalOccupiedSpanningCellHeight - totalHorizontalBorderHeight + totalHiddenHorizontalBorderHeight;
              rowHeight = Math.max(rowHeight, cellHeight);
            }
          });
          rowHeights.push(rowHeight);
        }
        return rowHeights;
      };
      exports.calculateRowHeights = calculateRowHeights;
    }
  });

  // node_modules/table/dist/src/drawContent.js
  var require_drawContent = __commonJS({
    "node_modules/table/dist/src/drawContent.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.drawContent = void 0;
      var drawContent = (parameters) => {
        const { contents, separatorGetter, drawSeparator, spanningCellManager, rowIndex, elementType } = parameters;
        const contentSize = contents.length;
        const result = [];
        if (drawSeparator(0, contentSize)) {
          result.push(separatorGetter(0, contentSize));
        }
        contents.forEach((content, contentIndex) => {
          if (!elementType || elementType === "border" || elementType === "row") {
            result.push(content);
          }
          if (elementType === "cell" && rowIndex === void 0) {
            result.push(content);
          }
          if (elementType === "cell" && rowIndex !== void 0) {
            const containingRange = spanningCellManager === null || spanningCellManager === void 0 ? void 0 : spanningCellManager.getContainingRange({
              col: contentIndex,
              row: rowIndex
            });
            if (!containingRange || contentIndex === containingRange.topLeft.col) {
              result.push(content);
            }
          }
          if (contentIndex + 1 < contentSize && drawSeparator(contentIndex + 1, contentSize)) {
            const separator = separatorGetter(contentIndex + 1, contentSize);
            if (elementType === "cell" && rowIndex !== void 0) {
              const currentCell = {
                col: contentIndex + 1,
                row: rowIndex
              };
              const containingRange = spanningCellManager === null || spanningCellManager === void 0 ? void 0 : spanningCellManager.getContainingRange(currentCell);
              if (!containingRange || containingRange.topLeft.col === currentCell.col) {
                result.push(separator);
              }
            } else {
              result.push(separator);
            }
          }
        });
        if (drawSeparator(contentSize, contentSize)) {
          result.push(separatorGetter(contentSize, contentSize));
        }
        return result.join("");
      };
      exports.drawContent = drawContent;
    }
  });

  // node_modules/table/dist/src/drawBorder.js
  var require_drawBorder = __commonJS({
    "node_modules/table/dist/src/drawBorder.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createTableBorderGetter = exports.drawBorderBottom = exports.drawBorderJoin = exports.drawBorderTop = exports.drawBorder = exports.createSeparatorGetter = exports.drawBorderSegments = void 0;
      var drawContent_1 = require_drawContent();
      var drawBorderSegments = (columnWidths, parameters) => {
        const { separator, horizontalBorderIndex, spanningCellManager } = parameters;
        return columnWidths.map((columnWidth, columnIndex) => {
          const normalSegment = separator.body.repeat(columnWidth);
          if (horizontalBorderIndex === void 0) {
            return normalSegment;
          }
          const range3 = spanningCellManager === null || spanningCellManager === void 0 ? void 0 : spanningCellManager.getContainingRange({
            col: columnIndex,
            row: horizontalBorderIndex
          });
          if (!range3) {
            return normalSegment;
          }
          const { topLeft } = range3;
          if (horizontalBorderIndex === topLeft.row) {
            return normalSegment;
          }
          if (columnIndex !== topLeft.col) {
            return "";
          }
          return range3.extractBorderContent(horizontalBorderIndex);
        });
      };
      exports.drawBorderSegments = drawBorderSegments;
      var createSeparatorGetter = (dependencies) => {
        const { separator, spanningCellManager, horizontalBorderIndex, rowCount } = dependencies;
        return (verticalBorderIndex, columnCount) => {
          const inSameRange = spanningCellManager === null || spanningCellManager === void 0 ? void 0 : spanningCellManager.inSameRange;
          if (horizontalBorderIndex !== void 0 && inSameRange) {
            const topCell = {
              col: verticalBorderIndex,
              row: horizontalBorderIndex - 1
            };
            const leftCell = {
              col: verticalBorderIndex - 1,
              row: horizontalBorderIndex
            };
            const oppositeCell = {
              col: verticalBorderIndex - 1,
              row: horizontalBorderIndex - 1
            };
            const currentCell = {
              col: verticalBorderIndex,
              row: horizontalBorderIndex
            };
            const pairs = [
              [oppositeCell, topCell],
              [topCell, currentCell],
              [currentCell, leftCell],
              [leftCell, oppositeCell]
            ];
            if (verticalBorderIndex === 0) {
              if (inSameRange(currentCell, topCell) && separator.bodyJoinOuter) {
                return separator.bodyJoinOuter;
              }
              return separator.left;
            }
            if (verticalBorderIndex === columnCount) {
              if (inSameRange(oppositeCell, leftCell) && separator.bodyJoinOuter) {
                return separator.bodyJoinOuter;
              }
              return separator.right;
            }
            if (horizontalBorderIndex === 0) {
              if (inSameRange(currentCell, leftCell)) {
                return separator.body;
              }
              return separator.join;
            }
            if (horizontalBorderIndex === rowCount) {
              if (inSameRange(topCell, oppositeCell)) {
                return separator.body;
              }
              return separator.join;
            }
            const sameRangeCount = pairs.map((pair) => {
              return inSameRange(...pair);
            }).filter(Boolean).length;
            if (sameRangeCount === 0) {
              return separator.join;
            }
            if (sameRangeCount === 4) {
              return "";
            }
            if (sameRangeCount === 2) {
              if (inSameRange(...pairs[1]) && inSameRange(...pairs[3]) && separator.bodyJoinInner) {
                return separator.bodyJoinInner;
              }
              return separator.body;
            }
            if (sameRangeCount === 1) {
              if (!separator.joinRight || !separator.joinLeft || !separator.joinUp || !separator.joinDown) {
                throw new Error(`Can not get border separator for position [${horizontalBorderIndex}, ${verticalBorderIndex}]`);
              }
              if (inSameRange(...pairs[0])) {
                return separator.joinDown;
              }
              if (inSameRange(...pairs[1])) {
                return separator.joinLeft;
              }
              if (inSameRange(...pairs[2])) {
                return separator.joinUp;
              }
              return separator.joinRight;
            }
            throw new Error("Invalid case");
          }
          if (verticalBorderIndex === 0) {
            return separator.left;
          }
          if (verticalBorderIndex === columnCount) {
            return separator.right;
          }
          return separator.join;
        };
      };
      exports.createSeparatorGetter = createSeparatorGetter;
      var drawBorder = (columnWidths, parameters) => {
        const borderSegments = (0, exports.drawBorderSegments)(columnWidths, parameters);
        const { drawVerticalLine, horizontalBorderIndex, spanningCellManager } = parameters;
        return (0, drawContent_1.drawContent)({
          contents: borderSegments,
          drawSeparator: drawVerticalLine,
          elementType: "border",
          rowIndex: horizontalBorderIndex,
          separatorGetter: (0, exports.createSeparatorGetter)(parameters),
          spanningCellManager
        }) + "\n";
      };
      exports.drawBorder = drawBorder;
      var drawBorderTop = (columnWidths, parameters) => {
        const { border } = parameters;
        const result = (0, exports.drawBorder)(columnWidths, {
          ...parameters,
          separator: {
            body: border.topBody,
            join: border.topJoin,
            left: border.topLeft,
            right: border.topRight
          }
        });
        if (result === "\n") {
          return "";
        }
        return result;
      };
      exports.drawBorderTop = drawBorderTop;
      var drawBorderJoin = (columnWidths, parameters) => {
        const { border } = parameters;
        return (0, exports.drawBorder)(columnWidths, {
          ...parameters,
          separator: {
            body: border.joinBody,
            bodyJoinInner: border.bodyJoin,
            bodyJoinOuter: border.bodyLeft,
            join: border.joinJoin,
            joinDown: border.joinMiddleDown,
            joinLeft: border.joinMiddleLeft,
            joinRight: border.joinMiddleRight,
            joinUp: border.joinMiddleUp,
            left: border.joinLeft,
            right: border.joinRight
          }
        });
      };
      exports.drawBorderJoin = drawBorderJoin;
      var drawBorderBottom = (columnWidths, parameters) => {
        const { border } = parameters;
        return (0, exports.drawBorder)(columnWidths, {
          ...parameters,
          separator: {
            body: border.bottomBody,
            join: border.bottomJoin,
            left: border.bottomLeft,
            right: border.bottomRight
          }
        });
      };
      exports.drawBorderBottom = drawBorderBottom;
      var createTableBorderGetter = (columnWidths, parameters) => {
        return (index3, size3) => {
          const drawBorderParameters = {
            ...parameters,
            horizontalBorderIndex: index3
          };
          if (index3 === 0) {
            return (0, exports.drawBorderTop)(columnWidths, drawBorderParameters);
          } else if (index3 === size3) {
            return (0, exports.drawBorderBottom)(columnWidths, drawBorderParameters);
          }
          return (0, exports.drawBorderJoin)(columnWidths, drawBorderParameters);
        };
      };
      exports.createTableBorderGetter = createTableBorderGetter;
    }
  });

  // node_modules/table/dist/src/drawRow.js
  var require_drawRow = __commonJS({
    "node_modules/table/dist/src/drawRow.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.drawRow = void 0;
      var drawContent_1 = require_drawContent();
      var drawRow = (row, config) => {
        const { border, drawVerticalLine, rowIndex, spanningCellManager } = config;
        return (0, drawContent_1.drawContent)({
          contents: row,
          drawSeparator: drawVerticalLine,
          elementType: "cell",
          rowIndex,
          separatorGetter: (index3, columnCount) => {
            if (index3 === 0) {
              return border.bodyLeft;
            }
            if (index3 === columnCount) {
              return border.bodyRight;
            }
            return border.bodyJoin;
          },
          spanningCellManager
        }) + "\n";
      };
      exports.drawRow = drawRow;
    }
  });

  // node_modules/fast-deep-equal/index.js
  var require_fast_deep_equal = __commonJS({
    "node_modules/fast-deep-equal/index.js"(exports, module) {
      "use strict";
      module.exports = function equal(a, b) {
        if (a === b)
          return true;
        if (a && b && typeof a == "object" && typeof b == "object") {
          if (a.constructor !== b.constructor)
            return false;
          var length4, i, keys3;
          if (Array.isArray(a)) {
            length4 = a.length;
            if (length4 != b.length)
              return false;
            for (i = length4; i-- !== 0; )
              if (!equal(a[i], b[i]))
                return false;
            return true;
          }
          if (a.constructor === RegExp)
            return a.source === b.source && a.flags === b.flags;
          if (a.valueOf !== Object.prototype.valueOf)
            return a.valueOf() === b.valueOf();
          if (a.toString !== Object.prototype.toString)
            return a.toString() === b.toString();
          keys3 = Object.keys(a);
          length4 = keys3.length;
          if (length4 !== Object.keys(b).length)
            return false;
          for (i = length4; i-- !== 0; )
            if (!Object.prototype.hasOwnProperty.call(b, keys3[i]))
              return false;
          for (i = length4; i-- !== 0; ) {
            var key = keys3[i];
            if (!equal(a[key], b[key]))
              return false;
          }
          return true;
        }
        return a !== a && b !== b;
      };
    }
  });

  // node_modules/ajv/dist/runtime/equal.js
  var require_equal = __commonJS({
    "node_modules/ajv/dist/runtime/equal.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      var equal = require_fast_deep_equal();
      equal.code = 'require("ajv/dist/runtime/equal").default';
      exports.default = equal;
    }
  });

  // node_modules/table/dist/src/generated/validators.js
  var require_validators = __commonJS({
    "node_modules/table/dist/src/generated/validators.js"(exports) {
      "use strict";
      exports["config.json"] = validate43;
      var schema13 = {
        "$id": "config.json",
        "$schema": "http://json-schema.org/draft-07/schema#",
        "type": "object",
        "properties": {
          "border": {
            "$ref": "shared.json#/definitions/borders"
          },
          "header": {
            "type": "object",
            "properties": {
              "content": {
                "type": "string"
              },
              "alignment": {
                "$ref": "shared.json#/definitions/alignment"
              },
              "wrapWord": {
                "type": "boolean"
              },
              "truncate": {
                "type": "integer"
              },
              "paddingLeft": {
                "type": "integer"
              },
              "paddingRight": {
                "type": "integer"
              }
            },
            "required": ["content"],
            "additionalProperties": false
          },
          "columns": {
            "$ref": "shared.json#/definitions/columns"
          },
          "columnDefault": {
            "$ref": "shared.json#/definitions/column"
          },
          "drawVerticalLine": {
            "typeof": "function"
          },
          "drawHorizontalLine": {
            "typeof": "function"
          },
          "singleLine": {
            "typeof": "boolean"
          },
          "spanningCells": {
            "type": "array",
            "items": {
              "type": "object",
              "properties": {
                "col": {
                  "type": "integer",
                  "minimum": 0
                },
                "row": {
                  "type": "integer",
                  "minimum": 0
                },
                "colSpan": {
                  "type": "integer",
                  "minimum": 1
                },
                "rowSpan": {
                  "type": "integer",
                  "minimum": 1
                },
                "alignment": {
                  "$ref": "shared.json#/definitions/alignment"
                },
                "verticalAlignment": {
                  "$ref": "shared.json#/definitions/verticalAlignment"
                },
                "wrapWord": {
                  "type": "boolean"
                },
                "truncate": {
                  "type": "integer"
                },
                "paddingLeft": {
                  "type": "integer"
                },
                "paddingRight": {
                  "type": "integer"
                }
              },
              "required": ["row", "col"],
              "additionalProperties": false
            }
          }
        },
        "additionalProperties": false
      };
      var schema15 = {
        "type": "object",
        "properties": {
          "topBody": {
            "$ref": "#/definitions/border"
          },
          "topJoin": {
            "$ref": "#/definitions/border"
          },
          "topLeft": {
            "$ref": "#/definitions/border"
          },
          "topRight": {
            "$ref": "#/definitions/border"
          },
          "bottomBody": {
            "$ref": "#/definitions/border"
          },
          "bottomJoin": {
            "$ref": "#/definitions/border"
          },
          "bottomLeft": {
            "$ref": "#/definitions/border"
          },
          "bottomRight": {
            "$ref": "#/definitions/border"
          },
          "bodyLeft": {
            "$ref": "#/definitions/border"
          },
          "bodyRight": {
            "$ref": "#/definitions/border"
          },
          "bodyJoin": {
            "$ref": "#/definitions/border"
          },
          "headerJoin": {
            "$ref": "#/definitions/border"
          },
          "joinBody": {
            "$ref": "#/definitions/border"
          },
          "joinLeft": {
            "$ref": "#/definitions/border"
          },
          "joinRight": {
            "$ref": "#/definitions/border"
          },
          "joinJoin": {
            "$ref": "#/definitions/border"
          },
          "joinMiddleUp": {
            "$ref": "#/definitions/border"
          },
          "joinMiddleDown": {
            "$ref": "#/definitions/border"
          },
          "joinMiddleLeft": {
            "$ref": "#/definitions/border"
          },
          "joinMiddleRight": {
            "$ref": "#/definitions/border"
          }
        },
        "additionalProperties": false
      };
      var func8 = Object.prototype.hasOwnProperty;
      function validate46(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (typeof data !== "string") {
          const err0 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "string"
            },
            message: "must be string"
          };
          if (vErrors === null) {
            vErrors = [err0];
          } else {
            vErrors.push(err0);
          }
          errors++;
        }
        validate46.errors = vErrors;
        return errors === 0;
      }
      function validate45(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!func8.call(schema15.properties, key0)) {
              const err0 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          if (data.topBody !== void 0) {
            if (!validate46(data.topBody, {
              instancePath: instancePath + "/topBody",
              parentData: data,
              parentDataProperty: "topBody",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.topJoin !== void 0) {
            if (!validate46(data.topJoin, {
              instancePath: instancePath + "/topJoin",
              parentData: data,
              parentDataProperty: "topJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.topLeft !== void 0) {
            if (!validate46(data.topLeft, {
              instancePath: instancePath + "/topLeft",
              parentData: data,
              parentDataProperty: "topLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.topRight !== void 0) {
            if (!validate46(data.topRight, {
              instancePath: instancePath + "/topRight",
              parentData: data,
              parentDataProperty: "topRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomBody !== void 0) {
            if (!validate46(data.bottomBody, {
              instancePath: instancePath + "/bottomBody",
              parentData: data,
              parentDataProperty: "bottomBody",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomJoin !== void 0) {
            if (!validate46(data.bottomJoin, {
              instancePath: instancePath + "/bottomJoin",
              parentData: data,
              parentDataProperty: "bottomJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomLeft !== void 0) {
            if (!validate46(data.bottomLeft, {
              instancePath: instancePath + "/bottomLeft",
              parentData: data,
              parentDataProperty: "bottomLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomRight !== void 0) {
            if (!validate46(data.bottomRight, {
              instancePath: instancePath + "/bottomRight",
              parentData: data,
              parentDataProperty: "bottomRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bodyLeft !== void 0) {
            if (!validate46(data.bodyLeft, {
              instancePath: instancePath + "/bodyLeft",
              parentData: data,
              parentDataProperty: "bodyLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bodyRight !== void 0) {
            if (!validate46(data.bodyRight, {
              instancePath: instancePath + "/bodyRight",
              parentData: data,
              parentDataProperty: "bodyRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bodyJoin !== void 0) {
            if (!validate46(data.bodyJoin, {
              instancePath: instancePath + "/bodyJoin",
              parentData: data,
              parentDataProperty: "bodyJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.headerJoin !== void 0) {
            if (!validate46(data.headerJoin, {
              instancePath: instancePath + "/headerJoin",
              parentData: data,
              parentDataProperty: "headerJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinBody !== void 0) {
            if (!validate46(data.joinBody, {
              instancePath: instancePath + "/joinBody",
              parentData: data,
              parentDataProperty: "joinBody",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinLeft !== void 0) {
            if (!validate46(data.joinLeft, {
              instancePath: instancePath + "/joinLeft",
              parentData: data,
              parentDataProperty: "joinLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinRight !== void 0) {
            if (!validate46(data.joinRight, {
              instancePath: instancePath + "/joinRight",
              parentData: data,
              parentDataProperty: "joinRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinJoin !== void 0) {
            if (!validate46(data.joinJoin, {
              instancePath: instancePath + "/joinJoin",
              parentData: data,
              parentDataProperty: "joinJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleUp !== void 0) {
            if (!validate46(data.joinMiddleUp, {
              instancePath: instancePath + "/joinMiddleUp",
              parentData: data,
              parentDataProperty: "joinMiddleUp",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleDown !== void 0) {
            if (!validate46(data.joinMiddleDown, {
              instancePath: instancePath + "/joinMiddleDown",
              parentData: data,
              parentDataProperty: "joinMiddleDown",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleLeft !== void 0) {
            if (!validate46(data.joinMiddleLeft, {
              instancePath: instancePath + "/joinMiddleLeft",
              parentData: data,
              parentDataProperty: "joinMiddleLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleRight !== void 0) {
            if (!validate46(data.joinMiddleRight, {
              instancePath: instancePath + "/joinMiddleRight",
              parentData: data,
              parentDataProperty: "joinMiddleRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err1 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        validate45.errors = vErrors;
        return errors === 0;
      }
      var schema17 = {
        "type": "string",
        "enum": ["left", "right", "center", "justify"]
      };
      var func0 = require_equal().default;
      function validate68(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (typeof data !== "string") {
          const err0 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "string"
            },
            message: "must be string"
          };
          if (vErrors === null) {
            vErrors = [err0];
          } else {
            vErrors.push(err0);
          }
          errors++;
        }
        if (!(data === "left" || data === "right" || data === "center" || data === "justify")) {
          const err1 = {
            instancePath,
            schemaPath: "#/enum",
            keyword: "enum",
            params: {
              allowedValues: schema17.enum
            },
            message: "must be equal to one of the allowed values"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        validate68.errors = vErrors;
        return errors === 0;
      }
      var pattern0 = new RegExp("^[0-9]+$", "u");
      function validate72(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (typeof data !== "string") {
          const err0 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "string"
            },
            message: "must be string"
          };
          if (vErrors === null) {
            vErrors = [err0];
          } else {
            vErrors.push(err0);
          }
          errors++;
        }
        if (!(data === "left" || data === "right" || data === "center" || data === "justify")) {
          const err1 = {
            instancePath,
            schemaPath: "#/enum",
            keyword: "enum",
            params: {
              allowedValues: schema17.enum
            },
            message: "must be equal to one of the allowed values"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        validate72.errors = vErrors;
        return errors === 0;
      }
      var schema21 = {
        "type": "string",
        "enum": ["top", "middle", "bottom"]
      };
      function validate74(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (typeof data !== "string") {
          const err0 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "string"
            },
            message: "must be string"
          };
          if (vErrors === null) {
            vErrors = [err0];
          } else {
            vErrors.push(err0);
          }
          errors++;
        }
        if (!(data === "top" || data === "middle" || data === "bottom")) {
          const err1 = {
            instancePath,
            schemaPath: "#/enum",
            keyword: "enum",
            params: {
              allowedValues: schema21.enum
            },
            message: "must be equal to one of the allowed values"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        validate74.errors = vErrors;
        return errors === 0;
      }
      function validate71(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!(key0 === "alignment" || key0 === "verticalAlignment" || key0 === "width" || key0 === "wrapWord" || key0 === "truncate" || key0 === "paddingLeft" || key0 === "paddingRight")) {
              const err0 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          if (data.alignment !== void 0) {
            if (!validate72(data.alignment, {
              instancePath: instancePath + "/alignment",
              parentData: data,
              parentDataProperty: "alignment",
              rootData
            })) {
              vErrors = vErrors === null ? validate72.errors : vErrors.concat(validate72.errors);
              errors = vErrors.length;
            }
          }
          if (data.verticalAlignment !== void 0) {
            if (!validate74(data.verticalAlignment, {
              instancePath: instancePath + "/verticalAlignment",
              parentData: data,
              parentDataProperty: "verticalAlignment",
              rootData
            })) {
              vErrors = vErrors === null ? validate74.errors : vErrors.concat(validate74.errors);
              errors = vErrors.length;
            }
          }
          if (data.width !== void 0) {
            let data2 = data.width;
            if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
              const err1 = {
                instancePath: instancePath + "/width",
                schemaPath: "#/properties/width/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err1];
              } else {
                vErrors.push(err1);
              }
              errors++;
            }
            if (typeof data2 == "number" && isFinite(data2)) {
              if (data2 < 1 || isNaN(data2)) {
                const err2 = {
                  instancePath: instancePath + "/width",
                  schemaPath: "#/properties/width/minimum",
                  keyword: "minimum",
                  params: {
                    comparison: ">=",
                    limit: 1
                  },
                  message: "must be >= 1"
                };
                if (vErrors === null) {
                  vErrors = [err2];
                } else {
                  vErrors.push(err2);
                }
                errors++;
              }
            }
          }
          if (data.wrapWord !== void 0) {
            if (typeof data.wrapWord !== "boolean") {
              const err3 = {
                instancePath: instancePath + "/wrapWord",
                schemaPath: "#/properties/wrapWord/type",
                keyword: "type",
                params: {
                  type: "boolean"
                },
                message: "must be boolean"
              };
              if (vErrors === null) {
                vErrors = [err3];
              } else {
                vErrors.push(err3);
              }
              errors++;
            }
          }
          if (data.truncate !== void 0) {
            let data4 = data.truncate;
            if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
              const err4 = {
                instancePath: instancePath + "/truncate",
                schemaPath: "#/properties/truncate/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err4];
              } else {
                vErrors.push(err4);
              }
              errors++;
            }
          }
          if (data.paddingLeft !== void 0) {
            let data5 = data.paddingLeft;
            if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
              const err5 = {
                instancePath: instancePath + "/paddingLeft",
                schemaPath: "#/properties/paddingLeft/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err5];
              } else {
                vErrors.push(err5);
              }
              errors++;
            }
          }
          if (data.paddingRight !== void 0) {
            let data6 = data.paddingRight;
            if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
              const err6 = {
                instancePath: instancePath + "/paddingRight",
                schemaPath: "#/properties/paddingRight/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err6];
              } else {
                vErrors.push(err6);
              }
              errors++;
            }
          }
        } else {
          const err7 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
        validate71.errors = vErrors;
        return errors === 0;
      }
      function validate70(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        const _errs0 = errors;
        let valid0 = false;
        let passing0 = null;
        const _errs1 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!pattern0.test(key0)) {
              const err0 = {
                instancePath,
                schemaPath: "#/oneOf/0/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          for (const key1 in data) {
            if (pattern0.test(key1)) {
              if (!validate71(data[key1], {
                instancePath: instancePath + "/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"),
                parentData: data,
                parentDataProperty: key1,
                rootData
              })) {
                vErrors = vErrors === null ? validate71.errors : vErrors.concat(validate71.errors);
                errors = vErrors.length;
              }
            }
          }
        } else {
          const err1 = {
            instancePath,
            schemaPath: "#/oneOf/0/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        var _valid0 = _errs1 === errors;
        if (_valid0) {
          valid0 = true;
          passing0 = 0;
        }
        const _errs5 = errors;
        if (Array.isArray(data)) {
          const len0 = data.length;
          for (let i0 = 0; i0 < len0; i0++) {
            if (!validate71(data[i0], {
              instancePath: instancePath + "/" + i0,
              parentData: data,
              parentDataProperty: i0,
              rootData
            })) {
              vErrors = vErrors === null ? validate71.errors : vErrors.concat(validate71.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err2 = {
            instancePath,
            schemaPath: "#/oneOf/1/type",
            keyword: "type",
            params: {
              type: "array"
            },
            message: "must be array"
          };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
        var _valid0 = _errs5 === errors;
        if (_valid0 && valid0) {
          valid0 = false;
          passing0 = [passing0, 1];
        } else {
          if (_valid0) {
            valid0 = true;
            passing0 = 1;
          }
        }
        if (!valid0) {
          const err3 = {
            instancePath,
            schemaPath: "#/oneOf",
            keyword: "oneOf",
            params: {
              passingSchemas: passing0
            },
            message: "must match exactly one schema in oneOf"
          };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        } else {
          errors = _errs0;
          if (vErrors !== null) {
            if (_errs0) {
              vErrors.length = _errs0;
            } else {
              vErrors = null;
            }
          }
        }
        validate70.errors = vErrors;
        return errors === 0;
      }
      function validate79(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!(key0 === "alignment" || key0 === "verticalAlignment" || key0 === "width" || key0 === "wrapWord" || key0 === "truncate" || key0 === "paddingLeft" || key0 === "paddingRight")) {
              const err0 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          if (data.alignment !== void 0) {
            if (!validate72(data.alignment, {
              instancePath: instancePath + "/alignment",
              parentData: data,
              parentDataProperty: "alignment",
              rootData
            })) {
              vErrors = vErrors === null ? validate72.errors : vErrors.concat(validate72.errors);
              errors = vErrors.length;
            }
          }
          if (data.verticalAlignment !== void 0) {
            if (!validate74(data.verticalAlignment, {
              instancePath: instancePath + "/verticalAlignment",
              parentData: data,
              parentDataProperty: "verticalAlignment",
              rootData
            })) {
              vErrors = vErrors === null ? validate74.errors : vErrors.concat(validate74.errors);
              errors = vErrors.length;
            }
          }
          if (data.width !== void 0) {
            let data2 = data.width;
            if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
              const err1 = {
                instancePath: instancePath + "/width",
                schemaPath: "#/properties/width/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err1];
              } else {
                vErrors.push(err1);
              }
              errors++;
            }
            if (typeof data2 == "number" && isFinite(data2)) {
              if (data2 < 1 || isNaN(data2)) {
                const err2 = {
                  instancePath: instancePath + "/width",
                  schemaPath: "#/properties/width/minimum",
                  keyword: "minimum",
                  params: {
                    comparison: ">=",
                    limit: 1
                  },
                  message: "must be >= 1"
                };
                if (vErrors === null) {
                  vErrors = [err2];
                } else {
                  vErrors.push(err2);
                }
                errors++;
              }
            }
          }
          if (data.wrapWord !== void 0) {
            if (typeof data.wrapWord !== "boolean") {
              const err3 = {
                instancePath: instancePath + "/wrapWord",
                schemaPath: "#/properties/wrapWord/type",
                keyword: "type",
                params: {
                  type: "boolean"
                },
                message: "must be boolean"
              };
              if (vErrors === null) {
                vErrors = [err3];
              } else {
                vErrors.push(err3);
              }
              errors++;
            }
          }
          if (data.truncate !== void 0) {
            let data4 = data.truncate;
            if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
              const err4 = {
                instancePath: instancePath + "/truncate",
                schemaPath: "#/properties/truncate/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err4];
              } else {
                vErrors.push(err4);
              }
              errors++;
            }
          }
          if (data.paddingLeft !== void 0) {
            let data5 = data.paddingLeft;
            if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
              const err5 = {
                instancePath: instancePath + "/paddingLeft",
                schemaPath: "#/properties/paddingLeft/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err5];
              } else {
                vErrors.push(err5);
              }
              errors++;
            }
          }
          if (data.paddingRight !== void 0) {
            let data6 = data.paddingRight;
            if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
              const err6 = {
                instancePath: instancePath + "/paddingRight",
                schemaPath: "#/properties/paddingRight/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err6];
              } else {
                vErrors.push(err6);
              }
              errors++;
            }
          }
        } else {
          const err7 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
        validate79.errors = vErrors;
        return errors === 0;
      }
      function validate84(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (typeof data !== "string") {
          const err0 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "string"
            },
            message: "must be string"
          };
          if (vErrors === null) {
            vErrors = [err0];
          } else {
            vErrors.push(err0);
          }
          errors++;
        }
        if (!(data === "top" || data === "middle" || data === "bottom")) {
          const err1 = {
            instancePath,
            schemaPath: "#/enum",
            keyword: "enum",
            params: {
              allowedValues: schema21.enum
            },
            message: "must be equal to one of the allowed values"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        validate84.errors = vErrors;
        return errors === 0;
      }
      function validate43(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        ;
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!(key0 === "border" || key0 === "header" || key0 === "columns" || key0 === "columnDefault" || key0 === "drawVerticalLine" || key0 === "drawHorizontalLine" || key0 === "singleLine" || key0 === "spanningCells")) {
              const err0 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          if (data.border !== void 0) {
            if (!validate45(data.border, {
              instancePath: instancePath + "/border",
              parentData: data,
              parentDataProperty: "border",
              rootData
            })) {
              vErrors = vErrors === null ? validate45.errors : vErrors.concat(validate45.errors);
              errors = vErrors.length;
            }
          }
          if (data.header !== void 0) {
            let data1 = data.header;
            if (data1 && typeof data1 == "object" && !Array.isArray(data1)) {
              if (data1.content === void 0) {
                const err1 = {
                  instancePath: instancePath + "/header",
                  schemaPath: "#/properties/header/required",
                  keyword: "required",
                  params: {
                    missingProperty: "content"
                  },
                  message: "must have required property 'content'"
                };
                if (vErrors === null) {
                  vErrors = [err1];
                } else {
                  vErrors.push(err1);
                }
                errors++;
              }
              for (const key1 in data1) {
                if (!(key1 === "content" || key1 === "alignment" || key1 === "wrapWord" || key1 === "truncate" || key1 === "paddingLeft" || key1 === "paddingRight")) {
                  const err2 = {
                    instancePath: instancePath + "/header",
                    schemaPath: "#/properties/header/additionalProperties",
                    keyword: "additionalProperties",
                    params: {
                      additionalProperty: key1
                    },
                    message: "must NOT have additional properties"
                  };
                  if (vErrors === null) {
                    vErrors = [err2];
                  } else {
                    vErrors.push(err2);
                  }
                  errors++;
                }
              }
              if (data1.content !== void 0) {
                if (typeof data1.content !== "string") {
                  const err3 = {
                    instancePath: instancePath + "/header/content",
                    schemaPath: "#/properties/header/properties/content/type",
                    keyword: "type",
                    params: {
                      type: "string"
                    },
                    message: "must be string"
                  };
                  if (vErrors === null) {
                    vErrors = [err3];
                  } else {
                    vErrors.push(err3);
                  }
                  errors++;
                }
              }
              if (data1.alignment !== void 0) {
                if (!validate68(data1.alignment, {
                  instancePath: instancePath + "/header/alignment",
                  parentData: data1,
                  parentDataProperty: "alignment",
                  rootData
                })) {
                  vErrors = vErrors === null ? validate68.errors : vErrors.concat(validate68.errors);
                  errors = vErrors.length;
                }
              }
              if (data1.wrapWord !== void 0) {
                if (typeof data1.wrapWord !== "boolean") {
                  const err4 = {
                    instancePath: instancePath + "/header/wrapWord",
                    schemaPath: "#/properties/header/properties/wrapWord/type",
                    keyword: "type",
                    params: {
                      type: "boolean"
                    },
                    message: "must be boolean"
                  };
                  if (vErrors === null) {
                    vErrors = [err4];
                  } else {
                    vErrors.push(err4);
                  }
                  errors++;
                }
              }
              if (data1.truncate !== void 0) {
                let data5 = data1.truncate;
                if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
                  const err5 = {
                    instancePath: instancePath + "/header/truncate",
                    schemaPath: "#/properties/header/properties/truncate/type",
                    keyword: "type",
                    params: {
                      type: "integer"
                    },
                    message: "must be integer"
                  };
                  if (vErrors === null) {
                    vErrors = [err5];
                  } else {
                    vErrors.push(err5);
                  }
                  errors++;
                }
              }
              if (data1.paddingLeft !== void 0) {
                let data6 = data1.paddingLeft;
                if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
                  const err6 = {
                    instancePath: instancePath + "/header/paddingLeft",
                    schemaPath: "#/properties/header/properties/paddingLeft/type",
                    keyword: "type",
                    params: {
                      type: "integer"
                    },
                    message: "must be integer"
                  };
                  if (vErrors === null) {
                    vErrors = [err6];
                  } else {
                    vErrors.push(err6);
                  }
                  errors++;
                }
              }
              if (data1.paddingRight !== void 0) {
                let data7 = data1.paddingRight;
                if (!(typeof data7 == "number" && (!(data7 % 1) && !isNaN(data7)) && isFinite(data7))) {
                  const err7 = {
                    instancePath: instancePath + "/header/paddingRight",
                    schemaPath: "#/properties/header/properties/paddingRight/type",
                    keyword: "type",
                    params: {
                      type: "integer"
                    },
                    message: "must be integer"
                  };
                  if (vErrors === null) {
                    vErrors = [err7];
                  } else {
                    vErrors.push(err7);
                  }
                  errors++;
                }
              }
            } else {
              const err8 = {
                instancePath: instancePath + "/header",
                schemaPath: "#/properties/header/type",
                keyword: "type",
                params: {
                  type: "object"
                },
                message: "must be object"
              };
              if (vErrors === null) {
                vErrors = [err8];
              } else {
                vErrors.push(err8);
              }
              errors++;
            }
          }
          if (data.columns !== void 0) {
            if (!validate70(data.columns, {
              instancePath: instancePath + "/columns",
              parentData: data,
              parentDataProperty: "columns",
              rootData
            })) {
              vErrors = vErrors === null ? validate70.errors : vErrors.concat(validate70.errors);
              errors = vErrors.length;
            }
          }
          if (data.columnDefault !== void 0) {
            if (!validate79(data.columnDefault, {
              instancePath: instancePath + "/columnDefault",
              parentData: data,
              parentDataProperty: "columnDefault",
              rootData
            })) {
              vErrors = vErrors === null ? validate79.errors : vErrors.concat(validate79.errors);
              errors = vErrors.length;
            }
          }
          if (data.drawVerticalLine !== void 0) {
            if (typeof data.drawVerticalLine != "function") {
              const err9 = {
                instancePath: instancePath + "/drawVerticalLine",
                schemaPath: "#/properties/drawVerticalLine/typeof",
                keyword: "typeof",
                params: {},
                message: 'must pass "typeof" keyword validation'
              };
              if (vErrors === null) {
                vErrors = [err9];
              } else {
                vErrors.push(err9);
              }
              errors++;
            }
          }
          if (data.drawHorizontalLine !== void 0) {
            if (typeof data.drawHorizontalLine != "function") {
              const err10 = {
                instancePath: instancePath + "/drawHorizontalLine",
                schemaPath: "#/properties/drawHorizontalLine/typeof",
                keyword: "typeof",
                params: {},
                message: 'must pass "typeof" keyword validation'
              };
              if (vErrors === null) {
                vErrors = [err10];
              } else {
                vErrors.push(err10);
              }
              errors++;
            }
          }
          if (data.singleLine !== void 0) {
            if (typeof data.singleLine != "boolean") {
              const err11 = {
                instancePath: instancePath + "/singleLine",
                schemaPath: "#/properties/singleLine/typeof",
                keyword: "typeof",
                params: {},
                message: 'must pass "typeof" keyword validation'
              };
              if (vErrors === null) {
                vErrors = [err11];
              } else {
                vErrors.push(err11);
              }
              errors++;
            }
          }
          if (data.spanningCells !== void 0) {
            let data13 = data.spanningCells;
            if (Array.isArray(data13)) {
              const len0 = data13.length;
              for (let i0 = 0; i0 < len0; i0++) {
                let data14 = data13[i0];
                if (data14 && typeof data14 == "object" && !Array.isArray(data14)) {
                  if (data14.row === void 0) {
                    const err12 = {
                      instancePath: instancePath + "/spanningCells/" + i0,
                      schemaPath: "#/properties/spanningCells/items/required",
                      keyword: "required",
                      params: {
                        missingProperty: "row"
                      },
                      message: "must have required property 'row'"
                    };
                    if (vErrors === null) {
                      vErrors = [err12];
                    } else {
                      vErrors.push(err12);
                    }
                    errors++;
                  }
                  if (data14.col === void 0) {
                    const err13 = {
                      instancePath: instancePath + "/spanningCells/" + i0,
                      schemaPath: "#/properties/spanningCells/items/required",
                      keyword: "required",
                      params: {
                        missingProperty: "col"
                      },
                      message: "must have required property 'col'"
                    };
                    if (vErrors === null) {
                      vErrors = [err13];
                    } else {
                      vErrors.push(err13);
                    }
                    errors++;
                  }
                  for (const key2 in data14) {
                    if (!func8.call(schema13.properties.spanningCells.items.properties, key2)) {
                      const err14 = {
                        instancePath: instancePath + "/spanningCells/" + i0,
                        schemaPath: "#/properties/spanningCells/items/additionalProperties",
                        keyword: "additionalProperties",
                        params: {
                          additionalProperty: key2
                        },
                        message: "must NOT have additional properties"
                      };
                      if (vErrors === null) {
                        vErrors = [err14];
                      } else {
                        vErrors.push(err14);
                      }
                      errors++;
                    }
                  }
                  if (data14.col !== void 0) {
                    let data15 = data14.col;
                    if (!(typeof data15 == "number" && (!(data15 % 1) && !isNaN(data15)) && isFinite(data15))) {
                      const err15 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/col",
                        schemaPath: "#/properties/spanningCells/items/properties/col/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err15];
                      } else {
                        vErrors.push(err15);
                      }
                      errors++;
                    }
                    if (typeof data15 == "number" && isFinite(data15)) {
                      if (data15 < 0 || isNaN(data15)) {
                        const err16 = {
                          instancePath: instancePath + "/spanningCells/" + i0 + "/col",
                          schemaPath: "#/properties/spanningCells/items/properties/col/minimum",
                          keyword: "minimum",
                          params: {
                            comparison: ">=",
                            limit: 0
                          },
                          message: "must be >= 0"
                        };
                        if (vErrors === null) {
                          vErrors = [err16];
                        } else {
                          vErrors.push(err16);
                        }
                        errors++;
                      }
                    }
                  }
                  if (data14.row !== void 0) {
                    let data16 = data14.row;
                    if (!(typeof data16 == "number" && (!(data16 % 1) && !isNaN(data16)) && isFinite(data16))) {
                      const err17 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/row",
                        schemaPath: "#/properties/spanningCells/items/properties/row/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err17];
                      } else {
                        vErrors.push(err17);
                      }
                      errors++;
                    }
                    if (typeof data16 == "number" && isFinite(data16)) {
                      if (data16 < 0 || isNaN(data16)) {
                        const err18 = {
                          instancePath: instancePath + "/spanningCells/" + i0 + "/row",
                          schemaPath: "#/properties/spanningCells/items/properties/row/minimum",
                          keyword: "minimum",
                          params: {
                            comparison: ">=",
                            limit: 0
                          },
                          message: "must be >= 0"
                        };
                        if (vErrors === null) {
                          vErrors = [err18];
                        } else {
                          vErrors.push(err18);
                        }
                        errors++;
                      }
                    }
                  }
                  if (data14.colSpan !== void 0) {
                    let data17 = data14.colSpan;
                    if (!(typeof data17 == "number" && (!(data17 % 1) && !isNaN(data17)) && isFinite(data17))) {
                      const err19 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/colSpan",
                        schemaPath: "#/properties/spanningCells/items/properties/colSpan/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err19];
                      } else {
                        vErrors.push(err19);
                      }
                      errors++;
                    }
                    if (typeof data17 == "number" && isFinite(data17)) {
                      if (data17 < 1 || isNaN(data17)) {
                        const err20 = {
                          instancePath: instancePath + "/spanningCells/" + i0 + "/colSpan",
                          schemaPath: "#/properties/spanningCells/items/properties/colSpan/minimum",
                          keyword: "minimum",
                          params: {
                            comparison: ">=",
                            limit: 1
                          },
                          message: "must be >= 1"
                        };
                        if (vErrors === null) {
                          vErrors = [err20];
                        } else {
                          vErrors.push(err20);
                        }
                        errors++;
                      }
                    }
                  }
                  if (data14.rowSpan !== void 0) {
                    let data18 = data14.rowSpan;
                    if (!(typeof data18 == "number" && (!(data18 % 1) && !isNaN(data18)) && isFinite(data18))) {
                      const err21 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/rowSpan",
                        schemaPath: "#/properties/spanningCells/items/properties/rowSpan/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err21];
                      } else {
                        vErrors.push(err21);
                      }
                      errors++;
                    }
                    if (typeof data18 == "number" && isFinite(data18)) {
                      if (data18 < 1 || isNaN(data18)) {
                        const err22 = {
                          instancePath: instancePath + "/spanningCells/" + i0 + "/rowSpan",
                          schemaPath: "#/properties/spanningCells/items/properties/rowSpan/minimum",
                          keyword: "minimum",
                          params: {
                            comparison: ">=",
                            limit: 1
                          },
                          message: "must be >= 1"
                        };
                        if (vErrors === null) {
                          vErrors = [err22];
                        } else {
                          vErrors.push(err22);
                        }
                        errors++;
                      }
                    }
                  }
                  if (data14.alignment !== void 0) {
                    if (!validate68(data14.alignment, {
                      instancePath: instancePath + "/spanningCells/" + i0 + "/alignment",
                      parentData: data14,
                      parentDataProperty: "alignment",
                      rootData
                    })) {
                      vErrors = vErrors === null ? validate68.errors : vErrors.concat(validate68.errors);
                      errors = vErrors.length;
                    }
                  }
                  if (data14.verticalAlignment !== void 0) {
                    if (!validate84(data14.verticalAlignment, {
                      instancePath: instancePath + "/spanningCells/" + i0 + "/verticalAlignment",
                      parentData: data14,
                      parentDataProperty: "verticalAlignment",
                      rootData
                    })) {
                      vErrors = vErrors === null ? validate84.errors : vErrors.concat(validate84.errors);
                      errors = vErrors.length;
                    }
                  }
                  if (data14.wrapWord !== void 0) {
                    if (typeof data14.wrapWord !== "boolean") {
                      const err23 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/wrapWord",
                        schemaPath: "#/properties/spanningCells/items/properties/wrapWord/type",
                        keyword: "type",
                        params: {
                          type: "boolean"
                        },
                        message: "must be boolean"
                      };
                      if (vErrors === null) {
                        vErrors = [err23];
                      } else {
                        vErrors.push(err23);
                      }
                      errors++;
                    }
                  }
                  if (data14.truncate !== void 0) {
                    let data22 = data14.truncate;
                    if (!(typeof data22 == "number" && (!(data22 % 1) && !isNaN(data22)) && isFinite(data22))) {
                      const err24 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/truncate",
                        schemaPath: "#/properties/spanningCells/items/properties/truncate/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err24];
                      } else {
                        vErrors.push(err24);
                      }
                      errors++;
                    }
                  }
                  if (data14.paddingLeft !== void 0) {
                    let data23 = data14.paddingLeft;
                    if (!(typeof data23 == "number" && (!(data23 % 1) && !isNaN(data23)) && isFinite(data23))) {
                      const err25 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/paddingLeft",
                        schemaPath: "#/properties/spanningCells/items/properties/paddingLeft/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err25];
                      } else {
                        vErrors.push(err25);
                      }
                      errors++;
                    }
                  }
                  if (data14.paddingRight !== void 0) {
                    let data24 = data14.paddingRight;
                    if (!(typeof data24 == "number" && (!(data24 % 1) && !isNaN(data24)) && isFinite(data24))) {
                      const err26 = {
                        instancePath: instancePath + "/spanningCells/" + i0 + "/paddingRight",
                        schemaPath: "#/properties/spanningCells/items/properties/paddingRight/type",
                        keyword: "type",
                        params: {
                          type: "integer"
                        },
                        message: "must be integer"
                      };
                      if (vErrors === null) {
                        vErrors = [err26];
                      } else {
                        vErrors.push(err26);
                      }
                      errors++;
                    }
                  }
                } else {
                  const err27 = {
                    instancePath: instancePath + "/spanningCells/" + i0,
                    schemaPath: "#/properties/spanningCells/items/type",
                    keyword: "type",
                    params: {
                      type: "object"
                    },
                    message: "must be object"
                  };
                  if (vErrors === null) {
                    vErrors = [err27];
                  } else {
                    vErrors.push(err27);
                  }
                  errors++;
                }
              }
            } else {
              const err28 = {
                instancePath: instancePath + "/spanningCells",
                schemaPath: "#/properties/spanningCells/type",
                keyword: "type",
                params: {
                  type: "array"
                },
                message: "must be array"
              };
              if (vErrors === null) {
                vErrors = [err28];
              } else {
                vErrors.push(err28);
              }
              errors++;
            }
          }
        } else {
          const err29 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err29];
          } else {
            vErrors.push(err29);
          }
          errors++;
        }
        validate43.errors = vErrors;
        return errors === 0;
      }
      exports["streamConfig.json"] = validate86;
      function validate87(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!func8.call(schema15.properties, key0)) {
              const err0 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          if (data.topBody !== void 0) {
            if (!validate46(data.topBody, {
              instancePath: instancePath + "/topBody",
              parentData: data,
              parentDataProperty: "topBody",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.topJoin !== void 0) {
            if (!validate46(data.topJoin, {
              instancePath: instancePath + "/topJoin",
              parentData: data,
              parentDataProperty: "topJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.topLeft !== void 0) {
            if (!validate46(data.topLeft, {
              instancePath: instancePath + "/topLeft",
              parentData: data,
              parentDataProperty: "topLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.topRight !== void 0) {
            if (!validate46(data.topRight, {
              instancePath: instancePath + "/topRight",
              parentData: data,
              parentDataProperty: "topRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomBody !== void 0) {
            if (!validate46(data.bottomBody, {
              instancePath: instancePath + "/bottomBody",
              parentData: data,
              parentDataProperty: "bottomBody",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomJoin !== void 0) {
            if (!validate46(data.bottomJoin, {
              instancePath: instancePath + "/bottomJoin",
              parentData: data,
              parentDataProperty: "bottomJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomLeft !== void 0) {
            if (!validate46(data.bottomLeft, {
              instancePath: instancePath + "/bottomLeft",
              parentData: data,
              parentDataProperty: "bottomLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bottomRight !== void 0) {
            if (!validate46(data.bottomRight, {
              instancePath: instancePath + "/bottomRight",
              parentData: data,
              parentDataProperty: "bottomRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bodyLeft !== void 0) {
            if (!validate46(data.bodyLeft, {
              instancePath: instancePath + "/bodyLeft",
              parentData: data,
              parentDataProperty: "bodyLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bodyRight !== void 0) {
            if (!validate46(data.bodyRight, {
              instancePath: instancePath + "/bodyRight",
              parentData: data,
              parentDataProperty: "bodyRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.bodyJoin !== void 0) {
            if (!validate46(data.bodyJoin, {
              instancePath: instancePath + "/bodyJoin",
              parentData: data,
              parentDataProperty: "bodyJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.headerJoin !== void 0) {
            if (!validate46(data.headerJoin, {
              instancePath: instancePath + "/headerJoin",
              parentData: data,
              parentDataProperty: "headerJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinBody !== void 0) {
            if (!validate46(data.joinBody, {
              instancePath: instancePath + "/joinBody",
              parentData: data,
              parentDataProperty: "joinBody",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinLeft !== void 0) {
            if (!validate46(data.joinLeft, {
              instancePath: instancePath + "/joinLeft",
              parentData: data,
              parentDataProperty: "joinLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinRight !== void 0) {
            if (!validate46(data.joinRight, {
              instancePath: instancePath + "/joinRight",
              parentData: data,
              parentDataProperty: "joinRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinJoin !== void 0) {
            if (!validate46(data.joinJoin, {
              instancePath: instancePath + "/joinJoin",
              parentData: data,
              parentDataProperty: "joinJoin",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleUp !== void 0) {
            if (!validate46(data.joinMiddleUp, {
              instancePath: instancePath + "/joinMiddleUp",
              parentData: data,
              parentDataProperty: "joinMiddleUp",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleDown !== void 0) {
            if (!validate46(data.joinMiddleDown, {
              instancePath: instancePath + "/joinMiddleDown",
              parentData: data,
              parentDataProperty: "joinMiddleDown",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleLeft !== void 0) {
            if (!validate46(data.joinMiddleLeft, {
              instancePath: instancePath + "/joinMiddleLeft",
              parentData: data,
              parentDataProperty: "joinMiddleLeft",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
          if (data.joinMiddleRight !== void 0) {
            if (!validate46(data.joinMiddleRight, {
              instancePath: instancePath + "/joinMiddleRight",
              parentData: data,
              parentDataProperty: "joinMiddleRight",
              rootData
            })) {
              vErrors = vErrors === null ? validate46.errors : vErrors.concat(validate46.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err1 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        validate87.errors = vErrors;
        return errors === 0;
      }
      function validate109(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        const _errs0 = errors;
        let valid0 = false;
        let passing0 = null;
        const _errs1 = errors;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!pattern0.test(key0)) {
              const err0 = {
                instancePath,
                schemaPath: "#/oneOf/0/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          for (const key1 in data) {
            if (pattern0.test(key1)) {
              if (!validate71(data[key1], {
                instancePath: instancePath + "/" + key1.replace(/~/g, "~0").replace(/\//g, "~1"),
                parentData: data,
                parentDataProperty: key1,
                rootData
              })) {
                vErrors = vErrors === null ? validate71.errors : vErrors.concat(validate71.errors);
                errors = vErrors.length;
              }
            }
          }
        } else {
          const err1 = {
            instancePath,
            schemaPath: "#/oneOf/0/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err1];
          } else {
            vErrors.push(err1);
          }
          errors++;
        }
        var _valid0 = _errs1 === errors;
        if (_valid0) {
          valid0 = true;
          passing0 = 0;
        }
        const _errs5 = errors;
        if (Array.isArray(data)) {
          const len0 = data.length;
          for (let i0 = 0; i0 < len0; i0++) {
            if (!validate71(data[i0], {
              instancePath: instancePath + "/" + i0,
              parentData: data,
              parentDataProperty: i0,
              rootData
            })) {
              vErrors = vErrors === null ? validate71.errors : vErrors.concat(validate71.errors);
              errors = vErrors.length;
            }
          }
        } else {
          const err2 = {
            instancePath,
            schemaPath: "#/oneOf/1/type",
            keyword: "type",
            params: {
              type: "array"
            },
            message: "must be array"
          };
          if (vErrors === null) {
            vErrors = [err2];
          } else {
            vErrors.push(err2);
          }
          errors++;
        }
        var _valid0 = _errs5 === errors;
        if (_valid0 && valid0) {
          valid0 = false;
          passing0 = [passing0, 1];
        } else {
          if (_valid0) {
            valid0 = true;
            passing0 = 1;
          }
        }
        if (!valid0) {
          const err3 = {
            instancePath,
            schemaPath: "#/oneOf",
            keyword: "oneOf",
            params: {
              passingSchemas: passing0
            },
            message: "must match exactly one schema in oneOf"
          };
          if (vErrors === null) {
            vErrors = [err3];
          } else {
            vErrors.push(err3);
          }
          errors++;
        } else {
          errors = _errs0;
          if (vErrors !== null) {
            if (_errs0) {
              vErrors.length = _errs0;
            } else {
              vErrors = null;
            }
          }
        }
        validate109.errors = vErrors;
        return errors === 0;
      }
      function validate113(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          for (const key0 in data) {
            if (!(key0 === "alignment" || key0 === "verticalAlignment" || key0 === "width" || key0 === "wrapWord" || key0 === "truncate" || key0 === "paddingLeft" || key0 === "paddingRight")) {
              const err0 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err0];
              } else {
                vErrors.push(err0);
              }
              errors++;
            }
          }
          if (data.alignment !== void 0) {
            if (!validate72(data.alignment, {
              instancePath: instancePath + "/alignment",
              parentData: data,
              parentDataProperty: "alignment",
              rootData
            })) {
              vErrors = vErrors === null ? validate72.errors : vErrors.concat(validate72.errors);
              errors = vErrors.length;
            }
          }
          if (data.verticalAlignment !== void 0) {
            if (!validate74(data.verticalAlignment, {
              instancePath: instancePath + "/verticalAlignment",
              parentData: data,
              parentDataProperty: "verticalAlignment",
              rootData
            })) {
              vErrors = vErrors === null ? validate74.errors : vErrors.concat(validate74.errors);
              errors = vErrors.length;
            }
          }
          if (data.width !== void 0) {
            let data2 = data.width;
            if (!(typeof data2 == "number" && (!(data2 % 1) && !isNaN(data2)) && isFinite(data2))) {
              const err1 = {
                instancePath: instancePath + "/width",
                schemaPath: "#/properties/width/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err1];
              } else {
                vErrors.push(err1);
              }
              errors++;
            }
            if (typeof data2 == "number" && isFinite(data2)) {
              if (data2 < 1 || isNaN(data2)) {
                const err2 = {
                  instancePath: instancePath + "/width",
                  schemaPath: "#/properties/width/minimum",
                  keyword: "minimum",
                  params: {
                    comparison: ">=",
                    limit: 1
                  },
                  message: "must be >= 1"
                };
                if (vErrors === null) {
                  vErrors = [err2];
                } else {
                  vErrors.push(err2);
                }
                errors++;
              }
            }
          }
          if (data.wrapWord !== void 0) {
            if (typeof data.wrapWord !== "boolean") {
              const err3 = {
                instancePath: instancePath + "/wrapWord",
                schemaPath: "#/properties/wrapWord/type",
                keyword: "type",
                params: {
                  type: "boolean"
                },
                message: "must be boolean"
              };
              if (vErrors === null) {
                vErrors = [err3];
              } else {
                vErrors.push(err3);
              }
              errors++;
            }
          }
          if (data.truncate !== void 0) {
            let data4 = data.truncate;
            if (!(typeof data4 == "number" && (!(data4 % 1) && !isNaN(data4)) && isFinite(data4))) {
              const err4 = {
                instancePath: instancePath + "/truncate",
                schemaPath: "#/properties/truncate/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err4];
              } else {
                vErrors.push(err4);
              }
              errors++;
            }
          }
          if (data.paddingLeft !== void 0) {
            let data5 = data.paddingLeft;
            if (!(typeof data5 == "number" && (!(data5 % 1) && !isNaN(data5)) && isFinite(data5))) {
              const err5 = {
                instancePath: instancePath + "/paddingLeft",
                schemaPath: "#/properties/paddingLeft/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err5];
              } else {
                vErrors.push(err5);
              }
              errors++;
            }
          }
          if (data.paddingRight !== void 0) {
            let data6 = data.paddingRight;
            if (!(typeof data6 == "number" && (!(data6 % 1) && !isNaN(data6)) && isFinite(data6))) {
              const err6 = {
                instancePath: instancePath + "/paddingRight",
                schemaPath: "#/properties/paddingRight/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err6];
              } else {
                vErrors.push(err6);
              }
              errors++;
            }
          }
        } else {
          const err7 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err7];
          } else {
            vErrors.push(err7);
          }
          errors++;
        }
        validate113.errors = vErrors;
        return errors === 0;
      }
      function validate86(data, { instancePath = "", parentData, parentDataProperty, rootData = data } = {}) {
        ;
        let vErrors = null;
        let errors = 0;
        if (data && typeof data == "object" && !Array.isArray(data)) {
          if (data.columnDefault === void 0) {
            const err0 = {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: {
                missingProperty: "columnDefault"
              },
              message: "must have required property 'columnDefault'"
            };
            if (vErrors === null) {
              vErrors = [err0];
            } else {
              vErrors.push(err0);
            }
            errors++;
          }
          if (data.columnCount === void 0) {
            const err1 = {
              instancePath,
              schemaPath: "#/required",
              keyword: "required",
              params: {
                missingProperty: "columnCount"
              },
              message: "must have required property 'columnCount'"
            };
            if (vErrors === null) {
              vErrors = [err1];
            } else {
              vErrors.push(err1);
            }
            errors++;
          }
          for (const key0 in data) {
            if (!(key0 === "border" || key0 === "columns" || key0 === "columnDefault" || key0 === "columnCount" || key0 === "drawVerticalLine")) {
              const err2 = {
                instancePath,
                schemaPath: "#/additionalProperties",
                keyword: "additionalProperties",
                params: {
                  additionalProperty: key0
                },
                message: "must NOT have additional properties"
              };
              if (vErrors === null) {
                vErrors = [err2];
              } else {
                vErrors.push(err2);
              }
              errors++;
            }
          }
          if (data.border !== void 0) {
            if (!validate87(data.border, {
              instancePath: instancePath + "/border",
              parentData: data,
              parentDataProperty: "border",
              rootData
            })) {
              vErrors = vErrors === null ? validate87.errors : vErrors.concat(validate87.errors);
              errors = vErrors.length;
            }
          }
          if (data.columns !== void 0) {
            if (!validate109(data.columns, {
              instancePath: instancePath + "/columns",
              parentData: data,
              parentDataProperty: "columns",
              rootData
            })) {
              vErrors = vErrors === null ? validate109.errors : vErrors.concat(validate109.errors);
              errors = vErrors.length;
            }
          }
          if (data.columnDefault !== void 0) {
            if (!validate113(data.columnDefault, {
              instancePath: instancePath + "/columnDefault",
              parentData: data,
              parentDataProperty: "columnDefault",
              rootData
            })) {
              vErrors = vErrors === null ? validate113.errors : vErrors.concat(validate113.errors);
              errors = vErrors.length;
            }
          }
          if (data.columnCount !== void 0) {
            let data3 = data.columnCount;
            if (!(typeof data3 == "number" && (!(data3 % 1) && !isNaN(data3)) && isFinite(data3))) {
              const err3 = {
                instancePath: instancePath + "/columnCount",
                schemaPath: "#/properties/columnCount/type",
                keyword: "type",
                params: {
                  type: "integer"
                },
                message: "must be integer"
              };
              if (vErrors === null) {
                vErrors = [err3];
              } else {
                vErrors.push(err3);
              }
              errors++;
            }
            if (typeof data3 == "number" && isFinite(data3)) {
              if (data3 < 1 || isNaN(data3)) {
                const err4 = {
                  instancePath: instancePath + "/columnCount",
                  schemaPath: "#/properties/columnCount/minimum",
                  keyword: "minimum",
                  params: {
                    comparison: ">=",
                    limit: 1
                  },
                  message: "must be >= 1"
                };
                if (vErrors === null) {
                  vErrors = [err4];
                } else {
                  vErrors.push(err4);
                }
                errors++;
              }
            }
          }
          if (data.drawVerticalLine !== void 0) {
            if (typeof data.drawVerticalLine != "function") {
              const err5 = {
                instancePath: instancePath + "/drawVerticalLine",
                schemaPath: "#/properties/drawVerticalLine/typeof",
                keyword: "typeof",
                params: {},
                message: 'must pass "typeof" keyword validation'
              };
              if (vErrors === null) {
                vErrors = [err5];
              } else {
                vErrors.push(err5);
              }
              errors++;
            }
          }
        } else {
          const err6 = {
            instancePath,
            schemaPath: "#/type",
            keyword: "type",
            params: {
              type: "object"
            },
            message: "must be object"
          };
          if (vErrors === null) {
            vErrors = [err6];
          } else {
            vErrors.push(err6);
          }
          errors++;
        }
        validate86.errors = vErrors;
        return errors === 0;
      }
    }
  });

  // node_modules/table/dist/src/validateConfig.js
  var require_validateConfig = __commonJS({
    "node_modules/table/dist/src/validateConfig.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.validateConfig = void 0;
      var validators_1 = __importDefault(require_validators());
      var validateConfig = (schemaId, config) => {
        const validate = validators_1.default[schemaId];
        if (!validate(config) && validate.errors) {
          const errors = validate.errors.map((error3) => {
            return {
              message: error3.message,
              params: error3.params,
              schemaPath: error3.schemaPath
            };
          });
          console.log("config", config);
          console.log("errors", errors);
          throw new Error("Invalid config.");
        }
      };
      exports.validateConfig = validateConfig;
    }
  });

  // node_modules/table/dist/src/makeStreamConfig.js
  var require_makeStreamConfig = __commonJS({
    "node_modules/table/dist/src/makeStreamConfig.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.makeStreamConfig = void 0;
      var utils_1 = require_utils();
      var validateConfig_1 = require_validateConfig();
      var makeColumnsConfig = (columnCount, columns = {}, columnDefault) => {
        return Array.from({ length: columnCount }).map((_, index3) => {
          return {
            alignment: "left",
            paddingLeft: 1,
            paddingRight: 1,
            truncate: Number.POSITIVE_INFINITY,
            verticalAlignment: "top",
            wrapWord: false,
            ...columnDefault,
            ...columns[index3]
          };
        });
      };
      var makeStreamConfig = (config) => {
        (0, validateConfig_1.validateConfig)("streamConfig.json", config);
        if (config.columnDefault.width === void 0) {
          throw new Error("Must provide config.columnDefault.width when creating a stream.");
        }
        return {
          drawVerticalLine: () => {
            return true;
          },
          ...config,
          border: (0, utils_1.makeBorderConfig)(config.border),
          columns: makeColumnsConfig(config.columnCount, config.columns, config.columnDefault)
        };
      };
      exports.makeStreamConfig = makeStreamConfig;
    }
  });

  // node_modules/table/dist/src/mapDataUsingRowHeights.js
  var require_mapDataUsingRowHeights = __commonJS({
    "node_modules/table/dist/src/mapDataUsingRowHeights.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.mapDataUsingRowHeights = exports.padCellVertically = void 0;
      var utils_1 = require_utils();
      var wrapCell_1 = require_wrapCell();
      var createEmptyStrings = (length4) => {
        return new Array(length4).fill("");
      };
      var padCellVertically = (lines2, rowHeight, verticalAlignment) => {
        const availableLines = rowHeight - lines2.length;
        if (verticalAlignment === "top") {
          return [...lines2, ...createEmptyStrings(availableLines)];
        }
        if (verticalAlignment === "bottom") {
          return [...createEmptyStrings(availableLines), ...lines2];
        }
        return [
          ...createEmptyStrings(Math.floor(availableLines / 2)),
          ...lines2,
          ...createEmptyStrings(Math.ceil(availableLines / 2))
        ];
      };
      exports.padCellVertically = padCellVertically;
      var mapDataUsingRowHeights = (unmappedRows, rowHeights, config) => {
        const nColumns = unmappedRows[0].length;
        const mappedRows = unmappedRows.map((unmappedRow, unmappedRowIndex) => {
          const outputRowHeight = rowHeights[unmappedRowIndex];
          const outputRow = Array.from({ length: outputRowHeight }, () => {
            return new Array(nColumns).fill("");
          });
          unmappedRow.forEach((cell, cellIndex) => {
            var _a;
            const containingRange = (_a = config.spanningCellManager) === null || _a === void 0 ? void 0 : _a.getContainingRange({
              col: cellIndex,
              row: unmappedRowIndex
            });
            if (containingRange) {
              containingRange.extractCellContent(unmappedRowIndex).forEach((cellLine, cellLineIndex) => {
                outputRow[cellLineIndex][cellIndex] = cellLine;
              });
              return;
            }
            const cellLines = (0, wrapCell_1.wrapCell)(cell, config.columns[cellIndex].width, config.columns[cellIndex].wrapWord);
            const paddedCellLines = (0, exports.padCellVertically)(cellLines, outputRowHeight, config.columns[cellIndex].verticalAlignment);
            paddedCellLines.forEach((cellLine, cellLineIndex) => {
              outputRow[cellLineIndex][cellIndex] = cellLine;
            });
          });
          return outputRow;
        });
        return (0, utils_1.flatten)(mappedRows);
      };
      exports.mapDataUsingRowHeights = mapDataUsingRowHeights;
    }
  });

  // node_modules/table/dist/src/padTableData.js
  var require_padTableData = __commonJS({
    "node_modules/table/dist/src/padTableData.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.padTableData = exports.padString = void 0;
      var padString = (input, paddingLeft, paddingRight) => {
        return " ".repeat(paddingLeft) + input + " ".repeat(paddingRight);
      };
      exports.padString = padString;
      var padTableData = (rows, config) => {
        return rows.map((cells, rowIndex) => {
          return cells.map((cell, cellIndex) => {
            var _a;
            const containingRange = (_a = config.spanningCellManager) === null || _a === void 0 ? void 0 : _a.getContainingRange({
              col: cellIndex,
              row: rowIndex
            }, { mapped: true });
            if (containingRange) {
              return cell;
            }
            const { paddingLeft, paddingRight } = config.columns[cellIndex];
            return (0, exports.padString)(cell, paddingLeft, paddingRight);
          });
        });
      };
      exports.padTableData = padTableData;
    }
  });

  // node_modules/table/dist/src/stringifyTableData.js
  var require_stringifyTableData = __commonJS({
    "node_modules/table/dist/src/stringifyTableData.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.stringifyTableData = void 0;
      var utils_1 = require_utils();
      var stringifyTableData = (rows) => {
        return rows.map((cells) => {
          return cells.map((cell) => {
            return (0, utils_1.normalizeString)(String(cell));
          });
        });
      };
      exports.stringifyTableData = stringifyTableData;
    }
  });

  // node_modules/lodash.truncate/index.js
  var require_lodash = __commonJS({
    "node_modules/lodash.truncate/index.js"(exports, module) {
      var DEFAULT_TRUNC_LENGTH = 30;
      var DEFAULT_TRUNC_OMISSION = "...";
      var INFINITY = 1 / 0;
      var MAX_INTEGER = 17976931348623157e292;
      var NAN = 0 / 0;
      var regexpTag = "[object RegExp]";
      var symbolTag = "[object Symbol]";
      var reTrim = /^\s+|\s+$/g;
      var reFlags = /\w*$/;
      var reIsBadHex = /^[-+]0x[0-9a-f]+$/i;
      var reIsBinary = /^0b[01]+$/i;
      var reIsOctal = /^0o[0-7]+$/i;
      var rsAstralRange = "\\ud800-\\udfff";
      var rsComboMarksRange = "\\u0300-\\u036f\\ufe20-\\ufe23";
      var rsComboSymbolsRange = "\\u20d0-\\u20f0";
      var rsVarRange = "\\ufe0e\\ufe0f";
      var rsAstral = "[" + rsAstralRange + "]";
      var rsCombo = "[" + rsComboMarksRange + rsComboSymbolsRange + "]";
      var rsFitz = "\\ud83c[\\udffb-\\udfff]";
      var rsModifier = "(?:" + rsCombo + "|" + rsFitz + ")";
      var rsNonAstral = "[^" + rsAstralRange + "]";
      var rsRegional = "(?:\\ud83c[\\udde6-\\uddff]){2}";
      var rsSurrPair = "[\\ud800-\\udbff][\\udc00-\\udfff]";
      var rsZWJ = "\\u200d";
      var reOptMod = rsModifier + "?";
      var rsOptVar = "[" + rsVarRange + "]?";
      var rsOptJoin = "(?:" + rsZWJ + "(?:" + [rsNonAstral, rsRegional, rsSurrPair].join("|") + ")" + rsOptVar + reOptMod + ")*";
      var rsSeq = rsOptVar + reOptMod + rsOptJoin;
      var rsSymbol = "(?:" + [rsNonAstral + rsCombo + "?", rsCombo, rsRegional, rsSurrPair, rsAstral].join("|") + ")";
      var reUnicode = RegExp(rsFitz + "(?=" + rsFitz + ")|" + rsSymbol + rsSeq, "g");
      var reHasUnicode = RegExp("[" + rsZWJ + rsAstralRange + rsComboMarksRange + rsComboSymbolsRange + rsVarRange + "]");
      var freeParseInt = parseInt;
      var freeGlobal = typeof global == "object" && global && global.Object === Object && global;
      var freeSelf = typeof self == "object" && self && self.Object === Object && self;
      var root = freeGlobal || freeSelf || Function("return this")();
      var freeExports = typeof exports == "object" && exports && !exports.nodeType && exports;
      var freeModule = freeExports && typeof module == "object" && module && !module.nodeType && module;
      var moduleExports = freeModule && freeModule.exports === freeExports;
      var freeProcess = moduleExports && freeGlobal.process;
      var nodeUtil = function() {
        try {
          return freeProcess && freeProcess.binding("util");
        } catch (e) {
        }
      }();
      var nodeIsRegExp = nodeUtil && nodeUtil.isRegExp;
      var asciiSize = baseProperty("length");
      function asciiToArray(string) {
        return string.split("");
      }
      function baseProperty(key) {
        return function(object) {
          return object == null ? void 0 : object[key];
        };
      }
      function baseUnary(func) {
        return function(value) {
          return func(value);
        };
      }
      function hasUnicode(string) {
        return reHasUnicode.test(string);
      }
      function stringSize(string) {
        return hasUnicode(string) ? unicodeSize(string) : asciiSize(string);
      }
      function stringToArray(string) {
        return hasUnicode(string) ? unicodeToArray(string) : asciiToArray(string);
      }
      function unicodeSize(string) {
        var result = reUnicode.lastIndex = 0;
        while (reUnicode.test(string)) {
          result++;
        }
        return result;
      }
      function unicodeToArray(string) {
        return string.match(reUnicode) || [];
      }
      var objectProto = Object.prototype;
      var objectToString = objectProto.toString;
      var Symbol2 = root.Symbol;
      var symbolProto = Symbol2 ? Symbol2.prototype : void 0;
      var symbolToString = symbolProto ? symbolProto.toString : void 0;
      function baseIsRegExp(value) {
        return isObject(value) && objectToString.call(value) == regexpTag;
      }
      function baseSlice(array, start, end) {
        var index3 = -1, length4 = array.length;
        if (start < 0) {
          start = -start > length4 ? 0 : length4 + start;
        }
        end = end > length4 ? length4 : end;
        if (end < 0) {
          end += length4;
        }
        length4 = start > end ? 0 : end - start >>> 0;
        start >>>= 0;
        var result = Array(length4);
        while (++index3 < length4) {
          result[index3] = array[index3 + start];
        }
        return result;
      }
      function baseToString(value) {
        if (typeof value == "string") {
          return value;
        }
        if (isSymbol(value)) {
          return symbolToString ? symbolToString.call(value) : "";
        }
        var result = value + "";
        return result == "0" && 1 / value == -INFINITY ? "-0" : result;
      }
      function castSlice(array, start, end) {
        var length4 = array.length;
        end = end === void 0 ? length4 : end;
        return !start && end >= length4 ? array : baseSlice(array, start, end);
      }
      function isObject(value) {
        var type = typeof value;
        return !!value && (type == "object" || type == "function");
      }
      function isObjectLike(value) {
        return !!value && typeof value == "object";
      }
      var isRegExp = nodeIsRegExp ? baseUnary(nodeIsRegExp) : baseIsRegExp;
      function isSymbol(value) {
        return typeof value == "symbol" || isObjectLike(value) && objectToString.call(value) == symbolTag;
      }
      function toFinite(value) {
        if (!value) {
          return value === 0 ? value : 0;
        }
        value = toNumber2(value);
        if (value === INFINITY || value === -INFINITY) {
          var sign2 = value < 0 ? -1 : 1;
          return sign2 * MAX_INTEGER;
        }
        return value === value ? value : 0;
      }
      function toInteger(value) {
        var result = toFinite(value), remainder2 = result % 1;
        return result === result ? remainder2 ? result - remainder2 : result : 0;
      }
      function toNumber2(value) {
        if (typeof value == "number") {
          return value;
        }
        if (isSymbol(value)) {
          return NAN;
        }
        if (isObject(value)) {
          var other = typeof value.valueOf == "function" ? value.valueOf() : value;
          value = isObject(other) ? other + "" : other;
        }
        if (typeof value != "string") {
          return value === 0 ? value : +value;
        }
        value = value.replace(reTrim, "");
        var isBinary = reIsBinary.test(value);
        return isBinary || reIsOctal.test(value) ? freeParseInt(value.slice(2), isBinary ? 2 : 8) : reIsBadHex.test(value) ? NAN : +value;
      }
      function toString2(value) {
        return value == null ? "" : baseToString(value);
      }
      function truncate(string, options) {
        var length4 = DEFAULT_TRUNC_LENGTH, omission = DEFAULT_TRUNC_OMISSION;
        if (isObject(options)) {
          var separator = "separator" in options ? options.separator : separator;
          length4 = "length" in options ? toInteger(options.length) : length4;
          omission = "omission" in options ? baseToString(options.omission) : omission;
        }
        string = toString2(string);
        var strLength = string.length;
        if (hasUnicode(string)) {
          var strSymbols = stringToArray(string);
          strLength = strSymbols.length;
        }
        if (length4 >= strLength) {
          return string;
        }
        var end = length4 - stringSize(omission);
        if (end < 1) {
          return omission;
        }
        var result = strSymbols ? castSlice(strSymbols, 0, end).join("") : string.slice(0, end);
        if (separator === void 0) {
          return result + omission;
        }
        if (strSymbols) {
          end += result.length - end;
        }
        if (isRegExp(separator)) {
          if (string.slice(end).search(separator)) {
            var match, substring = result;
            if (!separator.global) {
              separator = RegExp(separator.source, toString2(reFlags.exec(separator)) + "g");
            }
            separator.lastIndex = 0;
            while (match = separator.exec(substring)) {
              var newEnd = match.index;
            }
            result = result.slice(0, newEnd === void 0 ? end : newEnd);
          }
        } else if (string.indexOf(baseToString(separator), end) != end) {
          var index3 = result.lastIndexOf(separator);
          if (index3 > -1) {
            result = result.slice(0, index3);
          }
        }
        return result + omission;
      }
      module.exports = truncate;
    }
  });

  // node_modules/table/dist/src/truncateTableData.js
  var require_truncateTableData = __commonJS({
    "node_modules/table/dist/src/truncateTableData.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.truncateTableData = exports.truncateString = void 0;
      var lodash_truncate_1 = __importDefault(require_lodash());
      var truncateString = (input, length4) => {
        return (0, lodash_truncate_1.default)(input, {
          length: length4,
          omission: "\u2026"
        });
      };
      exports.truncateString = truncateString;
      var truncateTableData = (rows, truncates) => {
        return rows.map((cells) => {
          return cells.map((cell, cellIndex) => {
            return (0, exports.truncateString)(cell, truncates[cellIndex]);
          });
        });
      };
      exports.truncateTableData = truncateTableData;
    }
  });

  // node_modules/table/dist/src/createStream.js
  var require_createStream = __commonJS({
    "node_modules/table/dist/src/createStream.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createStream = void 0;
      var alignTableData_1 = require_alignTableData();
      var calculateRowHeights_1 = require_calculateRowHeights();
      var drawBorder_1 = require_drawBorder();
      var drawRow_1 = require_drawRow();
      var makeStreamConfig_1 = require_makeStreamConfig();
      var mapDataUsingRowHeights_1 = require_mapDataUsingRowHeights();
      var padTableData_1 = require_padTableData();
      var stringifyTableData_1 = require_stringifyTableData();
      var truncateTableData_1 = require_truncateTableData();
      var utils_1 = require_utils();
      var prepareData = (data, config) => {
        let rows = (0, stringifyTableData_1.stringifyTableData)(data);
        rows = (0, truncateTableData_1.truncateTableData)(rows, (0, utils_1.extractTruncates)(config));
        const rowHeights = (0, calculateRowHeights_1.calculateRowHeights)(rows, config);
        rows = (0, mapDataUsingRowHeights_1.mapDataUsingRowHeights)(rows, rowHeights, config);
        rows = (0, alignTableData_1.alignTableData)(rows, config);
        rows = (0, padTableData_1.padTableData)(rows, config);
        return rows;
      };
      var create = (row, columnWidths, config) => {
        const rows = prepareData([row], config);
        const body = rows.map((literalRow) => {
          return (0, drawRow_1.drawRow)(literalRow, config);
        }).join("");
        let output;
        output = "";
        output += (0, drawBorder_1.drawBorderTop)(columnWidths, config);
        output += body;
        output += (0, drawBorder_1.drawBorderBottom)(columnWidths, config);
        output = output.trimEnd();
        process.stdout.write(output);
      };
      var append4 = (row, columnWidths, config) => {
        const rows = prepareData([row], config);
        const body = rows.map((literalRow) => {
          return (0, drawRow_1.drawRow)(literalRow, config);
        }).join("");
        let output = "";
        const bottom2 = (0, drawBorder_1.drawBorderBottom)(columnWidths, config);
        if (bottom2 !== "\n") {
          output = "\r\x1B[K";
        }
        output += (0, drawBorder_1.drawBorderJoin)(columnWidths, config);
        output += body;
        output += bottom2;
        output = output.trimEnd();
        process.stdout.write(output);
      };
      var createStream = (userConfig) => {
        const config = (0, makeStreamConfig_1.makeStreamConfig)(userConfig);
        const columnWidths = Object.values(config.columns).map((column) => {
          return column.width + column.paddingLeft + column.paddingRight;
        });
        let empty4 = true;
        return {
          write: (row) => {
            if (row.length !== config.columnCount) {
              throw new Error("Row cell count does not match the config.columnCount.");
            }
            if (empty4) {
              empty4 = false;
              create(row, columnWidths, config);
            } else {
              append4(row, columnWidths, config);
            }
          }
        };
      };
      exports.createStream = createStream;
    }
  });

  // node_modules/table/dist/src/calculateOutputColumnWidths.js
  var require_calculateOutputColumnWidths = __commonJS({
    "node_modules/table/dist/src/calculateOutputColumnWidths.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.calculateOutputColumnWidths = void 0;
      var calculateOutputColumnWidths = (config) => {
        return config.columns.map((col) => {
          return col.paddingLeft + col.width + col.paddingRight;
        });
      };
      exports.calculateOutputColumnWidths = calculateOutputColumnWidths;
    }
  });

  // node_modules/table/dist/src/drawTable.js
  var require_drawTable = __commonJS({
    "node_modules/table/dist/src/drawTable.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.drawTable = void 0;
      var drawBorder_1 = require_drawBorder();
      var drawContent_1 = require_drawContent();
      var drawRow_1 = require_drawRow();
      var utils_1 = require_utils();
      var drawTable = (rows, outputColumnWidths, rowHeights, config) => {
        const { drawHorizontalLine, singleLine } = config;
        const contents = (0, utils_1.groupBySizes)(rows, rowHeights).map((group3, groupIndex) => {
          return group3.map((row) => {
            return (0, drawRow_1.drawRow)(row, {
              ...config,
              rowIndex: groupIndex
            });
          }).join("");
        });
        return (0, drawContent_1.drawContent)({
          contents,
          drawSeparator: (index3, size3) => {
            if (index3 === 0 || index3 === size3) {
              return drawHorizontalLine(index3, size3);
            }
            return !singleLine && drawHorizontalLine(index3, size3);
          },
          elementType: "row",
          rowIndex: -1,
          separatorGetter: (0, drawBorder_1.createTableBorderGetter)(outputColumnWidths, {
            ...config,
            rowCount: contents.length
          }),
          spanningCellManager: config.spanningCellManager
        });
      };
      exports.drawTable = drawTable;
    }
  });

  // node_modules/table/dist/src/injectHeaderConfig.js
  var require_injectHeaderConfig = __commonJS({
    "node_modules/table/dist/src/injectHeaderConfig.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.injectHeaderConfig = void 0;
      var injectHeaderConfig = (rows, config) => {
        var _a;
        let spanningCellConfig = (_a = config.spanningCells) !== null && _a !== void 0 ? _a : [];
        const headerConfig = config.header;
        const adjustedRows = [...rows];
        if (headerConfig) {
          spanningCellConfig = spanningCellConfig.map(({ row, ...rest }) => {
            return {
              ...rest,
              row: row + 1
            };
          });
          const { content, ...headerStyles } = headerConfig;
          spanningCellConfig.unshift({
            alignment: "center",
            col: 0,
            colSpan: rows[0].length,
            paddingLeft: 1,
            paddingRight: 1,
            row: 0,
            wrapWord: false,
            ...headerStyles
          });
          adjustedRows.unshift([content, ...Array.from({ length: rows[0].length - 1 }).fill("")]);
        }
        return [
          adjustedRows,
          spanningCellConfig
        ];
      };
      exports.injectHeaderConfig = injectHeaderConfig;
    }
  });

  // node_modules/table/dist/src/calculateMaximumColumnWidths.js
  var require_calculateMaximumColumnWidths = __commonJS({
    "node_modules/table/dist/src/calculateMaximumColumnWidths.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.calculateMaximumColumnWidths = exports.calculateMaximumCellWidth = void 0;
      var string_width_1 = __importDefault(require_string_width());
      var utils_1 = require_utils();
      var calculateMaximumCellWidth = (cell) => {
        return Math.max(...cell.split("\n").map(string_width_1.default));
      };
      exports.calculateMaximumCellWidth = calculateMaximumCellWidth;
      var calculateMaximumColumnWidths = (rows, spanningCellConfigs = []) => {
        const columnWidths = new Array(rows[0].length).fill(0);
        const rangeCoordinates = spanningCellConfigs.map(utils_1.calculateRangeCoordinate);
        const isSpanningCell = (rowIndex, columnIndex) => {
          return rangeCoordinates.some((rangeCoordinate) => {
            return (0, utils_1.isCellInRange)({
              col: columnIndex,
              row: rowIndex
            }, rangeCoordinate);
          });
        };
        rows.forEach((row, rowIndex) => {
          row.forEach((cell, cellIndex) => {
            if (isSpanningCell(rowIndex, cellIndex)) {
              return;
            }
            columnWidths[cellIndex] = Math.max(columnWidths[cellIndex], (0, exports.calculateMaximumCellWidth)(cell));
          });
        });
        return columnWidths;
      };
      exports.calculateMaximumColumnWidths = calculateMaximumColumnWidths;
    }
  });

  // node_modules/table/dist/src/alignSpanningCell.js
  var require_alignSpanningCell = __commonJS({
    "node_modules/table/dist/src/alignSpanningCell.js"(exports) {
      "use strict";
      var __importDefault = exports && exports.__importDefault || function(mod2) {
        return mod2 && mod2.__esModule ? mod2 : { "default": mod2 };
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.alignVerticalRangeContent = exports.wrapRangeContent = void 0;
      var string_width_1 = __importDefault(require_string_width());
      var alignString_1 = require_alignString();
      var mapDataUsingRowHeights_1 = require_mapDataUsingRowHeights();
      var padTableData_1 = require_padTableData();
      var truncateTableData_1 = require_truncateTableData();
      var utils_1 = require_utils();
      var wrapCell_1 = require_wrapCell();
      var wrapRangeContent = (rangeConfig, rangeWidth, context) => {
        const { topLeft, paddingRight, paddingLeft, truncate, wrapWord, alignment } = rangeConfig;
        const originalContent = context.rows[topLeft.row][topLeft.col];
        const contentWidth = rangeWidth - paddingLeft - paddingRight;
        return (0, wrapCell_1.wrapCell)((0, truncateTableData_1.truncateString)(originalContent, truncate), contentWidth, wrapWord).map((line) => {
          const alignedLine = (0, alignString_1.alignString)(line, contentWidth, alignment);
          return (0, padTableData_1.padString)(alignedLine, paddingLeft, paddingRight);
        });
      };
      exports.wrapRangeContent = wrapRangeContent;
      var alignVerticalRangeContent = (range3, content, context) => {
        const { rows, drawHorizontalLine, rowHeights } = context;
        const { topLeft, bottomRight, verticalAlignment } = range3;
        if (rowHeights.length === 0) {
          return [];
        }
        const totalCellHeight = (0, utils_1.sumArray)(rowHeights.slice(topLeft.row, bottomRight.row + 1));
        const totalBorderHeight = bottomRight.row - topLeft.row;
        const hiddenHorizontalBorderCount = (0, utils_1.sequence)(topLeft.row + 1, bottomRight.row).filter((horizontalBorderIndex) => {
          return !drawHorizontalLine(horizontalBorderIndex, rows.length);
        }).length;
        const availableRangeHeight = totalCellHeight + totalBorderHeight - hiddenHorizontalBorderCount;
        return (0, mapDataUsingRowHeights_1.padCellVertically)(content, availableRangeHeight, verticalAlignment).map((line) => {
          if (line.length === 0) {
            return " ".repeat((0, string_width_1.default)(content[0]));
          }
          return line;
        });
      };
      exports.alignVerticalRangeContent = alignVerticalRangeContent;
    }
  });

  // node_modules/table/dist/src/calculateSpanningCellWidth.js
  var require_calculateSpanningCellWidth = __commonJS({
    "node_modules/table/dist/src/calculateSpanningCellWidth.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.calculateSpanningCellWidth = void 0;
      var utils_1 = require_utils();
      var calculateSpanningCellWidth = (rangeConfig, dependencies) => {
        const { columnsConfig, drawVerticalLine } = dependencies;
        const { topLeft, bottomRight } = rangeConfig;
        const totalWidth = (0, utils_1.sumArray)(columnsConfig.slice(topLeft.col, bottomRight.col + 1).map(({ width }) => {
          return width;
        }));
        const totalPadding = topLeft.col === bottomRight.col ? columnsConfig[topLeft.col].paddingRight + columnsConfig[bottomRight.col].paddingLeft : (0, utils_1.sumArray)(columnsConfig.slice(topLeft.col, bottomRight.col + 1).map(({ paddingLeft, paddingRight }) => {
          return paddingLeft + paddingRight;
        }));
        const totalBorderWidths = bottomRight.col - topLeft.col;
        const totalHiddenVerticalBorders = (0, utils_1.sequence)(topLeft.col + 1, bottomRight.col).filter((verticalBorderIndex) => {
          return !drawVerticalLine(verticalBorderIndex, columnsConfig.length);
        }).length;
        return totalWidth + totalPadding + totalBorderWidths - totalHiddenVerticalBorders;
      };
      exports.calculateSpanningCellWidth = calculateSpanningCellWidth;
    }
  });

  // node_modules/table/dist/src/makeRangeConfig.js
  var require_makeRangeConfig = __commonJS({
    "node_modules/table/dist/src/makeRangeConfig.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.makeRangeConfig = void 0;
      var utils_1 = require_utils();
      var makeRangeConfig = (spanningCellConfig, columnsConfig) => {
        var _a;
        const { topLeft, bottomRight } = (0, utils_1.calculateRangeCoordinate)(spanningCellConfig);
        const cellConfig = {
          ...columnsConfig[topLeft.col],
          ...spanningCellConfig,
          paddingRight: (_a = spanningCellConfig.paddingRight) !== null && _a !== void 0 ? _a : columnsConfig[bottomRight.col].paddingRight
        };
        return {
          ...cellConfig,
          bottomRight,
          topLeft
        };
      };
      exports.makeRangeConfig = makeRangeConfig;
    }
  });

  // node_modules/table/dist/src/spanningCellManager.js
  var require_spanningCellManager = __commonJS({
    "node_modules/table/dist/src/spanningCellManager.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.createSpanningCellManager = void 0;
      var alignSpanningCell_1 = require_alignSpanningCell();
      var calculateSpanningCellWidth_1 = require_calculateSpanningCellWidth();
      var makeRangeConfig_1 = require_makeRangeConfig();
      var utils_1 = require_utils();
      var findRangeConfig = (cell, rangeConfigs) => {
        return rangeConfigs.find((rangeCoordinate) => {
          return (0, utils_1.isCellInRange)(cell, rangeCoordinate);
        });
      };
      var getContainingRange = (rangeConfig, context) => {
        const width = (0, calculateSpanningCellWidth_1.calculateSpanningCellWidth)(rangeConfig, context);
        const wrappedContent = (0, alignSpanningCell_1.wrapRangeContent)(rangeConfig, width, context);
        const alignedContent = (0, alignSpanningCell_1.alignVerticalRangeContent)(rangeConfig, wrappedContent, context);
        const getCellContent = (rowIndex) => {
          const { topLeft } = rangeConfig;
          const { drawHorizontalLine, rowHeights } = context;
          const totalWithinHorizontalBorderHeight = rowIndex - topLeft.row;
          const totalHiddenHorizontalBorderHeight = (0, utils_1.sequence)(topLeft.row + 1, rowIndex).filter((index3) => {
            return !(drawHorizontalLine === null || drawHorizontalLine === void 0 ? void 0 : drawHorizontalLine(index3, rowHeights.length));
          }).length;
          const offset = (0, utils_1.sumArray)(rowHeights.slice(topLeft.row, rowIndex)) + totalWithinHorizontalBorderHeight - totalHiddenHorizontalBorderHeight;
          return alignedContent.slice(offset, offset + rowHeights[rowIndex]);
        };
        const getBorderContent = (borderIndex) => {
          const { topLeft } = rangeConfig;
          const offset = (0, utils_1.sumArray)(context.rowHeights.slice(topLeft.row, borderIndex)) + (borderIndex - topLeft.row - 1);
          return alignedContent[offset];
        };
        return {
          ...rangeConfig,
          extractBorderContent: getBorderContent,
          extractCellContent: getCellContent,
          height: wrappedContent.length,
          width
        };
      };
      var inSameRange = (cell1, cell2, ranges) => {
        const range1 = findRangeConfig(cell1, ranges);
        const range22 = findRangeConfig(cell2, ranges);
        if (range1 && range22) {
          return (0, utils_1.areCellEqual)(range1.topLeft, range22.topLeft);
        }
        return false;
      };
      var hashRange = (range3) => {
        const { row, col } = range3.topLeft;
        return `${row}/${col}`;
      };
      var createSpanningCellManager = (parameters) => {
        const { spanningCellConfigs, columnsConfig } = parameters;
        const ranges = spanningCellConfigs.map((config) => {
          return (0, makeRangeConfig_1.makeRangeConfig)(config, columnsConfig);
        });
        const rangeCache = {};
        let rowHeights = [];
        let rowIndexMapping = [];
        return {
          getContainingRange: (cell, options) => {
            var _a;
            const originalRow = (options === null || options === void 0 ? void 0 : options.mapped) ? rowIndexMapping[cell.row] : cell.row;
            const range3 = findRangeConfig({
              ...cell,
              row: originalRow
            }, ranges);
            if (!range3) {
              return void 0;
            }
            if (rowHeights.length === 0) {
              return getContainingRange(range3, {
                ...parameters,
                rowHeights
              });
            }
            const hash = hashRange(range3);
            (_a = rangeCache[hash]) !== null && _a !== void 0 ? _a : rangeCache[hash] = getContainingRange(range3, {
              ...parameters,
              rowHeights
            });
            return rangeCache[hash];
          },
          inSameRange: (cell1, cell2) => {
            return inSameRange(cell1, cell2, ranges);
          },
          rowHeights,
          rowIndexMapping,
          setRowHeights: (_rowHeights) => {
            rowHeights = _rowHeights;
          },
          setRowIndexMapping: (mappedRowHeights) => {
            rowIndexMapping = (0, utils_1.flatten)(mappedRowHeights.map((height, index3) => {
              return Array.from({ length: height }, () => {
                return index3;
              });
            }));
          }
        };
      };
      exports.createSpanningCellManager = createSpanningCellManager;
    }
  });

  // node_modules/table/dist/src/validateSpanningCellConfig.js
  var require_validateSpanningCellConfig = __commonJS({
    "node_modules/table/dist/src/validateSpanningCellConfig.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.validateSpanningCellConfig = void 0;
      var utils_1 = require_utils();
      var inRange = (start, end, value) => {
        return start <= value && value <= end;
      };
      var validateSpanningCellConfig = (rows, configs) => {
        const [nRow, nCol] = [rows.length, rows[0].length];
        configs.forEach((config, configIndex) => {
          const { colSpan, rowSpan } = config;
          if (colSpan === void 0 && rowSpan === void 0) {
            throw new Error(`Expect at least colSpan or rowSpan is provided in config.spanningCells[${configIndex}]`);
          }
          if (colSpan !== void 0 && colSpan < 1) {
            throw new Error(`Expect colSpan is not equal zero, instead got: ${colSpan} in config.spanningCells[${configIndex}]`);
          }
          if (rowSpan !== void 0 && rowSpan < 1) {
            throw new Error(`Expect rowSpan is not equal zero, instead got: ${rowSpan} in config.spanningCells[${configIndex}]`);
          }
        });
        const rangeCoordinates = configs.map(utils_1.calculateRangeCoordinate);
        rangeCoordinates.forEach(({ topLeft, bottomRight }, rangeIndex) => {
          if (!inRange(0, nCol - 1, topLeft.col) || !inRange(0, nRow - 1, topLeft.row) || !inRange(0, nCol - 1, bottomRight.col) || !inRange(0, nRow - 1, bottomRight.row)) {
            throw new Error(`Some cells in config.spanningCells[${rangeIndex}] are out of the table`);
          }
        });
        const configOccupy = Array.from({ length: nRow }, () => {
          return Array.from({ length: nCol });
        });
        rangeCoordinates.forEach(({ topLeft, bottomRight }, rangeIndex) => {
          (0, utils_1.sequence)(topLeft.row, bottomRight.row).forEach((row) => {
            (0, utils_1.sequence)(topLeft.col, bottomRight.col).forEach((col) => {
              if (configOccupy[row][col] !== void 0) {
                throw new Error(`Spanning cells in config.spanningCells[${configOccupy[row][col]}] and config.spanningCells[${rangeIndex}] are overlap each other`);
              }
              configOccupy[row][col] = rangeIndex;
            });
          });
        });
      };
      exports.validateSpanningCellConfig = validateSpanningCellConfig;
    }
  });

  // node_modules/table/dist/src/makeTableConfig.js
  var require_makeTableConfig = __commonJS({
    "node_modules/table/dist/src/makeTableConfig.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.makeTableConfig = void 0;
      var calculateMaximumColumnWidths_1 = require_calculateMaximumColumnWidths();
      var spanningCellManager_1 = require_spanningCellManager();
      var utils_1 = require_utils();
      var validateConfig_1 = require_validateConfig();
      var validateSpanningCellConfig_1 = require_validateSpanningCellConfig();
      var makeColumnsConfig = (rows, columns, columnDefault, spanningCellConfigs) => {
        const columnWidths = (0, calculateMaximumColumnWidths_1.calculateMaximumColumnWidths)(rows, spanningCellConfigs);
        return rows[0].map((_, columnIndex) => {
          return {
            alignment: "left",
            paddingLeft: 1,
            paddingRight: 1,
            truncate: Number.POSITIVE_INFINITY,
            verticalAlignment: "top",
            width: columnWidths[columnIndex],
            wrapWord: false,
            ...columnDefault,
            ...columns === null || columns === void 0 ? void 0 : columns[columnIndex]
          };
        });
      };
      var makeTableConfig = (rows, config = {}, injectedSpanningCellConfig) => {
        var _a, _b, _c, _d, _e;
        (0, validateConfig_1.validateConfig)("config.json", config);
        (0, validateSpanningCellConfig_1.validateSpanningCellConfig)(rows, (_a = config.spanningCells) !== null && _a !== void 0 ? _a : []);
        const spanningCellConfigs = (_b = injectedSpanningCellConfig !== null && injectedSpanningCellConfig !== void 0 ? injectedSpanningCellConfig : config.spanningCells) !== null && _b !== void 0 ? _b : [];
        const columnsConfig = makeColumnsConfig(rows, config.columns, config.columnDefault, spanningCellConfigs);
        const drawVerticalLine = (_c = config.drawVerticalLine) !== null && _c !== void 0 ? _c : () => {
          return true;
        };
        const drawHorizontalLine = (_d = config.drawHorizontalLine) !== null && _d !== void 0 ? _d : () => {
          return true;
        };
        return {
          ...config,
          border: (0, utils_1.makeBorderConfig)(config.border),
          columns: columnsConfig,
          drawHorizontalLine,
          drawVerticalLine,
          singleLine: (_e = config.singleLine) !== null && _e !== void 0 ? _e : false,
          spanningCellManager: (0, spanningCellManager_1.createSpanningCellManager)({
            columnsConfig,
            drawHorizontalLine,
            drawVerticalLine,
            rows,
            spanningCellConfigs
          })
        };
      };
      exports.makeTableConfig = makeTableConfig;
    }
  });

  // node_modules/table/dist/src/validateTableData.js
  var require_validateTableData = __commonJS({
    "node_modules/table/dist/src/validateTableData.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.validateTableData = void 0;
      var utils_1 = require_utils();
      var validateTableData = (rows) => {
        if (!Array.isArray(rows)) {
          throw new TypeError("Table data must be an array.");
        }
        if (rows.length === 0) {
          throw new Error("Table must define at least one row.");
        }
        if (rows[0].length === 0) {
          throw new Error("Table must define at least one column.");
        }
        const columnNumber = rows[0].length;
        for (const row of rows) {
          if (!Array.isArray(row)) {
            throw new TypeError("Table row data must be an array.");
          }
          if (row.length !== columnNumber) {
            throw new Error("Table must have a consistent number of cells.");
          }
          for (const cell of row) {
            if (/[\u0001-\u0006\u0008\u0009\u000B-\u001A]/.test((0, utils_1.normalizeString)(String(cell)))) {
              throw new Error("Table data must not contain control characters.");
            }
          }
        }
      };
      exports.validateTableData = validateTableData;
    }
  });

  // node_modules/table/dist/src/table.js
  var require_table = __commonJS({
    "node_modules/table/dist/src/table.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.table = void 0;
      var alignTableData_1 = require_alignTableData();
      var calculateOutputColumnWidths_1 = require_calculateOutputColumnWidths();
      var calculateRowHeights_1 = require_calculateRowHeights();
      var drawTable_1 = require_drawTable();
      var injectHeaderConfig_1 = require_injectHeaderConfig();
      var makeTableConfig_1 = require_makeTableConfig();
      var mapDataUsingRowHeights_1 = require_mapDataUsingRowHeights();
      var padTableData_1 = require_padTableData();
      var stringifyTableData_1 = require_stringifyTableData();
      var truncateTableData_1 = require_truncateTableData();
      var utils_1 = require_utils();
      var validateTableData_1 = require_validateTableData();
      var table2 = (data, userConfig = {}) => {
        (0, validateTableData_1.validateTableData)(data);
        let rows = (0, stringifyTableData_1.stringifyTableData)(data);
        const [injectedRows, injectedSpanningCellConfig] = (0, injectHeaderConfig_1.injectHeaderConfig)(rows, userConfig);
        const config = (0, makeTableConfig_1.makeTableConfig)(injectedRows, userConfig, injectedSpanningCellConfig);
        rows = (0, truncateTableData_1.truncateTableData)(injectedRows, (0, utils_1.extractTruncates)(config));
        const rowHeights = (0, calculateRowHeights_1.calculateRowHeights)(rows, config);
        config.spanningCellManager.setRowHeights(rowHeights);
        config.spanningCellManager.setRowIndexMapping(rowHeights);
        rows = (0, mapDataUsingRowHeights_1.mapDataUsingRowHeights)(rows, rowHeights, config);
        rows = (0, alignTableData_1.alignTableData)(rows, config);
        rows = (0, padTableData_1.padTableData)(rows, config);
        const outputColumnWidths = (0, calculateOutputColumnWidths_1.calculateOutputColumnWidths)(config);
        return (0, drawTable_1.drawTable)(rows, outputColumnWidths, rowHeights, config);
      };
      exports.table = table2;
    }
  });

  // node_modules/table/dist/src/types/api.js
  var require_api = __commonJS({
    "node_modules/table/dist/src/types/api.js"(exports) {
      "use strict";
      Object.defineProperty(exports, "__esModule", { value: true });
    }
  });

  // node_modules/table/dist/src/index.js
  var require_src = __commonJS({
    "node_modules/table/dist/src/index.js"(exports) {
      "use strict";
      var __createBinding = exports && exports.__createBinding || (Object.create ? function(o, m, k, k2) {
        if (k2 === void 0)
          k2 = k;
        Object.defineProperty(o, k2, { enumerable: true, get: function() {
          return m[k];
        } });
      } : function(o, m, k, k2) {
        if (k2 === void 0)
          k2 = k;
        o[k2] = m[k];
      });
      var __exportStar = exports && exports.__exportStar || function(m, exports2) {
        for (var p in m)
          if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports2, p))
            __createBinding(exports2, m, p);
      };
      Object.defineProperty(exports, "__esModule", { value: true });
      exports.getBorderCharacters = exports.createStream = exports.table = void 0;
      var createStream_1 = require_createStream();
      Object.defineProperty(exports, "createStream", { enumerable: true, get: function() {
        return createStream_1.createStream;
      } });
      var getBorderCharacters_1 = require_getBorderCharacters();
      Object.defineProperty(exports, "getBorderCharacters", { enumerable: true, get: function() {
        return getBorderCharacters_1.getBorderCharacters;
      } });
      var table_1 = require_table();
      Object.defineProperty(exports, "table", { enumerable: true, get: function() {
        return table_1.table;
      } });
      __exportStar(require_api(), exports);
    }
  });

  // output/Adapter.Html.HtmlHandler/foreign.js
  function _waitForClick() {
    return new Promise((resolve) => {
      const BUTTONS_NAMES = ["statusBtn", "tickBtn", "buyBtn", "sellBtn", "gotoBtn"];
      const buttons = BUTTONS_NAMES.map((btnName) => document.getElementById(btnName));
      const handlers = buttons.map((btn) => () => cleanup(btn));
      function cleanup(btn) {
        buttons.forEach((b, i) => b.removeEventListener("click", handlers[i]));
        const payload = resolvePaiload(btn);
        resolve(JSON.stringify(payload));
      }
      buttons.forEach((btn, i) => btn.addEventListener("click", handlers[i]));
    });
  }
  function resolvePaiload(btn) {
    const payload = { button: btn.id };
    if (btn.id === "buyBtn") {
      const goods = document.getElementById("buyGoodsInput").value.trim();
      const qty = document.getElementById("buyQtyInput").valueAsNumber;
      payload.goods = goods;
      payload.quantity = qty;
    } else if (btn.id === "sellBtn") {
      const goods = document.getElementById("sellGoodsInput").value.trim();
      const qty = document.getElementById("sellQtyInput").valueAsNumber;
      payload.goods = goods;
      payload.quantity = qty;
    } else if (btn.id == "gotoBtn") {
      const port = document.getElementById("gotoPortInput").value.trim();
      payload.port = port;
    }
    return payload;
  }
  var _printLogMessage = function(msg) {
    return function() {
      const div2 = document.getElementById("logBox");
      const p = document.createElement("p");
      p.textContent += msg;
      div2.append(p);
      div2.scrollTop = div2.scrollHeight;
    };
  };

  // output/Control.Semigroupoid/index.js
  var semigroupoidFn = {
    compose: function(f) {
      return function(g) {
        return function(x) {
          return f(g(x));
        };
      };
    }
  };

  // output/Control.Category/index.js
  var identity = function(dict) {
    return dict.identity;
  };
  var categoryFn = {
    identity: function(x) {
      return x;
    },
    Semigroupoid0: function() {
      return semigroupoidFn;
    }
  };

  // output/Data.Boolean/index.js
  var otherwise = true;

  // output/Data.Function/index.js
  var flip = function(f) {
    return function(b) {
      return function(a) {
        return f(a)(b);
      };
    };
  };
  var $$const = function(a) {
    return function(v) {
      return a;
    };
  };
  var applyFlipped = function(x) {
    return function(f) {
      return f(x);
    };
  };

  // output/Data.Functor/foreign.js
  var arrayMap = function(f) {
    return function(arr) {
      var l = arr.length;
      var result = new Array(l);
      for (var i = 0; i < l; i++) {
        result[i] = f(arr[i]);
      }
      return result;
    };
  };

  // output/Data.Unit/foreign.js
  var unit = void 0;

  // output/Type.Proxy/index.js
  var $$Proxy = /* @__PURE__ */ function() {
    function $$Proxy2() {
    }
    ;
    $$Proxy2.value = new $$Proxy2();
    return $$Proxy2;
  }();

  // output/Data.Functor/index.js
  var map = function(dict) {
    return dict.map;
  };
  var $$void = function(dictFunctor) {
    return map(dictFunctor)($$const(unit));
  };
  var voidLeft = function(dictFunctor) {
    var map13 = map(dictFunctor);
    return function(f) {
      return function(x) {
        return map13($$const(x))(f);
      };
    };
  };
  var voidRight = function(dictFunctor) {
    var map13 = map(dictFunctor);
    return function(x) {
      return map13($$const(x));
    };
  };
  var functorArray = {
    map: arrayMap
  };

  // output/Control.Apply/index.js
  var identity2 = /* @__PURE__ */ identity(categoryFn);
  var apply = function(dict) {
    return dict.apply;
  };
  var applySecond = function(dictApply) {
    var apply1 = apply(dictApply);
    var map13 = map(dictApply.Functor0());
    return function(a) {
      return function(b) {
        return apply1(map13($$const(identity2))(a))(b);
      };
    };
  };

  // output/Control.Applicative/index.js
  var pure = function(dict) {
    return dict.pure;
  };
  var liftA1 = function(dictApplicative) {
    var apply2 = apply(dictApplicative.Apply0());
    var pure1 = pure(dictApplicative);
    return function(f) {
      return function(a) {
        return apply2(pure1(f))(a);
      };
    };
  };

  // output/Control.Bind/index.js
  var discard = function(dict) {
    return dict.discard;
  };
  var bind = function(dict) {
    return dict.bind;
  };
  var bindFlipped = function(dictBind) {
    return flip(bind(dictBind));
  };
  var composeKleisliFlipped = function(dictBind) {
    var bindFlipped1 = bindFlipped(dictBind);
    return function(f) {
      return function(g) {
        return function(a) {
          return bindFlipped1(f)(g(a));
        };
      };
    };
  };
  var discardUnit = {
    discard: function(dictBind) {
      return bind(dictBind);
    }
  };

  // output/Control.Promise/foreign.js
  function thenImpl(promise2) {
    return function(errCB) {
      return function(succCB) {
        return function() {
          promise2.then(succCB, errCB);
        };
      };
    };
  }

  // output/Data.Semigroup/foreign.js
  var concatArray = function(xs) {
    return function(ys) {
      if (xs.length === 0)
        return ys;
      if (ys.length === 0)
        return xs;
      return xs.concat(ys);
    };
  };

  // output/Data.Symbol/index.js
  var reflectSymbol = function(dict) {
    return dict.reflectSymbol;
  };

  // output/Record.Unsafe/foreign.js
  var unsafeGet = function(label) {
    return function(rec) {
      return rec[label];
    };
  };

  // output/Data.Semigroup/index.js
  var semigroupArray = {
    append: concatArray
  };
  var append = function(dict) {
    return dict.append;
  };

  // output/Control.Alt/index.js
  var alt = function(dict) {
    return dict.alt;
  };

  // output/Data.Bounded/foreign.js
  var topChar = String.fromCharCode(65535);
  var bottomChar = String.fromCharCode(0);
  var topNumber = Number.POSITIVE_INFINITY;
  var bottomNumber = Number.NEGATIVE_INFINITY;

  // output/Data.Ord/foreign.js
  var unsafeCompareImpl = function(lt) {
    return function(eq5) {
      return function(gt) {
        return function(x) {
          return function(y) {
            return x < y ? lt : x === y ? eq5 : gt;
          };
        };
      };
    };
  };
  var ordNumberImpl = unsafeCompareImpl;
  var ordStringImpl = unsafeCompareImpl;

  // output/Data.Eq/foreign.js
  var refEq = function(r1) {
    return function(r2) {
      return r1 === r2;
    };
  };
  var eqBooleanImpl = refEq;
  var eqNumberImpl = refEq;
  var eqStringImpl = refEq;

  // output/Data.Eq/index.js
  var eqString = {
    eq: eqStringImpl
  };
  var eqNumber = {
    eq: eqNumberImpl
  };
  var eqBoolean = {
    eq: eqBooleanImpl
  };
  var eq = function(dict) {
    return dict.eq;
  };
  var eq2 = /* @__PURE__ */ eq(eqBoolean);
  var notEq = function(dictEq) {
    var eq32 = eq(dictEq);
    return function(x) {
      return function(y) {
        return eq2(eq32(x)(y))(false);
      };
    };
  };

  // output/Data.Ordering/index.js
  var LT = /* @__PURE__ */ function() {
    function LT2() {
    }
    ;
    LT2.value = new LT2();
    return LT2;
  }();
  var GT = /* @__PURE__ */ function() {
    function GT2() {
    }
    ;
    GT2.value = new GT2();
    return GT2;
  }();
  var EQ = /* @__PURE__ */ function() {
    function EQ2() {
    }
    ;
    EQ2.value = new EQ2();
    return EQ2;
  }();

  // output/Data.Semiring/foreign.js
  var numAdd = function(n1) {
    return function(n2) {
      return n1 + n2;
    };
  };
  var numMul = function(n1) {
    return function(n2) {
      return n1 * n2;
    };
  };

  // output/Data.Semiring/index.js
  var zero = function(dict) {
    return dict.zero;
  };
  var semiringNumber = {
    add: numAdd,
    zero: 0,
    mul: numMul,
    one: 1
  };
  var add = function(dict) {
    return dict.add;
  };

  // output/Data.Ord/index.js
  var ordString = /* @__PURE__ */ function() {
    return {
      compare: ordStringImpl(LT.value)(EQ.value)(GT.value),
      Eq0: function() {
        return eqString;
      }
    };
  }();
  var ordNumber = /* @__PURE__ */ function() {
    return {
      compare: ordNumberImpl(LT.value)(EQ.value)(GT.value),
      Eq0: function() {
        return eqNumber;
      }
    };
  }();
  var compare = function(dict) {
    return dict.compare;
  };
  var greaterThanOrEq = function(dictOrd) {
    var compare3 = compare(dictOrd);
    return function(a1) {
      return function(a2) {
        var v = compare3(a1)(a2);
        if (v instanceof LT) {
          return false;
        }
        ;
        return true;
      };
    };
  };
  var lessThan = function(dictOrd) {
    var compare3 = compare(dictOrd);
    return function(a1) {
      return function(a2) {
        var v = compare3(a1)(a2);
        if (v instanceof LT) {
          return true;
        }
        ;
        return false;
      };
    };
  };
  var lessThanOrEq = function(dictOrd) {
    var compare3 = compare(dictOrd);
    return function(a1) {
      return function(a2) {
        var v = compare3(a1)(a2);
        if (v instanceof GT) {
          return false;
        }
        ;
        return true;
      };
    };
  };
  var max = function(dictOrd) {
    var compare3 = compare(dictOrd);
    return function(x) {
      return function(y) {
        var v = compare3(x)(y);
        if (v instanceof LT) {
          return y;
        }
        ;
        if (v instanceof EQ) {
          return x;
        }
        ;
        if (v instanceof GT) {
          return x;
        }
        ;
        throw new Error("Failed pattern match at Data.Ord (line 181, column 3 - line 184, column 12): " + [v.constructor.name]);
      };
    };
  };
  var min = function(dictOrd) {
    var compare3 = compare(dictOrd);
    return function(x) {
      return function(y) {
        var v = compare3(x)(y);
        if (v instanceof LT) {
          return x;
        }
        ;
        if (v instanceof EQ) {
          return x;
        }
        ;
        if (v instanceof GT) {
          return y;
        }
        ;
        throw new Error("Failed pattern match at Data.Ord (line 172, column 3 - line 175, column 12): " + [v.constructor.name]);
      };
    };
  };

  // output/Data.Bounded/index.js
  var top = function(dict) {
    return dict.top;
  };
  var bottom = function(dict) {
    return dict.bottom;
  };

  // output/Data.Show/foreign.js
  var showIntImpl = function(n) {
    return n.toString();
  };
  var showNumberImpl = function(n) {
    var str = n.toString();
    return isNaN(str + ".0") ? str : str + ".0";
  };
  var showStringImpl = function(s) {
    var l = s.length;
    return '"' + s.replace(
      /[\0-\x1F\x7F"\\]/g,
      // eslint-disable-line no-control-regex
      function(c, i) {
        switch (c) {
          case '"':
          case "\\":
            return "\\" + c;
          case "\x07":
            return "\\a";
          case "\b":
            return "\\b";
          case "\f":
            return "\\f";
          case "\n":
            return "\\n";
          case "\r":
            return "\\r";
          case "	":
            return "\\t";
          case "\v":
            return "\\v";
        }
        var k = i + 1;
        var empty4 = k < l && s[k] >= "0" && s[k] <= "9" ? "\\&" : "";
        return "\\" + c.charCodeAt(0).toString(10) + empty4;
      }
    ) + '"';
  };
  var showArrayImpl = function(f) {
    return function(xs) {
      var ss = [];
      for (var i = 0, l = xs.length; i < l; i++) {
        ss[i] = f(xs[i]);
      }
      return "[" + ss.join(",") + "]";
    };
  };

  // output/Data.Show/index.js
  var showString = {
    show: showStringImpl
  };
  var showRecordFields = function(dict) {
    return dict.showRecordFields;
  };
  var showRecord = function() {
    return function() {
      return function(dictShowRecordFields) {
        var showRecordFields1 = showRecordFields(dictShowRecordFields);
        return {
          show: function(record) {
            return "{" + (showRecordFields1($$Proxy.value)(record) + "}");
          }
        };
      };
    };
  };
  var showNumber = {
    show: showNumberImpl
  };
  var showInt = {
    show: showIntImpl
  };
  var show = function(dict) {
    return dict.show;
  };
  var showArray = function(dictShow) {
    return {
      show: showArrayImpl(show(dictShow))
    };
  };
  var showRecordFieldsCons = function(dictIsSymbol) {
    var reflectSymbol2 = reflectSymbol(dictIsSymbol);
    return function(dictShowRecordFields) {
      var showRecordFields1 = showRecordFields(dictShowRecordFields);
      return function(dictShow) {
        var show14 = show(dictShow);
        return {
          showRecordFields: function(v) {
            return function(record) {
              var tail2 = showRecordFields1($$Proxy.value)(record);
              var key = reflectSymbol2($$Proxy.value);
              var focus = unsafeGet(key)(record);
              return " " + (key + (": " + (show14(focus) + ("," + tail2))));
            };
          }
        };
      };
    };
  };
  var showRecordFieldsConsNil = function(dictIsSymbol) {
    var reflectSymbol2 = reflectSymbol(dictIsSymbol);
    return function(dictShow) {
      var show14 = show(dictShow);
      return {
        showRecordFields: function(v) {
          return function(record) {
            var key = reflectSymbol2($$Proxy.value);
            var focus = unsafeGet(key)(record);
            return " " + (key + (": " + (show14(focus) + " ")));
          };
        }
      };
    };
  };

  // output/Data.Generic.Rep/index.js
  var Inl = /* @__PURE__ */ function() {
    function Inl2(value0) {
      this.value0 = value0;
    }
    ;
    Inl2.create = function(value0) {
      return new Inl2(value0);
    };
    return Inl2;
  }();
  var Inr = /* @__PURE__ */ function() {
    function Inr2(value0) {
      this.value0 = value0;
    }
    ;
    Inr2.create = function(value0) {
      return new Inr2(value0);
    };
    return Inr2;
  }();
  var NoArguments = /* @__PURE__ */ function() {
    function NoArguments2() {
    }
    ;
    NoArguments2.value = new NoArguments2();
    return NoArguments2;
  }();
  var Constructor = function(x) {
    return x;
  };
  var to = function(dict) {
    return dict.to;
  };
  var from = function(dict) {
    return dict.from;
  };

  // output/Data.Maybe/index.js
  var identity3 = /* @__PURE__ */ identity(categoryFn);
  var Nothing = /* @__PURE__ */ function() {
    function Nothing2() {
    }
    ;
    Nothing2.value = new Nothing2();
    return Nothing2;
  }();
  var Just = /* @__PURE__ */ function() {
    function Just2(value0) {
      this.value0 = value0;
    }
    ;
    Just2.create = function(value0) {
      return new Just2(value0);
    };
    return Just2;
  }();
  var showMaybe = function(dictShow) {
    var show9 = show(dictShow);
    return {
      show: function(v) {
        if (v instanceof Just) {
          return "(Just " + (show9(v.value0) + ")");
        }
        ;
        if (v instanceof Nothing) {
          return "Nothing";
        }
        ;
        throw new Error("Failed pattern match at Data.Maybe (line 223, column 1 - line 225, column 28): " + [v.constructor.name]);
      }
    };
  };
  var maybe = function(v) {
    return function(v1) {
      return function(v2) {
        if (v2 instanceof Nothing) {
          return v;
        }
        ;
        if (v2 instanceof Just) {
          return v1(v2.value0);
        }
        ;
        throw new Error("Failed pattern match at Data.Maybe (line 237, column 1 - line 237, column 51): " + [v.constructor.name, v1.constructor.name, v2.constructor.name]);
      };
    };
  };
  var isNothing = /* @__PURE__ */ maybe(true)(/* @__PURE__ */ $$const(false));
  var functorMaybe = {
    map: function(v) {
      return function(v1) {
        if (v1 instanceof Just) {
          return new Just(v(v1.value0));
        }
        ;
        return Nothing.value;
      };
    }
  };
  var map2 = /* @__PURE__ */ map(functorMaybe);
  var fromMaybe = function(a) {
    return maybe(a)(identity3);
  };
  var fromJust = function() {
    return function(v) {
      if (v instanceof Just) {
        return v.value0;
      }
      ;
      throw new Error("Failed pattern match at Data.Maybe (line 288, column 1 - line 288, column 46): " + [v.constructor.name]);
    };
  };
  var applyMaybe = {
    apply: function(v) {
      return function(v1) {
        if (v instanceof Just) {
          return map2(v.value0)(v1);
        }
        ;
        if (v instanceof Nothing) {
          return Nothing.value;
        }
        ;
        throw new Error("Failed pattern match at Data.Maybe (line 67, column 1 - line 69, column 30): " + [v.constructor.name, v1.constructor.name]);
      };
    },
    Functor0: function() {
      return functorMaybe;
    }
  };
  var bindMaybe = {
    bind: function(v) {
      return function(v1) {
        if (v instanceof Just) {
          return v1(v.value0);
        }
        ;
        if (v instanceof Nothing) {
          return Nothing.value;
        }
        ;
        throw new Error("Failed pattern match at Data.Maybe (line 125, column 1 - line 127, column 28): " + [v.constructor.name, v1.constructor.name]);
      };
    },
    Apply0: function() {
      return applyMaybe;
    }
  };
  var applicativeMaybe = /* @__PURE__ */ function() {
    return {
      pure: Just.create,
      Apply0: function() {
        return applyMaybe;
      }
    };
  }();
  var altMaybe = {
    alt: function(v) {
      return function(v1) {
        if (v instanceof Nothing) {
          return v1;
        }
        ;
        return v;
      };
    },
    Functor0: function() {
      return functorMaybe;
    }
  };
  var plusMaybe = /* @__PURE__ */ function() {
    return {
      empty: Nothing.value,
      Alt0: function() {
        return altMaybe;
      }
    };
  }();
  var alternativeMaybe = {
    Applicative0: function() {
      return applicativeMaybe;
    },
    Plus1: function() {
      return plusMaybe;
    }
  };

  // output/Data.Either/index.js
  var Left = /* @__PURE__ */ function() {
    function Left2(value0) {
      this.value0 = value0;
    }
    ;
    Left2.create = function(value0) {
      return new Left2(value0);
    };
    return Left2;
  }();
  var Right = /* @__PURE__ */ function() {
    function Right2(value0) {
      this.value0 = value0;
    }
    ;
    Right2.create = function(value0) {
      return new Right2(value0);
    };
    return Right2;
  }();
  var showEither = function(dictShow) {
    var show9 = show(dictShow);
    return function(dictShow1) {
      var show14 = show(dictShow1);
      return {
        show: function(v) {
          if (v instanceof Left) {
            return "(Left " + (show9(v.value0) + ")");
          }
          ;
          if (v instanceof Right) {
            return "(Right " + (show14(v.value0) + ")");
          }
          ;
          throw new Error("Failed pattern match at Data.Either (line 173, column 1 - line 175, column 46): " + [v.constructor.name]);
        }
      };
    };
  };
  var note = function(a) {
    return maybe(new Left(a))(Right.create);
  };
  var functorEither = {
    map: function(f) {
      return function(m) {
        if (m instanceof Left) {
          return new Left(m.value0);
        }
        ;
        if (m instanceof Right) {
          return new Right(f(m.value0));
        }
        ;
        throw new Error("Failed pattern match at Data.Either (line 0, column 0 - line 0, column 0): " + [m.constructor.name]);
      };
    }
  };
  var map3 = /* @__PURE__ */ map(functorEither);
  var either = function(v) {
    return function(v1) {
      return function(v2) {
        if (v2 instanceof Left) {
          return v(v2.value0);
        }
        ;
        if (v2 instanceof Right) {
          return v1(v2.value0);
        }
        ;
        throw new Error("Failed pattern match at Data.Either (line 208, column 1 - line 208, column 64): " + [v.constructor.name, v1.constructor.name, v2.constructor.name]);
      };
    };
  };
  var applyEither = {
    apply: function(v) {
      return function(v1) {
        if (v instanceof Left) {
          return new Left(v.value0);
        }
        ;
        if (v instanceof Right) {
          return map3(v.value0)(v1);
        }
        ;
        throw new Error("Failed pattern match at Data.Either (line 70, column 1 - line 72, column 30): " + [v.constructor.name, v1.constructor.name]);
      };
    },
    Functor0: function() {
      return functorEither;
    }
  };
  var bindEither = {
    bind: /* @__PURE__ */ either(function(e) {
      return function(v) {
        return new Left(e);
      };
    })(function(a) {
      return function(f) {
        return f(a);
      };
    }),
    Apply0: function() {
      return applyEither;
    }
  };
  var applicativeEither = /* @__PURE__ */ function() {
    return {
      pure: Right.create,
      Apply0: function() {
        return applyEither;
      }
    };
  }();

  // output/Effect/foreign.js
  var pureE = function(a) {
    return function() {
      return a;
    };
  };
  var bindE = function(a) {
    return function(f) {
      return function() {
        return f(a())();
      };
    };
  };

  // output/Control.Monad/index.js
  var ap = function(dictMonad) {
    var bind6 = bind(dictMonad.Bind1());
    var pure7 = pure(dictMonad.Applicative0());
    return function(f) {
      return function(a) {
        return bind6(f)(function(f$prime) {
          return bind6(a)(function(a$prime) {
            return pure7(f$prime(a$prime));
          });
        });
      };
    };
  };

  // output/Data.Monoid/index.js
  var mempty = function(dict) {
    return dict.mempty;
  };

  // output/Effect/index.js
  var $runtime_lazy = function(name2, moduleName, init3) {
    var state2 = 0;
    var val;
    return function(lineNumber) {
      if (state2 === 2)
        return val;
      if (state2 === 1)
        throw new ReferenceError(name2 + " was needed before it finished initializing (module " + moduleName + ", line " + lineNumber + ")", moduleName, lineNumber);
      state2 = 1;
      val = init3();
      state2 = 2;
      return val;
    };
  };
  var monadEffect = {
    Applicative0: function() {
      return applicativeEffect;
    },
    Bind1: function() {
      return bindEffect;
    }
  };
  var bindEffect = {
    bind: bindE,
    Apply0: function() {
      return $lazy_applyEffect(0);
    }
  };
  var applicativeEffect = {
    pure: pureE,
    Apply0: function() {
      return $lazy_applyEffect(0);
    }
  };
  var $lazy_functorEffect = /* @__PURE__ */ $runtime_lazy("functorEffect", "Effect", function() {
    return {
      map: liftA1(applicativeEffect)
    };
  });
  var $lazy_applyEffect = /* @__PURE__ */ $runtime_lazy("applyEffect", "Effect", function() {
    return {
      apply: ap(monadEffect),
      Functor0: function() {
        return $lazy_functorEffect(0);
      }
    };
  });
  var functorEffect = /* @__PURE__ */ $lazy_functorEffect(20);

  // output/Effect.Exception/foreign.js
  function error(msg) {
    return new Error(msg);
  }

  // output/Control.Monad.Error.Class/index.js
  var throwError = function(dict) {
    return dict.throwError;
  };

  // output/Data.Identity/index.js
  var Identity = function(x) {
    return x;
  };
  var functorIdentity = {
    map: function(f) {
      return function(m) {
        return f(m);
      };
    }
  };
  var applyIdentity = {
    apply: function(v) {
      return function(v1) {
        return v(v1);
      };
    },
    Functor0: function() {
      return functorIdentity;
    }
  };
  var bindIdentity = {
    bind: function(v) {
      return function(f) {
        return f(v);
      };
    },
    Apply0: function() {
      return applyIdentity;
    }
  };
  var applicativeIdentity = {
    pure: Identity,
    Apply0: function() {
      return applyIdentity;
    }
  };
  var monadIdentity = {
    Applicative0: function() {
      return applicativeIdentity;
    },
    Bind1: function() {
      return bindIdentity;
    }
  };

  // output/Effect.Ref/foreign.js
  var _new = function(val) {
    return function() {
      return { value: val };
    };
  };
  var read = function(ref) {
    return function() {
      return ref.value;
    };
  };
  var write = function(val) {
    return function(ref) {
      return function() {
        ref.value = val;
      };
    };
  };

  // output/Effect.Ref/index.js
  var $$new = _new;

  // output/Data.Tuple/index.js
  var Tuple = /* @__PURE__ */ function() {
    function Tuple2(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    Tuple2.create = function(value0) {
      return function(value1) {
        return new Tuple2(value0, value1);
      };
    };
    return Tuple2;
  }();
  var uncurry = function(f) {
    return function(v) {
      return f(v.value0)(v.value1);
    };
  };
  var snd = function(v) {
    return v.value1;
  };
  var showTuple = function(dictShow) {
    var show9 = show(dictShow);
    return function(dictShow1) {
      var show14 = show(dictShow1);
      return {
        show: function(v) {
          return "(Tuple " + (show9(v.value0) + (" " + (show14(v.value1) + ")")));
        }
      };
    };
  };
  var fst = function(v) {
    return v.value0;
  };

  // output/Effect.Class/index.js
  var liftEffect = function(dict) {
    return dict.liftEffect;
  };

  // output/Control.Monad.Except.Trans/index.js
  var map4 = /* @__PURE__ */ map(functorEither);
  var ExceptT = function(x) {
    return x;
  };
  var runExceptT = function(v) {
    return v;
  };
  var mapExceptT = function(f) {
    return function(v) {
      return f(v);
    };
  };
  var functorExceptT = function(dictFunctor) {
    var map13 = map(dictFunctor);
    return {
      map: function(f) {
        return mapExceptT(map13(map4(f)));
      }
    };
  };
  var monadExceptT = function(dictMonad) {
    return {
      Applicative0: function() {
        return applicativeExceptT(dictMonad);
      },
      Bind1: function() {
        return bindExceptT(dictMonad);
      }
    };
  };
  var bindExceptT = function(dictMonad) {
    var bind6 = bind(dictMonad.Bind1());
    var pure7 = pure(dictMonad.Applicative0());
    return {
      bind: function(v) {
        return function(k) {
          return bind6(v)(either(function($187) {
            return pure7(Left.create($187));
          })(function(a) {
            var v1 = k(a);
            return v1;
          }));
        };
      },
      Apply0: function() {
        return applyExceptT(dictMonad);
      }
    };
  };
  var applyExceptT = function(dictMonad) {
    var functorExceptT1 = functorExceptT(dictMonad.Bind1().Apply0().Functor0());
    return {
      apply: ap(monadExceptT(dictMonad)),
      Functor0: function() {
        return functorExceptT1;
      }
    };
  };
  var applicativeExceptT = function(dictMonad) {
    return {
      pure: function() {
        var $188 = pure(dictMonad.Applicative0());
        return function($189) {
          return ExceptT($188(Right.create($189)));
        };
      }(),
      Apply0: function() {
        return applyExceptT(dictMonad);
      }
    };
  };
  var monadThrowExceptT = function(dictMonad) {
    var monadExceptT1 = monadExceptT(dictMonad);
    return {
      throwError: function() {
        var $198 = pure(dictMonad.Applicative0());
        return function($199) {
          return ExceptT($198(Left.create($199)));
        };
      }(),
      Monad0: function() {
        return monadExceptT1;
      }
    };
  };
  var altExceptT = function(dictSemigroup) {
    var append4 = append(dictSemigroup);
    return function(dictMonad) {
      var Bind1 = dictMonad.Bind1();
      var bind6 = bind(Bind1);
      var pure7 = pure(dictMonad.Applicative0());
      var functorExceptT1 = functorExceptT(Bind1.Apply0().Functor0());
      return {
        alt: function(v) {
          return function(v1) {
            return bind6(v)(function(rm) {
              if (rm instanceof Right) {
                return pure7(new Right(rm.value0));
              }
              ;
              if (rm instanceof Left) {
                return bind6(v1)(function(rn) {
                  if (rn instanceof Right) {
                    return pure7(new Right(rn.value0));
                  }
                  ;
                  if (rn instanceof Left) {
                    return pure7(new Left(append4(rm.value0)(rn.value0)));
                  }
                  ;
                  throw new Error("Failed pattern match at Control.Monad.Except.Trans (line 86, column 9 - line 88, column 49): " + [rn.constructor.name]);
                });
              }
              ;
              throw new Error("Failed pattern match at Control.Monad.Except.Trans (line 82, column 5 - line 88, column 49): " + [rm.constructor.name]);
            });
          };
        },
        Functor0: function() {
          return functorExceptT1;
        }
      };
    };
  };

  // output/Unsafe.Coerce/foreign.js
  var unsafeCoerce2 = function(x) {
    return x;
  };

  // output/Safe.Coerce/index.js
  var coerce = function() {
    return unsafeCoerce2;
  };

  // output/Data.Newtype/index.js
  var coerce2 = /* @__PURE__ */ coerce();
  var unwrap = function() {
    return coerce2;
  };

  // output/Control.Monad.Except/index.js
  var unwrap2 = /* @__PURE__ */ unwrap();
  var runExcept = function($3) {
    return unwrap2(runExceptT($3));
  };

  // output/Data.Foldable/foreign.js
  var foldrArray = function(f) {
    return function(init3) {
      return function(xs) {
        var acc = init3;
        var len = xs.length;
        for (var i = len - 1; i >= 0; i--) {
          acc = f(xs[i])(acc);
        }
        return acc;
      };
    };
  };
  var foldlArray = function(f) {
    return function(init3) {
      return function(xs) {
        var acc = init3;
        var len = xs.length;
        for (var i = 0; i < len; i++) {
          acc = f(acc)(xs[i]);
        }
        return acc;
      };
    };
  };

  // output/Control.Plus/index.js
  var empty = function(dict) {
    return dict.empty;
  };

  // output/Data.Bifunctor/index.js
  var identity4 = /* @__PURE__ */ identity(categoryFn);
  var bimap = function(dict) {
    return dict.bimap;
  };
  var lmap = function(dictBifunctor) {
    var bimap1 = bimap(dictBifunctor);
    return function(f) {
      return bimap1(f)(identity4);
    };
  };
  var bifunctorEither = {
    bimap: function(v) {
      return function(v1) {
        return function(v2) {
          if (v2 instanceof Left) {
            return new Left(v(v2.value0));
          }
          ;
          if (v2 instanceof Right) {
            return new Right(v1(v2.value0));
          }
          ;
          throw new Error("Failed pattern match at Data.Bifunctor (line 32, column 1 - line 34, column 36): " + [v.constructor.name, v1.constructor.name, v2.constructor.name]);
        };
      };
    }
  };

  // output/Data.Foldable/index.js
  var foldr = function(dict) {
    return dict.foldr;
  };
  var traverse_ = function(dictApplicative) {
    var applySecond2 = applySecond(dictApplicative.Apply0());
    var pure7 = pure(dictApplicative);
    return function(dictFoldable) {
      var foldr22 = foldr(dictFoldable);
      return function(f) {
        return foldr22(function($454) {
          return applySecond2(f($454));
        })(pure7(unit));
      };
    };
  };
  var foldl = function(dict) {
    return dict.foldl;
  };
  var sum = function(dictFoldable) {
    var foldl22 = foldl(dictFoldable);
    return function(dictSemiring) {
      return foldl22(add(dictSemiring))(zero(dictSemiring));
    };
  };
  var foldMapDefaultR = function(dictFoldable) {
    var foldr22 = foldr(dictFoldable);
    return function(dictMonoid) {
      var append4 = append(dictMonoid.Semigroup0());
      var mempty3 = mempty(dictMonoid);
      return function(f) {
        return foldr22(function(x) {
          return function(acc) {
            return append4(f(x))(acc);
          };
        })(mempty3);
      };
    };
  };
  var foldableArray = {
    foldr: foldrArray,
    foldl: foldlArray,
    foldMap: function(dictMonoid) {
      return foldMapDefaultR(foldableArray)(dictMonoid);
    }
  };
  var find = function(dictFoldable) {
    var foldl22 = foldl(dictFoldable);
    return function(p) {
      var go = function(v) {
        return function(v1) {
          if (v instanceof Nothing && p(v1)) {
            return new Just(v1);
          }
          ;
          return v;
        };
      };
      return foldl22(go)(Nothing.value);
    };
  };

  // output/Data.Traversable/foreign.js
  var traverseArrayImpl = function() {
    function array1(a) {
      return [a];
    }
    function array2(a) {
      return function(b) {
        return [a, b];
      };
    }
    function array3(a) {
      return function(b) {
        return function(c) {
          return [a, b, c];
        };
      };
    }
    function concat2(xs) {
      return function(ys) {
        return xs.concat(ys);
      };
    }
    return function(apply2) {
      return function(map13) {
        return function(pure7) {
          return function(f) {
            return function(array) {
              function go(bot, top2) {
                switch (top2 - bot) {
                  case 0:
                    return pure7([]);
                  case 1:
                    return map13(array1)(f(array[bot]));
                  case 2:
                    return apply2(map13(array2)(f(array[bot])))(f(array[bot + 1]));
                  case 3:
                    return apply2(apply2(map13(array3)(f(array[bot])))(f(array[bot + 1])))(f(array[bot + 2]));
                  default:
                    var pivot = bot + Math.floor((top2 - bot) / 4) * 2;
                    return apply2(map13(concat2)(go(bot, pivot)))(go(pivot, top2));
                }
              }
              return go(0, array.length);
            };
          };
        };
      };
    };
  }();

  // output/Data.Traversable/index.js
  var traverse = function(dict) {
    return dict.traverse;
  };

  // output/Data.TraversableWithIndex/index.js
  var traverseWithIndex = function(dict) {
    return dict.traverseWithIndex;
  };

  // output/Data.Unfoldable1/foreign.js
  var unfoldr1ArrayImpl = function(isNothing2) {
    return function(fromJust3) {
      return function(fst2) {
        return function(snd2) {
          return function(f) {
            return function(b) {
              var result = [];
              var value = b;
              while (true) {
                var tuple = f(value);
                result.push(fst2(tuple));
                var maybe2 = snd2(tuple);
                if (isNothing2(maybe2))
                  return result;
                value = fromJust3(maybe2);
              }
            };
          };
        };
      };
    };
  };

  // output/Data.Unfoldable1/index.js
  var fromJust2 = /* @__PURE__ */ fromJust();
  var unfoldr1 = function(dict) {
    return dict.unfoldr1;
  };
  var unfoldable1Array = {
    unfoldr1: /* @__PURE__ */ unfoldr1ArrayImpl(isNothing)(fromJust2)(fst)(snd)
  };
  var replicate1 = function(dictUnfoldable1) {
    var unfoldr11 = unfoldr1(dictUnfoldable1);
    return function(n) {
      return function(v) {
        var step2 = function(i) {
          if (i <= 0) {
            return new Tuple(v, Nothing.value);
          }
          ;
          if (otherwise) {
            return new Tuple(v, new Just(i - 1 | 0));
          }
          ;
          throw new Error("Failed pattern match at Data.Unfoldable1 (line 68, column 5 - line 68, column 39): " + [i.constructor.name]);
        };
        return unfoldr11(step2)(n - 1 | 0);
      };
    };
  };
  var singleton = function(dictUnfoldable1) {
    return replicate1(dictUnfoldable1)(1);
  };

  // output/Data.NonEmpty/index.js
  var NonEmpty = /* @__PURE__ */ function() {
    function NonEmpty2(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    NonEmpty2.create = function(value0) {
      return function(value1) {
        return new NonEmpty2(value0, value1);
      };
    };
    return NonEmpty2;
  }();
  var singleton2 = function(dictPlus) {
    var empty4 = empty(dictPlus);
    return function(a) {
      return new NonEmpty(a, empty4);
    };
  };

  // output/Data.List.Types/index.js
  var Nil = /* @__PURE__ */ function() {
    function Nil3() {
    }
    ;
    Nil3.value = new Nil3();
    return Nil3;
  }();
  var Cons = /* @__PURE__ */ function() {
    function Cons3(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    Cons3.create = function(value0) {
      return function(value1) {
        return new Cons3(value0, value1);
      };
    };
    return Cons3;
  }();
  var NonEmptyList = function(x) {
    return x;
  };
  var toList = function(v) {
    return new Cons(v.value0, v.value1);
  };
  var listMap = function(f) {
    var chunkedRevMap = function($copy_v) {
      return function($copy_v1) {
        var $tco_var_v = $copy_v;
        var $tco_done = false;
        var $tco_result;
        function $tco_loop(v, v1) {
          if (v1 instanceof Cons && (v1.value1 instanceof Cons && v1.value1.value1 instanceof Cons)) {
            $tco_var_v = new Cons(v1, v);
            $copy_v1 = v1.value1.value1.value1;
            return;
          }
          ;
          var unrolledMap = function(v2) {
            if (v2 instanceof Cons && (v2.value1 instanceof Cons && v2.value1.value1 instanceof Nil)) {
              return new Cons(f(v2.value0), new Cons(f(v2.value1.value0), Nil.value));
            }
            ;
            if (v2 instanceof Cons && v2.value1 instanceof Nil) {
              return new Cons(f(v2.value0), Nil.value);
            }
            ;
            return Nil.value;
          };
          var reverseUnrolledMap = function($copy_v2) {
            return function($copy_v3) {
              var $tco_var_v2 = $copy_v2;
              var $tco_done1 = false;
              var $tco_result2;
              function $tco_loop2(v2, v3) {
                if (v2 instanceof Cons && (v2.value0 instanceof Cons && (v2.value0.value1 instanceof Cons && v2.value0.value1.value1 instanceof Cons))) {
                  $tco_var_v2 = v2.value1;
                  $copy_v3 = new Cons(f(v2.value0.value0), new Cons(f(v2.value0.value1.value0), new Cons(f(v2.value0.value1.value1.value0), v3)));
                  return;
                }
                ;
                $tco_done1 = true;
                return v3;
              }
              ;
              while (!$tco_done1) {
                $tco_result2 = $tco_loop2($tco_var_v2, $copy_v3);
              }
              ;
              return $tco_result2;
            };
          };
          $tco_done = true;
          return reverseUnrolledMap(v)(unrolledMap(v1));
        }
        ;
        while (!$tco_done) {
          $tco_result = $tco_loop($tco_var_v, $copy_v1);
        }
        ;
        return $tco_result;
      };
    };
    return chunkedRevMap(Nil.value);
  };
  var functorList = {
    map: listMap
  };
  var foldableList = {
    foldr: function(f) {
      return function(b) {
        var rev = function() {
          var go = function($copy_v) {
            return function($copy_v1) {
              var $tco_var_v = $copy_v;
              var $tco_done = false;
              var $tco_result;
              function $tco_loop(v, v1) {
                if (v1 instanceof Nil) {
                  $tco_done = true;
                  return v;
                }
                ;
                if (v1 instanceof Cons) {
                  $tco_var_v = new Cons(v1.value0, v);
                  $copy_v1 = v1.value1;
                  return;
                }
                ;
                throw new Error("Failed pattern match at Data.List.Types (line 107, column 7 - line 107, column 23): " + [v.constructor.name, v1.constructor.name]);
              }
              ;
              while (!$tco_done) {
                $tco_result = $tco_loop($tco_var_v, $copy_v1);
              }
              ;
              return $tco_result;
            };
          };
          return go(Nil.value);
        }();
        var $284 = foldl(foldableList)(flip(f))(b);
        return function($285) {
          return $284(rev($285));
        };
      };
    },
    foldl: function(f) {
      var go = function($copy_b) {
        return function($copy_v) {
          var $tco_var_b = $copy_b;
          var $tco_done1 = false;
          var $tco_result;
          function $tco_loop(b, v) {
            if (v instanceof Nil) {
              $tco_done1 = true;
              return b;
            }
            ;
            if (v instanceof Cons) {
              $tco_var_b = f(b)(v.value0);
              $copy_v = v.value1;
              return;
            }
            ;
            throw new Error("Failed pattern match at Data.List.Types (line 111, column 12 - line 113, column 30): " + [v.constructor.name]);
          }
          ;
          while (!$tco_done1) {
            $tco_result = $tco_loop($tco_var_b, $copy_v);
          }
          ;
          return $tco_result;
        };
      };
      return go;
    },
    foldMap: function(dictMonoid) {
      var append22 = append(dictMonoid.Semigroup0());
      var mempty3 = mempty(dictMonoid);
      return function(f) {
        return foldl(foldableList)(function(acc) {
          var $286 = append22(acc);
          return function($287) {
            return $286(f($287));
          };
        })(mempty3);
      };
    }
  };
  var foldr2 = /* @__PURE__ */ foldr(foldableList);
  var semigroupList = {
    append: function(xs) {
      return function(ys) {
        return foldr2(Cons.create)(ys)(xs);
      };
    }
  };
  var append1 = /* @__PURE__ */ append(semigroupList);
  var semigroupNonEmptyList = {
    append: function(v) {
      return function(as$prime) {
        return new NonEmpty(v.value0, append1(v.value1)(toList(as$prime)));
      };
    }
  };
  var altList = {
    alt: append1,
    Functor0: function() {
      return functorList;
    }
  };
  var plusList = /* @__PURE__ */ function() {
    return {
      empty: Nil.value,
      Alt0: function() {
        return altList;
      }
    };
  }();

  // output/Effect.Aff/foreign.js
  var Aff = function() {
    var EMPTY = {};
    var PURE = "Pure";
    var THROW = "Throw";
    var CATCH = "Catch";
    var SYNC = "Sync";
    var ASYNC = "Async";
    var BIND = "Bind";
    var BRACKET = "Bracket";
    var FORK = "Fork";
    var SEQ = "Sequential";
    var MAP = "Map";
    var APPLY = "Apply";
    var ALT = "Alt";
    var CONS = "Cons";
    var RESUME = "Resume";
    var RELEASE = "Release";
    var FINALIZER = "Finalizer";
    var FINALIZED = "Finalized";
    var FORKED = "Forked";
    var FIBER = "Fiber";
    var THUNK = "Thunk";
    function Aff2(tag, _1, _2, _3) {
      this.tag = tag;
      this._1 = _1;
      this._2 = _2;
      this._3 = _3;
    }
    function AffCtr(tag) {
      var fn = function(_1, _2, _3) {
        return new Aff2(tag, _1, _2, _3);
      };
      fn.tag = tag;
      return fn;
    }
    function nonCanceler2(error3) {
      return new Aff2(PURE, void 0);
    }
    function runEff(eff) {
      try {
        eff();
      } catch (error3) {
        setTimeout(function() {
          throw error3;
        }, 0);
      }
    }
    function runSync(left, right, eff) {
      try {
        return right(eff());
      } catch (error3) {
        return left(error3);
      }
    }
    function runAsync(left, eff, k) {
      try {
        return eff(k)();
      } catch (error3) {
        k(left(error3))();
        return nonCanceler2;
      }
    }
    var Scheduler = function() {
      var limit = 1024;
      var size3 = 0;
      var ix = 0;
      var queue = new Array(limit);
      var draining = false;
      function drain() {
        var thunk;
        draining = true;
        while (size3 !== 0) {
          size3--;
          thunk = queue[ix];
          queue[ix] = void 0;
          ix = (ix + 1) % limit;
          thunk();
        }
        draining = false;
      }
      return {
        isDraining: function() {
          return draining;
        },
        enqueue: function(cb) {
          var i, tmp;
          if (size3 === limit) {
            tmp = draining;
            drain();
            draining = tmp;
          }
          queue[(ix + size3) % limit] = cb;
          size3++;
          if (!draining) {
            drain();
          }
        }
      };
    }();
    function Supervisor(util) {
      var fibers = {};
      var fiberId = 0;
      var count = 0;
      return {
        register: function(fiber) {
          var fid = fiberId++;
          fiber.onComplete({
            rethrow: true,
            handler: function(result) {
              return function() {
                count--;
                delete fibers[fid];
              };
            }
          })();
          fibers[fid] = fiber;
          count++;
        },
        isEmpty: function() {
          return count === 0;
        },
        killAll: function(killError, cb) {
          return function() {
            if (count === 0) {
              return cb();
            }
            var killCount = 0;
            var kills = {};
            function kill(fid) {
              kills[fid] = fibers[fid].kill(killError, function(result) {
                return function() {
                  delete kills[fid];
                  killCount--;
                  if (util.isLeft(result) && util.fromLeft(result)) {
                    setTimeout(function() {
                      throw util.fromLeft(result);
                    }, 0);
                  }
                  if (killCount === 0) {
                    cb();
                  }
                };
              })();
            }
            for (var k in fibers) {
              if (fibers.hasOwnProperty(k)) {
                killCount++;
                kill(k);
              }
            }
            fibers = {};
            fiberId = 0;
            count = 0;
            return function(error3) {
              return new Aff2(SYNC, function() {
                for (var k2 in kills) {
                  if (kills.hasOwnProperty(k2)) {
                    kills[k2]();
                  }
                }
              });
            };
          };
        }
      };
    }
    var SUSPENDED = 0;
    var CONTINUE = 1;
    var STEP_BIND = 2;
    var STEP_RESULT = 3;
    var PENDING = 4;
    var RETURN = 5;
    var COMPLETED = 6;
    function Fiber(util, supervisor, aff) {
      var runTick = 0;
      var status = SUSPENDED;
      var step2 = aff;
      var fail2 = null;
      var interrupt = null;
      var bhead = null;
      var btail = null;
      var attempts = null;
      var bracketCount = 0;
      var joinId = 0;
      var joins = null;
      var rethrow = true;
      function run3(localRunTick) {
        var tmp, result, attempt;
        while (true) {
          tmp = null;
          result = null;
          attempt = null;
          switch (status) {
            case STEP_BIND:
              status = CONTINUE;
              try {
                step2 = bhead(step2);
                if (btail === null) {
                  bhead = null;
                } else {
                  bhead = btail._1;
                  btail = btail._2;
                }
              } catch (e) {
                status = RETURN;
                fail2 = util.left(e);
                step2 = null;
              }
              break;
            case STEP_RESULT:
              if (util.isLeft(step2)) {
                status = RETURN;
                fail2 = step2;
                step2 = null;
              } else if (bhead === null) {
                status = RETURN;
              } else {
                status = STEP_BIND;
                step2 = util.fromRight(step2);
              }
              break;
            case CONTINUE:
              switch (step2.tag) {
                case BIND:
                  if (bhead) {
                    btail = new Aff2(CONS, bhead, btail);
                  }
                  bhead = step2._2;
                  status = CONTINUE;
                  step2 = step2._1;
                  break;
                case PURE:
                  if (bhead === null) {
                    status = RETURN;
                    step2 = util.right(step2._1);
                  } else {
                    status = STEP_BIND;
                    step2 = step2._1;
                  }
                  break;
                case SYNC:
                  status = STEP_RESULT;
                  step2 = runSync(util.left, util.right, step2._1);
                  break;
                case ASYNC:
                  status = PENDING;
                  step2 = runAsync(util.left, step2._1, function(result2) {
                    return function() {
                      if (runTick !== localRunTick) {
                        return;
                      }
                      runTick++;
                      Scheduler.enqueue(function() {
                        if (runTick !== localRunTick + 1) {
                          return;
                        }
                        status = STEP_RESULT;
                        step2 = result2;
                        run3(runTick);
                      });
                    };
                  });
                  return;
                case THROW:
                  status = RETURN;
                  fail2 = util.left(step2._1);
                  step2 = null;
                  break;
                case CATCH:
                  if (bhead === null) {
                    attempts = new Aff2(CONS, step2, attempts, interrupt);
                  } else {
                    attempts = new Aff2(CONS, step2, new Aff2(CONS, new Aff2(RESUME, bhead, btail), attempts, interrupt), interrupt);
                  }
                  bhead = null;
                  btail = null;
                  status = CONTINUE;
                  step2 = step2._1;
                  break;
                case BRACKET:
                  bracketCount++;
                  if (bhead === null) {
                    attempts = new Aff2(CONS, step2, attempts, interrupt);
                  } else {
                    attempts = new Aff2(CONS, step2, new Aff2(CONS, new Aff2(RESUME, bhead, btail), attempts, interrupt), interrupt);
                  }
                  bhead = null;
                  btail = null;
                  status = CONTINUE;
                  step2 = step2._1;
                  break;
                case FORK:
                  status = STEP_RESULT;
                  tmp = Fiber(util, supervisor, step2._2);
                  if (supervisor) {
                    supervisor.register(tmp);
                  }
                  if (step2._1) {
                    tmp.run();
                  }
                  step2 = util.right(tmp);
                  break;
                case SEQ:
                  status = CONTINUE;
                  step2 = sequential2(util, supervisor, step2._1);
                  break;
              }
              break;
            case RETURN:
              bhead = null;
              btail = null;
              if (attempts === null) {
                status = COMPLETED;
                step2 = interrupt || fail2 || step2;
              } else {
                tmp = attempts._3;
                attempt = attempts._1;
                attempts = attempts._2;
                switch (attempt.tag) {
                  case CATCH:
                    if (interrupt && interrupt !== tmp && bracketCount === 0) {
                      status = RETURN;
                    } else if (fail2) {
                      status = CONTINUE;
                      step2 = attempt._2(util.fromLeft(fail2));
                      fail2 = null;
                    }
                    break;
                  case RESUME:
                    if (interrupt && interrupt !== tmp && bracketCount === 0 || fail2) {
                      status = RETURN;
                    } else {
                      bhead = attempt._1;
                      btail = attempt._2;
                      status = STEP_BIND;
                      step2 = util.fromRight(step2);
                    }
                    break;
                  case BRACKET:
                    bracketCount--;
                    if (fail2 === null) {
                      result = util.fromRight(step2);
                      attempts = new Aff2(CONS, new Aff2(RELEASE, attempt._2, result), attempts, tmp);
                      if (interrupt === tmp || bracketCount > 0) {
                        status = CONTINUE;
                        step2 = attempt._3(result);
                      }
                    }
                    break;
                  case RELEASE:
                    attempts = new Aff2(CONS, new Aff2(FINALIZED, step2, fail2), attempts, interrupt);
                    status = CONTINUE;
                    if (interrupt && interrupt !== tmp && bracketCount === 0) {
                      step2 = attempt._1.killed(util.fromLeft(interrupt))(attempt._2);
                    } else if (fail2) {
                      step2 = attempt._1.failed(util.fromLeft(fail2))(attempt._2);
                    } else {
                      step2 = attempt._1.completed(util.fromRight(step2))(attempt._2);
                    }
                    fail2 = null;
                    bracketCount++;
                    break;
                  case FINALIZER:
                    bracketCount++;
                    attempts = new Aff2(CONS, new Aff2(FINALIZED, step2, fail2), attempts, interrupt);
                    status = CONTINUE;
                    step2 = attempt._1;
                    break;
                  case FINALIZED:
                    bracketCount--;
                    status = RETURN;
                    step2 = attempt._1;
                    fail2 = attempt._2;
                    break;
                }
              }
              break;
            case COMPLETED:
              for (var k in joins) {
                if (joins.hasOwnProperty(k)) {
                  rethrow = rethrow && joins[k].rethrow;
                  runEff(joins[k].handler(step2));
                }
              }
              joins = null;
              if (interrupt && fail2) {
                setTimeout(function() {
                  throw util.fromLeft(fail2);
                }, 0);
              } else if (util.isLeft(step2) && rethrow) {
                setTimeout(function() {
                  if (rethrow) {
                    throw util.fromLeft(step2);
                  }
                }, 0);
              }
              return;
            case SUSPENDED:
              status = CONTINUE;
              break;
            case PENDING:
              return;
          }
        }
      }
      function onComplete(join3) {
        return function() {
          if (status === COMPLETED) {
            rethrow = rethrow && join3.rethrow;
            join3.handler(step2)();
            return function() {
            };
          }
          var jid = joinId++;
          joins = joins || {};
          joins[jid] = join3;
          return function() {
            if (joins !== null) {
              delete joins[jid];
            }
          };
        };
      }
      function kill(error3, cb) {
        return function() {
          if (status === COMPLETED) {
            cb(util.right(void 0))();
            return function() {
            };
          }
          var canceler = onComplete({
            rethrow: false,
            handler: function() {
              return cb(util.right(void 0));
            }
          })();
          switch (status) {
            case SUSPENDED:
              interrupt = util.left(error3);
              status = COMPLETED;
              step2 = interrupt;
              run3(runTick);
              break;
            case PENDING:
              if (interrupt === null) {
                interrupt = util.left(error3);
              }
              if (bracketCount === 0) {
                if (status === PENDING) {
                  attempts = new Aff2(CONS, new Aff2(FINALIZER, step2(error3)), attempts, interrupt);
                }
                status = RETURN;
                step2 = null;
                fail2 = null;
                run3(++runTick);
              }
              break;
            default:
              if (interrupt === null) {
                interrupt = util.left(error3);
              }
              if (bracketCount === 0) {
                status = RETURN;
                step2 = null;
                fail2 = null;
              }
          }
          return canceler;
        };
      }
      function join2(cb) {
        return function() {
          var canceler = onComplete({
            rethrow: false,
            handler: cb
          })();
          if (status === SUSPENDED) {
            run3(runTick);
          }
          return canceler;
        };
      }
      return {
        kill,
        join: join2,
        onComplete,
        isSuspended: function() {
          return status === SUSPENDED;
        },
        run: function() {
          if (status === SUSPENDED) {
            if (!Scheduler.isDraining()) {
              Scheduler.enqueue(function() {
                run3(runTick);
              });
            } else {
              run3(runTick);
            }
          }
        }
      };
    }
    function runPar(util, supervisor, par, cb) {
      var fiberId = 0;
      var fibers = {};
      var killId = 0;
      var kills = {};
      var early = new Error("[ParAff] Early exit");
      var interrupt = null;
      var root = EMPTY;
      function kill(error3, par2, cb2) {
        var step2 = par2;
        var head3 = null;
        var tail2 = null;
        var count = 0;
        var kills2 = {};
        var tmp, kid;
        loop:
          while (true) {
            tmp = null;
            switch (step2.tag) {
              case FORKED:
                if (step2._3 === EMPTY) {
                  tmp = fibers[step2._1];
                  kills2[count++] = tmp.kill(error3, function(result) {
                    return function() {
                      count--;
                      if (count === 0) {
                        cb2(result)();
                      }
                    };
                  });
                }
                if (head3 === null) {
                  break loop;
                }
                step2 = head3._2;
                if (tail2 === null) {
                  head3 = null;
                } else {
                  head3 = tail2._1;
                  tail2 = tail2._2;
                }
                break;
              case MAP:
                step2 = step2._2;
                break;
              case APPLY:
              case ALT:
                if (head3) {
                  tail2 = new Aff2(CONS, head3, tail2);
                }
                head3 = step2;
                step2 = step2._1;
                break;
            }
          }
        if (count === 0) {
          cb2(util.right(void 0))();
        } else {
          kid = 0;
          tmp = count;
          for (; kid < tmp; kid++) {
            kills2[kid] = kills2[kid]();
          }
        }
        return kills2;
      }
      function join2(result, head3, tail2) {
        var fail2, step2, lhs, rhs, tmp, kid;
        if (util.isLeft(result)) {
          fail2 = result;
          step2 = null;
        } else {
          step2 = result;
          fail2 = null;
        }
        loop:
          while (true) {
            lhs = null;
            rhs = null;
            tmp = null;
            kid = null;
            if (interrupt !== null) {
              return;
            }
            if (head3 === null) {
              cb(fail2 || step2)();
              return;
            }
            if (head3._3 !== EMPTY) {
              return;
            }
            switch (head3.tag) {
              case MAP:
                if (fail2 === null) {
                  head3._3 = util.right(head3._1(util.fromRight(step2)));
                  step2 = head3._3;
                } else {
                  head3._3 = fail2;
                }
                break;
              case APPLY:
                lhs = head3._1._3;
                rhs = head3._2._3;
                if (fail2) {
                  head3._3 = fail2;
                  tmp = true;
                  kid = killId++;
                  kills[kid] = kill(early, fail2 === lhs ? head3._2 : head3._1, function() {
                    return function() {
                      delete kills[kid];
                      if (tmp) {
                        tmp = false;
                      } else if (tail2 === null) {
                        join2(fail2, null, null);
                      } else {
                        join2(fail2, tail2._1, tail2._2);
                      }
                    };
                  });
                  if (tmp) {
                    tmp = false;
                    return;
                  }
                } else if (lhs === EMPTY || rhs === EMPTY) {
                  return;
                } else {
                  step2 = util.right(util.fromRight(lhs)(util.fromRight(rhs)));
                  head3._3 = step2;
                }
                break;
              case ALT:
                lhs = head3._1._3;
                rhs = head3._2._3;
                if (lhs === EMPTY && util.isLeft(rhs) || rhs === EMPTY && util.isLeft(lhs)) {
                  return;
                }
                if (lhs !== EMPTY && util.isLeft(lhs) && rhs !== EMPTY && util.isLeft(rhs)) {
                  fail2 = step2 === lhs ? rhs : lhs;
                  step2 = null;
                  head3._3 = fail2;
                } else {
                  head3._3 = step2;
                  tmp = true;
                  kid = killId++;
                  kills[kid] = kill(early, step2 === lhs ? head3._2 : head3._1, function() {
                    return function() {
                      delete kills[kid];
                      if (tmp) {
                        tmp = false;
                      } else if (tail2 === null) {
                        join2(step2, null, null);
                      } else {
                        join2(step2, tail2._1, tail2._2);
                      }
                    };
                  });
                  if (tmp) {
                    tmp = false;
                    return;
                  }
                }
                break;
            }
            if (tail2 === null) {
              head3 = null;
            } else {
              head3 = tail2._1;
              tail2 = tail2._2;
            }
          }
      }
      function resolve(fiber) {
        return function(result) {
          return function() {
            delete fibers[fiber._1];
            fiber._3 = result;
            join2(result, fiber._2._1, fiber._2._2);
          };
        };
      }
      function run3() {
        var status = CONTINUE;
        var step2 = par;
        var head3 = null;
        var tail2 = null;
        var tmp, fid;
        loop:
          while (true) {
            tmp = null;
            fid = null;
            switch (status) {
              case CONTINUE:
                switch (step2.tag) {
                  case MAP:
                    if (head3) {
                      tail2 = new Aff2(CONS, head3, tail2);
                    }
                    head3 = new Aff2(MAP, step2._1, EMPTY, EMPTY);
                    step2 = step2._2;
                    break;
                  case APPLY:
                    if (head3) {
                      tail2 = new Aff2(CONS, head3, tail2);
                    }
                    head3 = new Aff2(APPLY, EMPTY, step2._2, EMPTY);
                    step2 = step2._1;
                    break;
                  case ALT:
                    if (head3) {
                      tail2 = new Aff2(CONS, head3, tail2);
                    }
                    head3 = new Aff2(ALT, EMPTY, step2._2, EMPTY);
                    step2 = step2._1;
                    break;
                  default:
                    fid = fiberId++;
                    status = RETURN;
                    tmp = step2;
                    step2 = new Aff2(FORKED, fid, new Aff2(CONS, head3, tail2), EMPTY);
                    tmp = Fiber(util, supervisor, tmp);
                    tmp.onComplete({
                      rethrow: false,
                      handler: resolve(step2)
                    })();
                    fibers[fid] = tmp;
                    if (supervisor) {
                      supervisor.register(tmp);
                    }
                }
                break;
              case RETURN:
                if (head3 === null) {
                  break loop;
                }
                if (head3._1 === EMPTY) {
                  head3._1 = step2;
                  status = CONTINUE;
                  step2 = head3._2;
                  head3._2 = EMPTY;
                } else {
                  head3._2 = step2;
                  step2 = head3;
                  if (tail2 === null) {
                    head3 = null;
                  } else {
                    head3 = tail2._1;
                    tail2 = tail2._2;
                  }
                }
            }
          }
        root = step2;
        for (fid = 0; fid < fiberId; fid++) {
          fibers[fid].run();
        }
      }
      function cancel(error3, cb2) {
        interrupt = util.left(error3);
        var innerKills;
        for (var kid in kills) {
          if (kills.hasOwnProperty(kid)) {
            innerKills = kills[kid];
            for (kid in innerKills) {
              if (innerKills.hasOwnProperty(kid)) {
                innerKills[kid]();
              }
            }
          }
        }
        kills = null;
        var newKills = kill(error3, root, cb2);
        return function(killError) {
          return new Aff2(ASYNC, function(killCb) {
            return function() {
              for (var kid2 in newKills) {
                if (newKills.hasOwnProperty(kid2)) {
                  newKills[kid2]();
                }
              }
              return nonCanceler2;
            };
          });
        };
      }
      run3();
      return function(killError) {
        return new Aff2(ASYNC, function(killCb) {
          return function() {
            return cancel(killError, killCb);
          };
        });
      };
    }
    function sequential2(util, supervisor, par) {
      return new Aff2(ASYNC, function(cb) {
        return function() {
          return runPar(util, supervisor, par, cb);
        };
      });
    }
    Aff2.EMPTY = EMPTY;
    Aff2.Pure = AffCtr(PURE);
    Aff2.Throw = AffCtr(THROW);
    Aff2.Catch = AffCtr(CATCH);
    Aff2.Sync = AffCtr(SYNC);
    Aff2.Async = AffCtr(ASYNC);
    Aff2.Bind = AffCtr(BIND);
    Aff2.Bracket = AffCtr(BRACKET);
    Aff2.Fork = AffCtr(FORK);
    Aff2.Seq = AffCtr(SEQ);
    Aff2.ParMap = AffCtr(MAP);
    Aff2.ParApply = AffCtr(APPLY);
    Aff2.ParAlt = AffCtr(ALT);
    Aff2.Fiber = Fiber;
    Aff2.Supervisor = Supervisor;
    Aff2.Scheduler = Scheduler;
    Aff2.nonCanceler = nonCanceler2;
    return Aff2;
  }();
  var _pure = Aff.Pure;
  var _throwError = Aff.Throw;
  function _map(f) {
    return function(aff) {
      if (aff.tag === Aff.Pure.tag) {
        return Aff.Pure(f(aff._1));
      } else {
        return Aff.Bind(aff, function(value) {
          return Aff.Pure(f(value));
        });
      }
    };
  }
  function _bind(aff) {
    return function(k) {
      return Aff.Bind(aff, k);
    };
  }
  var _liftEffect = Aff.Sync;
  function _parAffMap(f) {
    return function(aff) {
      return Aff.ParMap(f, aff);
    };
  }
  function _parAffApply(aff1) {
    return function(aff2) {
      return Aff.ParApply(aff1, aff2);
    };
  }
  var makeAff = Aff.Async;
  function _makeFiber(util, aff) {
    return function() {
      return Aff.Fiber(util, null, aff);
    };
  }
  var _delay = function() {
    function setDelay(n, k) {
      if (n === 0 && typeof setImmediate !== "undefined") {
        return setImmediate(k);
      } else {
        return setTimeout(k, n);
      }
    }
    function clearDelay(n, t) {
      if (n === 0 && typeof clearImmediate !== "undefined") {
        return clearImmediate(t);
      } else {
        return clearTimeout(t);
      }
    }
    return function(right, ms) {
      return Aff.Async(function(cb) {
        return function() {
          var timer = setDelay(ms, cb(right()));
          return function() {
            return Aff.Sync(function() {
              return right(clearDelay(ms, timer));
            });
          };
        };
      });
    };
  }();
  var _sequential = Aff.Seq;

  // output/Control.Parallel.Class/index.js
  var sequential = function(dict) {
    return dict.sequential;
  };
  var parallel = function(dict) {
    return dict.parallel;
  };

  // output/Control.Parallel/index.js
  var identity5 = /* @__PURE__ */ identity(categoryFn);
  var parTraverse_ = function(dictParallel) {
    var sequential2 = sequential(dictParallel);
    var traverse_3 = traverse_(dictParallel.Applicative1());
    var parallel2 = parallel(dictParallel);
    return function(dictFoldable) {
      var traverse_1 = traverse_3(dictFoldable);
      return function(f) {
        var $48 = traverse_1(function($50) {
          return parallel2(f($50));
        });
        return function($49) {
          return sequential2($48($49));
        };
      };
    };
  };
  var parSequence_ = function(dictParallel) {
    var parTraverse_1 = parTraverse_(dictParallel);
    return function(dictFoldable) {
      return parTraverse_1(dictFoldable)(identity5);
    };
  };

  // output/Partial.Unsafe/foreign.js
  var _unsafePartial = function(f) {
    return f();
  };

  // output/Partial/foreign.js
  var _crashWith = function(msg) {
    throw new Error(msg);
  };

  // output/Partial/index.js
  var crashWith = function() {
    return _crashWith;
  };

  // output/Partial.Unsafe/index.js
  var crashWith2 = /* @__PURE__ */ crashWith();
  var unsafePartial = _unsafePartial;
  var unsafeCrashWith = function(msg) {
    return unsafePartial(function() {
      return crashWith2(msg);
    });
  };

  // output/Effect.Aff/index.js
  var $runtime_lazy2 = function(name2, moduleName, init3) {
    var state2 = 0;
    var val;
    return function(lineNumber) {
      if (state2 === 2)
        return val;
      if (state2 === 1)
        throw new ReferenceError(name2 + " was needed before it finished initializing (module " + moduleName + ", line " + lineNumber + ")", moduleName, lineNumber);
      state2 = 1;
      val = init3();
      state2 = 2;
      return val;
    };
  };
  var $$void2 = /* @__PURE__ */ $$void(functorEffect);
  var functorParAff = {
    map: _parAffMap
  };
  var functorAff = {
    map: _map
  };
  var ffiUtil = /* @__PURE__ */ function() {
    var unsafeFromRight = function(v) {
      if (v instanceof Right) {
        return v.value0;
      }
      ;
      if (v instanceof Left) {
        return unsafeCrashWith("unsafeFromRight: Left");
      }
      ;
      throw new Error("Failed pattern match at Effect.Aff (line 412, column 21 - line 414, column 54): " + [v.constructor.name]);
    };
    var unsafeFromLeft = function(v) {
      if (v instanceof Left) {
        return v.value0;
      }
      ;
      if (v instanceof Right) {
        return unsafeCrashWith("unsafeFromLeft: Right");
      }
      ;
      throw new Error("Failed pattern match at Effect.Aff (line 407, column 20 - line 409, column 55): " + [v.constructor.name]);
    };
    var isLeft = function(v) {
      if (v instanceof Left) {
        return true;
      }
      ;
      if (v instanceof Right) {
        return false;
      }
      ;
      throw new Error("Failed pattern match at Effect.Aff (line 402, column 12 - line 404, column 21): " + [v.constructor.name]);
    };
    return {
      isLeft,
      fromLeft: unsafeFromLeft,
      fromRight: unsafeFromRight,
      left: Left.create,
      right: Right.create
    };
  }();
  var makeFiber = function(aff) {
    return _makeFiber(ffiUtil, aff);
  };
  var launchAff = function(aff) {
    return function __do2() {
      var fiber = makeFiber(aff)();
      fiber.run();
      return fiber;
    };
  };
  var launchAff_ = function($74) {
    return $$void2(launchAff($74));
  };
  var applyParAff = {
    apply: _parAffApply,
    Functor0: function() {
      return functorParAff;
    }
  };
  var monadAff = {
    Applicative0: function() {
      return applicativeAff;
    },
    Bind1: function() {
      return bindAff;
    }
  };
  var bindAff = {
    bind: _bind,
    Apply0: function() {
      return $lazy_applyAff(0);
    }
  };
  var applicativeAff = {
    pure: _pure,
    Apply0: function() {
      return $lazy_applyAff(0);
    }
  };
  var $lazy_applyAff = /* @__PURE__ */ $runtime_lazy2("applyAff", "Effect.Aff", function() {
    return {
      apply: ap(monadAff),
      Functor0: function() {
        return functorAff;
      }
    };
  });
  var pure2 = /* @__PURE__ */ pure(applicativeAff);
  var monadEffectAff = {
    liftEffect: _liftEffect,
    Monad0: function() {
      return monadAff;
    }
  };
  var parallelAff = {
    parallel: unsafeCoerce2,
    sequential: _sequential,
    Monad0: function() {
      return monadAff;
    },
    Applicative1: function() {
      return $lazy_applicativeParAff(0);
    }
  };
  var $lazy_applicativeParAff = /* @__PURE__ */ $runtime_lazy2("applicativeParAff", "Effect.Aff", function() {
    return {
      pure: function() {
        var $82 = parallel(parallelAff);
        return function($83) {
          return $82(pure2($83));
        };
      }(),
      Apply0: function() {
        return applyParAff;
      }
    };
  });
  var parSequence_2 = /* @__PURE__ */ parSequence_(parallelAff)(foldableArray);
  var semigroupCanceler = {
    append: function(v) {
      return function(v1) {
        return function(err) {
          return parSequence_2([v(err), v1(err)]);
        };
      };
    }
  };
  var nonCanceler = /* @__PURE__ */ $$const(/* @__PURE__ */ pure2(unit));
  var monoidCanceler = {
    mempty: nonCanceler,
    Semigroup0: function() {
      return semigroupCanceler;
    }
  };

  // output/Foreign/foreign.js
  function tagOf(value) {
    return Object.prototype.toString.call(value).slice(8, -1);
  }
  var isArray = Array.isArray || function(value) {
    return Object.prototype.toString.call(value) === "[object Array]";
  };

  // output/Data.List.NonEmpty/index.js
  var singleton3 = /* @__PURE__ */ function() {
    var $200 = singleton2(plusList);
    return function($201) {
      return NonEmptyList($200($201));
    };
  }();

  // output/Foreign/index.js
  var TypeMismatch = /* @__PURE__ */ function() {
    function TypeMismatch3(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    TypeMismatch3.create = function(value0) {
      return function(value1) {
        return new TypeMismatch3(value0, value1);
      };
    };
    return TypeMismatch3;
  }();
  var unsafeFromForeign = unsafeCoerce2;
  var fail = function(dictMonad) {
    var $153 = throwError(monadThrowExceptT(dictMonad));
    return function($154) {
      return $153(singleton3($154));
    };
  };
  var unsafeReadTagged = function(dictMonad) {
    var pure1 = pure(applicativeExceptT(dictMonad));
    var fail1 = fail(dictMonad);
    return function(tag) {
      return function(value) {
        if (tagOf(value) === tag) {
          return pure1(unsafeFromForeign(value));
        }
        ;
        if (otherwise) {
          return fail1(new TypeMismatch(tag, tagOf(value)));
        }
        ;
        throw new Error("Failed pattern match at Foreign (line 123, column 1 - line 123, column 104): " + [tag.constructor.name, value.constructor.name]);
      };
    };
  };
  var readString = function(dictMonad) {
    return unsafeReadTagged(dictMonad)("String");
  };

  // output/Control.Promise/index.js
  var voidRight2 = /* @__PURE__ */ voidRight(functorEffect);
  var mempty2 = /* @__PURE__ */ mempty(monoidCanceler);
  var identity6 = /* @__PURE__ */ identity(categoryFn);
  var alt2 = /* @__PURE__ */ alt(/* @__PURE__ */ altExceptT(semigroupNonEmptyList)(monadIdentity));
  var unsafeReadTagged2 = /* @__PURE__ */ unsafeReadTagged(monadIdentity);
  var map5 = /* @__PURE__ */ map(/* @__PURE__ */ functorExceptT(functorIdentity));
  var readString2 = /* @__PURE__ */ readString(monadIdentity);
  var bind2 = /* @__PURE__ */ bind(bindAff);
  var liftEffect2 = /* @__PURE__ */ liftEffect(monadEffectAff);
  var toAff$prime = function(customCoerce) {
    return function(p) {
      return makeAff(function(cb) {
        return voidRight2(mempty2)(thenImpl(p)(function($14) {
          return cb(Left.create(customCoerce($14)))();
        })(function($15) {
          return cb(Right.create($15))();
        }));
      });
    };
  };
  var coerce3 = function(fn) {
    return either(function(v) {
      return error("Promise failed, couldn't extract JS Error or String");
    })(identity6)(runExcept(alt2(unsafeReadTagged2("Error")(fn))(map5(error)(readString2(fn)))));
  };
  var toAff = /* @__PURE__ */ toAff$prime(coerce3);
  var toAffE = function(f) {
    return bind2(liftEffect2(f))(toAff);
  };

  // output/Data.Argonaut.Core/foreign.js
  function stringify(j) {
    return JSON.stringify(j);
  }
  function _caseJson(isNull3, isBool, isNum, isStr, isArr, isObj, j) {
    if (j == null)
      return isNull3();
    else if (typeof j === "boolean")
      return isBool(j);
    else if (typeof j === "number")
      return isNum(j);
    else if (typeof j === "string")
      return isStr(j);
    else if (Object.prototype.toString.call(j) === "[object Array]")
      return isArr(j);
    else
      return isObj(j);
  }

  // output/Foreign.Object/foreign.js
  function _copyST(m) {
    return function() {
      var r = {};
      for (var k in m) {
        if (hasOwnProperty.call(m, k)) {
          r[k] = m[k];
        }
      }
      return r;
    };
  }
  var empty2 = {};
  function runST(f) {
    return f();
  }
  function _fmapObject(m0, f) {
    var m = {};
    for (var k in m0) {
      if (hasOwnProperty.call(m0, k)) {
        m[k] = f(m0[k]);
      }
    }
    return m;
  }
  function _mapWithKey(m0, f) {
    var m = {};
    for (var k in m0) {
      if (hasOwnProperty.call(m0, k)) {
        m[k] = f(k)(m0[k]);
      }
    }
    return m;
  }
  function _foldM(bind6) {
    return function(f) {
      return function(mz) {
        return function(m) {
          var acc = mz;
          function g(k2) {
            return function(z) {
              return f(z)(k2)(m[k2]);
            };
          }
          for (var k in m) {
            if (hasOwnProperty.call(m, k)) {
              acc = bind6(acc)(g(k));
            }
          }
          return acc;
        };
      };
    };
  }
  function _lookup(no, yes, k, m) {
    return k in m ? yes(m[k]) : no;
  }
  function toArrayWithKey(f) {
    return function(m) {
      var r = [];
      for (var k in m) {
        if (hasOwnProperty.call(m, k)) {
          r.push(f(k)(m[k]));
        }
      }
      return r;
    };
  }
  var keys = Object.keys || toArrayWithKey(function(k) {
    return function() {
      return k;
    };
  });

  // output/Data.Array/foreign.js
  var replicateFill = function(count, value) {
    if (count < 1) {
      return [];
    }
    var result = new Array(count);
    return result.fill(value);
  };
  var replicatePolyfill = function(count, value) {
    var result = [];
    var n = 0;
    for (var i = 0; i < count; i++) {
      result[n++] = value;
    }
    return result;
  };
  var replicateImpl = typeof Array.prototype.fill === "function" ? replicateFill : replicatePolyfill;
  var fromFoldableImpl = function() {
    function Cons3(head3, tail2) {
      this.head = head3;
      this.tail = tail2;
    }
    var emptyList = {};
    function curryCons(head3) {
      return function(tail2) {
        return new Cons3(head3, tail2);
      };
    }
    function listToArray(list) {
      var result = [];
      var count = 0;
      var xs = list;
      while (xs !== emptyList) {
        result[count++] = xs.head;
        xs = xs.tail;
      }
      return result;
    }
    return function(foldr4, xs) {
      return listToArray(foldr4(curryCons)(emptyList)(xs));
    };
  }();
  var length3 = function(xs) {
    return xs.length;
  };
  var unconsImpl = function(empty4, next, xs) {
    return xs.length === 0 ? empty4({}) : next(xs[0])(xs.slice(1));
  };
  var findIndexImpl = function(just, nothing, f, xs) {
    for (var i = 0, l = xs.length; i < l; i++) {
      if (f(xs[i]))
        return just(i);
    }
    return nothing;
  };
  var reverse2 = function(l) {
    return l.slice().reverse();
  };
  var filterImpl = function(f, xs) {
    return xs.filter(f);
  };
  var sortByImpl = function() {
    function mergeFromTo(compare2, fromOrdering, xs1, xs2, from3, to2) {
      var mid;
      var i;
      var j;
      var k;
      var x;
      var y;
      var c;
      mid = from3 + (to2 - from3 >> 1);
      if (mid - from3 > 1)
        mergeFromTo(compare2, fromOrdering, xs2, xs1, from3, mid);
      if (to2 - mid > 1)
        mergeFromTo(compare2, fromOrdering, xs2, xs1, mid, to2);
      i = from3;
      j = mid;
      k = from3;
      while (i < mid && j < to2) {
        x = xs2[i];
        y = xs2[j];
        c = fromOrdering(compare2(x)(y));
        if (c > 0) {
          xs1[k++] = y;
          ++j;
        } else {
          xs1[k++] = x;
          ++i;
        }
      }
      while (i < mid) {
        xs1[k++] = xs2[i++];
      }
      while (j < to2) {
        xs1[k++] = xs2[j++];
      }
    }
    return function(compare2, fromOrdering, xs) {
      var out;
      if (xs.length < 2)
        return xs;
      out = xs.slice(0);
      mergeFromTo(compare2, fromOrdering, out, xs.slice(0), 0, xs.length);
      return out;
    };
  }();
  var unsafeIndexImpl = function(xs, n) {
    return xs[n];
  };

  // output/Data.Array.ST/foreign.js
  var sortByImpl2 = function() {
    function mergeFromTo(compare2, fromOrdering, xs1, xs2, from3, to2) {
      var mid;
      var i;
      var j;
      var k;
      var x;
      var y;
      var c;
      mid = from3 + (to2 - from3 >> 1);
      if (mid - from3 > 1)
        mergeFromTo(compare2, fromOrdering, xs2, xs1, from3, mid);
      if (to2 - mid > 1)
        mergeFromTo(compare2, fromOrdering, xs2, xs1, mid, to2);
      i = from3;
      j = mid;
      k = from3;
      while (i < mid && j < to2) {
        x = xs2[i];
        y = xs2[j];
        c = fromOrdering(compare2(x)(y));
        if (c > 0) {
          xs1[k++] = y;
          ++j;
        } else {
          xs1[k++] = x;
          ++i;
        }
      }
      while (i < mid) {
        xs1[k++] = xs2[i++];
      }
      while (j < to2) {
        xs1[k++] = xs2[j++];
      }
    }
    return function(compare2, fromOrdering, xs) {
      if (xs.length < 2)
        return xs;
      mergeFromTo(compare2, fromOrdering, xs, xs.slice(0), 0, xs.length);
      return xs;
    };
  }();

  // output/Data.Function.Uncurried/foreign.js
  var runFn2 = function(fn) {
    return function(a) {
      return function(b) {
        return fn(a, b);
      };
    };
  };
  var runFn3 = function(fn) {
    return function(a) {
      return function(b) {
        return function(c) {
          return fn(a, b, c);
        };
      };
    };
  };
  var runFn4 = function(fn) {
    return function(a) {
      return function(b) {
        return function(c) {
          return function(d) {
            return fn(a, b, c, d);
          };
        };
      };
    };
  };

  // output/Data.Array/index.js
  var map6 = /* @__PURE__ */ map(functorMaybe);
  var append2 = /* @__PURE__ */ append(semigroupArray);
  var unsafeIndex = function() {
    return runFn2(unsafeIndexImpl);
  };
  var unsafeIndex1 = /* @__PURE__ */ unsafeIndex();
  var uncons2 = /* @__PURE__ */ function() {
    return runFn3(unconsImpl)($$const(Nothing.value))(function(x) {
      return function(xs) {
        return new Just({
          head: x,
          tail: xs
        });
      };
    });
  }();
  var $$null = function(xs) {
    return length3(xs) === 0;
  };
  var foldl2 = /* @__PURE__ */ foldl(foldableArray);
  var findIndex2 = /* @__PURE__ */ function() {
    return runFn4(findIndexImpl)(Just.create)(Nothing.value);
  }();
  var find2 = function(f) {
    return function(xs) {
      return map6(unsafeIndex1(xs))(findIndex2(f)(xs));
    };
  };
  var filter2 = /* @__PURE__ */ runFn2(filterImpl);
  var cons = function(x) {
    return function(xs) {
      return append2([x])(xs);
    };
  };

  // output/Foreign.Object.ST/foreign.js
  function poke2(k) {
    return function(v) {
      return function(m) {
        return function() {
          m[k] = v;
          return m;
        };
      };
    };
  }

  // output/Foreign.Object/index.js
  var foldr3 = /* @__PURE__ */ foldr(foldableArray);
  var identity7 = /* @__PURE__ */ identity(categoryFn);
  var values = /* @__PURE__ */ toArrayWithKey(function(v) {
    return function(v1) {
      return v1;
    };
  });
  var thawST = _copyST;
  var mutate = function(f) {
    return function(m) {
      return runST(function __do2() {
        var s = thawST(m)();
        f(s)();
        return s;
      });
    };
  };
  var mapWithKey = function(f) {
    return function(m) {
      return _mapWithKey(m, f);
    };
  };
  var lookup = /* @__PURE__ */ function() {
    return runFn4(_lookup)(Nothing.value)(Just.create);
  }();
  var insert = function(k) {
    return function(v) {
      return mutate(poke2(k)(v));
    };
  };
  var functorObject = {
    map: function(f) {
      return function(m) {
        return _fmapObject(m, f);
      };
    }
  };
  var functorWithIndexObject = {
    mapWithIndex: mapWithKey,
    Functor0: function() {
      return functorObject;
    }
  };
  var fold2 = /* @__PURE__ */ _foldM(applyFlipped);
  var foldMap2 = function(dictMonoid) {
    var append12 = append(dictMonoid.Semigroup0());
    var mempty3 = mempty(dictMonoid);
    return function(f) {
      return fold2(function(acc) {
        return function(k) {
          return function(v) {
            return append12(acc)(f(k)(v));
          };
        };
      })(mempty3);
    };
  };
  var foldableObject = {
    foldl: function(f) {
      return fold2(function(z) {
        return function(v) {
          return f(z);
        };
      });
    },
    foldr: function(f) {
      return function(z) {
        return function(m) {
          return foldr3(f)(z)(values(m));
        };
      };
    },
    foldMap: function(dictMonoid) {
      var foldMap12 = foldMap2(dictMonoid);
      return function(f) {
        return foldMap12($$const(f));
      };
    }
  };
  var foldableWithIndexObject = {
    foldlWithIndex: function(f) {
      return fold2(flip(f));
    },
    foldrWithIndex: function(f) {
      return function(z) {
        return function(m) {
          return foldr3(uncurry(f))(z)(toArrayWithKey(Tuple.create)(m));
        };
      };
    },
    foldMapWithIndex: function(dictMonoid) {
      return foldMap2(dictMonoid);
    },
    Foldable0: function() {
      return foldableObject;
    }
  };
  var traversableWithIndexObject = {
    traverseWithIndex: function(dictApplicative) {
      var Apply0 = dictApplicative.Apply0();
      var apply2 = apply(Apply0);
      var map13 = map(Apply0.Functor0());
      var pure1 = pure(dictApplicative);
      return function(f) {
        return function(ms) {
          return fold2(function(acc) {
            return function(k) {
              return function(v) {
                return apply2(map13(flip(insert(k)))(acc))(f(k)(v));
              };
            };
          })(pure1(empty2))(ms);
        };
      };
    },
    FunctorWithIndex0: function() {
      return functorWithIndexObject;
    },
    FoldableWithIndex1: function() {
      return foldableWithIndexObject;
    },
    Traversable2: function() {
      return traversableObject;
    }
  };
  var traversableObject = {
    traverse: function(dictApplicative) {
      var $96 = traverseWithIndex(traversableWithIndexObject)(dictApplicative);
      return function($97) {
        return $96($$const($97));
      };
    },
    sequence: function(dictApplicative) {
      return traverse(traversableObject)(dictApplicative)(identity7);
    },
    Functor0: function() {
      return functorObject;
    },
    Foldable1: function() {
      return foldableObject;
    }
  };

  // output/Data.Argonaut.Core/index.js
  var verbJsonType = function(def) {
    return function(f) {
      return function(g) {
        return g(def)(f);
      };
    };
  };
  var toJsonType = /* @__PURE__ */ function() {
    return verbJsonType(Nothing.value)(Just.create);
  }();
  var isJsonType = /* @__PURE__ */ verbJsonType(false)(/* @__PURE__ */ $$const(true));
  var caseJsonString = function(d) {
    return function(f) {
      return function(j) {
        return _caseJson($$const(d), $$const(d), $$const(d), f, $$const(d), $$const(d), j);
      };
    };
  };
  var caseJsonObject = function(d) {
    return function(f) {
      return function(j) {
        return _caseJson($$const(d), $$const(d), $$const(d), $$const(d), $$const(d), f, j);
      };
    };
  };
  var toObject = /* @__PURE__ */ toJsonType(caseJsonObject);
  var caseJsonNumber = function(d) {
    return function(f) {
      return function(j) {
        return _caseJson($$const(d), $$const(d), f, $$const(d), $$const(d), $$const(d), j);
      };
    };
  };
  var caseJsonNull = function(d) {
    return function(f) {
      return function(j) {
        return _caseJson(f, $$const(d), $$const(d), $$const(d), $$const(d), $$const(d), j);
      };
    };
  };
  var isNull2 = /* @__PURE__ */ isJsonType(caseJsonNull);

  // output/Data.Argonaut.Decode.Error/index.js
  var show2 = /* @__PURE__ */ show(showString);
  var show1 = /* @__PURE__ */ show(showInt);
  var TypeMismatch2 = /* @__PURE__ */ function() {
    function TypeMismatch3(value0) {
      this.value0 = value0;
    }
    ;
    TypeMismatch3.create = function(value0) {
      return new TypeMismatch3(value0);
    };
    return TypeMismatch3;
  }();
  var UnexpectedValue = /* @__PURE__ */ function() {
    function UnexpectedValue2(value0) {
      this.value0 = value0;
    }
    ;
    UnexpectedValue2.create = function(value0) {
      return new UnexpectedValue2(value0);
    };
    return UnexpectedValue2;
  }();
  var AtIndex = /* @__PURE__ */ function() {
    function AtIndex2(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    AtIndex2.create = function(value0) {
      return function(value1) {
        return new AtIndex2(value0, value1);
      };
    };
    return AtIndex2;
  }();
  var AtKey = /* @__PURE__ */ function() {
    function AtKey2(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    AtKey2.create = function(value0) {
      return function(value1) {
        return new AtKey2(value0, value1);
      };
    };
    return AtKey2;
  }();
  var Named = /* @__PURE__ */ function() {
    function Named2(value0, value1) {
      this.value0 = value0;
      this.value1 = value1;
    }
    ;
    Named2.create = function(value0) {
      return function(value1) {
        return new Named2(value0, value1);
      };
    };
    return Named2;
  }();
  var MissingValue = /* @__PURE__ */ function() {
    function MissingValue2() {
    }
    ;
    MissingValue2.value = new MissingValue2();
    return MissingValue2;
  }();
  var showJsonDecodeError = {
    show: function(v) {
      if (v instanceof TypeMismatch2) {
        return "(TypeMismatch " + (show2(v.value0) + ")");
      }
      ;
      if (v instanceof UnexpectedValue) {
        return "(UnexpectedValue " + (stringify(v.value0) + ")");
      }
      ;
      if (v instanceof AtIndex) {
        return "(AtIndex " + (show1(v.value0) + (" " + (show(showJsonDecodeError)(v.value1) + ")")));
      }
      ;
      if (v instanceof AtKey) {
        return "(AtKey " + (show2(v.value0) + (" " + (show(showJsonDecodeError)(v.value1) + ")")));
      }
      ;
      if (v instanceof Named) {
        return "(Named " + (show2(v.value0) + (" " + (show(showJsonDecodeError)(v.value1) + ")")));
      }
      ;
      if (v instanceof MissingValue) {
        return "MissingValue";
      }
      ;
      throw new Error("Failed pattern match at Data.Argonaut.Decode.Error (line 24, column 10 - line 30, column 35): " + [v.constructor.name]);
    }
  };

  // output/Data.Array.NonEmpty.Internal/foreign.js
  var traverse1Impl = function() {
    function Cont(fn) {
      this.fn = fn;
    }
    var emptyList = {};
    var ConsCell = function(head3, tail2) {
      this.head = head3;
      this.tail = tail2;
    };
    function finalCell(head3) {
      return new ConsCell(head3, emptyList);
    }
    function consList(x) {
      return function(xs) {
        return new ConsCell(x, xs);
      };
    }
    function listToArray(list) {
      var arr = [];
      var xs = list;
      while (xs !== emptyList) {
        arr.push(xs.head);
        xs = xs.tail;
      }
      return arr;
    }
    return function(apply2, map13, f) {
      var buildFrom = function(x, ys) {
        return apply2(map13(consList)(f(x)))(ys);
      };
      var go = function(acc, currentLen, xs) {
        if (currentLen === 0) {
          return acc;
        } else {
          var last3 = xs[currentLen - 1];
          return new Cont(function() {
            var built = go(buildFrom(last3, acc), currentLen - 1, xs);
            return built;
          });
        }
      };
      return function(array) {
        var acc = map13(finalCell)(f(array[array.length - 1]));
        var result = go(acc, array.length - 1, array);
        while (result instanceof Cont) {
          result = result.fn();
        }
        return map13(listToArray)(result);
      };
    };
  }();

  // output/Data.Map.Internal/index.js
  var Leaf = /* @__PURE__ */ function() {
    function Leaf2() {
    }
    ;
    Leaf2.value = new Leaf2();
    return Leaf2;
  }();
  var Two = /* @__PURE__ */ function() {
    function Two2(value0, value1, value2, value3) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
      this.value3 = value3;
    }
    ;
    Two2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return function(value3) {
            return new Two2(value0, value1, value2, value3);
          };
        };
      };
    };
    return Two2;
  }();
  var Three = /* @__PURE__ */ function() {
    function Three2(value0, value1, value2, value3, value4, value5, value6) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
      this.value3 = value3;
      this.value4 = value4;
      this.value5 = value5;
      this.value6 = value6;
    }
    ;
    Three2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return function(value3) {
            return function(value4) {
              return function(value5) {
                return function(value6) {
                  return new Three2(value0, value1, value2, value3, value4, value5, value6);
                };
              };
            };
          };
        };
      };
    };
    return Three2;
  }();
  var TwoLeft = /* @__PURE__ */ function() {
    function TwoLeft2(value0, value1, value2) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
    }
    ;
    TwoLeft2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return new TwoLeft2(value0, value1, value2);
        };
      };
    };
    return TwoLeft2;
  }();
  var TwoRight = /* @__PURE__ */ function() {
    function TwoRight2(value0, value1, value2) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
    }
    ;
    TwoRight2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return new TwoRight2(value0, value1, value2);
        };
      };
    };
    return TwoRight2;
  }();
  var ThreeLeft = /* @__PURE__ */ function() {
    function ThreeLeft2(value0, value1, value2, value3, value4, value5) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
      this.value3 = value3;
      this.value4 = value4;
      this.value5 = value5;
    }
    ;
    ThreeLeft2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return function(value3) {
            return function(value4) {
              return function(value5) {
                return new ThreeLeft2(value0, value1, value2, value3, value4, value5);
              };
            };
          };
        };
      };
    };
    return ThreeLeft2;
  }();
  var ThreeMiddle = /* @__PURE__ */ function() {
    function ThreeMiddle2(value0, value1, value2, value3, value4, value5) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
      this.value3 = value3;
      this.value4 = value4;
      this.value5 = value5;
    }
    ;
    ThreeMiddle2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return function(value3) {
            return function(value4) {
              return function(value5) {
                return new ThreeMiddle2(value0, value1, value2, value3, value4, value5);
              };
            };
          };
        };
      };
    };
    return ThreeMiddle2;
  }();
  var ThreeRight = /* @__PURE__ */ function() {
    function ThreeRight2(value0, value1, value2, value3, value4, value5) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
      this.value3 = value3;
      this.value4 = value4;
      this.value5 = value5;
    }
    ;
    ThreeRight2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return function(value3) {
            return function(value4) {
              return function(value5) {
                return new ThreeRight2(value0, value1, value2, value3, value4, value5);
              };
            };
          };
        };
      };
    };
    return ThreeRight2;
  }();
  var KickUp = /* @__PURE__ */ function() {
    function KickUp2(value0, value1, value2, value3) {
      this.value0 = value0;
      this.value1 = value1;
      this.value2 = value2;
      this.value3 = value3;
    }
    ;
    KickUp2.create = function(value0) {
      return function(value1) {
        return function(value2) {
          return function(value3) {
            return new KickUp2(value0, value1, value2, value3);
          };
        };
      };
    };
    return KickUp2;
  }();
  var lookup2 = function(dictOrd) {
    var compare2 = compare(dictOrd);
    return function(k) {
      var go = function($copy_v) {
        var $tco_done = false;
        var $tco_result;
        function $tco_loop(v) {
          if (v instanceof Leaf) {
            $tco_done = true;
            return Nothing.value;
          }
          ;
          if (v instanceof Two) {
            var v2 = compare2(k)(v.value1);
            if (v2 instanceof EQ) {
              $tco_done = true;
              return new Just(v.value2);
            }
            ;
            if (v2 instanceof LT) {
              $copy_v = v.value0;
              return;
            }
            ;
            $copy_v = v.value3;
            return;
          }
          ;
          if (v instanceof Three) {
            var v3 = compare2(k)(v.value1);
            if (v3 instanceof EQ) {
              $tco_done = true;
              return new Just(v.value2);
            }
            ;
            var v4 = compare2(k)(v.value4);
            if (v4 instanceof EQ) {
              $tco_done = true;
              return new Just(v.value5);
            }
            ;
            if (v3 instanceof LT) {
              $copy_v = v.value0;
              return;
            }
            ;
            if (v4 instanceof GT) {
              $copy_v = v.value6;
              return;
            }
            ;
            $copy_v = v.value3;
            return;
          }
          ;
          throw new Error("Failed pattern match at Data.Map.Internal (line 241, column 5 - line 241, column 22): " + [v.constructor.name]);
        }
        ;
        while (!$tco_done) {
          $tco_result = $tco_loop($copy_v);
        }
        ;
        return $tco_result;
      };
      return go;
    };
  };
  var fromZipper = function($copy_dictOrd) {
    return function($copy_v) {
      return function($copy_v1) {
        var $tco_var_dictOrd = $copy_dictOrd;
        var $tco_var_v = $copy_v;
        var $tco_done = false;
        var $tco_result;
        function $tco_loop(dictOrd, v, v1) {
          if (v instanceof Nil) {
            $tco_done = true;
            return v1;
          }
          ;
          if (v instanceof Cons) {
            if (v.value0 instanceof TwoLeft) {
              $tco_var_dictOrd = dictOrd;
              $tco_var_v = v.value1;
              $copy_v1 = new Two(v1, v.value0.value0, v.value0.value1, v.value0.value2);
              return;
            }
            ;
            if (v.value0 instanceof TwoRight) {
              $tco_var_dictOrd = dictOrd;
              $tco_var_v = v.value1;
              $copy_v1 = new Two(v.value0.value0, v.value0.value1, v.value0.value2, v1);
              return;
            }
            ;
            if (v.value0 instanceof ThreeLeft) {
              $tco_var_dictOrd = dictOrd;
              $tco_var_v = v.value1;
              $copy_v1 = new Three(v1, v.value0.value0, v.value0.value1, v.value0.value2, v.value0.value3, v.value0.value4, v.value0.value5);
              return;
            }
            ;
            if (v.value0 instanceof ThreeMiddle) {
              $tco_var_dictOrd = dictOrd;
              $tco_var_v = v.value1;
              $copy_v1 = new Three(v.value0.value0, v.value0.value1, v.value0.value2, v1, v.value0.value3, v.value0.value4, v.value0.value5);
              return;
            }
            ;
            if (v.value0 instanceof ThreeRight) {
              $tco_var_dictOrd = dictOrd;
              $tco_var_v = v.value1;
              $copy_v1 = new Three(v.value0.value0, v.value0.value1, v.value0.value2, v.value0.value3, v.value0.value4, v.value0.value5, v1);
              return;
            }
            ;
            throw new Error("Failed pattern match at Data.Map.Internal (line 462, column 3 - line 467, column 88): " + [v.value0.constructor.name]);
          }
          ;
          throw new Error("Failed pattern match at Data.Map.Internal (line 459, column 1 - line 459, column 80): " + [v.constructor.name, v1.constructor.name]);
        }
        ;
        while (!$tco_done) {
          $tco_result = $tco_loop($tco_var_dictOrd, $tco_var_v, $copy_v1);
        }
        ;
        return $tco_result;
      };
    };
  };
  var insert3 = function(dictOrd) {
    var fromZipper1 = fromZipper(dictOrd);
    var compare2 = compare(dictOrd);
    return function(k) {
      return function(v) {
        var up = function($copy_v1) {
          return function($copy_v2) {
            var $tco_var_v1 = $copy_v1;
            var $tco_done = false;
            var $tco_result;
            function $tco_loop(v1, v2) {
              if (v1 instanceof Nil) {
                $tco_done = true;
                return new Two(v2.value0, v2.value1, v2.value2, v2.value3);
              }
              ;
              if (v1 instanceof Cons) {
                if (v1.value0 instanceof TwoLeft) {
                  $tco_done = true;
                  return fromZipper1(v1.value1)(new Three(v2.value0, v2.value1, v2.value2, v2.value3, v1.value0.value0, v1.value0.value1, v1.value0.value2));
                }
                ;
                if (v1.value0 instanceof TwoRight) {
                  $tco_done = true;
                  return fromZipper1(v1.value1)(new Three(v1.value0.value0, v1.value0.value1, v1.value0.value2, v2.value0, v2.value1, v2.value2, v2.value3));
                }
                ;
                if (v1.value0 instanceof ThreeLeft) {
                  $tco_var_v1 = v1.value1;
                  $copy_v2 = new KickUp(new Two(v2.value0, v2.value1, v2.value2, v2.value3), v1.value0.value0, v1.value0.value1, new Two(v1.value0.value2, v1.value0.value3, v1.value0.value4, v1.value0.value5));
                  return;
                }
                ;
                if (v1.value0 instanceof ThreeMiddle) {
                  $tco_var_v1 = v1.value1;
                  $copy_v2 = new KickUp(new Two(v1.value0.value0, v1.value0.value1, v1.value0.value2, v2.value0), v2.value1, v2.value2, new Two(v2.value3, v1.value0.value3, v1.value0.value4, v1.value0.value5));
                  return;
                }
                ;
                if (v1.value0 instanceof ThreeRight) {
                  $tco_var_v1 = v1.value1;
                  $copy_v2 = new KickUp(new Two(v1.value0.value0, v1.value0.value1, v1.value0.value2, v1.value0.value3), v1.value0.value4, v1.value0.value5, new Two(v2.value0, v2.value1, v2.value2, v2.value3));
                  return;
                }
                ;
                throw new Error("Failed pattern match at Data.Map.Internal (line 498, column 5 - line 503, column 108): " + [v1.value0.constructor.name, v2.constructor.name]);
              }
              ;
              throw new Error("Failed pattern match at Data.Map.Internal (line 495, column 3 - line 495, column 56): " + [v1.constructor.name, v2.constructor.name]);
            }
            ;
            while (!$tco_done) {
              $tco_result = $tco_loop($tco_var_v1, $copy_v2);
            }
            ;
            return $tco_result;
          };
        };
        var down = function($copy_v1) {
          return function($copy_v2) {
            var $tco_var_v1 = $copy_v1;
            var $tco_done1 = false;
            var $tco_result;
            function $tco_loop(v1, v2) {
              if (v2 instanceof Leaf) {
                $tco_done1 = true;
                return up(v1)(new KickUp(Leaf.value, k, v, Leaf.value));
              }
              ;
              if (v2 instanceof Two) {
                var v3 = compare2(k)(v2.value1);
                if (v3 instanceof EQ) {
                  $tco_done1 = true;
                  return fromZipper1(v1)(new Two(v2.value0, k, v, v2.value3));
                }
                ;
                if (v3 instanceof LT) {
                  $tco_var_v1 = new Cons(new TwoLeft(v2.value1, v2.value2, v2.value3), v1);
                  $copy_v2 = v2.value0;
                  return;
                }
                ;
                $tco_var_v1 = new Cons(new TwoRight(v2.value0, v2.value1, v2.value2), v1);
                $copy_v2 = v2.value3;
                return;
              }
              ;
              if (v2 instanceof Three) {
                var v3 = compare2(k)(v2.value1);
                if (v3 instanceof EQ) {
                  $tco_done1 = true;
                  return fromZipper1(v1)(new Three(v2.value0, k, v, v2.value3, v2.value4, v2.value5, v2.value6));
                }
                ;
                var v4 = compare2(k)(v2.value4);
                if (v4 instanceof EQ) {
                  $tco_done1 = true;
                  return fromZipper1(v1)(new Three(v2.value0, v2.value1, v2.value2, v2.value3, k, v, v2.value6));
                }
                ;
                if (v3 instanceof LT) {
                  $tco_var_v1 = new Cons(new ThreeLeft(v2.value1, v2.value2, v2.value3, v2.value4, v2.value5, v2.value6), v1);
                  $copy_v2 = v2.value0;
                  return;
                }
                ;
                if (v3 instanceof GT && v4 instanceof LT) {
                  $tco_var_v1 = new Cons(new ThreeMiddle(v2.value0, v2.value1, v2.value2, v2.value4, v2.value5, v2.value6), v1);
                  $copy_v2 = v2.value3;
                  return;
                }
                ;
                $tco_var_v1 = new Cons(new ThreeRight(v2.value0, v2.value1, v2.value2, v2.value3, v2.value4, v2.value5), v1);
                $copy_v2 = v2.value6;
                return;
              }
              ;
              throw new Error("Failed pattern match at Data.Map.Internal (line 478, column 3 - line 478, column 55): " + [v1.constructor.name, v2.constructor.name]);
            }
            ;
            while (!$tco_done1) {
              $tco_result = $tco_loop($tco_var_v1, $copy_v2);
            }
            ;
            return $tco_result;
          };
        };
        return down(Nil.value);
      };
    };
  };
  var empty3 = /* @__PURE__ */ function() {
    return Leaf.value;
  }();
  var fromFoldable3 = function(dictOrd) {
    var insert1 = insert3(dictOrd);
    return function(dictFoldable) {
      return foldl(dictFoldable)(function(m) {
        return function(v) {
          return insert1(v.value0)(v.value1)(m);
        };
      })(empty3);
    };
  };

  // output/Data.String.CodePoints/foreign.js
  var hasArrayFrom = typeof Array.from === "function";
  var hasStringIterator = typeof Symbol !== "undefined" && Symbol != null && typeof Symbol.iterator !== "undefined" && typeof String.prototype[Symbol.iterator] === "function";
  var hasFromCodePoint = typeof String.prototype.fromCodePoint === "function";
  var hasCodePointAt = typeof String.prototype.codePointAt === "function";

  // output/Control.Alternative/index.js
  var guard = function(dictAlternative) {
    var pure7 = pure(dictAlternative.Applicative0());
    var empty4 = empty(dictAlternative.Plus1());
    return function(v) {
      if (v) {
        return pure7(unit);
      }
      ;
      if (!v) {
        return empty4;
      }
      ;
      throw new Error("Failed pattern match at Control.Alternative (line 48, column 1 - line 48, column 54): " + [v.constructor.name]);
    };
  };

  // output/Data.Enum/index.js
  var bind3 = /* @__PURE__ */ bind(bindMaybe);
  var voidLeft2 = /* @__PURE__ */ voidLeft(functorMaybe);
  var guard2 = /* @__PURE__ */ guard(alternativeMaybe);
  var succ = function(dict) {
    return dict.succ;
  };
  var pred = function(dict) {
    return dict.pred;
  };
  var enumFromTo = function(dictEnum) {
    var Ord0 = dictEnum.Ord0();
    var eq12 = eq(Ord0.Eq0());
    var lessThan1 = lessThan(Ord0);
    var succ1 = succ(dictEnum);
    var lessThanOrEq1 = lessThanOrEq(Ord0);
    var pred1 = pred(dictEnum);
    var greaterThanOrEq1 = greaterThanOrEq(Ord0);
    return function(dictUnfoldable1) {
      var singleton8 = singleton(dictUnfoldable1);
      var unfoldr12 = unfoldr1(dictUnfoldable1);
      var go = function(step2) {
        return function(op) {
          return function(to2) {
            return function(a) {
              return new Tuple(a, bind3(step2(a))(function(a$prime) {
                return voidLeft2(guard2(op(a$prime)(to2)))(a$prime);
              }));
            };
          };
        };
      };
      return function(v) {
        return function(v1) {
          if (eq12(v)(v1)) {
            return singleton8(v);
          }
          ;
          if (lessThan1(v)(v1)) {
            return unfoldr12(go(succ1)(lessThanOrEq1)(v1))(v);
          }
          ;
          if (otherwise) {
            return unfoldr12(go(pred1)(greaterThanOrEq1)(v1))(v);
          }
          ;
          throw new Error("Failed pattern match at Data.Enum (line 186, column 14 - line 190, column 51): " + [v.constructor.name, v1.constructor.name]);
        };
      };
    };
  };

  // output/Data.String.Common/foreign.js
  var split = function(sep) {
    return function(s) {
      return s.split(sep);
    };
  };
  var toLower = function(s) {
    return s.toLowerCase();
  };

  // output/Data.Argonaut.Decode.Decoders/index.js
  var pure3 = /* @__PURE__ */ pure(applicativeEither);
  var map7 = /* @__PURE__ */ map(functorEither);
  var lmap2 = /* @__PURE__ */ lmap(bifunctorEither);
  var composeKleisliFlipped2 = /* @__PURE__ */ composeKleisliFlipped(bindEither);
  var traverse5 = /* @__PURE__ */ traverse(traversableObject)(applicativeEither);
  var getFieldOptional$prime = function(decoder) {
    return function(obj) {
      return function(str) {
        var decode = function(json) {
          var $35 = isNull2(json);
          if ($35) {
            return pure3(Nothing.value);
          }
          ;
          return map7(Just.create)(lmap2(AtKey.create(str))(decoder(json)));
        };
        return maybe(pure3(Nothing.value))(decode)(lookup(str)(obj));
      };
    };
  };
  var getField = function(decoder) {
    return function(obj) {
      return function(str) {
        return maybe(new Left(new AtKey(str, MissingValue.value)))(function() {
          var $48 = lmap2(AtKey.create(str));
          return function($49) {
            return $48(decoder($49));
          };
        }())(lookup(str)(obj));
      };
    };
  };
  var decodeString = /* @__PURE__ */ function() {
    return caseJsonString(new Left(new TypeMismatch2("String")))(Right.create);
  }();
  var decodeNumber = /* @__PURE__ */ function() {
    return caseJsonNumber(new Left(new TypeMismatch2("Number")))(Right.create);
  }();
  var decodeMaybe = function(decoder) {
    return function(json) {
      if (isNull2(json)) {
        return pure3(Nothing.value);
      }
      ;
      if (otherwise) {
        return map7(Just.create)(decoder(json));
      }
      ;
      throw new Error("Failed pattern match at Data.Argonaut.Decode.Decoders (line 37, column 1 - line 41, column 38): " + [decoder.constructor.name, json.constructor.name]);
    };
  };
  var decodeJObject = /* @__PURE__ */ function() {
    var $50 = note(new TypeMismatch2("Object"));
    return function($51) {
      return $50(toObject($51));
    };
  }();
  var decodeForeignObject = function(decoder) {
    return composeKleisliFlipped2(function() {
      var $86 = lmap2(Named.create("ForeignObject"));
      var $87 = traverse5(decoder);
      return function($88) {
        return $86($87($88));
      };
    }())(decodeJObject);
  };

  // output/Data.Argonaut.Decode.Class/index.js
  var decodeJsonString = {
    decodeJson: decodeString
  };
  var decodeJsonNumber = {
    decodeJson: decodeNumber
  };
  var decodeJsonJson = /* @__PURE__ */ function() {
    return {
      decodeJson: Right.create
    };
  }();
  var decodeJson = function(dict) {
    return dict.decodeJson;
  };
  var decodeJsonMaybe = function(dictDecodeJson) {
    return {
      decodeJson: decodeMaybe(decodeJson(dictDecodeJson))
    };
  };
  var decodeForeignObject2 = function(dictDecodeJson) {
    return {
      decodeJson: decodeForeignObject(decodeJson(dictDecodeJson))
    };
  };

  // output/Data.Argonaut.Decode.Combinators/index.js
  var getFieldOptional$prime2 = function(dictDecodeJson) {
    return getFieldOptional$prime(decodeJson(dictDecodeJson));
  };
  var getField2 = function(dictDecodeJson) {
    return getField(decodeJson(dictDecodeJson));
  };

  // output/Data.Show.Generic/foreign.js
  var intercalate3 = function(separator) {
    return function(xs) {
      return xs.join(separator);
    };
  };

  // output/Data.Show.Generic/index.js
  var append3 = /* @__PURE__ */ append(semigroupArray);
  var genericShowArgsNoArguments = {
    genericShowArgs: function(v) {
      return [];
    }
  };
  var genericShowArgsArgument = function(dictShow) {
    var show9 = show(dictShow);
    return {
      genericShowArgs: function(v) {
        return [show9(v)];
      }
    };
  };
  var genericShowArgs = function(dict) {
    return dict.genericShowArgs;
  };
  var genericShowConstructor = function(dictGenericShowArgs) {
    var genericShowArgs1 = genericShowArgs(dictGenericShowArgs);
    return function(dictIsSymbol) {
      var reflectSymbol2 = reflectSymbol(dictIsSymbol);
      return {
        "genericShow'": function(v) {
          var ctor = reflectSymbol2($$Proxy.value);
          var v1 = genericShowArgs1(v);
          if (v1.length === 0) {
            return ctor;
          }
          ;
          return "(" + (intercalate3(" ")(append3([ctor])(v1)) + ")");
        }
      };
    };
  };
  var genericShow$prime = function(dict) {
    return dict["genericShow'"];
  };
  var genericShowSum = function(dictGenericShow) {
    var genericShow$prime1 = genericShow$prime(dictGenericShow);
    return function(dictGenericShow1) {
      var genericShow$prime2 = genericShow$prime(dictGenericShow1);
      return {
        "genericShow'": function(v) {
          if (v instanceof Inl) {
            return genericShow$prime1(v.value0);
          }
          ;
          if (v instanceof Inr) {
            return genericShow$prime2(v.value0);
          }
          ;
          throw new Error("Failed pattern match at Data.Show.Generic (line 26, column 1 - line 28, column 40): " + [v.constructor.name]);
        }
      };
    };
  };
  var genericShow = function(dictGeneric) {
    var from3 = from(dictGeneric);
    return function(dictGenericShow) {
      var genericShow$prime1 = genericShow$prime(dictGenericShow);
      return function(x) {
        return genericShow$prime1(from3(x));
      };
    };
  };

  // output/Data.Bounded.Generic/index.js
  var genericTopNoArguments = /* @__PURE__ */ function() {
    return {
      "genericTop'": NoArguments.value
    };
  }();
  var genericTop$prime = function(dict) {
    return dict["genericTop'"];
  };
  var genericTopConstructor = function(dictGenericTop) {
    return {
      "genericTop'": genericTop$prime(dictGenericTop)
    };
  };
  var genericTopSum = function(dictGenericTop) {
    return {
      "genericTop'": new Inr(genericTop$prime(dictGenericTop))
    };
  };
  var genericTop = function(dictGeneric) {
    var to2 = to(dictGeneric);
    return function(dictGenericTop) {
      return to2(genericTop$prime(dictGenericTop));
    };
  };
  var genericBottomNoArguments = /* @__PURE__ */ function() {
    return {
      "genericBottom'": NoArguments.value
    };
  }();
  var genericBottom$prime = function(dict) {
    return dict["genericBottom'"];
  };
  var genericBottomConstructor = function(dictGenericBottom) {
    return {
      "genericBottom'": genericBottom$prime(dictGenericBottom)
    };
  };
  var genericBottomSum = function(dictGenericBottom) {
    return {
      "genericBottom'": new Inl(genericBottom$prime(dictGenericBottom))
    };
  };
  var genericBottom = function(dictGeneric) {
    var to2 = to(dictGeneric);
    return function(dictGenericBottom) {
      return to2(genericBottom$prime(dictGenericBottom));
    };
  };

  // output/Data.Enum.Generic/index.js
  var map8 = /* @__PURE__ */ map(functorMaybe);
  var genericSucc$prime = function(dict) {
    return dict["genericSucc'"];
  };
  var genericSucc = function(dictGeneric) {
    var to2 = to(dictGeneric);
    var from3 = from(dictGeneric);
    return function(dictGenericEnum) {
      var $156 = map8(to2);
      var $157 = genericSucc$prime(dictGenericEnum);
      return function($158) {
        return $156($157(from3($158)));
      };
    };
  };
  var genericPred$prime = function(dict) {
    return dict["genericPred'"];
  };
  var genericPred = function(dictGeneric) {
    var to2 = to(dictGeneric);
    var from3 = from(dictGeneric);
    return function(dictGenericEnum) {
      var $159 = map8(to2);
      var $160 = genericPred$prime(dictGenericEnum);
      return function($161) {
        return $159($160(from3($161)));
      };
    };
  };
  var genericEnumSum = function(dictGenericEnum) {
    var genericPred$prime1 = genericPred$prime(dictGenericEnum);
    var genericSucc$prime1 = genericSucc$prime(dictGenericEnum);
    return function(dictGenericTop) {
      var genericTop$prime2 = genericTop$prime(dictGenericTop);
      return function(dictGenericEnum1) {
        var genericPred$prime2 = genericPred$prime(dictGenericEnum1);
        var genericSucc$prime2 = genericSucc$prime(dictGenericEnum1);
        return function(dictGenericBottom) {
          var genericBottom$prime2 = genericBottom$prime(dictGenericBottom);
          return {
            "genericPred'": function(v) {
              if (v instanceof Inl) {
                return map8(Inl.create)(genericPred$prime1(v.value0));
              }
              ;
              if (v instanceof Inr) {
                var v1 = genericPred$prime2(v.value0);
                if (v1 instanceof Nothing) {
                  return new Just(new Inl(genericTop$prime2));
                }
                ;
                if (v1 instanceof Just) {
                  return new Just(new Inr(v1.value0));
                }
                ;
                throw new Error("Failed pattern match at Data.Enum.Generic (line 30, column 14 - line 32, column 31): " + [v1.constructor.name]);
              }
              ;
              throw new Error("Failed pattern match at Data.Enum.Generic (line 28, column 18 - line 32, column 31): " + [v.constructor.name]);
            },
            "genericSucc'": function(v) {
              if (v instanceof Inl) {
                var v1 = genericSucc$prime1(v.value0);
                if (v1 instanceof Nothing) {
                  return new Just(new Inr(genericBottom$prime2));
                }
                ;
                if (v1 instanceof Just) {
                  return new Just(new Inl(v1.value0));
                }
                ;
                throw new Error("Failed pattern match at Data.Enum.Generic (line 34, column 14 - line 36, column 31): " + [v1.constructor.name]);
              }
              ;
              if (v instanceof Inr) {
                return map8(Inr.create)(genericSucc$prime2(v.value0));
              }
              ;
              throw new Error("Failed pattern match at Data.Enum.Generic (line 33, column 18 - line 37, column 36): " + [v.constructor.name]);
            }
          };
        };
      };
    };
  };
  var genericEnumNoArguments = {
    "genericPred'": function(v) {
      return Nothing.value;
    },
    "genericSucc'": function(v) {
      return Nothing.value;
    }
  };
  var genericEnumConstructor = function(dictGenericEnum) {
    var genericPred$prime1 = genericPred$prime(dictGenericEnum);
    var genericSucc$prime1 = genericSucc$prime(dictGenericEnum);
    return {
      "genericPred'": function(v) {
        return map8(Constructor)(genericPred$prime1(v));
      },
      "genericSucc'": function(v) {
        return map8(Constructor)(genericSucc$prime1(v));
      }
    };
  };

  // output/Utils.Utils/index.js
  var map9 = /* @__PURE__ */ map(functorArray);
  var inverseMap = function(dictBounded) {
    var bottom2 = bottom(dictBounded);
    var top2 = top(dictBounded);
    return function(dictEnum) {
      var enumFromTo2 = enumFromTo(dictEnum)(unfoldable1Array);
      return function(dictOrd) {
        var fromFoldable5 = fromFoldable3(dictOrd)(foldableArray);
        var lookup3 = lookup2(dictOrd);
        return function(f) {
          var vals = enumFromTo2(bottom2)(top2);
          var dict = fromFoldable5(map9(function(v) {
            return new Tuple(f(v), v);
          })(vals));
          return function(k) {
            return lookup3(k)(dict);
          };
        };
      };
    };
  };
  var parseBoundedObject = function(dictShow) {
    var show9 = show(dictShow);
    return function(dictBounded) {
      var inverseMap1 = inverseMap(dictBounded);
      return function(dictEnum) {
        var inverseMap2 = inverseMap1(dictEnum)(ordString);
        return function(str) {
          return inverseMap2(function($19) {
            return toLower(show9($19));
          })(toLower(str));
        };
      };
    };
  };

  // output/Model.Types/index.js
  var show3 = /* @__PURE__ */ show(showNumber);
  var genericShowConstructor2 = /* @__PURE__ */ genericShowConstructor(genericShowArgsNoArguments);
  var goodsIsSymbol = {
    reflectSymbol: function() {
      return "goods";
    }
  };
  var priceAskIsSymbol = {
    reflectSymbol: function() {
      return "priceAsk";
    }
  };
  var priceBidIsSymbol = {
    reflectSymbol: function() {
      return "priceBid";
    }
  };
  var stockIsSymbol = {
    reflectSymbol: function() {
      return "stock";
    }
  };
  var genericEnumConstructor2 = /* @__PURE__ */ genericEnumConstructor(genericEnumNoArguments);
  var genericTopConstructor2 = /* @__PURE__ */ genericTopConstructor(genericTopNoArguments);
  var genericEnumSum2 = /* @__PURE__ */ genericEnumSum(genericEnumConstructor2)(genericTopConstructor2);
  var genericBottomConstructor2 = /* @__PURE__ */ genericBottomConstructor(genericBottomNoArguments);
  var genericBottomSum2 = /* @__PURE__ */ genericBottomSum(genericBottomConstructor2);
  var genericEnumSum1 = /* @__PURE__ */ genericEnumSum2(/* @__PURE__ */ genericEnumSum2(/* @__PURE__ */ genericEnumSum2(/* @__PURE__ */ genericEnumSum2(/* @__PURE__ */ genericEnumSum2(/* @__PURE__ */ genericEnumSum2(genericEnumConstructor2)(genericBottomConstructor2))(genericBottomSum2))(genericBottomSum2))(genericBottomSum2))(genericBottomSum2))(genericBottomSum2);
  var genericEnumSum22 = /* @__PURE__ */ genericEnumSum2(genericEnumSum1)(genericBottomSum2);
  var genericTopSum2 = /* @__PURE__ */ genericTopSum(/* @__PURE__ */ genericTopSum(/* @__PURE__ */ genericTopSum(/* @__PURE__ */ genericTopSum(/* @__PURE__ */ genericTopSum(/* @__PURE__ */ genericTopSum(genericTopConstructor2))))));
  var bind4 = /* @__PURE__ */ bind(bindEither);
  var decodeJson2 = /* @__PURE__ */ decodeJson(/* @__PURE__ */ decodeJsonMaybe(decodeJsonString));
  var map10 = /* @__PURE__ */ map(functorMaybe);
  var pure4 = /* @__PURE__ */ pure(applicativeEither);
  var Cog = /* @__PURE__ */ function() {
    function Cog2() {
    }
    ;
    Cog2.value = new Cog2();
    return Cog2;
  }();
  var Snaika = /* @__PURE__ */ function() {
    function Snaika2() {
    }
    ;
    Snaika2.value = new Snaika2();
    return Snaika2;
  }();
  var Crayer = /* @__PURE__ */ function() {
    function Crayer2() {
    }
    ;
    Crayer2.value = new Crayer2();
    return Crayer2;
  }();
  var Lubeck = /* @__PURE__ */ function() {
    function Lubeck2() {
    }
    ;
    Lubeck2.value = new Lubeck2();
    return Lubeck2;
  }();
  var Hamburg = /* @__PURE__ */ function() {
    function Hamburg2() {
    }
    ;
    Hamburg2.value = new Hamburg2();
    return Hamburg2;
  }();
  var Bremen = /* @__PURE__ */ function() {
    function Bremen2() {
    }
    ;
    Bremen2.value = new Bremen2();
    return Bremen2;
  }();
  var Edinburgh = /* @__PURE__ */ function() {
    function Edinburgh2() {
    }
    ;
    Edinburgh2.value = new Edinburgh2();
    return Edinburgh2;
  }();
  var London = /* @__PURE__ */ function() {
    function London2() {
    }
    ;
    London2.value = new London2();
    return London2;
  }();
  var Riga = /* @__PURE__ */ function() {
    function Riga2() {
    }
    ;
    Riga2.value = new Riga2();
    return Riga2;
  }();
  var Oslo = /* @__PURE__ */ function() {
    function Oslo2() {
    }
    ;
    Oslo2.value = new Oslo2();
    return Oslo2;
  }();
  var AtSea = /* @__PURE__ */ function() {
    function AtSea2() {
    }
    ;
    AtSea2.value = new AtSea2();
    return AtSea2;
  }();
  var InPort = /* @__PURE__ */ function() {
    function InPort2(value0) {
      this.value0 = value0;
    }
    ;
    InPort2.create = function(value0) {
      return new InPort2(value0);
    };
    return InPort2;
  }();
  var UnderRepair = /* @__PURE__ */ function() {
    function UnderRepair2() {
    }
    ;
    UnderRepair2.value = new UnderRepair2();
    return UnderRepair2;
  }();
  var Grain = /* @__PURE__ */ function() {
    function Grain2() {
    }
    ;
    Grain2.value = new Grain2();
    return Grain2;
  }();
  var Beer = /* @__PURE__ */ function() {
    function Beer2() {
    }
    ;
    Beer2.value = new Beer2();
    return Beer2;
  }();
  var Cloth = /* @__PURE__ */ function() {
    function Cloth2() {
    }
    ;
    Cloth2.value = new Cloth2();
    return Cloth2;
  }();
  var Salt = /* @__PURE__ */ function() {
    function Salt2() {
    }
    ;
    Salt2.value = new Salt2();
    return Salt2;
  }();
  var Iron = /* @__PURE__ */ function() {
    function Iron2() {
    }
    ;
    Iron2.value = new Iron2();
    return Iron2;
  }();
  var Fish = /* @__PURE__ */ function() {
    function Fish2() {
    }
    ;
    Fish2.value = new Fish2();
    return Fish2;
  }();
  var Honey = /* @__PURE__ */ function() {
    function Honey2() {
    }
    ;
    Honey2.value = new Honey2();
    return Honey2;
  }();
  var Wine = /* @__PURE__ */ function() {
    function Wine2() {
    }
    ;
    Wine2.value = new Wine2();
    return Wine2;
  }();
  var showPrice = {
    show: function(v) {
      return show3(v);
    }
  };
  var genericShipType = {
    to: function(x) {
      if (x instanceof Inl) {
        return Cog.value;
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inl) {
        return Snaika.value;
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inr) {
        return Crayer.value;
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 42, column 1 - line 42, column 54): " + [x.constructor.name]);
    },
    from: function(x) {
      if (x instanceof Cog) {
        return new Inl(NoArguments.value);
      }
      ;
      if (x instanceof Snaika) {
        return new Inr(new Inl(NoArguments.value));
      }
      ;
      if (x instanceof Crayer) {
        return new Inr(new Inr(NoArguments.value));
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 42, column 1 - line 42, column 54): " + [x.constructor.name]);
    }
  };
  var showShipType = {
    show: /* @__PURE__ */ genericShow(genericShipType)(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Cog";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Snaika";
      }
    }))(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Crayer";
      }
    }))))
  };
  var genericShipStatus = {
    to: function(x) {
      if (x instanceof Inl) {
        return AtSea.value;
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inl) {
        return new InPort(x.value0.value0);
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inr) {
        return UnderRepair.value;
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 52, column 1 - line 52, column 58): " + [x.constructor.name]);
    },
    from: function(x) {
      if (x instanceof AtSea) {
        return new Inl(NoArguments.value);
      }
      ;
      if (x instanceof InPort) {
        return new Inr(new Inl(x.value0));
      }
      ;
      if (x instanceof UnderRepair) {
        return new Inr(new Inr(NoArguments.value));
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 52, column 1 - line 52, column 58): " + [x.constructor.name]);
    }
  };
  var genericPort = {
    to: function(x) {
      if (x instanceof Inl) {
        return Lubeck.value;
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inl) {
        return Hamburg.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && x.value0.value0 instanceof Inl)) {
        return Bremen.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && x.value0.value0.value0 instanceof Inl))) {
        return Edinburgh.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0 instanceof Inl)))) {
        return London.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0.value0 instanceof Inl))))) {
        return Riga.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0.value0 instanceof Inr))))) {
        return Oslo.value;
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 23, column 1 - line 23, column 46): " + [x.constructor.name]);
    },
    from: function(x) {
      if (x instanceof Lubeck) {
        return new Inl(NoArguments.value);
      }
      ;
      if (x instanceof Hamburg) {
        return new Inr(new Inl(NoArguments.value));
      }
      ;
      if (x instanceof Bremen) {
        return new Inr(new Inr(new Inl(NoArguments.value)));
      }
      ;
      if (x instanceof Edinburgh) {
        return new Inr(new Inr(new Inr(new Inl(NoArguments.value))));
      }
      ;
      if (x instanceof London) {
        return new Inr(new Inr(new Inr(new Inr(new Inl(NoArguments.value)))));
      }
      ;
      if (x instanceof Riga) {
        return new Inr(new Inr(new Inr(new Inr(new Inr(new Inl(NoArguments.value))))));
      }
      ;
      if (x instanceof Oslo) {
        return new Inr(new Inr(new Inr(new Inr(new Inr(new Inr(NoArguments.value))))));
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 23, column 1 - line 23, column 46): " + [x.constructor.name]);
    }
  };
  var showPort = {
    show: /* @__PURE__ */ genericShow(genericPort)(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Lubeck";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Hamburg";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Bremen";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Edinburgh";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "London";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Riga";
      }
    }))(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Oslo";
      }
    }))))))))
  };
  var showShipStatus = {
    show: /* @__PURE__ */ genericShow(genericShipStatus)(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "AtSea";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor(/* @__PURE__ */ genericShowArgsArgument(showPort))({
      reflectSymbol: function() {
        return "InPort";
      }
    }))(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "UnderRepair";
      }
    }))))
  };
  var genericMarket = {
    to: function(x) {
      return x;
    },
    from: function(x) {
      return x;
    }
  };
  var genericGoods = {
    to: function(x) {
      if (x instanceof Inl) {
        return Grain.value;
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inl) {
        return Beer.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && x.value0.value0 instanceof Inl)) {
        return Cloth.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && x.value0.value0.value0 instanceof Inl))) {
        return Salt.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0 instanceof Inl)))) {
        return Iron.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0.value0 instanceof Inl))))) {
        return Fish.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0.value0.value0 instanceof Inl)))))) {
        return Honey.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && (x.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0 instanceof Inr && (x.value0.value0.value0.value0.value0 instanceof Inr && x.value0.value0.value0.value0.value0.value0 instanceof Inr)))))) {
        return Wine.value;
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 59, column 1 - line 59, column 48): " + [x.constructor.name]);
    },
    from: function(x) {
      if (x instanceof Grain) {
        return new Inl(NoArguments.value);
      }
      ;
      if (x instanceof Beer) {
        return new Inr(new Inl(NoArguments.value));
      }
      ;
      if (x instanceof Cloth) {
        return new Inr(new Inr(new Inl(NoArguments.value)));
      }
      ;
      if (x instanceof Salt) {
        return new Inr(new Inr(new Inr(new Inl(NoArguments.value))));
      }
      ;
      if (x instanceof Iron) {
        return new Inr(new Inr(new Inr(new Inr(new Inl(NoArguments.value)))));
      }
      ;
      if (x instanceof Fish) {
        return new Inr(new Inr(new Inr(new Inr(new Inr(new Inl(NoArguments.value))))));
      }
      ;
      if (x instanceof Honey) {
        return new Inr(new Inr(new Inr(new Inr(new Inr(new Inr(new Inl(NoArguments.value)))))));
      }
      ;
      if (x instanceof Wine) {
        return new Inr(new Inr(new Inr(new Inr(new Inr(new Inr(new Inr(NoArguments.value)))))));
      }
      ;
      throw new Error("Failed pattern match at Model.Types (line 59, column 1 - line 59, column 48): " + [x.constructor.name]);
    }
  };
  var showGoods = {
    show: /* @__PURE__ */ genericShow(genericGoods)(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Grain";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Beer";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Cloth";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Salt";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Iron";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Fish";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Honey";
      }
    }))(/* @__PURE__ */ genericShowConstructor2({
      reflectSymbol: function() {
        return "Wine";
      }
    })))))))))
  };
  var showMarket = {
    show: /* @__PURE__ */ genericShow(genericMarket)(/* @__PURE__ */ genericShowConstructor(/* @__PURE__ */ genericShowArgsArgument(/* @__PURE__ */ showArray(/* @__PURE__ */ showRecord()()(/* @__PURE__ */ showRecordFieldsCons(goodsIsSymbol)(/* @__PURE__ */ showRecordFieldsCons(priceAskIsSymbol)(/* @__PURE__ */ showRecordFieldsCons(priceBidIsSymbol)(/* @__PURE__ */ showRecordFieldsConsNil(stockIsSymbol)(showNumber))(showPrice))(showPrice))(showGoods)))))({
      reflectSymbol: function() {
        return "Market";
      }
    }))
  };
  var eqPort = {
    eq: function(x) {
      return function(y) {
        if (x instanceof Lubeck && y instanceof Lubeck) {
          return true;
        }
        ;
        if (x instanceof Hamburg && y instanceof Hamburg) {
          return true;
        }
        ;
        if (x instanceof Bremen && y instanceof Bremen) {
          return true;
        }
        ;
        if (x instanceof Edinburgh && y instanceof Edinburgh) {
          return true;
        }
        ;
        if (x instanceof London && y instanceof London) {
          return true;
        }
        ;
        if (x instanceof Riga && y instanceof Riga) {
          return true;
        }
        ;
        if (x instanceof Oslo && y instanceof Oslo) {
          return true;
        }
        ;
        return false;
      };
    }
  };
  var ordPort = {
    compare: function(x) {
      return function(y) {
        if (x instanceof Lubeck && y instanceof Lubeck) {
          return EQ.value;
        }
        ;
        if (x instanceof Lubeck) {
          return LT.value;
        }
        ;
        if (y instanceof Lubeck) {
          return GT.value;
        }
        ;
        if (x instanceof Hamburg && y instanceof Hamburg) {
          return EQ.value;
        }
        ;
        if (x instanceof Hamburg) {
          return LT.value;
        }
        ;
        if (y instanceof Hamburg) {
          return GT.value;
        }
        ;
        if (x instanceof Bremen && y instanceof Bremen) {
          return EQ.value;
        }
        ;
        if (x instanceof Bremen) {
          return LT.value;
        }
        ;
        if (y instanceof Bremen) {
          return GT.value;
        }
        ;
        if (x instanceof Edinburgh && y instanceof Edinburgh) {
          return EQ.value;
        }
        ;
        if (x instanceof Edinburgh) {
          return LT.value;
        }
        ;
        if (y instanceof Edinburgh) {
          return GT.value;
        }
        ;
        if (x instanceof London && y instanceof London) {
          return EQ.value;
        }
        ;
        if (x instanceof London) {
          return LT.value;
        }
        ;
        if (y instanceof London) {
          return GT.value;
        }
        ;
        if (x instanceof Riga && y instanceof Riga) {
          return EQ.value;
        }
        ;
        if (x instanceof Riga) {
          return LT.value;
        }
        ;
        if (y instanceof Riga) {
          return GT.value;
        }
        ;
        if (x instanceof Oslo && y instanceof Oslo) {
          return EQ.value;
        }
        ;
        throw new Error("Failed pattern match at Model.Types (line 0, column 0 - line 0, column 0): " + [x.constructor.name, y.constructor.name]);
      };
    },
    Eq0: function() {
      return eqPort;
    }
  };
  var eqGoods = {
    eq: function(x) {
      return function(y) {
        if (x instanceof Grain && y instanceof Grain) {
          return true;
        }
        ;
        if (x instanceof Beer && y instanceof Beer) {
          return true;
        }
        ;
        if (x instanceof Cloth && y instanceof Cloth) {
          return true;
        }
        ;
        if (x instanceof Salt && y instanceof Salt) {
          return true;
        }
        ;
        if (x instanceof Iron && y instanceof Iron) {
          return true;
        }
        ;
        if (x instanceof Fish && y instanceof Fish) {
          return true;
        }
        ;
        if (x instanceof Honey && y instanceof Honey) {
          return true;
        }
        ;
        if (x instanceof Wine && y instanceof Wine) {
          return true;
        }
        ;
        return false;
      };
    }
  };
  var ordGoods = {
    compare: function(x) {
      return function(y) {
        if (x instanceof Grain && y instanceof Grain) {
          return EQ.value;
        }
        ;
        if (x instanceof Grain) {
          return LT.value;
        }
        ;
        if (y instanceof Grain) {
          return GT.value;
        }
        ;
        if (x instanceof Beer && y instanceof Beer) {
          return EQ.value;
        }
        ;
        if (x instanceof Beer) {
          return LT.value;
        }
        ;
        if (y instanceof Beer) {
          return GT.value;
        }
        ;
        if (x instanceof Cloth && y instanceof Cloth) {
          return EQ.value;
        }
        ;
        if (x instanceof Cloth) {
          return LT.value;
        }
        ;
        if (y instanceof Cloth) {
          return GT.value;
        }
        ;
        if (x instanceof Salt && y instanceof Salt) {
          return EQ.value;
        }
        ;
        if (x instanceof Salt) {
          return LT.value;
        }
        ;
        if (y instanceof Salt) {
          return GT.value;
        }
        ;
        if (x instanceof Iron && y instanceof Iron) {
          return EQ.value;
        }
        ;
        if (x instanceof Iron) {
          return LT.value;
        }
        ;
        if (y instanceof Iron) {
          return GT.value;
        }
        ;
        if (x instanceof Fish && y instanceof Fish) {
          return EQ.value;
        }
        ;
        if (x instanceof Fish) {
          return LT.value;
        }
        ;
        if (y instanceof Fish) {
          return GT.value;
        }
        ;
        if (x instanceof Honey && y instanceof Honey) {
          return EQ.value;
        }
        ;
        if (x instanceof Honey) {
          return LT.value;
        }
        ;
        if (y instanceof Honey) {
          return GT.value;
        }
        ;
        if (x instanceof Wine && y instanceof Wine) {
          return EQ.value;
        }
        ;
        throw new Error("Failed pattern match at Model.Types (line 0, column 0 - line 0, column 0): " + [x.constructor.name, y.constructor.name]);
      };
    },
    Eq0: function() {
      return eqGoods;
    }
  };
  var enumPort = {
    succ: /* @__PURE__ */ genericSucc(genericPort)(genericEnumSum1),
    pred: /* @__PURE__ */ genericPred(genericPort)(genericEnumSum1),
    Ord0: function() {
      return ordPort;
    }
  };
  var enumGoods = {
    succ: /* @__PURE__ */ genericSucc(genericGoods)(genericEnumSum22),
    pred: /* @__PURE__ */ genericPred(genericGoods)(genericEnumSum22),
    Ord0: function() {
      return ordGoods;
    }
  };
  var boundedPort = {
    top: /* @__PURE__ */ genericTop(genericPort)(genericTopSum2),
    bottom: /* @__PURE__ */ genericBottom(genericPort)(genericBottomSum2),
    Ord0: function() {
      return ordPort;
    }
  };
  var parseBoundedObject2 = /* @__PURE__ */ parseBoundedObject(showPort)(boundedPort)(enumPort);
  var decodePort = {
    decodeJson: function(json) {
      return bind4(decodeJson2(json))(function(obj) {
        var v = map10(parseBoundedObject2)(obj);
        if (v instanceof Just && v.value0 instanceof Just) {
          return pure4(v.value0.value0);
        }
        ;
        return new Left(new UnexpectedValue(json));
      });
    }
  };
  var boundedGoods = {
    top: /* @__PURE__ */ genericTop(genericGoods)(/* @__PURE__ */ genericTopSum(genericTopSum2)),
    bottom: /* @__PURE__ */ genericBottom(genericGoods)(genericBottomSum2),
    Ord0: function() {
      return ordGoods;
    }
  };
  var parseBoundedObject1 = /* @__PURE__ */ parseBoundedObject(showGoods)(boundedGoods)(enumGoods);
  var decodeGoods = {
    decodeJson: function(json) {
      return bind4(decodeJson2(json))(function(obj) {
        var v = map10(parseBoundedObject1)(obj);
        if (v instanceof Just && v.value0 instanceof Just) {
          return pure4(v.value0.value0);
        }
        ;
        return new Left(new UnexpectedValue(json));
      });
    }
  };

  // output/Controller.Buttons/index.js
  var genericShowConstructor3 = /* @__PURE__ */ genericShowConstructor(genericShowArgsNoArguments);
  var genericShowConstructor1 = /* @__PURE__ */ genericShowConstructor(/* @__PURE__ */ genericShowArgsArgument(/* @__PURE__ */ showRecord()()(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "goods";
    }
  })(/* @__PURE__ */ showRecordFieldsConsNil({
    reflectSymbol: function() {
      return "quantity";
    }
  })(showNumber))(showGoods))));
  var bind5 = /* @__PURE__ */ bind(bindEither);
  var decodeJson3 = /* @__PURE__ */ decodeJson(/* @__PURE__ */ decodeForeignObject2(decodeJsonJson));
  var getField3 = /* @__PURE__ */ getField2(decodeJsonString);
  var pure5 = /* @__PURE__ */ pure(applicativeEither);
  var getFieldOptional$prime3 = /* @__PURE__ */ getFieldOptional$prime2(decodeGoods);
  var getFieldOptional$prime1 = /* @__PURE__ */ getFieldOptional$prime2(decodeJsonNumber);
  var getFieldOptional$prime22 = /* @__PURE__ */ getFieldOptional$prime2(decodePort);
  var StatusBtn = /* @__PURE__ */ function() {
    function StatusBtn2() {
    }
    ;
    StatusBtn2.value = new StatusBtn2();
    return StatusBtn2;
  }();
  var TickBtn = /* @__PURE__ */ function() {
    function TickBtn2() {
    }
    ;
    TickBtn2.value = new TickBtn2();
    return TickBtn2;
  }();
  var BuyBtn = /* @__PURE__ */ function() {
    function BuyBtn2(value0) {
      this.value0 = value0;
    }
    ;
    BuyBtn2.create = function(value0) {
      return new BuyBtn2(value0);
    };
    return BuyBtn2;
  }();
  var SellBtn = /* @__PURE__ */ function() {
    function SellBtn2(value0) {
      this.value0 = value0;
    }
    ;
    SellBtn2.create = function(value0) {
      return new SellBtn2(value0);
    };
    return SellBtn2;
  }();
  var GotoBtn = /* @__PURE__ */ function() {
    function GotoBtn2(value0) {
      this.value0 = value0;
    }
    ;
    GotoBtn2.create = function(value0) {
      return new GotoBtn2(value0);
    };
    return GotoBtn2;
  }();
  var genericButton = {
    to: function(x) {
      if (x instanceof Inl) {
        return StatusBtn.value;
      }
      ;
      if (x instanceof Inr && x.value0 instanceof Inl) {
        return TickBtn.value;
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && x.value0.value0 instanceof Inl)) {
        return new BuyBtn(x.value0.value0.value0);
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && x.value0.value0.value0 instanceof Inl))) {
        return new SellBtn(x.value0.value0.value0.value0);
      }
      ;
      if (x instanceof Inr && (x.value0 instanceof Inr && (x.value0.value0 instanceof Inr && x.value0.value0.value0 instanceof Inr))) {
        return new GotoBtn(x.value0.value0.value0.value0);
      }
      ;
      throw new Error("Failed pattern match at Controller.Buttons (line 14, column 1 - line 14, column 50): " + [x.constructor.name]);
    },
    from: function(x) {
      if (x instanceof StatusBtn) {
        return new Inl(NoArguments.value);
      }
      ;
      if (x instanceof TickBtn) {
        return new Inr(new Inl(NoArguments.value));
      }
      ;
      if (x instanceof BuyBtn) {
        return new Inr(new Inr(new Inl(x.value0)));
      }
      ;
      if (x instanceof SellBtn) {
        return new Inr(new Inr(new Inr(new Inl(x.value0))));
      }
      ;
      if (x instanceof GotoBtn) {
        return new Inr(new Inr(new Inr(new Inr(x.value0))));
      }
      ;
      throw new Error("Failed pattern match at Controller.Buttons (line 14, column 1 - line 14, column 50): " + [x.constructor.name]);
    }
  };
  var showButton = {
    show: /* @__PURE__ */ genericShow(genericButton)(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor3({
      reflectSymbol: function() {
        return "StatusBtn";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor3({
      reflectSymbol: function() {
        return "TickBtn";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor1({
      reflectSymbol: function() {
        return "BuyBtn";
      }
    }))(/* @__PURE__ */ genericShowSum(/* @__PURE__ */ genericShowConstructor1({
      reflectSymbol: function() {
        return "SellBtn";
      }
    }))(/* @__PURE__ */ genericShowConstructor(/* @__PURE__ */ genericShowArgsArgument(showPort))({
      reflectSymbol: function() {
        return "GotoBtn";
      }
    }))))))
  };
  var decodePayload = {
    decodeJson: function(json) {
      return bind5(decodeJson3(json))(function(obj) {
        return bind5(getField3(obj)("button"))(function(button) {
          if (button === "statusBtn") {
            return pure5(StatusBtn.value);
          }
          ;
          if (button === "tickBtn") {
            return pure5(TickBtn.value);
          }
          ;
          if (button === "buyBtn") {
            return bind5(getFieldOptional$prime3(obj)("goods"))(function(v) {
              return bind5(getFieldOptional$prime1(obj)("quantity"))(function(v1) {
                if (v instanceof Just && v1 instanceof Just) {
                  return pure5(new BuyBtn({
                    goods: v.value0,
                    quantity: v1.value0
                  }));
                }
                ;
                return new Left(new UnexpectedValue(json));
              });
            });
          }
          ;
          if (button === "sellBtn") {
            return bind5(getFieldOptional$prime3(obj)("goods"))(function(v) {
              return bind5(getFieldOptional$prime1(obj)("quantity"))(function(v1) {
                if (v instanceof Just && v1 instanceof Just) {
                  return pure5(new SellBtn({
                    goods: v.value0,
                    quantity: v1.value0
                  }));
                }
                ;
                return new Left(new UnexpectedValue(json));
              });
            });
          }
          ;
          if (button === "gotoBtn") {
            return bind5(getFieldOptional$prime22(obj)("port"))(function(v) {
              if (v instanceof Just) {
                return pure5(new GotoBtn(v.value0));
              }
              ;
              return new Left(new UnexpectedValue(json));
            });
          }
          ;
          return new Left(new UnexpectedValue(json));
        });
      });
    }
  };

  // output/Data.Argonaut.Parser/foreign.js
  function _jsonParser(fail2, succ2, s) {
    try {
      return succ2(JSON.parse(s));
    } catch (e) {
      return fail2(e.message);
    }
  }

  // output/Data.Argonaut.Parser/index.js
  var jsonParser = function(j) {
    return _jsonParser(Left.create, Right.create, j);
  };

  // output/Effect.Console/foreign.js
  var log2 = function(s) {
    return function() {
      console.log(s);
    };
  };

  // output/Options.Applicative.Internal.Utils/index.js
  var lines = function(v) {
    if (v === "") {
      return [];
    }
    ;
    return split("\n")(v);
  };

  // output/Adapter.Html.HtmlHandler/index.js
  var pure6 = /* @__PURE__ */ pure(applicativeAff);
  var decodeJson4 = /* @__PURE__ */ decodeJson(decodePayload);
  var show4 = /* @__PURE__ */ show(showJsonDecodeError);
  var traverse_2 = /* @__PURE__ */ traverse_(applicativeEffect)(foldableArray);
  var waitForClick = /* @__PURE__ */ bind(bindAff)(/* @__PURE__ */ toAffE(_waitForClick))(function(jsonString) {
    var v = jsonParser(jsonString);
    if (v instanceof Left) {
      return pure6(new Left("Parse error: " + v.value0));
    }
    ;
    if (v instanceof Right) {
      var v1 = decodeJson4(v.value0);
      if (v1 instanceof Left) {
        return pure6(new Left("Decode error: " + show4(v1.value0)));
      }
      ;
      if (v1 instanceof Right) {
        return pure6(new Right(v1.value0));
      }
      ;
      throw new Error("Failed pattern match at Adapter.Html.HtmlHandler (line 29, column 19 - line 31, column 44): " + [v1.constructor.name]);
    }
    ;
    throw new Error("Failed pattern match at Adapter.Html.HtmlHandler (line 27, column 3 - line 31, column 44): " + [v.constructor.name]);
  });
  var logMessage = function(msg) {
    return function __do2() {
      log2(msg)();
      return traverse_2(_printLogMessage)(lines(msg))();
    };
  };

  // output/Data.Tuple.Nested/index.js
  var tuple3 = function(a) {
    return function(b) {
      return function(c) {
        return new Tuple(a, new Tuple(b, new Tuple(c, unit)));
      };
    };
  };

  // output/Model.Economy/index.js
  var notEq2 = /* @__PURE__ */ notEq(eqGoods);
  var eq3 = /* @__PURE__ */ eq(eqGoods);
  var find3 = /* @__PURE__ */ find(foldableArray);
  var map11 = /* @__PURE__ */ map(functorMaybe);
  var foldl3 = /* @__PURE__ */ foldl(foldableArray);
  var map1 = /* @__PURE__ */ map(functorArray);
  var max3 = /* @__PURE__ */ max(ordNumber);
  var min3 = /* @__PURE__ */ min(ordNumber);
  var sum2 = /* @__PURE__ */ sum(foldableArray)(semiringNumber);
  var updateMarketItemInMarket = function(updated) {
    return function(v) {
      return cons(updated)(filter2(function(i) {
        return notEq2(i.goods)(updated.goods);
      })(v));
    };
  };
  var updateMarketByProduction = function(schemas) {
    return function(v) {
      var produceOne = function(schema) {
        return function(items) {
          var step2 = function(acc) {
            return function(item) {
              if (acc instanceof Nothing) {
                return Nothing.value;
              }
              ;
              if (acc instanceof Just) {
                var $49 = eq3(item.goods)(schema.product);
                if ($49) {
                  return new Just(cons({
                    stock: item.stock + schema.quantity,
                    goods: item.goods,
                    priceAsk: item.priceAsk,
                    priceBid: item.priceBid
                  })(acc.value0));
                }
                ;
                var v1 = find3(function(v2) {
                  return eq3(v2.value0)(item.goods);
                })(schema.ingridients);
                if (v1 instanceof Just) {
                  if (item.stock >= v1.value0.value1) {
                    return new Just(cons({
                      stock: item.stock - v1.value0.value1,
                      goods: item.goods,
                      priceAsk: item.priceAsk,
                      priceBid: item.priceBid
                    })(acc.value0));
                  }
                  ;
                  if (otherwise) {
                    return Nothing.value;
                  }
                  ;
                }
                ;
                if (v1 instanceof Nothing) {
                  return new Just(cons(item)(acc.value0));
                }
                ;
                throw new Error("Failed pattern match at Model.Economy (line 66, column 20 - line 71, column 50): " + [v1.constructor.name]);
              }
              ;
              throw new Error("Failed pattern match at Model.Economy (line 61, column 11 - line 71, column 50): " + [acc.constructor.name]);
            };
          };
          return map11(reverse2)(foldl3(step2)(new Just([]))(items));
        };
      };
      var produce = function(items) {
        return function(schema) {
          var v1 = produceOne(schema)(items);
          if (v1 instanceof Just) {
            return v1.value0;
          }
          ;
          if (v1 instanceof Nothing) {
            return items;
          }
          ;
          throw new Error("Failed pattern match at Model.Economy (line 53, column 7 - line 55, column 25): " + [v1.constructor.name]);
        };
      };
      return foldl3(produce)(v)(schemas);
    };
  };
  var removeFromCargo = function(g) {
    return function(q) {
      var $85 = filter2(function(ci) {
        return ci.quantity > 0;
      });
      var $86 = map1(function(ci) {
        var $60 = eq3(ci.goods)(g);
        if ($60) {
          return {
            quantity: ci.quantity - q,
            goods: ci.goods
          };
        }
        ;
        return ci;
      });
      return function($87) {
        return $85($86($87));
      };
    };
  };
  var lookupAmount = function(g) {
    return function(xs) {
      return fromMaybe(0)(map11(snd)(find3(function(v) {
        return eq3(v.value0)(g);
      })(xs)));
    };
  };
  var updateMarketByConsumption = function(cons3) {
    return function(v) {
      var updateItemByConsumption = function(item) {
        var consumed = lookupAmount(item.goods)(cons3);
        var newStock = max3(0)(item.stock - consumed);
        var newPrice = 100 + function() {
          var $66 = newStock === 0;
          if ($66) {
            return 100;
          }
          ;
          return 0;
        }() + (50 - min3(50)(newStock));
        return {
          stock: newStock,
          priceAsk: newPrice,
          priceBid: newPrice * 0.9,
          goods: item.goods
        };
      };
      return map1(updateItemByConsumption)(v);
    };
  };
  var updateMarket = function(city) {
    var newMarket = updateMarketByProduction(city.productionSchemas)(updateMarketByConsumption(city.consumption)(city.market));
    return {
      port: city.port,
      market: newMarket,
      consumption: city.consumption,
      productionSchemas: city.productionSchemas
    };
  };
  var simulateCityTick = updateMarket;
  var simulateEconomyTick = /* @__PURE__ */ map1(simulateCityTick);
  var getSellCost = function(item) {
    return function(q) {
      return item.priceBid * q;
    };
  };
  var getBuyCost = function(item) {
    return function(q) {
      return item.priceAsk * q;
    };
  };
  var findMarketItem = function(g) {
    return function(v) {
      return find3(function(i) {
        return eq3(i.goods)(g);
      })(v);
    };
  };
  var sellGoods = function(money) {
    return function(ship) {
      return function(city) {
        return function(g) {
          return function(q) {
            var v = find3(function(c) {
              return eq3(c.goods)(g) && c.quantity >= q;
            })(ship.cargo);
            if (v instanceof Nothing) {
              return new Left("No such cargo");
            }
            ;
            if (v instanceof Just) {
              var v1 = findMarketItem(g)(city.market);
              if (v1 instanceof Nothing) {
                return new Left("No such market item");
              }
              ;
              if (v1 instanceof Just) {
                var newItem = {
                  stock: v1.value0.stock + q,
                  goods: v1.value0.goods,
                  priceAsk: v1.value0.priceAsk,
                  priceBid: v1.value0.priceBid
                };
                var newMarket = updateMarketItemInMarket(newItem)(city.market);
                var newCargo = removeFromCargo(g)(q)(ship.cargo);
                return new Right(tuple3(money + getSellCost(v1.value0)(q))({
                  cargo: newCargo,
                  capacity: ship.capacity,
                  crew: ship.crew,
                  hullIntegrity: ship.hullIntegrity,
                  speed: ship.speed,
                  status: ship.status,
                  type: ship.type
                })({
                  market: newMarket,
                  consumption: city.consumption,
                  port: city.port,
                  productionSchemas: city.productionSchemas
                }));
              }
              ;
              throw new Error("Failed pattern match at Model.Economy (line 132, column 7 - line 138, column 115): " + [v1.constructor.name]);
            }
            ;
            throw new Error("Failed pattern match at Model.Economy (line 129, column 3 - line 138, column 115): " + [v.constructor.name]);
          };
        };
      };
    };
  };
  var addToCargo = function(g) {
    return function(q) {
      return function(arr) {
        var v = uncons2(arr);
        if (v instanceof Nothing) {
          return [{
            goods: g,
            quantity: q
          }];
        }
        ;
        if (v instanceof Just) {
          var $76 = eq3(v.value0.head.goods)(g);
          if ($76) {
            return cons({
              quantity: v.value0.head.quantity + q,
              goods: v.value0.head.goods
            })(v.value0.tail);
          }
          ;
          return cons(v.value0.head)(addToCargo(g)(q)(v.value0.tail));
        }
        ;
        throw new Error("Failed pattern match at Model.Economy (line 88, column 3 - line 93, column 40): " + [v.constructor.name]);
      };
    };
  };
  var buyGoods = function(money) {
    return function(ship) {
      return function(city) {
        return function(g) {
          return function(q) {
            var v = findMarketItem(g)(city.market);
            if (v instanceof Nothing) {
              return new Left("Market item is not found");
            }
            ;
            if (v instanceof Just) {
              var $81 = v.value0.stock < q;
              if ($81) {
                return new Left("Not enough goods");
              }
              ;
              var $82 = q > ship.capacity - sum2(map1(function(v1) {
                return v1.quantity;
              })(ship.cargo));
              if ($82) {
                return new Left("Not enough ship capacity");
              }
              ;
              var $83 = money >= getBuyCost(v.value0)(q);
              if ($83) {
                var newItem = {
                  stock: v.value0.stock - q,
                  goods: v.value0.goods,
                  priceAsk: v.value0.priceAsk,
                  priceBid: v.value0.priceBid
                };
                var newMarket = updateMarketItemInMarket(newItem)(city.market);
                var newCargo = addToCargo(g)(q)(ship.cargo);
                return new Right(tuple3(money - getBuyCost(v.value0)(q))({
                  cargo: newCargo,
                  capacity: ship.capacity,
                  crew: ship.crew,
                  hullIntegrity: ship.hullIntegrity,
                  speed: ship.speed,
                  status: ship.status,
                  type: ship.type
                })({
                  market: newMarket,
                  consumption: city.consumption,
                  port: city.port,
                  productionSchemas: city.productionSchemas
                }));
              }
              ;
              return new Left("Not enough money");
            }
            ;
            throw new Error("Failed pattern match at Model.Economy (line 112, column 3 - line 125, column 37): " + [v.constructor.name]);
          };
        };
      };
    };
  };

  // output/Model.Commands/index.js
  var eq4 = /* @__PURE__ */ eq(eqPort);
  var show5 = /* @__PURE__ */ show(showPort);
  var notEq3 = /* @__PURE__ */ notEq(eqPort);
  var tick = function(gs) {
    return {
      ship: gs.ship,
      cities: simulateEconomyTick(gs.cities),
      money: gs.money
    };
  };
  var sell = function(g) {
    return function(q) {
      return function(gs) {
        if (gs.ship.status instanceof InPort) {
          var v = find2(function(c) {
            return eq4(c.port)(gs.ship.status.value0);
          })(gs.cities);
          if (v instanceof Nothing) {
            return new Left(new Tuple("Current port not found: " + show5(gs.ship.status.value0), gs.ship));
          }
          ;
          if (v instanceof Just) {
            var v1 = sellGoods(gs.money)(gs.ship)(v.value0)(g)(q);
            if (v1 instanceof Left) {
              return new Left(new Tuple(v1.value0, gs.ship));
            }
            ;
            if (v1 instanceof Right) {
              var newCities = cons(v1.value0.value1.value1.value0)(filter2(function(c) {
                return notEq3(c.port)(v.value0.port);
              })(gs.cities));
              return new Right({
                ship: v1.value0.value1.value0,
                cities: newCities,
                money: v1.value0.value0
              });
            }
            ;
            throw new Error("Failed pattern match at Model.Commands (line 42, column 11 - line 46, column 71): " + [v1.constructor.name]);
          }
          ;
          throw new Error("Failed pattern match at Model.Commands (line 39, column 7 - line 46, column 71): " + [v.constructor.name]);
        }
        ;
        return new Left(new Tuple("Ship is not in port", gs.ship));
      };
    };
  };
  var $$goto = function(newPort) {
    return function(gameSt) {
      if (gameSt.ship.status instanceof InPort && eq4(gameSt.ship.status.value0)(newPort)) {
        return new Left(new Tuple("Ship is already in " + show5(newPort), gameSt.ship));
      }
      ;
      return new Right({
        ship: {
          status: new InPort(newPort),
          capacity: gameSt.ship.capacity,
          cargo: gameSt.ship.cargo,
          crew: gameSt.ship.crew,
          hullIntegrity: gameSt.ship.hullIntegrity,
          speed: gameSt.ship.speed,
          type: gameSt.ship.type
        },
        cities: gameSt.cities,
        money: gameSt.money
      });
    };
  };
  var buy = function(g) {
    return function(q) {
      return function(gs) {
        if (gs.ship.status instanceof InPort) {
          var v = find2(function(c) {
            return eq4(c.port)(gs.ship.status.value0);
          })(gs.cities);
          if (v instanceof Nothing) {
            return new Left(new Tuple("Current port not found: " + show5(gs.ship.status.value0), Nothing.value));
          }
          ;
          if (v instanceof Just) {
            var v1 = buyGoods(gs.money)(gs.ship)(v.value0)(g)(q);
            if (v1 instanceof Left) {
              return new Left(new Tuple(v1.value0, new Just(v.value0)));
            }
            ;
            if (v1 instanceof Right) {
              var newCities = cons(v1.value0.value1.value1.value0)(filter2(function(c) {
                return notEq3(c.port)(v.value0.port);
              })(gs.cities));
              return new Right({
                ship: v1.value0.value1.value0,
                cities: newCities,
                money: v1.value0.value0
              });
            }
            ;
            throw new Error("Failed pattern match at Model.Commands (line 27, column 11 - line 31, column 71): " + [v1.constructor.name]);
          }
          ;
          throw new Error("Failed pattern match at Model.Commands (line 24, column 7 - line 31, column 71): " + [v.constructor.name]);
        }
        ;
        return new Left(new Tuple("Ship is not in port", Nothing.value));
      };
    };
  };

  // output/View.PrettyTable/foreign.js
  var import_table = __toESM(require_src(), 1);
  function _table(data) {
    return (0, import_table.table)(data, {
      border: {
        topBody: "-",
        topJoin: "+",
        topLeft: "+",
        topRight: "+",
        bottomBody: "-",
        bottomJoin: "+",
        bottomLeft: "+",
        bottomRight: "+",
        bodyLeft: "|",
        bodyRight: "|",
        bodyJoin: "|",
        joinBody: "-",
        joinLeft: "+",
        joinRight: "+",
        joinJoin: "+"
      },
      drawHorizontalLine: (index3, size3) => {
        return index3 === 0 || index3 === 1 || index3 === size3;
      }
    });
  }

  // output/View.PrettyPrint/index.js
  var show6 = /* @__PURE__ */ show(showNumber);
  var prettyMoney = function(m) {
    return "Money: " + (show6(m) + "$");
  };

  // output/View.PrettyTable/index.js
  var map12 = /* @__PURE__ */ map(functorArray);
  var show7 = /* @__PURE__ */ show(showGoods);
  var show12 = /* @__PURE__ */ show(showPrice);
  var show22 = /* @__PURE__ */ show(showNumber);
  var show32 = /* @__PURE__ */ show(showPort);
  var show42 = /* @__PURE__ */ show(/* @__PURE__ */ showArray(/* @__PURE__ */ showTuple(showGoods)(showNumber)));
  var show52 = /* @__PURE__ */ show(showShipType);
  var tableMarket = function(v) {
    var values2 = map12(function(i) {
      return [show7(i.goods), show12(i.priceAsk), show12(i.priceBid), show22(i.stock)];
    })(v);
    var headers = ["Goods", "Ask", "Bid", "Stock"];
    return _table(cons(headers)(values2));
  };
  var tableCity = function(city) {
    return "=== City: " + (show32(city.port) + (" ===\n" + (tableMarket(city.market) + ("Consumption: " + (show42(city.consumption) + "\n\n")))));
  };
  var tableCities = /* @__PURE__ */ foldl2(function(acc) {
    return function(city) {
      return acc + tableCity(city);
    };
  })("");
  var tableCargo = function(items) {
    var $13 = $$null(items);
    if ($13) {
      return "Empty\n";
    }
    ;
    var values2 = map12(function(i) {
      return [show7(i.goods), show22(i.quantity)];
    })(items);
    var headers = ["Goods", "Quantity"];
    return _table(cons(headers)(values2));
  };
  var tableShip = function(ship) {
    var prettyLocation = function(st) {
      if (st instanceof AtSea) {
        return "At sea";
      }
      ;
      if (st instanceof UnderRepair) {
        return "Under repair";
      }
      ;
      if (st instanceof InPort) {
        return "In port " + show32(st.value0);
      }
      ;
      throw new Error("Failed pattern match at View.PrettyTable (line 46, column 9 - line 49, column 52): " + [st.constructor.name]);
    };
    var values2 = [[show52(ship.type), prettyLocation(ship.status), show22(ship.capacity), show22(ship.crew), show22(ship.speed), show22(ship.hullIntegrity)]];
    var headers = ["Type", "Location", "Capacity", "Crew", "Speed", "Hull"];
    return "=== Ship ===\n" + (_table(cons(headers)(values2)) + ("Cargo:\n" + (tableCargo(ship.cargo) + "\n")));
  };
  var tableStatus = function(gs) {
    return prettyMoney(gs.money) + ("\n" + (tableShip(gs.ship) + ("\n" + tableCities(gs.cities))));
  };

  // output/Run/index.js
  var showTuple2 = /* @__PURE__ */ showTuple(showString);
  var showRecord2 = /* @__PURE__ */ showRecord()();
  var showRecordFieldsConsNil2 = /* @__PURE__ */ showRecordFieldsConsNil({
    reflectSymbol: function() {
      return "quantity";
    }
  })(showNumber);
  var showArray2 = /* @__PURE__ */ showArray(/* @__PURE__ */ showTuple(showGoods)(showNumber));
  var show8 = /* @__PURE__ */ show(/* @__PURE__ */ showTuple2(/* @__PURE__ */ showMaybe(/* @__PURE__ */ showRecord2(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "consumption";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "market";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "port";
    }
  })(/* @__PURE__ */ showRecordFieldsConsNil({
    reflectSymbol: function() {
      return "productionSchemas";
    }
  })(/* @__PURE__ */ showArray(/* @__PURE__ */ showRecord2(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "ingridients";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "product";
    }
  })(showRecordFieldsConsNil2)(showGoods))(showArray2)))))(showPort))(showMarket))(showArray2)))));
  var show13 = /* @__PURE__ */ show(/* @__PURE__ */ showTuple2(/* @__PURE__ */ showRecord2(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "capacity";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "cargo";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "crew";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "hullIntegrity";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "speed";
    }
  })(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "status";
    }
  })(/* @__PURE__ */ showRecordFieldsConsNil({
    reflectSymbol: function() {
      return "type";
    }
  })(showShipType))(showShipStatus))(showNumber))(showNumber))(showNumber))(/* @__PURE__ */ showArray(/* @__PURE__ */ showRecord2(/* @__PURE__ */ showRecordFieldsCons({
    reflectSymbol: function() {
      return "goods";
    }
  })(showRecordFieldsConsNil2)(showGoods)))))(showNumber))));
  var bind1 = /* @__PURE__ */ bind(bindAff);
  var discard2 = /* @__PURE__ */ discard(discardUnit);
  var discard1 = /* @__PURE__ */ discard2(bindAff);
  var liftEffect3 = /* @__PURE__ */ liftEffect(monadEffectAff);
  var show23 = /* @__PURE__ */ show(/* @__PURE__ */ showEither(showString)(showButton));
  var show33 = /* @__PURE__ */ show(showString);
  var initState = /* @__PURE__ */ function() {
    var productionSchemas2 = [{
      product: Grain.value,
      quantity: 5,
      ingridients: []
    }];
    var productionSchemas1 = [{
      product: Beer.value,
      quantity: 3,
      ingridients: [new Tuple(Grain.value, 4)]
    }];
    var ship0 = {
      type: Snaika.value,
      capacity: 100,
      crew: 5,
      speed: 0,
      hullIntegrity: 100,
      cargo: [{
        goods: Beer.value,
        quantity: 20
      }, {
        goods: Grain.value,
        quantity: 40
      }],
      status: new InPort(Lubeck.value)
    };
    var city2 = {
      port: Hamburg.value,
      market: [{
        goods: Grain.value,
        priceAsk: 90,
        priceBid: 80,
        stock: 70
      }, {
        goods: Beer.value,
        priceAsk: 150,
        priceBid: 130,
        stock: 10
      }],
      consumption: [new Tuple(Grain.value, 3)],
      productionSchemas: productionSchemas2
    };
    var city1 = {
      port: Lubeck.value,
      market: [{
        goods: Grain.value,
        priceAsk: 100,
        priceBid: 90,
        stock: 50
      }, {
        goods: Beer.value,
        priceAsk: 120,
        priceBid: 100,
        stock: 20
      }],
      consumption: [],
      productionSchemas: productionSchemas1
    };
    return {
      ship: ship0,
      cities: [city1, city2],
      money: 1e3
    };
  }();
  var handleCommand = function(ref) {
    return function(btn) {
      return function __do2() {
        var st = read(ref)();
        if (btn instanceof StatusBtn) {
          return logMessage(tableStatus(st))();
        }
        ;
        if (btn instanceof TickBtn) {
          var newSt = tick(st);
          return write(newSt)(ref)();
        }
        ;
        if (btn instanceof BuyBtn) {
          var v = buy(btn.value0.goods)(btn.value0.quantity)(st);
          if (v instanceof Left) {
            return logMessage("Error: " + show8(v.value0))();
          }
          ;
          if (v instanceof Right) {
            return write(v.value0)(ref)();
          }
          ;
          throw new Error("Failed pattern match at Run (line 34, column 7 - line 36, column 43): " + [v.constructor.name]);
        }
        ;
        if (btn instanceof SellBtn) {
          var v = sell(btn.value0.goods)(btn.value0.quantity)(st);
          if (v instanceof Left) {
            return logMessage("Error: " + show13(v.value0))();
          }
          ;
          if (v instanceof Right) {
            return write(v.value0)(ref)();
          }
          ;
          throw new Error("Failed pattern match at Run (line 38, column 7 - line 40, column 43): " + [v.constructor.name]);
        }
        ;
        if (btn instanceof GotoBtn) {
          var v = $$goto(btn.value0)(st);
          if (v instanceof Left) {
            return logMessage("Error: " + show13(v.value0))();
          }
          ;
          if (v instanceof Right) {
            return write(v.value0)(ref)();
          }
          ;
          throw new Error("Failed pattern match at Run (line 42, column 7 - line 44, column 43): " + [v.constructor.name]);
        }
        ;
        throw new Error("Failed pattern match at Run (line 27, column 3 - line 44, column 43): " + [btn.constructor.name]);
      };
    };
  };
  var gameLoop = function(refGs) {
    return bind1(waitForClick)(function(eitherBtn) {
      return discard1(liftEffect3(logMessage("PRESSED: " + show23(eitherBtn))))(function() {
        return discard1(function() {
          if (eitherBtn instanceof Right) {
            return liftEffect3(handleCommand(refGs)(eitherBtn.value0));
          }
          ;
          if (eitherBtn instanceof Left) {
            return liftEffect3(logMessage("Error Button: " + show33(eitherBtn.value0)));
          }
          ;
          throw new Error("Failed pattern match at Run (line 52, column 3 - line 54, column 71): " + [eitherBtn.constructor.name]);
        }())(function() {
          return gameLoop(refGs);
        });
      });
    });
  };
  var runGame = function __do() {
    var ref = $$new(initState)();
    logMessage("Welcome to Hanza's Wind Economy Simulator!")();
    logMessage("Use `status`, `buy grain 10` and so on.\n")();
    return launchAff_(gameLoop(ref))();
  };

  // output/Main/index.js
  var main = runGame;

  // <stdin>
  main();
})();
