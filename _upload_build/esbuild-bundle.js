'use strict';
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
var __esm = (fn, res) => function __init() {
  return fn && (res = (0, fn[__getOwnPropNames(fn)[0]])(fn = 0)), res;
};
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// node_modules/mersenne-twister/src/mersenne-twister.js
var require_mersenne_twister = __commonJS({
  "node_modules/mersenne-twister/src/mersenne-twister.js"(exports2, module2) {
    init_crypto_shim();
    var MersenneTwister2 = /* @__PURE__ */ __name(function(seed) {
      if (seed == void 0) {
        seed = (/* @__PURE__ */ new Date()).getTime();
      }
      this.N = 624;
      this.M = 397;
      this.MATRIX_A = 2567483615;
      this.UPPER_MASK = 2147483648;
      this.LOWER_MASK = 2147483647;
      this.mt = new Array(this.N);
      this.mti = this.N + 1;
      if (seed.constructor == Array) {
        this.init_by_array(seed, seed.length);
      } else {
        this.init_seed(seed);
      }
    }, "MersenneTwister");
    MersenneTwister2.prototype.init_seed = function(s) {
      this.mt[0] = s >>> 0;
      for (this.mti = 1; this.mti < this.N; this.mti++) {
        var s = this.mt[this.mti - 1] ^ this.mt[this.mti - 1] >>> 30;
        this.mt[this.mti] = (((s & 4294901760) >>> 16) * 1812433253 << 16) + (s & 65535) * 1812433253 + this.mti;
        this.mt[this.mti] >>>= 0;
      }
    };
    MersenneTwister2.prototype.init_by_array = function(init_key, key_length) {
      var i, j, k;
      this.init_seed(19650218);
      i = 1;
      j = 0;
      k = this.N > key_length ? this.N : key_length;
      for (; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1664525 << 16) + (s & 65535) * 1664525) + init_key[j] + j;
        this.mt[i] >>>= 0;
        i++;
        j++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
        if (j >= key_length)
          j = 0;
      }
      for (k = this.N - 1; k; k--) {
        var s = this.mt[i - 1] ^ this.mt[i - 1] >>> 30;
        this.mt[i] = (this.mt[i] ^ (((s & 4294901760) >>> 16) * 1566083941 << 16) + (s & 65535) * 1566083941) - i;
        this.mt[i] >>>= 0;
        i++;
        if (i >= this.N) {
          this.mt[0] = this.mt[this.N - 1];
          i = 1;
        }
      }
      this.mt[0] = 2147483648;
    };
    MersenneTwister2.prototype.random_int = function() {
      var y;
      var mag01 = new Array(0, this.MATRIX_A);
      if (this.mti >= this.N) {
        var kk;
        if (this.mti == this.N + 1)
          this.init_seed(5489);
        for (kk = 0; kk < this.N - this.M; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + this.M] ^ y >>> 1 ^ mag01[y & 1];
        }
        for (; kk < this.N - 1; kk++) {
          y = this.mt[kk] & this.UPPER_MASK | this.mt[kk + 1] & this.LOWER_MASK;
          this.mt[kk] = this.mt[kk + (this.M - this.N)] ^ y >>> 1 ^ mag01[y & 1];
        }
        y = this.mt[this.N - 1] & this.UPPER_MASK | this.mt[0] & this.LOWER_MASK;
        this.mt[this.N - 1] = this.mt[this.M - 1] ^ y >>> 1 ^ mag01[y & 1];
        this.mti = 0;
      }
      y = this.mt[this.mti++];
      y ^= y >>> 11;
      y ^= y << 7 & 2636928640;
      y ^= y << 15 & 4022730752;
      y ^= y >>> 18;
      return y >>> 0;
    };
    MersenneTwister2.prototype.random_int31 = function() {
      return this.random_int() >>> 1;
    };
    MersenneTwister2.prototype.random_incl = function() {
      return this.random_int() * (1 / 4294967295);
    };
    MersenneTwister2.prototype.random = function() {
      return this.random_int() * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_excl = function() {
      return (this.random_int() + 0.5) * (1 / 4294967296);
    };
    MersenneTwister2.prototype.random_long = function() {
      var a = this.random_int() >>> 5, b = this.random_int() >>> 6;
      return (a * 67108864 + b) * (1 / 9007199254740992);
    };
    module2.exports = MersenneTwister2;
  }
});

// node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js
function getRandomValues(abv) {
  var l = abv.length;
  while (l--) {
    abv[l] = Math.floor(randomFloat() * 256);
  }
  return abv;
}
function randomFloat() {
  return twister.random();
}
var MersenneTwister, twister, crypto;
var init_crypto_shim = __esm({
  "node_modules/@codahq/packs-sdk/dist/testing/injections/crypto_shim.js"() {
    MersenneTwister = require_mersenne_twister();
    twister = new MersenneTwister(Math.random() * Number.MAX_SAFE_INTEGER);
    __name(getRandomValues, "getRandomValues");
    __name(randomFloat, "randomFloat");
    crypto = {
      getRandomValues
    };
    if (!global.crypto?.getRandomValues) {
      global.crypto = crypto;
    }
  }
});

// node_modules/@codahq/packs-sdk/dist/types.js
var require_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.HttpStatusCode = exports2.SyncInterval = exports2.QuotaLimitType = exports2.FeatureSet = exports2.ReservedAuthenticationNames = exports2.TokenExchangeCredentialsLocation = exports2.PostSetupType = exports2.AuthenticationType = exports2.PackCategory = void 0;
    var PackCategory;
    (function(PackCategory2) {
      PackCategory2["CRM"] = "CRM";
      PackCategory2["Calendar"] = "Calendar";
      PackCategory2["Communication"] = "Communication";
      PackCategory2["DataStorage"] = "DataStorage";
      PackCategory2["Design"] = "Design";
      PackCategory2["Financial"] = "Financial";
      PackCategory2["Fun"] = "Fun";
      PackCategory2["Geo"] = "Geo";
      PackCategory2["IT"] = "IT";
      PackCategory2["Mathematics"] = "Mathematics";
      PackCategory2["Organization"] = "Organization";
      PackCategory2["Recruiting"] = "Recruiting";
      PackCategory2["Shopping"] = "Shopping";
      PackCategory2["Social"] = "Social";
      PackCategory2["Sports"] = "Sports";
      PackCategory2["Travel"] = "Travel";
      PackCategory2["Weather"] = "Weather";
    })(PackCategory || (exports2.PackCategory = PackCategory = {}));
    var AuthenticationType;
    (function(AuthenticationType2) {
      AuthenticationType2["None"] = "None";
      AuthenticationType2["HeaderBearerToken"] = "HeaderBearerToken";
      AuthenticationType2["CustomHeaderToken"] = "CustomHeaderToken";
      AuthenticationType2["MultiHeaderToken"] = "MultiHeaderToken";
      AuthenticationType2["QueryParamToken"] = "QueryParamToken";
      AuthenticationType2["MultiQueryParamToken"] = "MultiQueryParamToken";
      AuthenticationType2["OAuth2"] = "OAuth2";
      AuthenticationType2["OAuth2ClientCredentials"] = "OAuth2ClientCredentials";
      AuthenticationType2["WebBasic"] = "WebBasic";
      AuthenticationType2["Custom"] = "Custom";
      AuthenticationType2["AWSAccessKey"] = "AWSAccessKey";
      AuthenticationType2["AWSAssumeRole"] = "AWSAssumeRole";
      AuthenticationType2["CodaApiHeaderBearerToken"] = "CodaApiHeaderBearerToken";
      AuthenticationType2["GoogleDomainWideDelegation"] = "GoogleDomainWideDelegation";
      AuthenticationType2["GoogleServiceAccount"] = "GoogleServiceAccount";
      AuthenticationType2["Various"] = "Various";
    })(AuthenticationType || (exports2.AuthenticationType = AuthenticationType = {}));
    var PostSetupType;
    (function(PostSetupType2) {
      PostSetupType2["SetEndpoint"] = "SetEndPoint";
    })(PostSetupType || (exports2.PostSetupType = PostSetupType = {}));
    var TokenExchangeCredentialsLocation;
    (function(TokenExchangeCredentialsLocation2) {
      TokenExchangeCredentialsLocation2["Automatic"] = "Automatic";
      TokenExchangeCredentialsLocation2["Body"] = "Body";
      TokenExchangeCredentialsLocation2["AuthorizationHeader"] = "AuthorizationHeader";
    })(TokenExchangeCredentialsLocation || (exports2.TokenExchangeCredentialsLocation = TokenExchangeCredentialsLocation = {}));
    var ReservedAuthenticationNames;
    (function(ReservedAuthenticationNames2) {
      ReservedAuthenticationNames2["Default"] = "defaultUserAuthentication";
      ReservedAuthenticationNames2["System"] = "systemAuthentication";
    })(ReservedAuthenticationNames || (exports2.ReservedAuthenticationNames = ReservedAuthenticationNames = {}));
    var FeatureSet;
    (function(FeatureSet2) {
      FeatureSet2["Basic"] = "Basic";
      FeatureSet2["Pro"] = "Pro";
      FeatureSet2["Team"] = "Team";
      FeatureSet2["Enterprise"] = "Enterprise";
    })(FeatureSet || (exports2.FeatureSet = FeatureSet = {}));
    var QuotaLimitType;
    (function(QuotaLimitType2) {
      QuotaLimitType2["Action"] = "Action";
      QuotaLimitType2["Getter"] = "Getter";
      QuotaLimitType2["Sync"] = "Sync";
      QuotaLimitType2["Metadata"] = "Metadata";
    })(QuotaLimitType || (exports2.QuotaLimitType = QuotaLimitType = {}));
    var SyncInterval;
    (function(SyncInterval2) {
      SyncInterval2["Manual"] = "Manual";
      SyncInterval2["Daily"] = "Daily";
      SyncInterval2["Hourly"] = "Hourly";
      SyncInterval2["EveryTenMinutes"] = "EveryTenMinutes";
    })(SyncInterval || (exports2.SyncInterval = SyncInterval = {}));
    var HttpStatusCode;
    (function(HttpStatusCode2) {
      HttpStatusCode2[HttpStatusCode2["Ok"] = 200] = "Ok";
      HttpStatusCode2[HttpStatusCode2["Created"] = 201] = "Created";
      HttpStatusCode2[HttpStatusCode2["Accepted"] = 202] = "Accepted";
      HttpStatusCode2[HttpStatusCode2["NoContent"] = 204] = "NoContent";
      HttpStatusCode2[HttpStatusCode2["MovedPermanently"] = 301] = "MovedPermanently";
      HttpStatusCode2[HttpStatusCode2["RedirectFound"] = 302] = "RedirectFound";
      HttpStatusCode2[HttpStatusCode2["PermanentRedirect"] = 308] = "PermanentRedirect";
      HttpStatusCode2[HttpStatusCode2["BadRequest"] = 400] = "BadRequest";
      HttpStatusCode2[HttpStatusCode2["Unauthorized"] = 401] = "Unauthorized";
      HttpStatusCode2[HttpStatusCode2["PaymentRequired"] = 402] = "PaymentRequired";
      HttpStatusCode2[HttpStatusCode2["Forbidden"] = 403] = "Forbidden";
      HttpStatusCode2[HttpStatusCode2["NotFound"] = 404] = "NotFound";
      HttpStatusCode2[HttpStatusCode2["NotAcceptable"] = 406] = "NotAcceptable";
      HttpStatusCode2[HttpStatusCode2["Conflict"] = 409] = "Conflict";
      HttpStatusCode2[HttpStatusCode2["Gone"] = 410] = "Gone";
      HttpStatusCode2[HttpStatusCode2["PayloadTooLarge"] = 413] = "PayloadTooLarge";
      HttpStatusCode2[HttpStatusCode2["UnprocessableEntity"] = 422] = "UnprocessableEntity";
      HttpStatusCode2[HttpStatusCode2["Locked"] = 423] = "Locked";
      HttpStatusCode2[HttpStatusCode2["ClientClosedRequest"] = 499] = "ClientClosedRequest";
      HttpStatusCode2[HttpStatusCode2["NotImplemented"] = 501] = "NotImplemented";
      HttpStatusCode2[HttpStatusCode2["TooManyRequests"] = 429] = "TooManyRequests";
      HttpStatusCode2[HttpStatusCode2["InternalServer"] = 500] = "InternalServer";
      HttpStatusCode2[HttpStatusCode2["BadGateway"] = 502] = "BadGateway";
      HttpStatusCode2[HttpStatusCode2["ServiceUnavailable"] = 503] = "ServiceUnavailable";
    })(HttpStatusCode || (exports2.HttpStatusCode = HttpStatusCode = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/api_types.js
var require_api_types = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api_types.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.TableRole = exports2.OptionsType = exports2.PrecannedDateRange = exports2.InvocationSource = exports2.InvocationErrorType = exports2.PermissionSyncMode = exports2.ValidFetchMethods = exports2.NetworkConnection = exports2.ConnectionRequirement = exports2.ParameterTypeInputMap = exports2.ParameterType = exports2.fileArray = exports2.imageArray = exports2.htmlArray = exports2.dateArray = exports2.booleanArray = exports2.numberArray = exports2.stringArray = exports2.isArrayType = exports2.Type = void 0;
    var Type;
    (function(Type2) {
      Type2[Type2["string"] = 0] = "string";
      Type2[Type2["number"] = 1] = "number";
      Type2[Type2["object"] = 2] = "object";
      Type2[Type2["boolean"] = 3] = "boolean";
      Type2[Type2["date"] = 4] = "date";
      Type2[Type2["html"] = 5] = "html";
      Type2[Type2["image"] = 6] = "image";
      Type2[Type2["file"] = 7] = "file";
      Type2[Type2["markdown"] = 8] = "markdown";
    })(Type || (exports2.Type = Type = {}));
    function isArrayType(obj) {
      return obj && obj.type === "array" && typeof obj.items === "number";
    }
    __name(isArrayType, "isArrayType");
    exports2.isArrayType = isArrayType;
    exports2.stringArray = {
      type: "array",
      items: Type.string
    };
    exports2.numberArray = {
      type: "array",
      items: Type.number
    };
    exports2.booleanArray = {
      type: "array",
      items: Type.boolean
    };
    exports2.dateArray = {
      type: "array",
      items: Type.date
    };
    exports2.htmlArray = {
      type: "array",
      items: Type.html
    };
    exports2.imageArray = {
      type: "array",
      items: Type.image
    };
    exports2.fileArray = {
      type: "array",
      items: Type.file
    };
    var ParameterType2;
    (function(ParameterType3) {
      ParameterType3["String"] = "string";
      ParameterType3["Number"] = "number";
      ParameterType3["Boolean"] = "boolean";
      ParameterType3["Date"] = "date";
      ParameterType3["Html"] = "html";
      ParameterType3["Image"] = "image";
      ParameterType3["File"] = "file";
      ParameterType3["Markdown"] = "markdown";
      ParameterType3["StringArray"] = "stringArray";
      ParameterType3["SparseStringArray"] = "sparseStringArray";
      ParameterType3["NumberArray"] = "numberArray";
      ParameterType3["SparseNumberArray"] = "sparseNumberArray";
      ParameterType3["BooleanArray"] = "booleanArray";
      ParameterType3["SparseBooleanArray"] = "sparseBooleanArray";
      ParameterType3["DateArray"] = "dateArray";
      ParameterType3["SparseDateArray"] = "sparseDateArray";
      ParameterType3["HtmlArray"] = "htmlArray`";
      ParameterType3["SparseHtmlArray"] = "sparseHtmlArray";
      ParameterType3["ImageArray"] = "imageArray";
      ParameterType3["SparseImageArray"] = "sparseImageArray";
      ParameterType3["FileArray"] = "fileArray";
      ParameterType3["SparseFileArray"] = "sparseFileArray";
      ParameterType3["MarkdownArray"] = "markdownArray`";
      ParameterType3["SparseMarkdownArray"] = "sparseMarkdownArray";
    })(ParameterType2 || (exports2.ParameterType = ParameterType2 = {}));
    exports2.ParameterTypeInputMap = {
      [ParameterType2.String]: Type.string,
      [ParameterType2.Number]: Type.number,
      [ParameterType2.Boolean]: Type.boolean,
      [ParameterType2.Date]: Type.date,
      [ParameterType2.Html]: Type.html,
      [ParameterType2.Image]: Type.image,
      [ParameterType2.File]: Type.file,
      [ParameterType2.Markdown]: Type.markdown,
      [ParameterType2.StringArray]: { type: "array", items: Type.string },
      [ParameterType2.NumberArray]: { type: "array", items: Type.number },
      [ParameterType2.BooleanArray]: { type: "array", items: Type.boolean },
      [ParameterType2.DateArray]: { type: "array", items: Type.date },
      [ParameterType2.HtmlArray]: { type: "array", items: Type.html },
      [ParameterType2.ImageArray]: { type: "array", items: Type.image },
      [ParameterType2.FileArray]: { type: "array", items: Type.file },
      [ParameterType2.MarkdownArray]: { type: "array", items: Type.markdown },
      [ParameterType2.SparseStringArray]: { type: "array", items: Type.string, allowEmpty: true },
      [ParameterType2.SparseNumberArray]: { type: "array", items: Type.number, allowEmpty: true },
      [ParameterType2.SparseBooleanArray]: { type: "array", items: Type.boolean, allowEmpty: true },
      [ParameterType2.SparseDateArray]: { type: "array", items: Type.date, allowEmpty: true },
      [ParameterType2.SparseHtmlArray]: { type: "array", items: Type.html, allowEmpty: true },
      [ParameterType2.SparseImageArray]: { type: "array", items: Type.image, allowEmpty: true },
      [ParameterType2.SparseFileArray]: { type: "array", items: Type.file, allowEmpty: true },
      [ParameterType2.SparseMarkdownArray]: { type: "array", items: Type.markdown, allowEmpty: true }
    };
    var ConnectionRequirement;
    (function(ConnectionRequirement2) {
      ConnectionRequirement2["None"] = "none";
      ConnectionRequirement2["Optional"] = "optional";
      ConnectionRequirement2["Required"] = "required";
    })(ConnectionRequirement || (exports2.ConnectionRequirement = ConnectionRequirement = {}));
    var NetworkConnection;
    (function(NetworkConnection2) {
      NetworkConnection2["None"] = "none";
      NetworkConnection2["Optional"] = "optional";
      NetworkConnection2["Required"] = "required";
    })(NetworkConnection || (exports2.NetworkConnection = NetworkConnection = {}));
    exports2.ValidFetchMethods = ["GET", "PATCH", "POST", "PUT", "DELETE", "HEAD"];
    var PermissionSyncMode;
    (function(PermissionSyncMode2) {
      PermissionSyncMode2["Personal"] = "Personal";
      PermissionSyncMode2["PermissionAware"] = "PermissionAware";
    })(PermissionSyncMode || (exports2.PermissionSyncMode = PermissionSyncMode = {}));
    var InvocationErrorType;
    (function(InvocationErrorType2) {
      InvocationErrorType2["Timeout"] = "Timeout";
      InvocationErrorType2["ResponseTooLarge"] = "ResponseTooLarge";
      InvocationErrorType2["HttpStatusError"] = "HttpStatusError";
      InvocationErrorType2["RateLimitExceeded"] = "RateLimitExceeded";
      InvocationErrorType2["Unknown"] = "Unknown";
    })(InvocationErrorType || (exports2.InvocationErrorType = InvocationErrorType = {}));
    var InvocationSource;
    (function(InvocationSource2) {
      InvocationSource2["Brain"] = "Brain";
      InvocationSource2["Doc"] = "Doc";
      InvocationSource2["NativeIntegration"] = "NativeIntegration";
    })(InvocationSource || (exports2.InvocationSource = InvocationSource = {}));
    var PrecannedDateRange;
    (function(PrecannedDateRange2) {
      PrecannedDateRange2["Yesterday"] = "yesterday";
      PrecannedDateRange2["Last7Days"] = "last_7_days";
      PrecannedDateRange2["Last30Days"] = "last_30_days";
      PrecannedDateRange2["Last90Days"] = "last_90_days";
      PrecannedDateRange2["Last180Days"] = "last_180_days";
      PrecannedDateRange2["Last365Days"] = "last_365_days";
      PrecannedDateRange2["LastWeek"] = "last_week";
      PrecannedDateRange2["LastMonth"] = "last_month";
      PrecannedDateRange2["Last3Months"] = "last_3_months";
      PrecannedDateRange2["Last6Months"] = "last_6_months";
      PrecannedDateRange2["LastYear"] = "last_year";
      PrecannedDateRange2["Today"] = "today";
      PrecannedDateRange2["ThisWeek"] = "this_week";
      PrecannedDateRange2["ThisMonth"] = "this_month";
      PrecannedDateRange2["YearToDate"] = "year_to_date";
      PrecannedDateRange2["ThisYear"] = "this_year";
      PrecannedDateRange2["Last7AndNext7Days"] = "last_7_and_next_7_days";
      PrecannedDateRange2["Last30AndNext30Days"] = "last_30_and_next_30_days";
      PrecannedDateRange2["Last90AndNext90Days"] = "last_90_and_next_90_days";
      PrecannedDateRange2["Tomorrow"] = "tomorrow";
      PrecannedDateRange2["Next7Days"] = "next_7_days";
      PrecannedDateRange2["Next30Days"] = "next_30_days";
      PrecannedDateRange2["Next90Days"] = "next_90_days";
      PrecannedDateRange2["Next180Days"] = "next_180_days";
      PrecannedDateRange2["Next365Days"] = "next_365_days";
      PrecannedDateRange2["NextWeek"] = "next_week";
      PrecannedDateRange2["NextMonth"] = "next_month";
      PrecannedDateRange2["Next3Months"] = "next_3_months";
      PrecannedDateRange2["Next6Months"] = "next_6_months";
      PrecannedDateRange2["NextYear"] = "next_year";
      PrecannedDateRange2["Everything"] = "everything";
    })(PrecannedDateRange || (exports2.PrecannedDateRange = PrecannedDateRange = {}));
    var OptionsType;
    (function(OptionsType2) {
      OptionsType2["Dynamic"] = "__coda_dynamic__";
    })(OptionsType || (exports2.OptionsType = OptionsType = {}));
    var TableRole;
    (function(TableRole2) {
      TableRole2["Users"] = "users";
      TableRole2["GroupMembers"] = "groupMembers";
    })(TableRole || (exports2.TableRole = TableRole = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/ensure.js
var require_ensure = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/ensure.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.ensureNever = exports2.assertCondition = exports2.ensureExists = exports2.ensureNonEmptyString = exports2.ensureUnreachable = void 0;
    var api_1 = require_api();
    function ensureUnreachable(value, message) {
      throw new Error(message || `Unreachable code hit with value ${String(value)}`);
    }
    __name(ensureUnreachable, "ensureUnreachable");
    exports2.ensureUnreachable = ensureUnreachable;
    function ensureNonEmptyString(value, message) {
      if (typeof value !== "string" || value.length === 0) {
        throw new (getErrorConstructor(message))(message || `Expected non-empty string for ${String(value)}`);
      }
      return value;
    }
    __name(ensureNonEmptyString, "ensureNonEmptyString");
    exports2.ensureNonEmptyString = ensureNonEmptyString;
    function ensureExists(value, message) {
      if (typeof value === "undefined" || value === null) {
        throw new (getErrorConstructor(message))(message || `Expected value for ${String(value)}`);
      }
      return value;
    }
    __name(ensureExists, "ensureExists");
    exports2.ensureExists = ensureExists;
    function getErrorConstructor(message) {
      return message ? api_1.UserVisibleError : Error;
    }
    __name(getErrorConstructor, "getErrorConstructor");
    function assertCondition(condition, message) {
      if (!condition) {
        throw new (getErrorConstructor(message))(message || "Assertion failed");
      }
    }
    __name(assertCondition, "assertCondition");
    exports2.assertCondition = assertCondition;
    function ensureNever(_) {
    }
    __name(ensureNever, "ensureNever");
    exports2.ensureNever = ensureNever;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js
var require_object_utils = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/object_utils.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.isPromise = exports2.deepCopy = exports2.isNil = exports2.isDefined = exports2.deepFreeze = void 0;
    function deepFreeze(obj) {
      Object.freeze(obj);
      for (const k of Object.keys(obj)) {
        const key = k;
        const value = obj[key];
        if (value !== null && (typeof value === "object" || typeof value === "function") && !Object.isFrozen(value)) {
          deepFreeze(value);
        }
      }
      return obj;
    }
    __name(deepFreeze, "deepFreeze");
    exports2.deepFreeze = deepFreeze;
    function isDefined(obj) {
      return !isNil(obj);
    }
    __name(isDefined, "isDefined");
    exports2.isDefined = isDefined;
    function isNil(obj) {
      return typeof obj === "undefined" || obj === null;
    }
    __name(isNil, "isNil");
    exports2.isNil = isNil;
    function deepCopy(obj) {
      return JSON.parse(JSON.stringify(obj));
    }
    __name(deepCopy, "deepCopy");
    exports2.deepCopy = deepCopy;
    function isPromise(obj) {
      return obj && typeof obj === "object" && "then" in obj;
    }
    __name(isPromise, "isPromise");
    exports2.isPromise = isPromise;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/migration.js
var require_migration = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/migration.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.postSetupMetadataHelper = exports2.setEndpointDefHelper = exports2.setEndpointHelper = exports2.paramDefHelper = exports2.objectSchemaHelper = void 0;
    var ensure_1 = require_ensure();
    var ensure_2 = require_ensure();
    function objectSchemaHelper(schema) {
      return new ObjectSchemaHelper(schema);
    }
    __name(objectSchemaHelper, "objectSchemaHelper");
    exports2.objectSchemaHelper = objectSchemaHelper;
    var _ObjectSchemaHelper = class _ObjectSchemaHelper {
      constructor(schema) {
        this._schema = schema;
        this._checkAgainstAllProperties(schema);
      }
      // This method doesn't do anything, but it gives developers a chance to double-check if they've forgotten
      // to update a client of ObjectSchemaHelper when they add a new property to ObjectSchemaDefinition.
      // For example, coda.makeReferenceSchemaFromObjectSchema() depends on ObjectSchemaHelper so if you
      // add a new schema option related to property options you would likely need to add it to ObjectSchemaHelper
      // and propagate it through coda.makeReferenceSchemaFromObjectSchema() also.
      _checkAgainstAllProperties(schema) {
        const {
          // Properties needed by ObjectSchemaHelper clients.
          id,
          idProperty,
          primary,
          displayProperty,
          featuredProperties,
          featured,
          identity,
          options,
          properties,
          type,
          attribution,
          codaType,
          requireForUpdates,
          // Properties not needed by ObjectSchemaHelper clients.
          includeUnknownProperties,
          titleProperty,
          linkProperty,
          subtitleProperties,
          snippetProperty,
          imageProperty,
          description,
          createdAtProperty,
          createdByProperty,
          modifiedAtProperty,
          modifiedByProperty,
          userEmailProperty,
          userIdProperty,
          groupIdProperty,
          memberGroupIdProperty,
          bodyTextProperty,
          popularityRankProperty,
          parentIdProperty,
          index,
          ...rest
        } = schema;
        (0, ensure_2.ensureNever)();
      }
      get id() {
        var _a;
        return (_a = this._schema.idProperty) !== null && _a !== void 0 ? _a : this._schema.id;
      }
      get primary() {
        var _a;
        return (_a = this._schema.displayProperty) !== null && _a !== void 0 ? _a : this._schema.primary;
      }
      get featured() {
        var _a;
        return (_a = this._schema.featuredProperties) !== null && _a !== void 0 ? _a : this._schema.featured;
      }
      get identity() {
        return this._schema.identity;
      }
      get options() {
        return this._schema.options;
      }
      get properties() {
        return this._schema.properties;
      }
      get type() {
        return this._schema.type;
      }
      get attribution() {
        var _a, _b;
        return (_a = this._schema.attribution) !== null && _a !== void 0 ? _a : (_b = this._schema.identity) === null || _b === void 0 ? void 0 : _b.attribution;
      }
      get codaType() {
        return this._schema.codaType;
      }
      get requireForUpdates() {
        return this._schema.requireForUpdates;
      }
    };
    __name(_ObjectSchemaHelper, "ObjectSchemaHelper");
    var ObjectSchemaHelper = _ObjectSchemaHelper;
    function paramDefHelper(def) {
      return new ParamDefHelper(def);
    }
    __name(paramDefHelper, "paramDefHelper");
    exports2.paramDefHelper = paramDefHelper;
    var _ParamDefHelper = class _ParamDefHelper {
      constructor(def) {
        this._def = def;
      }
      get defaultValue() {
        var _a;
        return (_a = this._def.suggestedValue) !== null && _a !== void 0 ? _a : this._def.defaultValue;
      }
    };
    __name(_ParamDefHelper, "ParamDefHelper");
    var ParamDefHelper = _ParamDefHelper;
    function setEndpointHelper(step) {
      return new SetEndpointHelper(step);
    }
    __name(setEndpointHelper, "setEndpointHelper");
    exports2.setEndpointHelper = setEndpointHelper;
    var _SetEndpointHelper = class _SetEndpointHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointHelper, "SetEndpointHelper");
    var SetEndpointHelper = _SetEndpointHelper;
    function setEndpointDefHelper(step) {
      return new SetEndpointDefHelper(step);
    }
    __name(setEndpointDefHelper, "setEndpointDefHelper");
    exports2.setEndpointDefHelper = setEndpointDefHelper;
    var _SetEndpointDefHelper = class _SetEndpointDefHelper {
      constructor(step) {
        this._step = step;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._step.getOptions) !== null && _a !== void 0 ? _a : this._step.getOptionsFormula);
      }
    };
    __name(_SetEndpointDefHelper, "SetEndpointDefHelper");
    var SetEndpointDefHelper = _SetEndpointDefHelper;
    function postSetupMetadataHelper(metadata) {
      return new PostSetupMetadataHelper(metadata);
    }
    __name(postSetupMetadataHelper, "postSetupMetadataHelper");
    exports2.postSetupMetadataHelper = postSetupMetadataHelper;
    var _PostSetupMetadataHelper = class _PostSetupMetadataHelper {
      constructor(metadata) {
        this._metadata = metadata;
      }
      get getOptions() {
        var _a;
        return (0, ensure_1.ensureExists)((_a = this._metadata.getOptions) !== null && _a !== void 0 ? _a : this._metadata.getOptionsFormula);
      }
    };
    __name(_PostSetupMetadataHelper, "PostSetupMetadataHelper");
    var PostSetupMetadataHelper = _PostSetupMetadataHelper;
  }
});

// node_modules/pascalcase/index.js
var require_pascalcase = __commonJS({
  "node_modules/pascalcase/index.js"(exports2, module2) {
    init_crypto_shim();
    var titlecase = /* @__PURE__ */ __name((input) => input[0].toLocaleUpperCase() + input.slice(1), "titlecase");
    module2.exports = (value) => {
      if (value === null || value === void 0)
        return "";
      if (typeof value.toString !== "function")
        return "";
      let input = value.toString().trim();
      if (input === "")
        return "";
      if (input.length === 1)
        return input.toLocaleUpperCase();
      let match = input.match(/[a-zA-Z0-9]+/g);
      if (match) {
        return match.map((m) => titlecase(m)).join("");
      }
      return input;
    };
  }
});

// node_modules/@codahq/packs-sdk/dist/schema.js
var require_schema = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = exports2.withIdentity = exports2.makeReferenceSchemaFromObjectSchema = exports2.normalizeObjectSchema = exports2.normalizeSchema = exports2.normalizePropertyValuePathIntoSchemaPath = exports2.normalizeSchemaKeyPath = exports2.normalizeSchemaKey = exports2.makeObjectSchema = exports2.makeSchema = exports2.generateSchema = exports2.maybeUnwrapArraySchema = exports2.maybeSchemaOptionsValue = exports2.unwrappedSchemaSupportsOptions = exports2.isArray = exports2.isObject = exports2.makeAttributionNode = exports2.AttributionNodeType = exports2.PermissionType = exports2.PrincipalType = exports2.IndexingStrategy = exports2.PropertyLabelValueTemplate = exports2.SimpleStringHintValueTypes = exports2.DurationUnit = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.ImageOutline = exports2.LinkDisplayType = exports2.EmailDisplayType = exports2.ScaleIconSet = exports2.CurrencyFormat = exports2.AutocompleteHintValueTypes = exports2.ObjectHintValueTypes = exports2.BooleanHintValueTypes = exports2.NumberHintValueTypes = exports2.StringHintValueTypes = exports2.ValueHintType = exports2.ValueType = void 0;
    var ensure_1 = require_ensure();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var ensure_3 = require_ensure();
    var ensure_4 = require_ensure();
    var ensure_5 = require_ensure();
    var migration_1 = require_migration();
    var pascalcase_1 = __importDefault(require_pascalcase());
    var ValueType3;
    (function(ValueType4) {
      ValueType4["Boolean"] = "boolean";
      ValueType4["Number"] = "number";
      ValueType4["String"] = "string";
      ValueType4["Array"] = "array";
      ValueType4["Object"] = "object";
    })(ValueType3 || (exports2.ValueType = ValueType3 = {}));
    var ValueHintType;
    (function(ValueHintType2) {
      ValueHintType2["Date"] = "date";
      ValueHintType2["Time"] = "time";
      ValueHintType2["DateTime"] = "datetime";
      ValueHintType2["Duration"] = "duration";
      ValueHintType2["Email"] = "email";
      ValueHintType2["Person"] = "person";
      ValueHintType2["Percent"] = "percent";
      ValueHintType2["Currency"] = "currency";
      ValueHintType2["ImageReference"] = "image";
      ValueHintType2["ImageAttachment"] = "imageAttachment";
      ValueHintType2["Url"] = "url";
      ValueHintType2["Markdown"] = "markdown";
      ValueHintType2["Html"] = "html";
      ValueHintType2["Embed"] = "embed";
      ValueHintType2["Reference"] = "reference";
      ValueHintType2["Attachment"] = "attachment";
      ValueHintType2["Slider"] = "slider";
      ValueHintType2["Scale"] = "scale";
      ValueHintType2["ProgressBar"] = "progressBar";
      ValueHintType2["Toggle"] = "toggle";
      ValueHintType2["CodaInternalRichText"] = "codaInternalRichText";
      ValueHintType2["SelectList"] = "selectList";
    })(ValueHintType || (exports2.ValueHintType = ValueHintType = {}));
    exports2.StringHintValueTypes = [
      ValueHintType.Attachment,
      ValueHintType.Date,
      ValueHintType.Time,
      ValueHintType.DateTime,
      ValueHintType.Duration,
      ValueHintType.Email,
      ValueHintType.Embed,
      ValueHintType.Html,
      ValueHintType.ImageReference,
      ValueHintType.ImageAttachment,
      ValueHintType.Markdown,
      ValueHintType.Url,
      ValueHintType.CodaInternalRichText,
      ValueHintType.SelectList
    ];
    exports2.NumberHintValueTypes = [
      ValueHintType.Date,
      ValueHintType.Time,
      ValueHintType.DateTime,
      ValueHintType.Duration,
      ValueHintType.Percent,
      ValueHintType.Currency,
      ValueHintType.Slider,
      ValueHintType.ProgressBar,
      ValueHintType.Scale
    ];
    exports2.BooleanHintValueTypes = [ValueHintType.Toggle];
    exports2.ObjectHintValueTypes = [ValueHintType.Person, ValueHintType.Reference, ValueHintType.SelectList];
    exports2.AutocompleteHintValueTypes = [ValueHintType.SelectList, ValueHintType.Reference];
    var CurrencyFormat;
    (function(CurrencyFormat2) {
      CurrencyFormat2["Currency"] = "currency";
      CurrencyFormat2["Accounting"] = "accounting";
      CurrencyFormat2["Financial"] = "financial";
    })(CurrencyFormat || (exports2.CurrencyFormat = CurrencyFormat = {}));
    var ScaleIconSet;
    (function(ScaleIconSet2) {
      ScaleIconSet2["Star"] = "star";
      ScaleIconSet2["Circle"] = "circle";
      ScaleIconSet2["Fire"] = "fire";
      ScaleIconSet2["Bug"] = "bug";
      ScaleIconSet2["Diamond"] = "diamond";
      ScaleIconSet2["Bell"] = "bell";
      ScaleIconSet2["ThumbsUp"] = "thumbsup";
      ScaleIconSet2["Heart"] = "heart";
      ScaleIconSet2["Chili"] = "chili";
      ScaleIconSet2["Smiley"] = "smiley";
      ScaleIconSet2["Lightning"] = "lightning";
      ScaleIconSet2["Currency"] = "currency";
      ScaleIconSet2["Coffee"] = "coffee";
      ScaleIconSet2["Person"] = "person";
      ScaleIconSet2["Battery"] = "battery";
      ScaleIconSet2["Cocktail"] = "cocktail";
      ScaleIconSet2["Cloud"] = "cloud";
      ScaleIconSet2["Sun"] = "sun";
      ScaleIconSet2["Checkmark"] = "checkmark";
      ScaleIconSet2["LightBulb"] = "lightbulb";
    })(ScaleIconSet || (exports2.ScaleIconSet = ScaleIconSet = {}));
    var EmailDisplayType;
    (function(EmailDisplayType2) {
      EmailDisplayType2["IconAndEmail"] = "iconAndEmail";
      EmailDisplayType2["IconOnly"] = "iconOnly";
      EmailDisplayType2["EmailOnly"] = "emailOnly";
    })(EmailDisplayType || (exports2.EmailDisplayType = EmailDisplayType = {}));
    var LinkDisplayType;
    (function(LinkDisplayType2) {
      LinkDisplayType2["IconOnly"] = "iconOnly";
      LinkDisplayType2["Url"] = "url";
      LinkDisplayType2["Title"] = "title";
      LinkDisplayType2["Card"] = "card";
      LinkDisplayType2["Embed"] = "embed";
    })(LinkDisplayType || (exports2.LinkDisplayType = LinkDisplayType = {}));
    var ImageOutline;
    (function(ImageOutline2) {
      ImageOutline2["Disabled"] = "disabled";
      ImageOutline2["Solid"] = "solid";
    })(ImageOutline || (exports2.ImageOutline = ImageOutline = {}));
    var ImageCornerStyle;
    (function(ImageCornerStyle2) {
      ImageCornerStyle2["Rounded"] = "rounded";
      ImageCornerStyle2["Square"] = "square";
    })(ImageCornerStyle || (exports2.ImageCornerStyle = ImageCornerStyle = {}));
    var ImageShapeStyle;
    (function(ImageShapeStyle2) {
      ImageShapeStyle2["Auto"] = "auto";
      ImageShapeStyle2["Circle"] = "circle";
    })(ImageShapeStyle || (exports2.ImageShapeStyle = ImageShapeStyle = {}));
    var DurationUnit;
    (function(DurationUnit2) {
      DurationUnit2["Days"] = "days";
      DurationUnit2["Hours"] = "hours";
      DurationUnit2["Minutes"] = "minutes";
      DurationUnit2["Seconds"] = "seconds";
    })(DurationUnit || (exports2.DurationUnit = DurationUnit = {}));
    exports2.SimpleStringHintValueTypes = [
      ValueHintType.Attachment,
      ValueHintType.Html,
      ValueHintType.Markdown,
      ValueHintType.Url,
      ValueHintType.Email,
      ValueHintType.CodaInternalRichText
    ];
    exports2.PropertyLabelValueTemplate = "{VALUE}";
    var IndexingStrategy;
    (function(IndexingStrategy2) {
      IndexingStrategy2["Standard"] = "standard";
      IndexingStrategy2["Raw"] = "raw";
    })(IndexingStrategy || (exports2.IndexingStrategy = IndexingStrategy = {}));
    var PrincipalType;
    (function(PrincipalType2) {
      PrincipalType2["User"] = "user";
      PrincipalType2["Group"] = "group";
      PrincipalType2["Anyone"] = "anyone";
      PrincipalType2["AllUsers"] = "allUsers";
      PrincipalType2["Domain"] = "domain";
    })(PrincipalType || (exports2.PrincipalType = PrincipalType = {}));
    var PermissionType;
    (function(PermissionType2) {
      PermissionType2["Delegated"] = "delegated";
      PermissionType2["Direct"] = "direct";
    })(PermissionType || (exports2.PermissionType = PermissionType = {}));
    var AttributionNodeType;
    (function(AttributionNodeType2) {
      AttributionNodeType2[AttributionNodeType2["Text"] = 1] = "Text";
      AttributionNodeType2[AttributionNodeType2["Link"] = 2] = "Link";
      AttributionNodeType2[AttributionNodeType2["Image"] = 3] = "Image";
    })(AttributionNodeType || (exports2.AttributionNodeType = AttributionNodeType = {}));
    function makeAttributionNode(node) {
      return node;
    }
    __name(makeAttributionNode, "makeAttributionNode");
    exports2.makeAttributionNode = makeAttributionNode;
    function isObject(val) {
      return Boolean(val && val.type === ValueType3.Object);
    }
    __name(isObject, "isObject");
    exports2.isObject = isObject;
    function isArray(val) {
      return Boolean(val && val.type === ValueType3.Array);
    }
    __name(isArray, "isArray");
    exports2.isArray = isArray;
    function unwrappedSchemaSupportsOptions(schema) {
      return Boolean(schema === null || schema === void 0 ? void 0 : schema.codaType) && [ValueHintType.SelectList, ValueHintType.Reference].includes(schema.codaType);
    }
    __name(unwrappedSchemaSupportsOptions, "unwrappedSchemaSupportsOptions");
    exports2.unwrappedSchemaSupportsOptions = unwrappedSchemaSupportsOptions;
    function maybeSchemaOptionsValue(schema) {
      const unwrappedSchema = maybeUnwrapArraySchema(schema);
      if (unwrappedSchemaSupportsOptions(unwrappedSchema)) {
        return unwrappedSchema.options;
      }
    }
    __name(maybeSchemaOptionsValue, "maybeSchemaOptionsValue");
    exports2.maybeSchemaOptionsValue = maybeSchemaOptionsValue;
    function maybeUnwrapArraySchema(val) {
      if (!isArray(val)) {
        return val;
      }
      if (!isArray(val.items)) {
        return val.items;
      }
    }
    __name(maybeUnwrapArraySchema, "maybeUnwrapArraySchema");
    exports2.maybeUnwrapArraySchema = maybeUnwrapArraySchema;
    function generateSchema(obj) {
      if (Array.isArray(obj)) {
        if (obj.length === 0) {
          throw new Error("Must have representative value.");
        }
        return { type: ValueType3.Array, items: generateSchema(obj[0]) };
      }
      if (typeof obj === "object") {
        const properties = {};
        if (obj === null) {
          return { type: ValueType3.String };
        }
        for (const key in obj) {
          if (obj.hasOwnProperty(key)) {
            properties[key] = generateSchema(obj[key]);
          }
        }
        return { type: ValueType3.Object, properties };
      } else if (typeof obj === "string") {
        return { type: ValueType3.String };
      } else if (typeof obj === "boolean") {
        return { type: ValueType3.Boolean };
      } else if (typeof obj === "number") {
        return { type: ValueType3.Number };
      }
      return (0, ensure_5.ensureUnreachable)(obj);
    }
    __name(generateSchema, "generateSchema");
    exports2.generateSchema = generateSchema;
    function makeSchema(schema) {
      return schema;
    }
    __name(makeSchema, "makeSchema");
    exports2.makeSchema = makeSchema;
    function makeObjectSchema3(schemaDef) {
      const schema = { ...schemaDef, type: ValueType3.Object };
      for (const key of Object.keys(schema.properties)) {
        if (key !== "type") {
          const typedKey = key;
          const schemaForOptions = maybeUnwrapArraySchema(schema.properties[key]);
          const optionsValue = schemaForOptions === null || schemaForOptions === void 0 ? void 0 : schemaForOptions.options;
          const optionsFunction = typeof optionsValue === "function" ? optionsValue : void 0;
          schema.properties[typedKey] = (0, object_utils_1.deepCopy)(schema.properties[key]);
          if (optionsFunction) {
            const schemaCopyForOptions = maybeUnwrapArraySchema(schema.properties[typedKey]);
            (0, ensure_2.ensureExists)(schemaCopyForOptions, "deepCopy() broke maybeUnwrapArraySchema?...");
            schemaCopyForOptions.options = optionsFunction;
          }
        }
      }
      validateObjectSchema(schema);
      return schema;
    }
    __name(makeObjectSchema3, "makeObjectSchema");
    exports2.makeObjectSchema = makeObjectSchema3;
    function validateObjectSchema(schema) {
      if (schema.codaType === ValueHintType.Reference) {
        const { id, identity, primary } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkRequiredFieldInObjectSchema(identity, "identity", schema.codaType);
        checkRequiredFieldInObjectSchema(primary, "displayProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(primary), schema, "displayProperty");
      }
      if (schema.codaType === ValueHintType.Person) {
        const { id } = (0, migration_1.objectSchemaHelper)(schema);
        checkRequiredFieldInObjectSchema(id, "idProperty", schema.codaType);
        checkSchemaPropertyIsRequired((0, ensure_2.ensureExists)(id), schema, "idProperty");
      }
      for (const [_propertyKey, propertySchema] of Object.entries(schema.properties)) {
        if (propertySchema.type === ValueType3.Object) {
          validateObjectSchema(propertySchema);
        }
      }
    }
    __name(validateObjectSchema, "validateObjectSchema");
    function checkRequiredFieldInObjectSchema(field, fieldName, codaType) {
      (0, ensure_2.ensureExists)(field, `Objects with codaType "${codaType}" require a "${fieldName}" property in the schema definition.`);
    }
    __name(checkRequiredFieldInObjectSchema, "checkRequiredFieldInObjectSchema");
    function checkSchemaPropertyIsRequired(field, schema, referencedByPropertyName) {
      const { properties, codaType } = schema;
      (0, ensure_1.assertCondition)(properties[field], `${referencedByPropertyName} set to undefined field "${field}"`);
      (0, ensure_1.assertCondition)(properties[field].required, `Field "${field}" must be marked as required in schema with codaType "${codaType}".`);
    }
    __name(checkSchemaPropertyIsRequired, "checkSchemaPropertyIsRequired");
    function normalizeSchemaKey(key) {
      return (0, pascalcase_1.default)(key).replace(/:/g, "_");
    }
    __name(normalizeSchemaKey, "normalizeSchemaKey");
    exports2.normalizeSchemaKey = normalizeSchemaKey;
    function normalizeSchemaKeyPath(key, normalizedProperties) {
      if (normalizedProperties.hasOwnProperty(normalizeSchemaKey(key))) {
        return normalizeSchemaKey(key);
      }
      return key.split(".").map((val) => {
        let partToNormalize = val;
        let partToIgnoreNormalization = "";
        if (val.includes("[")) {
          partToNormalize = val.substring(0, val.indexOf("["));
          partToIgnoreNormalization = val.substring(val.indexOf("["));
        }
        return normalizeSchemaKey(partToNormalize) + partToIgnoreNormalization;
      }).join(".");
    }
    __name(normalizeSchemaKeyPath, "normalizeSchemaKeyPath");
    exports2.normalizeSchemaKeyPath = normalizeSchemaKeyPath;
    function normalizeSchemaPropertyIdentifier(key, normalizedProperties) {
      if (typeof key === "string") {
        return normalizeSchemaKeyPath(key, normalizedProperties);
      }
      const { label, property: value, placeholder, ...rest } = key;
      (0, ensure_3.ensureNever)();
      return {
        property: normalizeSchemaKeyPath(value, normalizedProperties),
        label,
        placeholder
      };
    }
    __name(normalizeSchemaPropertyIdentifier, "normalizeSchemaPropertyIdentifier");
    function normalizeIndexProperty(value, normalizedProperties) {
      if (typeof value === "object" && "strategy" in value) {
        const { property, strategy, ...rest } = value;
        (0, ensure_3.ensureNever)();
        return {
          property: normalizeSchemaPropertyIdentifier(property, normalizedProperties),
          strategy
        };
      }
      return normalizeSchemaPropertyIdentifier(value, normalizedProperties);
    }
    __name(normalizeIndexProperty, "normalizeIndexProperty");
    function normalizeIndexDefinition(index, normalizedProperties) {
      const { properties, contextProperties, popularityRankProperty, ...rest } = index;
      (0, ensure_3.ensureNever)();
      return {
        properties: properties.map((prop) => normalizeIndexProperty(prop, normalizedProperties)),
        contextProperties: contextProperties ? contextProperties.map((prop) => normalizeSchemaPropertyIdentifier(prop, normalizedProperties)) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0
      };
    }
    __name(normalizeIndexDefinition, "normalizeIndexDefinition");
    function normalizePropertyValuePathIntoSchemaPath(propertyValue) {
      const normalizedValue = propertyValue.split(".").map((val) => {
        return val.replace(/\[(.*?)\]/, ".items");
      }).join(".properties.");
      return normalizedValue;
    }
    __name(normalizePropertyValuePathIntoSchemaPath, "normalizePropertyValuePathIntoSchemaPath");
    exports2.normalizePropertyValuePathIntoSchemaPath = normalizePropertyValuePathIntoSchemaPath;
    function normalizeSchema(schema) {
      if (isArray(schema)) {
        return {
          ...schema,
          type: ValueType3.Array,
          items: normalizeSchema(schema.items)
        };
      } else if (isObject(schema)) {
        return normalizeObjectSchema(schema);
      }
      return { ...schema };
    }
    __name(normalizeSchema, "normalizeSchema");
    exports2.normalizeSchema = normalizeSchema;
    function normalizeObjectSchema(schema) {
      const normalizedProperties = {};
      const {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty,
        featured,
        featuredProperties,
        id,
        identity,
        idProperty,
        parentIdProperty,
        imageProperty,
        includeUnknownProperties,
        linkProperty,
        primary,
        properties,
        snippetProperty,
        subtitleProperties,
        titleProperty,
        type,
        // eslint-disable-next-line @typescript-eslint/naming-convention
        __packId,
        createdAtProperty,
        createdByProperty,
        modifiedAtProperty,
        modifiedByProperty,
        userEmailProperty,
        userIdProperty,
        groupIdProperty,
        memberGroupIdProperty,
        bodyTextProperty,
        popularityRankProperty,
        index,
        ...rest
      } = schema;
      (0, ensure_3.ensureNever)();
      for (const key of Object.keys(properties)) {
        const normalizedKey = normalizeSchemaKey(key);
        const property = properties[key];
        const { displayName, fixedId, fromKey, mutable, originalKey, required } = property;
        if (originalKey) {
          throw new Error("Original key is only for internal use.");
        }
        const normalizedPropertyAttrs = {
          displayName,
          fixedId,
          fromKey: fromKey || (normalizedKey !== key ? key : void 0),
          mutable,
          originalKey: key,
          required
        };
        normalizedProperties[normalizedKey] = Object.assign(normalizeSchema(property), normalizedPropertyAttrs);
      }
      return {
        attribution,
        options,
        requireForUpdates,
        codaType,
        description,
        displayProperty: displayProperty ? normalizeSchemaKey(displayProperty) : void 0,
        featured: featured ? featured.map(normalizeSchemaKey) : void 0,
        featuredProperties: featuredProperties ? featuredProperties.map(normalizeSchemaKey) : void 0,
        id: id ? normalizeSchemaKey(id) : void 0,
        identity,
        idProperty: idProperty ? normalizeSchemaKey(idProperty) : void 0,
        parentIdProperty: parentIdProperty ? normalizeSchemaKey(parentIdProperty) : void 0,
        imageProperty: imageProperty ? normalizeSchemaPropertyIdentifier(imageProperty, normalizedProperties) : void 0,
        includeUnknownProperties,
        linkProperty: linkProperty ? normalizeSchemaPropertyIdentifier(linkProperty, normalizedProperties) : void 0,
        primary: primary ? normalizeSchemaKey(primary) : void 0,
        properties: normalizedProperties,
        snippetProperty: snippetProperty ? normalizeSchemaPropertyIdentifier(snippetProperty, normalizedProperties) : void 0,
        subtitleProperties: subtitleProperties ? subtitleProperties.map((subProp) => normalizeSchemaPropertyIdentifier(subProp, normalizedProperties)) : void 0,
        titleProperty: titleProperty ? normalizeSchemaPropertyIdentifier(titleProperty, normalizedProperties) : void 0,
        createdAtProperty: createdAtProperty ? normalizeSchemaPropertyIdentifier(createdAtProperty, normalizedProperties) : void 0,
        createdByProperty: createdByProperty ? normalizeSchemaPropertyIdentifier(createdByProperty, normalizedProperties) : void 0,
        modifiedAtProperty: modifiedAtProperty ? normalizeSchemaPropertyIdentifier(modifiedAtProperty, normalizedProperties) : void 0,
        modifiedByProperty: modifiedByProperty ? normalizeSchemaPropertyIdentifier(modifiedByProperty, normalizedProperties) : void 0,
        userEmailProperty: userEmailProperty ? normalizeSchemaPropertyIdentifier(userEmailProperty, normalizedProperties) : void 0,
        userIdProperty: userIdProperty ? normalizeSchemaPropertyIdentifier(userIdProperty, normalizedProperties) : void 0,
        groupIdProperty: groupIdProperty ? normalizeSchemaPropertyIdentifier(groupIdProperty, normalizedProperties) : void 0,
        memberGroupIdProperty: memberGroupIdProperty ? normalizeSchemaPropertyIdentifier(memberGroupIdProperty, normalizedProperties) : void 0,
        bodyTextProperty: bodyTextProperty ? normalizeSchemaPropertyIdentifier(bodyTextProperty, normalizedProperties) : void 0,
        popularityRankProperty: popularityRankProperty ? normalizeSchemaPropertyIdentifier(popularityRankProperty, normalizedProperties) : void 0,
        index: index ? normalizeIndexDefinition(index, normalizedProperties) : void 0,
        type: ValueType3.Object
      };
    }
    __name(normalizeObjectSchema, "normalizeObjectSchema");
    exports2.normalizeObjectSchema = normalizeObjectSchema;
    function makeReferenceSchemaFromObjectSchema(schema, identityName) {
      const { type, id, primary, identity, properties, options, requireForUpdates } = (0, migration_1.objectSchemaHelper)(schema);
      const { mutable } = schema;
      (0, ensure_2.ensureExists)(identity || identityName, "Source schema must have an identity field, or you must provide an identity name for the reference.");
      const validId = (0, ensure_2.ensureExists)(id);
      const referenceProperties = { [validId]: properties[validId] };
      if (primary && primary !== id) {
        (0, ensure_2.ensureExists)(properties[primary], `Display property "${primary}" must refer to a valid property schema.`);
        referenceProperties[primary] = properties[primary];
      }
      const referenceSchema = {
        codaType: ValueHintType.Reference,
        displayProperty: primary,
        identity: identity || { name: (0, ensure_2.ensureExists)(identityName) },
        idProperty: id,
        mutable,
        options,
        properties: referenceProperties,
        type,
        requireForUpdates
      };
      return makeObjectSchema3(referenceSchema);
    }
    __name(makeReferenceSchemaFromObjectSchema, "makeReferenceSchemaFromObjectSchema");
    exports2.makeReferenceSchemaFromObjectSchema = makeReferenceSchemaFromObjectSchema;
    function withIdentity(schema, identityName) {
      return makeObjectSchema3({
        ...(0, object_utils_1.deepCopy)(schema),
        identity: { name: (0, ensure_4.ensureNonEmptyString)(identityName) }
      });
    }
    __name(withIdentity, "withIdentity");
    exports2.withIdentity = withIdentity;
    function throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema, parentKey) {
      if (!dynamicSchema) {
        return;
      }
      if (Array.isArray(dynamicSchema)) {
        dynamicSchema.forEach((item) => throwOnDynamicSchemaWithJsOptionsFunction(item));
        return;
      }
      if (typeof dynamicSchema === "object") {
        for (const key of Object.keys(dynamicSchema)) {
          throwOnDynamicSchemaWithJsOptionsFunction(dynamicSchema[key], key);
        }
      }
      if (typeof dynamicSchema === "function" && parentKey === "options") {
        throw new Error('Sync tables with dynamic schemas must use "options: OptionsType.Dynamic" instead of "options: () => {...}');
      }
    }
    __name(throwOnDynamicSchemaWithJsOptionsFunction, "throwOnDynamicSchemaWithJsOptionsFunction");
    exports2.throwOnDynamicSchemaWithJsOptionsFunction = throwOnDynamicSchemaWithJsOptionsFunction;
  }
});

// node_modules/clone/clone.js
var require_clone = __commonJS({
  "node_modules/clone/clone.js"(exports2, module2) {
    init_crypto_shim();
    var clone = function() {
      "use strict";
      function _instanceof(obj, type) {
        return type != null && obj instanceof type;
      }
      __name(_instanceof, "_instanceof");
      var nativeMap;
      try {
        nativeMap = Map;
      } catch (_) {
        nativeMap = /* @__PURE__ */ __name(function() {
        }, "nativeMap");
      }
      var nativeSet;
      try {
        nativeSet = Set;
      } catch (_) {
        nativeSet = /* @__PURE__ */ __name(function() {
        }, "nativeSet");
      }
      var nativePromise;
      try {
        nativePromise = Promise;
      } catch (_) {
        nativePromise = /* @__PURE__ */ __name(function() {
        }, "nativePromise");
      }
      function clone2(parent, circular, depth, prototype, includeNonEnumerable) {
        if (typeof circular === "object") {
          depth = circular.depth;
          prototype = circular.prototype;
          includeNonEnumerable = circular.includeNonEnumerable;
          circular = circular.circular;
        }
        var allParents = [];
        var allChildren = [];
        var useBuffer = typeof Buffer != "undefined";
        if (typeof circular == "undefined")
          circular = true;
        if (typeof depth == "undefined")
          depth = Infinity;
        function _clone(parent2, depth2) {
          if (parent2 === null)
            return null;
          if (depth2 === 0)
            return parent2;
          var child;
          var proto;
          if (typeof parent2 != "object") {
            return parent2;
          }
          if (_instanceof(parent2, nativeMap)) {
            child = new nativeMap();
          } else if (_instanceof(parent2, nativeSet)) {
            child = new nativeSet();
          } else if (_instanceof(parent2, nativePromise)) {
            child = new nativePromise(function(resolve, reject) {
              parent2.then(function(value) {
                resolve(_clone(value, depth2 - 1));
              }, function(err) {
                reject(_clone(err, depth2 - 1));
              });
            });
          } else if (clone2.__isArray(parent2)) {
            child = [];
          } else if (clone2.__isRegExp(parent2)) {
            child = new RegExp(parent2.source, __getRegExpFlags(parent2));
            if (parent2.lastIndex)
              child.lastIndex = parent2.lastIndex;
          } else if (clone2.__isDate(parent2)) {
            child = new Date(parent2.getTime());
          } else if (useBuffer && Buffer.isBuffer(parent2)) {
            if (Buffer.allocUnsafe) {
              child = Buffer.allocUnsafe(parent2.length);
            } else {
              child = new Buffer(parent2.length);
            }
            parent2.copy(child);
            return child;
          } else if (_instanceof(parent2, Error)) {
            child = Object.create(parent2);
          } else {
            if (typeof prototype == "undefined") {
              proto = Object.getPrototypeOf(parent2);
              child = Object.create(proto);
            } else {
              child = Object.create(prototype);
              proto = prototype;
            }
          }
          if (circular) {
            var index = allParents.indexOf(parent2);
            if (index != -1) {
              return allChildren[index];
            }
            allParents.push(parent2);
            allChildren.push(child);
          }
          if (_instanceof(parent2, nativeMap)) {
            parent2.forEach(function(value, key) {
              var keyChild = _clone(key, depth2 - 1);
              var valueChild = _clone(value, depth2 - 1);
              child.set(keyChild, valueChild);
            });
          }
          if (_instanceof(parent2, nativeSet)) {
            parent2.forEach(function(value) {
              var entryChild = _clone(value, depth2 - 1);
              child.add(entryChild);
            });
          }
          for (var i in parent2) {
            var attrs;
            if (proto) {
              attrs = Object.getOwnPropertyDescriptor(proto, i);
            }
            if (attrs && attrs.set == null) {
              continue;
            }
            child[i] = _clone(parent2[i], depth2 - 1);
          }
          if (Object.getOwnPropertySymbols) {
            var symbols = Object.getOwnPropertySymbols(parent2);
            for (var i = 0; i < symbols.length; i++) {
              var symbol = symbols[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, symbol);
              if (descriptor && !descriptor.enumerable && !includeNonEnumerable) {
                continue;
              }
              child[symbol] = _clone(parent2[symbol], depth2 - 1);
              if (!descriptor.enumerable) {
                Object.defineProperty(child, symbol, {
                  enumerable: false
                });
              }
            }
          }
          if (includeNonEnumerable) {
            var allPropertyNames = Object.getOwnPropertyNames(parent2);
            for (var i = 0; i < allPropertyNames.length; i++) {
              var propertyName = allPropertyNames[i];
              var descriptor = Object.getOwnPropertyDescriptor(parent2, propertyName);
              if (descriptor && descriptor.enumerable) {
                continue;
              }
              child[propertyName] = _clone(parent2[propertyName], depth2 - 1);
              Object.defineProperty(child, propertyName, {
                enumerable: false
              });
            }
          }
          return child;
        }
        __name(_clone, "_clone");
        return _clone(parent, depth);
      }
      __name(clone2, "clone");
      clone2.clonePrototype = /* @__PURE__ */ __name(function clonePrototype(parent) {
        if (parent === null)
          return null;
        var c = /* @__PURE__ */ __name(function() {
        }, "c");
        c.prototype = parent;
        return new c();
      }, "clonePrototype");
      function __objToStr(o) {
        return Object.prototype.toString.call(o);
      }
      __name(__objToStr, "__objToStr");
      clone2.__objToStr = __objToStr;
      function __isDate(o) {
        return typeof o === "object" && __objToStr(o) === "[object Date]";
      }
      __name(__isDate, "__isDate");
      clone2.__isDate = __isDate;
      function __isArray(o) {
        return typeof o === "object" && __objToStr(o) === "[object Array]";
      }
      __name(__isArray, "__isArray");
      clone2.__isArray = __isArray;
      function __isRegExp(o) {
        return typeof o === "object" && __objToStr(o) === "[object RegExp]";
      }
      __name(__isRegExp, "__isRegExp");
      clone2.__isRegExp = __isRegExp;
      function __getRegExpFlags(re) {
        var flags = "";
        if (re.global)
          flags += "g";
        if (re.ignoreCase)
          flags += "i";
        if (re.multiline)
          flags += "m";
        return flags;
      }
      __name(__getRegExpFlags, "__getRegExpFlags");
      clone2.__getRegExpFlags = __getRegExpFlags;
      return clone2;
    }();
    if (typeof module2 === "object" && module2.exports) {
      module2.exports = clone;
    }
  }
});

// node_modules/es-errors/index.js
var require_es_errors = __commonJS({
  "node_modules/es-errors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = Error;
  }
});

// node_modules/es-errors/eval.js
var require_eval = __commonJS({
  "node_modules/es-errors/eval.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = EvalError;
  }
});

// node_modules/es-errors/range.js
var require_range = __commonJS({
  "node_modules/es-errors/range.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = RangeError;
  }
});

// node_modules/es-errors/ref.js
var require_ref = __commonJS({
  "node_modules/es-errors/ref.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = ReferenceError;
  }
});

// node_modules/es-errors/syntax.js
var require_syntax = __commonJS({
  "node_modules/es-errors/syntax.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = SyntaxError;
  }
});

// node_modules/es-errors/type.js
var require_type = __commonJS({
  "node_modules/es-errors/type.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = TypeError;
  }
});

// node_modules/es-errors/uri.js
var require_uri = __commonJS({
  "node_modules/es-errors/uri.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = URIError;
  }
});

// node_modules/has-symbols/shams.js
var require_shams = __commonJS({
  "node_modules/has-symbols/shams.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function hasSymbols() {
      if (typeof Symbol !== "function" || typeof Object.getOwnPropertySymbols !== "function") {
        return false;
      }
      if (typeof Symbol.iterator === "symbol") {
        return true;
      }
      var obj = {};
      var sym = Symbol("test");
      var symObj = Object(sym);
      if (typeof sym === "string") {
        return false;
      }
      if (Object.prototype.toString.call(sym) !== "[object Symbol]") {
        return false;
      }
      if (Object.prototype.toString.call(symObj) !== "[object Symbol]") {
        return false;
      }
      var symVal = 42;
      obj[sym] = symVal;
      for (sym in obj) {
        return false;
      }
      if (typeof Object.keys === "function" && Object.keys(obj).length !== 0) {
        return false;
      }
      if (typeof Object.getOwnPropertyNames === "function" && Object.getOwnPropertyNames(obj).length !== 0) {
        return false;
      }
      var syms = Object.getOwnPropertySymbols(obj);
      if (syms.length !== 1 || syms[0] !== sym) {
        return false;
      }
      if (!Object.prototype.propertyIsEnumerable.call(obj, sym)) {
        return false;
      }
      if (typeof Object.getOwnPropertyDescriptor === "function") {
        var descriptor = Object.getOwnPropertyDescriptor(obj, sym);
        if (descriptor.value !== symVal || descriptor.enumerable !== true) {
          return false;
        }
      }
      return true;
    }, "hasSymbols");
  }
});

// node_modules/has-symbols/index.js
var require_has_symbols = __commonJS({
  "node_modules/has-symbols/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var origSymbol = typeof Symbol !== "undefined" && Symbol;
    var hasSymbolSham = require_shams();
    module2.exports = /* @__PURE__ */ __name(function hasNativeSymbols() {
      if (typeof origSymbol !== "function") {
        return false;
      }
      if (typeof Symbol !== "function") {
        return false;
      }
      if (typeof origSymbol("foo") !== "symbol") {
        return false;
      }
      if (typeof Symbol("bar") !== "symbol") {
        return false;
      }
      return hasSymbolSham();
    }, "hasNativeSymbols");
  }
});

// node_modules/has-proto/index.js
var require_has_proto = __commonJS({
  "node_modules/has-proto/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var test = {
      __proto__: null,
      foo: {}
    };
    var $Object = Object;
    module2.exports = /* @__PURE__ */ __name(function hasProto() {
      return { __proto__: test }.foo === test.foo && !(test instanceof $Object);
    }, "hasProto");
  }
});

// node_modules/function-bind/implementation.js
var require_implementation = __commonJS({
  "node_modules/function-bind/implementation.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var ERROR_MESSAGE = "Function.prototype.bind called on incompatible ";
    var toStr = Object.prototype.toString;
    var max = Math.max;
    var funcType = "[object Function]";
    var concatty = /* @__PURE__ */ __name(function concatty2(a, b) {
      var arr = [];
      for (var i = 0; i < a.length; i += 1) {
        arr[i] = a[i];
      }
      for (var j = 0; j < b.length; j += 1) {
        arr[j + a.length] = b[j];
      }
      return arr;
    }, "concatty");
    var slicy = /* @__PURE__ */ __name(function slicy2(arrLike, offset) {
      var arr = [];
      for (var i = offset || 0, j = 0; i < arrLike.length; i += 1, j += 1) {
        arr[j] = arrLike[i];
      }
      return arr;
    }, "slicy");
    var joiny = /* @__PURE__ */ __name(function(arr, joiner) {
      var str = "";
      for (var i = 0; i < arr.length; i += 1) {
        str += arr[i];
        if (i + 1 < arr.length) {
          str += joiner;
        }
      }
      return str;
    }, "joiny");
    module2.exports = /* @__PURE__ */ __name(function bind(that) {
      var target = this;
      if (typeof target !== "function" || toStr.apply(target) !== funcType) {
        throw new TypeError(ERROR_MESSAGE + target);
      }
      var args = slicy(arguments, 1);
      var bound;
      var binder = /* @__PURE__ */ __name(function() {
        if (this instanceof bound) {
          var result = target.apply(
            this,
            concatty(args, arguments)
          );
          if (Object(result) === result) {
            return result;
          }
          return this;
        }
        return target.apply(
          that,
          concatty(args, arguments)
        );
      }, "binder");
      var boundLength = max(0, target.length - args.length);
      var boundArgs = [];
      for (var i = 0; i < boundLength; i++) {
        boundArgs[i] = "$" + i;
      }
      bound = Function("binder", "return function (" + joiny(boundArgs, ",") + "){ return binder.apply(this,arguments); }")(binder);
      if (target.prototype) {
        var Empty = /* @__PURE__ */ __name(function Empty2() {
        }, "Empty");
        Empty.prototype = target.prototype;
        bound.prototype = new Empty();
        Empty.prototype = null;
      }
      return bound;
    }, "bind");
  }
});

// node_modules/function-bind/index.js
var require_function_bind = __commonJS({
  "node_modules/function-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var implementation = require_implementation();
    module2.exports = Function.prototype.bind || implementation;
  }
});

// node_modules/hasown/index.js
var require_hasown = __commonJS({
  "node_modules/hasown/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var call = Function.prototype.call;
    var $hasOwn = Object.prototype.hasOwnProperty;
    var bind = require_function_bind();
    module2.exports = bind.call(call, $hasOwn);
  }
});

// node_modules/get-intrinsic/index.js
var require_get_intrinsic = __commonJS({
  "node_modules/get-intrinsic/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var undefined2;
    var $Error = require_es_errors();
    var $EvalError = require_eval();
    var $RangeError = require_range();
    var $ReferenceError = require_ref();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var $URIError = require_uri();
    var $Function = Function;
    var getEvalledConstructor = /* @__PURE__ */ __name(function(expressionSyntax) {
      try {
        return $Function('"use strict"; return (' + expressionSyntax + ").constructor;")();
      } catch (e) {
      }
    }, "getEvalledConstructor");
    var $gOPD = Object.getOwnPropertyDescriptor;
    if ($gOPD) {
      try {
        $gOPD({}, "");
      } catch (e) {
        $gOPD = null;
      }
    }
    var throwTypeError = /* @__PURE__ */ __name(function() {
      throw new $TypeError();
    }, "throwTypeError");
    var ThrowTypeError = $gOPD ? function() {
      try {
        arguments.callee;
        return throwTypeError;
      } catch (calleeThrows) {
        try {
          return $gOPD(arguments, "callee").get;
        } catch (gOPDthrows) {
          return throwTypeError;
        }
      }
    }() : throwTypeError;
    var hasSymbols = require_has_symbols()();
    var hasProto = require_has_proto()();
    var getProto = Object.getPrototypeOf || (hasProto ? function(x) {
      return x.__proto__;
    } : null);
    var needsEval = {};
    var TypedArray = typeof Uint8Array === "undefined" || !getProto ? undefined2 : getProto(Uint8Array);
    var INTRINSICS = {
      __proto__: null,
      "%AggregateError%": typeof AggregateError === "undefined" ? undefined2 : AggregateError,
      "%Array%": Array,
      "%ArrayBuffer%": typeof ArrayBuffer === "undefined" ? undefined2 : ArrayBuffer,
      "%ArrayIteratorPrototype%": hasSymbols && getProto ? getProto([][Symbol.iterator]()) : undefined2,
      "%AsyncFromSyncIteratorPrototype%": undefined2,
      "%AsyncFunction%": needsEval,
      "%AsyncGenerator%": needsEval,
      "%AsyncGeneratorFunction%": needsEval,
      "%AsyncIteratorPrototype%": needsEval,
      "%Atomics%": typeof Atomics === "undefined" ? undefined2 : Atomics,
      "%BigInt%": typeof BigInt === "undefined" ? undefined2 : BigInt,
      "%BigInt64Array%": typeof BigInt64Array === "undefined" ? undefined2 : BigInt64Array,
      "%BigUint64Array%": typeof BigUint64Array === "undefined" ? undefined2 : BigUint64Array,
      "%Boolean%": Boolean,
      "%DataView%": typeof DataView === "undefined" ? undefined2 : DataView,
      "%Date%": Date,
      "%decodeURI%": decodeURI,
      "%decodeURIComponent%": decodeURIComponent,
      "%encodeURI%": encodeURI,
      "%encodeURIComponent%": encodeURIComponent,
      "%Error%": $Error,
      "%eval%": eval,
      // eslint-disable-line no-eval
      "%EvalError%": $EvalError,
      "%Float32Array%": typeof Float32Array === "undefined" ? undefined2 : Float32Array,
      "%Float64Array%": typeof Float64Array === "undefined" ? undefined2 : Float64Array,
      "%FinalizationRegistry%": typeof FinalizationRegistry === "undefined" ? undefined2 : FinalizationRegistry,
      "%Function%": $Function,
      "%GeneratorFunction%": needsEval,
      "%Int8Array%": typeof Int8Array === "undefined" ? undefined2 : Int8Array,
      "%Int16Array%": typeof Int16Array === "undefined" ? undefined2 : Int16Array,
      "%Int32Array%": typeof Int32Array === "undefined" ? undefined2 : Int32Array,
      "%isFinite%": isFinite,
      "%isNaN%": isNaN,
      "%IteratorPrototype%": hasSymbols && getProto ? getProto(getProto([][Symbol.iterator]())) : undefined2,
      "%JSON%": typeof JSON === "object" ? JSON : undefined2,
      "%Map%": typeof Map === "undefined" ? undefined2 : Map,
      "%MapIteratorPrototype%": typeof Map === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Map())[Symbol.iterator]()),
      "%Math%": Math,
      "%Number%": Number,
      "%Object%": Object,
      "%parseFloat%": parseFloat,
      "%parseInt%": parseInt,
      "%Promise%": typeof Promise === "undefined" ? undefined2 : Promise,
      "%Proxy%": typeof Proxy === "undefined" ? undefined2 : Proxy,
      "%RangeError%": $RangeError,
      "%ReferenceError%": $ReferenceError,
      "%Reflect%": typeof Reflect === "undefined" ? undefined2 : Reflect,
      "%RegExp%": RegExp,
      "%Set%": typeof Set === "undefined" ? undefined2 : Set,
      "%SetIteratorPrototype%": typeof Set === "undefined" || !hasSymbols || !getProto ? undefined2 : getProto((/* @__PURE__ */ new Set())[Symbol.iterator]()),
      "%SharedArrayBuffer%": typeof SharedArrayBuffer === "undefined" ? undefined2 : SharedArrayBuffer,
      "%String%": String,
      "%StringIteratorPrototype%": hasSymbols && getProto ? getProto(""[Symbol.iterator]()) : undefined2,
      "%Symbol%": hasSymbols ? Symbol : undefined2,
      "%SyntaxError%": $SyntaxError,
      "%ThrowTypeError%": ThrowTypeError,
      "%TypedArray%": TypedArray,
      "%TypeError%": $TypeError,
      "%Uint8Array%": typeof Uint8Array === "undefined" ? undefined2 : Uint8Array,
      "%Uint8ClampedArray%": typeof Uint8ClampedArray === "undefined" ? undefined2 : Uint8ClampedArray,
      "%Uint16Array%": typeof Uint16Array === "undefined" ? undefined2 : Uint16Array,
      "%Uint32Array%": typeof Uint32Array === "undefined" ? undefined2 : Uint32Array,
      "%URIError%": $URIError,
      "%WeakMap%": typeof WeakMap === "undefined" ? undefined2 : WeakMap,
      "%WeakRef%": typeof WeakRef === "undefined" ? undefined2 : WeakRef,
      "%WeakSet%": typeof WeakSet === "undefined" ? undefined2 : WeakSet
    };
    if (getProto) {
      try {
        null.error;
      } catch (e) {
        errorProto = getProto(getProto(e));
        INTRINSICS["%Error.prototype%"] = errorProto;
      }
    }
    var errorProto;
    var doEval = /* @__PURE__ */ __name(function doEval2(name) {
      var value;
      if (name === "%AsyncFunction%") {
        value = getEvalledConstructor("async function () {}");
      } else if (name === "%GeneratorFunction%") {
        value = getEvalledConstructor("function* () {}");
      } else if (name === "%AsyncGeneratorFunction%") {
        value = getEvalledConstructor("async function* () {}");
      } else if (name === "%AsyncGenerator%") {
        var fn = doEval2("%AsyncGeneratorFunction%");
        if (fn) {
          value = fn.prototype;
        }
      } else if (name === "%AsyncIteratorPrototype%") {
        var gen = doEval2("%AsyncGenerator%");
        if (gen && getProto) {
          value = getProto(gen.prototype);
        }
      }
      INTRINSICS[name] = value;
      return value;
    }, "doEval");
    var LEGACY_ALIASES = {
      __proto__: null,
      "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
      "%ArrayPrototype%": ["Array", "prototype"],
      "%ArrayProto_entries%": ["Array", "prototype", "entries"],
      "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
      "%ArrayProto_keys%": ["Array", "prototype", "keys"],
      "%ArrayProto_values%": ["Array", "prototype", "values"],
      "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
      "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
      "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
      "%BooleanPrototype%": ["Boolean", "prototype"],
      "%DataViewPrototype%": ["DataView", "prototype"],
      "%DatePrototype%": ["Date", "prototype"],
      "%ErrorPrototype%": ["Error", "prototype"],
      "%EvalErrorPrototype%": ["EvalError", "prototype"],
      "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
      "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
      "%FunctionPrototype%": ["Function", "prototype"],
      "%Generator%": ["GeneratorFunction", "prototype"],
      "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
      "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
      "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
      "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
      "%JSONParse%": ["JSON", "parse"],
      "%JSONStringify%": ["JSON", "stringify"],
      "%MapPrototype%": ["Map", "prototype"],
      "%NumberPrototype%": ["Number", "prototype"],
      "%ObjectPrototype%": ["Object", "prototype"],
      "%ObjProto_toString%": ["Object", "prototype", "toString"],
      "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
      "%PromisePrototype%": ["Promise", "prototype"],
      "%PromiseProto_then%": ["Promise", "prototype", "then"],
      "%Promise_all%": ["Promise", "all"],
      "%Promise_reject%": ["Promise", "reject"],
      "%Promise_resolve%": ["Promise", "resolve"],
      "%RangeErrorPrototype%": ["RangeError", "prototype"],
      "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
      "%RegExpPrototype%": ["RegExp", "prototype"],
      "%SetPrototype%": ["Set", "prototype"],
      "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
      "%StringPrototype%": ["String", "prototype"],
      "%SymbolPrototype%": ["Symbol", "prototype"],
      "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
      "%TypedArrayPrototype%": ["TypedArray", "prototype"],
      "%TypeErrorPrototype%": ["TypeError", "prototype"],
      "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
      "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
      "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
      "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
      "%URIErrorPrototype%": ["URIError", "prototype"],
      "%WeakMapPrototype%": ["WeakMap", "prototype"],
      "%WeakSetPrototype%": ["WeakSet", "prototype"]
    };
    var bind = require_function_bind();
    var hasOwn = require_hasown();
    var $concat = bind.call(Function.call, Array.prototype.concat);
    var $spliceApply = bind.call(Function.apply, Array.prototype.splice);
    var $replace = bind.call(Function.call, String.prototype.replace);
    var $strSlice = bind.call(Function.call, String.prototype.slice);
    var $exec = bind.call(Function.call, RegExp.prototype.exec);
    var rePropName = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g;
    var reEscapeChar = /\\(\\)?/g;
    var stringToPath = /* @__PURE__ */ __name(function stringToPath2(string) {
      var first = $strSlice(string, 0, 1);
      var last = $strSlice(string, -1);
      if (first === "%" && last !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected closing `%`");
      } else if (last === "%" && first !== "%") {
        throw new $SyntaxError("invalid intrinsic syntax, expected opening `%`");
      }
      var result = [];
      $replace(string, rePropName, function(match, number, quote, subString) {
        result[result.length] = quote ? $replace(subString, reEscapeChar, "$1") : number || match;
      });
      return result;
    }, "stringToPath");
    var getBaseIntrinsic = /* @__PURE__ */ __name(function getBaseIntrinsic2(name, allowMissing) {
      var intrinsicName = name;
      var alias;
      if (hasOwn(LEGACY_ALIASES, intrinsicName)) {
        alias = LEGACY_ALIASES[intrinsicName];
        intrinsicName = "%" + alias[0] + "%";
      }
      if (hasOwn(INTRINSICS, intrinsicName)) {
        var value = INTRINSICS[intrinsicName];
        if (value === needsEval) {
          value = doEval(intrinsicName);
        }
        if (typeof value === "undefined" && !allowMissing) {
          throw new $TypeError("intrinsic " + name + " exists, but is not available. Please file an issue!");
        }
        return {
          alias,
          name: intrinsicName,
          value
        };
      }
      throw new $SyntaxError("intrinsic " + name + " does not exist!");
    }, "getBaseIntrinsic");
    module2.exports = /* @__PURE__ */ __name(function GetIntrinsic(name, allowMissing) {
      if (typeof name !== "string" || name.length === 0) {
        throw new $TypeError("intrinsic name must be a non-empty string");
      }
      if (arguments.length > 1 && typeof allowMissing !== "boolean") {
        throw new $TypeError('"allowMissing" argument must be a boolean');
      }
      if ($exec(/^%?[^%]*%?$/, name) === null) {
        throw new $SyntaxError("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
      }
      var parts = stringToPath(name);
      var intrinsicBaseName = parts.length > 0 ? parts[0] : "";
      var intrinsic = getBaseIntrinsic("%" + intrinsicBaseName + "%", allowMissing);
      var intrinsicRealName = intrinsic.name;
      var value = intrinsic.value;
      var skipFurtherCaching = false;
      var alias = intrinsic.alias;
      if (alias) {
        intrinsicBaseName = alias[0];
        $spliceApply(parts, $concat([0, 1], alias));
      }
      for (var i = 1, isOwn = true; i < parts.length; i += 1) {
        var part = parts[i];
        var first = $strSlice(part, 0, 1);
        var last = $strSlice(part, -1);
        if ((first === '"' || first === "'" || first === "`" || (last === '"' || last === "'" || last === "`")) && first !== last) {
          throw new $SyntaxError("property names with quotes must have matching quotes");
        }
        if (part === "constructor" || !isOwn) {
          skipFurtherCaching = true;
        }
        intrinsicBaseName += "." + part;
        intrinsicRealName = "%" + intrinsicBaseName + "%";
        if (hasOwn(INTRINSICS, intrinsicRealName)) {
          value = INTRINSICS[intrinsicRealName];
        } else if (value != null) {
          if (!(part in value)) {
            if (!allowMissing) {
              throw new $TypeError("base intrinsic for " + name + " exists, but the property is not available.");
            }
            return void 0;
          }
          if ($gOPD && i + 1 >= parts.length) {
            var desc = $gOPD(value, part);
            isOwn = !!desc;
            if (isOwn && "get" in desc && !("originalValue" in desc.get)) {
              value = desc.get;
            } else {
              value = value[part];
            }
          } else {
            isOwn = hasOwn(value, part);
            value = value[part];
          }
          if (isOwn && !skipFurtherCaching) {
            INTRINSICS[intrinsicRealName] = value;
          }
        }
      }
      return value;
    }, "GetIntrinsic");
  }
});

// node_modules/es-define-property/index.js
var require_es_define_property = __commonJS({
  "node_modules/es-define-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var $defineProperty = GetIntrinsic("%Object.defineProperty%", true) || false;
    if ($defineProperty) {
      try {
        $defineProperty({}, "a", { value: 1 });
      } catch (e) {
        $defineProperty = false;
      }
    }
    module2.exports = $defineProperty;
  }
});

// node_modules/gopd/index.js
var require_gopd = __commonJS({
  "node_modules/gopd/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var $gOPD = GetIntrinsic("%Object.getOwnPropertyDescriptor%", true);
    if ($gOPD) {
      try {
        $gOPD([], "length");
      } catch (e) {
        $gOPD = null;
      }
    }
    module2.exports = $gOPD;
  }
});

// node_modules/define-data-property/index.js
var require_define_data_property = __commonJS({
  "node_modules/define-data-property/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = require_es_define_property();
    var $SyntaxError = require_syntax();
    var $TypeError = require_type();
    var gopd = require_gopd();
    module2.exports = /* @__PURE__ */ __name(function defineDataProperty(obj, property, value) {
      if (!obj || typeof obj !== "object" && typeof obj !== "function") {
        throw new $TypeError("`obj` must be an object or a function`");
      }
      if (typeof property !== "string" && typeof property !== "symbol") {
        throw new $TypeError("`property` must be a string or a symbol`");
      }
      if (arguments.length > 3 && typeof arguments[3] !== "boolean" && arguments[3] !== null) {
        throw new $TypeError("`nonEnumerable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 4 && typeof arguments[4] !== "boolean" && arguments[4] !== null) {
        throw new $TypeError("`nonWritable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 5 && typeof arguments[5] !== "boolean" && arguments[5] !== null) {
        throw new $TypeError("`nonConfigurable`, if provided, must be a boolean or null");
      }
      if (arguments.length > 6 && typeof arguments[6] !== "boolean") {
        throw new $TypeError("`loose`, if provided, must be a boolean");
      }
      var nonEnumerable = arguments.length > 3 ? arguments[3] : null;
      var nonWritable = arguments.length > 4 ? arguments[4] : null;
      var nonConfigurable = arguments.length > 5 ? arguments[5] : null;
      var loose = arguments.length > 6 ? arguments[6] : false;
      var desc = !!gopd && gopd(obj, property);
      if ($defineProperty) {
        $defineProperty(obj, property, {
          configurable: nonConfigurable === null && desc ? desc.configurable : !nonConfigurable,
          enumerable: nonEnumerable === null && desc ? desc.enumerable : !nonEnumerable,
          value,
          writable: nonWritable === null && desc ? desc.writable : !nonWritable
        });
      } else if (loose || !nonEnumerable && !nonWritable && !nonConfigurable) {
        obj[property] = value;
      } else {
        throw new $SyntaxError("This environment does not support defining a property as non-configurable, non-writable, or non-enumerable.");
      }
    }, "defineDataProperty");
  }
});

// node_modules/has-property-descriptors/index.js
var require_has_property_descriptors = __commonJS({
  "node_modules/has-property-descriptors/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var $defineProperty = require_es_define_property();
    var hasPropertyDescriptors = /* @__PURE__ */ __name(function hasPropertyDescriptors2() {
      return !!$defineProperty;
    }, "hasPropertyDescriptors");
    hasPropertyDescriptors.hasArrayLengthDefineBug = /* @__PURE__ */ __name(function hasArrayLengthDefineBug() {
      if (!$defineProperty) {
        return null;
      }
      try {
        return $defineProperty([], "length", { value: 1 }).length !== 1;
      } catch (e) {
        return true;
      }
    }, "hasArrayLengthDefineBug");
    module2.exports = hasPropertyDescriptors;
  }
});

// node_modules/set-function-length/index.js
var require_set_function_length = __commonJS({
  "node_modules/set-function-length/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var define = require_define_data_property();
    var hasDescriptors = require_has_property_descriptors()();
    var gOPD = require_gopd();
    var $TypeError = require_type();
    var $floor = GetIntrinsic("%Math.floor%");
    module2.exports = /* @__PURE__ */ __name(function setFunctionLength(fn, length) {
      if (typeof fn !== "function") {
        throw new $TypeError("`fn` is not a function");
      }
      if (typeof length !== "number" || length < 0 || length > 4294967295 || $floor(length) !== length) {
        throw new $TypeError("`length` must be a positive 32-bit integer");
      }
      var loose = arguments.length > 2 && !!arguments[2];
      var functionLengthIsConfigurable = true;
      var functionLengthIsWritable = true;
      if ("length" in fn && gOPD) {
        var desc = gOPD(fn, "length");
        if (desc && !desc.configurable) {
          functionLengthIsConfigurable = false;
        }
        if (desc && !desc.writable) {
          functionLengthIsWritable = false;
        }
      }
      if (functionLengthIsConfigurable || functionLengthIsWritable || !loose) {
        if (hasDescriptors) {
          define(
            /** @type {Parameters<define>[0]} */
            fn,
            "length",
            length,
            true,
            true
          );
        } else {
          define(
            /** @type {Parameters<define>[0]} */
            fn,
            "length",
            length
          );
        }
      }
      return fn;
    }, "setFunctionLength");
  }
});

// node_modules/call-bind/index.js
var require_call_bind = __commonJS({
  "node_modules/call-bind/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var bind = require_function_bind();
    var GetIntrinsic = require_get_intrinsic();
    var setFunctionLength = require_set_function_length();
    var $TypeError = require_type();
    var $apply = GetIntrinsic("%Function.prototype.apply%");
    var $call = GetIntrinsic("%Function.prototype.call%");
    var $reflectApply = GetIntrinsic("%Reflect.apply%", true) || bind.call($call, $apply);
    var $defineProperty = require_es_define_property();
    var $max = GetIntrinsic("%Math.max%");
    module2.exports = /* @__PURE__ */ __name(function callBind(originalFunction) {
      if (typeof originalFunction !== "function") {
        throw new $TypeError("a function is required");
      }
      var func = $reflectApply(bind, $call, arguments);
      return setFunctionLength(
        func,
        1 + $max(0, originalFunction.length - (arguments.length - 1)),
        true
      );
    }, "callBind");
    var applyBind = /* @__PURE__ */ __name(function applyBind2() {
      return $reflectApply(bind, $apply, arguments);
    }, "applyBind");
    if ($defineProperty) {
      $defineProperty(module2.exports, "apply", { value: applyBind });
    } else {
      module2.exports.apply = applyBind;
    }
  }
});

// node_modules/call-bind/callBound.js
var require_callBound = __commonJS({
  "node_modules/call-bind/callBound.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBind = require_call_bind();
    var $indexOf = callBind(GetIntrinsic("String.prototype.indexOf"));
    module2.exports = /* @__PURE__ */ __name(function callBoundIntrinsic(name, allowMissing) {
      var intrinsic = GetIntrinsic(name, !!allowMissing);
      if (typeof intrinsic === "function" && $indexOf(name, ".prototype.") > -1) {
        return callBind(intrinsic);
      }
      return intrinsic;
    }, "callBoundIntrinsic");
  }
});

// node_modules/object-inspect/util.inspect.js
var require_util_inspect = __commonJS({
  "node_modules/object-inspect/util.inspect.js"(exports2, module2) {
    init_crypto_shim();
    module2.exports = require("util").inspect;
  }
});

// node_modules/object-inspect/index.js
var require_object_inspect = __commonJS({
  "node_modules/object-inspect/index.js"(exports2, module2) {
    init_crypto_shim();
    var hasMap = typeof Map === "function" && Map.prototype;
    var mapSizeDescriptor = Object.getOwnPropertyDescriptor && hasMap ? Object.getOwnPropertyDescriptor(Map.prototype, "size") : null;
    var mapSize = hasMap && mapSizeDescriptor && typeof mapSizeDescriptor.get === "function" ? mapSizeDescriptor.get : null;
    var mapForEach = hasMap && Map.prototype.forEach;
    var hasSet = typeof Set === "function" && Set.prototype;
    var setSizeDescriptor = Object.getOwnPropertyDescriptor && hasSet ? Object.getOwnPropertyDescriptor(Set.prototype, "size") : null;
    var setSize = hasSet && setSizeDescriptor && typeof setSizeDescriptor.get === "function" ? setSizeDescriptor.get : null;
    var setForEach = hasSet && Set.prototype.forEach;
    var hasWeakMap = typeof WeakMap === "function" && WeakMap.prototype;
    var weakMapHas = hasWeakMap ? WeakMap.prototype.has : null;
    var hasWeakSet = typeof WeakSet === "function" && WeakSet.prototype;
    var weakSetHas = hasWeakSet ? WeakSet.prototype.has : null;
    var hasWeakRef = typeof WeakRef === "function" && WeakRef.prototype;
    var weakRefDeref = hasWeakRef ? WeakRef.prototype.deref : null;
    var booleanValueOf = Boolean.prototype.valueOf;
    var objectToString = Object.prototype.toString;
    var functionToString = Function.prototype.toString;
    var $match = String.prototype.match;
    var $slice = String.prototype.slice;
    var $replace = String.prototype.replace;
    var $toUpperCase = String.prototype.toUpperCase;
    var $toLowerCase = String.prototype.toLowerCase;
    var $test = RegExp.prototype.test;
    var $concat = Array.prototype.concat;
    var $join = Array.prototype.join;
    var $arrSlice = Array.prototype.slice;
    var $floor = Math.floor;
    var bigIntValueOf = typeof BigInt === "function" ? BigInt.prototype.valueOf : null;
    var gOPS = Object.getOwnPropertySymbols;
    var symToString = typeof Symbol === "function" && typeof Symbol.iterator === "symbol" ? Symbol.prototype.toString : null;
    var hasShammedSymbols = typeof Symbol === "function" && typeof Symbol.iterator === "object";
    var toStringTag = typeof Symbol === "function" && Symbol.toStringTag && (typeof Symbol.toStringTag === hasShammedSymbols ? "object" : "symbol") ? Symbol.toStringTag : null;
    var isEnumerable = Object.prototype.propertyIsEnumerable;
    var gPO = (typeof Reflect === "function" ? Reflect.getPrototypeOf : Object.getPrototypeOf) || ([].__proto__ === Array.prototype ? function(O) {
      return O.__proto__;
    } : null);
    function addNumericSeparator(num, str) {
      if (num === Infinity || num === -Infinity || num !== num || num && num > -1e3 && num < 1e3 || $test.call(/e/, str)) {
        return str;
      }
      var sepRegex = /[0-9](?=(?:[0-9]{3})+(?![0-9]))/g;
      if (typeof num === "number") {
        var int = num < 0 ? -$floor(-num) : $floor(num);
        if (int !== num) {
          var intStr = String(int);
          var dec = $slice.call(str, intStr.length + 1);
          return $replace.call(intStr, sepRegex, "$&_") + "." + $replace.call($replace.call(dec, /([0-9]{3})/g, "$&_"), /_$/, "");
        }
      }
      return $replace.call(str, sepRegex, "$&_");
    }
    __name(addNumericSeparator, "addNumericSeparator");
    var utilInspect = require_util_inspect();
    var inspectCustom = utilInspect.custom;
    var inspectSymbol = isSymbol(inspectCustom) ? inspectCustom : null;
    module2.exports = /* @__PURE__ */ __name(function inspect_(obj, options, depth, seen) {
      var opts = options || {};
      if (has(opts, "quoteStyle") && (opts.quoteStyle !== "single" && opts.quoteStyle !== "double")) {
        throw new TypeError('option "quoteStyle" must be "single" or "double"');
      }
      if (has(opts, "maxStringLength") && (typeof opts.maxStringLength === "number" ? opts.maxStringLength < 0 && opts.maxStringLength !== Infinity : opts.maxStringLength !== null)) {
        throw new TypeError('option "maxStringLength", if provided, must be a positive integer, Infinity, or `null`');
      }
      var customInspect = has(opts, "customInspect") ? opts.customInspect : true;
      if (typeof customInspect !== "boolean" && customInspect !== "symbol") {
        throw new TypeError("option \"customInspect\", if provided, must be `true`, `false`, or `'symbol'`");
      }
      if (has(opts, "indent") && opts.indent !== null && opts.indent !== "	" && !(parseInt(opts.indent, 10) === opts.indent && opts.indent > 0)) {
        throw new TypeError('option "indent" must be "\\t", an integer > 0, or `null`');
      }
      if (has(opts, "numericSeparator") && typeof opts.numericSeparator !== "boolean") {
        throw new TypeError('option "numericSeparator", if provided, must be `true` or `false`');
      }
      var numericSeparator = opts.numericSeparator;
      if (typeof obj === "undefined") {
        return "undefined";
      }
      if (obj === null) {
        return "null";
      }
      if (typeof obj === "boolean") {
        return obj ? "true" : "false";
      }
      if (typeof obj === "string") {
        return inspectString(obj, opts);
      }
      if (typeof obj === "number") {
        if (obj === 0) {
          return Infinity / obj > 0 ? "0" : "-0";
        }
        var str = String(obj);
        return numericSeparator ? addNumericSeparator(obj, str) : str;
      }
      if (typeof obj === "bigint") {
        var bigIntStr = String(obj) + "n";
        return numericSeparator ? addNumericSeparator(obj, bigIntStr) : bigIntStr;
      }
      var maxDepth = typeof opts.depth === "undefined" ? 5 : opts.depth;
      if (typeof depth === "undefined") {
        depth = 0;
      }
      if (depth >= maxDepth && maxDepth > 0 && typeof obj === "object") {
        return isArray(obj) ? "[Array]" : "[Object]";
      }
      var indent = getIndent(opts, depth);
      if (typeof seen === "undefined") {
        seen = [];
      } else if (indexOf(seen, obj) >= 0) {
        return "[Circular]";
      }
      function inspect(value, from, noIndent) {
        if (from) {
          seen = $arrSlice.call(seen);
          seen.push(from);
        }
        if (noIndent) {
          var newOpts = {
            depth: opts.depth
          };
          if (has(opts, "quoteStyle")) {
            newOpts.quoteStyle = opts.quoteStyle;
          }
          return inspect_(value, newOpts, depth + 1, seen);
        }
        return inspect_(value, opts, depth + 1, seen);
      }
      __name(inspect, "inspect");
      if (typeof obj === "function" && !isRegExp(obj)) {
        var name = nameOf(obj);
        var keys = arrObjKeys(obj, inspect);
        return "[Function" + (name ? ": " + name : " (anonymous)") + "]" + (keys.length > 0 ? " { " + $join.call(keys, ", ") + " }" : "");
      }
      if (isSymbol(obj)) {
        var symString = hasShammedSymbols ? $replace.call(String(obj), /^(Symbol\(.*\))_[^)]*$/, "$1") : symToString.call(obj);
        return typeof obj === "object" && !hasShammedSymbols ? markBoxed(symString) : symString;
      }
      if (isElement(obj)) {
        var s = "<" + $toLowerCase.call(String(obj.nodeName));
        var attrs = obj.attributes || [];
        for (var i = 0; i < attrs.length; i++) {
          s += " " + attrs[i].name + "=" + wrapQuotes(quote(attrs[i].value), "double", opts);
        }
        s += ">";
        if (obj.childNodes && obj.childNodes.length) {
          s += "...";
        }
        s += "</" + $toLowerCase.call(String(obj.nodeName)) + ">";
        return s;
      }
      if (isArray(obj)) {
        if (obj.length === 0) {
          return "[]";
        }
        var xs = arrObjKeys(obj, inspect);
        if (indent && !singleLineValues(xs)) {
          return "[" + indentedJoin(xs, indent) + "]";
        }
        return "[ " + $join.call(xs, ", ") + " ]";
      }
      if (isError(obj)) {
        var parts = arrObjKeys(obj, inspect);
        if (!("cause" in Error.prototype) && "cause" in obj && !isEnumerable.call(obj, "cause")) {
          return "{ [" + String(obj) + "] " + $join.call($concat.call("[cause]: " + inspect(obj.cause), parts), ", ") + " }";
        }
        if (parts.length === 0) {
          return "[" + String(obj) + "]";
        }
        return "{ [" + String(obj) + "] " + $join.call(parts, ", ") + " }";
      }
      if (typeof obj === "object" && customInspect) {
        if (inspectSymbol && typeof obj[inspectSymbol] === "function" && utilInspect) {
          return utilInspect(obj, { depth: maxDepth - depth });
        } else if (customInspect !== "symbol" && typeof obj.inspect === "function") {
          return obj.inspect();
        }
      }
      if (isMap(obj)) {
        var mapParts = [];
        if (mapForEach) {
          mapForEach.call(obj, function(value, key) {
            mapParts.push(inspect(key, obj, true) + " => " + inspect(value, obj));
          });
        }
        return collectionOf("Map", mapSize.call(obj), mapParts, indent);
      }
      if (isSet(obj)) {
        var setParts = [];
        if (setForEach) {
          setForEach.call(obj, function(value) {
            setParts.push(inspect(value, obj));
          });
        }
        return collectionOf("Set", setSize.call(obj), setParts, indent);
      }
      if (isWeakMap(obj)) {
        return weakCollectionOf("WeakMap");
      }
      if (isWeakSet(obj)) {
        return weakCollectionOf("WeakSet");
      }
      if (isWeakRef(obj)) {
        return weakCollectionOf("WeakRef");
      }
      if (isNumber(obj)) {
        return markBoxed(inspect(Number(obj)));
      }
      if (isBigInt(obj)) {
        return markBoxed(inspect(bigIntValueOf.call(obj)));
      }
      if (isBoolean(obj)) {
        return markBoxed(booleanValueOf.call(obj));
      }
      if (isString(obj)) {
        return markBoxed(inspect(String(obj)));
      }
      if (typeof window !== "undefined" && obj === window) {
        return "{ [object Window] }";
      }
      if (typeof globalThis !== "undefined" && obj === globalThis || typeof global !== "undefined" && obj === global) {
        return "{ [object globalThis] }";
      }
      if (!isDate(obj) && !isRegExp(obj)) {
        var ys = arrObjKeys(obj, inspect);
        var isPlainObject = gPO ? gPO(obj) === Object.prototype : obj instanceof Object || obj.constructor === Object;
        var protoTag = obj instanceof Object ? "" : "null prototype";
        var stringTag = !isPlainObject && toStringTag && Object(obj) === obj && toStringTag in obj ? $slice.call(toStr(obj), 8, -1) : protoTag ? "Object" : "";
        var constructorTag = isPlainObject || typeof obj.constructor !== "function" ? "" : obj.constructor.name ? obj.constructor.name + " " : "";
        var tag = constructorTag + (stringTag || protoTag ? "[" + $join.call($concat.call([], stringTag || [], protoTag || []), ": ") + "] " : "");
        if (ys.length === 0) {
          return tag + "{}";
        }
        if (indent) {
          return tag + "{" + indentedJoin(ys, indent) + "}";
        }
        return tag + "{ " + $join.call(ys, ", ") + " }";
      }
      return String(obj);
    }, "inspect_");
    function wrapQuotes(s, defaultStyle, opts) {
      var quoteChar = (opts.quoteStyle || defaultStyle) === "double" ? '"' : "'";
      return quoteChar + s + quoteChar;
    }
    __name(wrapQuotes, "wrapQuotes");
    function quote(s) {
      return $replace.call(String(s), /"/g, "&quot;");
    }
    __name(quote, "quote");
    function isArray(obj) {
      return toStr(obj) === "[object Array]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isArray, "isArray");
    function isDate(obj) {
      return toStr(obj) === "[object Date]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isDate, "isDate");
    function isRegExp(obj) {
      return toStr(obj) === "[object RegExp]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isRegExp, "isRegExp");
    function isError(obj) {
      return toStr(obj) === "[object Error]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isError, "isError");
    function isString(obj) {
      return toStr(obj) === "[object String]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isString, "isString");
    function isNumber(obj) {
      return toStr(obj) === "[object Number]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isNumber, "isNumber");
    function isBoolean(obj) {
      return toStr(obj) === "[object Boolean]" && (!toStringTag || !(typeof obj === "object" && toStringTag in obj));
    }
    __name(isBoolean, "isBoolean");
    function isSymbol(obj) {
      if (hasShammedSymbols) {
        return obj && typeof obj === "object" && obj instanceof Symbol;
      }
      if (typeof obj === "symbol") {
        return true;
      }
      if (!obj || typeof obj !== "object" || !symToString) {
        return false;
      }
      try {
        symToString.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isSymbol, "isSymbol");
    function isBigInt(obj) {
      if (!obj || typeof obj !== "object" || !bigIntValueOf) {
        return false;
      }
      try {
        bigIntValueOf.call(obj);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isBigInt, "isBigInt");
    var hasOwn = Object.prototype.hasOwnProperty || function(key) {
      return key in this;
    };
    function has(obj, key) {
      return hasOwn.call(obj, key);
    }
    __name(has, "has");
    function toStr(obj) {
      return objectToString.call(obj);
    }
    __name(toStr, "toStr");
    function nameOf(f) {
      if (f.name) {
        return f.name;
      }
      var m = $match.call(functionToString.call(f), /^function\s*([\w$]+)/);
      if (m) {
        return m[1];
      }
      return null;
    }
    __name(nameOf, "nameOf");
    function indexOf(xs, x) {
      if (xs.indexOf) {
        return xs.indexOf(x);
      }
      for (var i = 0, l = xs.length; i < l; i++) {
        if (xs[i] === x) {
          return i;
        }
      }
      return -1;
    }
    __name(indexOf, "indexOf");
    function isMap(x) {
      if (!mapSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        mapSize.call(x);
        try {
          setSize.call(x);
        } catch (s) {
          return true;
        }
        return x instanceof Map;
      } catch (e) {
      }
      return false;
    }
    __name(isMap, "isMap");
    function isWeakMap(x) {
      if (!weakMapHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakMapHas.call(x, weakMapHas);
        try {
          weakSetHas.call(x, weakSetHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakMap;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakMap, "isWeakMap");
    function isWeakRef(x) {
      if (!weakRefDeref || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakRefDeref.call(x);
        return true;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakRef, "isWeakRef");
    function isSet(x) {
      if (!setSize || !x || typeof x !== "object") {
        return false;
      }
      try {
        setSize.call(x);
        try {
          mapSize.call(x);
        } catch (m) {
          return true;
        }
        return x instanceof Set;
      } catch (e) {
      }
      return false;
    }
    __name(isSet, "isSet");
    function isWeakSet(x) {
      if (!weakSetHas || !x || typeof x !== "object") {
        return false;
      }
      try {
        weakSetHas.call(x, weakSetHas);
        try {
          weakMapHas.call(x, weakMapHas);
        } catch (s) {
          return true;
        }
        return x instanceof WeakSet;
      } catch (e) {
      }
      return false;
    }
    __name(isWeakSet, "isWeakSet");
    function isElement(x) {
      if (!x || typeof x !== "object") {
        return false;
      }
      if (typeof HTMLElement !== "undefined" && x instanceof HTMLElement) {
        return true;
      }
      return typeof x.nodeName === "string" && typeof x.getAttribute === "function";
    }
    __name(isElement, "isElement");
    function inspectString(str, opts) {
      if (str.length > opts.maxStringLength) {
        var remaining = str.length - opts.maxStringLength;
        var trailer = "... " + remaining + " more character" + (remaining > 1 ? "s" : "");
        return inspectString($slice.call(str, 0, opts.maxStringLength), opts) + trailer;
      }
      var s = $replace.call($replace.call(str, /(['\\])/g, "\\$1"), /[\x00-\x1f]/g, lowbyte);
      return wrapQuotes(s, "single", opts);
    }
    __name(inspectString, "inspectString");
    function lowbyte(c) {
      var n = c.charCodeAt(0);
      var x = {
        8: "b",
        9: "t",
        10: "n",
        12: "f",
        13: "r"
      }[n];
      if (x) {
        return "\\" + x;
      }
      return "\\x" + (n < 16 ? "0" : "") + $toUpperCase.call(n.toString(16));
    }
    __name(lowbyte, "lowbyte");
    function markBoxed(str) {
      return "Object(" + str + ")";
    }
    __name(markBoxed, "markBoxed");
    function weakCollectionOf(type) {
      return type + " { ? }";
    }
    __name(weakCollectionOf, "weakCollectionOf");
    function collectionOf(type, size, entries, indent) {
      var joinedEntries = indent ? indentedJoin(entries, indent) : $join.call(entries, ", ");
      return type + " (" + size + ") {" + joinedEntries + "}";
    }
    __name(collectionOf, "collectionOf");
    function singleLineValues(xs) {
      for (var i = 0; i < xs.length; i++) {
        if (indexOf(xs[i], "\n") >= 0) {
          return false;
        }
      }
      return true;
    }
    __name(singleLineValues, "singleLineValues");
    function getIndent(opts, depth) {
      var baseIndent;
      if (opts.indent === "	") {
        baseIndent = "	";
      } else if (typeof opts.indent === "number" && opts.indent > 0) {
        baseIndent = $join.call(Array(opts.indent + 1), " ");
      } else {
        return null;
      }
      return {
        base: baseIndent,
        prev: $join.call(Array(depth + 1), baseIndent)
      };
    }
    __name(getIndent, "getIndent");
    function indentedJoin(xs, indent) {
      if (xs.length === 0) {
        return "";
      }
      var lineJoiner = "\n" + indent.prev + indent.base;
      return lineJoiner + $join.call(xs, "," + lineJoiner) + "\n" + indent.prev;
    }
    __name(indentedJoin, "indentedJoin");
    function arrObjKeys(obj, inspect) {
      var isArr = isArray(obj);
      var xs = [];
      if (isArr) {
        xs.length = obj.length;
        for (var i = 0; i < obj.length; i++) {
          xs[i] = has(obj, i) ? inspect(obj[i], obj) : "";
        }
      }
      var syms = typeof gOPS === "function" ? gOPS(obj) : [];
      var symMap;
      if (hasShammedSymbols) {
        symMap = {};
        for (var k = 0; k < syms.length; k++) {
          symMap["$" + syms[k]] = syms[k];
        }
      }
      for (var key in obj) {
        if (!has(obj, key)) {
          continue;
        }
        if (isArr && String(Number(key)) === key && key < obj.length) {
          continue;
        }
        if (hasShammedSymbols && symMap["$" + key] instanceof Symbol) {
          continue;
        } else if ($test.call(/[^\w$]/, key)) {
          xs.push(inspect(key, obj) + ": " + inspect(obj[key], obj));
        } else {
          xs.push(key + ": " + inspect(obj[key], obj));
        }
      }
      if (typeof gOPS === "function") {
        for (var j = 0; j < syms.length; j++) {
          if (isEnumerable.call(obj, syms[j])) {
            xs.push("[" + inspect(syms[j]) + "]: " + inspect(obj[syms[j]], obj));
          }
        }
      }
      return xs;
    }
    __name(arrObjKeys, "arrObjKeys");
  }
});

// node_modules/side-channel/index.js
var require_side_channel = __commonJS({
  "node_modules/side-channel/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var GetIntrinsic = require_get_intrinsic();
    var callBound = require_callBound();
    var inspect = require_object_inspect();
    var $TypeError = require_type();
    var $WeakMap = GetIntrinsic("%WeakMap%", true);
    var $Map = GetIntrinsic("%Map%", true);
    var $weakMapGet = callBound("WeakMap.prototype.get", true);
    var $weakMapSet = callBound("WeakMap.prototype.set", true);
    var $weakMapHas = callBound("WeakMap.prototype.has", true);
    var $mapGet = callBound("Map.prototype.get", true);
    var $mapSet = callBound("Map.prototype.set", true);
    var $mapHas = callBound("Map.prototype.has", true);
    var listGetNode = /* @__PURE__ */ __name(function(list, key) {
      var prev = list;
      var curr;
      for (; (curr = prev.next) !== null; prev = curr) {
        if (curr.key === key) {
          prev.next = curr.next;
          curr.next = /** @type {NonNullable<typeof list.next>} */
          list.next;
          list.next = curr;
          return curr;
        }
      }
    }, "listGetNode");
    var listGet = /* @__PURE__ */ __name(function(objects, key) {
      var node = listGetNode(objects, key);
      return node && node.value;
    }, "listGet");
    var listSet = /* @__PURE__ */ __name(function(objects, key, value) {
      var node = listGetNode(objects, key);
      if (node) {
        node.value = value;
      } else {
        objects.next = /** @type {import('.').ListNode<typeof value>} */
        {
          // eslint-disable-line no-param-reassign, no-extra-parens
          key,
          next: objects.next,
          value
        };
      }
    }, "listSet");
    var listHas = /* @__PURE__ */ __name(function(objects, key) {
      return !!listGetNode(objects, key);
    }, "listHas");
    module2.exports = /* @__PURE__ */ __name(function getSideChannel() {
      var $wm;
      var $m;
      var $o;
      var channel = {
        assert: function(key) {
          if (!channel.has(key)) {
            throw new $TypeError("Side channel does not contain " + inspect(key));
          }
        },
        get: function(key) {
          if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
            if ($wm) {
              return $weakMapGet($wm, key);
            }
          } else if ($Map) {
            if ($m) {
              return $mapGet($m, key);
            }
          } else {
            if ($o) {
              return listGet($o, key);
            }
          }
        },
        has: function(key) {
          if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
            if ($wm) {
              return $weakMapHas($wm, key);
            }
          } else if ($Map) {
            if ($m) {
              return $mapHas($m, key);
            }
          } else {
            if ($o) {
              return listHas($o, key);
            }
          }
          return false;
        },
        set: function(key, value) {
          if ($WeakMap && key && (typeof key === "object" || typeof key === "function")) {
            if (!$wm) {
              $wm = new $WeakMap();
            }
            $weakMapSet($wm, key, value);
          } else if ($Map) {
            if (!$m) {
              $m = new $Map();
            }
            $mapSet($m, key, value);
          } else {
            if (!$o) {
              $o = { key: {}, next: null };
            }
            listSet($o, key, value);
          }
        }
      };
      return channel;
    }, "getSideChannel");
  }
});

// node_modules/qs/lib/formats.js
var require_formats = __commonJS({
  "node_modules/qs/lib/formats.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var replace = String.prototype.replace;
    var percentTwenties = /%20/g;
    var Format = {
      RFC1738: "RFC1738",
      RFC3986: "RFC3986"
    };
    module2.exports = {
      "default": Format.RFC3986,
      formatters: {
        RFC1738: function(value) {
          return replace.call(value, percentTwenties, "+");
        },
        RFC3986: function(value) {
          return String(value);
        }
      },
      RFC1738: Format.RFC1738,
      RFC3986: Format.RFC3986
    };
  }
});

// node_modules/qs/lib/utils.js
var require_utils = __commonJS({
  "node_modules/qs/lib/utils.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var hexTable = function() {
      var array = [];
      for (var i = 0; i < 256; ++i) {
        array.push("%" + ((i < 16 ? "0" : "") + i.toString(16)).toUpperCase());
      }
      return array;
    }();
    var compactQueue = /* @__PURE__ */ __name(function compactQueue2(queue) {
      while (queue.length > 1) {
        var item = queue.pop();
        var obj = item.obj[item.prop];
        if (isArray(obj)) {
          var compacted = [];
          for (var j = 0; j < obj.length; ++j) {
            if (typeof obj[j] !== "undefined") {
              compacted.push(obj[j]);
            }
          }
          item.obj[item.prop] = compacted;
        }
      }
    }, "compactQueue");
    var arrayToObject = /* @__PURE__ */ __name(function arrayToObject2(source, options) {
      var obj = options && options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      for (var i = 0; i < source.length; ++i) {
        if (typeof source[i] !== "undefined") {
          obj[i] = source[i];
        }
      }
      return obj;
    }, "arrayToObject");
    var merge = /* @__PURE__ */ __name(function merge2(target, source, options) {
      if (!source) {
        return target;
      }
      if (typeof source !== "object") {
        if (isArray(target)) {
          target.push(source);
        } else if (target && typeof target === "object") {
          if (options && (options.plainObjects || options.allowPrototypes) || !has.call(Object.prototype, source)) {
            target[source] = true;
          }
        } else {
          return [target, source];
        }
        return target;
      }
      if (!target || typeof target !== "object") {
        return [target].concat(source);
      }
      var mergeTarget = target;
      if (isArray(target) && !isArray(source)) {
        mergeTarget = arrayToObject(target, options);
      }
      if (isArray(target) && isArray(source)) {
        source.forEach(function(item, i) {
          if (has.call(target, i)) {
            var targetItem = target[i];
            if (targetItem && typeof targetItem === "object" && item && typeof item === "object") {
              target[i] = merge2(targetItem, item, options);
            } else {
              target.push(item);
            }
          } else {
            target[i] = item;
          }
        });
        return target;
      }
      return Object.keys(source).reduce(function(acc, key) {
        var value = source[key];
        if (has.call(acc, key)) {
          acc[key] = merge2(acc[key], value, options);
        } else {
          acc[key] = value;
        }
        return acc;
      }, mergeTarget);
    }, "merge");
    var assign = /* @__PURE__ */ __name(function assignSingleSource(target, source) {
      return Object.keys(source).reduce(function(acc, key) {
        acc[key] = source[key];
        return acc;
      }, target);
    }, "assignSingleSource");
    var decode = /* @__PURE__ */ __name(function(str, decoder, charset) {
      var strWithoutPlus = str.replace(/\+/g, " ");
      if (charset === "iso-8859-1") {
        return strWithoutPlus.replace(/%[0-9a-f]{2}/gi, unescape);
      }
      try {
        return decodeURIComponent(strWithoutPlus);
      } catch (e) {
        return strWithoutPlus;
      }
    }, "decode");
    var encode = /* @__PURE__ */ __name(function encode2(str, defaultEncoder, charset, kind, format) {
      if (str.length === 0) {
        return str;
      }
      var string = str;
      if (typeof str === "symbol") {
        string = Symbol.prototype.toString.call(str);
      } else if (typeof str !== "string") {
        string = String(str);
      }
      if (charset === "iso-8859-1") {
        return escape(string).replace(/%u[0-9a-f]{4}/gi, function($0) {
          return "%26%23" + parseInt($0.slice(2), 16) + "%3B";
        });
      }
      var out = "";
      for (var i = 0; i < string.length; ++i) {
        var c = string.charCodeAt(i);
        if (c === 45 || c === 46 || c === 95 || c === 126 || c >= 48 && c <= 57 || c >= 65 && c <= 90 || c >= 97 && c <= 122 || format === formats.RFC1738 && (c === 40 || c === 41)) {
          out += string.charAt(i);
          continue;
        }
        if (c < 128) {
          out = out + hexTable[c];
          continue;
        }
        if (c < 2048) {
          out = out + (hexTable[192 | c >> 6] + hexTable[128 | c & 63]);
          continue;
        }
        if (c < 55296 || c >= 57344) {
          out = out + (hexTable[224 | c >> 12] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63]);
          continue;
        }
        i += 1;
        c = 65536 + ((c & 1023) << 10 | string.charCodeAt(i) & 1023);
        out += hexTable[240 | c >> 18] + hexTable[128 | c >> 12 & 63] + hexTable[128 | c >> 6 & 63] + hexTable[128 | c & 63];
      }
      return out;
    }, "encode");
    var compact = /* @__PURE__ */ __name(function compact2(value) {
      var queue = [{ obj: { o: value }, prop: "o" }];
      var refs = [];
      for (var i = 0; i < queue.length; ++i) {
        var item = queue[i];
        var obj = item.obj[item.prop];
        var keys = Object.keys(obj);
        for (var j = 0; j < keys.length; ++j) {
          var key = keys[j];
          var val = obj[key];
          if (typeof val === "object" && val !== null && refs.indexOf(val) === -1) {
            queue.push({ obj, prop: key });
            refs.push(val);
          }
        }
      }
      compactQueue(queue);
      return value;
    }, "compact");
    var isRegExp = /* @__PURE__ */ __name(function isRegExp2(obj) {
      return Object.prototype.toString.call(obj) === "[object RegExp]";
    }, "isRegExp");
    var isBuffer = /* @__PURE__ */ __name(function isBuffer2(obj) {
      if (!obj || typeof obj !== "object") {
        return false;
      }
      return !!(obj.constructor && obj.constructor.isBuffer && obj.constructor.isBuffer(obj));
    }, "isBuffer");
    var combine = /* @__PURE__ */ __name(function combine2(a, b) {
      return [].concat(a, b);
    }, "combine");
    var maybeMap = /* @__PURE__ */ __name(function maybeMap2(val, fn) {
      if (isArray(val)) {
        var mapped = [];
        for (var i = 0; i < val.length; i += 1) {
          mapped.push(fn(val[i]));
        }
        return mapped;
      }
      return fn(val);
    }, "maybeMap");
    module2.exports = {
      arrayToObject,
      assign,
      combine,
      compact,
      decode,
      encode,
      isBuffer,
      isRegExp,
      maybeMap,
      merge
    };
  }
});

// node_modules/qs/lib/stringify.js
var require_stringify = __commonJS({
  "node_modules/qs/lib/stringify.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var getSideChannel = require_side_channel();
    var utils = require_utils();
    var formats = require_formats();
    var has = Object.prototype.hasOwnProperty;
    var arrayPrefixGenerators = {
      brackets: /* @__PURE__ */ __name(function brackets(prefix) {
        return prefix + "[]";
      }, "brackets"),
      comma: "comma",
      indices: /* @__PURE__ */ __name(function indices(prefix, key) {
        return prefix + "[" + key + "]";
      }, "indices"),
      repeat: /* @__PURE__ */ __name(function repeat(prefix) {
        return prefix;
      }, "repeat")
    };
    var isArray = Array.isArray;
    var push = Array.prototype.push;
    var pushToArray = /* @__PURE__ */ __name(function(arr, valueOrArray) {
      push.apply(arr, isArray(valueOrArray) ? valueOrArray : [valueOrArray]);
    }, "pushToArray");
    var toISO = Date.prototype.toISOString;
    var defaultFormat = formats["default"];
    var defaults = {
      addQueryPrefix: false,
      allowDots: false,
      charset: "utf-8",
      charsetSentinel: false,
      delimiter: "&",
      encode: true,
      encoder: utils.encode,
      encodeValuesOnly: false,
      format: defaultFormat,
      formatter: formats.formatters[defaultFormat],
      // deprecated
      indices: false,
      serializeDate: /* @__PURE__ */ __name(function serializeDate(date) {
        return toISO.call(date);
      }, "serializeDate"),
      skipNulls: false,
      strictNullHandling: false
    };
    var isNonNullishPrimitive = /* @__PURE__ */ __name(function isNonNullishPrimitive2(v) {
      return typeof v === "string" || typeof v === "number" || typeof v === "boolean" || typeof v === "symbol" || typeof v === "bigint";
    }, "isNonNullishPrimitive");
    var sentinel = {};
    var stringify = /* @__PURE__ */ __name(function stringify2(object, prefix, generateArrayPrefix, commaRoundTrip, strictNullHandling, skipNulls, encoder, filter, sort, allowDots, serializeDate, format, formatter, encodeValuesOnly, charset, sideChannel) {
      var obj = object;
      var tmpSc = sideChannel;
      var step = 0;
      var findFlag = false;
      while ((tmpSc = tmpSc.get(sentinel)) !== void 0 && !findFlag) {
        var pos = tmpSc.get(object);
        step += 1;
        if (typeof pos !== "undefined") {
          if (pos === step) {
            throw new RangeError("Cyclic object value");
          } else {
            findFlag = true;
          }
        }
        if (typeof tmpSc.get(sentinel) === "undefined") {
          step = 0;
        }
      }
      if (typeof filter === "function") {
        obj = filter(prefix, obj);
      } else if (obj instanceof Date) {
        obj = serializeDate(obj);
      } else if (generateArrayPrefix === "comma" && isArray(obj)) {
        obj = utils.maybeMap(obj, function(value2) {
          if (value2 instanceof Date) {
            return serializeDate(value2);
          }
          return value2;
        });
      }
      if (obj === null) {
        if (strictNullHandling) {
          return encoder && !encodeValuesOnly ? encoder(prefix, defaults.encoder, charset, "key", format) : prefix;
        }
        obj = "";
      }
      if (isNonNullishPrimitive(obj) || utils.isBuffer(obj)) {
        if (encoder) {
          var keyValue = encodeValuesOnly ? prefix : encoder(prefix, defaults.encoder, charset, "key", format);
          return [formatter(keyValue) + "=" + formatter(encoder(obj, defaults.encoder, charset, "value", format))];
        }
        return [formatter(prefix) + "=" + formatter(String(obj))];
      }
      var values = [];
      if (typeof obj === "undefined") {
        return values;
      }
      var objKeys;
      if (generateArrayPrefix === "comma" && isArray(obj)) {
        if (encodeValuesOnly && encoder) {
          obj = utils.maybeMap(obj, encoder);
        }
        objKeys = [{ value: obj.length > 0 ? obj.join(",") || null : void 0 }];
      } else if (isArray(filter)) {
        objKeys = filter;
      } else {
        var keys = Object.keys(obj);
        objKeys = sort ? keys.sort(sort) : keys;
      }
      var adjustedPrefix = commaRoundTrip && isArray(obj) && obj.length === 1 ? prefix + "[]" : prefix;
      for (var j = 0; j < objKeys.length; ++j) {
        var key = objKeys[j];
        var value = typeof key === "object" && typeof key.value !== "undefined" ? key.value : obj[key];
        if (skipNulls && value === null) {
          continue;
        }
        var keyPrefix = isArray(obj) ? typeof generateArrayPrefix === "function" ? generateArrayPrefix(adjustedPrefix, key) : adjustedPrefix : adjustedPrefix + (allowDots ? "." + key : "[" + key + "]");
        sideChannel.set(object, step);
        var valueSideChannel = getSideChannel();
        valueSideChannel.set(sentinel, sideChannel);
        pushToArray(values, stringify2(
          value,
          keyPrefix,
          generateArrayPrefix,
          commaRoundTrip,
          strictNullHandling,
          skipNulls,
          generateArrayPrefix === "comma" && encodeValuesOnly && isArray(obj) ? null : encoder,
          filter,
          sort,
          allowDots,
          serializeDate,
          format,
          formatter,
          encodeValuesOnly,
          charset,
          valueSideChannel
        ));
      }
      return values;
    }, "stringify");
    var normalizeStringifyOptions = /* @__PURE__ */ __name(function normalizeStringifyOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.encoder !== null && typeof opts.encoder !== "undefined" && typeof opts.encoder !== "function") {
        throw new TypeError("Encoder has to be a function.");
      }
      var charset = opts.charset || defaults.charset;
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var format = formats["default"];
      if (typeof opts.format !== "undefined") {
        if (!has.call(formats.formatters, opts.format)) {
          throw new TypeError("Unknown format option provided.");
        }
        format = opts.format;
      }
      var formatter = formats.formatters[format];
      var filter = defaults.filter;
      if (typeof opts.filter === "function" || isArray(opts.filter)) {
        filter = opts.filter;
      }
      return {
        addQueryPrefix: typeof opts.addQueryPrefix === "boolean" ? opts.addQueryPrefix : defaults.addQueryPrefix,
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        delimiter: typeof opts.delimiter === "undefined" ? defaults.delimiter : opts.delimiter,
        encode: typeof opts.encode === "boolean" ? opts.encode : defaults.encode,
        encoder: typeof opts.encoder === "function" ? opts.encoder : defaults.encoder,
        encodeValuesOnly: typeof opts.encodeValuesOnly === "boolean" ? opts.encodeValuesOnly : defaults.encodeValuesOnly,
        filter,
        format,
        formatter,
        serializeDate: typeof opts.serializeDate === "function" ? opts.serializeDate : defaults.serializeDate,
        skipNulls: typeof opts.skipNulls === "boolean" ? opts.skipNulls : defaults.skipNulls,
        sort: typeof opts.sort === "function" ? opts.sort : null,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeStringifyOptions");
    module2.exports = function(object, opts) {
      var obj = object;
      var options = normalizeStringifyOptions(opts);
      var objKeys;
      var filter;
      if (typeof options.filter === "function") {
        filter = options.filter;
        obj = filter("", obj);
      } else if (isArray(options.filter)) {
        filter = options.filter;
        objKeys = filter;
      }
      var keys = [];
      if (typeof obj !== "object" || obj === null) {
        return "";
      }
      var arrayFormat;
      if (opts && opts.arrayFormat in arrayPrefixGenerators) {
        arrayFormat = opts.arrayFormat;
      } else if (opts && "indices" in opts) {
        arrayFormat = opts.indices ? "indices" : "repeat";
      } else {
        arrayFormat = "indices";
      }
      var generateArrayPrefix = arrayPrefixGenerators[arrayFormat];
      if (opts && "commaRoundTrip" in opts && typeof opts.commaRoundTrip !== "boolean") {
        throw new TypeError("`commaRoundTrip` must be a boolean, or absent");
      }
      var commaRoundTrip = generateArrayPrefix === "comma" && opts && opts.commaRoundTrip;
      if (!objKeys) {
        objKeys = Object.keys(obj);
      }
      if (options.sort) {
        objKeys.sort(options.sort);
      }
      var sideChannel = getSideChannel();
      for (var i = 0; i < objKeys.length; ++i) {
        var key = objKeys[i];
        if (options.skipNulls && obj[key] === null) {
          continue;
        }
        pushToArray(keys, stringify(
          obj[key],
          key,
          generateArrayPrefix,
          commaRoundTrip,
          options.strictNullHandling,
          options.skipNulls,
          options.encode ? options.encoder : null,
          options.filter,
          options.sort,
          options.allowDots,
          options.serializeDate,
          options.format,
          options.formatter,
          options.encodeValuesOnly,
          options.charset,
          sideChannel
        ));
      }
      var joined = keys.join(options.delimiter);
      var prefix = options.addQueryPrefix === true ? "?" : "";
      if (options.charsetSentinel) {
        if (options.charset === "iso-8859-1") {
          prefix += "utf8=%26%2310003%3B&";
        } else {
          prefix += "utf8=%E2%9C%93&";
        }
      }
      return joined.length > 0 ? prefix + joined : "";
    };
  }
});

// node_modules/qs/lib/parse.js
var require_parse = __commonJS({
  "node_modules/qs/lib/parse.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var utils = require_utils();
    var has = Object.prototype.hasOwnProperty;
    var isArray = Array.isArray;
    var defaults = {
      allowDots: false,
      allowPrototypes: false,
      allowSparse: false,
      arrayLimit: 20,
      charset: "utf-8",
      charsetSentinel: false,
      comma: false,
      decoder: utils.decode,
      delimiter: "&",
      depth: 5,
      ignoreQueryPrefix: false,
      interpretNumericEntities: false,
      parameterLimit: 1e3,
      parseArrays: true,
      plainObjects: false,
      strictNullHandling: false
    };
    var interpretNumericEntities = /* @__PURE__ */ __name(function(str) {
      return str.replace(/&#(\d+);/g, function($0, numberStr) {
        return String.fromCharCode(parseInt(numberStr, 10));
      });
    }, "interpretNumericEntities");
    var parseArrayValue = /* @__PURE__ */ __name(function(val, options) {
      if (val && typeof val === "string" && options.comma && val.indexOf(",") > -1) {
        return val.split(",");
      }
      return val;
    }, "parseArrayValue");
    var isoSentinel = "utf8=%26%2310003%3B";
    var charsetSentinel = "utf8=%E2%9C%93";
    var parseValues = /* @__PURE__ */ __name(function parseQueryStringValues(str, options) {
      var obj = { __proto__: null };
      var cleanStr = options.ignoreQueryPrefix ? str.replace(/^\?/, "") : str;
      var limit = options.parameterLimit === Infinity ? void 0 : options.parameterLimit;
      var parts = cleanStr.split(options.delimiter, limit);
      var skipIndex = -1;
      var i;
      var charset = options.charset;
      if (options.charsetSentinel) {
        for (i = 0; i < parts.length; ++i) {
          if (parts[i].indexOf("utf8=") === 0) {
            if (parts[i] === charsetSentinel) {
              charset = "utf-8";
            } else if (parts[i] === isoSentinel) {
              charset = "iso-8859-1";
            }
            skipIndex = i;
            i = parts.length;
          }
        }
      }
      for (i = 0; i < parts.length; ++i) {
        if (i === skipIndex) {
          continue;
        }
        var part = parts[i];
        var bracketEqualsPos = part.indexOf("]=");
        var pos = bracketEqualsPos === -1 ? part.indexOf("=") : bracketEqualsPos + 1;
        var key, val;
        if (pos === -1) {
          key = options.decoder(part, defaults.decoder, charset, "key");
          val = options.strictNullHandling ? null : "";
        } else {
          key = options.decoder(part.slice(0, pos), defaults.decoder, charset, "key");
          val = utils.maybeMap(
            parseArrayValue(part.slice(pos + 1), options),
            function(encodedVal) {
              return options.decoder(encodedVal, defaults.decoder, charset, "value");
            }
          );
        }
        if (val && options.interpretNumericEntities && charset === "iso-8859-1") {
          val = interpretNumericEntities(val);
        }
        if (part.indexOf("[]=") > -1) {
          val = isArray(val) ? [val] : val;
        }
        if (has.call(obj, key)) {
          obj[key] = utils.combine(obj[key], val);
        } else {
          obj[key] = val;
        }
      }
      return obj;
    }, "parseQueryStringValues");
    var parseObject = /* @__PURE__ */ __name(function(chain, val, options, valuesParsed) {
      var leaf = valuesParsed ? val : parseArrayValue(val, options);
      for (var i = chain.length - 1; i >= 0; --i) {
        var obj;
        var root = chain[i];
        if (root === "[]" && options.parseArrays) {
          obj = [].concat(leaf);
        } else {
          obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
          var cleanRoot = root.charAt(0) === "[" && root.charAt(root.length - 1) === "]" ? root.slice(1, -1) : root;
          var index = parseInt(cleanRoot, 10);
          if (!options.parseArrays && cleanRoot === "") {
            obj = { 0: leaf };
          } else if (!isNaN(index) && root !== cleanRoot && String(index) === cleanRoot && index >= 0 && (options.parseArrays && index <= options.arrayLimit)) {
            obj = [];
            obj[index] = leaf;
          } else if (cleanRoot !== "__proto__") {
            obj[cleanRoot] = leaf;
          }
        }
        leaf = obj;
      }
      return leaf;
    }, "parseObject");
    var parseKeys = /* @__PURE__ */ __name(function parseQueryStringKeys(givenKey, val, options, valuesParsed) {
      if (!givenKey) {
        return;
      }
      var key = options.allowDots ? givenKey.replace(/\.([^.[]+)/g, "[$1]") : givenKey;
      var brackets = /(\[[^[\]]*])/;
      var child = /(\[[^[\]]*])/g;
      var segment = options.depth > 0 && brackets.exec(key);
      var parent = segment ? key.slice(0, segment.index) : key;
      var keys = [];
      if (parent) {
        if (!options.plainObjects && has.call(Object.prototype, parent)) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(parent);
      }
      var i = 0;
      while (options.depth > 0 && (segment = child.exec(key)) !== null && i < options.depth) {
        i += 1;
        if (!options.plainObjects && has.call(Object.prototype, segment[1].slice(1, -1))) {
          if (!options.allowPrototypes) {
            return;
          }
        }
        keys.push(segment[1]);
      }
      if (segment) {
        keys.push("[" + key.slice(segment.index) + "]");
      }
      return parseObject(keys, val, options, valuesParsed);
    }, "parseQueryStringKeys");
    var normalizeParseOptions = /* @__PURE__ */ __name(function normalizeParseOptions2(opts) {
      if (!opts) {
        return defaults;
      }
      if (opts.decoder !== null && opts.decoder !== void 0 && typeof opts.decoder !== "function") {
        throw new TypeError("Decoder has to be a function.");
      }
      if (typeof opts.charset !== "undefined" && opts.charset !== "utf-8" && opts.charset !== "iso-8859-1") {
        throw new TypeError("The charset option must be either utf-8, iso-8859-1, or undefined");
      }
      var charset = typeof opts.charset === "undefined" ? defaults.charset : opts.charset;
      return {
        allowDots: typeof opts.allowDots === "undefined" ? defaults.allowDots : !!opts.allowDots,
        allowPrototypes: typeof opts.allowPrototypes === "boolean" ? opts.allowPrototypes : defaults.allowPrototypes,
        allowSparse: typeof opts.allowSparse === "boolean" ? opts.allowSparse : defaults.allowSparse,
        arrayLimit: typeof opts.arrayLimit === "number" ? opts.arrayLimit : defaults.arrayLimit,
        charset,
        charsetSentinel: typeof opts.charsetSentinel === "boolean" ? opts.charsetSentinel : defaults.charsetSentinel,
        comma: typeof opts.comma === "boolean" ? opts.comma : defaults.comma,
        decoder: typeof opts.decoder === "function" ? opts.decoder : defaults.decoder,
        delimiter: typeof opts.delimiter === "string" || utils.isRegExp(opts.delimiter) ? opts.delimiter : defaults.delimiter,
        // eslint-disable-next-line no-implicit-coercion, no-extra-parens
        depth: typeof opts.depth === "number" || opts.depth === false ? +opts.depth : defaults.depth,
        ignoreQueryPrefix: opts.ignoreQueryPrefix === true,
        interpretNumericEntities: typeof opts.interpretNumericEntities === "boolean" ? opts.interpretNumericEntities : defaults.interpretNumericEntities,
        parameterLimit: typeof opts.parameterLimit === "number" ? opts.parameterLimit : defaults.parameterLimit,
        parseArrays: opts.parseArrays !== false,
        plainObjects: typeof opts.plainObjects === "boolean" ? opts.plainObjects : defaults.plainObjects,
        strictNullHandling: typeof opts.strictNullHandling === "boolean" ? opts.strictNullHandling : defaults.strictNullHandling
      };
    }, "normalizeParseOptions");
    module2.exports = function(str, opts) {
      var options = normalizeParseOptions(opts);
      if (str === "" || str === null || typeof str === "undefined") {
        return options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      }
      var tempObj = typeof str === "string" ? parseValues(str, options) : str;
      var obj = options.plainObjects ? /* @__PURE__ */ Object.create(null) : {};
      var keys = Object.keys(tempObj);
      for (var i = 0; i < keys.length; ++i) {
        var key = keys[i];
        var newObj = parseKeys(key, tempObj[key], options, typeof str === "string");
        obj = utils.merge(obj, newObj, options);
      }
      if (options.allowSparse === true) {
        return obj;
      }
      return utils.compact(obj);
    };
  }
});

// node_modules/qs/lib/index.js
var require_lib = __commonJS({
  "node_modules/qs/lib/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var stringify = require_stringify();
    var parse = require_parse();
    var formats = require_formats();
    module2.exports = {
      formats,
      parse,
      stringify
    };
  }
});

// node_modules/requires-port/index.js
var require_requires_port = __commonJS({
  "node_modules/requires-port/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    module2.exports = /* @__PURE__ */ __name(function required(port, protocol) {
      protocol = protocol.split(":")[0];
      port = +port;
      if (!port)
        return false;
      switch (protocol) {
        case "http":
        case "ws":
          return port !== 80;
        case "https":
        case "wss":
          return port !== 443;
        case "ftp":
          return port !== 21;
        case "gopher":
          return port !== 70;
        case "file":
          return false;
      }
      return port !== 0;
    }, "required");
  }
});

// node_modules/querystringify/index.js
var require_querystringify = __commonJS({
  "node_modules/querystringify/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var has = Object.prototype.hasOwnProperty;
    var undef;
    function decode(input) {
      try {
        return decodeURIComponent(input.replace(/\+/g, " "));
      } catch (e) {
        return null;
      }
    }
    __name(decode, "decode");
    function encode(input) {
      try {
        return encodeURIComponent(input);
      } catch (e) {
        return null;
      }
    }
    __name(encode, "encode");
    function querystring(query) {
      var parser = /([^=?#&]+)=?([^&]*)/g, result = {}, part;
      while (part = parser.exec(query)) {
        var key = decode(part[1]), value = decode(part[2]);
        if (key === null || value === null || key in result)
          continue;
        result[key] = value;
      }
      return result;
    }
    __name(querystring, "querystring");
    function querystringify(obj, prefix) {
      prefix = prefix || "";
      var pairs = [], value, key;
      if ("string" !== typeof prefix)
        prefix = "?";
      for (key in obj) {
        if (has.call(obj, key)) {
          value = obj[key];
          if (!value && (value === null || value === undef || isNaN(value))) {
            value = "";
          }
          key = encode(key);
          value = encode(value);
          if (key === null || value === null)
            continue;
          pairs.push(key + "=" + value);
        }
      }
      return pairs.length ? prefix + pairs.join("&") : "";
    }
    __name(querystringify, "querystringify");
    exports2.stringify = querystringify;
    exports2.parse = querystring;
  }
});

// node_modules/url-parse/index.js
var require_url_parse = __commonJS({
  "node_modules/url-parse/index.js"(exports2, module2) {
    "use strict";
    init_crypto_shim();
    var required = require_requires_port();
    var qs = require_querystringify();
    var controlOrWhitespace = /^[\x00-\x20\u00a0\u1680\u2000-\u200a\u2028\u2029\u202f\u205f\u3000\ufeff]+/;
    var CRHTLF = /[\n\r\t]/g;
    var slashes = /^[A-Za-z][A-Za-z0-9+-.]*:\/\//;
    var port = /:\d+$/;
    var protocolre = /^([a-z][a-z0-9.+-]*:)?(\/\/)?([\\/]+)?([\S\s]*)/i;
    var windowsDriveLetter = /^[a-zA-Z]:/;
    function trimLeft(str) {
      return (str ? str : "").toString().replace(controlOrWhitespace, "");
    }
    __name(trimLeft, "trimLeft");
    var rules = [
      ["#", "hash"],
      // Extract from the back.
      ["?", "query"],
      // Extract from the back.
      /* @__PURE__ */ __name(function sanitize(address, url) {
        return isSpecial(url.protocol) ? address.replace(/\\/g, "/") : address;
      }, "sanitize"),
      ["/", "pathname"],
      // Extract from the back.
      ["@", "auth", 1],
      // Extract from the front.
      [NaN, "host", void 0, 1, 1],
      // Set left over value.
      [/:(\d*)$/, "port", void 0, 1],
      // RegExp the back.
      [NaN, "hostname", void 0, 1, 1]
      // Set left over.
    ];
    var ignore = { hash: 1, query: 1 };
    function lolcation(loc) {
      var globalVar;
      if (typeof window !== "undefined")
        globalVar = window;
      else if (typeof global !== "undefined")
        globalVar = global;
      else if (typeof self !== "undefined")
        globalVar = self;
      else
        globalVar = {};
      var location = globalVar.location || {};
      loc = loc || location;
      var finaldestination = {}, type = typeof loc, key;
      if ("blob:" === loc.protocol) {
        finaldestination = new Url(unescape(loc.pathname), {});
      } else if ("string" === type) {
        finaldestination = new Url(loc, {});
        for (key in ignore)
          delete finaldestination[key];
      } else if ("object" === type) {
        for (key in loc) {
          if (key in ignore)
            continue;
          finaldestination[key] = loc[key];
        }
        if (finaldestination.slashes === void 0) {
          finaldestination.slashes = slashes.test(loc.href);
        }
      }
      return finaldestination;
    }
    __name(lolcation, "lolcation");
    function isSpecial(scheme) {
      return scheme === "file:" || scheme === "ftp:" || scheme === "http:" || scheme === "https:" || scheme === "ws:" || scheme === "wss:";
    }
    __name(isSpecial, "isSpecial");
    function extractProtocol(address, location) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      location = location || {};
      var match = protocolre.exec(address);
      var protocol = match[1] ? match[1].toLowerCase() : "";
      var forwardSlashes = !!match[2];
      var otherSlashes = !!match[3];
      var slashesCount = 0;
      var rest;
      if (forwardSlashes) {
        if (otherSlashes) {
          rest = match[2] + match[3] + match[4];
          slashesCount = match[2].length + match[3].length;
        } else {
          rest = match[2] + match[4];
          slashesCount = match[2].length;
        }
      } else {
        if (otherSlashes) {
          rest = match[3] + match[4];
          slashesCount = match[3].length;
        } else {
          rest = match[4];
        }
      }
      if (protocol === "file:") {
        if (slashesCount >= 2) {
          rest = rest.slice(2);
        }
      } else if (isSpecial(protocol)) {
        rest = match[4];
      } else if (protocol) {
        if (forwardSlashes) {
          rest = rest.slice(2);
        }
      } else if (slashesCount >= 2 && isSpecial(location.protocol)) {
        rest = match[4];
      }
      return {
        protocol,
        slashes: forwardSlashes || isSpecial(protocol),
        slashesCount,
        rest
      };
    }
    __name(extractProtocol, "extractProtocol");
    function resolve(relative, base) {
      if (relative === "")
        return base;
      var path = (base || "/").split("/").slice(0, -1).concat(relative.split("/")), i = path.length, last = path[i - 1], unshift = false, up = 0;
      while (i--) {
        if (path[i] === ".") {
          path.splice(i, 1);
        } else if (path[i] === "..") {
          path.splice(i, 1);
          up++;
        } else if (up) {
          if (i === 0)
            unshift = true;
          path.splice(i, 1);
          up--;
        }
      }
      if (unshift)
        path.unshift("");
      if (last === "." || last === "..")
        path.push("");
      return path.join("/");
    }
    __name(resolve, "resolve");
    function Url(address, location, parser) {
      address = trimLeft(address);
      address = address.replace(CRHTLF, "");
      if (!(this instanceof Url)) {
        return new Url(address, location, parser);
      }
      var relative, extracted, parse, instruction, index, key, instructions = rules.slice(), type = typeof location, url = this, i = 0;
      if ("object" !== type && "string" !== type) {
        parser = location;
        location = null;
      }
      if (parser && "function" !== typeof parser)
        parser = qs.parse;
      location = lolcation(location);
      extracted = extractProtocol(address || "", location);
      relative = !extracted.protocol && !extracted.slashes;
      url.slashes = extracted.slashes || relative && location.slashes;
      url.protocol = extracted.protocol || location.protocol || "";
      address = extracted.rest;
      if (extracted.protocol === "file:" && (extracted.slashesCount !== 2 || windowsDriveLetter.test(address)) || !extracted.slashes && (extracted.protocol || extracted.slashesCount < 2 || !isSpecial(url.protocol))) {
        instructions[3] = [/(.*)/, "pathname"];
      }
      for (; i < instructions.length; i++) {
        instruction = instructions[i];
        if (typeof instruction === "function") {
          address = instruction(address, url);
          continue;
        }
        parse = instruction[0];
        key = instruction[1];
        if (parse !== parse) {
          url[key] = address;
        } else if ("string" === typeof parse) {
          index = parse === "@" ? address.lastIndexOf(parse) : address.indexOf(parse);
          if (~index) {
            if ("number" === typeof instruction[2]) {
              url[key] = address.slice(0, index);
              address = address.slice(index + instruction[2]);
            } else {
              url[key] = address.slice(index);
              address = address.slice(0, index);
            }
          }
        } else if (index = parse.exec(address)) {
          url[key] = index[1];
          address = address.slice(0, index.index);
        }
        url[key] = url[key] || (relative && instruction[3] ? location[key] || "" : "");
        if (instruction[4])
          url[key] = url[key].toLowerCase();
      }
      if (parser)
        url.query = parser(url.query);
      if (relative && location.slashes && url.pathname.charAt(0) !== "/" && (url.pathname !== "" || location.pathname !== "")) {
        url.pathname = resolve(url.pathname, location.pathname);
      }
      if (url.pathname.charAt(0) !== "/" && isSpecial(url.protocol)) {
        url.pathname = "/" + url.pathname;
      }
      if (!required(url.port, url.protocol)) {
        url.host = url.hostname;
        url.port = "";
      }
      url.username = url.password = "";
      if (url.auth) {
        index = url.auth.indexOf(":");
        if (~index) {
          url.username = url.auth.slice(0, index);
          url.username = encodeURIComponent(decodeURIComponent(url.username));
          url.password = url.auth.slice(index + 1);
          url.password = encodeURIComponent(decodeURIComponent(url.password));
        } else {
          url.username = encodeURIComponent(decodeURIComponent(url.auth));
        }
        url.auth = url.password ? url.username + ":" + url.password : url.username;
      }
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
    }
    __name(Url, "Url");
    function set(part, value, fn) {
      var url = this;
      switch (part) {
        case "query":
          if ("string" === typeof value && value.length) {
            value = (fn || qs.parse)(value);
          }
          url[part] = value;
          break;
        case "port":
          url[part] = value;
          if (!required(value, url.protocol)) {
            url.host = url.hostname;
            url[part] = "";
          } else if (value) {
            url.host = url.hostname + ":" + value;
          }
          break;
        case "hostname":
          url[part] = value;
          if (url.port)
            value += ":" + url.port;
          url.host = value;
          break;
        case "host":
          url[part] = value;
          if (port.test(value)) {
            value = value.split(":");
            url.port = value.pop();
            url.hostname = value.join(":");
          } else {
            url.hostname = value;
            url.port = "";
          }
          break;
        case "protocol":
          url.protocol = value.toLowerCase();
          url.slashes = !fn;
          break;
        case "pathname":
        case "hash":
          if (value) {
            var char = part === "pathname" ? "/" : "#";
            url[part] = value.charAt(0) !== char ? char + value : value;
          } else {
            url[part] = value;
          }
          break;
        case "username":
        case "password":
          url[part] = encodeURIComponent(value);
          break;
        case "auth":
          var index = value.indexOf(":");
          if (~index) {
            url.username = value.slice(0, index);
            url.username = encodeURIComponent(decodeURIComponent(url.username));
            url.password = value.slice(index + 1);
            url.password = encodeURIComponent(decodeURIComponent(url.password));
          } else {
            url.username = encodeURIComponent(decodeURIComponent(value));
          }
      }
      for (var i = 0; i < rules.length; i++) {
        var ins = rules[i];
        if (ins[4])
          url[ins[1]] = url[ins[1]].toLowerCase();
      }
      url.auth = url.password ? url.username + ":" + url.password : url.username;
      url.origin = url.protocol !== "file:" && isSpecial(url.protocol) && url.host ? url.protocol + "//" + url.host : "null";
      url.href = url.toString();
      return url;
    }
    __name(set, "set");
    function toString(stringify) {
      if (!stringify || "function" !== typeof stringify)
        stringify = qs.stringify;
      var query, url = this, host = url.host, protocol = url.protocol;
      if (protocol && protocol.charAt(protocol.length - 1) !== ":")
        protocol += ":";
      var result = protocol + (url.protocol && url.slashes || isSpecial(url.protocol) ? "//" : "");
      if (url.username) {
        result += url.username;
        if (url.password)
          result += ":" + url.password;
        result += "@";
      } else if (url.password) {
        result += ":" + url.password;
        result += "@";
      } else if (url.protocol !== "file:" && isSpecial(url.protocol) && !host && url.pathname !== "/") {
        result += "@";
      }
      if (host[host.length - 1] === ":" || port.test(url.hostname) && !url.port) {
        host += ":";
      }
      result += host + url.pathname;
      query = "object" === typeof url.query ? stringify(url.query) : url.query;
      if (query)
        result += "?" !== query.charAt(0) ? "?" + query : query;
      if (url.hash)
        result += url.hash;
      return result;
    }
    __name(toString, "toString");
    Url.prototype = { set, toString };
    Url.extractProtocol = extractProtocol;
    Url.location = lolcation;
    Url.trimLeft = trimLeft;
    Url.qs = qs;
    module2.exports = Url;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/url.js
var require_url = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/url.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.join = exports2.getQueryParams = exports2.withQueryParams = void 0;
    var ensure_1 = require_ensure();
    var qs_1 = __importDefault(require_lib());
    var url_parse_1 = __importDefault(require_url_parse());
    function withQueryParams(url, params) {
      if (!params) {
        return url;
      }
      const parsedUrl = (0, url_parse_1.default)(url);
      const updatedParams = Object.assign({}, qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true }), params);
      parsedUrl.set("query", qs_1.default.stringify(JSON.parse(JSON.stringify(updatedParams)), { addQueryPrefix: true }));
      return parsedUrl.toString();
    }
    __name(withQueryParams, "withQueryParams");
    exports2.withQueryParams = withQueryParams;
    function getQueryParams(url) {
      const parsedUrl = (0, url_parse_1.default)(url);
      return qs_1.default.parse(parsedUrl.query, { ignoreQueryPrefix: true });
    }
    __name(getQueryParams, "getQueryParams");
    exports2.getQueryParams = getQueryParams;
    function join(...tokens) {
      if (!tokens || !tokens.length) {
        return "";
      }
      const combinedTokens = [];
      for (const token of tokens) {
        (0, ensure_1.ensureNonEmptyString)(token);
        if (combinedTokens.length === 0) {
          combinedTokens.push(token);
        } else {
          combinedTokens.push(token.replace(/^\/+/, ""));
        }
        if (!token.endsWith("/")) {
          combinedTokens.push("/");
        }
      }
      const combined = combinedTokens.join("");
      if (!tokens[tokens.length - 1].endsWith("/")) {
        return combined.slice(0, combined.length - 1);
      }
      return combined;
    }
    __name(join, "join");
    exports2.join = join;
  }
});

// node_modules/@codahq/packs-sdk/dist/handler_templates.js
var require_handler_templates = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/handler_templates.js"(exports2) {
    "use strict";
    init_crypto_shim();
    var __importDefault = exports2 && exports2.__importDefault || function(mod) {
      return mod && mod.__esModule ? mod : { "default": mod };
    };
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.generateObjectResponseHandler = exports2.untransformKeys = exports2.untransformBody = exports2.transformBody = exports2.generateRequestHandler = void 0;
    var clone_1 = __importDefault(require_clone());
    var object_utils_1 = require_object_utils();
    var ensure_1 = require_ensure();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var url_1 = require_url();
    function generateParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = val;
      });
      return map;
    }
    __name(generateParamMap, "generateParamMap");
    function generateQueryParamMap(keys, nameToValueMap, optionalNames) {
      const map = {};
      keys.forEach((key) => {
        let val = nameToValueMap[key];
        if (typeof val === "undefined") {
          if (optionalNames && optionalNames.has(key)) {
            return;
          }
          val = "";
        }
        map[key] = encodeURIComponent(String(val));
      });
      return map;
    }
    __name(generateQueryParamMap, "generateQueryParamMap");
    function formatString(template, params) {
      let result = template;
      for (const [key, value] of Object.entries(params)) {
        result = result.replace(`{${key}}`, value);
      }
      return result;
    }
    __name(formatString, "formatString");
    function generateRequestHandler(request, parameters) {
      const { url, queryParams, nameMapping: paramNameMapping, bodyTemplate, bodyParams, method, headers, transforms } = request;
      const indexToNameMap = /* @__PURE__ */ new Map();
      const names = /* @__PURE__ */ new Set();
      const optionalNames = /* @__PURE__ */ new Set();
      parameters.forEach((arg, index) => {
        const name = paramNameMapping && paramNameMapping[arg.name] || arg.name;
        if (names.has(name)) {
          throw new Error(`Duplicate name ${name} detected`);
        }
        names.add(name);
        if (arg.optional) {
          optionalNames.add(name);
        }
        indexToNameMap.set(index, name);
      });
      const hasQueryParams = Boolean(queryParams && queryParams.length);
      const hasBodyParams = Boolean(bodyParams && bodyParams.length);
      return /* @__PURE__ */ __name(function requestHandler(params) {
        const nameMapping = {};
        params.forEach((param, index) => {
          const paramName = (0, ensure_1.ensureExists)(indexToNameMap.get(index));
          const paramTransform = transforms ? transforms[paramName] : void 0;
          if (paramTransform) {
            const transformResult = paramTransform(param);
            if (transformResult && typeof transformResult === "object") {
              Object.assign(nameMapping, transformResult);
            } else {
              nameMapping[paramName] = transformResult;
            }
          } else {
            nameMapping[paramName] = param;
          }
        });
        const baseUrl = formatString(url, generateQueryParamMap(Object.keys(nameMapping), nameMapping));
        const fullUrl = hasQueryParams ? (0, url_1.withQueryParams)(baseUrl, generateQueryParamMap((0, ensure_1.ensureExists)(queryParams), nameMapping, optionalNames)) : baseUrl;
        let body;
        if (bodyTemplate) {
          body = (0, clone_1.default)(bodyTemplate);
        }
        if (hasBodyParams) {
          const currentBodyParams = generateParamMap((0, ensure_1.ensureExists)(bodyParams), nameMapping, optionalNames);
          body = body ? { ...body, ...currentBodyParams } : currentBodyParams;
        }
        return {
          url: fullUrl,
          method,
          headers: {
            Accept: "application/json",
            "Content-Type": "application/json",
            ...headers
          },
          body: body ? JSON.stringify(body) : void 0
        };
      }, "requestHandler");
    }
    __name(generateRequestHandler, "generateRequestHandler");
    exports2.generateRequestHandler = generateRequestHandler;
    function mapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const { properties } = schema;
      const remappedKeys = /* @__PURE__ */ new Map();
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(fromKey, [...remappedKeys.get(fromKey) || [], key]);
        }
      }
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const mappedKeys = remappedKeys.get(key) || [key];
        for (const newKey of mappedKeys) {
          if (!schema.properties[newKey] && !schema.includeUnknownProperties) {
            continue;
          }
          remappedObject[newKey] = mappedKeys.length > 1 ? (0, object_utils_1.deepCopy)(obj[key]) : obj[key];
          const keySchema = schema.properties[newKey];
          const currentValue = remappedObject[newKey];
          if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
            remappedObject[newKey] = currentValue.map((val) => mapKeys(val, keySchema.items));
          } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
            remappedObject[newKey] = mapKeys(currentValue, keySchema);
          }
        }
      }
      return remappedObject;
    }
    __name(mapKeys, "mapKeys");
    function transformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => mapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return mapKeys(body, schema);
      }
      return body;
    }
    __name(transformBody, "transformBody");
    exports2.transformBody = transformBody;
    function getUnmapKeyLookup(schema) {
      const remappedKeys = /* @__PURE__ */ new Map();
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return remappedKeys;
      }
      const { properties } = schema;
      for (const key in properties) {
        if (properties.hasOwnProperty(key) && properties[key].fromKey) {
          const fromKey = (0, ensure_1.ensureExists)(properties[key].fromKey);
          remappedKeys.set(key, fromKey);
        }
      }
      return remappedKeys;
    }
    __name(getUnmapKeyLookup, "getUnmapKeyLookup");
    function unmapKeys(obj, schema) {
      if (!(schema && (0, schema_2.isObject)(schema))) {
        return obj;
      }
      const remappedKeys = getUnmapKeyLookup(schema);
      const remappedObject = {};
      for (const key in obj) {
        if (!obj.hasOwnProperty(key)) {
          continue;
        }
        const newKey = remappedKeys.get(key) || key;
        if (!schema.properties[key] && !schema.includeUnknownProperties) {
          continue;
        }
        remappedObject[newKey] = (0, object_utils_1.deepCopy)(obj[key]);
        const keySchema = schema.properties[key];
        const currentValue = remappedObject[newKey];
        if (Array.isArray(currentValue) && (0, schema_1.isArray)(keySchema) && (0, schema_2.isObject)(keySchema.items)) {
          remappedObject[newKey] = currentValue.map((val) => unmapKeys(val, keySchema.items));
        } else if (typeof currentValue === "object" && (0, schema_2.isObject)(keySchema)) {
          remappedObject[newKey] = unmapKeys(currentValue, keySchema);
        }
      }
      return remappedObject;
    }
    __name(unmapKeys, "unmapKeys");
    function untransformBody(body, schema) {
      if ((0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items)) {
        const objects = body;
        const mappedObjs = objects.map((obj) => unmapKeys(obj, schema.items));
        return mappedObjs;
      }
      if ((0, schema_2.isObject)(schema)) {
        return unmapKeys(body, schema);
      }
      return body;
    }
    __name(untransformBody, "untransformBody");
    exports2.untransformBody = untransformBody;
    function untransformKeys(keys, schema) {
      const schemaObject = (0, schema_1.isArray)(schema) && (0, schema_2.isObject)(schema.items) ? schema.items : schema;
      const remappedKeys = getUnmapKeyLookup(schemaObject);
      return keys.map((key) => remappedKeys.get(key) || key);
    }
    __name(untransformKeys, "untransformKeys");
    exports2.untransformKeys = untransformKeys;
    function generateObjectResponseHandler(response) {
      const { projectKey } = response;
      return /* @__PURE__ */ __name(function objectResponseHandler(resp) {
        const { body } = resp;
        if (typeof body !== "object") {
          return body;
        }
        const projectedBody = projectKey ? body[projectKey] : body;
        return projectedBody;
      }, "objectResponseHandler");
    }
    __name(generateObjectResponseHandler, "generateObjectResponseHandler");
    exports2.generateObjectResponseHandler = generateObjectResponseHandler;
  }
});

// node_modules/@codahq/packs-sdk/dist/api.js
var require_api = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/api.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.maybeRewriteConnectionForFormula = exports2.maybeRewriteConnectionForNamedPropertyOptions = exports2.makeEmptyFormula = exports2.makeTranslateObjectFormula = exports2.makeDynamicSyncTable = exports2.makeSyncTableLegacy = exports2.makeSyncTable = exports2.makeObjectFormula = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.simpleAutocomplete = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.normalizePropertyOptionsResults = exports2.makeFormula = exports2.makeStringFormula = exports2.makeNumericFormula = exports2.UpdateOutcome = exports2.isSyncPackFormula = exports2.isStringPackFormula = exports2.isObjectPackFormula = exports2.check = exports2.makeUserVisibleError = exports2.makeFileArrayParameter = exports2.makeFileParameter = exports2.makeImageArrayParameter = exports2.makeImageParameter = exports2.makeHtmlArrayParameter = exports2.makeHtmlParameter = exports2.makeDateArrayParameter = exports2.makeDateParameter = exports2.makeBooleanArrayParameter = exports2.makeBooleanParameter = exports2.makeNumericArrayParameter = exports2.makeNumericParameter = exports2.makeStringArrayParameter = exports2.makeStringParameter = exports2.makeParameter = exports2.wrapGetSchema = exports2.wrapMetadataFunction = exports2.isDynamicSyncTable = exports2.isUserVisibleError = exports2.ResponseSizeTooLargeError = exports2.MissingScopesError = exports2.StatusCodeError = exports2.UserVisibleError = void 0;
    var api_types_1 = require_api_types();
    var api_types_2 = require_api_types();
    var api_types_3 = require_api_types();
    var api_types_4 = require_api_types();
    var api_types_5 = require_api_types();
    var api_types_6 = require_api_types();
    var schema_1 = require_schema();
    var schema_2 = require_schema();
    var ensure_1 = require_ensure();
    var api_types_7 = require_api_types();
    var api_types_8 = require_api_types();
    var object_utils_1 = require_object_utils();
    var ensure_2 = require_ensure();
    var api_types_9 = require_api_types();
    var handler_templates_1 = require_handler_templates();
    var handler_templates_2 = require_handler_templates();
    var api_types_10 = require_api_types();
    var api_types_11 = require_api_types();
    var object_utils_2 = require_object_utils();
    var schema_3 = require_schema();
    var schema_4 = require_schema();
    var schema_5 = require_schema();
    var schema_6 = require_schema();
    var api_types_12 = require_api_types();
    var migration_1 = require_migration();
    var api_types_13 = require_api_types();
    var schema_7 = require_schema();
    var _UserVisibleError = class _UserVisibleError extends Error {
      /**
       * Use to construct a user-visible error.
       */
      constructor(message, internalError) {
        super(message);
        this.isUserVisible = true;
        this.internalError = internalError;
      }
    };
    __name(_UserVisibleError, "UserVisibleError");
    var UserVisibleError = _UserVisibleError;
    exports2.UserVisibleError = UserVisibleError;
    var _StatusCodeError = class _StatusCodeError extends Error {
      /** @hidden */
      constructor(statusCode, body, options, response) {
        super(`${statusCode} - ${JSON.stringify(body)}`);
        this.name = "StatusCodeError";
        this.statusCode = statusCode;
        this.body = body;
        this.error = body;
        this.options = options;
        let responseBody = response === null || response === void 0 ? void 0 : response.body;
        if (typeof responseBody === "object") {
          responseBody = JSON.stringify(responseBody);
        }
        this.response = { ...response, body: responseBody };
      }
      /** Returns if the error is an instance of StatusCodeError. Note that `instanceof` may not work. */
      static isStatusCodeError(err) {
        return "name" in err && err.name === _StatusCodeError.name;
      }
    };
    __name(_StatusCodeError, "StatusCodeError");
    var StatusCodeError = _StatusCodeError;
    exports2.StatusCodeError = StatusCodeError;
    var _MissingScopesError = class _MissingScopesError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Additional permissions are required");
        this.name = "MissingScopesError";
      }
      /** Returns if the error is an instance of MissingScopesError. Note that `instanceof` may not work. */
      static isMissingScopesError(err) {
        return "name" in err && err.name === _MissingScopesError.name;
      }
    };
    __name(_MissingScopesError, "MissingScopesError");
    var MissingScopesError = _MissingScopesError;
    exports2.MissingScopesError = MissingScopesError;
    var _ResponseSizeTooLargeError = class _ResponseSizeTooLargeError extends Error {
      /** @hidden */
      constructor(message) {
        super(message || "Response size too large");
        this.name = "ResponseSizeTooLargeError";
      }
      /** Returns if the error is an instance of ResponseSizeTooLargeError. Note that `instanceof` may not work. */
      static isResponseSizeTooLargeError(err) {
        return "name" in err && err.name === _ResponseSizeTooLargeError.name;
      }
    };
    __name(_ResponseSizeTooLargeError, "ResponseSizeTooLargeError");
    var ResponseSizeTooLargeError = _ResponseSizeTooLargeError;
    exports2.ResponseSizeTooLargeError = ResponseSizeTooLargeError;
    function isUserVisibleError(error) {
      return "isUserVisible" in error && error.isUserVisible;
    }
    __name(isUserVisibleError, "isUserVisibleError");
    exports2.isUserVisibleError = isUserVisibleError;
    function isDynamicSyncTable(syncTable) {
      return "isDynamic" in syncTable;
    }
    __name(isDynamicSyncTable, "isDynamicSyncTable");
    exports2.isDynamicSyncTable = isDynamicSyncTable;
    function wrapMetadataFunction(fnOrFormula) {
      return typeof fnOrFormula === "function" ? makeMetadataFormula(fnOrFormula) : fnOrFormula;
    }
    __name(wrapMetadataFunction, "wrapMetadataFunction");
    exports2.wrapMetadataFunction = wrapMetadataFunction;
    function transformToArraySchema(schema) {
      if ((schema === null || schema === void 0 ? void 0 : schema.type) === schema_2.ValueType.Array) {
        return schema;
      } else {
        return {
          type: schema_2.ValueType.Array,
          items: schema
        };
      }
    }
    __name(transformToArraySchema, "transformToArraySchema");
    function wrapGetSchema(getSchema) {
      if (!getSchema) {
        return;
      }
      return {
        ...getSchema,
        execute(params, context) {
          const schema = getSchema.execute(params, context);
          if ((0, object_utils_2.isPromise)(schema)) {
            return schema.then((value) => transformToArraySchema(value));
          } else {
            return transformToArraySchema(schema);
          }
        }
      };
    }
    __name(wrapGetSchema, "wrapGetSchema");
    exports2.wrapGetSchema = wrapGetSchema;
    function makeParameter2(paramDefinition) {
      const { type, autocomplete: autocompleteDefOrItems, crawlStrategy: crawlStrategyDef, ...rest } = paramDefinition;
      const actualType = api_types_4.ParameterTypeInputMap[type];
      let autocomplete;
      if (Array.isArray(autocompleteDefOrItems)) {
        const autocompleteDef = makeSimpleAutocompleteMetadataFormula(autocompleteDefOrItems);
        autocomplete = wrapMetadataFunction(autocompleteDef);
      } else {
        autocomplete = wrapMetadataFunction(autocompleteDefOrItems);
      }
      let crawlStrategy;
      if (crawlStrategyDef) {
        if (crawlStrategyDef.parentTable) {
          const { tableName, propertyKey, inheritPermissions } = crawlStrategyDef.parentTable;
          crawlStrategy = {
            parentTable: {
              tableName,
              propertyKey: (0, schema_6.normalizeSchemaKey)(propertyKey),
              inheritPermissions
            }
          };
        } else {
          crawlStrategy = crawlStrategyDef;
        }
      }
      return Object.freeze({ ...rest, autocomplete, type: actualType, crawlStrategy });
    }
    __name(makeParameter2, "makeParameter");
    exports2.makeParameter = makeParameter2;
    function makeStringParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.string });
    }
    __name(makeStringParameter, "makeStringParameter");
    exports2.makeStringParameter = makeStringParameter;
    function makeStringArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_13.stringArray });
    }
    __name(makeStringArrayParameter, "makeStringArrayParameter");
    exports2.makeStringArrayParameter = makeStringArrayParameter;
    function makeNumericParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.number });
    }
    __name(makeNumericParameter, "makeNumericParameter");
    exports2.makeNumericParameter = makeNumericParameter;
    function makeNumericArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_12.numberArray });
    }
    __name(makeNumericArrayParameter, "makeNumericArrayParameter");
    exports2.makeNumericArrayParameter = makeNumericArrayParameter;
    function makeBooleanParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.boolean });
    }
    __name(makeBooleanParameter, "makeBooleanParameter");
    exports2.makeBooleanParameter = makeBooleanParameter;
    function makeBooleanArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_7.booleanArray });
    }
    __name(makeBooleanArrayParameter, "makeBooleanArrayParameter");
    exports2.makeBooleanArrayParameter = makeBooleanArrayParameter;
    function makeDateParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.date });
    }
    __name(makeDateParameter, "makeDateParameter");
    exports2.makeDateParameter = makeDateParameter;
    function makeDateArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_8.dateArray });
    }
    __name(makeDateArrayParameter, "makeDateArrayParameter");
    exports2.makeDateArrayParameter = makeDateArrayParameter;
    function makeHtmlParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.html });
    }
    __name(makeHtmlParameter, "makeHtmlParameter");
    exports2.makeHtmlParameter = makeHtmlParameter;
    function makeHtmlArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_10.htmlArray });
    }
    __name(makeHtmlArrayParameter, "makeHtmlArrayParameter");
    exports2.makeHtmlArrayParameter = makeHtmlArrayParameter;
    function makeImageParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.image });
    }
    __name(makeImageParameter, "makeImageParameter");
    exports2.makeImageParameter = makeImageParameter;
    function makeImageArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_11.imageArray });
    }
    __name(makeImageArrayParameter, "makeImageArrayParameter");
    exports2.makeImageArrayParameter = makeImageArrayParameter;
    function makeFileParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_6.Type.file });
    }
    __name(makeFileParameter, "makeFileParameter");
    exports2.makeFileParameter = makeFileParameter;
    function makeFileArrayParameter(name, description, args = {}) {
      return Object.freeze({ ...args, name, description, type: api_types_9.fileArray });
    }
    __name(makeFileArrayParameter, "makeFileArrayParameter");
    exports2.makeFileArrayParameter = makeFileArrayParameter;
    function makeUserVisibleError(msg) {
      return new UserVisibleError(msg);
    }
    __name(makeUserVisibleError, "makeUserVisibleError");
    exports2.makeUserVisibleError = makeUserVisibleError;
    function check(condition, msg) {
      if (!condition) {
        throw makeUserVisibleError(msg);
      }
    }
    __name(check, "check");
    exports2.check = check;
    function isObjectPackFormula(fn) {
      return fn.resultType === api_types_6.Type.object;
    }
    __name(isObjectPackFormula, "isObjectPackFormula");
    exports2.isObjectPackFormula = isObjectPackFormula;
    function isStringPackFormula(fn) {
      return fn.resultType === api_types_6.Type.string;
    }
    __name(isStringPackFormula, "isStringPackFormula");
    exports2.isStringPackFormula = isStringPackFormula;
    function isSyncPackFormula(fn) {
      return Boolean(fn.isSyncFormula);
    }
    __name(isSyncPackFormula, "isSyncPackFormula");
    exports2.isSyncPackFormula = isSyncPackFormula;
    var UpdateOutcome;
    (function(UpdateOutcome2) {
      UpdateOutcome2["Success"] = "success";
      UpdateOutcome2["Error"] = "error";
    })(UpdateOutcome || (exports2.UpdateOutcome = UpdateOutcome = {}));
    function makeNumericFormula(definition) {
      return Object.assign({}, definition, { resultType: api_types_6.Type.number });
    }
    __name(makeNumericFormula, "makeNumericFormula");
    exports2.makeNumericFormula = makeNumericFormula;
    function makeStringFormula(definition) {
      const { response } = definition;
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.string,
        ...response && { schema: response.schema }
      });
    }
    __name(makeStringFormula, "makeStringFormula");
    exports2.makeStringFormula = makeStringFormula;
    function makeFormula(fullDefinition) {
      let formula;
      switch (fullDefinition.resultType) {
        case schema_2.ValueType.String: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          (0, ensure_1.assertCondition)(codaType !== schema_1.ValueHintType.SelectList, "ValueHintType.SelectList is not supported for formula result types.");
          const stringFormula = {
            ...rest,
            resultType: api_types_6.Type.string,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.String, codaType } : void 0)
          };
          formula = stringFormula;
          break;
        }
        case schema_2.ValueType.Number: {
          const def = {
            ...fullDefinition,
            codaType: "codaType" in fullDefinition ? fullDefinition.codaType : void 0,
            formulaSchema: "schema" in fullDefinition ? fullDefinition.schema : void 0
          };
          const { onError: _, resultType: unused, codaType, formulaSchema, ...rest } = def;
          const numericFormula = {
            ...rest,
            resultType: api_types_6.Type.number,
            schema: formulaSchema || (codaType ? { type: schema_2.ValueType.Number, codaType } : void 0)
          };
          formula = numericFormula;
          break;
        }
        case schema_2.ValueType.Boolean: {
          const { onError: _, resultType: unused, ...rest } = fullDefinition;
          const booleanFormula = {
            ...rest,
            resultType: api_types_6.Type.boolean
          };
          formula = booleanFormula;
          break;
        }
        case schema_2.ValueType.Array: {
          const { onError: _, resultType: unused, items, ...rest } = fullDefinition;
          const arrayFormula = {
            ...rest,
            // TypeOf<SchemaType<ArraySchema<SchemaT>>> is always Type.object but TS can't infer this.
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)({ type: schema_2.ValueType.Array, items }))
          };
          formula = arrayFormula;
          break;
        }
        case schema_2.ValueType.Object: {
          const { onError: _, resultType: unused, schema, ...rest } = fullDefinition;
          const objectFormula = {
            ...rest,
            resultType: api_types_6.Type.object,
            // The deepCopy() is here to drop property option functions, which have no effect on non-sync formulas.
            schema: (0, object_utils_1.deepCopy)((0, schema_5.normalizeSchema)(schema))
          };
          formula = objectFormula;
          break;
        }
        default:
          return (0, ensure_2.ensureUnreachable)(fullDefinition);
      }
      const onError = fullDefinition.onError;
      if (onError) {
        const wrappedExecute = formula.execute;
        formula.execute = async function(params, context) {
          try {
            return await wrappedExecute(params, context);
          } catch (err) {
            return onError(err);
          }
        };
      }
      return maybeRewriteConnectionForFormula(formula, fullDefinition.connectionRequirement);
    }
    __name(makeFormula, "makeFormula");
    exports2.makeFormula = makeFormula;
    function normalizePropertyOptionsResultsArray(results) {
      return results.map((r) => {
        if (typeof r === "object" && Object.keys(r).length === 2 && "display" in r && "value" in r) {
          return { display: r.display, value: r.value };
        }
        return { display: void 0, value: r };
      });
    }
    __name(normalizePropertyOptionsResultsArray, "normalizePropertyOptionsResultsArray");
    function normalizePropertyOptionsResults(results) {
      if (Array.isArray(results)) {
        return {
          results: normalizePropertyOptionsResultsArray(results)
        };
      }
      const { result: resultsArray, ...otherProps } = results;
      return {
        results: normalizePropertyOptionsResultsArray(resultsArray),
        ...otherProps
      };
    }
    __name(normalizePropertyOptionsResults, "normalizePropertyOptionsResults");
    exports2.normalizePropertyOptionsResults = normalizePropertyOptionsResults;
    function makeMetadataFormula(execute, options) {
      return makeObjectFormula({
        name: "getMetadata",
        description: "Gets metadata",
        // Formula context is serialized here because we do not want to pass objects into
        // regular pack functions (which this is)
        execute([search, serializedFormulaContext], context) {
          let formulaContext = {};
          try {
            formulaContext = JSON.parse(serializedFormulaContext || "");
          } catch (err) {
          }
          return execute(context, search, formulaContext);
        },
        parameters: [
          makeParameter2({
            type: api_types_3.ParameterType.String,
            name: "search",
            description: "Metadata to search for.",
            optional: true
          }),
          makeParameter2({
            type: api_types_3.ParameterType.String,
            name: "formulaContext",
            description: "Serialized JSON for metadata.",
            optional: true
          })
        ],
        examples: [],
        connectionRequirement: (options === null || options === void 0 ? void 0 : options.connectionRequirement) || api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeMetadataFormula, "makeMetadataFormula");
    exports2.makeMetadataFormula = makeMetadataFormula;
    function makePropertyOptionsFormula({ execute, schema, name }) {
      if (!(execute instanceof Function)) {
        throw new Error(`Value for execute must be a function`);
      }
      const executeRetyped = execute;
      const innerExecute = /* @__PURE__ */ __name(async ([], context) => executeRetyped(context), "innerExecute");
      const formulaDefn = {
        connectionRequirement: api_types_1.ConnectionRequirement.Optional,
        execute: innerExecute,
        name,
        description: `A property options function for ${name}`,
        parameters: [],
        resultType: schema_2.ValueType.Array,
        items: schema
      };
      const formula = makeFormula(formulaDefn);
      return formula;
    }
    __name(makePropertyOptionsFormula, "makePropertyOptionsFormula");
    exports2.makePropertyOptionsFormula = makePropertyOptionsFormula;
    function simpleAutocomplete(search, options) {
      const normalizedSearch = (search || "").toLowerCase();
      const filtered = options.filter((option) => {
        const display = typeof option === "string" || typeof option === "number" ? option : option.display;
        return display.toString().toLowerCase().includes(normalizedSearch);
      });
      const metadataResults = [];
      for (const option of filtered) {
        if (typeof option === "string") {
          metadataResults.push({
            value: option,
            display: option
          });
        } else if (typeof option === "number") {
          metadataResults.push({
            value: option,
            display: option.toString()
          });
        } else {
          metadataResults.push(option);
        }
      }
      return Promise.resolve(metadataResults);
    }
    __name(simpleAutocomplete, "simpleAutocomplete");
    exports2.simpleAutocomplete = simpleAutocomplete;
    async function autocompleteSearchObjects(search, objs, displayKey, valueKey) {
      if (typeof search !== "string") {
        throw new TypeError(`Expecting a string for "search" parameter but received ${search}`);
      }
      const normalizedSearch = search.toLowerCase();
      const metadataResults = [];
      for (const obj of objs) {
        const display = obj[displayKey];
        if (!display.toLowerCase().includes(normalizedSearch)) {
          continue;
        }
        const value = obj[valueKey];
        metadataResults.push({ display, value });
      }
      return metadataResults;
    }
    __name(autocompleteSearchObjects, "autocompleteSearchObjects");
    exports2.autocompleteSearchObjects = autocompleteSearchObjects;
    function makeSimpleAutocompleteMetadataFormula(options) {
      return makeMetadataFormula((_context, search) => simpleAutocomplete(search, options), {
        // A connection won't be used here, but if the parent formula uses a connection
        // the execution code is going to try to pass it here. We should fix that.
        connectionRequirement: api_types_1.ConnectionRequirement.Optional
      });
    }
    __name(makeSimpleAutocompleteMetadataFormula, "makeSimpleAutocompleteMetadataFormula");
    exports2.makeSimpleAutocompleteMetadataFormula = makeSimpleAutocompleteMetadataFormula;
    function isResponseHandlerTemplate(obj) {
      return obj && obj.schema;
    }
    __name(isResponseHandlerTemplate, "isResponseHandlerTemplate");
    function isResponseExampleTemplate(obj) {
      return obj && obj.example;
    }
    __name(isResponseExampleTemplate, "isResponseExampleTemplate");
    function makeObjectFormula({ response, ...definition }) {
      let schema;
      if (response) {
        if (isResponseHandlerTemplate(response) && response.schema) {
          const inputSchema = (0, object_utils_1.deepCopy)(response.schema);
          response.schema = (0, schema_5.normalizeSchema)(inputSchema);
          schema = response.schema;
        } else if (isResponseExampleTemplate(response)) {
        }
      }
      let execute = definition.execute;
      if (isResponseHandlerTemplate(response)) {
        const { onError } = response;
        const wrappedExecute = execute;
        const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
        execute = /* @__PURE__ */ __name(async function exec(params, context) {
          let result;
          try {
            result = await wrappedExecute(params, context);
          } catch (err) {
            if (onError) {
              result = onError(err);
            } else {
              throw err;
            }
          }
          return responseHandler({ body: result || {}, status: 200, headers: {} });
        }, "exec");
      }
      return Object.assign({}, definition, {
        resultType: api_types_6.Type.object,
        execute,
        schema
      });
    }
    __name(makeObjectFormula, "makeObjectFormula");
    exports2.makeObjectFormula = makeObjectFormula;
    function makeSyncTable({ name, description, identityName, schema: inputSchema, formula, connectionRequirement, dynamicOptions = {}, role }) {
      const { getSchema: getSchemaDef, entityName, defaultAddDynamicColumns } = dynamicOptions;
      const { execute: wrappedExecute, executeUpdate: wrappedExecuteUpdate, executeGetPermissions, ...definition } = maybeRewriteConnectionForFormula(formula, connectionRequirement);
      const schemaDef = (0, object_utils_1.deepCopy)(inputSchema);
      if (!identityName) {
        throw new Error(`Sync table schemas must set an identityName`);
      }
      if (schemaDef.identity) {
        if (schemaDef.identity.name && schemaDef.identity.name !== identityName) {
          throw new Error(`Identity name mismatch for sync table ${name}. Either remove the schema's identity.name (${schemaDef.identity.name}) or ensure it matches the table's identityName (${identityName}).`);
        }
        schemaDef.identity = { ...schemaDef.identity, name: identityName };
      } else {
        schemaDef.identity = { name: identityName };
      }
      if (role === api_types_5.TableRole.Users) {
        if (!schemaDef.userEmailProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userEmailProperty`);
        }
        if (!schemaDef.userIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.Users} must set a userIdProperty`);
        }
      }
      if (role === api_types_5.TableRole.GroupMembers) {
        if (!schemaDef.groupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a groupIdProperty`);
        }
        if (!schemaDef.userIdProperty && !schemaDef.memberGroupIdProperty) {
          throw new Error(`Sync table schemas with role ${api_types_5.TableRole.GroupMembers} must set a userIdProperty or memberGroupIdProperty`);
        }
      }
      const getSchema = wrapGetSchema(wrapMetadataFunction(getSchemaDef));
      const schema = (0, schema_3.makeObjectSchema)(schemaDef);
      let namedPropertyOptions = moveJsPropertyOptionsFunctionsToFormulas({
        inputSchema,
        schema,
        identityName
      });
      if (dynamicOptions.propertyOptions) {
        namedPropertyOptions !== null && namedPropertyOptions !== void 0 ? namedPropertyOptions : namedPropertyOptions = {};
        namedPropertyOptions[api_types_2.OptionsType.Dynamic] = makePropertyOptionsFormula({
          execute: dynamicOptions.propertyOptions,
          schema: (0, schema_3.makeObjectSchema)({
            // A dynamic autocomplete formula can return different result types depending
            // on which property is being autocompleted, so there's no accurate schema
            // type to set on the formula. We just use an empty object schema, but it could
            // be anything.
            properties: {}
          }),
          name: `${identityName}.DynamicPropertyOptions`
        });
      }
      const normalizedSchema = (0, schema_5.normalizeSchema)(schema);
      const formulaSchema = getSchema ? void 0 : { type: schema_2.ValueType.Array, items: normalizedSchema };
      const { identity, id, primary } = (0, migration_1.objectSchemaHelper)(schema);
      if (!(primary && id)) {
        throw new Error(`Sync table schemas should have defined properties for idProperty and displayProperty`);
      }
      if (!identity) {
        throw new Error(`Unknown error creating sync table identity`);
      }
      if (name.includes(" ")) {
        throw new Error("Sync table name should not include spaces");
      }
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)({ schema: formulaSchema });
      const execute = /* @__PURE__ */ __name(async function exec(params, context) {
        const syncResult = await wrappedExecute(params, context) || {};
        const appliedSchema = context.sync.schema;
        const result = responseHandler({ body: syncResult.result || [], status: 200, headers: {} }, appliedSchema);
        const { continuation, completion, deletedItemIds, deletionPredicate } = syncResult;
        const returnValue = {
          result
        };
        if (continuation) {
          returnValue.continuation = continuation;
        }
        if (completion) {
          returnValue.completion = completion;
        }
        if (deletedItemIds) {
          returnValue.deletedItemIds = deletedItemIds;
        }
        if (deletionPredicate) {
          returnValue.deletionPredicate = deletionPredicate;
        }
        return returnValue;
      }, "exec");
      const executeUpdate = wrappedExecuteUpdate ? /* @__PURE__ */ __name(async function execUpdate(params, updates, context) {
        const { result } = await wrappedExecuteUpdate(params, updates, context) || {};
        const appliedSchema = context.sync.schema;
        return {
          result: responseHandler({ body: result || [], status: 200, headers: {} }, appliedSchema)
        };
      }, "execUpdate") : void 0;
      return {
        name,
        description,
        schema: normalizedSchema,
        identityName,
        getter: {
          ...definition,
          cacheTtlSecs: 0,
          execute,
          executeUpdate,
          schema: formulaSchema,
          isSyncFormula: true,
          supportsUpdates: Boolean(executeUpdate),
          supportsGetPermissions: Boolean(executeGetPermissions),
          connectionRequirement: definition.connectionRequirement || connectionRequirement,
          resultType: api_types_6.Type.object,
          executeGetPermissions
        },
        getSchema: maybeRewriteConnectionForFormula(getSchema, connectionRequirement),
        entityName,
        defaultAddDynamicColumns,
        namedPropertyOptions: maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement),
        role
      };
    }
    __name(makeSyncTable, "makeSyncTable");
    exports2.makeSyncTable = makeSyncTable;
    function makeSyncTableLegacy(name, schema, formula, connectionRequirement, dynamicOptions = {}) {
      var _a;
      if (!((_a = schema.identity) === null || _a === void 0 ? void 0 : _a.name)) {
        throw new Error("Legacy sync tables must specify identity.name");
      }
      if (schema.__packId) {
        throw new Error("Do not use the __packId field, it is only for internal Coda use.");
      }
      return makeSyncTable({
        name,
        identityName: schema.identity.name,
        schema,
        formula,
        connectionRequirement,
        dynamicOptions
      });
    }
    __name(makeSyncTableLegacy, "makeSyncTableLegacy");
    exports2.makeSyncTableLegacy = makeSyncTableLegacy;
    function makeDynamicSyncTable({ name, description, getName: getNameDef, getSchema: getSchemaDef, identityName, getDisplayUrl: getDisplayUrlDef, formula, listDynamicUrls: listDynamicUrlsDef, searchDynamicUrls: searchDynamicUrlsDef, entityName, connectionRequirement, defaultAddDynamicColumns, placeholderSchema: placeholderSchemaInput, propertyOptions }) {
      const placeholderSchema = placeholderSchemaInput || // default placeholder only shows a column of id, which will be replaced later by the dynamic schema.
      (0, schema_3.makeObjectSchema)({
        type: schema_2.ValueType.Object,
        idProperty: "id",
        displayProperty: "id",
        identity: { name: identityName },
        properties: {
          id: { type: schema_2.ValueType.String }
        }
      });
      const getName = wrapMetadataFunction(getNameDef);
      const getSchema = wrapMetadataFunction(getSchemaDef);
      const getDisplayUrl = wrapMetadataFunction(getDisplayUrlDef);
      const listDynamicUrls = wrapMetadataFunction(listDynamicUrlsDef);
      const searchDynamicUrls = wrapMetadataFunction(searchDynamicUrlsDef);
      const table = makeSyncTable({
        name,
        description,
        identityName,
        schema: placeholderSchema,
        formula,
        connectionRequirement,
        dynamicOptions: { getSchema, entityName, defaultAddDynamicColumns, propertyOptions }
      });
      return {
        ...table,
        isDynamic: true,
        getDisplayUrl: maybeRewriteConnectionForFormula(getDisplayUrl, connectionRequirement),
        listDynamicUrls: maybeRewriteConnectionForFormula(listDynamicUrls, connectionRequirement),
        searchDynamicUrls: maybeRewriteConnectionForFormula(searchDynamicUrls, connectionRequirement),
        getName: maybeRewriteConnectionForFormula(getName, connectionRequirement)
      };
    }
    __name(makeDynamicSyncTable, "makeDynamicSyncTable");
    exports2.makeDynamicSyncTable = makeDynamicSyncTable;
    function makeTranslateObjectFormula({ response, ...definition }) {
      const { request, ...rest } = definition;
      const { parameters } = rest;
      response.schema = response.schema ? (0, schema_5.normalizeSchema)(response.schema) : void 0;
      const { onError } = response;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request, parameters);
      const responseHandler = (0, handler_templates_1.generateObjectResponseHandler)(response);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).catch((err) => {
          if (onError) {
            return onError(err);
          }
          throw err;
        }).then(responseHandler);
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.object,
        schema: response.schema
      });
    }
    __name(makeTranslateObjectFormula, "makeTranslateObjectFormula");
    exports2.makeTranslateObjectFormula = makeTranslateObjectFormula;
    function makeEmptyFormula(definition) {
      const { request, ...rest } = definition;
      const { parameters } = rest;
      const requestHandler = (0, handler_templates_2.generateRequestHandler)(request, parameters);
      function execute(params, context) {
        return context.fetcher.fetch(requestHandler(params)).then(() => "");
      }
      __name(execute, "execute");
      return Object.assign({}, rest, {
        execute,
        resultType: api_types_6.Type.string
      });
    }
    __name(makeEmptyFormula, "makeEmptyFormula");
    exports2.makeEmptyFormula = makeEmptyFormula;
    function maybeRewriteConnectionForNamedPropertyOptions(namedPropertyOptions, connectionRequirement) {
      if (!namedPropertyOptions) {
        return namedPropertyOptions;
      }
      const result = {};
      for (const name of Object.keys(namedPropertyOptions)) {
        result[name] = maybeRewriteConnectionForFormula(namedPropertyOptions[name], connectionRequirement);
      }
      return result;
    }
    __name(maybeRewriteConnectionForNamedPropertyOptions, "maybeRewriteConnectionForNamedPropertyOptions");
    exports2.maybeRewriteConnectionForNamedPropertyOptions = maybeRewriteConnectionForNamedPropertyOptions;
    function maybeRewriteConnectionForFormula(formula, connectionRequirement) {
      var _a;
      if (formula && connectionRequirement) {
        return {
          ...formula,
          parameters: formula.parameters.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          varargParameters: (_a = formula.varargParameters) === null || _a === void 0 ? void 0 : _a.map((param) => {
            return {
              ...param,
              autocomplete: param.autocomplete ? maybeRewriteConnectionForFormula(param.autocomplete, connectionRequirement) : void 0
            };
          }),
          connectionRequirement
        };
      }
      return formula;
    }
    __name(maybeRewriteConnectionForFormula, "maybeRewriteConnectionForFormula");
    exports2.maybeRewriteConnectionForFormula = maybeRewriteConnectionForFormula;
    function listPropertiesWithOptionsFunctions(schema) {
      const result = [];
      for (const propertyName of Object.keys(schema.properties)) {
        const propertySchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        if (!propertySchema || !("options" in propertySchema)) {
          continue;
        }
        const { options } = propertySchema;
        if (!options) {
          continue;
        }
        if (typeof options !== "function") {
          continue;
        }
        result.push(propertyName);
      }
      return result;
    }
    __name(listPropertiesWithOptionsFunctions, "listPropertiesWithOptionsFunctions");
    function moveJsPropertyOptionsFunctionsToFormulas({
      inputSchema,
      // DO NOT MUTATE inputSchema!
      schema,
      identityName
    }) {
      const namedPropertyOptions = {};
      const propertiesWithOptionsFunctions = listPropertiesWithOptionsFunctions(inputSchema);
      if (!propertiesWithOptionsFunctions.length) {
        return void 0;
      }
      for (const propertyName of propertiesWithOptionsFunctions) {
        const inputSchemaWithoutArray = (0, schema_4.maybeUnwrapArraySchema)(inputSchema.properties[propertyName]);
        const outputSchema = (0, schema_4.maybeUnwrapArraySchema)(schema.properties[propertyName]);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(inputSchemaWithoutArray), `Property "${propertyName}" must have codaType of ValueHintType.SelectList or ValueHintType.Reference to configure property options`);
        (0, ensure_1.assertCondition)((0, schema_7.unwrappedSchemaSupportsOptions)(outputSchema), `Property "${propertyName}" lost codaType on deep copy?...`);
        outputSchema.options = propertyName;
        namedPropertyOptions[propertyName] = makePropertyOptionsFormula({
          execute: inputSchemaWithoutArray.options,
          schema: schema.properties[propertyName],
          name: `${identityName}.${propertyName}.Options`
        });
      }
      return namedPropertyOptions;
    }
    __name(moveJsPropertyOptionsFunctionsToFormulas, "moveJsPropertyOptionsFunctionsToFormulas");
  }
});

// node_modules/@codahq/packs-sdk/dist/builder.js
var require_builder = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/builder.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.PackDefinitionBuilder = exports2.newPack = void 0;
    var types_1 = require_types();
    var api_types_1 = require_api_types();
    var api_1 = require_api();
    var api_2 = require_api();
    var api_3 = require_api();
    var api_4 = require_api();
    var api_5 = require_api();
    var api_6 = require_api();
    var migration_1 = require_migration();
    var api_7 = require_api();
    function newPack2(definition) {
      return new PackDefinitionBuilder(definition);
    }
    __name(newPack2, "newPack");
    exports2.newPack = newPack2;
    var _PackDefinitionBuilder = class _PackDefinitionBuilder {
      /**
       * Constructs a {@link PackDefinitionBuilder}. However, `coda.newPack()` should be used instead
       * rather than constructing a builder directly.
       */
      constructor(definition) {
        const { formulas, formats, syncTables, networkDomains, defaultAuthentication, systemConnectionAuthentication, version, formulaNamespace } = definition || {};
        this.formulas = formulas || [];
        this.formats = formats || [];
        this.syncTables = syncTables || [];
        this.networkDomains = networkDomains || [];
        this.defaultAuthentication = defaultAuthentication;
        this.systemConnectionAuthentication = systemConnectionAuthentication;
        this.version = version;
        this.formulaNamespace = formulaNamespace || "Deprecated";
      }
      /**
       * Adds a formula definition to this pack.
       *
       * In the web editor, the `/Formula` shortcut will insert a snippet of a skeleton formula.
       *
       * @example
       * ```
       * pack.addFormula({
       *   resultType: ValueType.String,
       *    name: 'MyFormula',
       *    description: 'My description.',
       *    parameters: [
       *      makeParameter({
       *        type: ParameterType.String,
       *        name: 'myParam',
       *        description: 'My param description.',
       *      }),
       *    ],
       *    execute: async ([param]) => {
       *      return `Hello ${param}`;
       *    },
       * });
       * ```
       */
      addFormula(definition) {
        const formula = (0, api_3.makeFormula)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.formulas.push(formula);
        return this;
      }
      /**
       * Adds a sync table definition to this pack.
       *
       * In the web editor, the `/SyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addSyncTable({
       *   name: 'MySyncTable',
       *   identityName: 'EntityName',
       *   schema: coda.makeObjectSchema({
       *     ...
       *   }),
       *   formula: {
       *     ...
       *   },
       * });
       * ```
       */
      addSyncTable(definition) {
        const connectionRequirementToUse = definition.connectionRequirement || this._defaultConnectionRequirement;
        const syncTable = (0, api_4.makeSyncTable)({
          ...definition,
          connectionRequirement: connectionRequirementToUse
        });
        this.syncTables.push(syncTable);
        return this;
      }
      /**
       * Adds a dynamic sync table definition to this pack.
       *
       * In the web editor, the `/DynamicSyncTable` shortcut will insert a snippet of a skeleton sync table.
       *
       * @example
       * ```
       * pack.addDynamicSyncTable({
       *   name: "MySyncTable",
       *   getName: async funciton (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.name;
       *   },
       *   getName: async function (context) => {
       *     const response = await context.fetcher.fetch({method: "GET", url: context.sync.dynamicUrl});
       *     return response.body.browserLink;
       *   },
       *   ...
       * });
       * ```
       */
      addDynamicSyncTable(definition) {
        const dynamicSyncTable = (0, api_2.makeDynamicSyncTable)({
          ...definition,
          connectionRequirement: definition.connectionRequirement || this._defaultConnectionRequirement
        });
        this.syncTables.push(dynamicSyncTable);
        return this;
      }
      /**
       * Adds a column format definition to this pack.
       *
       * In the web editor, the `/ColumnFormat` shortcut will insert a snippet of a skeleton format.
       *
       * @example
       * ```
       * pack.addColumnFormat({
       *   name: 'MyColumn',
       *   formulaName: 'MyFormula',
       * });
       * ```
       */
      addColumnFormat(format) {
        this.formats.push(format);
        return this;
      }
      _wrapAuthenticationFunctions(authentication) {
        const { getConnectionName: getConnectionNameDef, getConnectionUserId: getConnectionUserIdDef, postSetup: postSetupDef, ...rest } = authentication;
        const getConnectionName = (0, api_7.wrapMetadataFunction)(getConnectionNameDef);
        const getConnectionUserId = (0, api_7.wrapMetadataFunction)(getConnectionUserIdDef);
        const postSetup = postSetupDef === null || postSetupDef === void 0 ? void 0 : postSetupDef.map((step) => {
          const getOptions = (0, api_7.wrapMetadataFunction)((0, migration_1.setEndpointDefHelper)(step).getOptions);
          const getOptionsFormula = (0, api_7.wrapMetadataFunction)(step.getOptionsFormula);
          return { ...step, getOptions, getOptionsFormula };
        });
        return { ...rest, getConnectionName, getConnectionUserId, postSetup };
      }
      /**
       * Sets this pack to use authentication for individual users, using the
       * authentication method is the given definition.
       *
       * Each user will need to register an account in order to use this pack.
       *
       * In the web editor, the `/UserAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * By default, this will set a default connection (account) requirement, making a user account
       * required to invoke all formulas in this pack unless you specify differently on a particular
       * formula. To change the default, you can pass a `defaultConnectionRequirement` option into
       * this method.
       *
       * @example
       * ```
       * pack.setUserAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setUserAuthentication(authDef) {
        const { defaultConnectionRequirement = api_types_1.ConnectionRequirement.Required, ...authentication } = authDef;
        if (authentication.type === types_1.AuthenticationType.None || authentication.type === types_1.AuthenticationType.Various) {
          this.defaultAuthentication = authentication;
        } else {
          this.defaultAuthentication = this._wrapAuthenticationFunctions(authentication);
        }
        if (authentication.type !== types_1.AuthenticationType.None) {
          this._setDefaultConnectionRequirement(defaultConnectionRequirement);
        }
        return this;
      }
      /**
       * Sets this pack to use authentication provided by you as the maker of this pack.
       *
       * You will need to register credentials to use with this pack. When users use the
       * pack, their requests will be authenticated with those system credentials, they need
       * not register their own account.
       *
       * In the web editor, the `/SystemAuthentication` shortcut will insert a snippet of a skeleton
       * authentication definition.
       *
       * @example
       * ```
       * pack.setSystemAuthentication({
       *   type: AuthenticationType.HeaderBearerToken,
       * });
       * ```
       */
      setSystemAuthentication(systemAuthentication) {
        this.systemConnectionAuthentication = this._wrapAuthenticationFunctions(systemAuthentication);
        return this;
      }
      /**
       * TODO(patrick): Unhide this
       * @hidden
       */
      addAdminAuthentication(adminAuth) {
        if (!this.adminAuthentications) {
          this.adminAuthentications = [];
        }
        this.adminAuthentications.push({
          ...adminAuth,
          authentication: this._wrapAuthenticationFunctions(adminAuth.authentication)
        });
        return this;
      }
      /**
       * Adds the domain that this pack makes HTTP requests to.
       * For example, if your pack makes HTTP requests to "api.example.com",
       * use "example.com" as your network domain.
       *
       * If your pack make HTTP requests, it must declare a network domain,
       * for security purposes. Coda enforces that your pack cannot make requests to
       * any undeclared domains.
       *
       * You are allowed one network domain per pack by default. If your pack needs
       * to connect to multiple domains, contact Coda Support for approval.
       *
       * @example
       * ```
       * pack.addNetworkDomain('example.com');
       * ```
       */
      addNetworkDomain(...domain) {
        this.networkDomains.push(...domain);
        return this;
      }
      /**
       * Sets the semantic version of this pack version, e.g. `'1.2.3'`.
       *
       * This is optional, and you only need to provide a version if you are manually doing
       * semantic versioning, or using the CLI. If using the web editor, you can omit this
       * and the web editor will automatically provide an appropriate semantic version
       * each time you build a version.
       *
       * @example
       * ```
       * pack.setVersion('1.2.3');
       * ```
       */
      setVersion(version) {
        this.version = version;
        return this;
      }
      _setDefaultConnectionRequirement(connectionRequirement) {
        this._defaultConnectionRequirement = connectionRequirement;
        this.formulas = this.formulas.map((formula) => {
          return formula.connectionRequirement ? formula : (0, api_5.maybeRewriteConnectionForFormula)(formula, connectionRequirement);
        });
        this.syncTables = this.syncTables.map((syncTable) => {
          if (syncTable.getter.connectionRequirement) {
            return syncTable;
          } else if ((0, api_1.isDynamicSyncTable)(syncTable)) {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              // These 4 are metadata formulas, so they use ConnectionRequirement.Required
              // by default if you don't specify a connection requirement (a legacy behavior
              // that is confusing and perhaps undesirable now that we have better builders).
              // We don't know if the maker set Required explicitly or if was just the default,
              // so we don't know if we should overwrite the connection requirement. For lack
              // of a better option, we'll override it here regardless. This ensure that these
              // dynamic sync table metadata formulas have the same connetion requirement as the
              // sync table itself, which seems desirable basically 100% of the time and should
              // always work, but it does give rise to confusing behavior that calling
              // setDefaultConnectionRequirement() can wipe away an explicit connection
              // requirement override set on one of these 4 metadata formulas.
              getName: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getName, connectionRequirement),
              getDisplayUrl: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getDisplayUrl, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              listDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.listDynamicUrls, connectionRequirement),
              searchDynamicUrls: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.searchDynamicUrls, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          } else {
            return {
              ...syncTable,
              getter: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getter, connectionRequirement),
              getSchema: (0, api_5.maybeRewriteConnectionForFormula)(syncTable.getSchema, connectionRequirement),
              namedPropertyOptions: (0, api_6.maybeRewriteConnectionForNamedPropertyOptions)(syncTable.namedPropertyOptions, connectionRequirement)
            };
          }
        });
        return this;
      }
    };
    __name(_PackDefinitionBuilder, "PackDefinitionBuilder");
    var PackDefinitionBuilder = _PackDefinitionBuilder;
    exports2.PackDefinitionBuilder = PackDefinitionBuilder;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/schema.js
var require_schema2 = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/schema.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.getEffectivePropertyKeysFromSchema = void 0;
    var schema_1 = require_schema();
    function getEffectivePropertyKeysFromSchema(schema) {
      if (schema.type === schema_1.ValueType.Array) {
        schema = schema.items;
      }
      if (schema.type !== schema_1.ValueType.Object) {
        return;
      }
      return [...new Set(Object.entries(schema.properties).map(([key, property]) => property.fromKey || key))];
    }
    __name(getEffectivePropertyKeysFromSchema, "getEffectivePropertyKeysFromSchema");
    exports2.getEffectivePropertyKeysFromSchema = getEffectivePropertyKeysFromSchema;
  }
});

// node_modules/@codahq/packs-sdk/dist/helpers/svg.js
var require_svg = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/helpers/svg.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.SvgConstants = void 0;
    var SvgConstants;
    (function(SvgConstants2) {
      SvgConstants2.DarkModeFragmentId = "DarkMode";
      SvgConstants2.DataUrlPrefix = "data:image/svg+xml;base64,";
      SvgConstants2.DataUrlPrefixWithDarkModeSupport = "data:image/svg+xml;supportsDarkMode=1;base64,";
    })(SvgConstants || (exports2.SvgConstants = SvgConstants = {}));
  }
});

// node_modules/@codahq/packs-sdk/dist/index.js
var require_dist = __commonJS({
  "node_modules/@codahq/packs-sdk/dist/index.js"(exports2) {
    "use strict";
    init_crypto_shim();
    Object.defineProperty(exports2, "__esModule", { value: true });
    exports2.makeObjectSchema = exports2.makeAttributionNode = exports2.generateSchema = exports2.ValueType = exports2.ValueHintType = exports2.ScaleIconSet = exports2.PropertyLabelValueTemplate = exports2.LinkDisplayType = exports2.IndexingStrategy = exports2.ImageOutline = exports2.ImageShapeStyle = exports2.ImageCornerStyle = exports2.EmailDisplayType = exports2.DurationUnit = exports2.CurrencyFormat = exports2.AttributionNodeType = exports2.ensureUnreachable = exports2.ensureNonEmptyString = exports2.ensureExists = exports2.assertCondition = exports2.SvgConstants = exports2.getEffectivePropertyKeysFromSchema = exports2.withQueryParams = exports2.joinUrl = exports2.getQueryParams = exports2.simpleAutocomplete = exports2.makeSimpleAutocompleteMetadataFormula = exports2.autocompleteSearchObjects = exports2.makeParameter = exports2.makeTranslateObjectFormula = exports2.makeSyncTable = exports2.makeFormula = exports2.makeEmptyFormula = exports2.makeDynamicSyncTable = exports2.makePropertyOptionsFormula = exports2.makeMetadataFormula = exports2.UserVisibleError = exports2.Type = exports2.MissingScopesError = exports2.StatusCodeError = exports2.PrecannedDateRange = exports2.ParameterType = exports2.NetworkConnection = exports2.UpdateOutcome = exports2.ConnectionRequirement = exports2.OptionsType = exports2.PackDefinitionBuilder = exports2.newPack = exports2.PostSetupType = exports2.AuthenticationType = void 0;
    exports2.TokenExchangeCredentialsLocation = exports2.ValidFetchMethods = exports2.withIdentity = exports2.makeSchema = exports2.makeReferenceSchemaFromObjectSchema = void 0;
    var types_1 = require_types();
    Object.defineProperty(exports2, "AuthenticationType", { enumerable: true, get: function() {
      return types_1.AuthenticationType;
    } });
    var types_2 = require_types();
    Object.defineProperty(exports2, "PostSetupType", { enumerable: true, get: function() {
      return types_2.PostSetupType;
    } });
    var builder_1 = require_builder();
    Object.defineProperty(exports2, "newPack", { enumerable: true, get: function() {
      return builder_1.newPack;
    } });
    var builder_2 = require_builder();
    Object.defineProperty(exports2, "PackDefinitionBuilder", { enumerable: true, get: function() {
      return builder_2.PackDefinitionBuilder;
    } });
    var api_types_1 = require_api_types();
    Object.defineProperty(exports2, "OptionsType", { enumerable: true, get: function() {
      return api_types_1.OptionsType;
    } });
    var api_types_2 = require_api_types();
    Object.defineProperty(exports2, "ConnectionRequirement", { enumerable: true, get: function() {
      return api_types_2.ConnectionRequirement;
    } });
    var api_1 = require_api();
    Object.defineProperty(exports2, "UpdateOutcome", { enumerable: true, get: function() {
      return api_1.UpdateOutcome;
    } });
    var api_types_3 = require_api_types();
    Object.defineProperty(exports2, "NetworkConnection", { enumerable: true, get: function() {
      return api_types_3.NetworkConnection;
    } });
    var api_types_4 = require_api_types();
    Object.defineProperty(exports2, "ParameterType", { enumerable: true, get: function() {
      return api_types_4.ParameterType;
    } });
    var api_types_5 = require_api_types();
    Object.defineProperty(exports2, "PrecannedDateRange", { enumerable: true, get: function() {
      return api_types_5.PrecannedDateRange;
    } });
    var api_2 = require_api();
    Object.defineProperty(exports2, "StatusCodeError", { enumerable: true, get: function() {
      return api_2.StatusCodeError;
    } });
    var api_3 = require_api();
    Object.defineProperty(exports2, "MissingScopesError", { enumerable: true, get: function() {
      return api_3.MissingScopesError;
    } });
    var api_types_6 = require_api_types();
    Object.defineProperty(exports2, "Type", { enumerable: true, get: function() {
      return api_types_6.Type;
    } });
    var api_4 = require_api();
    Object.defineProperty(exports2, "UserVisibleError", { enumerable: true, get: function() {
      return api_4.UserVisibleError;
    } });
    var api_5 = require_api();
    Object.defineProperty(exports2, "makeMetadataFormula", { enumerable: true, get: function() {
      return api_5.makeMetadataFormula;
    } });
    var api_6 = require_api();
    Object.defineProperty(exports2, "makePropertyOptionsFormula", { enumerable: true, get: function() {
      return api_6.makePropertyOptionsFormula;
    } });
    var api_7 = require_api();
    Object.defineProperty(exports2, "makeDynamicSyncTable", { enumerable: true, get: function() {
      return api_7.makeDynamicSyncTable;
    } });
    var api_8 = require_api();
    Object.defineProperty(exports2, "makeEmptyFormula", { enumerable: true, get: function() {
      return api_8.makeEmptyFormula;
    } });
    var api_9 = require_api();
    Object.defineProperty(exports2, "makeFormula", { enumerable: true, get: function() {
      return api_9.makeFormula;
    } });
    var api_10 = require_api();
    Object.defineProperty(exports2, "makeSyncTable", { enumerable: true, get: function() {
      return api_10.makeSyncTable;
    } });
    var api_11 = require_api();
    Object.defineProperty(exports2, "makeTranslateObjectFormula", { enumerable: true, get: function() {
      return api_11.makeTranslateObjectFormula;
    } });
    var api_12 = require_api();
    Object.defineProperty(exports2, "makeParameter", { enumerable: true, get: function() {
      return api_12.makeParameter;
    } });
    var api_13 = require_api();
    Object.defineProperty(exports2, "autocompleteSearchObjects", { enumerable: true, get: function() {
      return api_13.autocompleteSearchObjects;
    } });
    var api_14 = require_api();
    Object.defineProperty(exports2, "makeSimpleAutocompleteMetadataFormula", { enumerable: true, get: function() {
      return api_14.makeSimpleAutocompleteMetadataFormula;
    } });
    var api_15 = require_api();
    Object.defineProperty(exports2, "simpleAutocomplete", { enumerable: true, get: function() {
      return api_15.simpleAutocomplete;
    } });
    var url_1 = require_url();
    Object.defineProperty(exports2, "getQueryParams", { enumerable: true, get: function() {
      return url_1.getQueryParams;
    } });
    var url_2 = require_url();
    Object.defineProperty(exports2, "joinUrl", { enumerable: true, get: function() {
      return url_2.join;
    } });
    var url_3 = require_url();
    Object.defineProperty(exports2, "withQueryParams", { enumerable: true, get: function() {
      return url_3.withQueryParams;
    } });
    var schema_1 = require_schema2();
    Object.defineProperty(exports2, "getEffectivePropertyKeysFromSchema", { enumerable: true, get: function() {
      return schema_1.getEffectivePropertyKeysFromSchema;
    } });
    var svg_1 = require_svg();
    Object.defineProperty(exports2, "SvgConstants", { enumerable: true, get: function() {
      return svg_1.SvgConstants;
    } });
    var ensure_1 = require_ensure();
    Object.defineProperty(exports2, "assertCondition", { enumerable: true, get: function() {
      return ensure_1.assertCondition;
    } });
    var ensure_2 = require_ensure();
    Object.defineProperty(exports2, "ensureExists", { enumerable: true, get: function() {
      return ensure_2.ensureExists;
    } });
    var ensure_3 = require_ensure();
    Object.defineProperty(exports2, "ensureNonEmptyString", { enumerable: true, get: function() {
      return ensure_3.ensureNonEmptyString;
    } });
    var ensure_4 = require_ensure();
    Object.defineProperty(exports2, "ensureUnreachable", { enumerable: true, get: function() {
      return ensure_4.ensureUnreachable;
    } });
    var schema_2 = require_schema();
    Object.defineProperty(exports2, "AttributionNodeType", { enumerable: true, get: function() {
      return schema_2.AttributionNodeType;
    } });
    var schema_3 = require_schema();
    Object.defineProperty(exports2, "CurrencyFormat", { enumerable: true, get: function() {
      return schema_3.CurrencyFormat;
    } });
    var schema_4 = require_schema();
    Object.defineProperty(exports2, "DurationUnit", { enumerable: true, get: function() {
      return schema_4.DurationUnit;
    } });
    var schema_5 = require_schema();
    Object.defineProperty(exports2, "EmailDisplayType", { enumerable: true, get: function() {
      return schema_5.EmailDisplayType;
    } });
    var schema_6 = require_schema();
    Object.defineProperty(exports2, "ImageCornerStyle", { enumerable: true, get: function() {
      return schema_6.ImageCornerStyle;
    } });
    var schema_7 = require_schema();
    Object.defineProperty(exports2, "ImageShapeStyle", { enumerable: true, get: function() {
      return schema_7.ImageShapeStyle;
    } });
    var schema_8 = require_schema();
    Object.defineProperty(exports2, "ImageOutline", { enumerable: true, get: function() {
      return schema_8.ImageOutline;
    } });
    var schema_9 = require_schema();
    Object.defineProperty(exports2, "IndexingStrategy", { enumerable: true, get: function() {
      return schema_9.IndexingStrategy;
    } });
    var schema_10 = require_schema();
    Object.defineProperty(exports2, "LinkDisplayType", { enumerable: true, get: function() {
      return schema_10.LinkDisplayType;
    } });
    var schema_11 = require_schema();
    Object.defineProperty(exports2, "PropertyLabelValueTemplate", { enumerable: true, get: function() {
      return schema_11.PropertyLabelValueTemplate;
    } });
    var schema_12 = require_schema();
    Object.defineProperty(exports2, "ScaleIconSet", { enumerable: true, get: function() {
      return schema_12.ScaleIconSet;
    } });
    var schema_13 = require_schema();
    Object.defineProperty(exports2, "ValueHintType", { enumerable: true, get: function() {
      return schema_13.ValueHintType;
    } });
    var schema_14 = require_schema();
    Object.defineProperty(exports2, "ValueType", { enumerable: true, get: function() {
      return schema_14.ValueType;
    } });
    var schema_15 = require_schema();
    Object.defineProperty(exports2, "generateSchema", { enumerable: true, get: function() {
      return schema_15.generateSchema;
    } });
    var schema_16 = require_schema();
    Object.defineProperty(exports2, "makeAttributionNode", { enumerable: true, get: function() {
      return schema_16.makeAttributionNode;
    } });
    var schema_17 = require_schema();
    Object.defineProperty(exports2, "makeObjectSchema", { enumerable: true, get: function() {
      return schema_17.makeObjectSchema;
    } });
    var schema_18 = require_schema();
    Object.defineProperty(exports2, "makeReferenceSchemaFromObjectSchema", { enumerable: true, get: function() {
      return schema_18.makeReferenceSchemaFromObjectSchema;
    } });
    var schema_19 = require_schema();
    Object.defineProperty(exports2, "makeSchema", { enumerable: true, get: function() {
      return schema_19.makeSchema;
    } });
    var schema_20 = require_schema();
    Object.defineProperty(exports2, "withIdentity", { enumerable: true, get: function() {
      return schema_20.withIdentity;
    } });
    var api_types_7 = require_api_types();
    Object.defineProperty(exports2, "ValidFetchMethods", { enumerable: true, get: function() {
      return api_types_7.ValidFetchMethods;
    } });
    var types_3 = require_types();
    Object.defineProperty(exports2, "TokenExchangeCredentialsLocation", { enumerable: true, get: function() {
      return types_3.TokenExchangeCredentialsLocation;
    } });
  }
});

// src/pack/pack.ts
var pack_exports = {};
__export(pack_exports, {
  pack: () => pack
});
module.exports = __toCommonJS(pack_exports);
init_crypto_shim();
var coda2 = __toESM(require_dist());

// src/lib/mortgages/index.ts
init_crypto_shim();

// src/lib/mortgages/createMortgage.ts
init_crypto_shim();

// src/lib/mortgages/calculations/mortgagePayment.ts
init_crypto_shim();

// src/lib/mortgages/calculations/amortizeLifePayments.ts
init_crypto_shim();

// src/lib/mortgages/config/mortgageProgramConfig.ts
init_crypto_shim();
var mortgageProgramConfig = {
  "30_Year_Fixed": {
    loanLifeInMonths: 360,
    initialRateMonths: null,
    paymentFreqPerYear: 12,
    adjustFreq: null,
    interestOnly: false,
    benchMark: null,
    capStructure: null,
    floor: null
  },
  "15_Year_Fixed": {
    loanLifeInMonths: 180,
    initialRateMonths: null,
    paymentFreqPerYear: 12,
    adjustFreq: null,
    interestOnly: false,
    benchMark: null,
    capStructure: null,
    floor: null
  },
  "3_1_ARM": {
    loanLifeInMonths: 360,
    initialRateMonths: 36,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: false,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  },
  "5_1_ARM": {
    loanLifeInMonths: 360,
    initialRateMonths: 60,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: false,
    benchMark: "LIBOR",
    capStructure: [2, 2, 5],
    floor: 2
  },
  "7_1_ARM": {
    loanLifeInMonths: 360,
    initialRateMonths: 84,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: false,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  },
  "10_1_ARM": {
    loanLifeInMonths: 360,
    initialRateMonths: 120,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: false,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  },
  "3_1_InterestOnly": {
    loanLifeInMonths: 360,
    initialRateMonths: 36,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: true,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  },
  "5_1_InterestOnly": {
    loanLifeInMonths: 360,
    initialRateMonths: 60,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: true,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  },
  "7_1_InterestOnly": {
    loanLifeInMonths: 360,
    initialRateMonths: 84,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: true,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  },
  "10_1_InterestOnly": {
    loanLifeInMonths: 360,
    initialRateMonths: 120,
    paymentFreqPerYear: 12,
    adjustFreq: 12,
    interestOnly: true,
    benchMark: "LIBOR",
    capStructure: [5, 2, 5],
    floor: 2
  }
};

// src/lib/mortgages/calculations/amortizePeriodicPayments.ts
init_crypto_shim();

// src/lib/mortgages/calculations/calculatePeriodicPayment.ts
init_crypto_shim();
var calculatePeriodicPayments = /* @__PURE__ */ __name((paymentsContext) => {
  const { loanAmount, interestRate, paymentFreqPerYear, loanLifeInMonths, interestOnly } = paymentsContext;
  const periodicRate = interestRate / paymentFreqPerYear;
  const totalPayments = loanLifeInMonths / 12 * paymentFreqPerYear;
  return interestOnly ? loanAmount * periodicRate : loanAmount * (periodicRate * Math.pow(1 + periodicRate, totalPayments)) / (Math.pow(1 + periodicRate, totalPayments) - 1);
}, "calculatePeriodicPayments");

// src/lib/mortgages/calculations/amortizePeriodicPayments.ts
var amortizePeriodicPayments = /* @__PURE__ */ __name((amortizationContext) => {
  const {
    startingPeriod,
    periodBeginningBalance,
    interestRate,
    loanLifeInMonths,
    periodsCount,
    paymentFreqPerYear,
    interestOnly
  } = amortizationContext;
  const periodicPayment = calculatePeriodicPayments({
    loanAmount: periodBeginningBalance,
    interestRate,
    loanLifeInMonths,
    paymentFreqPerYear,
    interestOnly
  });
  const amortizationTable = [
    {
      period: startingPeriod,
      payment: periodicPayment,
      rate: interestRate,
      interest: interestRate / paymentFreqPerYear * periodBeginningBalance,
      principal: periodicPayment - interestRate / paymentFreqPerYear * periodBeginningBalance,
      periodEndingBalance: periodBeginningBalance - (periodicPayment - interestRate / paymentFreqPerYear * periodBeginningBalance)
    }
  ];
  for (let i = 1; i < periodsCount; i++) {
    const lastFlow = amortizationTable[amortizationTable.length - 1];
    const beginningBalance = lastFlow.periodEndingBalance;
    const currentInterest = interestRate / paymentFreqPerYear * beginningBalance;
    const currentPrincipal = periodicPayment - currentInterest;
    const endingBalance = beginningBalance - currentPrincipal;
    amortizationTable.push({
      period: lastFlow.period + 1,
      payment: periodicPayment,
      rate: interestRate,
      interest: currentInterest,
      principal: currentPrincipal,
      periodEndingBalance: endingBalance
    });
  }
  return amortizationTable;
}, "amortizePeriodicPayments");

// src/lib/mortgages/calculations/amortizeLifePayments.ts
var amortizeLifePayments = /* @__PURE__ */ __name((mortgageInput) => {
  const { loanAmount, interestRate, mortgageProgram } = mortgageInput;
  const {
    loanLifeInMonths,
    adjustFreq,
    paymentFreqPerYear,
    capStructure,
    initialRateMonths,
    interestOnly
  } = mortgageProgramConfig[mortgageProgram];
  if (initialRateMonths) {
    const rateProgression = computeRateProgression({
      interestRate,
      loanLifeInMonths,
      initialRateMonths,
      adjustFreq,
      capStructure
    });
    const lifeAmortizationTable = [];
    for (const adj of rateProgression) {
      const periodsPast = lifeAmortizationTable.length === 0 ? 0 : Math.max(...lifeAmortizationTable.map((period) => period.period));
      const amortizationContext2 = {
        startingPeriod: lifeAmortizationTable.length === 0 ? 1 : periodsPast + 1,
        interestRate: adj.rate,
        loanLifeInMonths: lifeAmortizationTable.length === 0 ? loanLifeInMonths : loanLifeInMonths - periodsPast,
        periodsCount: adj.periodsCount,
        paymentFreqPerYear,
        periodBeginningBalance: lifeAmortizationTable.length === 0 ? loanAmount : lifeAmortizationTable[lifeAmortizationTable.length - 1].periodEndingBalance,
        interestOnly: periodsPast < initialRateMonths ? interestOnly : false
      };
      const periodicAmortizationTable = amortizePeriodicPayments(amortizationContext2);
      lifeAmortizationTable.push(...periodicAmortizationTable);
    }
    return lifeAmortizationTable;
  }
  const amortizationContext = {
    periodBeginningBalance: loanAmount,
    interestRate,
    loanLifeInMonths,
    periodsCount: loanLifeInMonths,
    startingPeriod: 1,
    paymentFreqPerYear,
    interestOnly
  };
  return amortizePeriodicPayments(amortizationContext);
}, "amortizeLifePayments");
var computeRateProgression = /* @__PURE__ */ __name((rateAdjustmentContext) => {
  const { interestRate, initialRateMonths, adjustFreq, loanLifeInMonths, capStructure } = rateAdjustmentContext;
  const initialAdjustmentCap = capStructure ? capStructure[0] / 100 : 0;
  const incrementalAdjustmentCap = capStructure ? capStructure[1] / 100 : 0;
  const lifeAdjustmentCap = capStructure ? capStructure[2] / 100 : 0;
  const rateAdjustmentVector = [
    {
      rateAdjustment: 0,
      periodsCount: initialRateMonths
    },
    {
      rateAdjustment: initialAdjustmentCap,
      periodsCount: initialAdjustmentCap === lifeAdjustmentCap ? loanLifeInMonths - initialRateMonths : adjustFreq
    }
  ];
  while (Math.max(...rateAdjustmentVector.map((adj) => adj.rateAdjustment)) < lifeAdjustmentCap) {
    const newRate = Math.min(
      Math.max(...rateAdjustmentVector.map((adj) => adj.rateAdjustment)) + incrementalAdjustmentCap,
      lifeAdjustmentCap
    );
    const periodsPast = rateAdjustmentVector.map((adj) => adj.periodsCount).reduce((acc, current) => acc + current, 0);
    rateAdjustmentVector.push({
      rateAdjustment: newRate,
      periodsCount: newRate === lifeAdjustmentCap ? loanLifeInMonths - periodsPast : adjustFreq
    });
  }
  return rateAdjustmentVector.map((adj) => ({
    rate: adj.rateAdjustment + interestRate,
    periodsCount: adj.periodsCount
  }));
}, "computeRateProgression");

// src/lib/mortgages/calculations/mortgagePayment.ts
var calculateMortgagePayment = /* @__PURE__ */ __name((mortgageInput) => {
  const amortizationTable = amortizeLifePayments(mortgageInput);
  const mortgageProgram = mortgageInput.mortgageProgram;
  const initialRateMonths = mortgageProgramConfig[mortgageProgram].initialRateMonths;
  const rateProgression = amortizationTable.map((period) => period.rate);
  const periodicPaymentProgression = amortizationTable.map((period) => period.payment);
  const periodicInterestProgression = amortizationTable.map((period) => period.interest);
  const totalInterest = periodicInterestProgression.reduce((acc, curr) => acc + curr, 0);
  const loanAmount = mortgageInput.loanAmount;
  return {
    initialPeriodicPayment: amortizationTable[0].payment,
    initialAdjustedPeriodicPayment: initialRateMonths ? amortizationTable[initialRateMonths].payment : amortizationTable[0].payment,
    lifeCappedAdjustedPeriodicPayment: initialRateMonths ? Math.max(...periodicPaymentProgression) : amortizationTable[0].payment,
    rateProgression,
    periodicPaymentProgression,
    totalInterest,
    interestToPrincipalRatio: totalInterest / loanAmount,
    amortizationTable
  };
}, "calculateMortgagePayment");

// src/lib/mortgages/createMortgage.ts
var createMortgage = /* @__PURE__ */ __name((mortgageInput) => {
  const mortgagePayments = calculateMortgagePayment(mortgageInput);
  return {
    ...mortgageInput,
    ...mortgagePayments
  };
}, "createMortgage");

// src/lib/mortgages/types.ts
init_crypto_shim();

// src/lib/mortgages/calculations/index.ts
init_crypto_shim();

// src/lib/properties/index.ts
init_crypto_shim();

// src/lib/properties/types.ts
init_crypto_shim();

// src/lib/properties/createProperty.ts
init_crypto_shim();

// src/lib/common/utils.ts
init_crypto_shim();
var formatAddress = /* @__PURE__ */ __name((street, apt, city, state, zipCode) => {
  return `${street}${apt ? ` ${apt}` : ""}, ${city}, ${state} ${zipCode}`;
}, "formatAddress");

// src/lib/properties/createProperty.ts
var createProperty = /* @__PURE__ */ __name((propertyInput) => {
  const {
    street,
    apt,
    city,
    state,
    zipCode,
    annualTax,
    askingPrice,
    sqft,
    fairValue,
    annualInsurance
  } = propertyInput;
  const address = formatAddress(street, apt, city, state, zipCode);
  const monthlyTax = annualTax / 12;
  const pricePerSqft = askingPrice / sqft;
  const monthlyInsurance = annualInsurance / 12;
  return {
    address,
    monthlyTax,
    pricePerSqft,
    monthlyInsurance,
    ...propertyInput,
    fairValue: fairValue ?? askingPrice
  };
}, "createProperty");

// src/lib/deals/index.ts
init_crypto_shim();

// src/lib/deals/createDeal.ts
init_crypto_shim();
var createDeal = /* @__PURE__ */ __name((dealInput) => {
  const {
    investor,
    purchaseProperty,
    collateralProperty,
    loanToValue,
    defaultInterestRate,
    mortgageProgram,
    managementPctFee,
    closingCost,
    occupancy
  } = dealInput;
  const loanAmount = collateralProperty.askingPrice * loanToValue;
  const downPayment = purchaseProperty.askingPrice - loanAmount;
  const investorInterestRate = investor.qualifiedMortgageRate?.[occupancy]?.[mortgageProgram]?.interestRate;
  const interestRate = investorInterestRate ? investorInterestRate : defaultInterestRate;
  const mortgage = createMortgage({
    loanAmount,
    interestRate,
    mortgageProgram
  });
  const monthlyHOA = purchaseProperty.monthlyHOA ? purchaseProperty.monthlyHOA : 0;
  const monthlyTax = purchaseProperty.monthlyTax;
  const monthlyInsurance = purchaseProperty.monthlyInsurance;
  const monthlyEscrow = mortgage.initialPeriodicPayment + monthlyTax + monthlyInsurance;
  const monthlyPropertyExpense = monthlyEscrow + monthlyHOA;
  const monthlyPropertyIncome = purchaseProperty.monthlyRent * (1 - managementPctFee);
  const discountedPropertyIncome = monthlyPropertyIncome * 10 / 12;
  const postDealOverallFixedExpense = investor.monthlyFixedExpense + monthlyPropertyExpense;
  const postDealOverallMonthlyIncome = investor.monthlyPostTaxIncome + discountedPropertyIncome;
  const postDealOverallMonthlySavings = postDealOverallMonthlyIncome - postDealOverallFixedExpense - investor.monthlyVariableExpense;
  const postDealCash = investor.cash - downPayment - closingCost;
  const postDealCashPerEscrowInMonths = postDealCash / monthlyEscrow;
  const annualPercentRate = (closingCost + mortgage.totalInterest) / loanAmount / mortgage.amortizationTable.length * 100;
  const noIncomePaymentSurvivingMonths = postDealCash / postDealOverallFixedExpense;
  const noIncomeLifeSurvivingMonths = postDealCash / (postDealOverallFixedExpense + investor.monthlyVariableExpense);
  return {
    mortgage,
    downPayment,
    annualPercentRate,
    monthlyPropertyIncome,
    discountedPropertyIncome,
    monthlyPropertyExpense,
    postDealOverallFixedExpense,
    postDealOverallMonthlyIncome,
    postDealOverallMonthlySavings,
    postDealCash,
    postDealCashPerEscrowInMonths,
    noIncomePaymentSurvivingMonths,
    noIncomeLifeSurvivingMonths,
    ...dealInput
  };
}, "createDeal");

// src/lib/deals/types.ts
init_crypto_shim();

// src/pack/schemas.ts
init_crypto_shim();
var coda = __toESM(require_dist());
var BorrowerSchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.Number },
    name: { type: coda.ValueType.String },
    email: { type: coda.ValueType.String }
  },
  displayProperty: "name",
  idProperty: "id"
});
var LoanSchema = coda.makeObjectSchema({
  properties: {
    id: { type: coda.ValueType.Number }
  },
  displayProperty: "id"
});
var PropertySchema = coda.makeObjectSchema({
  properties: {
    address: { type: coda.ValueType.String },
    askingPrice: { type: coda.ValueType.Number },
    sqft: { type: coda.ValueType.Number },
    monthlyRent: { type: coda.ValueType.Number },
    monthlyTax: { type: coda.ValueType.Number },
    monthlyInsurance: { type: coda.ValueType.Number },
    pricePerSqft: { type: coda.ValueType.Number }
  },
  displayProperty: "address"
});
var MortgageSchema = coda.makeObjectSchema({
  properties: {
    loanAmount: { type: coda.ValueType.Number },
    interestRate: { type: coda.ValueType.Number },
    mortgageProgram: { type: coda.ValueType.String },
    initialPeriodicPayment: { type: coda.ValueType.Number },
    totalInterest: { type: coda.ValueType.Number }
  },
  displayProperty: "loanAmount"
});
var InvestorSchema = coda.makeObjectSchema({
  properties: {
    name: { type: coda.ValueType.String },
    cash: { type: coda.ValueType.Number },
    monthlyIncome: { type: coda.ValueType.Number },
    monthlyExpenses: { type: coda.ValueType.Number }
  },
  displayProperty: "name"
});
var DealSchema = coda.makeObjectSchema({
  properties: {
    mortgage: { type: coda.ValueType.Object, properties: MortgageSchema.properties },
    downPayment: { type: coda.ValueType.Number },
    monthlyPropertyExpense: { type: coda.ValueType.Number },
    monthlyPropertyIncome: { type: coda.ValueType.Number },
    postDealCash: { type: coda.ValueType.Number },
    annualPercentRate: { type: coda.ValueType.Number }
  },
  displayProperty: "postDealCash"
});

// src/pack/helpers.ts
init_crypto_shim();
var _NumberFormatterStrategy = class _NumberFormatterStrategy {
  format(_value, _decimals) {
    throw new Error("This method should be overridden");
  }
};
__name(_NumberFormatterStrategy, "NumberFormatterStrategy");
var NumberFormatterStrategy = _NumberFormatterStrategy;
var _CurrencyFormatter = class _CurrencyFormatter extends NumberFormatterStrategy {
  format(value, decimals = 2) {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }
};
__name(_CurrencyFormatter, "CurrencyFormatter");
var CurrencyFormatter = _CurrencyFormatter;
var _PercentageFormatter = class _PercentageFormatter extends NumberFormatterStrategy {
  format(value) {
    return new Intl.NumberFormat("en-US", {
      style: "percent",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }
};
__name(_PercentageFormatter, "PercentageFormatter");
var PercentageFormatter = _PercentageFormatter;
var _StandardNumberFormatter = class _StandardNumberFormatter extends NumberFormatterStrategy {
  format(value, decimals = 2) {
    return new Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    }).format(value);
  }
};
__name(_StandardNumberFormatter, "StandardNumberFormatter");
var StandardNumberFormatter = _StandardNumberFormatter;
var currencyFormatter = new CurrencyFormatter();
var percentageFormatter = new PercentageFormatter();
var standardNumberFormatter = new StandardNumberFormatter();
var _NumberFormatContext = class _NumberFormatContext {
  constructor(strategy) {
    this.strategy = strategy;
  }
  setStrategy(strategy) {
    this.strategy = strategy;
  }
  executeStrategy(value, decimals) {
    return this.strategy.format(value, decimals);
  }
};
__name(_NumberFormatContext, "NumberFormatContext");
var NumberFormatContext = _NumberFormatContext;

// src/pack/pack.ts
var pack = coda2.newPack();
pack.addFormula({
  name: "CalculateMonthlyPayment",
  description: "Calculate the monthly payment for a mortgage",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "loanAmount",
      description: "The total loan amount"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "interestRate",
      description: "Annual interest rate (as decimal)"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "mortgageProgram",
      description: "Type of mortgage program",
      autocomplete: ["30_Year_Fixed", "15_Year_Fixed", "3_1_ARM", "5_1_ARM", "7_1_ARM", "10_1_ARM"]
    })
  ],
  resultType: coda2.ValueType.Number,
  execute: async function([loanAmount, interestRate, mortgageProgram], context) {
    const mortgage = createMortgage({
      loanAmount,
      interestRate,
      mortgageProgram
    });
    return mortgage.initialPeriodicPayment;
  }
});
pack.addFormula({
  name: "GenerateAmortizationSchedule",
  description: "Generate a complete amortization schedule",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "loanAmount",
      description: "The total loan amount"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "interestRate",
      description: "Annual interest rate (as decimal)"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "mortgageProgram",
      description: "Type of mortgage program"
    })
  ],
  resultType: coda2.ValueType.Array,
  items: coda2.makeObjectSchema({
    properties: {
      period: { type: coda2.ValueType.Number },
      payment: { type: coda2.ValueType.Number },
      principal: { type: coda2.ValueType.Number },
      interest: { type: coda2.ValueType.Number },
      balance: { type: coda2.ValueType.Number }
    }
  }),
  execute: async function([loanAmount, interestRate, mortgageProgram], context) {
    const mortgage = createMortgage({
      loanAmount,
      interestRate,
      mortgageProgram
    });
    return mortgage.amortizationTable;
  }
});
pack.addFormula({
  name: "AnalyzeProperty",
  description: "Analyze a property's metrics",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "property",
      description: "Property details as JSON string"
    })
  ],
  resultType: coda2.ValueType.Object,
  schema: PropertySchema,
  execute: async function([propertyJson], context) {
    const propertyInput = JSON.parse(propertyJson);
    return createProperty(propertyInput);
  }
});
pack.addFormula({
  name: "AnalyzeDeal",
  description: "Analyze a real estate deal",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.String,
      name: "dealInput",
      description: "Deal details as JSON string"
    })
  ],
  resultType: coda2.ValueType.Object,
  schema: DealSchema,
  execute: async function([dealJson], context) {
    const dealInput = JSON.parse(dealJson);
    return createDeal(dealInput);
  }
});
pack.addSyncTable({
  name: "Properties",
  schema: PropertySchema,
  identityName: "Property",
  formula: {
    name: "SyncProperties",
    description: "Sync property data",
    parameters: [],
    execute: async function([], context) {
      return {
        result: []
        // Your property data would go here
      };
    }
  }
});
pack.addSyncTable({
  name: "Deals",
  schema: DealSchema,
  identityName: "Deal",
  formula: {
    name: "SyncDeals",
    description: "Sync deal data",
    parameters: [],
    execute: async function([], context) {
      return {
        result: []
        // Your deal data would go here
      };
    }
  }
});
pack.addColumnFormat({
  name: "Currency",
  instructions: "Format as currency with optional decimals",
  formulaName: "FormatCurrency"
});
pack.addColumnFormat({
  name: "Percentage",
  formulaName: "FormatPercentage",
  instructions: "Format as percentage"
});
pack.addFormula({
  name: "FormatCurrency",
  description: "Format as currency with optional decimals",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "amount",
      description: "Amount to format"
    }),
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "decimals",
      description: "Number of decimal places",
      optional: true
    })
  ],
  resultType: coda2.ValueType.String,
  execute: async function([amount, decimals = 2], context) {
    const contextFormatter = new NumberFormatContext(currencyFormatter);
    return contextFormatter.executeStrategy(amount, decimals);
  }
});
pack.addFormula({
  name: "FormatPercentage",
  description: "Format as percentage",
  parameters: [
    coda2.makeParameter({
      type: coda2.ParameterType.Number,
      name: "value",
      description: "Value to format as percentage"
    })
  ],
  resultType: coda2.ValueType.String,
  execute: async function([value], context) {
    const contextFormatter = new NumberFormatContext(percentageFormatter);
    return contextFormatter.executeStrategy(value);
  }
});
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  pack
});
/*! Bundled license information:

pascalcase/index.js:
  (*!
   * pascalcase <https://github.com/jonschlinkert/pascalcase>
   *
   * Copyright (c) 2015-present, Jon ("Schlink") Schlinkert.
   * Licensed under the MIT License.
   *)
*/
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsiLi4vbm9kZV9tb2R1bGVzL21lcnNlbm5lLXR3aXN0ZXIvc3JjL21lcnNlbm5lLXR3aXN0ZXIuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvdGVzdGluZy9pbmplY3Rpb25zL2NyeXB0b19zaGltLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L3R5cGVzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9AY29kYWhxL3BhY2tzLXNkay9kaXN0L2FwaV90eXBlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL2Vuc3VyZS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL29iamVjdF91dGlscy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL21pZ3JhdGlvbi5qcyIsICIuLi9ub2RlX21vZHVsZXMvcGFzY2FsY2FzZS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9zY2hlbWEuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2Nsb25lL2Nsb25lLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9ldmFsLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvcmFuZ2UuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9yZWYuanMiLCAiLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy9zeW50YXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2VzLWVycm9ycy90eXBlLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1lcnJvcnMvdXJpLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9oYXMtc3ltYm9scy9zaGFtcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvaGFzLXN5bWJvbHMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2hhcy1wcm90by9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvZnVuY3Rpb24tYmluZC9pbXBsZW1lbnRhdGlvbi5qcyIsICIuLi9ub2RlX21vZHVsZXMvZnVuY3Rpb24tYmluZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvaGFzb3duL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9nZXQtaW50cmluc2ljL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9lcy1kZWZpbmUtcHJvcGVydHkvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2dvcGQvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2RlZmluZS1kYXRhLXByb3BlcnR5L2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9oYXMtcHJvcGVydHktZGVzY3JpcHRvcnMvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3NldC1mdW5jdGlvbi1sZW5ndGgvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL2NhbGwtYmluZC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvY2FsbC1iaW5kL2NhbGxCb3VuZC5qcyIsICIuLi9ub2RlX21vZHVsZXMvb2JqZWN0LWluc3BlY3QvdXRpbC5pbnNwZWN0LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9vYmplY3QtaW5zcGVjdC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvc2lkZS1jaGFubmVsL2luZGV4LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9xcy9saWIvZm9ybWF0cy5qcyIsICIuLi9ub2RlX21vZHVsZXMvcXMvbGliL3V0aWxzLmpzIiwgIi4uL25vZGVfbW9kdWxlcy9xcy9saWIvc3RyaW5naWZ5LmpzIiwgIi4uL25vZGVfbW9kdWxlcy9xcy9saWIvcGFyc2UuanMiLCAiLi4vbm9kZV9tb2R1bGVzL3FzL2xpYi9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvcmVxdWlyZXMtcG9ydC9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvcXVlcnlzdHJpbmdpZnkvaW5kZXguanMiLCAiLi4vbm9kZV9tb2R1bGVzL3VybC1wYXJzZS9pbmRleC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3VybC5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oYW5kbGVyX3RlbXBsYXRlcy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9hcGkuanMiLCAiLi4vbm9kZV9tb2R1bGVzL0Bjb2RhaHEvcGFja3Mtc2RrL2Rpc3QvYnVpbGRlci5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3NjaGVtYS5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9oZWxwZXJzL3N2Zy5qcyIsICIuLi9ub2RlX21vZHVsZXMvQGNvZGFocS9wYWNrcy1zZGsvZGlzdC9pbmRleC5qcyIsICIuLi9zcmMvcGFjay9wYWNrLnRzIiwgIi4uL3NyYy9saWIvbW9ydGdhZ2VzL2luZGV4LnRzIiwgIi4uL3NyYy9saWIvbW9ydGdhZ2VzL2NyZWF0ZU1vcnRnYWdlLnRzIiwgIi4uL3NyYy9saWIvbW9ydGdhZ2VzL2NhbGN1bGF0aW9ucy9tb3J0Z2FnZVBheW1lbnQudHMiLCAiLi4vc3JjL2xpYi9tb3J0Z2FnZXMvY2FsY3VsYXRpb25zL2Ftb3J0aXplTGlmZVBheW1lbnRzLnRzIiwgIi4uL3NyYy9saWIvbW9ydGdhZ2VzL2NvbmZpZy9tb3J0Z2FnZVByb2dyYW1Db25maWcudHMiLCAiLi4vc3JjL2xpYi9tb3J0Z2FnZXMvY2FsY3VsYXRpb25zL2Ftb3J0aXplUGVyaW9kaWNQYXltZW50cy50cyIsICIuLi9zcmMvbGliL21vcnRnYWdlcy9jYWxjdWxhdGlvbnMvY2FsY3VsYXRlUGVyaW9kaWNQYXltZW50LnRzIiwgIi4uL3NyYy9saWIvbW9ydGdhZ2VzL3R5cGVzLnRzIiwgIi4uL3NyYy9saWIvbW9ydGdhZ2VzL2NhbGN1bGF0aW9ucy9pbmRleC50cyIsICIuLi9zcmMvbGliL3Byb3BlcnRpZXMvaW5kZXgudHMiLCAiLi4vc3JjL2xpYi9wcm9wZXJ0aWVzL3R5cGVzLnRzIiwgIi4uL3NyYy9saWIvcHJvcGVydGllcy9jcmVhdGVQcm9wZXJ0eS50cyIsICIuLi9zcmMvbGliL2NvbW1vbi91dGlscy50cyIsICIuLi9zcmMvbGliL2RlYWxzL2luZGV4LnRzIiwgIi4uL3NyYy9saWIvZGVhbHMvY3JlYXRlRGVhbC50cyIsICIuLi9zcmMvbGliL2RlYWxzL3R5cGVzLnRzIiwgIi4uL3NyYy9wYWNrL3NjaGVtYXMudHMiLCAiLi4vc3JjL3BhY2svaGVscGVycy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiLypcbiAgaHR0cHM6Ly9naXRodWIuY29tL2JhbmtzZWFuIHdyYXBwZWQgTWFrb3RvIE1hdHN1bW90byBhbmQgVGFrdWppIE5pc2hpbXVyYSdzIGNvZGUgaW4gYSBuYW1lc3BhY2VcbiAgc28gaXQncyBiZXR0ZXIgZW5jYXBzdWxhdGVkLiBOb3cgeW91IGNhbiBoYXZlIG11bHRpcGxlIHJhbmRvbSBudW1iZXIgZ2VuZXJhdG9yc1xuICBhbmQgdGhleSB3b24ndCBzdG9tcCBhbGwgb3ZlciBlYWNob3RoZXIncyBzdGF0ZS5cblxuICBJZiB5b3Ugd2FudCB0byB1c2UgdGhpcyBhcyBhIHN1YnN0aXR1dGUgZm9yIE1hdGgucmFuZG9tKCksIHVzZSB0aGUgcmFuZG9tKClcbiAgbWV0aG9kIGxpa2Ugc286XG5cbiAgdmFyIG0gPSBuZXcgTWVyc2VubmVUd2lzdGVyKCk7XG4gIHZhciByYW5kb21OdW1iZXIgPSBtLnJhbmRvbSgpO1xuXG4gIFlvdSBjYW4gYWxzbyBjYWxsIHRoZSBvdGhlciBnZW5yYW5kX3tmb299KCkgbWV0aG9kcyBvbiB0aGUgaW5zdGFuY2UuXG5cbiAgSWYgeW91IHdhbnQgdG8gdXNlIGEgc3BlY2lmaWMgc2VlZCBpbiBvcmRlciB0byBnZXQgYSByZXBlYXRhYmxlIHJhbmRvbVxuICBzZXF1ZW5jZSwgcGFzcyBhbiBpbnRlZ2VyIGludG8gdGhlIGNvbnN0cnVjdG9yOlxuXG4gIHZhciBtID0gbmV3IE1lcnNlbm5lVHdpc3RlcigxMjMpO1xuXG4gIGFuZCB0aGF0IHdpbGwgYWx3YXlzIHByb2R1Y2UgdGhlIHNhbWUgcmFuZG9tIHNlcXVlbmNlLlxuXG4gIFNlYW4gTWNDdWxsb3VnaCAoYmFua3NlYW5AZ21haWwuY29tKVxuKi9cblxuLypcbiAgIEEgQy1wcm9ncmFtIGZvciBNVDE5OTM3LCB3aXRoIGluaXRpYWxpemF0aW9uIGltcHJvdmVkIDIwMDIvMS8yNi5cbiAgIENvZGVkIGJ5IFRha3VqaSBOaXNoaW11cmEgYW5kIE1ha290byBNYXRzdW1vdG8uXG5cbiAgIEJlZm9yZSB1c2luZywgaW5pdGlhbGl6ZSB0aGUgc3RhdGUgYnkgdXNpbmcgaW5pdF9zZWVkKHNlZWQpXG4gICBvciBpbml0X2J5X2FycmF5KGluaXRfa2V5LCBrZXlfbGVuZ3RoKS5cblxuICAgQ29weXJpZ2h0IChDKSAxOTk3IC0gMjAwMiwgTWFrb3RvIE1hdHN1bW90byBhbmQgVGFrdWppIE5pc2hpbXVyYSxcbiAgIEFsbCByaWdodHMgcmVzZXJ2ZWQuXG5cbiAgIFJlZGlzdHJpYnV0aW9uIGFuZCB1c2UgaW4gc291cmNlIGFuZCBiaW5hcnkgZm9ybXMsIHdpdGggb3Igd2l0aG91dFxuICAgbW9kaWZpY2F0aW9uLCBhcmUgcGVybWl0dGVkIHByb3ZpZGVkIHRoYXQgdGhlIGZvbGxvd2luZyBjb25kaXRpb25zXG4gICBhcmUgbWV0OlxuXG4gICAgIDEuIFJlZGlzdHJpYnV0aW9ucyBvZiBzb3VyY2UgY29kZSBtdXN0IHJldGFpbiB0aGUgYWJvdmUgY29weXJpZ2h0XG4gICAgICAgIG5vdGljZSwgdGhpcyBsaXN0IG9mIGNvbmRpdGlvbnMgYW5kIHRoZSBmb2xsb3dpbmcgZGlzY2xhaW1lci5cblxuICAgICAyLiBSZWRpc3RyaWJ1dGlvbnMgaW4gYmluYXJ5IGZvcm0gbXVzdCByZXByb2R1Y2UgdGhlIGFib3ZlIGNvcHlyaWdodFxuICAgICAgICBub3RpY2UsIHRoaXMgbGlzdCBvZiBjb25kaXRpb25zIGFuZCB0aGUgZm9sbG93aW5nIGRpc2NsYWltZXIgaW4gdGhlXG4gICAgICAgIGRvY3VtZW50YXRpb24gYW5kL29yIG90aGVyIG1hdGVyaWFscyBwcm92aWRlZCB3aXRoIHRoZSBkaXN0cmlidXRpb24uXG5cbiAgICAgMy4gVGhlIG5hbWVzIG9mIGl0cyBjb250cmlidXRvcnMgbWF5IG5vdCBiZSB1c2VkIHRvIGVuZG9yc2Ugb3IgcHJvbW90ZVxuICAgICAgICBwcm9kdWN0cyBkZXJpdmVkIGZyb20gdGhpcyBzb2Z0d2FyZSB3aXRob3V0IHNwZWNpZmljIHByaW9yIHdyaXR0ZW5cbiAgICAgICAgcGVybWlzc2lvbi5cblxuICAgVEhJUyBTT0ZUV0FSRSBJUyBQUk9WSURFRCBCWSBUSEUgQ09QWVJJR0hUIEhPTERFUlMgQU5EIENPTlRSSUJVVE9SU1xuICAgXCJBUyBJU1wiIEFORCBBTlkgRVhQUkVTUyBPUiBJTVBMSUVEIFdBUlJBTlRJRVMsIElOQ0xVRElORywgQlVUIE5PVFxuICAgTElNSVRFRCBUTywgVEhFIElNUExJRUQgV0FSUkFOVElFUyBPRiBNRVJDSEFOVEFCSUxJVFkgQU5EIEZJVE5FU1MgRk9SXG4gICBBIFBBUlRJQ1VMQVIgUFVSUE9TRSBBUkUgRElTQ0xBSU1FRC4gIElOIE5PIEVWRU5UIFNIQUxMIFRIRSBDT1BZUklHSFQgT1dORVIgT1JcbiAgIENPTlRSSUJVVE9SUyBCRSBMSUFCTEUgRk9SIEFOWSBESVJFQ1QsIElORElSRUNULCBJTkNJREVOVEFMLCBTUEVDSUFMLFxuICAgRVhFTVBMQVJZLCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgKElOQ0xVRElORywgQlVUIE5PVCBMSU1JVEVEIFRPLFxuICAgUFJPQ1VSRU1FTlQgT0YgU1VCU1RJVFVURSBHT09EUyBPUiBTRVJWSUNFUzsgTE9TUyBPRiBVU0UsIERBVEEsIE9SXG4gICBQUk9GSVRTOyBPUiBCVVNJTkVTUyBJTlRFUlJVUFRJT04pIEhPV0VWRVIgQ0FVU0VEIEFORCBPTiBBTlkgVEhFT1JZIE9GXG4gICBMSUFCSUxJVFksIFdIRVRIRVIgSU4gQ09OVFJBQ1QsIFNUUklDVCBMSUFCSUxJVFksIE9SIFRPUlQgKElOQ0xVRElOR1xuICAgTkVHTElHRU5DRSBPUiBPVEhFUldJU0UpIEFSSVNJTkcgSU4gQU5ZIFdBWSBPVVQgT0YgVEhFIFVTRSBPRiBUSElTXG4gICBTT0ZUV0FSRSwgRVZFTiBJRiBBRFZJU0VEIE9GIFRIRSBQT1NTSUJJTElUWSBPRiBTVUNIIERBTUFHRS5cblxuXG4gICBBbnkgZmVlZGJhY2sgaXMgdmVyeSB3ZWxjb21lLlxuICAgaHR0cDovL3d3dy5tYXRoLnNjaS5oaXJvc2hpbWEtdS5hYy5qcC9+bS1tYXQvTVQvZW10Lmh0bWxcbiAgIGVtYWlsOiBtLW1hdCBAIG1hdGguc2NpLmhpcm9zaGltYS11LmFjLmpwIChyZW1vdmUgc3BhY2UpXG4qL1xuXG52YXIgTWVyc2VubmVUd2lzdGVyID0gZnVuY3Rpb24oc2VlZCkge1xuXHRpZiAoc2VlZCA9PSB1bmRlZmluZWQpIHtcblx0XHRzZWVkID0gbmV3IERhdGUoKS5nZXRUaW1lKCk7XG5cdH1cblxuXHQvKiBQZXJpb2QgcGFyYW1ldGVycyAqL1xuXHR0aGlzLk4gPSA2MjQ7XG5cdHRoaXMuTSA9IDM5Nztcblx0dGhpcy5NQVRSSVhfQSA9IDB4OTkwOGIwZGY7ICAgLyogY29uc3RhbnQgdmVjdG9yIGEgKi9cblx0dGhpcy5VUFBFUl9NQVNLID0gMHg4MDAwMDAwMDsgLyogbW9zdCBzaWduaWZpY2FudCB3LXIgYml0cyAqL1xuXHR0aGlzLkxPV0VSX01BU0sgPSAweDdmZmZmZmZmOyAvKiBsZWFzdCBzaWduaWZpY2FudCByIGJpdHMgKi9cblxuXHR0aGlzLm10ID0gbmV3IEFycmF5KHRoaXMuTik7IC8qIHRoZSBhcnJheSBmb3IgdGhlIHN0YXRlIHZlY3RvciAqL1xuXHR0aGlzLm10aT10aGlzLk4rMTsgLyogbXRpPT1OKzEgbWVhbnMgbXRbTl0gaXMgbm90IGluaXRpYWxpemVkICovXG5cblx0aWYgKHNlZWQuY29uc3RydWN0b3IgPT0gQXJyYXkpIHtcblx0XHR0aGlzLmluaXRfYnlfYXJyYXkoc2VlZCwgc2VlZC5sZW5ndGgpO1xuXHR9XG5cdGVsc2Uge1xuXHRcdHRoaXMuaW5pdF9zZWVkKHNlZWQpO1xuXHR9XG59XG5cbi8qIGluaXRpYWxpemVzIG10W05dIHdpdGggYSBzZWVkICovXG4vKiBvcmlnaW4gbmFtZSBpbml0X2dlbnJhbmQgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUuaW5pdF9zZWVkID0gZnVuY3Rpb24ocykge1xuXHR0aGlzLm10WzBdID0gcyA+Pj4gMDtcblx0Zm9yICh0aGlzLm10aT0xOyB0aGlzLm10aTx0aGlzLk47IHRoaXMubXRpKyspIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbdGhpcy5tdGktMV0gXiAodGhpcy5tdFt0aGlzLm10aS0xXSA+Pj4gMzApO1xuXHRcdHRoaXMubXRbdGhpcy5tdGldID0gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE4MTI0MzMyNTMpIDw8IDE2KSArIChzICYgMHgwMDAwZmZmZikgKiAxODEyNDMzMjUzKVxuXHRcdCsgdGhpcy5tdGk7XG5cdFx0LyogU2VlIEtudXRoIFRBT0NQIFZvbDIuIDNyZCBFZC4gUC4xMDYgZm9yIG11bHRpcGxpZXIuICovXG5cdFx0LyogSW4gdGhlIHByZXZpb3VzIHZlcnNpb25zLCBNU0JzIG9mIHRoZSBzZWVkIGFmZmVjdCAgICovXG5cdFx0Lyogb25seSBNU0JzIG9mIHRoZSBhcnJheSBtdFtdLiAgICAgICAgICAgICAgICAgICAgICAgICovXG5cdFx0LyogMjAwMi8wMS8wOSBtb2RpZmllZCBieSBNYWtvdG8gTWF0c3Vtb3RvICAgICAgICAgICAgICovXG5cdFx0dGhpcy5tdFt0aGlzLm10aV0gPj4+PSAwO1xuXHRcdC8qIGZvciA+MzIgYml0IG1hY2hpbmVzICovXG5cdH1cbn1cblxuLyogaW5pdGlhbGl6ZSBieSBhbiBhcnJheSB3aXRoIGFycmF5LWxlbmd0aCAqL1xuLyogaW5pdF9rZXkgaXMgdGhlIGFycmF5IGZvciBpbml0aWFsaXppbmcga2V5cyAqL1xuLyoga2V5X2xlbmd0aCBpcyBpdHMgbGVuZ3RoICovXG4vKiBzbGlnaHQgY2hhbmdlIGZvciBDKyssIDIwMDQvMi8yNiAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5pbml0X2J5X2FycmF5ID0gZnVuY3Rpb24oaW5pdF9rZXksIGtleV9sZW5ndGgpIHtcblx0dmFyIGksIGosIGs7XG5cdHRoaXMuaW5pdF9zZWVkKDE5NjUwMjE4KTtcblx0aT0xOyBqPTA7XG5cdGsgPSAodGhpcy5OPmtleV9sZW5ndGggPyB0aGlzLk4gOiBrZXlfbGVuZ3RoKTtcblx0Zm9yICg7IGs7IGstLSkge1xuXHRcdHZhciBzID0gdGhpcy5tdFtpLTFdIF4gKHRoaXMubXRbaS0xXSA+Pj4gMzApXG5cdFx0dGhpcy5tdFtpXSA9ICh0aGlzLm10W2ldIF4gKCgoKChzICYgMHhmZmZmMDAwMCkgPj4+IDE2KSAqIDE2NjQ1MjUpIDw8IDE2KSArICgocyAmIDB4MDAwMGZmZmYpICogMTY2NDUyNSkpKVxuXHRcdCsgaW5pdF9rZXlbal0gKyBqOyAvKiBub24gbGluZWFyICovXG5cdFx0dGhpcy5tdFtpXSA+Pj49IDA7IC8qIGZvciBXT1JEU0laRSA+IDMyIG1hY2hpbmVzICovXG5cdFx0aSsrOyBqKys7XG5cdFx0aWYgKGk+PXRoaXMuTikgeyB0aGlzLm10WzBdID0gdGhpcy5tdFt0aGlzLk4tMV07IGk9MTsgfVxuXHRcdGlmIChqPj1rZXlfbGVuZ3RoKSBqPTA7XG5cdH1cblx0Zm9yIChrPXRoaXMuTi0xOyBrOyBrLS0pIHtcblx0XHR2YXIgcyA9IHRoaXMubXRbaS0xXSBeICh0aGlzLm10W2ktMV0gPj4+IDMwKTtcblx0XHR0aGlzLm10W2ldID0gKHRoaXMubXRbaV0gXiAoKCgoKHMgJiAweGZmZmYwMDAwKSA+Pj4gMTYpICogMTU2NjA4Mzk0MSkgPDwgMTYpICsgKHMgJiAweDAwMDBmZmZmKSAqIDE1NjYwODM5NDEpKVxuXHRcdC0gaTsgLyogbm9uIGxpbmVhciAqL1xuXHRcdHRoaXMubXRbaV0gPj4+PSAwOyAvKiBmb3IgV09SRFNJWkUgPiAzMiBtYWNoaW5lcyAqL1xuXHRcdGkrKztcblx0XHRpZiAoaT49dGhpcy5OKSB7IHRoaXMubXRbMF0gPSB0aGlzLm10W3RoaXMuTi0xXTsgaT0xOyB9XG5cdH1cblxuXHR0aGlzLm10WzBdID0gMHg4MDAwMDAwMDsgLyogTVNCIGlzIDE7IGFzc3VyaW5nIG5vbi16ZXJvIGluaXRpYWwgYXJyYXkgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwweGZmZmZmZmZmXS1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9pbnQzMiAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW50ID0gZnVuY3Rpb24oKSB7XG5cdHZhciB5O1xuXHR2YXIgbWFnMDEgPSBuZXcgQXJyYXkoMHgwLCB0aGlzLk1BVFJJWF9BKTtcblx0LyogbWFnMDFbeF0gPSB4ICogTUFUUklYX0EgIGZvciB4PTAsMSAqL1xuXG5cdGlmICh0aGlzLm10aSA+PSB0aGlzLk4pIHsgLyogZ2VuZXJhdGUgTiB3b3JkcyBhdCBvbmUgdGltZSAqL1xuXHRcdHZhciBraztcblxuXHRcdGlmICh0aGlzLm10aSA9PSB0aGlzLk4rMSkgIC8qIGlmIGluaXRfc2VlZCgpIGhhcyBub3QgYmVlbiBjYWxsZWQsICovXG5cdFx0XHR0aGlzLmluaXRfc2VlZCg1NDg5KTsgIC8qIGEgZGVmYXVsdCBpbml0aWFsIHNlZWQgaXMgdXNlZCAqL1xuXG5cdFx0Zm9yIChraz0wO2trPHRoaXMuTi10aGlzLk07a2srKykge1xuXHRcdFx0eSA9ICh0aGlzLm10W2trXSZ0aGlzLlVQUEVSX01BU0spfCh0aGlzLm10W2trKzFdJnRoaXMuTE9XRVJfTUFTSyk7XG5cdFx0XHR0aGlzLm10W2trXSA9IHRoaXMubXRba2srdGhpcy5NXSBeICh5ID4+PiAxKSBeIG1hZzAxW3kgJiAweDFdO1xuXHRcdH1cblx0XHRmb3IgKDtrazx0aGlzLk4tMTtraysrKSB7XG5cdFx0XHR5ID0gKHRoaXMubXRba2tdJnRoaXMuVVBQRVJfTUFTSyl8KHRoaXMubXRba2srMV0mdGhpcy5MT1dFUl9NQVNLKTtcblx0XHRcdHRoaXMubXRba2tdID0gdGhpcy5tdFtraysodGhpcy5NLXRoaXMuTildIF4gKHkgPj4+IDEpIF4gbWFnMDFbeSAmIDB4MV07XG5cdFx0fVxuXHRcdHkgPSAodGhpcy5tdFt0aGlzLk4tMV0mdGhpcy5VUFBFUl9NQVNLKXwodGhpcy5tdFswXSZ0aGlzLkxPV0VSX01BU0spO1xuXHRcdHRoaXMubXRbdGhpcy5OLTFdID0gdGhpcy5tdFt0aGlzLk0tMV0gXiAoeSA+Pj4gMSkgXiBtYWcwMVt5ICYgMHgxXTtcblxuXHRcdHRoaXMubXRpID0gMDtcblx0fVxuXG5cdHkgPSB0aGlzLm10W3RoaXMubXRpKytdO1xuXG5cdC8qIFRlbXBlcmluZyAqL1xuXHR5IF49ICh5ID4+PiAxMSk7XG5cdHkgXj0gKHkgPDwgNykgJiAweDlkMmM1NjgwO1xuXHR5IF49ICh5IDw8IDE1KSAmIDB4ZWZjNjAwMDA7XG5cdHkgXj0gKHkgPj4+IDE4KTtcblxuXHRyZXR1cm4geSA+Pj4gMDtcbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwweDdmZmZmZmZmXS1pbnRlcnZhbCAqL1xuLyogb3JpZ2luIG5hbWUgZ2VucmFuZF9pbnQzMSAqL1xuTWVyc2VubmVUd2lzdGVyLnByb3RvdHlwZS5yYW5kb21faW50MzEgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuICh0aGlzLnJhbmRvbV9pbnQoKT4+PjEpO1xufVxuXG4vKiBnZW5lcmF0ZXMgYSByYW5kb20gbnVtYmVyIG9uIFswLDFdLXJlYWwtaW50ZXJ2YWwgKi9cbi8qIG9yaWdpbiBuYW1lIGdlbnJhbmRfcmVhbDEgKi9cbk1lcnNlbm5lVHdpc3Rlci5wcm90b3R5cGUucmFuZG9tX2luY2wgPSBmdW5jdGlvbigpIHtcblx0cmV0dXJuIHRoaXMucmFuZG9tX2ludCgpKigxLjAvNDI5NDk2NzI5NS4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyLTEgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiBbMCwxKS1yZWFsLWludGVydmFsICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbSA9IGZ1bmN0aW9uKCkge1xuXHRyZXR1cm4gdGhpcy5yYW5kb21faW50KCkqKDEuMC80Mjk0OTY3Mjk2LjApO1xuXHQvKiBkaXZpZGVkIGJ5IDJeMzIgKi9cbn1cblxuLyogZ2VuZXJhdGVzIGEgcmFuZG9tIG51bWJlciBvbiAoMCwxKS1yZWFsLWludGVydmFsICovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlYWwzICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9leGNsID0gZnVuY3Rpb24oKSB7XG5cdHJldHVybiAodGhpcy5yYW5kb21faW50KCkgKyAwLjUpKigxLjAvNDI5NDk2NzI5Ni4wKTtcblx0LyogZGl2aWRlZCBieSAyXjMyICovXG59XG5cbi8qIGdlbmVyYXRlcyBhIHJhbmRvbSBudW1iZXIgb24gWzAsMSkgd2l0aCA1My1iaXQgcmVzb2x1dGlvbiovXG4vKiBvcmlnaW4gbmFtZSBnZW5yYW5kX3JlczUzICovXG5NZXJzZW5uZVR3aXN0ZXIucHJvdG90eXBlLnJhbmRvbV9sb25nID0gZnVuY3Rpb24oKSB7XG5cdHZhciBhPXRoaXMucmFuZG9tX2ludCgpPj4+NSwgYj10aGlzLnJhbmRvbV9pbnQoKT4+PjY7XG5cdHJldHVybihhKjY3MTA4ODY0LjArYikqKDEuMC85MDA3MTk5MjU0NzQwOTkyLjApO1xufVxuXG4vKiBUaGVzZSByZWFsIHZlcnNpb25zIGFyZSBkdWUgdG8gSXNha3UgV2FkYSwgMjAwMi8wMS8wOSBhZGRlZCAqL1xuXG5tb2R1bGUuZXhwb3J0cyA9IE1lcnNlbm5lVHdpc3RlcjtcbiIsICIvLyBpdm0gZG9lbnMndCBoYXZlIGEgY3J5cHRvIGltcGxlbWVudGF0aW9uLiBzaW5jZSB3ZSBicm93c2VyaWZ5IG1vZHVsZXMgYWxyZWFkeSwgdGhpcyBzaGltIGltcGxlbWVudHMgdGhlIGJyb3dzZXIgY3J5cHRvIGludGVyZmFjZS5cbi8vIGluc3BpcmVkIGJ5IGh0dHBzOi8vZ2l0aHViLmNvbS9rdW1hdmlzL3BvbHlmaWxsLWNyeXB0by5nZXRyYW5kb212YWx1ZXMvYmxvYi9tYXN0ZXIvaW5kZXguanNcblxudmFyIE1lcnNlbm5lVHdpc3RlciA9IHJlcXVpcmUoJ21lcnNlbm5lLXR3aXN0ZXInKTtcblxudmFyIHR3aXN0ZXIgPSBuZXcgTWVyc2VubmVUd2lzdGVyKE1hdGgucmFuZG9tKCkgKiBOdW1iZXIuTUFYX1NBRkVfSU5URUdFUik7XG5cbmZ1bmN0aW9uIGdldFJhbmRvbVZhbHVlcyhhYnYpIHtcbiAgdmFyIGwgPSBhYnYubGVuZ3RoO1xuICB3aGlsZSAobC0tKSB7XG4gICAgYWJ2W2xdID0gTWF0aC5mbG9vcihyYW5kb21GbG9hdCgpICogMjU2KTtcbiAgfVxuICByZXR1cm4gYWJ2O1xufVxuXG5mdW5jdGlvbiByYW5kb21GbG9hdCgpIHtcbiAgcmV0dXJuIHR3aXN0ZXIucmFuZG9tKCk7XG59XG5cbmV4cG9ydCBjb25zdCBjcnlwdG8gPSB7XG4gIGdldFJhbmRvbVZhbHVlcyxcbn07XG5cbi8vIGVzYnVpbGQgaXNuJ3QgaW5qZWN0aW5nIHRoZSBzaGltIGV4cG9ydHMgaW50byBnbG9iYWwuIGluIHRoaXMgcGFydGljdWxhciBjYXNlLCBjcnlwdG9cbi8vIGxpYnJhcnkgaXMgdXN1YWxseSB1c2VkIGFzIGdsb2JhbC5jcnlwdG8gd2hpY2ggcmV0dXJucyB1bmRlZmluZWQgb3RoZXJ3aXNlLlxuLy9cbi8vIGFsdGVybmF0aXZlbHkgYSBmZXcgb3RoZXIgYXBwcm9hY2hlcyBhcmUgdHJpZWQ6XG4vLyAtIHNoaW0gZ2xvYmFsOiB3aGljaCBkb2Vzbid0IHdvcmsgd2l0aCBWTSBzb21laG93IHNpbmNlIHRoZSBWTSBtYW5hZ2VzIGNvbnRleHQuZ2xvYmFsIHdoaWNoXG4vLyAgIHNlZW1zIGEgZGlmZmVyZW50IG9iamVjdCBmcm9tIHRoZSBnbG9iYWwgaGVyZS4gY2F1c2luZyBtYW5pZmVzdCB0byBiZSB1bmRlZmluZWQuXG4vLyAtIHVzZSBlc2J1aWxkIGRlZmluZSBnbG9iYWwuY3J5cHRvOiBjcnlwdG8uIGRpZG4ndCB3b3JrLlxuLy8gLSBodHRwczovL2dpdGh1Yi5jb20vZXZhbncvZXNidWlsZC9pc3N1ZXMvMjk2IERpZG4ndCB3b3JrIHNpbmNlIHdlIGJhbm5lZCBldmFsIGluIFZNLlxuLy9cbi8vIExhc3RseSwgd2UgY2FuIG1vdmUgdGhpcyBzaGltIHRvIHRodW5rIGJ1bmRsZSBhbmQgcmVnaXN0ZXIgaXQgaW50byBnbG9iYWwgZnJvbSB0aGUgdGh1bmsgYnVuZGxlLlxuLy8gSXQgaGFzIHRoZSBzYW1lIHNpZGUgZWZmZWN0IG9mIHRoZSBzaGltIHRob3VnaC5cbi8vXG4vLyBwbGVhc2Ugbm90ZSB0aGF0IHRoaXMgY2F1c2VzIGEgZ2xvYmFsIGxlYWsgYW5kIG5lZWRzIGJlIGlnbm9yZWQgaW4gc29tZSBjb25maWdzLlxuLy8gTm9kZSAxOSBoYXMgbmF0aXZlIHN1cHBvcnQgZm9yIHRoZSBjcnlwdG8gbW9kdWxlLlxuaWYgKCFnbG9iYWwuY3J5cHRvPy5nZXRSYW5kb21WYWx1ZXMpIHtcbiAgZ2xvYmFsLmNyeXB0byA9IGNyeXB0bztcbn1cbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuSHR0cFN0YXR1c0NvZGUgPSBleHBvcnRzLlN5bmNJbnRlcnZhbCA9IGV4cG9ydHMuUXVvdGFMaW1pdFR5cGUgPSBleHBvcnRzLkZlYXR1cmVTZXQgPSBleHBvcnRzLlJlc2VydmVkQXV0aGVudGljYXRpb25OYW1lcyA9IGV4cG9ydHMuVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24gPSBleHBvcnRzLlBvc3RTZXR1cFR5cGUgPSBleHBvcnRzLkF1dGhlbnRpY2F0aW9uVHlwZSA9IGV4cG9ydHMuUGFja0NhdGVnb3J5ID0gdm9pZCAwO1xuLyoqXG4gKiBAZGVwcmVjYXRlZFxuICovXG52YXIgUGFja0NhdGVnb3J5O1xuKGZ1bmN0aW9uIChQYWNrQ2F0ZWdvcnkpIHtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJDUk1cIl0gPSBcIkNSTVwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkNhbGVuZGFyXCJdID0gXCJDYWxlbmRhclwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkNvbW11bmljYXRpb25cIl0gPSBcIkNvbW11bmljYXRpb25cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJEYXRhU3RvcmFnZVwiXSA9IFwiRGF0YVN0b3JhZ2VcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJEZXNpZ25cIl0gPSBcIkRlc2lnblwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIkZpbmFuY2lhbFwiXSA9IFwiRmluYW5jaWFsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiRnVuXCJdID0gXCJGdW5cIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJHZW9cIl0gPSBcIkdlb1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIklUXCJdID0gXCJJVFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIk1hdGhlbWF0aWNzXCJdID0gXCJNYXRoZW1hdGljc1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIk9yZ2FuaXphdGlvblwiXSA9IFwiT3JnYW5pemF0aW9uXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiUmVjcnVpdGluZ1wiXSA9IFwiUmVjcnVpdGluZ1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNob3BwaW5nXCJdID0gXCJTaG9wcGluZ1wiO1xuICAgIFBhY2tDYXRlZ29yeVtcIlNvY2lhbFwiXSA9IFwiU29jaWFsXCI7XG4gICAgUGFja0NhdGVnb3J5W1wiU3BvcnRzXCJdID0gXCJTcG9ydHNcIjtcbiAgICBQYWNrQ2F0ZWdvcnlbXCJUcmF2ZWxcIl0gPSBcIlRyYXZlbFwiO1xuICAgIFBhY2tDYXRlZ29yeVtcIldlYXRoZXJcIl0gPSBcIldlYXRoZXJcIjtcbn0pKFBhY2tDYXRlZ29yeSB8fCAoZXhwb3J0cy5QYWNrQ2F0ZWdvcnkgPSBQYWNrQ2F0ZWdvcnkgPSB7fSkpO1xuLyoqXG4gKiBBdXRoZW50aWNhdGlvbiB0eXBlcyBzdXBwb3J0ZWQgYnkgQ29kYSBQYWNrcy5cbiAqXG4gKiBAc2VlIFtBdXRoZW50aWNhdGluZyB3aXRoIG90aGVyIHNlcnZpY2VzXShodHRwczovL2NvZGEuaW8vcGFja3MvYnVpbGQvbGF0ZXN0L2d1aWRlcy9iYXNpY3MvYXV0aGVudGljYXRpb24vKVxuICogQHNlZSBbQXV0aGVudGljYXRpb24gc2FtcGxlc10oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9zYW1wbGVzL3RvcGljL2F1dGhlbnRpY2F0aW9uLylcbiAqL1xudmFyIEF1dGhlbnRpY2F0aW9uVHlwZTtcbihmdW5jdGlvbiAoQXV0aGVudGljYXRpb25UeXBlKSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRoaXMgcGFjayBkb2VzIG5vdCB1c2UgYXV0aGVudGljYXRpb24uIFlvdSBtYXkgYWxzbyBvbWl0IGFuIGF1dGhlbnRpY2F0aW9uIGRlY2xhcmF0aW9uIGVudGlyZWx5LlxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIk5vbmVcIl0gPSBcIk5vbmVcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYW4gSFRUUCBoZWFkZXIgb2YgdGhlIGZvcm0gYEF1dGhvcml6YXRpb246IEJlYXJlciA8dG9rZW4+YC5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEhlYWRlckJlYXJlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiSGVhZGVyQmVhcmVyVG9rZW5cIl0gPSBcIkhlYWRlckJlYXJlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGFuIEhUVFAgaGVhZGVyIHdpdGggYSBjdXN0b20gbmFtZSBhbmQgdG9rZW4gcHJlZml4IHRoYXQgeW91IHNwZWNpZnkuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDdXN0b21IZWFkZXJUb2tlbkF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkN1c3RvbUhlYWRlclRva2VuXCJdID0gXCJDdXN0b21IZWFkZXJUb2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBtdWx0aXBsZSBIVFRQIGhlYWRlcnMgdGhhdCB5b3Ugc3BlY2lmeS5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIE11bHRpSGVhZGVyVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJNdWx0aUhlYWRlclRva2VuXCJdID0gXCJNdWx0aUhlYWRlclRva2VuXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIGEgdG9rZW4gdGhhdCBpcyBwYXNzZWQgYXMgYSBVUkwgcGFyYW1ldGVyIHdpdGggZWFjaCByZXF1ZXN0LCBlLmcuXG4gICAgICogYGh0dHBzOi8vZXhhbXBsZS5jb20vYXBpP3BhcmFtTmFtZT10b2tlbmAuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBRdWVyeVBhcmFtVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJRdWVyeVBhcmFtVG9rZW5cIl0gPSBcIlF1ZXJ5UGFyYW1Ub2tlblwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB1c2luZyBtdWx0aXBsZSB0b2tlbnMsIGVhY2ggcGFzc2VkIGFzIGEgZGlmZmVyZW50IFVSTCBwYXJhbWV0ZXIsIGUuZy5cbiAgICAgKiBgaHR0cHM6Ly9leGFtcGxlLmNvbS9hcGk/cGFyYW0xPXRva2VuMSZwYXJhbTI9dG9rZW4yYFxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgTXVsdGlRdWVyeVBhcmFtVG9rZW5BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJNdWx0aVF1ZXJ5UGFyYW1Ub2tlblwiXSA9IFwiTXVsdGlRdWVyeVBhcmFtVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgT0F1dGgyLiBUaGlzIGlzIHRoZSBtb3N0IGNvbW1vbiB0eXBlIG9mIE9BdXRoMiwgd2hpY2ggaW52b2x2ZXMgdGhlIHVzZXIgYXBwcm92aW5nIGFjY2VzcyB0b1xuICAgICAqIHRoZWlyIGFjY291bnQgYmVmb3JlIGJlaW5nIGdyYW50ZWQgYSB0b2tlbi5cbiAgICAgKiBUaGUgQVBJIG11c3QgdXNlIGEgKGxhcmdlbHkpIHN0YW5kYXJkcy1jb21wbGlhbnQgaW1wbGVtZW50YXRpb24gb2YgT0F1dGgyLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgT0F1dGgyQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiT0F1dGgyXCJdID0gXCJPQXV0aDJcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgT0F1dGgyIGNsaWVudCBjcmVkZW50aWFscy4gVGhpcyBpcyBhIGxlc3MgY29tbW9uIHR5cGUgb2YgT0F1dGgyLFxuICAgICAqIHdoaWNoIGludm9sdmVzIGV4Y2hhbmdpbmcgYSBjbGllbnQgSUQgYW5kIHNlY3JldCBmb3IgYSB0ZW1wb3JhcnkgYWNjZXNzIHRva2VuLlxuICAgICAqXG4gICAgICogQHNlZSBbT0F1dGgyIGNsaWVudCBjcmVkZW50aWFscyBzcGVjXShodHRwczovL29hdXRoLm5ldC8yL2dyYW50LXR5cGVzL2NsaWVudC1jcmVkZW50aWFscy8pXG4gICAgICogQHNlZSB7QGxpbmsgT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHN9XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiT0F1dGgyQ2xpZW50Q3JlZGVudGlhbHNcIl0gPSBcIk9BdXRoMkNsaWVudENyZWRlbnRpYWxzXCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHVzaW5nIEhUVFAgQmFzaWMgYXV0aG9yaXphdGlvbi4gVGhlIHVzZXIgcHJvdmlkZXMgYSB1c2VybmFtZSBhbmQgcGFzc3dvcmRcbiAgICAgKiAoc29tZXRpbWVzIG9wdGlvbmFsKSB3aGljaCBhcmUgaW5jbHVkZWQgYXMgYW4gSFRUUCBoZWFkZXIgYWNjb3JkaW5nIHRvIHRoZSBCYXNpYyBhdXRoIHN0YW5kYXJkLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgV2ViQmFzaWNBdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJXZWJCYXNpY1wiXSA9IFwiV2ViQmFzaWNcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgaW4gYSBjdXN0b20gd2F5IGJ5IGhhdmluZyBvbmUgb3IgbW9yZSBhcmJpdHJhcnkgc2VjcmV0IHZhbHVlcyBpbnNlcnRlZCBpbnRvIHRoZSByZXF1ZXN0IFVSTCwgYm9keSxcbiAgICAgKiBoZWFkZXJzLCBvciB0aGUgZm9ybSBkYXRhIHVzaW5nIHRlbXBsYXRlIHJlcGxhY2VtZW50LiBBcHByb3ZhbCBmcm9tIENvZGEgaXMgcmVxdWlyZWQuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBDdXN0b21BdXRoZW50aWNhdGlvbn1cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJDdXN0b21cIl0gPSBcIkN1c3RvbVwiO1xuICAgIC8qKlxuICAgICAqIEF1dGhlbnRpY2F0ZSB0byBBbWF6b24gV2ViIFNlcnZpY2VzIHVzaW5nIGFuIElBTSBhY2Nlc3Mga2V5IGlkICYgc2VjcmV0IGFjY2VzcyBrZXkgcGFpci5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEFXU0FjY2Vzc0tleUF1dGhlbnRpY2F0aW9ufVxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkFXU0FjY2Vzc0tleVwiXSA9IFwiQVdTQWNjZXNzS2V5XCI7XG4gICAgLyoqXG4gICAgICogQXV0aGVudGljYXRlIHRvIEFtYXpvbiBXZWIgU2VydmljZXMgYnkgYXNzdW1pbmcgYW4gSUFNIHJvbGUuIFRoaXMgaXMgbm90IHlldCBzdXBwb3J0ZWQuXG4gICAgICpcbiAgICAgKiBAc2VlIHtAbGluayBBV1NBc3N1bWVSb2xlQXV0aGVudGljYXRpb259XG4gICAgICogQGhpZGRlblxuICAgICAqL1xuICAgIEF1dGhlbnRpY2F0aW9uVHlwZVtcIkFXU0Fzc3VtZVJvbGVcIl0gPSBcIkFXU0Fzc3VtZVJvbGVcIjtcbiAgICAvKipcbiAgICAgKiBBdXRoZW50aWNhdGUgdXNpbmcgYSBDb2RhIFJFU1QgQVBJIHRva2VuLCBzZW50IGFzIGFuIEhUVFAgaGVhZGVyLlxuICAgICAqXG4gICAgICogQHNlZSB7QGxpbmsgQ29kYUFwaUJlYXJlclRva2VuQXV0aGVudGljYXRpb259XG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiQ29kYUFwaUhlYWRlckJlYXJlclRva2VuXCJdID0gXCJDb2RhQXBpSGVhZGVyQmVhcmVyVG9rZW5cIjtcbiAgICAvKipcbiAgICAgKiBPbmx5IGZvciB1c2UgYnkgQ29kYS1hdXRob3JlZCBwYWNrcy5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEdvb2dsZURvbWFpbldpZGVEZWxlZ2F0aW9uQXV0aGVudGljYXRpb259XG4gICAgICogVE9ETyhuZWFsKTogVW5oaWRlLlxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJHb29nbGVEb21haW5XaWRlRGVsZWdhdGlvblwiXSA9IFwiR29vZ2xlRG9tYWluV2lkZURlbGVnYXRpb25cIjtcbiAgICAvKipcbiAgICAgKiBPbmx5IGZvciB1c2UgYnkgQ29kYS1hdXRob3JlZCBwYWNrcy5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIEdvb2dsZVNlcnZpY2VBY2NvdW50QXV0aGVudGljYXRpb259XG4gICAgICogVE9ETyhuZWFsKTogVW5oaWRlLlxuICAgICAqIEBoaWRkZW5cbiAgICAgKi9cbiAgICBBdXRoZW50aWNhdGlvblR5cGVbXCJHb29nbGVTZXJ2aWNlQWNjb3VudFwiXSA9IFwiR29vZ2xlU2VydmljZUFjY291bnRcIjtcbiAgICAvKipcbiAgICAgKiBPbmx5IGZvciB1c2UgYnkgQ29kYS1hdXRob3JlZCBwYWNrcy5cbiAgICAgKlxuICAgICAqIEBzZWUge0BsaW5rIFZhcmlvdXNBdXRoZW50aWNhdGlvbn1cbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgQXV0aGVudGljYXRpb25UeXBlW1wiVmFyaW91c1wiXSA9IFwiVmFyaW91c1wiO1xufSkoQXV0aGVudGljYXRpb25UeXBlIHx8IChleHBvcnRzLkF1dGhlbnRpY2F0aW9uVHlwZSA9IEF1dGhlbnRpY2F0aW9uVHlwZSA9IHt9KSk7XG4vKipcbiAqIEVudW1lcmF0aW9uIG9mIHBvc3QtYWNjb3VudC1zZXR1cCBzdGVwIHR5cGVzLiBTZWUge0BsaW5rIFBvc3RTZXR1cH0uXG4gKi9cbnZhciBQb3N0U2V0dXBUeXBlO1xuKGZ1bmN0aW9uIChQb3N0U2V0dXBUeXBlKSB7XG4gICAgLyoqXG4gICAgICogU2VlIHtAbGluayBTZXRFbmRwb2ludH0uXG4gICAgICovXG4gICAgUG9zdFNldHVwVHlwZVtcIlNldEVuZHBvaW50XCJdID0gXCJTZXRFbmRQb2ludFwiO1xufSkoUG9zdFNldHVwVHlwZSB8fCAoZXhwb3J0cy5Qb3N0U2V0dXBUeXBlID0gUG9zdFNldHVwVHlwZSA9IHt9KSk7XG4vKipcbiAqIFdoZXJlIHRvIHBhc3MgdGhlIGNsaWVudCBjcmVkZW50aWFscyAoY2xpZW50IElEIGFuZCBjbGllbnQgc2VjcmV0KSB3aGVuIG1ha2luZyB0aGUgT0F1dGgyIHRva2VuXG4gKiBleGNoYW5nZSByZXF1ZXN0LiBVc2VkIGluIHtAbGluayBPQXV0aDJBdXRoZW50aWNhdGlvbi5jcmVkZW50aWFsc0xvY2F0aW9ufS5cbiAqL1xudmFyIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uO1xuKGZ1bmN0aW9uIChUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbikge1xuICAgIC8qKlxuICAgICAqIEFsbG93IENvZGEgdG8gZGV0ZXJtaW5lIHRoaXMgYXV0b21hdGljYWxseS4gQ3VycmVudGx5IHRoYXQgbWVhbnMgQ29kYSB0cmllcyBwYXNzaW5nIHRoZVxuICAgICAqIGNyZWRlbnRpYWxzIGluIHRoZSBib2R5IGZpcnN0LCBhbmQgaWYgdGhhdCBmYWlscyB0aGVuIHRyaWVzIHBhc3NpbmcgdGhlbSBpbiB0aGUgQXV0aG9yaXphdGlvblxuICAgICAqIGhlYWRlci5cbiAgICAgKi9cbiAgICBUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbltcIkF1dG9tYXRpY1wiXSA9IFwiQXV0b21hdGljXCI7XG4gICAgLyoqXG4gICAgICogVGhlIGNyZWRlbnRpYWxzIGFyZSBwYXNzZWQgaW4gdGhlIGJvZHkgb2YgdGhlIHJlcXVlc3QsIGVuY29kZWQgYXNcbiAgICAgKiBgYXBwbGljYXRpb24veC13d3ctZm9ybS11cmxlbmNvZGVkYCBhbG9uZyB3aXRoIHRoZSBvdGhlciBwYXJhbWV0ZXJzLlxuICAgICAqL1xuICAgIFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uW1wiQm9keVwiXSA9IFwiQm9keVwiO1xuICAgIC8qKlxuICAgICAqIFRoZSBjcmVkZW50aWFscyBhcmUgcGFzc2VkIGluIHRoZSBBdXRob3JpemF0aW9uIGhlYWRlciB1c2luZyB0aGUgYEJhc2ljYCBzY2hlbWUuXG4gICAgICovXG4gICAgVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb25bXCJBdXRob3JpemF0aW9uSGVhZGVyXCJdID0gXCJBdXRob3JpemF0aW9uSGVhZGVyXCI7XG59KShUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiB8fCAoZXhwb3J0cy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiA9IFRva2VuRXhjaGFuZ2VDcmVkZW50aWFsc0xvY2F0aW9uID0ge30pKTtcbi8qKlxuICogQGhpZGRlblxuICovXG52YXIgUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzO1xuKGZ1bmN0aW9uIChSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMpIHtcbiAgICAvKipcbiAgICAgKiBSZWZlcmVuY2VzIHRoZSBkZWZhdWx0IHVzZXIgYXV0aGVudGljYXRpb24gb2YgdGhlIHBhY2suXG4gICAgICovXG4gICAgUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzW1wiRGVmYXVsdFwiXSA9IFwiZGVmYXVsdFVzZXJBdXRoZW50aWNhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIFJlZmVyZW5jZXMgdGhlIHN5c3RlbSBhdXRoZW50aWNhdGlvbiBvZiB0aGUgcGFjay5cbiAgICAgKi9cbiAgICBSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXNbXCJTeXN0ZW1cIl0gPSBcInN5c3RlbUF1dGhlbnRpY2F0aW9uXCI7XG59KShSZXNlcnZlZEF1dGhlbnRpY2F0aW9uTmFtZXMgfHwgKGV4cG9ydHMuUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzID0gUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzID0ge30pKTtcbi8qKlxuICogQGRlcHJlY2F0ZWRcbiAqIEBpZ25vcmVcbiAqL1xudmFyIEZlYXR1cmVTZXQ7XG4oZnVuY3Rpb24gKEZlYXR1cmVTZXQpIHtcbiAgICBGZWF0dXJlU2V0W1wiQmFzaWNcIl0gPSBcIkJhc2ljXCI7XG4gICAgRmVhdHVyZVNldFtcIlByb1wiXSA9IFwiUHJvXCI7XG4gICAgRmVhdHVyZVNldFtcIlRlYW1cIl0gPSBcIlRlYW1cIjtcbiAgICBGZWF0dXJlU2V0W1wiRW50ZXJwcmlzZVwiXSA9IFwiRW50ZXJwcmlzZVwiO1xufSkoRmVhdHVyZVNldCB8fCAoZXhwb3J0cy5GZWF0dXJlU2V0ID0gRmVhdHVyZVNldCA9IHt9KSk7XG4vKipcbiAqIEBpZ25vcmVcbiAqIEBkZXByZWNhdGVkXG4gKi9cbnZhciBRdW90YUxpbWl0VHlwZTtcbihmdW5jdGlvbiAoUXVvdGFMaW1pdFR5cGUpIHtcbiAgICBRdW90YUxpbWl0VHlwZVtcIkFjdGlvblwiXSA9IFwiQWN0aW9uXCI7XG4gICAgUXVvdGFMaW1pdFR5cGVbXCJHZXR0ZXJcIl0gPSBcIkdldHRlclwiO1xuICAgIFF1b3RhTGltaXRUeXBlW1wiU3luY1wiXSA9IFwiU3luY1wiO1xuICAgIFF1b3RhTGltaXRUeXBlW1wiTWV0YWRhdGFcIl0gPSBcIk1ldGFkYXRhXCI7XG59KShRdW90YUxpbWl0VHlwZSB8fCAoZXhwb3J0cy5RdW90YUxpbWl0VHlwZSA9IFF1b3RhTGltaXRUeXBlID0ge30pKTtcbi8qKlxuICogQGlnbm9yZVxuICogQGRlcHJlY2F0ZWRcbiAqL1xudmFyIFN5bmNJbnRlcnZhbDtcbihmdW5jdGlvbiAoU3luY0ludGVydmFsKSB7XG4gICAgU3luY0ludGVydmFsW1wiTWFudWFsXCJdID0gXCJNYW51YWxcIjtcbiAgICBTeW5jSW50ZXJ2YWxbXCJEYWlseVwiXSA9IFwiRGFpbHlcIjtcbiAgICBTeW5jSW50ZXJ2YWxbXCJIb3VybHlcIl0gPSBcIkhvdXJseVwiO1xuICAgIFN5bmNJbnRlcnZhbFtcIkV2ZXJ5VGVuTWludXRlc1wiXSA9IFwiRXZlcnlUZW5NaW51dGVzXCI7XG59KShTeW5jSW50ZXJ2YWwgfHwgKGV4cG9ydHMuU3luY0ludGVydmFsID0gU3luY0ludGVydmFsID0ge30pKTtcbnZhciBIdHRwU3RhdHVzQ29kZTtcbihmdW5jdGlvbiAoSHR0cFN0YXR1c0NvZGUpIHtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk9rXCJdID0gMjAwXSA9IFwiT2tcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIkNyZWF0ZWRcIl0gPSAyMDFdID0gXCJDcmVhdGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJBY2NlcHRlZFwiXSA9IDIwMl0gPSBcIkFjY2VwdGVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJOb0NvbnRlbnRcIl0gPSAyMDRdID0gXCJOb0NvbnRlbnRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk1vdmVkUGVybWFuZW50bHlcIl0gPSAzMDFdID0gXCJNb3ZlZFBlcm1hbmVudGx5XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJSZWRpcmVjdEZvdW5kXCJdID0gMzAyXSA9IFwiUmVkaXJlY3RGb3VuZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGVybWFuZW50UmVkaXJlY3RcIl0gPSAzMDhdID0gXCJQZXJtYW5lbnRSZWRpcmVjdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiQmFkUmVxdWVzdFwiXSA9IDQwMF0gPSBcIkJhZFJlcXVlc3RcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIlVuYXV0aG9yaXplZFwiXSA9IDQwMV0gPSBcIlVuYXV0aG9yaXplZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGF5bWVudFJlcXVpcmVkXCJdID0gNDAyXSA9IFwiUGF5bWVudFJlcXVpcmVkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJGb3JiaWRkZW5cIl0gPSA0MDNdID0gXCJGb3JiaWRkZW5cIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEZvdW5kXCJdID0gNDA0XSA9IFwiTm90Rm91bmRcIjtcbiAgICBIdHRwU3RhdHVzQ29kZVtIdHRwU3RhdHVzQ29kZVtcIk5vdEFjY2VwdGFibGVcIl0gPSA0MDZdID0gXCJOb3RBY2NlcHRhYmxlXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDb25mbGljdFwiXSA9IDQwOV0gPSBcIkNvbmZsaWN0XCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJHb25lXCJdID0gNDEwXSA9IFwiR29uZVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiUGF5bG9hZFRvb0xhcmdlXCJdID0gNDEzXSA9IFwiUGF5bG9hZFRvb0xhcmdlXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJVbnByb2Nlc3NhYmxlRW50aXR5XCJdID0gNDIyXSA9IFwiVW5wcm9jZXNzYWJsZUVudGl0eVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTG9ja2VkXCJdID0gNDIzXSA9IFwiTG9ja2VkXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJDbGllbnRDbG9zZWRSZXF1ZXN0XCJdID0gNDk5XSA9IFwiQ2xpZW50Q2xvc2VkUmVxdWVzdFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiTm90SW1wbGVtZW50ZWRcIl0gPSA1MDFdID0gXCJOb3RJbXBsZW1lbnRlZFwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiVG9vTWFueVJlcXVlc3RzXCJdID0gNDI5XSA9IFwiVG9vTWFueVJlcXVlc3RzXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJJbnRlcm5hbFNlcnZlclwiXSA9IDUwMF0gPSBcIkludGVybmFsU2VydmVyXCI7XG4gICAgSHR0cFN0YXR1c0NvZGVbSHR0cFN0YXR1c0NvZGVbXCJCYWRHYXRld2F5XCJdID0gNTAyXSA9IFwiQmFkR2F0ZXdheVwiO1xuICAgIEh0dHBTdGF0dXNDb2RlW0h0dHBTdGF0dXNDb2RlW1wiU2VydmljZVVuYXZhaWxhYmxlXCJdID0gNTAzXSA9IFwiU2VydmljZVVuYXZhaWxhYmxlXCI7XG59KShIdHRwU3RhdHVzQ29kZSB8fCAoZXhwb3J0cy5IdHRwU3RhdHVzQ29kZSA9IEh0dHBTdGF0dXNDb2RlID0ge30pKTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuVGFibGVSb2xlID0gZXhwb3J0cy5PcHRpb25zVHlwZSA9IGV4cG9ydHMuUHJlY2FubmVkRGF0ZVJhbmdlID0gZXhwb3J0cy5JbnZvY2F0aW9uU291cmNlID0gZXhwb3J0cy5JbnZvY2F0aW9uRXJyb3JUeXBlID0gZXhwb3J0cy5QZXJtaXNzaW9uU3luY01vZGUgPSBleHBvcnRzLlZhbGlkRmV0Y2hNZXRob2RzID0gZXhwb3J0cy5OZXR3b3JrQ29ubmVjdGlvbiA9IGV4cG9ydHMuQ29ubmVjdGlvblJlcXVpcmVtZW50ID0gZXhwb3J0cy5QYXJhbWV0ZXJUeXBlSW5wdXRNYXAgPSBleHBvcnRzLlBhcmFtZXRlclR5cGUgPSBleHBvcnRzLmZpbGVBcnJheSA9IGV4cG9ydHMuaW1hZ2VBcnJheSA9IGV4cG9ydHMuaHRtbEFycmF5ID0gZXhwb3J0cy5kYXRlQXJyYXkgPSBleHBvcnRzLmJvb2xlYW5BcnJheSA9IGV4cG9ydHMubnVtYmVyQXJyYXkgPSBleHBvcnRzLnN0cmluZ0FycmF5ID0gZXhwb3J0cy5pc0FycmF5VHlwZSA9IGV4cG9ydHMuVHlwZSA9IHZvaWQgMDtcbi8qKlxuICogTWFya2VycyB1c2VkIGludGVybmFsbHkgdG8gcmVwcmVzZW50IGRhdGEgdHlwZXMgZm9yIHBhcmFtZXRlcnMgYW5kIHJldHVybiB2YWx1ZXMuXG4gKiBJdCBzaG91bGQgbm90IGJlIG5lY2Vzc2FyeSB0byBldmVyIHVzZSB0aGVzZSB2YWx1ZXMgZGlyZWN0bHkuXG4gKlxuICogV2hlbiBkZWZpbmluZyBhIHBhcmFtZXRlciwgdXNlIHtAbGluayBQYXJhbWV0ZXJUeXBlfS4gV2hlbiBkZWZpbmluZ1xuICogYSBmb3JtdWxhIHJldHVybiB2YWx1ZSwgb3IgcHJvcGVydGllcyB3aXRoaW4gYW4gb2JqZWN0IHJldHVybiB2YWx1ZSxcbiAqIHVzZSB7QGxpbmsgVmFsdWVUeXBlfS5cbiAqL1xudmFyIFR5cGU7XG4oZnVuY3Rpb24gKFR5cGUpIHtcbiAgICBUeXBlW1R5cGVbXCJzdHJpbmdcIl0gPSAwXSA9IFwic3RyaW5nXCI7XG4gICAgVHlwZVtUeXBlW1wibnVtYmVyXCJdID0gMV0gPSBcIm51bWJlclwiO1xuICAgIFR5cGVbVHlwZVtcIm9iamVjdFwiXSA9IDJdID0gXCJvYmplY3RcIjtcbiAgICBUeXBlW1R5cGVbXCJib29sZWFuXCJdID0gM10gPSBcImJvb2xlYW5cIjtcbiAgICBUeXBlW1R5cGVbXCJkYXRlXCJdID0gNF0gPSBcImRhdGVcIjtcbiAgICBUeXBlW1R5cGVbXCJodG1sXCJdID0gNV0gPSBcImh0bWxcIjtcbiAgICBUeXBlW1R5cGVbXCJpbWFnZVwiXSA9IDZdID0gXCJpbWFnZVwiO1xuICAgIFR5cGVbVHlwZVtcImZpbGVcIl0gPSA3XSA9IFwiZmlsZVwiO1xuICAgIFR5cGVbVHlwZVtcIm1hcmtkb3duXCJdID0gOF0gPSBcIm1hcmtkb3duXCI7XG59KShUeXBlIHx8IChleHBvcnRzLlR5cGUgPSBUeXBlID0ge30pKTtcbmZ1bmN0aW9uIGlzQXJyYXlUeXBlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgb2JqLnR5cGUgPT09ICdhcnJheScgJiYgdHlwZW9mIG9iai5pdGVtcyA9PT0gJ251bWJlcic7XG59XG5leHBvcnRzLmlzQXJyYXlUeXBlID0gaXNBcnJheVR5cGU7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmV4cG9ydHMuc3RyaW5nQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5zdHJpbmcsXG59O1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLm51bWJlckFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUubnVtYmVyLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5ib29sZWFuQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5ib29sZWFuLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5kYXRlQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5kYXRlLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5odG1sQXJyYXkgPSB7XG4gICAgdHlwZTogJ2FycmF5JyxcbiAgICBpdGVtczogVHlwZS5odG1sLFxufTtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZXhwb3J0cy5pbWFnZUFycmF5ID0ge1xuICAgIHR5cGU6ICdhcnJheScsXG4gICAgaXRlbXM6IFR5cGUuaW1hZ2UsXG59O1xuLyoqIEBkZXByZWNhdGVkICovXG5leHBvcnRzLmZpbGVBcnJheSA9IHtcbiAgICB0eXBlOiAnYXJyYXknLFxuICAgIGl0ZW1zOiBUeXBlLmZpbGUsXG59O1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiB0eXBlcyBvZiBmb3JtdWxhIHBhcmFtZXRlcnMuIFRoZXNlIGRlc2NyaWJlIENvZGEgdmFsdWUgdHlwZXMgKGFzIG9wcG9zZWQgdG8gSmF2YVNjcmlwdCB2YWx1ZSB0eXBlcykuXG4gKi9cbnZhciBQYXJhbWV0ZXJUeXBlO1xuKGZ1bmN0aW9uIChQYXJhbWV0ZXJUeXBlKSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIHRleHQgdmFsdWUuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlN0cmluZ1wiXSA9IFwic3RyaW5nXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIG51bWJlciB2YWx1ZS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiTnVtYmVyXCJdID0gXCJudW1iZXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIENvZGEgYm9vbGVhbiB2YWx1ZS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiQm9vbGVhblwiXSA9IFwiYm9vbGVhblwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBkYXRlIHZhbHVlICh3aGljaCBpbmNsdWRlcyB0aW1lIGFuZCBkYXRldGltZSB2YWx1ZXMpLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJEYXRlXCJdID0gXCJkYXRlXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIHJpY2ggdGV4dCB2YWx1ZSB0aGF0IHNob3VsZCBiZSBwYXNzZWQgdG8gdGhlIHBhY2sgYXMgSFRNTC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiSHRtbFwiXSA9IFwiaHRtbFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgQ29kYSBpbWFnZS4gVGhlIHBhY2sgaXMgcGFzc2VkIGFuIGltYWdlIFVSTC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiSW1hZ2VcIl0gPSBcImltYWdlXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIGZpbGUuIFRoZSBwYWNrIGlzIHBhc3NlZCBhIGZpbGUgVVJMLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJGaWxlXCJdID0gXCJmaWxlXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBDb2RhIHJpY2ggdGV4dCB2YWx1ZSB0aGF0IHNob3VsZCBiZSBwYXNzZWQgdG8gdGhlIHBhY2sgYXMgTWFya2Rvd24uXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk1hcmtkb3duXCJdID0gXCJtYXJrZG93blwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIHRleHQgdmFsdWVzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTdHJpbmdBcnJheVwiXSA9IFwic3RyaW5nQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgU3RyaW5nQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlU3RyaW5nQXJyYXlcIl0gPSBcInNwYXJzZVN0cmluZ0FycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgbnVtYmVyIHZhbHVlcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiTnVtYmVyQXJyYXlcIl0gPSBcIm51bWJlckFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIE51bWJlckFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZU51bWJlckFycmF5XCJdID0gXCJzcGFyc2VOdW1iZXJBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIGJvb2xlYW4gdmFsdWVzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJCb29sZWFuQXJyYXlcIl0gPSBcImJvb2xlYW5BcnJheVwiO1xuICAgIC8qKlxuICAgICAqIHtAbGluayBCb29sZWFuQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlQm9vbGVhbkFycmF5XCJdID0gXCJzcGFyc2VCb29sZWFuQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBwYXJhbWV0ZXIgdGhhdCBpcyBhIGxpc3Qgb2YgQ29kYSBkYXRlIHZhbHVlcyAod2hpY2ggaW5jbHVkZXMgdGltZSBhbmQgZGF0ZXRpbWUgdmFsdWVzKS5cbiAgICAgKlxuICAgICAqIEN1cnJlbnRseSwgd2hlbiBzdWNoIGEgcGFyYW1ldGVyIGlzIHVzZWQgd2l0aCBhIHN5bmMgdGFibGUgZm9ybXVsYSBvciBhbiBhY3Rpb24gZm9ybXVsYVxuICAgICAqICh7QGxpbmsgQmFzZUZvcm11bGFEZWYuaXNBY3Rpb259KSwgd2hpY2ggd2lsbCBnZW5lcmF0ZSBhIGJ1aWxkZXIgVUkgZm9yIHNlbGVjdGluZyBwYXJhbWV0ZXJzLCBhIGRhdGUgYXJyYXlcbiAgICAgKiBwYXJhbWV0ZXIgd2lsbCBhbHdheXMgcmVuZGVyIGFzIGEgZGF0ZSByYW5nZSBzZWxlY3Rvci4gQSBkYXRlIHJhbmdlIHdpbGwgYWx3YXlzIGJlIHBhc3NlZCB0byBhIHBhY2sgZm9ybXVsYVxuICAgICAqIGFzIGEgbGlzdCBvZiB0d28gZWxlbWVudHMsIHRoZSBiZWdpbm5pbmcgb2YgdGhlIHJhbmdlIGFuZCB0aGUgZW5kIG9mIHRoZSByYW5nZS5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRGF0ZUFycmF5XCJdID0gXCJkYXRlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgRGF0ZUFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZURhdGVBcnJheVwiXSA9IFwic3BhcnNlRGF0ZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgcmljaCB0ZXh0IHZhbHVlcyB0aGF0IHNob3VsZCBiZSBwYXNzZWQgdG8gdGhlIHBhY2sgYXMgSFRNTC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiSHRtbEFycmF5XCJdID0gXCJodG1sQXJyYXlgXCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIEh0bWxBcnJheX0gdGhhdCBhY2NlcHRzIHVucGFyc2FibGUgdmFsdWVzIGFzIGB1bmRlZmluZWRgLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJTcGFyc2VIdG1sQXJyYXlcIl0gPSBcInNwYXJzZUh0bWxBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIGltYWdlIHZhbHVlcy4gVGhlIHBhY2sgaXMgcGFzc2VkIGEgbGlzdCBvZiBpbWFnZSBVUkxzLlxuICAgICAqL1xuICAgIFBhcmFtZXRlclR5cGVbXCJJbWFnZUFycmF5XCJdID0gXCJpbWFnZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIEltYWdlQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlSW1hZ2VBcnJheVwiXSA9IFwic3BhcnNlSW1hZ2VBcnJheVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIHBhcmFtZXRlciB0aGF0IGlzIGEgbGlzdCBvZiBDb2RhIGZpbGUgdmFsdWVzLiBUaGUgcGFjayBpcyBwYXNzZWQgYSBsaXN0IG9mIGZpbGUgVVJMcy5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiRmlsZUFycmF5XCJdID0gXCJmaWxlQXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiB7QGxpbmsgRmlsZUFycmF5fSB0aGF0IGFjY2VwdHMgdW5wYXJzYWJsZSB2YWx1ZXMgYXMgYHVuZGVmaW5lZGAuXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIlNwYXJzZUZpbGVBcnJheVwiXSA9IFwic3BhcnNlRmlsZUFycmF5XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIGEgcGFyYW1ldGVyIHRoYXQgaXMgYSBsaXN0IG9mIENvZGEgcmljaCB0ZXh0IHZhbHVlcyB0aGF0IHNob3VsZCBiZSBwYXNzZWQgdG8gdGhlIHBhY2sgYXMgTWFya2Rvd24uXG4gICAgICovXG4gICAgUGFyYW1ldGVyVHlwZVtcIk1hcmtkb3duQXJyYXlcIl0gPSBcIm1hcmtkb3duQXJyYXlgXCI7XG4gICAgLyoqXG4gICAgICoge0BsaW5rIE1hcmtkb3duQXJyYXl9IHRoYXQgYWNjZXB0cyB1bnBhcnNhYmxlIHZhbHVlcyBhcyBgdW5kZWZpbmVkYC5cbiAgICAgKi9cbiAgICBQYXJhbWV0ZXJUeXBlW1wiU3BhcnNlTWFya2Rvd25BcnJheVwiXSA9IFwic3BhcnNlTWFya2Rvd25BcnJheVwiO1xufSkoUGFyYW1ldGVyVHlwZSB8fCAoZXhwb3J0cy5QYXJhbWV0ZXJUeXBlID0gUGFyYW1ldGVyVHlwZSA9IHt9KSk7XG5leHBvcnRzLlBhcmFtZXRlclR5cGVJbnB1dE1hcCA9IHtcbiAgICBbUGFyYW1ldGVyVHlwZS5TdHJpbmddOiBUeXBlLnN0cmluZyxcbiAgICBbUGFyYW1ldGVyVHlwZS5OdW1iZXJdOiBUeXBlLm51bWJlcixcbiAgICBbUGFyYW1ldGVyVHlwZS5Cb29sZWFuXTogVHlwZS5ib29sZWFuLFxuICAgIFtQYXJhbWV0ZXJUeXBlLkRhdGVdOiBUeXBlLmRhdGUsXG4gICAgW1BhcmFtZXRlclR5cGUuSHRtbF06IFR5cGUuaHRtbCxcbiAgICBbUGFyYW1ldGVyVHlwZS5JbWFnZV06IFR5cGUuaW1hZ2UsXG4gICAgW1BhcmFtZXRlclR5cGUuRmlsZV06IFR5cGUuZmlsZSxcbiAgICBbUGFyYW1ldGVyVHlwZS5NYXJrZG93bl06IFR5cGUubWFya2Rvd24sXG4gICAgW1BhcmFtZXRlclR5cGUuU3RyaW5nQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLnN0cmluZyB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLk51bWJlckFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5udW1iZXIgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5Cb29sZWFuQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmJvb2xlYW4gfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5EYXRlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmRhdGUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5IdG1sQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmh0bWwgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5JbWFnZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5pbWFnZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLkZpbGVBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuZmlsZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLk1hcmtkb3duQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLm1hcmtkb3duIH0sXG4gICAgW1BhcmFtZXRlclR5cGUuU3BhcnNlU3RyaW5nQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLnN0cmluZywgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZU51bWJlckFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5udW1iZXIsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VCb29sZWFuQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmJvb2xlYW4sIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VEYXRlQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmRhdGUsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VIdG1sQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLmh0bWwsIGFsbG93RW1wdHk6IHRydWUgfSxcbiAgICBbUGFyYW1ldGVyVHlwZS5TcGFyc2VJbWFnZUFycmF5XTogeyB0eXBlOiAnYXJyYXknLCBpdGVtczogVHlwZS5pbWFnZSwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZUZpbGVBcnJheV06IHsgdHlwZTogJ2FycmF5JywgaXRlbXM6IFR5cGUuZmlsZSwgYWxsb3dFbXB0eTogdHJ1ZSB9LFxuICAgIFtQYXJhbWV0ZXJUeXBlLlNwYXJzZU1hcmtkb3duQXJyYXldOiB7IHR5cGU6ICdhcnJheScsIGl0ZW1zOiBUeXBlLm1hcmtkb3duLCBhbGxvd0VtcHR5OiB0cnVlIH0sXG59O1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiByZXF1aXJlbWVudCBzdGF0ZXMgZm9yIHdoZXRoZXIgYSBnaXZlbiBmb3JtdWxhIG9yIHN5bmMgdGFibGUgcmVxdWlyZXNcbiAqIGEgY29ubmVjdGlvbiAoYWNjb3VudCkgdG8gdXNlLlxuICovXG52YXIgQ29ubmVjdGlvblJlcXVpcmVtZW50O1xuKGZ1bmN0aW9uIChDb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhpcyBidWlsZGluZyBibG9jayBkb2VzIG5vdCBtYWtlIHVzZSBvZiBhbiBhY2NvdW50LlxuICAgICAqL1xuICAgIENvbm5lY3Rpb25SZXF1aXJlbWVudFtcIk5vbmVcIl0gPSBcIm5vbmVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhhdCB0aGlzIGJ1aWxkaW5nIGJsb2NrIGNhbiBiZSB1c2VkIHdpdGggb3Igd2l0aG91dCBhbiBhY2NvdW50LlxuICAgICAqXG4gICAgICogQW4gb3B0aW9uYWwgcGFyYW1ldGVyIHdpbGwgYmUgYWRkZWQgdG8gdGhlIGZvcm11bGEgKG9yIHN5bmMgZm9ybXVsYSkgZm9yIHRoZSBjYWxsaW5nIHVzZXJcbiAgICAgKiB0byBzcGVjaWZ5IGFuIGFjY291bnQgdG8gdXNlLlxuICAgICAqL1xuICAgIENvbm5lY3Rpb25SZXF1aXJlbWVudFtcIk9wdGlvbmFsXCJdID0gXCJvcHRpb25hbFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGF0IHRoaXMgYnVpbGRpbmcgYmxvY2sgbXVzdCBiZSB1c2VkIHdpdGggYW4gYWNjb3VudC5cbiAgICAgKlxuICAgICAqIEEgcmVxdWlyZWQgcGFyYW1ldGVyIHdpbGwgYmUgYWRkZWQgdG8gdGhlIGZvcm11bGEgKG9yIHN5bmMgZm9ybXVsYSkgZm9yIHRoZSBjYWxsaW5nIHVzZXJcbiAgICAgKiB0byBzcGVjaWZ5IGFuIGFjY291bnQgdG8gdXNlLlxuICAgICAqL1xuICAgIENvbm5lY3Rpb25SZXF1aXJlbWVudFtcIlJlcXVpcmVkXCJdID0gXCJyZXF1aXJlZFwiO1xufSkoQ29ubmVjdGlvblJlcXVpcmVtZW50IHx8IChleHBvcnRzLkNvbm5lY3Rpb25SZXF1aXJlbWVudCA9IENvbm5lY3Rpb25SZXF1aXJlbWVudCA9IHt9KSk7XG4vKiogQGRlcHJlY2F0ZWQgdXNlIGBDb25uZWN0aW9uUmVxdWlyZW1lbnRgIGluc3RlYWQgKi9cbnZhciBOZXR3b3JrQ29ubmVjdGlvbjtcbihmdW5jdGlvbiAoTmV0d29ya0Nvbm5lY3Rpb24pIHtcbiAgICBOZXR3b3JrQ29ubmVjdGlvbltcIk5vbmVcIl0gPSBcIm5vbmVcIjtcbiAgICBOZXR3b3JrQ29ubmVjdGlvbltcIk9wdGlvbmFsXCJdID0gXCJvcHRpb25hbFwiO1xuICAgIE5ldHdvcmtDb25uZWN0aW9uW1wiUmVxdWlyZWRcIl0gPSBcInJlcXVpcmVkXCI7XG59KShOZXR3b3JrQ29ubmVjdGlvbiB8fCAoZXhwb3J0cy5OZXR3b3JrQ29ubmVjdGlvbiA9IE5ldHdvcmtDb25uZWN0aW9uID0ge30pKTtcbi8qKiBUaGUgSFRUUCBtZXRob2RzICh2ZXJicykgc3VwcG9ydGVkIGJ5IHRoZSBmZXRjaGVyLiAqL1xuZXhwb3J0cy5WYWxpZEZldGNoTWV0aG9kcyA9IFsnR0VUJywgJ1BBVENIJywgJ1BPU1QnLCAnUFVUJywgJ0RFTEVURScsICdIRUFEJ107XG4vKipcbiAqIFRPRE8ocGF0cmljayk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBQZXJtaXNzaW9uU3luY01vZGU7XG4oZnVuY3Rpb24gKFBlcm1pc3Npb25TeW5jTW9kZSkge1xuICAgIFBlcm1pc3Npb25TeW5jTW9kZVtcIlBlcnNvbmFsXCJdID0gXCJQZXJzb25hbFwiO1xuICAgIFBlcm1pc3Npb25TeW5jTW9kZVtcIlBlcm1pc3Npb25Bd2FyZVwiXSA9IFwiUGVybWlzc2lvbkF3YXJlXCI7XG59KShQZXJtaXNzaW9uU3luY01vZGUgfHwgKGV4cG9ydHMuUGVybWlzc2lvblN5bmNNb2RlID0gUGVybWlzc2lvblN5bmNNb2RlID0ge30pKTtcbnZhciBJbnZvY2F0aW9uRXJyb3JUeXBlO1xuKGZ1bmN0aW9uIChJbnZvY2F0aW9uRXJyb3JUeXBlKSB7XG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIlRpbWVvdXRcIl0gPSBcIlRpbWVvdXRcIjtcbiAgICBJbnZvY2F0aW9uRXJyb3JUeXBlW1wiUmVzcG9uc2VUb29MYXJnZVwiXSA9IFwiUmVzcG9uc2VUb29MYXJnZVwiO1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJIdHRwU3RhdHVzRXJyb3JcIl0gPSBcIkh0dHBTdGF0dXNFcnJvclwiO1xuICAgIC8qKlxuICAgICAqIENvdWxkIG1lYW4gM3JkIHBhcnR5IEFQSSByYXRlIGxpbWl0IG9yIGEgcmF0ZSBsaW1pdCBpbXBvc2VkIGJ5IENvZGEuXG4gICAgICovXG4gICAgSW52b2NhdGlvbkVycm9yVHlwZVtcIlJhdGVMaW1pdEV4Y2VlZGVkXCJdID0gXCJSYXRlTGltaXRFeGNlZWRlZFwiO1xuICAgIEludm9jYXRpb25FcnJvclR5cGVbXCJVbmtub3duXCJdID0gXCJVbmtub3duXCI7XG59KShJbnZvY2F0aW9uRXJyb3JUeXBlIHx8IChleHBvcnRzLkludm9jYXRpb25FcnJvclR5cGUgPSBJbnZvY2F0aW9uRXJyb3JUeXBlID0ge30pKTtcbi8qKlxuICogVE9ETyhwYXRyaWNrKTogVW5oaWRlIHRoaXNcbiAqIEBoaWRkZW5cbiAqL1xudmFyIEludm9jYXRpb25Tb3VyY2U7XG4oZnVuY3Rpb24gKEludm9jYXRpb25Tb3VyY2UpIHtcbiAgICBJbnZvY2F0aW9uU291cmNlW1wiQnJhaW5cIl0gPSBcIkJyYWluXCI7XG4gICAgSW52b2NhdGlvblNvdXJjZVtcIkRvY1wiXSA9IFwiRG9jXCI7XG4gICAgSW52b2NhdGlvblNvdXJjZVtcIk5hdGl2ZUludGVncmF0aW9uXCJdID0gXCJOYXRpdmVJbnRlZ3JhdGlvblwiO1xufSkoSW52b2NhdGlvblNvdXJjZSB8fCAoZXhwb3J0cy5JbnZvY2F0aW9uU291cmNlID0gSW52b2NhdGlvblNvdXJjZSA9IHt9KSk7XG4vLyBBIG1hcHBpbmcgZXhpc3RzIGluIGNvZGEgdGhhdCBhbGxvd3MgdGhlc2UgdG8gc2hvdyB1cCBpbiB0aGUgVUkuXG4vLyBJZiBhZGRpbmcgbmV3IHZhbHVlcyBoZXJlLCBhZGQgdGhlbSB0byB0aGF0IG1hcHBpbmcgYW5kIHZpY2UgdmVyc2EuXG4vKipcbiAqIFNwZWNpYWwgXCJsaXZlXCIgZGF0ZSByYW5nZSB2YWx1ZXMgdGhhdCBjYW4gYmUgdXNlZCBhcyB0aGUge0BsaW5rIFBhcmFtRGVmLnN1Z2dlc3RlZFZhbHVlfVxuICogZm9yIGEgZGF0ZSBhcnJheSBwYXJhbWV0ZXIuXG4gKlxuICogRGF0ZSBhcnJheSBwYXJhbWV0ZXJzIGFyZSBtZWFudCB0byByZXByZXNlbnQgZGF0ZSByYW5nZXMuIEEgZGF0ZSByYW5nZSBjYW5cbiAqIGJlIGEgZml4ZWQgcmFuZ2UsIGUuZy4gQXByaWwgMSwgMjAyMCAtIE1heSAxNSwgMjAyMCwgb3IgaXQgY2FuIGJlIGEgXCJsaXZlXCJcbiAqIHJhbmdlLCBsaWtlIFwibGFzdCAzMCBkYXlzXCIuXG4gKlxuICogQXQgZXhlY3V0aW9uIHRpbWUsIGEgZGF0ZSByYW5nZSB3aWxsIGFsd2F5cyBiZSBwYXNzZWQgdG8gYSBwYWNrIGFzIGFuXG4gKiBhcnJheSBvZiB0d28gc3BlY2lmaWMgZGF0ZXMsIGJ1dCBmb3IgbWFueSB1c2UgY2FzZXMsIGl0IGlzIG5lY2Vzc2FyeVxuICogdG8gcHJvdmlkZSBhIGRlZmF1bHQgdmFsdWUgdGhhdCBpcyBhIFwibGl2ZVwiIHJhbmdlIHJhdGhlciB0aGFuIGhhcmRjb2RlZFxuICogb25lLiBGb3IgZXhhbXBsZSwgaWYgeW91ciBwYWNrIGhhcyBhIHRhYmxlIHRoYXQgc3luY3MgcmVjZW50IGVtYWlscyxcbiAqIHlvdSBtaWdodCB3YW50IHRvIGhhdmUgYSBkYXRlIHJhbmdlIHBhcmFtZXRlciB0aGF0IGRlZmF1bHQgdG9cbiAqIFwibGFzdCA3IGRheXNcIi4gRGVmYXVsdGluZyB0byBhIGhhcmRjb2RlZCBkYXRlIHJhbmdlIHdvdWxkIG5vdCBiZSB1c2VmdWxcbiAqIGFuZCByZXF1aXJpbmcgdGhlIHVzZXIgdG8gYWx3YXlzIHNwZWNpZnkgYSBkYXRlIHJhbmdlIG1heSBiZSBpbmNvbnZlbmllbnQuXG4gKi9cbnZhciBQcmVjYW5uZWREYXRlUmFuZ2U7XG4oZnVuY3Rpb24gKFByZWNhbm5lZERhdGVSYW5nZSkge1xuICAgIC8vIFBhc3RcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJZZXN0ZXJkYXlcIl0gPSBcInllc3RlcmRheVwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3Q3RGF5c1wiXSA9IFwibGFzdF83X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0MzBEYXlzXCJdID0gXCJsYXN0XzMwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0OTBEYXlzXCJdID0gXCJsYXN0XzkwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0MTgwRGF5c1wiXSA9IFwibGFzdF8xODBfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QzNjVEYXlzXCJdID0gXCJsYXN0XzM2NV9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdFdlZWtcIl0gPSBcImxhc3Rfd2Vla1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3RNb250aFwiXSA9IFwibGFzdF9tb250aFwiO1xuICAgIC8qKiBAZGVwcmVjYXRlZCAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkxhc3QzTW9udGhzXCJdID0gXCJsYXN0XzNfbW9udGhzXCI7XG4gICAgLyoqIEBkZXByZWNhdGVkICovXG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDZNb250aHNcIl0gPSBcImxhc3RfNl9tb250aHNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0WWVhclwiXSA9IFwibGFzdF95ZWFyXCI7XG4gICAgLy8gUHJlc2VudFxuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRvZGF5XCJdID0gXCJ0b2RheVwiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIlRoaXNXZWVrXCJdID0gXCJ0aGlzX3dlZWtcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUaGlzTW9udGhcIl0gPSBcInRoaXNfbW9udGhcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJZZWFyVG9EYXRlXCJdID0gXCJ5ZWFyX3RvX2RhdGVcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUaGlzWWVhclwiXSA9IFwidGhpc195ZWFyXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTGFzdDdBbmROZXh0N0RheXNcIl0gPSBcImxhc3RfN19hbmRfbmV4dF83X2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0MzBBbmROZXh0MzBEYXlzXCJdID0gXCJsYXN0XzMwX2FuZF9uZXh0XzMwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJMYXN0OTBBbmROZXh0OTBEYXlzXCJdID0gXCJsYXN0XzkwX2FuZF9uZXh0XzkwX2RheXNcIjtcbiAgICAvLyBGdXR1cmVcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJUb21vcnJvd1wiXSA9IFwidG9tb3Jyb3dcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0N0RheXNcIl0gPSBcIm5leHRfN19kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDMwRGF5c1wiXSA9IFwibmV4dF8zMF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDkwRGF5c1wiXSA9IFwibmV4dF85MF9kYXlzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dDE4MERheXNcIl0gPSBcIm5leHRfMTgwX2RheXNcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0MzY1RGF5c1wiXSA9IFwibmV4dF8zNjVfZGF5c1wiO1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHRXZWVrXCJdID0gXCJuZXh0X3dlZWtcIjtcbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0TW9udGhcIl0gPSBcIm5leHRfbW9udGhcIjtcbiAgICAvKiogQGRlcHJlY2F0ZWQgKi9cbiAgICBQcmVjYW5uZWREYXRlUmFuZ2VbXCJOZXh0M01vbnRoc1wiXSA9IFwibmV4dF8zX21vbnRoc1wiO1xuICAgIC8qKiBAZGVwcmVjYXRlZCAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIk5leHQ2TW9udGhzXCJdID0gXCJuZXh0XzZfbW9udGhzXCI7XG4gICAgUHJlY2FubmVkRGF0ZVJhbmdlW1wiTmV4dFllYXJcIl0gPSBcIm5leHRfeWVhclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIGRhdGUgcmFuZ2UgYmVnaW5uaW5nIGluIHRoZSB2ZXJ5IGRpc3RhbnQgcGFzdCAoZS5nLiAxLzEvMSwgYWthIDEgQS5ELilcbiAgICAgKiBhbmQgZW5kaW5nIGluIHRoZSBkaXN0YW50IGZ1dHVyZSAoZS5nLiAxMi8zMS8zOTk5KS4gRXhhY3QgZGF0ZXMgYXJlIHN1YmplY3QgdG8gY2hhbmdlLlxuICAgICAqL1xuICAgIFByZWNhbm5lZERhdGVSYW5nZVtcIkV2ZXJ5dGhpbmdcIl0gPSBcImV2ZXJ5dGhpbmdcIjtcbn0pKFByZWNhbm5lZERhdGVSYW5nZSB8fCAoZXhwb3J0cy5QcmVjYW5uZWREYXRlUmFuZ2UgPSBQcmVjYW5uZWREYXRlUmFuZ2UgPSB7fSkpO1xuLyoqXG4gKiBBbiBlbnVtIGRlZmluaW5nIHNwZWNpYWwgdHlwZXMgb3B0aW9ucyBoYW5kbGluZyBmb3IgcHJvcGVydGllcy5cbiAqL1xudmFyIE9wdGlvbnNUeXBlO1xuKGZ1bmN0aW9uIChPcHRpb25zVHlwZSkge1xuICAgIC8vIFRoZXNlIGFyZSBzcGVjaWFsIHNlbnRpbmVsIHZhbHVlcyBmb3IgcHJvcGVydHkgb3B0aW9ucyBmdW5jdGlvbnMgdGhhdCBhcmVuJ3QgbmFtZWRcbiAgICAvLyBhZnRlciB1c2VyLWRlZmluZWQgc2NoZW1hIHByb3BlcnRpZXMuIE1ha2Ugc3VyZSB0aGUgdmFsdWVzIGFyZW4ndCBsaWtlbHkgdG8gY29sbGlkZSB3aXRoXG4gICAgLy8gdXNlci1kZWZpbmVkIHByb3BlcnRpZXMuXG4gICAgLyoqXG4gICAgICogVGhlIHByb3BlcnR5J3Mgb3B0aW9ucyBzaG91bGQgYmUgZ2VuZXJhdGVkIGJ5IHRoZSBzeW5jIHRhYmxlJ3NcbiAgICAgKiB7QGxpbmsgRHluYW1pY1N5bmNUYWJsZU9wdGlvbnMucHJvcGVydHlPcHRpb25zfSBmdW5jdGlvbi5cbiAgICAgKi9cbiAgICBPcHRpb25zVHlwZVtcIkR5bmFtaWNcIl0gPSBcIl9fY29kYV9keW5hbWljX19cIjtcbn0pKE9wdGlvbnNUeXBlIHx8IChleHBvcnRzLk9wdGlvbnNUeXBlID0gT3B0aW9uc1R5cGUgPSB7fSkpO1xudmFyIFRhYmxlUm9sZTtcbihmdW5jdGlvbiAoVGFibGVSb2xlKSB7XG4gICAgVGFibGVSb2xlW1wiVXNlcnNcIl0gPSBcInVzZXJzXCI7XG4gICAgVGFibGVSb2xlW1wiR3JvdXBNZW1iZXJzXCJdID0gXCJncm91cE1lbWJlcnNcIjtcbn0pKFRhYmxlUm9sZSB8fCAoZXhwb3J0cy5UYWJsZVJvbGUgPSBUYWJsZVJvbGUgPSB7fSkpO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5lbnN1cmVOZXZlciA9IGV4cG9ydHMuYXNzZXJ0Q29uZGl0aW9uID0gZXhwb3J0cy5lbnN1cmVFeGlzdHMgPSBleHBvcnRzLmVuc3VyZU5vbkVtcHR5U3RyaW5nID0gZXhwb3J0cy5lbnN1cmVVbnJlYWNoYWJsZSA9IHZvaWQgMDtcbmNvbnN0IGFwaV8xID0gcmVxdWlyZShcIi4uL2FwaVwiKTtcbi8qKlxuICogSGVscGVyIGZvciBUeXBlU2NyaXB0IHRvIG1ha2Ugc3VyZSB0aGF0IGhhbmRsaW5nIG9mIGNvZGUgZm9ya3MgaXMgZXhoYXVzdGl2ZSxcbiAqIG1vc3QgY29tbW9ubHkgd2l0aCBhIGBzd2l0Y2hgIHN0YXRlbWVudC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBlbnVtIE15RW51bSB7XG4gKiAgIEZvbyA9ICdGb28nLFxuICogICBCYXIgPSAnQmFyJyxcbiAqIH1cbiAqXG4gKiBmdW5jdGlvbiBoYW5kbGVFbnVtKHZhbHVlOiBNeUVudW0pIHtcbiAqICAgc3dpdGNoKHZhbHVlKSB7XG4gKiAgICAgY2FzZSBNeUVudW0uRm9vOlxuICogICAgICAgcmV0dXJuICdmb28nO1xuICogICAgIGNhc2UgTXlFbnVtLkJhcjpcbiAqICAgICAgIHJldHVybiAnYmFyJztcbiAqICAgICBkZWZhdWx0OlxuICogICAgICAgLy8gVGhpcyBjb2RlIGlzIHVucmVhY2hhYmxlIHNpbmNlIHRoZSB0d28gY2FzZXMgYWJvdmUgYXJlIGV4aGF1c3RpdmUuXG4gKiAgICAgICAvLyBIb3dldmVyLCBpZiBhIHRoaXJkIHZhbHVlIHdlcmUgYWRkZWQgdG8gTXlFbnVtLCBUeXBlU2NyaXB0IHdvdWxkIGZsYWdcbiAqICAgICAgIC8vIGFuIGVycm9yIGF0IHRoaXMgbGluZSwgaW5mb3JtaW5nIHlvdSB0aGF0IHlvdSBuZWVkIHRvIHVwZGF0ZSB0aGlzIHBpZWNlIG9mIGNvZGUuXG4gKiAgICAgICByZXR1cm4gZW5zdXJlVW5yZWFjaGFibGUodmFsdWUpO1xuICogICB9XG4gKiB9XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gZW5zdXJlVW5yZWFjaGFibGUodmFsdWUsIG1lc3NhZ2UpIHtcbiAgICB0aHJvdyBuZXcgRXJyb3IobWVzc2FnZSB8fCBgVW5yZWFjaGFibGUgY29kZSBoaXQgd2l0aCB2YWx1ZSAke1N0cmluZyh2YWx1ZSl9YCk7XG59XG5leHBvcnRzLmVuc3VyZVVucmVhY2hhYmxlID0gZW5zdXJlVW5yZWFjaGFibGU7XG4vKipcbiAqIEhlbHBlciB0byBjaGVjayB0aGF0IGEgZ2l2ZW4gdmFsdWUgaXMgYSBzdHJpbmcsIGFuZCBpcyBub3QgdGhlIGVtcHR5IHN0cmluZy5cbiAqIElmIHRoZSB2YWx1ZSBpcyBub3QgYSBzdHJpbmcgb3IgaXMgZW1wdHksIGFuIGVycm9yIHdpbGwgYmUgcmFpc2VkIGF0IHJ1bnRpbWUuXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZU5vbkVtcHR5U3RyaW5nKHZhbHVlLCBtZXNzYWdlKSB7XG4gICAgaWYgKHR5cGVvZiB2YWx1ZSAhPT0gJ3N0cmluZycgfHwgdmFsdWUubGVuZ3RoID09PSAwKSB7XG4gICAgICAgIHRocm93IG5ldyAoZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSkobWVzc2FnZSB8fCBgRXhwZWN0ZWQgbm9uLWVtcHR5IHN0cmluZyBmb3IgJHtTdHJpbmcodmFsdWUpfWApO1xuICAgIH1cbiAgICByZXR1cm4gdmFsdWU7XG59XG5leHBvcnRzLmVuc3VyZU5vbkVtcHR5U3RyaW5nID0gZW5zdXJlTm9uRW1wdHlTdHJpbmc7XG4vKipcbiAqIEhlbHBlciB0byBjaGVjayB0aGF0IGEgZ2l2ZW4gdmFsdWUgaXMgZGVmaW5lZCwgdGhhdCBpcywgaXMgbmVpdGhlciBgdW5kZWZpbmVkYCBub3IgYG51bGxgLlxuICogSWYgdGhlIHZhbHVlIGlzIGB1bmRlZmluZWRgIG9yIGBudWxsYCwgYW4gZXJyb3Igd2lsbCBiZSByYWlzZWQgYXQgcnVudGltZS5cbiAqXG4gKiBUaGlzIGlzIHR5cGljYWxseSB1c2VkIHRvIGluZm9ybSBUeXBlU2NyaXB0IHRoYXQgeW91IGV4cGVjdCBhIGdpdmVuIHZhbHVlIHRvIGFsd2F5cyBleGlzdC5cbiAqIENhbGxpbmcgdGhpcyBmdW5jdGlvbiByZWZpbmVzIGEgdHlwZSB0aGF0IGNhbiBvdGhlcndpc2UgYmUgbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGVuc3VyZUV4aXN0cyh2YWx1ZSwgbWVzc2FnZSkge1xuICAgIGlmICh0eXBlb2YgdmFsdWUgPT09ICd1bmRlZmluZWQnIHx8IHZhbHVlID09PSBudWxsKSB7XG4gICAgICAgIHRocm93IG5ldyAoZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSkobWVzc2FnZSB8fCBgRXhwZWN0ZWQgdmFsdWUgZm9yICR7U3RyaW5nKHZhbHVlKX1gKTtcbiAgICB9XG4gICAgcmV0dXJuIHZhbHVlO1xufVxuZXhwb3J0cy5lbnN1cmVFeGlzdHMgPSBlbnN1cmVFeGlzdHM7XG5mdW5jdGlvbiBnZXRFcnJvckNvbnN0cnVjdG9yKG1lc3NhZ2UpIHtcbiAgICByZXR1cm4gbWVzc2FnZSA/IGFwaV8xLlVzZXJWaXNpYmxlRXJyb3IgOiBFcnJvcjtcbn1cbi8qKlxuICogSGVscGVyIHRvIGFwcGx5IGEgVHlwZVNjcmlwdCBhc3NlcnRpb24gdG8gc3Vic2VxdWVudCBjb2RlLiBUeXBlU2NyaXB0IGNhbiBpbmZlclxuICogdHlwZSBpbmZvcm1hdGlvbiBmcm9tIG1hbnkgZXhwcmVzc2lvbnMsIGFuZCB0aGlzIGhlbHBlciBhcHBsaWVzIHRob3NlIGluZmVyZW5jZXNcbiAqIHRvIGFsbCBjb2RlIHRoYXQgZm9sbG93cyBjYWxsIHRvIHRoaXMgZnVuY3Rpb24uXG4gKlxuICogU2VlIGh0dHBzOi8vd3d3LnR5cGVzY3JpcHRsYW5nLm9yZy9kb2NzL2hhbmRib29rL3JlbGVhc2Utbm90ZXMvdHlwZXNjcmlwdC0zLTcuaHRtbCNhc3NlcnRpb24tZnVuY3Rpb25zXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZnVuY3Rpb24gZm9vKHZhbHVlOiBzdHJpbmcgfCBudW1iZXIpIHtcbiAqICAgYXNzZXJ0Q29uZHRpb24odHlwZW9mIHZhbHVlID09PSAnc3RyaW5nJyk7XG4gKiAgIC8vIFR5cGVTY3JpcHQgd291bGQgb3RoZXJ3aXNlIGNvbXBhbGluLCBiZWNhdXNlIGB2YWx1ZWAgY291bGQgaGF2ZSBiZWVuIG51bWJlcixcbiAqICAgLy8gYnV0IHRoZSBhYm92ZSBhc3NlcnRpb24gcmVmaW5lcyB0aGUgdHlwZSBiYXNlZCBvbiB0aGUgYHR5cGVvZmAgZXhwcmVzc2lvbi5cbiAqICAgcmV0dXJuIHZhbHVlLnRvVXBwZXJDYXNlKCk7XG4gKiB9XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gYXNzZXJ0Q29uZGl0aW9uKGNvbmRpdGlvbiwgbWVzc2FnZSkge1xuICAgIGlmICghY29uZGl0aW9uKSB7XG4gICAgICAgIHRocm93IG5ldyAoZ2V0RXJyb3JDb25zdHJ1Y3RvcihtZXNzYWdlKSkobWVzc2FnZSB8fCAnQXNzZXJ0aW9uIGZhaWxlZCcpO1xuICAgIH1cbn1cbmV4cG9ydHMuYXNzZXJ0Q29uZGl0aW9uID0gYXNzZXJ0Q29uZGl0aW9uO1xuLyoqXG4gKiBIZWxwZXIgdG8gY2hlY2sgdGhhdCBhIGdpdmVuIHR5cGUgaXMgZW1wdHkvbmV2ZXIgYXQgY29tcGlsZSB0aW1lLlxuICogSW4gcGFydGljdWxhciwgdXNlZnVsIHRvIGNoZWNrIHdoZXRoZXIgYSBnaXZlbiBhIG9iamVjdCBpcyBlbXB0eSB2aWEgYGVuc3VyZU5ldmVyPGtleW9mIHR5cGVvZiBvYmo+KClgLlxuICovXG5mdW5jdGlvbiBlbnN1cmVOZXZlcihfKSB7IH1cbmV4cG9ydHMuZW5zdXJlTmV2ZXIgPSBlbnN1cmVOZXZlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuaXNQcm9taXNlID0gZXhwb3J0cy5kZWVwQ29weSA9IGV4cG9ydHMuaXNOaWwgPSBleHBvcnRzLmlzRGVmaW5lZCA9IGV4cG9ydHMuZGVlcEZyZWV6ZSA9IHZvaWQgMDtcbmZ1bmN0aW9uIGRlZXBGcmVlemUob2JqKSB7XG4gICAgT2JqZWN0LmZyZWV6ZShvYmopO1xuICAgIGZvciAoY29uc3QgayBvZiBPYmplY3Qua2V5cyhvYmopKSB7XG4gICAgICAgIGNvbnN0IGtleSA9IGs7XG4gICAgICAgIGNvbnN0IHZhbHVlID0gb2JqW2tleV07XG4gICAgICAgIGlmICh2YWx1ZSAhPT0gbnVsbCAmJiAodHlwZW9mIHZhbHVlID09PSAnb2JqZWN0JyB8fCB0eXBlb2YgdmFsdWUgPT09ICdmdW5jdGlvbicpICYmICFPYmplY3QuaXNGcm96ZW4odmFsdWUpKSB7XG4gICAgICAgICAgICBkZWVwRnJlZXplKHZhbHVlKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gb2JqO1xufVxuZXhwb3J0cy5kZWVwRnJlZXplID0gZGVlcEZyZWV6ZTtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBpcyBhY3R1YWxseSBkZWZpbmVkLCBpLmUuIGlzIGFueXRoaW5nIG90aGVyIHRoYW4gbnVsbCBvciB1bmRlZmluZWQuXG4gKi9cbmZ1bmN0aW9uIGlzRGVmaW5lZChvYmopIHtcbiAgICByZXR1cm4gIWlzTmlsKG9iaik7XG59XG5leHBvcnRzLmlzRGVmaW5lZCA9IGlzRGVmaW5lZDtcbi8qKlxuICogUmV0dXJucyB3aGV0aGVyIHRoZSB2YWx1ZSBoYXMgbm90IGJlZW4gZGVmaW5lZCwgaS5lLiBpcyBudWxsIG9yIHVuZGVmaW5lZC5cbiAqL1xuZnVuY3Rpb24gaXNOaWwob2JqKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBvYmogPT09ICd1bmRlZmluZWQnIHx8IG9iaiA9PT0gbnVsbDtcbn1cbmV4cG9ydHMuaXNOaWwgPSBpc05pbDtcbmZ1bmN0aW9uIGRlZXBDb3B5KG9iaikge1xuICAgIHJldHVybiBKU09OLnBhcnNlKEpTT04uc3RyaW5naWZ5KG9iaikpO1xufVxuZXhwb3J0cy5kZWVwQ29weSA9IGRlZXBDb3B5O1xuLyoqXG4gKiBSZXR1cm5zIHdoZXRoZXIgdGhlIHZhbHVlIGlzIGEgUHJvbWlzZS5cbiAqL1xuZnVuY3Rpb24gaXNQcm9taXNlKG9iaikge1xuICAgIHJldHVybiBvYmogJiYgdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgJ3RoZW4nIGluIG9iajtcbn1cbmV4cG9ydHMuaXNQcm9taXNlID0gaXNQcm9taXNlO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5wb3N0U2V0dXBNZXRhZGF0YUhlbHBlciA9IGV4cG9ydHMuc2V0RW5kcG9pbnREZWZIZWxwZXIgPSBleHBvcnRzLnNldEVuZHBvaW50SGVscGVyID0gZXhwb3J0cy5wYXJhbURlZkhlbHBlciA9IGV4cG9ydHMub2JqZWN0U2NoZW1hSGVscGVyID0gdm9pZCAwO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfMiA9IHJlcXVpcmUoXCIuLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmZ1bmN0aW9uIG9iamVjdFNjaGVtYUhlbHBlcihzY2hlbWEpIHtcbiAgICByZXR1cm4gbmV3IE9iamVjdFNjaGVtYUhlbHBlcihzY2hlbWEpO1xufVxuZXhwb3J0cy5vYmplY3RTY2hlbWFIZWxwZXIgPSBvYmplY3RTY2hlbWFIZWxwZXI7XG5jbGFzcyBPYmplY3RTY2hlbWFIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKHNjaGVtYSkge1xuICAgICAgICB0aGlzLl9zY2hlbWEgPSBzY2hlbWE7XG4gICAgICAgIHRoaXMuX2NoZWNrQWdhaW5zdEFsbFByb3BlcnRpZXMoc2NoZW1hKTtcbiAgICB9XG4gICAgLy8gVGhpcyBtZXRob2QgZG9lc24ndCBkbyBhbnl0aGluZywgYnV0IGl0IGdpdmVzIGRldmVsb3BlcnMgYSBjaGFuY2UgdG8gZG91YmxlLWNoZWNrIGlmIHRoZXkndmUgZm9yZ290dGVuXG4gICAgLy8gdG8gdXBkYXRlIGEgY2xpZW50IG9mIE9iamVjdFNjaGVtYUhlbHBlciB3aGVuIHRoZXkgYWRkIGEgbmV3IHByb3BlcnR5IHRvIE9iamVjdFNjaGVtYURlZmluaXRpb24uXG4gICAgLy8gRm9yIGV4YW1wbGUsIGNvZGEubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEoKSBkZXBlbmRzIG9uIE9iamVjdFNjaGVtYUhlbHBlciBzbyBpZiB5b3VcbiAgICAvLyBhZGQgYSBuZXcgc2NoZW1hIG9wdGlvbiByZWxhdGVkIHRvIHByb3BlcnR5IG9wdGlvbnMgeW91IHdvdWxkIGxpa2VseSBuZWVkIHRvIGFkZCBpdCB0byBPYmplY3RTY2hlbWFIZWxwZXJcbiAgICAvLyBhbmQgcHJvcGFnYXRlIGl0IHRocm91Z2ggY29kYS5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSgpIGFsc28uXG4gICAgX2NoZWNrQWdhaW5zdEFsbFByb3BlcnRpZXMoc2NoZW1hKSB7XG4gICAgICAgIGNvbnN0IHsgXG4gICAgICAgIC8vIFByb3BlcnRpZXMgbmVlZGVkIGJ5IE9iamVjdFNjaGVtYUhlbHBlciBjbGllbnRzLlxuICAgICAgICBpZCwgaWRQcm9wZXJ0eSwgcHJpbWFyeSwgZGlzcGxheVByb3BlcnR5LCBmZWF0dXJlZFByb3BlcnRpZXMsIGZlYXR1cmVkLCBpZGVudGl0eSwgb3B0aW9ucywgcHJvcGVydGllcywgdHlwZSwgYXR0cmlidXRpb24sIGNvZGFUeXBlLCByZXF1aXJlRm9yVXBkYXRlcywgXG4gICAgICAgIC8vIFByb3BlcnRpZXMgbm90IG5lZWRlZCBieSBPYmplY3RTY2hlbWFIZWxwZXIgY2xpZW50cy5cbiAgICAgICAgaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzLCB0aXRsZVByb3BlcnR5LCBsaW5rUHJvcGVydHksIHN1YnRpdGxlUHJvcGVydGllcywgc25pcHBldFByb3BlcnR5LCBpbWFnZVByb3BlcnR5LCBkZXNjcmlwdGlvbiwgY3JlYXRlZEF0UHJvcGVydHksIGNyZWF0ZWRCeVByb3BlcnR5LCBtb2RpZmllZEF0UHJvcGVydHksIG1vZGlmaWVkQnlQcm9wZXJ0eSwgdXNlckVtYWlsUHJvcGVydHksIHVzZXJJZFByb3BlcnR5LCBncm91cElkUHJvcGVydHksIG1lbWJlckdyb3VwSWRQcm9wZXJ0eSwgYm9keVRleHRQcm9wZXJ0eSwgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgcGFyZW50SWRQcm9wZXJ0eSwgaW5kZXgsIC4uLnJlc3QgfSA9IHNjaGVtYTtcbiAgICAgICAgKDAsIGVuc3VyZV8yLmVuc3VyZU5ldmVyKSgpO1xuICAgIH1cbiAgICBnZXQgaWQoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX3NjaGVtYS5pZFByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuaWQ7XG4gICAgfVxuICAgIGdldCBwcmltYXJ5KCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuZGlzcGxheVByb3BlcnR5KSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEucHJpbWFyeTtcbiAgICB9XG4gICAgZ2V0IGZlYXR1cmVkKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoX2EgPSB0aGlzLl9zY2hlbWEuZmVhdHVyZWRQcm9wZXJ0aWVzKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zY2hlbWEuZmVhdHVyZWQ7XG4gICAgfVxuICAgIGdldCBpZGVudGl0eSgpIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuX3NjaGVtYS5pZGVudGl0eTtcbiAgICB9XG4gICAgZ2V0IG9wdGlvbnMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEub3B0aW9ucztcbiAgICB9XG4gICAgZ2V0IHByb3BlcnRpZXMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEucHJvcGVydGllcztcbiAgICB9XG4gICAgZ2V0IHR5cGUoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEudHlwZTtcbiAgICB9XG4gICAgZ2V0IGF0dHJpYnV0aW9uKCkge1xuICAgICAgICB2YXIgX2EsIF9iO1xuICAgICAgICByZXR1cm4gKF9hID0gdGhpcy5fc2NoZW1hLmF0dHJpYnV0aW9uKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiAoX2IgPSB0aGlzLl9zY2hlbWEuaWRlbnRpdHkpID09PSBudWxsIHx8IF9iID09PSB2b2lkIDAgPyB2b2lkIDAgOiBfYi5hdHRyaWJ1dGlvbjtcbiAgICB9XG4gICAgZ2V0IGNvZGFUeXBlKCkge1xuICAgICAgICByZXR1cm4gdGhpcy5fc2NoZW1hLmNvZGFUeXBlO1xuICAgIH1cbiAgICBnZXQgcmVxdWlyZUZvclVwZGF0ZXMoKSB7XG4gICAgICAgIHJldHVybiB0aGlzLl9zY2hlbWEucmVxdWlyZUZvclVwZGF0ZXM7XG4gICAgfVxufVxuZnVuY3Rpb24gcGFyYW1EZWZIZWxwZXIoZGVmKSB7XG4gICAgcmV0dXJuIG5ldyBQYXJhbURlZkhlbHBlcihkZWYpO1xufVxuZXhwb3J0cy5wYXJhbURlZkhlbHBlciA9IHBhcmFtRGVmSGVscGVyO1xuY2xhc3MgUGFyYW1EZWZIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKGRlZikge1xuICAgICAgICB0aGlzLl9kZWYgPSBkZWY7XG4gICAgfVxuICAgIGdldCBkZWZhdWx0VmFsdWUoKSB7XG4gICAgICAgIHZhciBfYTtcbiAgICAgICAgcmV0dXJuIChfYSA9IHRoaXMuX2RlZi5zdWdnZXN0ZWRWYWx1ZSkgIT09IG51bGwgJiYgX2EgIT09IHZvaWQgMCA/IF9hIDogdGhpcy5fZGVmLmRlZmF1bHRWYWx1ZTtcbiAgICB9XG59XG5mdW5jdGlvbiBzZXRFbmRwb2ludEhlbHBlcihzdGVwKSB7XG4gICAgcmV0dXJuIG5ldyBTZXRFbmRwb2ludEhlbHBlcihzdGVwKTtcbn1cbmV4cG9ydHMuc2V0RW5kcG9pbnRIZWxwZXIgPSBzZXRFbmRwb2ludEhlbHBlcjtcbmNsYXNzIFNldEVuZHBvaW50SGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzdGVwKSB7XG4gICAgICAgIHRoaXMuX3N0ZXAgPSBzdGVwO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fc3RlcC5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG5mdW5jdGlvbiBzZXRFbmRwb2ludERlZkhlbHBlcihzdGVwKSB7XG4gICAgcmV0dXJuIG5ldyBTZXRFbmRwb2ludERlZkhlbHBlcihzdGVwKTtcbn1cbmV4cG9ydHMuc2V0RW5kcG9pbnREZWZIZWxwZXIgPSBzZXRFbmRwb2ludERlZkhlbHBlcjtcbmNsYXNzIFNldEVuZHBvaW50RGVmSGVscGVyIHtcbiAgICBjb25zdHJ1Y3RvcihzdGVwKSB7XG4gICAgICAgIHRoaXMuX3N0ZXAgPSBzdGVwO1xuICAgIH1cbiAgICBnZXQgZ2V0T3B0aW9ucygpIHtcbiAgICAgICAgdmFyIF9hO1xuICAgICAgICByZXR1cm4gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoKF9hID0gdGhpcy5fc3RlcC5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9zdGVwLmdldE9wdGlvbnNGb3JtdWxhKTtcbiAgICB9XG59XG5mdW5jdGlvbiBwb3N0U2V0dXBNZXRhZGF0YUhlbHBlcihtZXRhZGF0YSkge1xuICAgIHJldHVybiBuZXcgUG9zdFNldHVwTWV0YWRhdGFIZWxwZXIobWV0YWRhdGEpO1xufVxuZXhwb3J0cy5wb3N0U2V0dXBNZXRhZGF0YUhlbHBlciA9IHBvc3RTZXR1cE1ldGFkYXRhSGVscGVyO1xuY2xhc3MgUG9zdFNldHVwTWV0YWRhdGFIZWxwZXIge1xuICAgIGNvbnN0cnVjdG9yKG1ldGFkYXRhKSB7XG4gICAgICAgIHRoaXMuX21ldGFkYXRhID0gbWV0YWRhdGE7XG4gICAgfVxuICAgIGdldCBnZXRPcHRpb25zKCkge1xuICAgICAgICB2YXIgX2E7XG4gICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKSgoX2EgPSB0aGlzLl9tZXRhZGF0YS5nZXRPcHRpb25zKSAhPT0gbnVsbCAmJiBfYSAhPT0gdm9pZCAwID8gX2EgOiB0aGlzLl9tZXRhZGF0YS5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgfVxufVxuIiwgIi8qIVxuICogcGFzY2FsY2FzZSA8aHR0cHM6Ly9naXRodWIuY29tL2pvbnNjaGxpbmtlcnQvcGFzY2FsY2FzZT5cbiAqXG4gKiBDb3B5cmlnaHQgKGMpIDIwMTUtcHJlc2VudCwgSm9uIChcIlNjaGxpbmtcIikgU2NobGlua2VydC5cbiAqIExpY2Vuc2VkIHVuZGVyIHRoZSBNSVQgTGljZW5zZS5cbiAqL1xuXG5jb25zdCB0aXRsZWNhc2UgPSBpbnB1dCA9PiBpbnB1dFswXS50b0xvY2FsZVVwcGVyQ2FzZSgpICsgaW5wdXQuc2xpY2UoMSk7XG5cbm1vZHVsZS5leHBvcnRzID0gdmFsdWUgPT4ge1xuICBpZiAodmFsdWUgPT09IG51bGwgfHwgdmFsdWUgPT09IHZvaWQgMCkgcmV0dXJuICcnO1xuICBpZiAodHlwZW9mIHZhbHVlLnRvU3RyaW5nICE9PSAnZnVuY3Rpb24nKSByZXR1cm4gJyc7XG5cbiAgbGV0IGlucHV0ID0gdmFsdWUudG9TdHJpbmcoKS50cmltKCk7XG4gIGlmIChpbnB1dCA9PT0gJycpIHJldHVybiAnJztcbiAgaWYgKGlucHV0Lmxlbmd0aCA9PT0gMSkgcmV0dXJuIGlucHV0LnRvTG9jYWxlVXBwZXJDYXNlKCk7XG5cbiAgbGV0IG1hdGNoID0gaW5wdXQubWF0Y2goL1thLXpBLVowLTldKy9nKTtcbiAgaWYgKG1hdGNoKSB7XG4gICAgcmV0dXJuIG1hdGNoLm1hcChtID0+IHRpdGxlY2FzZShtKSkuam9pbignJyk7XG4gIH1cblxuICByZXR1cm4gaW5wdXQ7XG59O1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy50aHJvd09uRHluYW1pY1NjaGVtYVdpdGhKc09wdGlvbnNGdW5jdGlvbiA9IGV4cG9ydHMud2l0aElkZW50aXR5ID0gZXhwb3J0cy5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubm9ybWFsaXplT2JqZWN0U2NoZW1hID0gZXhwb3J0cy5ub3JtYWxpemVTY2hlbWEgPSBleHBvcnRzLm5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGggPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleVBhdGggPSBleHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleSA9IGV4cG9ydHMubWFrZU9iamVjdFNjaGVtYSA9IGV4cG9ydHMubWFrZVNjaGVtYSA9IGV4cG9ydHMuZ2VuZXJhdGVTY2hlbWEgPSBleHBvcnRzLm1heWJlVW53cmFwQXJyYXlTY2hlbWEgPSBleHBvcnRzLm1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlID0gZXhwb3J0cy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMgPSBleHBvcnRzLmlzQXJyYXkgPSBleHBvcnRzLmlzT2JqZWN0ID0gZXhwb3J0cy5tYWtlQXR0cmlidXRpb25Ob2RlID0gZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gZXhwb3J0cy5QZXJtaXNzaW9uVHlwZSA9IGV4cG9ydHMuUHJpbmNpcGFsVHlwZSA9IGV4cG9ydHMuSW5kZXhpbmdTdHJhdGVneSA9IGV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSBleHBvcnRzLlNpbXBsZVN0cmluZ0hpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBleHBvcnRzLkltYWdlU2hhcGVTdHlsZSA9IGV4cG9ydHMuSW1hZ2VDb3JuZXJTdHlsZSA9IGV4cG9ydHMuSW1hZ2VPdXRsaW5lID0gZXhwb3J0cy5MaW5rRGlzcGxheVR5cGUgPSBleHBvcnRzLkVtYWlsRGlzcGxheVR5cGUgPSBleHBvcnRzLlNjYWxlSWNvblNldCA9IGV4cG9ydHMuQ3VycmVuY3lGb3JtYXQgPSBleHBvcnRzLkF1dG9jb21wbGV0ZUhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5PYmplY3RIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gZXhwb3J0cy5OdW1iZXJIaW50VmFsdWVUeXBlcyA9IGV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBleHBvcnRzLlZhbHVlSGludFR5cGUgPSBleHBvcnRzLlZhbHVlVHlwZSA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzIgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IGVuc3VyZV8zID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBlbnN1cmVfNCA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuY29uc3QgZW5zdXJlXzUgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBwYXNjYWxjYXNlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInBhc2NhbGNhc2VcIikpO1xuLy8gRGVmaW5lcyBhIHN1YnNldCBvZiB0aGUgSlNPTiBPYmplY3Qgc2NoZW1hIGZvciB1c2UgaW4gYW5ub3RhdGluZyBBUEkgcmVzdWx0cy5cbi8vIGh0dHA6Ly9qc29uLXNjaGVtYS5vcmcvbGF0ZXN0L2pzb24tc2NoZW1hLWNvcmUuaHRtbCNyZmMuc2VjdGlvbi44LjJcbi8qKlxuICogVGhlIHNldCBvZiBwcmltaXRpdmUgdmFsdWUgdHlwZXMgdGhhdCBjYW4gYmUgdXNlZCBhcyByZXR1cm4gdmFsdWVzIGZvciBmb3JtdWxhc1xuICogb3IgaW4gb2JqZWN0IHNjaGVtYXMuXG4gKi9cbnZhciBWYWx1ZVR5cGU7XG4oZnVuY3Rpb24gKFZhbHVlVHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyBhIEphdmFTY3JpcHQgYm9vbGVhbiAodHJ1ZS9mYWxzZSkgc2hvdWxkIGJlIHJldHVybmVkLlxuICAgICAqL1xuICAgIFZhbHVlVHlwZVtcIkJvb2xlYW5cIl0gPSBcImJvb2xlYW5cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG51bWJlciBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiTnVtYmVyXCJdID0gXCJudW1iZXJcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IHN0cmluZyBzaG91bGQgYmUgcmV0dXJuZWQuXG4gICAgICovXG4gICAgVmFsdWVUeXBlW1wiU3RyaW5nXCJdID0gXCJzdHJpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IGFycmF5IHNob3VsZCBiZSByZXR1cm5lZC4gVGhlIHNjaGVtYSBvZiB0aGUgYXJyYXkgaXRlbXMgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJBcnJheVwiXSA9IFwiYXJyYXlcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgYSBKYXZhU2NyaXB0IG9iamVjdCBzaG91bGQgYmUgcmV0dXJuZWQuIFRoZSBzY2hlbWEgb2YgZWFjaCBvYmplY3QgcHJvcGVydHkgbXVzdCBhbHNvIGJlIHNwZWNpZmllZC5cbiAgICAgKi9cbiAgICBWYWx1ZVR5cGVbXCJPYmplY3RcIl0gPSBcIm9iamVjdFwiO1xufSkoVmFsdWVUeXBlIHx8IChleHBvcnRzLlZhbHVlVHlwZSA9IFZhbHVlVHlwZSA9IHt9KSk7XG4vKipcbiAqIFN5bnRoZXRpYyB0eXBlcyB0aGF0IGluc3RydWN0IENvZGEgaG93IHRvIGNvZXJjZSB2YWx1ZXMgZnJvbSBwcmltaXRpdmVzIGF0IGluZ2VzdGlvbiB0aW1lLlxuICovXG52YXIgVmFsdWVIaW50VHlwZTtcbihmdW5jdGlvbiAoVmFsdWVIaW50VHlwZSkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZGF0ZSAoZS5nLiBNYXJjaCAzLCAyMDIxKS5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiRGF0ZVwiXSA9IFwiZGF0ZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgdGltZSAoZS5nLiA1OjI0cG0pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUaW1lXCJdID0gXCJ0aW1lXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCB0aGUgdmFsdWUgYXMgYSBkYXRldGltZSAoZS5nLiBNYXJjaCAzLCAyMDIxIGF0IDU6MjRwbSkuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkRhdGVUaW1lXCJdID0gXCJkYXRldGltZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGEgZHVyYXRpb24gKGUuZy4gMyBob3VycykuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkR1cmF0aW9uXCJdID0gXCJkdXJhdGlvblwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgdGhlIHZhbHVlIGFzIGFuIGVtYWlsIGFkZHJlc3MgKGUuZy4gam9lQGZvby5jb20pLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJFbWFpbFwiXSA9IFwiZW1haWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgQ29kYSBwZXJzb24gcmVmZXJlbmNlLiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkIGJlXG4gICAgICogYW4gb2JqZWN0IHdob3NlIGBpZGAgcHJvcGVydHkgaXMgYW4gZW1haWwgYWRkcmVzcywgd2hpY2ggQ29kYSB3aWxsIHRyeSB0byByZXNvbHZlIHRvIGEgdXNlclxuICAgICAqIGFuZCByZW5kZXIgYW4gQC1yZWZlcmVuY2UgdG8gdGhlIHVzZXIuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlBlcnNvbixcbiAgICAgKiAgIGlkOiAnZW1haWwnLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBlbWFpbDoge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgICAgbmFtZToge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIHJlcXVpcmVkOiB0cnVlfSxcbiAgICAgKiAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcnNvblwiXSA9IFwicGVyc29uXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIGludGVycHJldCBhbmQgcmVuZGVyIHRoZSB2YWx1ZSBhcyBhIHBlcmNlbnRhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlBlcmNlbnRcIl0gPSBcInBlcmNlbnRcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgdGhlIHZhbHVlIGFzIGEgY3VycmVuY3kgdmFsdWUuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGhvdGxpbmsgdG8gdGhlIGltYWdlIHdoZW4gcmVuZGVyaW5nIGl0IGEgZG9jLlxuICAgICAqXG4gICAgICogVXNpbmcge0BsaW5rIEltYWdlQXR0YWNobWVudH0gaXMgcmVjb21tZW5kZWQgaW5zdGVhZCwgc28gdGhhdCB0aGUgaW1hZ2UgaXMgYWx3YXlzIGFjY2Vzc2libGVcbiAgICAgKiBhbmQgd29uJ3QgYXBwZWFyIGFzIGJyb2tlbiBpZiB0aGUgc291cmNlIGltYWdlIGlzIGxhdGVyIGRlbGV0ZWQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkltYWdlUmVmZXJlbmNlXCJdID0gXCJpbWFnZVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYW4gaW1hZ2UuIFRoZSBwcm92aWRlZCB2YWx1ZSBzaG91bGQgYmUgYSBVUkwgdGhhdFxuICAgICAqIHBvaW50cyB0byBhbiBpbWFnZS4gQ29kYSB3aWxsIGluZ2VzdCB0aGUgaW1hZ2UgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJJbWFnZUF0dGFjaG1lbnRcIl0gPSBcImltYWdlQXR0YWNobWVudFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBVUkwgbGluay5cbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBNYXJrZG93biwgd2hpY2ggd2lsbCBiZSBjb252ZXJ0ZWQgYW5kIHJlbmRlcmVkIGFzIENvZGEgcmljaCB0ZXh0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJNYXJrZG93blwiXSA9IFwibWFya2Rvd25cIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGEgdGV4dCB2YWx1ZSBhcyBIVE1MLCB3aGljaCB3aWxsIGJlIGNvbnZlcnRlZCBhbmQgcmVuZGVyZWQgYXMgQ29kYSByaWNoIHRleHQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkh0bWxcIl0gPSBcImh0bWxcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhbiBlbWJlZC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTCBwb2ludGluZ1xuICAgICAqIHRvIGFuIGVtYmVkZGFibGUgd2ViIHBhZ2UuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byBpbnRlcnByZXQgYW5kIHJlbmRlciB0aGUgdmFsdWUgYXMgYSBDb2RhIEAtcmVmZXJlbmNlIHRvIGEgdGFibGUgcm93LiBUaGUgcHJvdmlkZWQgdmFsdWUgc2hvdWxkXG4gICAgICogYmUgYW4gb2JqZWN0IHdob3NlIGBpZGAgdmFsdWUgbWF0Y2hlcyB0aGUgaWQgb2Ygc29tZSByb3cgaW4gYSBzeW5jIHRhYmxlLiBUaGUgc2NoZW1hIHdoZXJlIHRoaXMgaGludCB0eXBlIGlzXG4gICAgICogdXNlZCBtdXN0IHNwZWNpZnkgYW4gaWRlbnRpdHkgdGhhdCBzcGVjaWZpZXMgdGhlIGRlc2lyZWQgc3luYyB0YWJsZS5cbiAgICAgKlxuICAgICAqIE5vcm1hbGx5IGEgcmVmZXJlbmNlIHNjaGVtYSBpcyBjb25zdHJ1Y3RlZCBmcm9tIHRoZSBzY2hlbWEgb2JqZWN0IGJlaW5nIHJlZmVyZW5jZWQgdXNpbmcgdGhlIGhlbHBlclxuICAgICAqIHtAbGluayBtYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYX0uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIG1ha2VPYmplY3RTY2hlbWEoe1xuICAgICAqICAgdHlwZTogVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgKiAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSxcbiAgICAgKiAgIGlkZW50aXR5OiB7XG4gICAgICogICAgIG5hbWU6IFwiU29tZVN5bmNUYWJsZUlkZW50aXR5XCJcbiAgICAgKiAgIH0sXG4gICAgICogICBpZDogJ2lkZW50aWZpZXInLFxuICAgICAqICAgcHJpbWFyeTogJ25hbWUnLFxuICAgICAqICAgcHJvcGVydGllczoge1xuICAgICAqICAgICBpZGVudGlmaWVyOiB7dHlwZTogVmFsdWVUeXBlLk51bWJlciwgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgICBuYW1lOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBWYWx1ZUhpbnRUeXBlW1wiUmVmZXJlbmNlXCJdID0gXCJyZWZlcmVuY2VcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gaW50ZXJwcmV0IGFuZCByZW5kZXIgYSB2YWx1ZSBhcyBhIGZpbGUgYXR0YWNobWVudC4gVGhlIHByb3ZpZGVkIHZhbHVlIHNob3VsZCBiZSBhIFVSTFxuICAgICAqIHBvaW50aW5nIHRvIGEgZmlsZSBvZiBhIENvZGEtc3VwcG9ydGVkIHR5cGUuIENvZGEgd2lsbCBpbmdlc3QgdGhlIGZpbGUgYW5kIGhvc3QgaXQgZnJvbSBDb2RhIGluZnJhc3RydWN0dXJlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJBdHRhY2htZW50XCJdID0gXCJhdHRhY2htZW50XCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGVzIHRvIHJlbmRlciBhIG51bWVyaWMgdmFsdWUgYXMgYSBzbGlkZXIgVUkgY29tcG9uZW50LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTbGlkZXJcIl0gPSBcInNsaWRlclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBudW1lcmljIHZhbHVlIGFzIGEgc2NhbGUgVUkgY29tcG9uZW50IChlLmcuIGEgc3RhciByYXRpbmcpLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTY2FsZVwiXSA9IFwic2NhbGVcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdG8gcmVuZGVyIGEgbnVtZXJpYyB2YWx1ZSBhcyBhIHByb2dyZXNzIGJhciBVSSBjb21wb25lbnQuXG4gICAgICovXG4gICAgVmFsdWVIaW50VHlwZVtcIlByb2dyZXNzQmFyXCJdID0gXCJwcm9ncmVzc0JhclwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSBib29sZWFuIHZhbHVlIGFzIGEgdG9nZ2xlLlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJUb2dnbGVcIl0gPSBcInRvZ2dsZVwiO1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgVmFsdWVIaW50VHlwZVtcIkNvZGFJbnRlcm5hbFJpY2hUZXh0XCJdID0gXCJjb2RhSW50ZXJuYWxSaWNoVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0byByZW5kZXIgYSB2YWx1ZSBhcyBhIHNlbGVjdCBsaXN0LlxuICAgICAqL1xuICAgIFZhbHVlSGludFR5cGVbXCJTZWxlY3RMaXN0XCJdID0gXCJzZWxlY3RMaXN0XCI7XG59KShWYWx1ZUhpbnRUeXBlIHx8IChleHBvcnRzLlZhbHVlSGludFR5cGUgPSBWYWx1ZUhpbnRUeXBlID0ge30pKTtcbmV4cG9ydHMuU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuRGF0ZSxcbiAgICBWYWx1ZUhpbnRUeXBlLlRpbWUsXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkR1cmF0aW9uLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5FbWJlZCxcbiAgICBWYWx1ZUhpbnRUeXBlLkh0bWwsXG4gICAgVmFsdWVIaW50VHlwZS5JbWFnZVJlZmVyZW5jZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkltYWdlQXR0YWNobWVudCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuQ29kYUludGVybmFsUmljaFRleHQsXG4gICAgVmFsdWVIaW50VHlwZS5TZWxlY3RMaXN0LFxuXTtcbmV4cG9ydHMuTnVtYmVySGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5EYXRlLFxuICAgIFZhbHVlSGludFR5cGUuVGltZSxcbiAgICBWYWx1ZUhpbnRUeXBlLkRhdGVUaW1lLFxuICAgIFZhbHVlSGludFR5cGUuRHVyYXRpb24sXG4gICAgVmFsdWVIaW50VHlwZS5QZXJjZW50LFxuICAgIFZhbHVlSGludFR5cGUuQ3VycmVuY3ksXG4gICAgVmFsdWVIaW50VHlwZS5TbGlkZXIsXG4gICAgVmFsdWVIaW50VHlwZS5Qcm9ncmVzc0JhcixcbiAgICBWYWx1ZUhpbnRUeXBlLlNjYWxlLFxuXTtcbmV4cG9ydHMuQm9vbGVhbkhpbnRWYWx1ZVR5cGVzID0gW1ZhbHVlSGludFR5cGUuVG9nZ2xlXTtcbmV4cG9ydHMuT2JqZWN0SGludFZhbHVlVHlwZXMgPSBbVmFsdWVIaW50VHlwZS5QZXJzb24sIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlLCBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3RdO1xuZXhwb3J0cy5BdXRvY29tcGxldGVIaW50VmFsdWVUeXBlcyA9IFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXTtcbi8qKlxuICogRW51bWVyYXRpb24gb2YgZm9ybWF0cyBzdXBwb3J0ZWQgYnkgc2NoZW1hcyB0aGF0IHVzZSB7QGxpbmsgVmFsdWVIaW50VHlwZS5DdXJyZW5jeX0uXG4gKlxuICogVGhlc2UgYWZmZWN0IGhvdyBhIG51bWVyaWMgdmFsdWUgaXMgcmVuZGVyZWQgaW4gZG9jcy5cbiAqL1xudmFyIEN1cnJlbmN5Rm9ybWF0O1xuKGZ1bmN0aW9uIChDdXJyZW5jeUZvcm1hdCkge1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGUuZy4gYCQyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRlcyB0aGUgdmFsdWUgc2hvdWxkIGJlIHJlbmRlcmVkIGFzIGEgbnVtYmVyIHdpdGggYSBjdXJyZW5jeSBzeW1ib2wgYXMgYSBwcmVmaXgsIGJ1dCBwYWRkZWRcbiAgICAgKiB0byBhbGxvdyB0aGUgbnVtZXJpYyB2YWx1ZXMgdG8gbGluZSB1cCB2ZXJ0aWNhbGx5LCBlLmcuXG4gICAgICpcbiAgICAgKiBgYGBcbiAgICAgKiAkICAgICAgIDIuNTBcbiAgICAgKiAkICAgICAgMjkuOTlcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkFjY291bnRpbmdcIl0gPSBcImFjY291bnRpbmdcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0ZXMgdGhlIHZhbHVlIHNob3VsZCBiZSByZW5kZXJlZCBhcyBhIG51bWJlciB3aXRob3V0IGEgY3VycmVuY3kgc3ltYm9sLCBlLmcuIGAyLjUwYC5cbiAgICAgKi9cbiAgICBDdXJyZW5jeUZvcm1hdFtcIkZpbmFuY2lhbFwiXSA9IFwiZmluYW5jaWFsXCI7XG59KShDdXJyZW5jeUZvcm1hdCB8fCAoZXhwb3J0cy5DdXJyZW5jeUZvcm1hdCA9IEN1cnJlbmN5Rm9ybWF0ID0ge30pKTtcbi8qKlxuICogSWNvbnMgdGhhdCBjYW4gYmUgdXNlZCB3aXRoIGEge0BsaW5rIFNjYWxlU2NoZW1hfS5cbiAqXG4gKiBGb3IgZXhhbXBsZSwgdG8gcmVuZGVyIGEgc3RhciByYXRpbmcsIHVzZSBhIHtAbGluayBTY2FsZVNjaGVtYX0gd2l0aCBgaWNvbjogY29kYS5TY2FsZUljb25TZXQuU3RhcmAuXG4gKi9cbnZhciBTY2FsZUljb25TZXQ7XG4oZnVuY3Rpb24gKFNjYWxlSWNvblNldCkge1xuICAgIFNjYWxlSWNvblNldFtcIlN0YXJcIl0gPSBcInN0YXJcIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaXJjbGVcIl0gPSBcImNpcmNsZVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkZpcmVcIl0gPSBcImZpcmVcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCdWdcIl0gPSBcImJ1Z1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkRpYW1vbmRcIl0gPSBcImRpYW1vbmRcIjtcbiAgICBTY2FsZUljb25TZXRbXCJCZWxsXCJdID0gXCJiZWxsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiVGh1bWJzVXBcIl0gPSBcInRodW1ic3VwXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiSGVhcnRcIl0gPSBcImhlYXJ0XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2hpbGlcIl0gPSBcImNoaWxpXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU21pbGV5XCJdID0gXCJzbWlsZXlcIjtcbiAgICBTY2FsZUljb25TZXRbXCJMaWdodG5pbmdcIl0gPSBcImxpZ2h0bmluZ1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkN1cnJlbmN5XCJdID0gXCJjdXJyZW5jeVwiO1xuICAgIFNjYWxlSWNvblNldFtcIkNvZmZlZVwiXSA9IFwiY29mZmVlXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiUGVyc29uXCJdID0gXCJwZXJzb25cIjtcbiAgICBTY2FsZUljb25TZXRbXCJCYXR0ZXJ5XCJdID0gXCJiYXR0ZXJ5XCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ29ja3RhaWxcIl0gPSBcImNvY2t0YWlsXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiQ2xvdWRcIl0gPSBcImNsb3VkXCI7XG4gICAgU2NhbGVJY29uU2V0W1wiU3VuXCJdID0gXCJzdW5cIjtcbiAgICBTY2FsZUljb25TZXRbXCJDaGVja21hcmtcIl0gPSBcImNoZWNrbWFya1wiO1xuICAgIFNjYWxlSWNvblNldFtcIkxpZ2h0QnVsYlwiXSA9IFwibGlnaHRidWxiXCI7XG59KShTY2FsZUljb25TZXQgfHwgKGV4cG9ydHMuU2NhbGVJY29uU2V0ID0gU2NhbGVJY29uU2V0ID0ge30pKTtcbi8qKlxuICogRGlzcGxheSB0eXBlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYW4ge0BsaW5rIEVtYWlsU2NoZW1hfS5cbiAqL1xudmFyIEVtYWlsRGlzcGxheVR5cGU7XG4oZnVuY3Rpb24gKEVtYWlsRGlzcGxheVR5cGUpIHtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGJvdGggaWNvbiBhbmQgZW1haWwgKGRlZmF1bHQpLlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uQW5kRW1haWxcIl0gPSBcImljb25BbmRFbWFpbFwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgaWNvbiBvbmx5LlxuICAgICAqL1xuICAgIEVtYWlsRGlzcGxheVR5cGVbXCJJY29uT25seVwiXSA9IFwiaWNvbk9ubHlcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IGVtYWlsIGFkZHJlc3Mgb25seS5cbiAgICAgKi9cbiAgICBFbWFpbERpc3BsYXlUeXBlW1wiRW1haWxPbmx5XCJdID0gXCJlbWFpbE9ubHlcIjtcbn0pKEVtYWlsRGlzcGxheVR5cGUgfHwgKGV4cG9ydHMuRW1haWxEaXNwbGF5VHlwZSA9IEVtYWlsRGlzcGxheVR5cGUgPSB7fSkpO1xuLyoqXG4gKiBEaXNwbGF5IHR5cGVzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBMaW5rU2NoZW1hfS5cbiAqL1xudmFyIExpbmtEaXNwbGF5VHlwZTtcbihmdW5jdGlvbiAoTGlua0Rpc3BsYXlUeXBlKSB7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBpY29uIG9ubHkuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiSWNvbk9ubHlcIl0gPSBcImljb25Pbmx5XCI7XG4gICAgLyoqXG4gICAgICogRGlzcGxheSBVUkwuXG4gICAgICovXG4gICAgTGlua0Rpc3BsYXlUeXBlW1wiVXJsXCJdID0gXCJ1cmxcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHdlYiBwYWdlIHRpdGxlLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIlRpdGxlXCJdID0gXCJ0aXRsZVwiO1xuICAgIC8qKlxuICAgICAqIERpc3BsYXkgdGhlIHJlZmVyZW5jZWQgd2ViIHBhZ2UgYXMgYSBjYXJkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkNhcmRcIl0gPSBcImNhcmRcIjtcbiAgICAvKipcbiAgICAgKiBEaXNwbGF5IHRoZSByZWZlcmVuY2VkIHdlYiBwYWdlIGFzIGFuIGVtYmVkLlxuICAgICAqL1xuICAgIExpbmtEaXNwbGF5VHlwZVtcIkVtYmVkXCJdID0gXCJlbWJlZFwiO1xufSkoTGlua0Rpc3BsYXlUeXBlIHx8IChleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IExpbmtEaXNwbGF5VHlwZSA9IHt9KSk7XG4vKipcbiAqIFN0YXRlIG9mIG91dGxpbmUgb24gaW1hZ2VzIHRoYXQgY2FuIGJlIHVzZWQgd2l0aCBhIHtAbGluayBJbWFnZVNjaGVtYX0uXG4gKi9cbnZhciBJbWFnZU91dGxpbmU7XG4oZnVuY3Rpb24gKEltYWdlT3V0bGluZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRob3V0IG91dGxpbmUuICovXG4gICAgSW1hZ2VPdXRsaW5lW1wiRGlzYWJsZWRcIl0gPSBcImRpc2FibGVkXCI7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIHdpdGggb3V0bGluZS4gKi9cbiAgICBJbWFnZU91dGxpbmVbXCJTb2xpZFwiXSA9IFwic29saWRcIjtcbn0pKEltYWdlT3V0bGluZSB8fCAoZXhwb3J0cy5JbWFnZU91dGxpbmUgPSBJbWFnZU91dGxpbmUgPSB7fSkpO1xuLyoqXG4gKiBTdGF0ZSBvZiBjb3JuZXJzIG9uIGltYWdlcyB0aGF0IGNhbiBiZSB1c2VkIHdpdGggYSB7QGxpbmsgSW1hZ2VTY2hlbWF9LlxuICovXG52YXIgSW1hZ2VDb3JuZXJTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VDb3JuZXJTdHlsZSkge1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHJvdW5kZWQgY29ybmVycy4gKi9cbiAgICBJbWFnZUNvcm5lclN0eWxlW1wiUm91bmRlZFwiXSA9IFwicm91bmRlZFwiO1xuICAgIC8qKiBJbWFnZSBpcyByZW5kZXJlZCB3aXRoIHNxdWFyZSBjb3JuZXJzLiAqL1xuICAgIEltYWdlQ29ybmVyU3R5bGVbXCJTcXVhcmVcIl0gPSBcInNxdWFyZVwiO1xufSkoSW1hZ2VDb3JuZXJTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZUNvcm5lclN0eWxlID0gSW1hZ2VDb3JuZXJTdHlsZSA9IHt9KSk7XG4vKipcbiAqIEltYWdlIHNoYXBlIHN0eWxlcyBzdXBwb3J0ZWQgYnkge0BsaW5rIEltYWdlU2NoZW1hfS5cbiAqL1xudmFyIEltYWdlU2hhcGVTdHlsZTtcbihmdW5jdGlvbiAoSW1hZ2VTaGFwZVN0eWxlKSB7XG4gICAgLyoqIEltYWdlIGlzIHJlbmRlcmVkIG5vcm1hbGx5LiAqL1xuICAgIEltYWdlU2hhcGVTdHlsZVtcIkF1dG9cIl0gPSBcImF1dG9cIjtcbiAgICAvKiogSW1hZ2UgaXMgcmVuZGVyZWQgYXMgYSBjaXJjbGUuICovXG4gICAgSW1hZ2VTaGFwZVN0eWxlW1wiQ2lyY2xlXCJdID0gXCJjaXJjbGVcIjtcbn0pKEltYWdlU2hhcGVTdHlsZSB8fCAoZXhwb3J0cy5JbWFnZVNoYXBlU3R5bGUgPSBJbWFnZVNoYXBlU3R5bGUgPSB7fSkpO1xuLyoqXG4gKiBFbnVtZXJhdGlvbiBvZiB1bml0cyBzdXBwb3J0ZWQgYnkgZHVyYXRpb24gc2NoZW1hcy4gU2VlIHtAbGluayBEdXJhdGlvblNjaGVtYS5tYXhVbml0fS5cbiAqL1xudmFyIER1cmF0aW9uVW5pdDtcbihmdW5jdGlvbiAoRHVyYXRpb25Vbml0KSB7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBkYXlzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkRheXNcIl0gPSBcImRheXNcIjtcbiAgICAvKipcbiAgICAgKiBJbmRpY2F0aW9ucyBhIGR1cmF0aW9uIGFzIGEgbnVtYmVyIG9mIGhvdXJzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIkhvdXJzXCJdID0gXCJob3Vyc1wiO1xuICAgIC8qKlxuICAgICAqIEluZGljYXRpb25zIGEgZHVyYXRpb24gYXMgYSBudW1iZXIgb2YgbWludXRlcy5cbiAgICAgKi9cbiAgICBEdXJhdGlvblVuaXRbXCJNaW51dGVzXCJdID0gXCJtaW51dGVzXCI7XG4gICAgLyoqXG4gICAgICogSW5kaWNhdGlvbnMgYSBkdXJhdGlvbiBhcyBhIG51bWJlciBvZiBzZWNvbmRzLlxuICAgICAqL1xuICAgIER1cmF0aW9uVW5pdFtcIlNlY29uZHNcIl0gPSBcInNlY29uZHNcIjtcbn0pKER1cmF0aW9uVW5pdCB8fCAoZXhwb3J0cy5EdXJhdGlvblVuaXQgPSBEdXJhdGlvblVuaXQgPSB7fSkpO1xuLyoqXG4gKiBUaGUgc3Vic2V0IG9mIFN0cmluZ0hpbnRUeXBlcyB0aGF0IGRvbid0IGhhdmUgc3BlY2lmaWMgc2NoZW1hIGF0dHJpYnV0ZXMuXG4gKi9cbmV4cG9ydHMuU2ltcGxlU3RyaW5nSGludFZhbHVlVHlwZXMgPSBbXG4gICAgVmFsdWVIaW50VHlwZS5BdHRhY2htZW50LFxuICAgIFZhbHVlSGludFR5cGUuSHRtbCxcbiAgICBWYWx1ZUhpbnRUeXBlLk1hcmtkb3duLFxuICAgIFZhbHVlSGludFR5cGUuVXJsLFxuICAgIFZhbHVlSGludFR5cGUuRW1haWwsXG4gICAgVmFsdWVIaW50VHlwZS5Db2RhSW50ZXJuYWxSaWNoVGV4dCxcbl07XG4vKipcbiAqIEFuIGlkZW50aWZpZXIgZm9yIHRoZSB2YWx1ZSBvZiBhIHByb3BlcnR5IGZvciB1c2UgaW4gdGhlIHtAbGluayBQcm9wZXJ0eUlkZW50aWZpZXJEZXRhaWxzLmxhYmVsfSBmaWVsZC5cbiAqIFdoZW4gdXNlZCwgdGhpcyB3aWxsIGJlIHN1YnN0aXR1dGVkIHdpdGggdGhlIHZhbHVlIG9mIHRoZSBwcm9wZXJ0eSBmb3IgdGhlIGZpbmFsIG91dHB1dCBvZiB0aGUgbGFiZWwuXG4gKlxuICogSWYgbm90IHByZXNlbnQsIHRoZSBsYWJlbCB3aWxsIGJlIHVzZWQgYXMtaXMgaW4gdGhlIGRlZmF1bHQgbGFiZWwgZm9ybWF0IG9mICdcXHtsYWJlbFxcfTogXFx7VkFMVUVcXH0nLlxuICovXG5leHBvcnRzLlByb3BlcnR5TGFiZWxWYWx1ZVRlbXBsYXRlID0gJ3tWQUxVRX0nO1xuLyoqXG4gKiBTcGVjaWZpZXMgaG93IHRoaXMgcHJvcGVydHkgc2hvdWxkIGJlIGluZGV4ZWQuXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBJbmRleGluZ1N0cmF0ZWd5O1xuKGZ1bmN0aW9uIChJbmRleGluZ1N0cmF0ZWd5KSB7XG4gICAgSW5kZXhpbmdTdHJhdGVneVtcIlN0YW5kYXJkXCJdID0gXCJzdGFuZGFyZFwiO1xuICAgIEluZGV4aW5nU3RyYXRlZ3lbXCJSYXdcIl0gPSBcInJhd1wiO1xufSkoSW5kZXhpbmdTdHJhdGVneSB8fCAoZXhwb3J0cy5JbmRleGluZ1N0cmF0ZWd5ID0gSW5kZXhpbmdTdHJhdGVneSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIHByaW5jaXBhbCB0aGF0IGNhbiBiZSBhcHBsaWVkIHRvIGEgcGVybWlzc2lvbi5cbiAqXG4gKiBUT0RPKHNhbSk6IFVuaGlkZSB0aGlzXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBQcmluY2lwYWxUeXBlO1xuKGZ1bmN0aW9uIChQcmluY2lwYWxUeXBlKSB7XG4gICAgUHJpbmNpcGFsVHlwZVtcIlVzZXJcIl0gPSBcInVzZXJcIjtcbiAgICBQcmluY2lwYWxUeXBlW1wiR3JvdXBcIl0gPSBcImdyb3VwXCI7XG4gICAgLyoqXG4gICAgICogQGRlcHJlY2F0ZWRcbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgUHJpbmNpcGFsVHlwZVtcIkFueW9uZVwiXSA9IFwiYW55b25lXCI7XG4gICAgUHJpbmNpcGFsVHlwZVtcIkFsbFVzZXJzXCJdID0gXCJhbGxVc2Vyc1wiO1xuICAgIFByaW5jaXBhbFR5cGVbXCJEb21haW5cIl0gPSBcImRvbWFpblwiO1xufSkoUHJpbmNpcGFsVHlwZSB8fCAoZXhwb3J0cy5QcmluY2lwYWxUeXBlID0gUHJpbmNpcGFsVHlwZSA9IHt9KSk7XG4vKipcbiAqIFRoZSB0eXBlIG9mIHBlcm1pc3Npb24uXG4gKiBEZWxlZ2F0ZWQgcGVybWlzc2lvbnMgYXJlIHBlcm1pc3Npb25zIHRoYXQgYXJlIGluaGVyaXRlZCBmcm9tIGFub3RoZXIgb2JqZWN0IHRoYXQgYXJlbid0XG4gKiB3aXRoaW4gdGhlIHNhbWUgc3luYyB0YWJsZS5cbiAqIERpcmVjdCBwZXJtaXNzaW9ucyBhcmUgcGVybWlzc2lvbnMgdGhhdCBhcmUgZGlyZWN0bHkgYXBwbGllZCB0byB0aGUgb2JqZWN0LiBFLmcuIGEgdXNlciBvciBncm91cCwgZXRjXG4gKiBUT0RPKGRyZXcpOiBVbmhpZGUgdGhpc1xuICogQGhpZGRlblxuICovXG52YXIgUGVybWlzc2lvblR5cGU7XG4oZnVuY3Rpb24gKFBlcm1pc3Npb25UeXBlKSB7XG4gICAgUGVybWlzc2lvblR5cGVbXCJEZWxlZ2F0ZWRcIl0gPSBcImRlbGVnYXRlZFwiO1xuICAgIFBlcm1pc3Npb25UeXBlW1wiRGlyZWN0XCJdID0gXCJkaXJlY3RcIjtcbn0pKFBlcm1pc3Npb25UeXBlIHx8IChleHBvcnRzLlBlcm1pc3Npb25UeXBlID0gUGVybWlzc2lvblR5cGUgPSB7fSkpO1xuLyoqXG4gKiBUaGUgdHlwZSBvZiBjb250ZW50IGluIHRoaXMgYXR0cmlidXRpb24gbm9kZS5cbiAqXG4gKiBNdWx0aXBsZSBhdHRyaWJ1dGlvbiBub2RlcyBjYW4gYmUgcmVuZGVyZWQgYWxsIHRvZ2V0aGVyLCBmb3IgZXhhbXBsZSB0byBoYXZlXG4gKiBhdHRyaWJ1dGlvbiB0aGF0IGNvbnRhaW5zIGJvdGggdGV4dCBhbmQgYSBsb2dvIGltYWdlLlxuICpcbiAqIEBzZWUgW1N0cnVjdHVyaW5nIGRhdGEgd2l0aCBzY2hlbWFzIC0gRGF0YSBhdHRyaWJ1dGlvbl0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvc2NoZW1hcy8jYXR0cmlidXRpb24pXG4gKi9cbnZhciBBdHRyaWJ1dGlvbk5vZGVUeXBlO1xuKGZ1bmN0aW9uIChBdHRyaWJ1dGlvbk5vZGVUeXBlKSB7XG4gICAgLyoqXG4gICAgICogVGV4dCBhdHRyaWJ1dGlvbiBjb250ZW50LlxuICAgICAqL1xuICAgIEF0dHJpYnV0aW9uTm9kZVR5cGVbQXR0cmlidXRpb25Ob2RlVHlwZVtcIlRleHRcIl0gPSAxXSA9IFwiVGV4dFwiO1xuICAgIC8qKlxuICAgICAqIEEgaHlwZXJsaW5rIHBvaW50aW5nIHRvIHRoZSBkYXRhIHNvdXJjZS5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJMaW5rXCJdID0gMl0gPSBcIkxpbmtcIjtcbiAgICAvKipcbiAgICAgKiBBbiBpbWFnZSwgb2Z0ZW4gYSBsb2dvIG9mIHRoZSBkYXRhIHNvdXJjZS5cbiAgICAgKi9cbiAgICBBdHRyaWJ1dGlvbk5vZGVUeXBlW0F0dHJpYnV0aW9uTm9kZVR5cGVbXCJJbWFnZVwiXSA9IDNdID0gXCJJbWFnZVwiO1xufSkoQXR0cmlidXRpb25Ob2RlVHlwZSB8fCAoZXhwb3J0cy5BdHRyaWJ1dGlvbk5vZGVUeXBlID0gQXR0cmlidXRpb25Ob2RlVHlwZSA9IHt9KSk7XG4vKipcbiAqIEEgaGVscGVyIGZvciBjb25zdHJ1Y3RpbmcgYXR0cmlidXRpb24gdGV4dCwgbGlua3MsIG9yIGltYWdlcyB0aGF0IHJlbmRlciBhbG9uZyB3aXRoIGEgUGFjayB2YWx1ZS5cbiAqXG4gKiBNYW55IEFQSXMgaGF2ZSBsaWNlbnNpbmcgcmVxdWlyZW1lbnRzIHRoYXQgYXNrIGZvciBzcGVjaWZpYyBhdHRyaWJ1dGlvbiB0byBiZSBpbmNsdWRlZFxuICogd2hlbiB1c2luZyB0aGVpciBkYXRhLiBGb3IgZXhhbXBsZSwgYSBzdG9jayBwaG90byBBUEkgbWF5IHJlcXVpcmUgYXR0cmlidXRpb24gdGV4dFxuICogYW5kIGEgbG9nby5cbiAqXG4gKiBBbnkge0BsaW5rIElkZW50aXR5RGVmaW5pdGlvbn0gY2FuIGluY2x1ZGUgb25lIG9yIG1vcmUgYXR0cmlidXRpb24gbm9kZXMgdGhhdCB3aWxsIGJlXG4gKiByZW5kZXJlZCBhbnkgdGltZSBhIHZhbHVlIHdpdGggdGhhdCBpZGVudGl0eSBpcyByZW5kZXJlZCBpbiBhIGRvYy5cbiAqL1xuZnVuY3Rpb24gbWFrZUF0dHJpYnV0aW9uTm9kZShub2RlKSB7XG4gICAgcmV0dXJuIG5vZGU7XG59XG5leHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBtYWtlQXR0cmlidXRpb25Ob2RlO1xuZnVuY3Rpb24gaXNPYmplY3QodmFsKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4odmFsICYmIHZhbC50eXBlID09PSBWYWx1ZVR5cGUuT2JqZWN0KTtcbn1cbmV4cG9ydHMuaXNPYmplY3QgPSBpc09iamVjdDtcbmZ1bmN0aW9uIGlzQXJyYXkodmFsKSB7XG4gICAgcmV0dXJuIEJvb2xlYW4odmFsICYmIHZhbC50eXBlID09PSBWYWx1ZVR5cGUuQXJyYXkpO1xufVxuZXhwb3J0cy5pc0FycmF5ID0gaXNBcnJheTtcbmZ1bmN0aW9uIHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyhzY2hlbWEpIHtcbiAgICByZXR1cm4gQm9vbGVhbihzY2hlbWEgPT09IG51bGwgfHwgc2NoZW1hID09PSB2b2lkIDAgPyB2b2lkIDAgOiBzY2hlbWEuY29kYVR5cGUpICYmIFtWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3QsIFZhbHVlSGludFR5cGUuUmVmZXJlbmNlXS5pbmNsdWRlcyhzY2hlbWEuY29kYVR5cGUpO1xufVxuZXhwb3J0cy51bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnMgPSB1bndyYXBwZWRTY2hlbWFTdXBwb3J0c09wdGlvbnM7XG5mdW5jdGlvbiBtYXliZVNjaGVtYU9wdGlvbnNWYWx1ZShzY2hlbWEpIHtcbiAgICBjb25zdCB1bndyYXBwZWRTY2hlbWEgPSBtYXliZVVud3JhcEFycmF5U2NoZW1hKHNjaGVtYSk7XG4gICAgaWYgKHVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucyh1bndyYXBwZWRTY2hlbWEpKSB7XG4gICAgICAgIHJldHVybiB1bndyYXBwZWRTY2hlbWEub3B0aW9ucztcbiAgICB9XG59XG5leHBvcnRzLm1heWJlU2NoZW1hT3B0aW9uc1ZhbHVlID0gbWF5YmVTY2hlbWFPcHRpb25zVmFsdWU7XG4vKipcbiAqIFB1bGxzIG91dCB0aGUgaXRlbSB0eXBlIG9mIGFuIEFycmF5IHNjaGVtYSwgcmV0dXJuaW5nIHVuZGVmaW5lZCBpZiB0aGUgQXJyYXkgY29udGFpbnMgYW5vdGhlciBBcnJheS5cbiAqL1xuZnVuY3Rpb24gbWF5YmVVbndyYXBBcnJheVNjaGVtYSh2YWwpIHtcbiAgICBpZiAoIWlzQXJyYXkodmFsKSkge1xuICAgICAgICByZXR1cm4gdmFsO1xuICAgIH1cbiAgICBpZiAoIWlzQXJyYXkodmFsLml0ZW1zKSkge1xuICAgICAgICByZXR1cm4gdmFsLml0ZW1zO1xuICAgIH1cbn1cbmV4cG9ydHMubWF5YmVVbndyYXBBcnJheVNjaGVtYSA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWE7XG4vKipcbiAqIFV0aWxpdHkgdGhhdCBleGFtaW5lcyBhIEphdmFTY3JpcHQgdmFsdWUgYW5kIGF0dGVtcHRzIHRvIGluZmVyIGEgc2NoZW1hIGRlZmluaXRpb25cbiAqIHRoYXQgZGVzY3JpYmVzIGl0LlxuICpcbiAqIEl0IGlzIHZhc3RseSBwcmVmZXJhYmxlIHRvIGRlZmluZSBhIHNjaGVtYSBtYW51YWxseS4gQSBjbGVhciBhbmQgYWNjdXJhdGUgc2NoZW1hIGlzIG9uZSBvZiB0aGVcbiAqIGZ1bmRhbWVudGFscyBvZiBhIGdvb2QgcGFjay4gSG93ZXZlciwgZm9yIGRhdGEgdGhhdCBpcyB0cnVseSBkeW5hbWljIGZvciB3aGljaCBhIHNjaGVtYSBjYW4ndFxuICogYmUga25vd24gaW4gYWR2YW5jZSBub3IgY2FuIGEgZnVuY3Rpb24gYmUgd3JpdHRlbiB0byBnZW5lcmF0ZSBhIGR5bmFtaWMgc2NoZW1hIGZyb20gb3RoZXJcbiAqIGlucHV0cywgaXQgbWF5IGJlIHVzZWZ1bCB0byB1cyB0aGlzIGhlbHBlciB0byBzbmlmZiB0aGUgcmV0dXJuIHZhbHVlIGFuZCBnZW5lcmF0ZSBhIGJhc2ljXG4gKiBpbmZlcnJlZCBzY2hlbWEgZnJvbSBpdC5cbiAqXG4gKiBUaGlzIHV0aWxpdHkgZG9lcyBOT1QgYXR0ZW1wdCB0byBkZXRlcm1pbmUge0BsaW5rIE9iamVjdFNjaGVtYURlZmluaXRpb24uaWRQcm9wZXJ0eX0gb3JcbiAqIHtAbGluayBPYmplY3RTY2hlbWFEZWZpbml0aW9uLmRpc3BsYXlQcm9wZXJ0eX0gYXR0cmlidXRlcyBmb3JcbiAqIGFuIG9iamVjdCBzY2hlbWEsIHRob3NlIGFyZSBsZWZ0IHVuZGVmaW5lZC5cbiAqL1xuZnVuY3Rpb24gZ2VuZXJhdGVTY2hlbWEob2JqKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkob2JqKSkge1xuICAgICAgICBpZiAob2JqLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdNdXN0IGhhdmUgcmVwcmVzZW50YXRpdmUgdmFsdWUuJyk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLkFycmF5LCBpdGVtczogZ2VuZXJhdGVTY2hlbWEob2JqWzBdKSB9O1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgY29uc3QgcHJvcGVydGllcyA9IHt9O1xuICAgICAgICBpZiAob2JqID09PSBudWxsKSB7XG4gICAgICAgICAgICAvLyBEZWZhdWx0IG51bGxzIHRvIHN0cmluZyB3aGljaCBpcyB0aGUgbGVhc3QgY29tbW9uIGRlbm9taW5hdG9yLlxuICAgICAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLlN0cmluZyB9O1xuICAgICAgICB9XG4gICAgICAgIGZvciAoY29uc3Qga2V5IGluIG9iaikge1xuICAgICAgICAgICAgaWYgKG9iai5oYXNPd25Qcm9wZXJ0eShrZXkpKSB7XG4gICAgICAgICAgICAgICAgcHJvcGVydGllc1trZXldID0gZ2VuZXJhdGVTY2hlbWEob2JqW2tleV0pO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7IHR5cGU6IFZhbHVlVHlwZS5PYmplY3QsIHByb3BlcnRpZXMgfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLlN0cmluZyB9O1xuICAgIH1cbiAgICBlbHNlIGlmICh0eXBlb2Ygb2JqID09PSAnYm9vbGVhbicpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLkJvb2xlYW4gfTtcbiAgICB9XG4gICAgZWxzZSBpZiAodHlwZW9mIG9iaiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgcmV0dXJuIHsgdHlwZTogVmFsdWVUeXBlLk51bWJlciB9O1xuICAgIH1cbiAgICByZXR1cm4gKDAsIGVuc3VyZV81LmVuc3VyZVVucmVhY2hhYmxlKShvYmopO1xufVxuZXhwb3J0cy5nZW5lcmF0ZVNjaGVtYSA9IGdlbmVyYXRlU2NoZW1hO1xuLyoqXG4gKiBBIHdyYXBwZXIgZm9yIGNyZWF0aW5nIGFueSBzY2hlbWEgZGVmaW5pdGlvbi5cbiAqXG4gKiBJZiB5b3UgYXJlIGNyZWF0aW5nIGEgc2NoZW1hIGZvciBhbiBvYmplY3QgKGFzIG9wcG9zZWQgdG8gYSBzY2FsYXIgb3IgYXJyYXkpLFxuICogdXNlIHRoZSBtb3JlIHNwZWNpZmljIHtAbGluayBtYWtlT2JqZWN0U2NoZW1hfS5cbiAqXG4gKiBJdCBpcyBhbHdheXMgcmVjb21tZW5kZWQgdG8gdXNlIHdyYXBwZXIgZnVuY3Rpb25zIGZvciBjcmVhdGluZyB0b3AtbGV2ZWwgc2NoZW1hXG4gKiBvYmplY3RzIHJhdGhlciB0aGFuIHNwZWNpZnlpbmcgb2JqZWN0IGxpdGVyYWxzLiBXcmFwcGVycyB2YWxpZGF0ZSB5b3VyIHNjaGVtYXNcbiAqIGF0IGNyZWF0aW9uIHRpbWUsIHByb3ZpZGUgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsIGFuZCBjYW4gcmVkdWNlXG4gKiBib2lsZXJwbGF0ZS5cbiAqXG4gKiBBdCB0aGlzIHRpbWUsIHRoaXMgd3JhcHBlciBwcm92aWRlcyBvbmx5IGJldHRlciBUeXBlU2NyaXB0IHR5cGUgaW5mZXJlbmNlLFxuICogYnV0IGl0IG1heSBkbyB2YWxpZGF0aW9uIGluIGEgZnV0dXJlIFNESyB2ZXJzaW9uLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZVNjaGVtYSh7XG4gKiAgIHR5cGU6IGNvZGEuVmFsdWVUeXBlLkFycmF5LFxuICogICBpdGVtczoge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZ30sXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlU2NoZW1hKHNjaGVtYSkge1xuICAgIHJldHVybiBzY2hlbWE7XG59XG5leHBvcnRzLm1ha2VTY2hlbWEgPSBtYWtlU2NoZW1hO1xuLyoqXG4gKiBBIHdyYXBwZXIgZm9yIGNyZWF0aW5nIGEgc2NoZW1hIGRlZmluaXRpb24gZm9yIGFuIG9iamVjdCB2YWx1ZS5cbiAqXG4gKiBJdCBpcyBhbHdheXMgcmVjb21tZW5kZWQgdG8gdXNlIHdyYXBwZXIgZnVuY3Rpb25zIGZvciBjcmVhdGluZyB0b3AtbGV2ZWwgc2NoZW1hXG4gKiBvYmplY3RzIHJhdGhlciB0aGFuIHNwZWNpZnlpbmcgb2JqZWN0IGxpdGVyYWxzLiBXcmFwcGVycyB2YWxpZGF0ZSB5b3VyIHNjaGVtYXNcbiAqIGF0IGNyZWF0aW9uIHRpbWUsIHByb3ZpZGUgYmV0dGVyIFR5cGVTY3JpcHQgdHlwZSBpbmZlcmVuY2UsIGFuZCBjYW4gcmVkdWNlXG4gKiBib2lsZXJwbGF0ZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VPYmplY3RTY2hlbWEoe1xuICogICBpZDogXCJlbWFpbFwiLFxuICogICBwcmltYXJ5OiBcIm5hbWVcIixcbiAqICAgcHJvcGVydGllczoge1xuICogICAgIGVtYWlsOiB7dHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLCByZXF1aXJlZDogdHJ1ZX0sXG4gKiAgICAgbmFtZToge3R5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZywgcmVxdWlyZWQ6IHRydWV9LFxuICogICB9LFxuICogfSk7XG4gKiBgYGBcbiAqL1xuZnVuY3Rpb24gbWFrZU9iamVjdFNjaGVtYShzY2hlbWFEZWYpIHtcbiAgICBjb25zdCBzY2hlbWEgPSB7IC4uLnNjaGVtYURlZiwgdHlwZTogVmFsdWVUeXBlLk9iamVjdCB9O1xuICAgIC8vIEluIGNhc2UgYSBzaW5nbGUgc2NoZW1hIG9iamVjdCB3YXMgdXNlZCBmb3IgbXVsdGlwbGUgcHJvcGVydGllcywgbWFrZSBjb3BpZXMgZm9yIGVhY2ggb2YgdGhlbS5cbiAgICBmb3IgKGNvbnN0IGtleSBvZiBPYmplY3Qua2V5cyhzY2hlbWEucHJvcGVydGllcykpIHtcbiAgICAgICAgLy8gJ3R5cGUnIHdhcyBqdXN0IGNyZWF0ZWQgZnJvbSBzY3JhdGNoIGFib3ZlXG4gICAgICAgIGlmIChrZXkgIT09ICd0eXBlJykge1xuICAgICAgICAgICAgLy8gVHlwZXNjcmlwdCBkb2Vzbid0IGxpa2UgdGhlIHJhdyBzY2hlbWEucHJvcGVydGllc1trZXldIChvbiB0aGUgbGVmdCBvbmx5IHRob3VnaC4uLilcbiAgICAgICAgICAgIGNvbnN0IHR5cGVkS2V5ID0ga2V5O1xuICAgICAgICAgICAgY29uc3Qgc2NoZW1hRm9yT3B0aW9ucyA9IG1heWJlVW53cmFwQXJyYXlTY2hlbWEoc2NoZW1hLnByb3BlcnRpZXNba2V5XSk7XG4gICAgICAgICAgICBjb25zdCBvcHRpb25zVmFsdWUgPSBzY2hlbWFGb3JPcHRpb25zID09PSBudWxsIHx8IHNjaGVtYUZvck9wdGlvbnMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHNjaGVtYUZvck9wdGlvbnMub3B0aW9ucztcbiAgICAgICAgICAgIGNvbnN0IG9wdGlvbnNGdW5jdGlvbiA9IHR5cGVvZiBvcHRpb25zVmFsdWUgPT09ICdmdW5jdGlvbicgPyBvcHRpb25zVmFsdWUgOiB1bmRlZmluZWQ7XG4gICAgICAgICAgICBzY2hlbWEucHJvcGVydGllc1t0eXBlZEtleV0gPSAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKHNjaGVtYS5wcm9wZXJ0aWVzW2tleV0pO1xuICAgICAgICAgICAgLy8gT3B0aW9ucyBnZXRzIG1hbnVhbGx5IGNvcGllZCBvdmVyIGJlY2F1c2UgaXQgbWF5IGJlIGEgZnVuY3Rpb24sIHdoaWNoIGRlZXBDb3B5IHdvdWxkbid0XG4gICAgICAgICAgICAvLyBzdXBwb3J0LlxuICAgICAgICAgICAgaWYgKG9wdGlvbnNGdW5jdGlvbikge1xuICAgICAgICAgICAgICAgIGNvbnN0IHNjaGVtYUNvcHlGb3JPcHRpb25zID0gbWF5YmVVbndyYXBBcnJheVNjaGVtYShzY2hlbWEucHJvcGVydGllc1t0eXBlZEtleV0pO1xuICAgICAgICAgICAgICAgICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHNjaGVtYUNvcHlGb3JPcHRpb25zLCAnZGVlcENvcHkoKSBicm9rZSBtYXliZVVud3JhcEFycmF5U2NoZW1hPy4uLicpO1xuICAgICAgICAgICAgICAgIHNjaGVtYUNvcHlGb3JPcHRpb25zLm9wdGlvbnMgPSBvcHRpb25zRnVuY3Rpb247XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG4gICAgdmFsaWRhdGVPYmplY3RTY2hlbWEoc2NoZW1hKTtcbiAgICByZXR1cm4gc2NoZW1hO1xufVxuZXhwb3J0cy5tYWtlT2JqZWN0U2NoZW1hID0gbWFrZU9iamVjdFNjaGVtYTtcbmZ1bmN0aW9uIHZhbGlkYXRlT2JqZWN0U2NoZW1hKHNjaGVtYSkge1xuICAgIC8vIFRPRE8oam9uYXRoYW4pOiBUaGVzZSBzaG91bGQgYWxsIG1vdmUgdG8gdXBsb2FkX3ZhbGlkYXRpb24gY2hlY2tzLCBzaW5jZSB0aGVzZSBhcmVuJ3QgZ2V0dGluZ1xuICAgIC8vIGVuZm9yY2VkIG9uIHVwbG9hZCBhbmQgYSBoYWNrZWQgQ0xJIGNvdWxkIGp1c3QgYnlwYXNzIHRoZXNlLlxuICAgIC8vIFRoZXNlIGFyZW4ndCBwYXJ0aWN1bGFybHkgaW1wb3J0YW50IGNoZWNrcywgdGhleSdyZSBtb3JlIGp1c3QgYWlkcyBmb3IgdGhlIG1ha2VyXG4gICAgLy8gc28gdGhhdCB0aGVpciByZWZlcmVuY2UgYW5kIHBlb3BsZSB2YWx1ZXMgd29uJ3QgYmUgYnJva2VuIGF0IHJ1bnRpbWUuXG4gICAgaWYgKHNjaGVtYS5jb2RhVHlwZSA9PT0gVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UpIHtcbiAgICAgICAgY29uc3QgeyBpZCwgaWRlbnRpdHksIHByaW1hcnkgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkLCAnaWRQcm9wZXJ0eScsIHNjaGVtYS5jb2RhVHlwZSk7XG4gICAgICAgIGNoZWNrUmVxdWlyZWRGaWVsZEluT2JqZWN0U2NoZW1hKGlkZW50aXR5LCAnaWRlbnRpdHknLCBzY2hlbWEuY29kYVR5cGUpO1xuICAgICAgICBjaGVja1JlcXVpcmVkRmllbGRJbk9iamVjdFNjaGVtYShwcmltYXJ5LCAnZGlzcGxheVByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpLCBzY2hlbWEsICdpZFByb3BlcnR5Jyk7XG4gICAgICAgIGNoZWNrU2NoZW1hUHJvcGVydHlJc1JlcXVpcmVkKCgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHByaW1hcnkpLCBzY2hlbWEsICdkaXNwbGF5UHJvcGVydHknKTtcbiAgICB9XG4gICAgaWYgKHNjaGVtYS5jb2RhVHlwZSA9PT0gVmFsdWVIaW50VHlwZS5QZXJzb24pIHtcbiAgICAgICAgY29uc3QgeyBpZCB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICAgICAgY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoaWQsICdpZFByb3BlcnR5Jywgc2NoZW1hLmNvZGFUeXBlKTtcbiAgICAgICAgY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpLCBzY2hlbWEsICdpZFByb3BlcnR5Jyk7XG4gICAgfVxuICAgIGZvciAoY29uc3QgW19wcm9wZXJ0eUtleSwgcHJvcGVydHlTY2hlbWFdIG9mIE9iamVjdC5lbnRyaWVzKHNjaGVtYS5wcm9wZXJ0aWVzKSkge1xuICAgICAgICBpZiAocHJvcGVydHlTY2hlbWEudHlwZSA9PT0gVmFsdWVUeXBlLk9iamVjdCkge1xuICAgICAgICAgICAgdmFsaWRhdGVPYmplY3RTY2hlbWEocHJvcGVydHlTY2hlbWEpO1xuICAgICAgICB9XG4gICAgfVxufVxuZnVuY3Rpb24gY2hlY2tSZXF1aXJlZEZpZWxkSW5PYmplY3RTY2hlbWEoZmllbGQsIGZpZWxkTmFtZSwgY29kYVR5cGUpIHtcbiAgICAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShmaWVsZCwgYE9iamVjdHMgd2l0aCBjb2RhVHlwZSBcIiR7Y29kYVR5cGV9XCIgcmVxdWlyZSBhIFwiJHtmaWVsZE5hbWV9XCIgcHJvcGVydHkgaW4gdGhlIHNjaGVtYSBkZWZpbml0aW9uLmApO1xufVxuZnVuY3Rpb24gY2hlY2tTY2hlbWFQcm9wZXJ0eUlzUmVxdWlyZWQoZmllbGQsIHNjaGVtYSwgcmVmZXJlbmNlZEJ5UHJvcGVydHlOYW1lKSB7XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzLCBjb2RhVHlwZSB9ID0gc2NoZW1hO1xuICAgICgwLCBlbnN1cmVfMS5hc3NlcnRDb25kaXRpb24pKHByb3BlcnRpZXNbZmllbGRdLCBgJHtyZWZlcmVuY2VkQnlQcm9wZXJ0eU5hbWV9IHNldCB0byB1bmRlZmluZWQgZmllbGQgXCIke2ZpZWxkfVwiYCk7XG4gICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikocHJvcGVydGllc1tmaWVsZF0ucmVxdWlyZWQsIGBGaWVsZCBcIiR7ZmllbGR9XCIgbXVzdCBiZSBtYXJrZWQgYXMgcmVxdWlyZWQgaW4gc2NoZW1hIHdpdGggY29kYVR5cGUgXCIke2NvZGFUeXBlfVwiLmApO1xufVxuLyoqXG4gKiBOb3JtYWxpemVzIGEgc2NoZW1hIGtleSBpbnRvIFBhc2NhbENhc2UuXG4gKi9cbmZ1bmN0aW9uIG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpIHtcbiAgICAvLyBDb2xvbnMgY2F1c2UgcHJvYmxlbXMgaW4gb3VyIGZvcm11bGEgaGFuZGxpbmcuXG4gICAgcmV0dXJuICgwLCBwYXNjYWxjYXNlXzEuZGVmYXVsdCkoa2V5KS5yZXBsYWNlKC86L2csICdfJyk7XG59XG5leHBvcnRzLm5vcm1hbGl6ZVNjaGVtYUtleSA9IG5vcm1hbGl6ZVNjaGVtYUtleTtcbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBwcm9wZXJ0eSBrZXkgcGF0aC4gVGhpcyBpbnRlcnByZXRzIFwiLlwicyBhcyBhY2Nlc3Npbmcgb2JqZWN0IHByb3BlcnRpZXNcbiAqIGFuZCBcIltdXCIgYXMgYWNjZXNzaW5nIGFycmF5IGl0ZW1zLiBVc2VzIG5vcm1hbGl6ZVNjaGVtYUtleSB0byBub3JtYWxpemUgZWFjaCBwYXJ0IGluLWJldHdlZW4uXG4gKlxuICogVGhpcyBpcyB1c2VkIGZvciBvYmplY3Qgc2NoZW1hIHByb3BlcnRpZXMgdGhhdCBzdXBwb3J0IHBhdGggcHJvamVjdGlvbi5cbiAqL1xuZnVuY3Rpb24gbm9ybWFsaXplU2NoZW1hS2V5UGF0aChrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgLy8gVHJ5IGFuIGV4YWN0IG1hdGNoIG9uIHRoZSBwcm9wZXJ0aWVzIGZpcnN0LlxuICAgIGlmIChub3JtYWxpemVkUHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShub3JtYWxpemVTY2hlbWFLZXkoa2V5KSkpIHtcbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpO1xuICAgIH1cbiAgICAvLyBUcnkgc3BsaXR0aW5nIGJ5IC4gdG8gaGFuZGxlIGpzb24gcGF0aHMuXG4gICAgcmV0dXJuIGtleVxuICAgICAgICAuc3BsaXQoJy4nKVxuICAgICAgICAubWFwKHZhbCA9PiB7XG4gICAgICAgIGxldCBwYXJ0VG9Ob3JtYWxpemUgPSB2YWw7XG4gICAgICAgIGxldCBwYXJ0VG9JZ25vcmVOb3JtYWxpemF0aW9uID0gJyc7XG4gICAgICAgIC8vIEhhbmRsZXMgYXJyYXkgcGF0aGluZy5cbiAgICAgICAgaWYgKHZhbC5pbmNsdWRlcygnWycpKSB7XG4gICAgICAgICAgICBwYXJ0VG9Ob3JtYWxpemUgPSB2YWwuc3Vic3RyaW5nKDAsIHZhbC5pbmRleE9mKCdbJykpO1xuICAgICAgICAgICAgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbiA9IHZhbC5zdWJzdHJpbmcodmFsLmluZGV4T2YoJ1snKSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZVNjaGVtYUtleShwYXJ0VG9Ob3JtYWxpemUpICsgcGFydFRvSWdub3JlTm9ybWFsaXphdGlvbjtcbiAgICB9KVxuICAgICAgICAuam9pbignLicpO1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWFLZXlQYXRoID0gbm9ybWFsaXplU2NoZW1hS2V5UGF0aDtcbi8qKlxuICogTm9ybWFsaXplcyBhIHNjaGVtYSBQcm9wZXJ0eUlkZW50aWZpZXIgYnkgY29udmVydGluZyBpdCB0byBQYXNjYWxDYXNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoa2V5LCBub3JtYWxpemVkUHJvcGVydGllcykge1xuICAgIGlmICh0eXBlb2Yga2V5ID09PSAnc3RyaW5nJykge1xuICAgICAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hS2V5UGF0aChrZXksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKTtcbiAgICB9XG4gICAgY29uc3QgeyBsYWJlbCwgcHJvcGVydHk6IHZhbHVlLCBwbGFjZWhvbGRlciwgLi4ucmVzdCB9ID0ga2V5O1xuICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICByZXR1cm4ge1xuICAgICAgICBwcm9wZXJ0eTogbm9ybWFsaXplU2NoZW1hS2V5UGF0aCh2YWx1ZSwgbm9ybWFsaXplZFByb3BlcnRpZXMpLFxuICAgICAgICBsYWJlbCxcbiAgICAgICAgcGxhY2Vob2xkZXIsXG4gICAgfTtcbn1cbmZ1bmN0aW9uIG5vcm1hbGl6ZUluZGV4UHJvcGVydHkodmFsdWUsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgaWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ29iamVjdCcgJiYgJ3N0cmF0ZWd5JyBpbiB2YWx1ZSkge1xuICAgICAgICBjb25zdCB7IHByb3BlcnR5LCBzdHJhdGVneSwgLi4ucmVzdCB9ID0gdmFsdWU7XG4gICAgICAgICgwLCBlbnN1cmVfMy5lbnN1cmVOZXZlcikoKTtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHByb3BlcnR5OiBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIocHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSxcbiAgICAgICAgICAgIHN0cmF0ZWd5LFxuICAgICAgICB9O1xuICAgIH1cbiAgICByZXR1cm4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHZhbHVlLCBub3JtYWxpemVkUHJvcGVydGllcyk7XG59XG5mdW5jdGlvbiBub3JtYWxpemVJbmRleERlZmluaXRpb24oaW5kZXgsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSB7XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzLCBjb250ZXh0UHJvcGVydGllcywgcG9wdWxhcml0eVJhbmtQcm9wZXJ0eSwgLi4ucmVzdCB9ID0gaW5kZXg7XG4gICAgKDAsIGVuc3VyZV8zLmVuc3VyZU5ldmVyKSgpO1xuICAgIHJldHVybiB7XG4gICAgICAgIHByb3BlcnRpZXM6IHByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplSW5kZXhQcm9wZXJ0eShwcm9wLCBub3JtYWxpemVkUHJvcGVydGllcykpLFxuICAgICAgICBjb250ZXh0UHJvcGVydGllczogY29udGV4dFByb3BlcnRpZXNcbiAgICAgICAgICAgID8gY29udGV4dFByb3BlcnRpZXMubWFwKHByb3AgPT4gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHByb3AsIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKSlcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICBwb3B1bGFyaXR5UmFua1Byb3BlcnR5OiBwb3B1bGFyaXR5UmFua1Byb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihwb3B1bGFyaXR5UmFua1Byb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcylcbiAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgIH07XG59XG4vKipcbiAqIEF0dGVtcHRzIHRvIHRyYW5zZm9ybSBhIHByb3BlcnR5IHZhbHVlICh3aGljaCBtYXkgYmUgYSBqc29uLXBhdGggc3RyaW5nIG9yIGEgbm9ybWFsIG9iamVjdCBzY2hlbWEgcHJvcGVydHkpIGludG9cbiAqIGEgcGF0aCB0byBhY2Nlc3MgdGhlIHJlbGV2YW50IHNjaGVtYS4gU3BlY2lmaWNhbGx5IHRoaXMgaGFuZGxlcyB0aGUgY2FzZSBvZlxuICogICAxKSBvYmplY3Qgc2NoZW1hcyB3aGljaCBoYXZlIGFuIGludGVybWVkaWF0ZSBgcHJvcGVydGllc2Agb2JqZWN0IGFuZFxuICogICAyKSBhcnJheSBzY2hlbWFzIHdoaWNoIGhhdmUgYW4gaW50ZXJtZWRpYXRlIGBpdGVtc2Agb2JqZWN0IHRvIHRyYXZlcnNlLlxuICovXG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eVZhbHVlUGF0aEludG9TY2hlbWFQYXRoKHByb3BlcnR5VmFsdWUpIHtcbiAgICBjb25zdCBub3JtYWxpemVkVmFsdWUgPSBwcm9wZXJ0eVZhbHVlXG4gICAgICAgIC5zcGxpdCgnLicpXG4gICAgICAgIC5tYXAodmFsID0+IHtcbiAgICAgICAgcmV0dXJuIHZhbC5yZXBsYWNlKC9cXFsoLio/KVxcXS8sICcuaXRlbXMnKTtcbiAgICB9KVxuICAgICAgICAuam9pbignLnByb3BlcnRpZXMuJyk7XG4gICAgcmV0dXJuIG5vcm1hbGl6ZWRWYWx1ZTtcbn1cbmV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlWYWx1ZVBhdGhJbnRvU2NoZW1hUGF0aCA9IG5vcm1hbGl6ZVByb3BlcnR5VmFsdWVQYXRoSW50b1NjaGVtYVBhdGg7XG5mdW5jdGlvbiBub3JtYWxpemVTY2hlbWEoc2NoZW1hKSB7XG4gICAgaWYgKGlzQXJyYXkoc2NoZW1hKSkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgLi4uc2NoZW1hLFxuICAgICAgICAgICAgdHlwZTogVmFsdWVUeXBlLkFycmF5LFxuICAgICAgICAgICAgaXRlbXM6IG5vcm1hbGl6ZVNjaGVtYShzY2hlbWEuaXRlbXMpLFxuICAgICAgICB9O1xuICAgIH1cbiAgICBlbHNlIGlmIChpc09iamVjdChzY2hlbWEpKSB7XG4gICAgICAgIC8vIFRoZSBgYXMgVGAgaGVyZSBzZWVtcyBsaWtlIGEgdHlwZXNjcmlwdCBidWcuLi4gc2hvdWxkbid0IHRoZSBhYm92ZSB0eXBlZ3VhcmQgYmVcbiAgICAgICAgLy8gc3VmZmljaWVudCB0byBkZWZpbmUgVCA9PT0gR2VuZXJpY09iamVjdFNjaGVtYT9cbiAgICAgICAgcmV0dXJuIG5vcm1hbGl6ZU9iamVjdFNjaGVtYShzY2hlbWEpO1xuICAgIH1cbiAgICAvLyBXZSBhbHdheXMgbWFrZSBhIGNvcHkgb2YgdGhlIGlucHV0IHNjaGVtYSBzbyB3ZSBuZXZlciBhY2NpZGVudGFsbHkgbXV0YXRlIGl0LlxuICAgIHJldHVybiB7IC4uLnNjaGVtYSB9O1xufVxuZXhwb3J0cy5ub3JtYWxpemVTY2hlbWEgPSBub3JtYWxpemVTY2hlbWE7XG5mdW5jdGlvbiBub3JtYWxpemVPYmplY3RTY2hlbWEoc2NoZW1hKSB7XG4gICAgY29uc3Qgbm9ybWFsaXplZFByb3BlcnRpZXMgPSB7fTtcbiAgICBjb25zdCB7IGF0dHJpYnV0aW9uLCBvcHRpb25zLCByZXF1aXJlRm9yVXBkYXRlcywgY29kYVR5cGUsIGRlc2NyaXB0aW9uLCBkaXNwbGF5UHJvcGVydHksIGZlYXR1cmVkLCBmZWF0dXJlZFByb3BlcnRpZXMsIGlkLCBpZGVudGl0eSwgaWRQcm9wZXJ0eSwgcGFyZW50SWRQcm9wZXJ0eSwgaW1hZ2VQcm9wZXJ0eSwgaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzLCBsaW5rUHJvcGVydHksIHByaW1hcnksIHByb3BlcnRpZXMsIHNuaXBwZXRQcm9wZXJ0eSwgc3VidGl0bGVQcm9wZXJ0aWVzLCB0aXRsZVByb3BlcnR5LCB0eXBlLCBcbiAgICAvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25hbWluZy1jb252ZW50aW9uXG4gICAgX19wYWNrSWQsIGNyZWF0ZWRBdFByb3BlcnR5LCBjcmVhdGVkQnlQcm9wZXJ0eSwgbW9kaWZpZWRBdFByb3BlcnR5LCBtb2RpZmllZEJ5UHJvcGVydHksIHVzZXJFbWFpbFByb3BlcnR5LCB1c2VySWRQcm9wZXJ0eSwgZ3JvdXBJZFByb3BlcnR5LCBtZW1iZXJHcm91cElkUHJvcGVydHksIGJvZHlUZXh0UHJvcGVydHksIHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIGluZGV4LCAuLi5yZXN0IH0gPSBzY2hlbWE7XG4gICAgLy8gSGF2ZSBUUyBlbnN1cmUgd2UgZG9uJ3QgZm9yZ2V0IGFib3V0IG5ldyBmaWVsZHMgaW4gdGhpcyBmdW5jdGlvbi5cbiAgICAoMCwgZW5zdXJlXzMuZW5zdXJlTmV2ZXIpKCk7XG4gICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMocHJvcGVydGllcykpIHtcbiAgICAgICAgY29uc3Qgbm9ybWFsaXplZEtleSA9IG5vcm1hbGl6ZVNjaGVtYUtleShrZXkpO1xuICAgICAgICBjb25zdCBwcm9wZXJ0eSA9IHByb3BlcnRpZXNba2V5XTtcbiAgICAgICAgY29uc3QgeyBkaXNwbGF5TmFtZSwgZml4ZWRJZCwgZnJvbUtleSwgbXV0YWJsZSwgb3JpZ2luYWxLZXksIHJlcXVpcmVkIH0gPSBwcm9wZXJ0eTtcbiAgICAgICAgaWYgKG9yaWdpbmFsS2V5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoJ09yaWdpbmFsIGtleSBpcyBvbmx5IGZvciBpbnRlcm5hbCB1c2UuJyk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3Qgbm9ybWFsaXplZFByb3BlcnR5QXR0cnMgPSB7XG4gICAgICAgICAgICBkaXNwbGF5TmFtZSxcbiAgICAgICAgICAgIGZpeGVkSWQsXG4gICAgICAgICAgICBmcm9tS2V5OiBmcm9tS2V5IHx8IChub3JtYWxpemVkS2V5ICE9PSBrZXkgPyBrZXkgOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgbXV0YWJsZSxcbiAgICAgICAgICAgIG9yaWdpbmFsS2V5OiBrZXksXG4gICAgICAgICAgICByZXF1aXJlZCxcbiAgICAgICAgfTtcbiAgICAgICAgbm9ybWFsaXplZFByb3BlcnRpZXNbbm9ybWFsaXplZEtleV0gPSBPYmplY3QuYXNzaWduKG5vcm1hbGl6ZVNjaGVtYShwcm9wZXJ0eSksIG5vcm1hbGl6ZWRQcm9wZXJ0eUF0dHJzKTtcbiAgICB9XG4gICAgcmV0dXJuIHtcbiAgICAgICAgYXR0cmlidXRpb24sXG4gICAgICAgIG9wdGlvbnMsXG4gICAgICAgIHJlcXVpcmVGb3JVcGRhdGVzLFxuICAgICAgICBjb2RhVHlwZSxcbiAgICAgICAgZGVzY3JpcHRpb24sXG4gICAgICAgIGRpc3BsYXlQcm9wZXJ0eTogZGlzcGxheVByb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hS2V5KGRpc3BsYXlQcm9wZXJ0eSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGZlYXR1cmVkOiBmZWF0dXJlZCA/IGZlYXR1cmVkLm1hcChub3JtYWxpemVTY2hlbWFLZXkpIDogdW5kZWZpbmVkLFxuICAgICAgICBmZWF0dXJlZFByb3BlcnRpZXM6IGZlYXR1cmVkUHJvcGVydGllcyA/IGZlYXR1cmVkUHJvcGVydGllcy5tYXAobm9ybWFsaXplU2NoZW1hS2V5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaWQ6IGlkID8gbm9ybWFsaXplU2NoZW1hS2V5KGlkKSA6IHVuZGVmaW5lZCxcbiAgICAgICAgaWRlbnRpdHksXG4gICAgICAgIGlkUHJvcGVydHk6IGlkUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFLZXkoaWRQcm9wZXJ0eSkgOiB1bmRlZmluZWQsXG4gICAgICAgIHBhcmVudElkUHJvcGVydHk6IHBhcmVudElkUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFLZXkocGFyZW50SWRQcm9wZXJ0eSkgOiB1bmRlZmluZWQsXG4gICAgICAgIGltYWdlUHJvcGVydHk6IGltYWdlUHJvcGVydHkgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoaW1hZ2VQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICBpbmNsdWRlVW5rbm93blByb3BlcnRpZXMsXG4gICAgICAgIGxpbmtQcm9wZXJ0eTogbGlua1Byb3BlcnR5ID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGxpbmtQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICBwcmltYXJ5OiBwcmltYXJ5ID8gbm9ybWFsaXplU2NoZW1hS2V5KHByaW1hcnkpIDogdW5kZWZpbmVkLFxuICAgICAgICBwcm9wZXJ0aWVzOiBub3JtYWxpemVkUHJvcGVydGllcyxcbiAgICAgICAgc25pcHBldFByb3BlcnR5OiBzbmlwcGV0UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHNuaXBwZXRQcm9wZXJ0eSwgbm9ybWFsaXplZFByb3BlcnRpZXMpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgc3VidGl0bGVQcm9wZXJ0aWVzOiBzdWJ0aXRsZVByb3BlcnRpZXNcbiAgICAgICAgICAgID8gc3VidGl0bGVQcm9wZXJ0aWVzLm1hcChzdWJQcm9wID0+IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihzdWJQcm9wLCBub3JtYWxpemVkUHJvcGVydGllcykpXG4gICAgICAgICAgICA6IHVuZGVmaW5lZCxcbiAgICAgICAgdGl0bGVQcm9wZXJ0eTogdGl0bGVQcm9wZXJ0eSA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcih0aXRsZVByb3BlcnR5LCBub3JtYWxpemVkUHJvcGVydGllcykgOiB1bmRlZmluZWQsXG4gICAgICAgIGNyZWF0ZWRBdFByb3BlcnR5OiBjcmVhdGVkQXRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoY3JlYXRlZEF0UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGNyZWF0ZWRCeVByb3BlcnR5OiBjcmVhdGVkQnlQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIoY3JlYXRlZEJ5UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIG1vZGlmaWVkQXRQcm9wZXJ0eTogbW9kaWZpZWRBdFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihtb2RpZmllZEF0UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIG1vZGlmaWVkQnlQcm9wZXJ0eTogbW9kaWZpZWRCeVByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihtb2RpZmllZEJ5UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHVzZXJFbWFpbFByb3BlcnR5OiB1c2VyRW1haWxQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodXNlckVtYWlsUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHVzZXJJZFByb3BlcnR5OiB1c2VySWRQcm9wZXJ0eVxuICAgICAgICAgICAgPyBub3JtYWxpemVTY2hlbWFQcm9wZXJ0eUlkZW50aWZpZXIodXNlcklkUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGdyb3VwSWRQcm9wZXJ0eTogZ3JvdXBJZFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihncm91cElkUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIG1lbWJlckdyb3VwSWRQcm9wZXJ0eTogbWVtYmVyR3JvdXBJZFByb3BlcnR5XG4gICAgICAgICAgICA/IG5vcm1hbGl6ZVNjaGVtYVByb3BlcnR5SWRlbnRpZmllcihtZW1iZXJHcm91cElkUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGJvZHlUZXh0UHJvcGVydHk6IGJvZHlUZXh0UHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKGJvZHlUZXh0UHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIHBvcHVsYXJpdHlSYW5rUHJvcGVydHk6IHBvcHVsYXJpdHlSYW5rUHJvcGVydHlcbiAgICAgICAgICAgID8gbm9ybWFsaXplU2NoZW1hUHJvcGVydHlJZGVudGlmaWVyKHBvcHVsYXJpdHlSYW5rUHJvcGVydHksIG5vcm1hbGl6ZWRQcm9wZXJ0aWVzKVxuICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgIGluZGV4OiBpbmRleCA/IG5vcm1hbGl6ZUluZGV4RGVmaW5pdGlvbihpbmRleCwgbm9ybWFsaXplZFByb3BlcnRpZXMpIDogdW5kZWZpbmVkLFxuICAgICAgICB0eXBlOiBWYWx1ZVR5cGUuT2JqZWN0LFxuICAgIH07XG59XG5leHBvcnRzLm5vcm1hbGl6ZU9iamVjdFNjaGVtYSA9IG5vcm1hbGl6ZU9iamVjdFNjaGVtYTtcbi8qKlxuICogQ29udmVuaWVuY2UgZm9yIGNyZWF0aW5nIGEgcmVmZXJlbmNlIG9iamVjdCBzY2hlbWEgZnJvbSBhbiBleGlzdGluZyBzY2hlbWEgZm9yIHRoZVxuICogb2JqZWN0LiBDb3BpZXMgb3ZlciB0aGUgaWRlbnRpdHksIGlkUHJvcGVydHksIGFuZCBkaXNwbGF5UHJvcGVydHkgZnJvbSB0aGUgc2NoZW1hLFxuICogYW5kIHRoZSBzdWJzZXQgb2YgcHJvcGVydGllcyBpbmRpY2F0ZWQgYnkgdGhlIGlkUHJvcGVydHkgYW5kIGRpc3BsYXlQcm9wZXJ0eS5cbiAqIEEgcmVmZXJlbmNlIHNjaGVtYSBjYW4gYWx3YXlzIGJlIGRlZmluZWQgZGlyZWN0bHksIGJ1dCBpZiB5b3UgYWxyZWFkeSBoYXZlIGFuIG9iamVjdFxuICogc2NoZW1hIGl0IHByb3ZpZGVzIGJldHRlciBjb2RlIHJldXNlIHRvIGRlcml2ZSBhIHJlZmVyZW5jZSBzY2hlbWEgaW5zdGVhZC5cbiAqL1xuZnVuY3Rpb24gbWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEoc2NoZW1hLCBpZGVudGl0eU5hbWUpIHtcbiAgICBjb25zdCB7IHR5cGUsIGlkLCBwcmltYXJ5LCBpZGVudGl0eSwgcHJvcGVydGllcywgb3B0aW9ucywgcmVxdWlyZUZvclVwZGF0ZXMgfSA9ICgwLCBtaWdyYXRpb25fMS5vYmplY3RTY2hlbWFIZWxwZXIpKHNjaGVtYSk7XG4gICAgY29uc3QgeyBtdXRhYmxlIH0gPSBzY2hlbWE7XG4gICAgKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWRlbnRpdHkgfHwgaWRlbnRpdHlOYW1lLCAnU291cmNlIHNjaGVtYSBtdXN0IGhhdmUgYW4gaWRlbnRpdHkgZmllbGQsIG9yIHlvdSBtdXN0IHByb3ZpZGUgYW4gaWRlbnRpdHkgbmFtZSBmb3IgdGhlIHJlZmVyZW5jZS4nKTtcbiAgICBjb25zdCB2YWxpZElkID0gKDAsIGVuc3VyZV8yLmVuc3VyZUV4aXN0cykoaWQpO1xuICAgIGNvbnN0IHJlZmVyZW5jZVByb3BlcnRpZXMgPSB7IFt2YWxpZElkXTogcHJvcGVydGllc1t2YWxpZElkXSB9O1xuICAgIGlmIChwcmltYXJ5ICYmIHByaW1hcnkgIT09IGlkKSB7XG4gICAgICAgICgwLCBlbnN1cmVfMi5lbnN1cmVFeGlzdHMpKHByb3BlcnRpZXNbcHJpbWFyeV0sIGBEaXNwbGF5IHByb3BlcnR5IFwiJHtwcmltYXJ5fVwiIG11c3QgcmVmZXIgdG8gYSB2YWxpZCBwcm9wZXJ0eSBzY2hlbWEuYCk7XG4gICAgICAgIHJlZmVyZW5jZVByb3BlcnRpZXNbcHJpbWFyeV0gPSBwcm9wZXJ0aWVzW3ByaW1hcnldO1xuICAgIH1cbiAgICBjb25zdCByZWZlcmVuY2VTY2hlbWEgPSB7XG4gICAgICAgIGNvZGFUeXBlOiBWYWx1ZUhpbnRUeXBlLlJlZmVyZW5jZSxcbiAgICAgICAgZGlzcGxheVByb3BlcnR5OiBwcmltYXJ5LFxuICAgICAgICBpZGVudGl0eTogaWRlbnRpdHkgfHwgeyBuYW1lOiAoMCwgZW5zdXJlXzIuZW5zdXJlRXhpc3RzKShpZGVudGl0eU5hbWUpIH0sXG4gICAgICAgIGlkUHJvcGVydHk6IGlkLFxuICAgICAgICBtdXRhYmxlLFxuICAgICAgICBvcHRpb25zLFxuICAgICAgICBwcm9wZXJ0aWVzOiByZWZlcmVuY2VQcm9wZXJ0aWVzLFxuICAgICAgICB0eXBlLFxuICAgICAgICByZXF1aXJlRm9yVXBkYXRlcyxcbiAgICB9O1xuICAgIHJldHVybiBtYWtlT2JqZWN0U2NoZW1hKHJlZmVyZW5jZVNjaGVtYSk7XG59XG5leHBvcnRzLm1ha2VSZWZlcmVuY2VTY2hlbWFGcm9tT2JqZWN0U2NoZW1hID0gbWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWE7XG4vKipcbiAqIENvbnZlbmllbmNlIGZvciBkZWZpbmluZyB0aGUgcmVzdWx0IHNjaGVtYSBmb3IgYW4gYWN0aW9uLiBUaGUgaWRlbnRpdHkgZW5hYmxlcyBDb2RhIHRvXG4gKiB1cGRhdGUgdGhlIGNvcnJlc3BvbmRpbmcgc3luYyB0YWJsZSByb3csIGlmIGl0IGV4aXN0cy5cbiAqIFlvdSBjb3VsZCBhZGQgdGhlIGlkZW50aXR5IGRpcmVjdGx5LCBidXQgdGhhdCB3b3VsZCBtYWtlIHRoZSBzY2hlbWEgbGVzcyByZS11c2FibGUuXG4gKi9cbmZ1bmN0aW9uIHdpdGhJZGVudGl0eShzY2hlbWEsIGlkZW50aXR5TmFtZSkge1xuICAgIHJldHVybiBtYWtlT2JqZWN0U2NoZW1hKHtcbiAgICAgICAgLi4uKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShzY2hlbWEpLFxuICAgICAgICBpZGVudGl0eTogeyBuYW1lOiAoMCwgZW5zdXJlXzQuZW5zdXJlTm9uRW1wdHlTdHJpbmcpKGlkZW50aXR5TmFtZSkgfSxcbiAgICB9KTtcbn1cbmV4cG9ydHMud2l0aElkZW50aXR5ID0gd2l0aElkZW50aXR5O1xuLyoqXG4gKiBJZiBzb21lb25lIHRyaWVzIHRvIHB1dCBhIGpzIGZ1bmN0aW9uIGludG8gYSBnZXRTY2hlbWEgcmVzdWx0IGluIGEgZHluYW1pYyBzY2hlbWEsIGl0J3Mgbm90IGdvaW5nIHRvIHdvcmsuXG4gKiBUaGlzIG1ldGhvZCBpcyB0byBkZXRlY3QgdGhpcyBwcm9hY3RpdmVseSBhbmQgZ2l2ZSBhIGNsZWFyLCB1c2VyLXZpc2libGUgZXJyb3IgbWVzc2FnZS4gT3RoZXJ3aXNlIHRoZSBlcnJvclxuICogdGhleSdkIGdldCB3b3VsZCBiZSBhbiBpbnRlcm5hbCBlcnJvciwgYW5kIHRoZSBwYWNrIG1ha2VyIHRvb2xzIGxvZ3Mgd291bGQganVzdCBtZW50aW9uIHRoYXQgc3RydWN0dXJlZCBjbG9uZVxuICogZmFpbGVkIHRvIGNvcHkgYSBmdW5jdGlvbi5cbiAqL1xuZnVuY3Rpb24gdGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24oZHluYW1pY1NjaGVtYSwgcGFyZW50S2V5KSB7XG4gICAgaWYgKCFkeW5hbWljU2NoZW1hKSB7XG4gICAgICAgIHJldHVybjtcbiAgICB9XG4gICAgaWYgKEFycmF5LmlzQXJyYXkoZHluYW1pY1NjaGVtYSkpIHtcbiAgICAgICAgZHluYW1pY1NjaGVtYS5mb3JFYWNoKGl0ZW0gPT4gdGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb24oaXRlbSkpO1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIGlmICh0eXBlb2YgZHluYW1pY1NjaGVtYSA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgZm9yIChjb25zdCBrZXkgb2YgT2JqZWN0LmtleXMoZHluYW1pY1NjaGVtYSkpIHtcbiAgICAgICAgICAgIHRocm93T25EeW5hbWljU2NoZW1hV2l0aEpzT3B0aW9uc0Z1bmN0aW9uKGR5bmFtaWNTY2hlbWFba2V5XSwga2V5KTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAodHlwZW9mIGR5bmFtaWNTY2hlbWEgPT09ICdmdW5jdGlvbicgJiYgcGFyZW50S2V5ID09PSAnb3B0aW9ucycpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdTeW5jIHRhYmxlcyB3aXRoIGR5bmFtaWMgc2NoZW1hcyBtdXN0IHVzZSBcIm9wdGlvbnM6IE9wdGlvbnNUeXBlLkR5bmFtaWNcIiBpbnN0ZWFkIG9mIFwib3B0aW9uczogKCkgPT4gey4uLn0nKTtcbiAgICB9XG59XG5leHBvcnRzLnRocm93T25EeW5hbWljU2NoZW1hV2l0aEpzT3B0aW9uc0Z1bmN0aW9uID0gdGhyb3dPbkR5bmFtaWNTY2hlbWFXaXRoSnNPcHRpb25zRnVuY3Rpb247XG4iLCAidmFyIGNsb25lID0gKGZ1bmN0aW9uKCkge1xuJ3VzZSBzdHJpY3QnO1xuXG5mdW5jdGlvbiBfaW5zdGFuY2VvZihvYmosIHR5cGUpIHtcbiAgcmV0dXJuIHR5cGUgIT0gbnVsbCAmJiBvYmogaW5zdGFuY2VvZiB0eXBlO1xufVxuXG52YXIgbmF0aXZlTWFwO1xudHJ5IHtcbiAgbmF0aXZlTWFwID0gTWFwO1xufSBjYXRjaChfKSB7XG4gIC8vIG1heWJlIGEgcmVmZXJlbmNlIGVycm9yIGJlY2F1c2Ugbm8gYE1hcGAuIEdpdmUgaXQgYSBkdW1teSB2YWx1ZSB0aGF0IG5vXG4gIC8vIHZhbHVlIHdpbGwgZXZlciBiZSBhbiBpbnN0YW5jZW9mLlxuICBuYXRpdmVNYXAgPSBmdW5jdGlvbigpIHt9O1xufVxuXG52YXIgbmF0aXZlU2V0O1xudHJ5IHtcbiAgbmF0aXZlU2V0ID0gU2V0O1xufSBjYXRjaChfKSB7XG4gIG5hdGl2ZVNldCA9IGZ1bmN0aW9uKCkge307XG59XG5cbnZhciBuYXRpdmVQcm9taXNlO1xudHJ5IHtcbiAgbmF0aXZlUHJvbWlzZSA9IFByb21pc2U7XG59IGNhdGNoKF8pIHtcbiAgbmF0aXZlUHJvbWlzZSA9IGZ1bmN0aW9uKCkge307XG59XG5cbi8qKlxuICogQ2xvbmVzIChjb3BpZXMpIGFuIE9iamVjdCB1c2luZyBkZWVwIGNvcHlpbmcuXG4gKlxuICogVGhpcyBmdW5jdGlvbiBzdXBwb3J0cyBjaXJjdWxhciByZWZlcmVuY2VzIGJ5IGRlZmF1bHQsIGJ1dCBpZiB5b3UgYXJlIGNlcnRhaW5cbiAqIHRoZXJlIGFyZSBubyBjaXJjdWxhciByZWZlcmVuY2VzIGluIHlvdXIgb2JqZWN0LCB5b3UgY2FuIHNhdmUgc29tZSBDUFUgdGltZVxuICogYnkgY2FsbGluZyBjbG9uZShvYmosIGZhbHNlKS5cbiAqXG4gKiBDYXV0aW9uOiBpZiBgY2lyY3VsYXJgIGlzIGZhbHNlIGFuZCBgcGFyZW50YCBjb250YWlucyBjaXJjdWxhciByZWZlcmVuY2VzLFxuICogeW91ciBwcm9ncmFtIG1heSBlbnRlciBhbiBpbmZpbml0ZSBsb29wIGFuZCBjcmFzaC5cbiAqXG4gKiBAcGFyYW0gYHBhcmVudGAgLSB0aGUgb2JqZWN0IHRvIGJlIGNsb25lZFxuICogQHBhcmFtIGBjaXJjdWxhcmAgLSBzZXQgdG8gdHJ1ZSBpZiB0aGUgb2JqZWN0IHRvIGJlIGNsb25lZCBtYXkgY29udGFpblxuICogICAgY2lyY3VsYXIgcmVmZXJlbmNlcy4gKG9wdGlvbmFsIC0gdHJ1ZSBieSBkZWZhdWx0KVxuICogQHBhcmFtIGBkZXB0aGAgLSBzZXQgdG8gYSBudW1iZXIgaWYgdGhlIG9iamVjdCBpcyBvbmx5IHRvIGJlIGNsb25lZCB0b1xuICogICAgYSBwYXJ0aWN1bGFyIGRlcHRoLiAob3B0aW9uYWwgLSBkZWZhdWx0cyB0byBJbmZpbml0eSlcbiAqIEBwYXJhbSBgcHJvdG90eXBlYCAtIHNldHMgdGhlIHByb3RvdHlwZSB0byBiZSB1c2VkIHdoZW4gY2xvbmluZyBhbiBvYmplY3QuXG4gKiAgICAob3B0aW9uYWwgLSBkZWZhdWx0cyB0byBwYXJlbnQgcHJvdG90eXBlKS5cbiAqIEBwYXJhbSBgaW5jbHVkZU5vbkVudW1lcmFibGVgIC0gc2V0IHRvIHRydWUgaWYgdGhlIG5vbi1lbnVtZXJhYmxlIHByb3BlcnRpZXNcbiAqICAgIHNob3VsZCBiZSBjbG9uZWQgYXMgd2VsbC4gTm9uLWVudW1lcmFibGUgcHJvcGVydGllcyBvbiB0aGUgcHJvdG90eXBlXG4gKiAgICBjaGFpbiB3aWxsIGJlIGlnbm9yZWQuIChvcHRpb25hbCAtIGZhbHNlIGJ5IGRlZmF1bHQpXG4qL1xuZnVuY3Rpb24gY2xvbmUocGFyZW50LCBjaXJjdWxhciwgZGVwdGgsIHByb3RvdHlwZSwgaW5jbHVkZU5vbkVudW1lcmFibGUpIHtcbiAgaWYgKHR5cGVvZiBjaXJjdWxhciA9PT0gJ29iamVjdCcpIHtcbiAgICBkZXB0aCA9IGNpcmN1bGFyLmRlcHRoO1xuICAgIHByb3RvdHlwZSA9IGNpcmN1bGFyLnByb3RvdHlwZTtcbiAgICBpbmNsdWRlTm9uRW51bWVyYWJsZSA9IGNpcmN1bGFyLmluY2x1ZGVOb25FbnVtZXJhYmxlO1xuICAgIGNpcmN1bGFyID0gY2lyY3VsYXIuY2lyY3VsYXI7XG4gIH1cbiAgLy8gbWFpbnRhaW4gdHdvIGFycmF5cyBmb3IgY2lyY3VsYXIgcmVmZXJlbmNlcywgd2hlcmUgY29ycmVzcG9uZGluZyBwYXJlbnRzXG4gIC8vIGFuZCBjaGlsZHJlbiBoYXZlIHRoZSBzYW1lIGluZGV4XG4gIHZhciBhbGxQYXJlbnRzID0gW107XG4gIHZhciBhbGxDaGlsZHJlbiA9IFtdO1xuXG4gIHZhciB1c2VCdWZmZXIgPSB0eXBlb2YgQnVmZmVyICE9ICd1bmRlZmluZWQnO1xuXG4gIGlmICh0eXBlb2YgY2lyY3VsYXIgPT0gJ3VuZGVmaW5lZCcpXG4gICAgY2lyY3VsYXIgPSB0cnVlO1xuXG4gIGlmICh0eXBlb2YgZGVwdGggPT0gJ3VuZGVmaW5lZCcpXG4gICAgZGVwdGggPSBJbmZpbml0eTtcblxuICAvLyByZWN1cnNlIHRoaXMgZnVuY3Rpb24gc28gd2UgZG9uJ3QgcmVzZXQgYWxsUGFyZW50cyBhbmQgYWxsQ2hpbGRyZW5cbiAgZnVuY3Rpb24gX2Nsb25lKHBhcmVudCwgZGVwdGgpIHtcbiAgICAvLyBjbG9uaW5nIG51bGwgYWx3YXlzIHJldHVybnMgbnVsbFxuICAgIGlmIChwYXJlbnQgPT09IG51bGwpXG4gICAgICByZXR1cm4gbnVsbDtcblxuICAgIGlmIChkZXB0aCA9PT0gMClcbiAgICAgIHJldHVybiBwYXJlbnQ7XG5cbiAgICB2YXIgY2hpbGQ7XG4gICAgdmFyIHByb3RvO1xuICAgIGlmICh0eXBlb2YgcGFyZW50ICE9ICdvYmplY3QnKSB7XG4gICAgICByZXR1cm4gcGFyZW50O1xuICAgIH1cblxuICAgIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZU1hcCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IG5hdGl2ZU1hcCgpO1xuICAgIH0gZWxzZSBpZiAoX2luc3RhbmNlb2YocGFyZW50LCBuYXRpdmVTZXQpKSB7XG4gICAgICBjaGlsZCA9IG5ldyBuYXRpdmVTZXQoKTtcbiAgICB9IGVsc2UgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlUHJvbWlzZSkpIHtcbiAgICAgIGNoaWxkID0gbmV3IG5hdGl2ZVByb21pc2UoZnVuY3Rpb24gKHJlc29sdmUsIHJlamVjdCkge1xuICAgICAgICBwYXJlbnQudGhlbihmdW5jdGlvbih2YWx1ZSkge1xuICAgICAgICAgIHJlc29sdmUoX2Nsb25lKHZhbHVlLCBkZXB0aCAtIDEpKTtcbiAgICAgICAgfSwgZnVuY3Rpb24oZXJyKSB7XG4gICAgICAgICAgcmVqZWN0KF9jbG9uZShlcnIsIGRlcHRoIC0gMSkpO1xuICAgICAgICB9KTtcbiAgICAgIH0pO1xuICAgIH0gZWxzZSBpZiAoY2xvbmUuX19pc0FycmF5KHBhcmVudCkpIHtcbiAgICAgIGNoaWxkID0gW107XG4gICAgfSBlbHNlIGlmIChjbG9uZS5fX2lzUmVnRXhwKHBhcmVudCkpIHtcbiAgICAgIGNoaWxkID0gbmV3IFJlZ0V4cChwYXJlbnQuc291cmNlLCBfX2dldFJlZ0V4cEZsYWdzKHBhcmVudCkpO1xuICAgICAgaWYgKHBhcmVudC5sYXN0SW5kZXgpIGNoaWxkLmxhc3RJbmRleCA9IHBhcmVudC5sYXN0SW5kZXg7XG4gICAgfSBlbHNlIGlmIChjbG9uZS5fX2lzRGF0ZShwYXJlbnQpKSB7XG4gICAgICBjaGlsZCA9IG5ldyBEYXRlKHBhcmVudC5nZXRUaW1lKCkpO1xuICAgIH0gZWxzZSBpZiAodXNlQnVmZmVyICYmIEJ1ZmZlci5pc0J1ZmZlcihwYXJlbnQpKSB7XG4gICAgICBpZiAoQnVmZmVyLmFsbG9jVW5zYWZlKSB7XG4gICAgICAgIC8vIE5vZGUuanMgPj0gNC41LjBcbiAgICAgICAgY2hpbGQgPSBCdWZmZXIuYWxsb2NVbnNhZmUocGFyZW50Lmxlbmd0aCk7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICAvLyBPbGRlciBOb2RlLmpzIHZlcnNpb25zXG4gICAgICAgIGNoaWxkID0gbmV3IEJ1ZmZlcihwYXJlbnQubGVuZ3RoKTtcbiAgICAgIH1cbiAgICAgIHBhcmVudC5jb3B5KGNoaWxkKTtcbiAgICAgIHJldHVybiBjaGlsZDtcbiAgICB9IGVsc2UgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgRXJyb3IpKSB7XG4gICAgICBjaGlsZCA9IE9iamVjdC5jcmVhdGUocGFyZW50KTtcbiAgICB9IGVsc2Uge1xuICAgICAgaWYgKHR5cGVvZiBwcm90b3R5cGUgPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgcHJvdG8gPSBPYmplY3QuZ2V0UHJvdG90eXBlT2YocGFyZW50KTtcbiAgICAgICAgY2hpbGQgPSBPYmplY3QuY3JlYXRlKHByb3RvKTtcbiAgICAgIH1cbiAgICAgIGVsc2Uge1xuICAgICAgICBjaGlsZCA9IE9iamVjdC5jcmVhdGUocHJvdG90eXBlKTtcbiAgICAgICAgcHJvdG8gPSBwcm90b3R5cGU7XG4gICAgICB9XG4gICAgfVxuXG4gICAgaWYgKGNpcmN1bGFyKSB7XG4gICAgICB2YXIgaW5kZXggPSBhbGxQYXJlbnRzLmluZGV4T2YocGFyZW50KTtcblxuICAgICAgaWYgKGluZGV4ICE9IC0xKSB7XG4gICAgICAgIHJldHVybiBhbGxDaGlsZHJlbltpbmRleF07XG4gICAgICB9XG4gICAgICBhbGxQYXJlbnRzLnB1c2gocGFyZW50KTtcbiAgICAgIGFsbENoaWxkcmVuLnB1c2goY2hpbGQpO1xuICAgIH1cblxuICAgIGlmIChfaW5zdGFuY2VvZihwYXJlbnQsIG5hdGl2ZU1hcCkpIHtcbiAgICAgIHBhcmVudC5mb3JFYWNoKGZ1bmN0aW9uKHZhbHVlLCBrZXkpIHtcbiAgICAgICAgdmFyIGtleUNoaWxkID0gX2Nsb25lKGtleSwgZGVwdGggLSAxKTtcbiAgICAgICAgdmFyIHZhbHVlQ2hpbGQgPSBfY2xvbmUodmFsdWUsIGRlcHRoIC0gMSk7XG4gICAgICAgIGNoaWxkLnNldChrZXlDaGlsZCwgdmFsdWVDaGlsZCk7XG4gICAgICB9KTtcbiAgICB9XG4gICAgaWYgKF9pbnN0YW5jZW9mKHBhcmVudCwgbmF0aXZlU2V0KSkge1xuICAgICAgcGFyZW50LmZvckVhY2goZnVuY3Rpb24odmFsdWUpIHtcbiAgICAgICAgdmFyIGVudHJ5Q2hpbGQgPSBfY2xvbmUodmFsdWUsIGRlcHRoIC0gMSk7XG4gICAgICAgIGNoaWxkLmFkZChlbnRyeUNoaWxkKTtcbiAgICAgIH0pO1xuICAgIH1cblxuICAgIGZvciAodmFyIGkgaW4gcGFyZW50KSB7XG4gICAgICB2YXIgYXR0cnM7XG4gICAgICBpZiAocHJvdG8pIHtcbiAgICAgICAgYXR0cnMgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHByb3RvLCBpKTtcbiAgICAgIH1cblxuICAgICAgaWYgKGF0dHJzICYmIGF0dHJzLnNldCA9PSBudWxsKSB7XG4gICAgICAgIGNvbnRpbnVlO1xuICAgICAgfVxuICAgICAgY2hpbGRbaV0gPSBfY2xvbmUocGFyZW50W2ldLCBkZXB0aCAtIDEpO1xuICAgIH1cblxuICAgIGlmIChPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzKSB7XG4gICAgICB2YXIgc3ltYm9scyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHMocGFyZW50KTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgc3ltYm9scy5sZW5ndGg7IGkrKykge1xuICAgICAgICAvLyBEb24ndCBuZWVkIHRvIHdvcnJ5IGFib3V0IGNsb25pbmcgYSBzeW1ib2wgYmVjYXVzZSBpdCBpcyBhIHByaW1pdGl2ZSxcbiAgICAgICAgLy8gbGlrZSBhIG51bWJlciBvciBzdHJpbmcuXG4gICAgICAgIHZhciBzeW1ib2wgPSBzeW1ib2xzW2ldO1xuICAgICAgICB2YXIgZGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IocGFyZW50LCBzeW1ib2wpO1xuICAgICAgICBpZiAoZGVzY3JpcHRvciAmJiAhZGVzY3JpcHRvci5lbnVtZXJhYmxlICYmICFpbmNsdWRlTm9uRW51bWVyYWJsZSkge1xuICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNoaWxkW3N5bWJvbF0gPSBfY2xvbmUocGFyZW50W3N5bWJvbF0sIGRlcHRoIC0gMSk7XG4gICAgICAgIGlmICghZGVzY3JpcHRvci5lbnVtZXJhYmxlKSB7XG4gICAgICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNoaWxkLCBzeW1ib2wsIHtcbiAgICAgICAgICAgIGVudW1lcmFibGU6IGZhbHNlXG4gICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9XG5cbiAgICBpZiAoaW5jbHVkZU5vbkVudW1lcmFibGUpIHtcbiAgICAgIHZhciBhbGxQcm9wZXJ0eU5hbWVzID0gT2JqZWN0LmdldE93blByb3BlcnR5TmFtZXMocGFyZW50KTtcbiAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYWxsUHJvcGVydHlOYW1lcy5sZW5ndGg7IGkrKykge1xuICAgICAgICB2YXIgcHJvcGVydHlOYW1lID0gYWxsUHJvcGVydHlOYW1lc1tpXTtcbiAgICAgICAgdmFyIGRlc2NyaXB0b3IgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKHBhcmVudCwgcHJvcGVydHlOYW1lKTtcbiAgICAgICAgaWYgKGRlc2NyaXB0b3IgJiYgZGVzY3JpcHRvci5lbnVtZXJhYmxlKSB7XG4gICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY2hpbGRbcHJvcGVydHlOYW1lXSA9IF9jbG9uZShwYXJlbnRbcHJvcGVydHlOYW1lXSwgZGVwdGggLSAxKTtcbiAgICAgICAgT2JqZWN0LmRlZmluZVByb3BlcnR5KGNoaWxkLCBwcm9wZXJ0eU5hbWUsIHtcbiAgICAgICAgICBlbnVtZXJhYmxlOiBmYWxzZVxuICAgICAgICB9KTtcbiAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gY2hpbGQ7XG4gIH1cblxuICByZXR1cm4gX2Nsb25lKHBhcmVudCwgZGVwdGgpO1xufVxuXG4vKipcbiAqIFNpbXBsZSBmbGF0IGNsb25lIHVzaW5nIHByb3RvdHlwZSwgYWNjZXB0cyBvbmx5IG9iamVjdHMsIHVzZWZ1bGwgZm9yIHByb3BlcnR5XG4gKiBvdmVycmlkZSBvbiBGTEFUIGNvbmZpZ3VyYXRpb24gb2JqZWN0IChubyBuZXN0ZWQgcHJvcHMpLlxuICpcbiAqIFVTRSBXSVRIIENBVVRJT04hIFRoaXMgbWF5IG5vdCBiZWhhdmUgYXMgeW91IHdpc2ggaWYgeW91IGRvIG5vdCBrbm93IGhvdyB0aGlzXG4gKiB3b3Jrcy5cbiAqL1xuY2xvbmUuY2xvbmVQcm90b3R5cGUgPSBmdW5jdGlvbiBjbG9uZVByb3RvdHlwZShwYXJlbnQpIHtcbiAgaWYgKHBhcmVudCA9PT0gbnVsbClcbiAgICByZXR1cm4gbnVsbDtcblxuICB2YXIgYyA9IGZ1bmN0aW9uICgpIHt9O1xuICBjLnByb3RvdHlwZSA9IHBhcmVudDtcbiAgcmV0dXJuIG5ldyBjKCk7XG59O1xuXG4vLyBwcml2YXRlIHV0aWxpdHkgZnVuY3Rpb25zXG5cbmZ1bmN0aW9uIF9fb2JqVG9TdHIobykge1xuICByZXR1cm4gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZy5jYWxsKG8pO1xufVxuY2xvbmUuX19vYmpUb1N0ciA9IF9fb2JqVG9TdHI7XG5cbmZ1bmN0aW9uIF9faXNEYXRlKG8pIHtcbiAgcmV0dXJuIHR5cGVvZiBvID09PSAnb2JqZWN0JyAmJiBfX29ialRvU3RyKG8pID09PSAnW29iamVjdCBEYXRlXSc7XG59XG5jbG9uZS5fX2lzRGF0ZSA9IF9faXNEYXRlO1xuXG5mdW5jdGlvbiBfX2lzQXJyYXkobykge1xuICByZXR1cm4gdHlwZW9mIG8gPT09ICdvYmplY3QnICYmIF9fb2JqVG9TdHIobykgPT09ICdbb2JqZWN0IEFycmF5XSc7XG59XG5jbG9uZS5fX2lzQXJyYXkgPSBfX2lzQXJyYXk7XG5cbmZ1bmN0aW9uIF9faXNSZWdFeHAobykge1xuICByZXR1cm4gdHlwZW9mIG8gPT09ICdvYmplY3QnICYmIF9fb2JqVG9TdHIobykgPT09ICdbb2JqZWN0IFJlZ0V4cF0nO1xufVxuY2xvbmUuX19pc1JlZ0V4cCA9IF9faXNSZWdFeHA7XG5cbmZ1bmN0aW9uIF9fZ2V0UmVnRXhwRmxhZ3MocmUpIHtcbiAgdmFyIGZsYWdzID0gJyc7XG4gIGlmIChyZS5nbG9iYWwpIGZsYWdzICs9ICdnJztcbiAgaWYgKHJlLmlnbm9yZUNhc2UpIGZsYWdzICs9ICdpJztcbiAgaWYgKHJlLm11bHRpbGluZSkgZmxhZ3MgKz0gJ20nO1xuICByZXR1cm4gZmxhZ3M7XG59XG5jbG9uZS5fX2dldFJlZ0V4cEZsYWdzID0gX19nZXRSZWdFeHBGbGFncztcblxucmV0dXJuIGNsb25lO1xufSkoKTtcblxuaWYgKHR5cGVvZiBtb2R1bGUgPT09ICdvYmplY3QnICYmIG1vZHVsZS5leHBvcnRzKSB7XG4gIG1vZHVsZS5leHBvcnRzID0gY2xvbmU7XG59XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL2V2YWwnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gRXZhbEVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vcmFuZ2UnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gUmFuZ2VFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3JlZicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBSZWZlcmVuY2VFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3N5bnRheCcpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBTeW50YXhFcnJvcjtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuL3R5cGUnKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gVHlwZUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4vdXJpJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IFVSSUVycm9yO1xuIiwgIid1c2Ugc3RyaWN0JztcblxuLyogZXNsaW50IGNvbXBsZXhpdHk6IFsyLCAxOF0sIG1heC1zdGF0ZW1lbnRzOiBbMiwgMzNdICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGhhc1N5bWJvbHMoKSB7XG5cdGlmICh0eXBlb2YgU3ltYm9sICE9PSAnZnVuY3Rpb24nIHx8IHR5cGVvZiBPYmplY3QuZ2V0T3duUHJvcGVydHlTeW1ib2xzICE9PSAnZnVuY3Rpb24nKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIFN5bWJvbC5pdGVyYXRvciA9PT0gJ3N5bWJvbCcpIHsgcmV0dXJuIHRydWU7IH1cblxuXHR2YXIgb2JqID0ge307XG5cdHZhciBzeW0gPSBTeW1ib2woJ3Rlc3QnKTtcblx0dmFyIHN5bU9iaiA9IE9iamVjdChzeW0pO1xuXHRpZiAodHlwZW9mIHN5bSA9PT0gJ3N0cmluZycpIHsgcmV0dXJuIGZhbHNlOyB9XG5cblx0aWYgKE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChzeW0pICE9PSAnW29iamVjdCBTeW1ib2xdJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChzeW1PYmopICE9PSAnW29iamVjdCBTeW1ib2xdJykgeyByZXR1cm4gZmFsc2U7IH1cblxuXHQvLyB0ZW1wIGRpc2FibGVkIHBlciBodHRwczovL2dpdGh1Yi5jb20vbGpoYXJiL29iamVjdC5hc3NpZ24vaXNzdWVzLzE3XG5cdC8vIGlmIChzeW0gaW5zdGFuY2VvZiBTeW1ib2wpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdC8vIHRlbXAgZGlzYWJsZWQgcGVyIGh0dHBzOi8vZ2l0aHViLmNvbS9XZWJSZWZsZWN0aW9uL2dldC1vd24tcHJvcGVydHktc3ltYm9scy9pc3N1ZXMvNFxuXHQvLyBpZiAoIShzeW1PYmogaW5zdGFuY2VvZiBTeW1ib2wpKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdC8vIGlmICh0eXBlb2YgU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZyAhPT0gJ2Z1bmN0aW9uJykgeyByZXR1cm4gZmFsc2U7IH1cblx0Ly8gaWYgKFN0cmluZyhzeW0pICE9PSBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3ltKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHR2YXIgc3ltVmFsID0gNDI7XG5cdG9ialtzeW1dID0gc3ltVmFsO1xuXHRmb3IgKHN5bSBpbiBvYmopIHsgcmV0dXJuIGZhbHNlOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLXVucmVhY2hhYmxlLWxvb3Bcblx0aWYgKHR5cGVvZiBPYmplY3Qua2V5cyA9PT0gJ2Z1bmN0aW9uJyAmJiBPYmplY3Qua2V5cyhvYmopLmxlbmd0aCAhPT0gMCkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAodHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzID09PSAnZnVuY3Rpb24nICYmIE9iamVjdC5nZXRPd25Qcm9wZXJ0eU5hbWVzKG9iaikubGVuZ3RoICE9PSAwKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdHZhciBzeW1zID0gT2JqZWN0LmdldE93blByb3BlcnR5U3ltYm9scyhvYmopO1xuXHRpZiAoc3ltcy5sZW5ndGggIT09IDEgfHwgc3ltc1swXSAhPT0gc3ltKSB7IHJldHVybiBmYWxzZTsgfVxuXG5cdGlmICghT2JqZWN0LnByb3RvdHlwZS5wcm9wZXJ0eUlzRW51bWVyYWJsZS5jYWxsKG9iaiwgc3ltKSkgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRpZiAodHlwZW9mIE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IgPT09ICdmdW5jdGlvbicpIHtcblx0XHR2YXIgZGVzY3JpcHRvciA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3Iob2JqLCBzeW0pO1xuXHRcdGlmIChkZXNjcmlwdG9yLnZhbHVlICE9PSBzeW1WYWwgfHwgZGVzY3JpcHRvci5lbnVtZXJhYmxlICE9PSB0cnVlKSB7IHJldHVybiBmYWxzZTsgfVxuXHR9XG5cblx0cmV0dXJuIHRydWU7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIG9yaWdTeW1ib2wgPSB0eXBlb2YgU3ltYm9sICE9PSAndW5kZWZpbmVkJyAmJiBTeW1ib2w7XG52YXIgaGFzU3ltYm9sU2hhbSA9IHJlcXVpcmUoJy4vc2hhbXMnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBoYXNOYXRpdmVTeW1ib2xzKCkge1xuXHRpZiAodHlwZW9mIG9yaWdTeW1ib2wgIT09ICdmdW5jdGlvbicpIHsgcmV0dXJuIGZhbHNlOyB9XG5cdGlmICh0eXBlb2YgU3ltYm9sICE9PSAnZnVuY3Rpb24nKSB7IHJldHVybiBmYWxzZTsgfVxuXHRpZiAodHlwZW9mIG9yaWdTeW1ib2woJ2ZvbycpICE9PSAnc3ltYm9sJykgeyByZXR1cm4gZmFsc2U7IH1cblx0aWYgKHR5cGVvZiBTeW1ib2woJ2JhcicpICE9PSAnc3ltYm9sJykgeyByZXR1cm4gZmFsc2U7IH1cblxuXHRyZXR1cm4gaGFzU3ltYm9sU2hhbSgpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciB0ZXN0ID0ge1xuXHRfX3Byb3RvX186IG51bGwsXG5cdGZvbzoge31cbn07XG5cbnZhciAkT2JqZWN0ID0gT2JqZWN0O1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBoYXNQcm90bygpIHtcblx0Ly8gQHRzLWV4cGVjdC1lcnJvcjogVFMgZXJyb3JzIG9uIGFuIGluaGVyaXRlZCBwcm9wZXJ0eSBmb3Igc29tZSByZWFzb25cblx0cmV0dXJuIHsgX19wcm90b19fOiB0ZXN0IH0uZm9vID09PSB0ZXN0LmZvb1xuXHRcdCYmICEodGVzdCBpbnN0YW5jZW9mICRPYmplY3QpO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qIGVzbGludCBuby1pbnZhbGlkLXRoaXM6IDEgKi9cblxudmFyIEVSUk9SX01FU1NBR0UgPSAnRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQgY2FsbGVkIG9uIGluY29tcGF0aWJsZSAnO1xudmFyIHRvU3RyID0gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZztcbnZhciBtYXggPSBNYXRoLm1heDtcbnZhciBmdW5jVHlwZSA9ICdbb2JqZWN0IEZ1bmN0aW9uXSc7XG5cbnZhciBjb25jYXR0eSA9IGZ1bmN0aW9uIGNvbmNhdHR5KGEsIGIpIHtcbiAgICB2YXIgYXJyID0gW107XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGEubGVuZ3RoOyBpICs9IDEpIHtcbiAgICAgICAgYXJyW2ldID0gYVtpXTtcbiAgICB9XG4gICAgZm9yICh2YXIgaiA9IDA7IGogPCBiLmxlbmd0aDsgaiArPSAxKSB7XG4gICAgICAgIGFycltqICsgYS5sZW5ndGhdID0gYltqXTtcbiAgICB9XG5cbiAgICByZXR1cm4gYXJyO1xufTtcblxudmFyIHNsaWN5ID0gZnVuY3Rpb24gc2xpY3koYXJyTGlrZSwgb2Zmc2V0KSB7XG4gICAgdmFyIGFyciA9IFtdO1xuICAgIGZvciAodmFyIGkgPSBvZmZzZXQgfHwgMCwgaiA9IDA7IGkgPCBhcnJMaWtlLmxlbmd0aDsgaSArPSAxLCBqICs9IDEpIHtcbiAgICAgICAgYXJyW2pdID0gYXJyTGlrZVtpXTtcbiAgICB9XG4gICAgcmV0dXJuIGFycjtcbn07XG5cbnZhciBqb2lueSA9IGZ1bmN0aW9uIChhcnIsIGpvaW5lcikge1xuICAgIHZhciBzdHIgPSAnJztcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGFyci5sZW5ndGg7IGkgKz0gMSkge1xuICAgICAgICBzdHIgKz0gYXJyW2ldO1xuICAgICAgICBpZiAoaSArIDEgPCBhcnIubGVuZ3RoKSB7XG4gICAgICAgICAgICBzdHIgKz0gam9pbmVyO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiBzdHI7XG59O1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGJpbmQodGhhdCkge1xuICAgIHZhciB0YXJnZXQgPSB0aGlzO1xuICAgIGlmICh0eXBlb2YgdGFyZ2V0ICE9PSAnZnVuY3Rpb24nIHx8IHRvU3RyLmFwcGx5KHRhcmdldCkgIT09IGZ1bmNUeXBlKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoRVJST1JfTUVTU0FHRSArIHRhcmdldCk7XG4gICAgfVxuICAgIHZhciBhcmdzID0gc2xpY3koYXJndW1lbnRzLCAxKTtcblxuICAgIHZhciBib3VuZDtcbiAgICB2YXIgYmluZGVyID0gZnVuY3Rpb24gKCkge1xuICAgICAgICBpZiAodGhpcyBpbnN0YW5jZW9mIGJvdW5kKSB7XG4gICAgICAgICAgICB2YXIgcmVzdWx0ID0gdGFyZ2V0LmFwcGx5KFxuICAgICAgICAgICAgICAgIHRoaXMsXG4gICAgICAgICAgICAgICAgY29uY2F0dHkoYXJncywgYXJndW1lbnRzKVxuICAgICAgICAgICAgKTtcbiAgICAgICAgICAgIGlmIChPYmplY3QocmVzdWx0KSA9PT0gcmVzdWx0KSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHJlc3VsdDtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiB0aGlzO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0YXJnZXQuYXBwbHkoXG4gICAgICAgICAgICB0aGF0LFxuICAgICAgICAgICAgY29uY2F0dHkoYXJncywgYXJndW1lbnRzKVxuICAgICAgICApO1xuXG4gICAgfTtcblxuICAgIHZhciBib3VuZExlbmd0aCA9IG1heCgwLCB0YXJnZXQubGVuZ3RoIC0gYXJncy5sZW5ndGgpO1xuICAgIHZhciBib3VuZEFyZ3MgPSBbXTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IGJvdW5kTGVuZ3RoOyBpKyspIHtcbiAgICAgICAgYm91bmRBcmdzW2ldID0gJyQnICsgaTtcbiAgICB9XG5cbiAgICBib3VuZCA9IEZ1bmN0aW9uKCdiaW5kZXInLCAncmV0dXJuIGZ1bmN0aW9uICgnICsgam9pbnkoYm91bmRBcmdzLCAnLCcpICsgJyl7IHJldHVybiBiaW5kZXIuYXBwbHkodGhpcyxhcmd1bWVudHMpOyB9JykoYmluZGVyKTtcblxuICAgIGlmICh0YXJnZXQucHJvdG90eXBlKSB7XG4gICAgICAgIHZhciBFbXB0eSA9IGZ1bmN0aW9uIEVtcHR5KCkge307XG4gICAgICAgIEVtcHR5LnByb3RvdHlwZSA9IHRhcmdldC5wcm90b3R5cGU7XG4gICAgICAgIGJvdW5kLnByb3RvdHlwZSA9IG5ldyBFbXB0eSgpO1xuICAgICAgICBFbXB0eS5wcm90b3R5cGUgPSBudWxsO1xuICAgIH1cblxuICAgIHJldHVybiBib3VuZDtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgaW1wbGVtZW50YXRpb24gPSByZXF1aXJlKCcuL2ltcGxlbWVudGF0aW9uJyk7XG5cbm1vZHVsZS5leHBvcnRzID0gRnVuY3Rpb24ucHJvdG90eXBlLmJpbmQgfHwgaW1wbGVtZW50YXRpb247XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgY2FsbCA9IEZ1bmN0aW9uLnByb3RvdHlwZS5jYWxsO1xudmFyICRoYXNPd24gPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIGJpbmQgPSByZXF1aXJlKCdmdW5jdGlvbi1iaW5kJyk7XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGJpbmQuY2FsbChjYWxsLCAkaGFzT3duKTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciB1bmRlZmluZWQ7XG5cbnZhciAkRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMnKTtcbnZhciAkRXZhbEVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL2V2YWwnKTtcbnZhciAkUmFuZ2VFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy9yYW5nZScpO1xudmFyICRSZWZlcmVuY2VFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy9yZWYnKTtcbnZhciAkU3ludGF4RXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvc3ludGF4Jyk7XG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJFVSSUVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3VyaScpO1xuXG52YXIgJEZ1bmN0aW9uID0gRnVuY3Rpb247XG5cbi8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBjb25zaXN0ZW50LXJldHVyblxudmFyIGdldEV2YWxsZWRDb25zdHJ1Y3RvciA9IGZ1bmN0aW9uIChleHByZXNzaW9uU3ludGF4KSB7XG5cdHRyeSB7XG5cdFx0cmV0dXJuICRGdW5jdGlvbignXCJ1c2Ugc3RyaWN0XCI7IHJldHVybiAoJyArIGV4cHJlc3Npb25TeW50YXggKyAnKS5jb25zdHJ1Y3RvcjsnKSgpO1xuXHR9IGNhdGNoIChlKSB7fVxufTtcblxudmFyICRnT1BEID0gT2JqZWN0LmdldE93blByb3BlcnR5RGVzY3JpcHRvcjtcbmlmICgkZ09QRCkge1xuXHR0cnkge1xuXHRcdCRnT1BEKHt9LCAnJyk7XG5cdH0gY2F0Y2ggKGUpIHtcblx0XHQkZ09QRCA9IG51bGw7IC8vIHRoaXMgaXMgSUUgOCwgd2hpY2ggaGFzIGEgYnJva2VuIGdPUERcblx0fVxufVxuXG52YXIgdGhyb3dUeXBlRXJyb3IgPSBmdW5jdGlvbiAoKSB7XG5cdHRocm93IG5ldyAkVHlwZUVycm9yKCk7XG59O1xudmFyIFRocm93VHlwZUVycm9yID0gJGdPUERcblx0PyAoZnVuY3Rpb24gKCkge1xuXHRcdHRyeSB7XG5cdFx0XHQvLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgbm8tdW51c2VkLWV4cHJlc3Npb25zLCBuby1jYWxsZXIsIG5vLXJlc3RyaWN0ZWQtcHJvcGVydGllc1xuXHRcdFx0YXJndW1lbnRzLmNhbGxlZTsgLy8gSUUgOCBkb2VzIG5vdCB0aHJvdyBoZXJlXG5cdFx0XHRyZXR1cm4gdGhyb3dUeXBlRXJyb3I7XG5cdFx0fSBjYXRjaCAoY2FsbGVlVGhyb3dzKSB7XG5cdFx0XHR0cnkge1xuXHRcdFx0XHQvLyBJRSA4IHRocm93cyBvbiBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yKGFyZ3VtZW50cywgJycpXG5cdFx0XHRcdHJldHVybiAkZ09QRChhcmd1bWVudHMsICdjYWxsZWUnKS5nZXQ7XG5cdFx0XHR9IGNhdGNoIChnT1BEdGhyb3dzKSB7XG5cdFx0XHRcdHJldHVybiB0aHJvd1R5cGVFcnJvcjtcblx0XHRcdH1cblx0XHR9XG5cdH0oKSlcblx0OiB0aHJvd1R5cGVFcnJvcjtcblxudmFyIGhhc1N5bWJvbHMgPSByZXF1aXJlKCdoYXMtc3ltYm9scycpKCk7XG52YXIgaGFzUHJvdG8gPSByZXF1aXJlKCdoYXMtcHJvdG8nKSgpO1xuXG52YXIgZ2V0UHJvdG8gPSBPYmplY3QuZ2V0UHJvdG90eXBlT2YgfHwgKFxuXHRoYXNQcm90b1xuXHRcdD8gZnVuY3Rpb24gKHgpIHsgcmV0dXJuIHguX19wcm90b19fOyB9IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcHJvdG9cblx0XHQ6IG51bGxcbik7XG5cbnZhciBuZWVkc0V2YWwgPSB7fTtcblxudmFyIFR5cGVkQXJyYXkgPSB0eXBlb2YgVWludDhBcnJheSA9PT0gJ3VuZGVmaW5lZCcgfHwgIWdldFByb3RvID8gdW5kZWZpbmVkIDogZ2V0UHJvdG8oVWludDhBcnJheSk7XG5cbnZhciBJTlRSSU5TSUNTID0ge1xuXHRfX3Byb3RvX186IG51bGwsXG5cdCclQWdncmVnYXRlRXJyb3IlJzogdHlwZW9mIEFnZ3JlZ2F0ZUVycm9yID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEFnZ3JlZ2F0ZUVycm9yLFxuXHQnJUFycmF5JSc6IEFycmF5LFxuXHQnJUFycmF5QnVmZmVyJSc6IHR5cGVvZiBBcnJheUJ1ZmZlciA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBBcnJheUJ1ZmZlcixcblx0JyVBcnJheUl0ZXJhdG9yUHJvdG90eXBlJSc6IGhhc1N5bWJvbHMgJiYgZ2V0UHJvdG8gPyBnZXRQcm90byhbXVtTeW1ib2wuaXRlcmF0b3JdKCkpIDogdW5kZWZpbmVkLFxuXHQnJUFzeW5jRnJvbVN5bmNJdGVyYXRvclByb3RvdHlwZSUnOiB1bmRlZmluZWQsXG5cdCclQXN5bmNGdW5jdGlvbiUnOiBuZWVkc0V2YWwsXG5cdCclQXN5bmNHZW5lcmF0b3IlJzogbmVlZHNFdmFsLFxuXHQnJUFzeW5jR2VuZXJhdG9yRnVuY3Rpb24lJzogbmVlZHNFdmFsLFxuXHQnJUFzeW5jSXRlcmF0b3JQcm90b3R5cGUlJzogbmVlZHNFdmFsLFxuXHQnJUF0b21pY3MlJzogdHlwZW9mIEF0b21pY3MgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogQXRvbWljcyxcblx0JyVCaWdJbnQlJzogdHlwZW9mIEJpZ0ludCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBCaWdJbnQsXG5cdCclQmlnSW50NjRBcnJheSUnOiB0eXBlb2YgQmlnSW50NjRBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBCaWdJbnQ2NEFycmF5LFxuXHQnJUJpZ1VpbnQ2NEFycmF5JSc6IHR5cGVvZiBCaWdVaW50NjRBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBCaWdVaW50NjRBcnJheSxcblx0JyVCb29sZWFuJSc6IEJvb2xlYW4sXG5cdCclRGF0YVZpZXclJzogdHlwZW9mIERhdGFWaWV3ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IERhdGFWaWV3LFxuXHQnJURhdGUlJzogRGF0ZSxcblx0JyVkZWNvZGVVUkklJzogZGVjb2RlVVJJLFxuXHQnJWRlY29kZVVSSUNvbXBvbmVudCUnOiBkZWNvZGVVUklDb21wb25lbnQsXG5cdCclZW5jb2RlVVJJJSc6IGVuY29kZVVSSSxcblx0JyVlbmNvZGVVUklDb21wb25lbnQlJzogZW5jb2RlVVJJQ29tcG9uZW50LFxuXHQnJUVycm9yJSc6ICRFcnJvcixcblx0JyVldmFsJSc6IGV2YWwsIC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tZXZhbFxuXHQnJUV2YWxFcnJvciUnOiAkRXZhbEVycm9yLFxuXHQnJUZsb2F0MzJBcnJheSUnOiB0eXBlb2YgRmxvYXQzMkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEZsb2F0MzJBcnJheSxcblx0JyVGbG9hdDY0QXJyYXklJzogdHlwZW9mIEZsb2F0NjRBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBGbG9hdDY0QXJyYXksXG5cdCclRmluYWxpemF0aW9uUmVnaXN0cnklJzogdHlwZW9mIEZpbmFsaXphdGlvblJlZ2lzdHJ5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEZpbmFsaXphdGlvblJlZ2lzdHJ5LFxuXHQnJUZ1bmN0aW9uJSc6ICRGdW5jdGlvbixcblx0JyVHZW5lcmF0b3JGdW5jdGlvbiUnOiBuZWVkc0V2YWwsXG5cdCclSW50OEFycmF5JSc6IHR5cGVvZiBJbnQ4QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogSW50OEFycmF5LFxuXHQnJUludDE2QXJyYXklJzogdHlwZW9mIEludDE2QXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogSW50MTZBcnJheSxcblx0JyVJbnQzMkFycmF5JSc6IHR5cGVvZiBJbnQzMkFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IEludDMyQXJyYXksXG5cdCclaXNGaW5pdGUlJzogaXNGaW5pdGUsXG5cdCclaXNOYU4lJzogaXNOYU4sXG5cdCclSXRlcmF0b3JQcm90b3R5cGUlJzogaGFzU3ltYm9scyAmJiBnZXRQcm90byA/IGdldFByb3RvKGdldFByb3RvKFtdW1N5bWJvbC5pdGVyYXRvcl0oKSkpIDogdW5kZWZpbmVkLFxuXHQnJUpTT04lJzogdHlwZW9mIEpTT04gPT09ICdvYmplY3QnID8gSlNPTiA6IHVuZGVmaW5lZCxcblx0JyVNYXAlJzogdHlwZW9mIE1hcCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBNYXAsXG5cdCclTWFwSXRlcmF0b3JQcm90b3R5cGUlJzogdHlwZW9mIE1hcCA9PT0gJ3VuZGVmaW5lZCcgfHwgIWhhc1N5bWJvbHMgfHwgIWdldFByb3RvID8gdW5kZWZpbmVkIDogZ2V0UHJvdG8obmV3IE1hcCgpW1N5bWJvbC5pdGVyYXRvcl0oKSksXG5cdCclTWF0aCUnOiBNYXRoLFxuXHQnJU51bWJlciUnOiBOdW1iZXIsXG5cdCclT2JqZWN0JSc6IE9iamVjdCxcblx0JyVwYXJzZUZsb2F0JSc6IHBhcnNlRmxvYXQsXG5cdCclcGFyc2VJbnQlJzogcGFyc2VJbnQsXG5cdCclUHJvbWlzZSUnOiB0eXBlb2YgUHJvbWlzZSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBQcm9taXNlLFxuXHQnJVByb3h5JSc6IHR5cGVvZiBQcm94eSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBQcm94eSxcblx0JyVSYW5nZUVycm9yJSc6ICRSYW5nZUVycm9yLFxuXHQnJVJlZmVyZW5jZUVycm9yJSc6ICRSZWZlcmVuY2VFcnJvcixcblx0JyVSZWZsZWN0JSc6IHR5cGVvZiBSZWZsZWN0ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFJlZmxlY3QsXG5cdCclUmVnRXhwJSc6IFJlZ0V4cCxcblx0JyVTZXQlJzogdHlwZW9mIFNldCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBTZXQsXG5cdCclU2V0SXRlcmF0b3JQcm90b3R5cGUlJzogdHlwZW9mIFNldCA9PT0gJ3VuZGVmaW5lZCcgfHwgIWhhc1N5bWJvbHMgfHwgIWdldFByb3RvID8gdW5kZWZpbmVkIDogZ2V0UHJvdG8obmV3IFNldCgpW1N5bWJvbC5pdGVyYXRvcl0oKSksXG5cdCclU2hhcmVkQXJyYXlCdWZmZXIlJzogdHlwZW9mIFNoYXJlZEFycmF5QnVmZmVyID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFNoYXJlZEFycmF5QnVmZmVyLFxuXHQnJVN0cmluZyUnOiBTdHJpbmcsXG5cdCclU3RyaW5nSXRlcmF0b3JQcm90b3R5cGUlJzogaGFzU3ltYm9scyAmJiBnZXRQcm90byA/IGdldFByb3RvKCcnW1N5bWJvbC5pdGVyYXRvcl0oKSkgOiB1bmRlZmluZWQsXG5cdCclU3ltYm9sJSc6IGhhc1N5bWJvbHMgPyBTeW1ib2wgOiB1bmRlZmluZWQsXG5cdCclU3ludGF4RXJyb3IlJzogJFN5bnRheEVycm9yLFxuXHQnJVRocm93VHlwZUVycm9yJSc6IFRocm93VHlwZUVycm9yLFxuXHQnJVR5cGVkQXJyYXklJzogVHlwZWRBcnJheSxcblx0JyVUeXBlRXJyb3IlJzogJFR5cGVFcnJvcixcblx0JyVVaW50OEFycmF5JSc6IHR5cGVvZiBVaW50OEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQ4QXJyYXksXG5cdCclVWludDhDbGFtcGVkQXJyYXklJzogdHlwZW9mIFVpbnQ4Q2xhbXBlZEFycmF5ID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFVpbnQ4Q2xhbXBlZEFycmF5LFxuXHQnJVVpbnQxNkFycmF5JSc6IHR5cGVvZiBVaW50MTZBcnJheSA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBVaW50MTZBcnJheSxcblx0JyVVaW50MzJBcnJheSUnOiB0eXBlb2YgVWludDMyQXJyYXkgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogVWludDMyQXJyYXksXG5cdCclVVJJRXJyb3IlJzogJFVSSUVycm9yLFxuXHQnJVdlYWtNYXAlJzogdHlwZW9mIFdlYWtNYXAgPT09ICd1bmRlZmluZWQnID8gdW5kZWZpbmVkIDogV2Vha01hcCxcblx0JyVXZWFrUmVmJSc6IHR5cGVvZiBXZWFrUmVmID09PSAndW5kZWZpbmVkJyA/IHVuZGVmaW5lZCA6IFdlYWtSZWYsXG5cdCclV2Vha1NldCUnOiB0eXBlb2YgV2Vha1NldCA9PT0gJ3VuZGVmaW5lZCcgPyB1bmRlZmluZWQgOiBXZWFrU2V0XG59O1xuXG5pZiAoZ2V0UHJvdG8pIHtcblx0dHJ5IHtcblx0XHRudWxsLmVycm9yOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXVudXNlZC1leHByZXNzaW9uc1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Ly8gaHR0cHM6Ly9naXRodWIuY29tL3RjMzkvcHJvcG9zYWwtc2hhZG93cmVhbG0vcHVsbC8zODQjaXNzdWVjb21tZW50LTEzNjQyNjQyMjlcblx0XHR2YXIgZXJyb3JQcm90byA9IGdldFByb3RvKGdldFByb3RvKGUpKTtcblx0XHRJTlRSSU5TSUNTWyclRXJyb3IucHJvdG90eXBlJSddID0gZXJyb3JQcm90bztcblx0fVxufVxuXG52YXIgZG9FdmFsID0gZnVuY3Rpb24gZG9FdmFsKG5hbWUpIHtcblx0dmFyIHZhbHVlO1xuXHRpZiAobmFtZSA9PT0gJyVBc3luY0Z1bmN0aW9uJScpIHtcblx0XHR2YWx1ZSA9IGdldEV2YWxsZWRDb25zdHJ1Y3RvcignYXN5bmMgZnVuY3Rpb24gKCkge30nKTtcblx0fSBlbHNlIGlmIChuYW1lID09PSAnJUdlbmVyYXRvckZ1bmN0aW9uJScpIHtcblx0XHR2YWx1ZSA9IGdldEV2YWxsZWRDb25zdHJ1Y3RvcignZnVuY3Rpb24qICgpIHt9Jyk7XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVBc3luY0dlbmVyYXRvckZ1bmN0aW9uJScpIHtcblx0XHR2YWx1ZSA9IGdldEV2YWxsZWRDb25zdHJ1Y3RvcignYXN5bmMgZnVuY3Rpb24qICgpIHt9Jyk7XG5cdH0gZWxzZSBpZiAobmFtZSA9PT0gJyVBc3luY0dlbmVyYXRvciUnKSB7XG5cdFx0dmFyIGZuID0gZG9FdmFsKCclQXN5bmNHZW5lcmF0b3JGdW5jdGlvbiUnKTtcblx0XHRpZiAoZm4pIHtcblx0XHRcdHZhbHVlID0gZm4ucHJvdG90eXBlO1xuXHRcdH1cblx0fSBlbHNlIGlmIChuYW1lID09PSAnJUFzeW5jSXRlcmF0b3JQcm90b3R5cGUlJykge1xuXHRcdHZhciBnZW4gPSBkb0V2YWwoJyVBc3luY0dlbmVyYXRvciUnKTtcblx0XHRpZiAoZ2VuICYmIGdldFByb3RvKSB7XG5cdFx0XHR2YWx1ZSA9IGdldFByb3RvKGdlbi5wcm90b3R5cGUpO1xuXHRcdH1cblx0fVxuXG5cdElOVFJJTlNJQ1NbbmFtZV0gPSB2YWx1ZTtcblxuXHRyZXR1cm4gdmFsdWU7XG59O1xuXG52YXIgTEVHQUNZX0FMSUFTRVMgPSB7XG5cdF9fcHJvdG9fXzogbnVsbCxcblx0JyVBcnJheUJ1ZmZlclByb3RvdHlwZSUnOiBbJ0FycmF5QnVmZmVyJywgJ3Byb3RvdHlwZSddLFxuXHQnJUFycmF5UHJvdG90eXBlJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclQXJyYXlQcm90b19lbnRyaWVzJSc6IFsnQXJyYXknLCAncHJvdG90eXBlJywgJ2VudHJpZXMnXSxcblx0JyVBcnJheVByb3RvX2ZvckVhY2glJzogWydBcnJheScsICdwcm90b3R5cGUnLCAnZm9yRWFjaCddLFxuXHQnJUFycmF5UHJvdG9fa2V5cyUnOiBbJ0FycmF5JywgJ3Byb3RvdHlwZScsICdrZXlzJ10sXG5cdCclQXJyYXlQcm90b192YWx1ZXMlJzogWydBcnJheScsICdwcm90b3R5cGUnLCAndmFsdWVzJ10sXG5cdCclQXN5bmNGdW5jdGlvblByb3RvdHlwZSUnOiBbJ0FzeW5jRnVuY3Rpb24nLCAncHJvdG90eXBlJ10sXG5cdCclQXN5bmNHZW5lcmF0b3IlJzogWydBc3luY0dlbmVyYXRvckZ1bmN0aW9uJywgJ3Byb3RvdHlwZSddLFxuXHQnJUFzeW5jR2VuZXJhdG9yUHJvdG90eXBlJSc6IFsnQXN5bmNHZW5lcmF0b3JGdW5jdGlvbicsICdwcm90b3R5cGUnLCAncHJvdG90eXBlJ10sXG5cdCclQm9vbGVhblByb3RvdHlwZSUnOiBbJ0Jvb2xlYW4nLCAncHJvdG90eXBlJ10sXG5cdCclRGF0YVZpZXdQcm90b3R5cGUlJzogWydEYXRhVmlldycsICdwcm90b3R5cGUnXSxcblx0JyVEYXRlUHJvdG90eXBlJSc6IFsnRGF0ZScsICdwcm90b3R5cGUnXSxcblx0JyVFcnJvclByb3RvdHlwZSUnOiBbJ0Vycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJUV2YWxFcnJvclByb3RvdHlwZSUnOiBbJ0V2YWxFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVGbG9hdDMyQXJyYXlQcm90b3R5cGUlJzogWydGbG9hdDMyQXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclRmxvYXQ2NEFycmF5UHJvdG90eXBlJSc6IFsnRmxvYXQ2NEFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJUZ1bmN0aW9uUHJvdG90eXBlJSc6IFsnRnVuY3Rpb24nLCAncHJvdG90eXBlJ10sXG5cdCclR2VuZXJhdG9yJSc6IFsnR2VuZXJhdG9yRnVuY3Rpb24nLCAncHJvdG90eXBlJ10sXG5cdCclR2VuZXJhdG9yUHJvdG90eXBlJSc6IFsnR2VuZXJhdG9yRnVuY3Rpb24nLCAncHJvdG90eXBlJywgJ3Byb3RvdHlwZSddLFxuXHQnJUludDhBcnJheVByb3RvdHlwZSUnOiBbJ0ludDhBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVJbnQxNkFycmF5UHJvdG90eXBlJSc6IFsnSW50MTZBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVJbnQzMkFycmF5UHJvdG90eXBlJSc6IFsnSW50MzJBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVKU09OUGFyc2UlJzogWydKU09OJywgJ3BhcnNlJ10sXG5cdCclSlNPTlN0cmluZ2lmeSUnOiBbJ0pTT04nLCAnc3RyaW5naWZ5J10sXG5cdCclTWFwUHJvdG90eXBlJSc6IFsnTWFwJywgJ3Byb3RvdHlwZSddLFxuXHQnJU51bWJlclByb3RvdHlwZSUnOiBbJ051bWJlcicsICdwcm90b3R5cGUnXSxcblx0JyVPYmplY3RQcm90b3R5cGUlJzogWydPYmplY3QnLCAncHJvdG90eXBlJ10sXG5cdCclT2JqUHJvdG9fdG9TdHJpbmclJzogWydPYmplY3QnLCAncHJvdG90eXBlJywgJ3RvU3RyaW5nJ10sXG5cdCclT2JqUHJvdG9fdmFsdWVPZiUnOiBbJ09iamVjdCcsICdwcm90b3R5cGUnLCAndmFsdWVPZiddLFxuXHQnJVByb21pc2VQcm90b3R5cGUlJzogWydQcm9taXNlJywgJ3Byb3RvdHlwZSddLFxuXHQnJVByb21pc2VQcm90b190aGVuJSc6IFsnUHJvbWlzZScsICdwcm90b3R5cGUnLCAndGhlbiddLFxuXHQnJVByb21pc2VfYWxsJSc6IFsnUHJvbWlzZScsICdhbGwnXSxcblx0JyVQcm9taXNlX3JlamVjdCUnOiBbJ1Byb21pc2UnLCAncmVqZWN0J10sXG5cdCclUHJvbWlzZV9yZXNvbHZlJSc6IFsnUHJvbWlzZScsICdyZXNvbHZlJ10sXG5cdCclUmFuZ2VFcnJvclByb3RvdHlwZSUnOiBbJ1JhbmdlRXJyb3InLCAncHJvdG90eXBlJ10sXG5cdCclUmVmZXJlbmNlRXJyb3JQcm90b3R5cGUlJzogWydSZWZlcmVuY2VFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVSZWdFeHBQcm90b3R5cGUlJzogWydSZWdFeHAnLCAncHJvdG90eXBlJ10sXG5cdCclU2V0UHJvdG90eXBlJSc6IFsnU2V0JywgJ3Byb3RvdHlwZSddLFxuXHQnJVNoYXJlZEFycmF5QnVmZmVyUHJvdG90eXBlJSc6IFsnU2hhcmVkQXJyYXlCdWZmZXInLCAncHJvdG90eXBlJ10sXG5cdCclU3RyaW5nUHJvdG90eXBlJSc6IFsnU3RyaW5nJywgJ3Byb3RvdHlwZSddLFxuXHQnJVN5bWJvbFByb3RvdHlwZSUnOiBbJ1N5bWJvbCcsICdwcm90b3R5cGUnXSxcblx0JyVTeW50YXhFcnJvclByb3RvdHlwZSUnOiBbJ1N5bnRheEVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVR5cGVkQXJyYXlQcm90b3R5cGUlJzogWydUeXBlZEFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVR5cGVFcnJvclByb3RvdHlwZSUnOiBbJ1R5cGVFcnJvcicsICdwcm90b3R5cGUnXSxcblx0JyVVaW50OEFycmF5UHJvdG90eXBlJSc6IFsnVWludDhBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVVaW50OENsYW1wZWRBcnJheVByb3RvdHlwZSUnOiBbJ1VpbnQ4Q2xhbXBlZEFycmF5JywgJ3Byb3RvdHlwZSddLFxuXHQnJVVpbnQxNkFycmF5UHJvdG90eXBlJSc6IFsnVWludDE2QXJyYXknLCAncHJvdG90eXBlJ10sXG5cdCclVWludDMyQXJyYXlQcm90b3R5cGUlJzogWydVaW50MzJBcnJheScsICdwcm90b3R5cGUnXSxcblx0JyVVUklFcnJvclByb3RvdHlwZSUnOiBbJ1VSSUVycm9yJywgJ3Byb3RvdHlwZSddLFxuXHQnJVdlYWtNYXBQcm90b3R5cGUlJzogWydXZWFrTWFwJywgJ3Byb3RvdHlwZSddLFxuXHQnJVdlYWtTZXRQcm90b3R5cGUlJzogWydXZWFrU2V0JywgJ3Byb3RvdHlwZSddXG59O1xuXG52YXIgYmluZCA9IHJlcXVpcmUoJ2Z1bmN0aW9uLWJpbmQnKTtcbnZhciBoYXNPd24gPSByZXF1aXJlKCdoYXNvd24nKTtcbnZhciAkY29uY2F0ID0gYmluZC5jYWxsKEZ1bmN0aW9uLmNhbGwsIEFycmF5LnByb3RvdHlwZS5jb25jYXQpO1xudmFyICRzcGxpY2VBcHBseSA9IGJpbmQuY2FsbChGdW5jdGlvbi5hcHBseSwgQXJyYXkucHJvdG90eXBlLnNwbGljZSk7XG52YXIgJHJlcGxhY2UgPSBiaW5kLmNhbGwoRnVuY3Rpb24uY2FsbCwgU3RyaW5nLnByb3RvdHlwZS5yZXBsYWNlKTtcbnZhciAkc3RyU2xpY2UgPSBiaW5kLmNhbGwoRnVuY3Rpb24uY2FsbCwgU3RyaW5nLnByb3RvdHlwZS5zbGljZSk7XG52YXIgJGV4ZWMgPSBiaW5kLmNhbGwoRnVuY3Rpb24uY2FsbCwgUmVnRXhwLnByb3RvdHlwZS5leGVjKTtcblxuLyogYWRhcHRlZCBmcm9tIGh0dHBzOi8vZ2l0aHViLmNvbS9sb2Rhc2gvbG9kYXNoL2Jsb2IvNC4xNy4xNS9kaXN0L2xvZGFzaC5qcyNMNjczNS1MNjc0NCAqL1xudmFyIHJlUHJvcE5hbWUgPSAvW14lLltcXF1dK3xcXFsoPzooLT9cXGQrKD86XFwuXFxkKyk/KXwoW1wiJ10pKCg/Oig/IVxcMilbXlxcXFxdfFxcXFwuKSo/KVxcMilcXF18KD89KD86XFwufFxcW1xcXSkoPzpcXC58XFxbXFxdfCUkKSkvZztcbnZhciByZUVzY2FwZUNoYXIgPSAvXFxcXChcXFxcKT8vZzsgLyoqIFVzZWQgdG8gbWF0Y2ggYmFja3NsYXNoZXMgaW4gcHJvcGVydHkgcGF0aHMuICovXG52YXIgc3RyaW5nVG9QYXRoID0gZnVuY3Rpb24gc3RyaW5nVG9QYXRoKHN0cmluZykge1xuXHR2YXIgZmlyc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAwLCAxKTtcblx0dmFyIGxhc3QgPSAkc3RyU2xpY2Uoc3RyaW5nLCAtMSk7XG5cdGlmIChmaXJzdCA9PT0gJyUnICYmIGxhc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgY2xvc2luZyBgJWAnKTtcblx0fSBlbHNlIGlmIChsYXN0ID09PSAnJScgJiYgZmlyc3QgIT09ICclJykge1xuXHRcdHRocm93IG5ldyAkU3ludGF4RXJyb3IoJ2ludmFsaWQgaW50cmluc2ljIHN5bnRheCwgZXhwZWN0ZWQgb3BlbmluZyBgJWAnKTtcblx0fVxuXHR2YXIgcmVzdWx0ID0gW107XG5cdCRyZXBsYWNlKHN0cmluZywgcmVQcm9wTmFtZSwgZnVuY3Rpb24gKG1hdGNoLCBudW1iZXIsIHF1b3RlLCBzdWJTdHJpbmcpIHtcblx0XHRyZXN1bHRbcmVzdWx0Lmxlbmd0aF0gPSBxdW90ZSA/ICRyZXBsYWNlKHN1YlN0cmluZywgcmVFc2NhcGVDaGFyLCAnJDEnKSA6IG51bWJlciB8fCBtYXRjaDtcblx0fSk7XG5cdHJldHVybiByZXN1bHQ7XG59O1xuLyogZW5kIGFkYXB0YXRpb24gKi9cblxudmFyIGdldEJhc2VJbnRyaW5zaWMgPSBmdW5jdGlvbiBnZXRCYXNlSW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHR2YXIgaW50cmluc2ljTmFtZSA9IG5hbWU7XG5cdHZhciBhbGlhcztcblx0aWYgKGhhc093bihMRUdBQ1lfQUxJQVNFUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHRhbGlhcyA9IExFR0FDWV9BTElBU0VTW2ludHJpbnNpY05hbWVdO1xuXHRcdGludHJpbnNpY05hbWUgPSAnJScgKyBhbGlhc1swXSArICclJztcblx0fVxuXG5cdGlmIChoYXNPd24oSU5UUklOU0lDUywgaW50cmluc2ljTmFtZSkpIHtcblx0XHR2YXIgdmFsdWUgPSBJTlRSSU5TSUNTW2ludHJpbnNpY05hbWVdO1xuXHRcdGlmICh2YWx1ZSA9PT0gbmVlZHNFdmFsKSB7XG5cdFx0XHR2YWx1ZSA9IGRvRXZhbChpbnRyaW5zaWNOYW1lKTtcblx0XHR9XG5cdFx0aWYgKHR5cGVvZiB2YWx1ZSA9PT0gJ3VuZGVmaW5lZCcgJiYgIWFsbG93TWlzc2luZykge1xuXHRcdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyAnICsgbmFtZSArICcgZXhpc3RzLCBidXQgaXMgbm90IGF2YWlsYWJsZS4gUGxlYXNlIGZpbGUgYW4gaXNzdWUhJyk7XG5cdFx0fVxuXG5cdFx0cmV0dXJuIHtcblx0XHRcdGFsaWFzOiBhbGlhcyxcblx0XHRcdG5hbWU6IGludHJpbnNpY05hbWUsXG5cdFx0XHR2YWx1ZTogdmFsdWVcblx0XHR9O1xuXHR9XG5cblx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignaW50cmluc2ljICcgKyBuYW1lICsgJyBkb2VzIG5vdCBleGlzdCEnKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gR2V0SW50cmluc2ljKG5hbWUsIGFsbG93TWlzc2luZykge1xuXHRpZiAodHlwZW9mIG5hbWUgIT09ICdzdHJpbmcnIHx8IG5hbWUubGVuZ3RoID09PSAwKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2ludHJpbnNpYyBuYW1lIG11c3QgYmUgYSBub24tZW1wdHkgc3RyaW5nJyk7XG5cdH1cblx0aWYgKGFyZ3VtZW50cy5sZW5ndGggPiAxICYmIHR5cGVvZiBhbGxvd01pc3NpbmcgIT09ICdib29sZWFuJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdcImFsbG93TWlzc2luZ1wiIGFyZ3VtZW50IG11c3QgYmUgYSBib29sZWFuJyk7XG5cdH1cblxuXHRpZiAoJGV4ZWMoL14lP1teJV0qJT8kLywgbmFtZSkgPT09IG51bGwpIHtcblx0XHR0aHJvdyBuZXcgJFN5bnRheEVycm9yKCdgJWAgbWF5IG5vdCBiZSBwcmVzZW50IGFueXdoZXJlIGJ1dCBhdCB0aGUgYmVnaW5uaW5nIGFuZCBlbmQgb2YgdGhlIGludHJpbnNpYyBuYW1lJyk7XG5cdH1cblx0dmFyIHBhcnRzID0gc3RyaW5nVG9QYXRoKG5hbWUpO1xuXHR2YXIgaW50cmluc2ljQmFzZU5hbWUgPSBwYXJ0cy5sZW5ndGggPiAwID8gcGFydHNbMF0gOiAnJztcblxuXHR2YXIgaW50cmluc2ljID0gZ2V0QmFzZUludHJpbnNpYygnJScgKyBpbnRyaW5zaWNCYXNlTmFtZSArICclJywgYWxsb3dNaXNzaW5nKTtcblx0dmFyIGludHJpbnNpY1JlYWxOYW1lID0gaW50cmluc2ljLm5hbWU7XG5cdHZhciB2YWx1ZSA9IGludHJpbnNpYy52YWx1ZTtcblx0dmFyIHNraXBGdXJ0aGVyQ2FjaGluZyA9IGZhbHNlO1xuXG5cdHZhciBhbGlhcyA9IGludHJpbnNpYy5hbGlhcztcblx0aWYgKGFsaWFzKSB7XG5cdFx0aW50cmluc2ljQmFzZU5hbWUgPSBhbGlhc1swXTtcblx0XHQkc3BsaWNlQXBwbHkocGFydHMsICRjb25jYXQoWzAsIDFdLCBhbGlhcykpO1xuXHR9XG5cblx0Zm9yICh2YXIgaSA9IDEsIGlzT3duID0gdHJ1ZTsgaSA8IHBhcnRzLmxlbmd0aDsgaSArPSAxKSB7XG5cdFx0dmFyIHBhcnQgPSBwYXJ0c1tpXTtcblx0XHR2YXIgZmlyc3QgPSAkc3RyU2xpY2UocGFydCwgMCwgMSk7XG5cdFx0dmFyIGxhc3QgPSAkc3RyU2xpY2UocGFydCwgLTEpO1xuXHRcdGlmIChcblx0XHRcdChcblx0XHRcdFx0KGZpcnN0ID09PSAnXCInIHx8IGZpcnN0ID09PSBcIidcIiB8fCBmaXJzdCA9PT0gJ2AnKVxuXHRcdFx0XHR8fCAobGFzdCA9PT0gJ1wiJyB8fCBsYXN0ID09PSBcIidcIiB8fCBsYXN0ID09PSAnYCcpXG5cdFx0XHQpXG5cdFx0XHQmJiBmaXJzdCAhPT0gbGFzdFxuXHRcdCkge1xuXHRcdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcigncHJvcGVydHkgbmFtZXMgd2l0aCBxdW90ZXMgbXVzdCBoYXZlIG1hdGNoaW5nIHF1b3RlcycpO1xuXHRcdH1cblx0XHRpZiAocGFydCA9PT0gJ2NvbnN0cnVjdG9yJyB8fCAhaXNPd24pIHtcblx0XHRcdHNraXBGdXJ0aGVyQ2FjaGluZyA9IHRydWU7XG5cdFx0fVxuXG5cdFx0aW50cmluc2ljQmFzZU5hbWUgKz0gJy4nICsgcGFydDtcblx0XHRpbnRyaW5zaWNSZWFsTmFtZSA9ICclJyArIGludHJpbnNpY0Jhc2VOYW1lICsgJyUnO1xuXG5cdFx0aWYgKGhhc093bihJTlRSSU5TSUNTLCBpbnRyaW5zaWNSZWFsTmFtZSkpIHtcblx0XHRcdHZhbHVlID0gSU5UUklOU0lDU1tpbnRyaW5zaWNSZWFsTmFtZV07XG5cdFx0fSBlbHNlIGlmICh2YWx1ZSAhPSBudWxsKSB7XG5cdFx0XHRpZiAoIShwYXJ0IGluIHZhbHVlKSkge1xuXHRcdFx0XHRpZiAoIWFsbG93TWlzc2luZykge1xuXHRcdFx0XHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdiYXNlIGludHJpbnNpYyBmb3IgJyArIG5hbWUgKyAnIGV4aXN0cywgYnV0IHRoZSBwcm9wZXJ0eSBpcyBub3QgYXZhaWxhYmxlLicpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdHJldHVybiB2b2lkIHVuZGVmaW5lZDtcblx0XHRcdH1cblx0XHRcdGlmICgkZ09QRCAmJiAoaSArIDEpID49IHBhcnRzLmxlbmd0aCkge1xuXHRcdFx0XHR2YXIgZGVzYyA9ICRnT1BEKHZhbHVlLCBwYXJ0KTtcblx0XHRcdFx0aXNPd24gPSAhIWRlc2M7XG5cblx0XHRcdFx0Ly8gQnkgY29udmVudGlvbiwgd2hlbiBhIGRhdGEgcHJvcGVydHkgaXMgY29udmVydGVkIHRvIGFuIGFjY2Vzc29yXG5cdFx0XHRcdC8vIHByb3BlcnR5IHRvIGVtdWxhdGUgYSBkYXRhIHByb3BlcnR5IHRoYXQgZG9lcyBub3Qgc3VmZmVyIGZyb21cblx0XHRcdFx0Ly8gdGhlIG92ZXJyaWRlIG1pc3Rha2UsIHRoYXQgYWNjZXNzb3IncyBnZXR0ZXIgaXMgbWFya2VkIHdpdGhcblx0XHRcdFx0Ly8gYW4gYG9yaWdpbmFsVmFsdWVgIHByb3BlcnR5LiBIZXJlLCB3aGVuIHdlIGRldGVjdCB0aGlzLCB3ZVxuXHRcdFx0XHQvLyB1cGhvbGQgdGhlIGlsbHVzaW9uIGJ5IHByZXRlbmRpbmcgdG8gc2VlIHRoYXQgb3JpZ2luYWwgZGF0YVxuXHRcdFx0XHQvLyBwcm9wZXJ0eSwgaS5lLiwgcmV0dXJuaW5nIHRoZSB2YWx1ZSByYXRoZXIgdGhhbiB0aGUgZ2V0dGVyXG5cdFx0XHRcdC8vIGl0c2VsZi5cblx0XHRcdFx0aWYgKGlzT3duICYmICdnZXQnIGluIGRlc2MgJiYgISgnb3JpZ2luYWxWYWx1ZScgaW4gZGVzYy5nZXQpKSB7XG5cdFx0XHRcdFx0dmFsdWUgPSBkZXNjLmdldDtcblx0XHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0XHR2YWx1ZSA9IHZhbHVlW3BhcnRdO1xuXHRcdFx0XHR9XG5cdFx0XHR9IGVsc2Uge1xuXHRcdFx0XHRpc093biA9IGhhc093bih2YWx1ZSwgcGFydCk7XG5cdFx0XHRcdHZhbHVlID0gdmFsdWVbcGFydF07XG5cdFx0XHR9XG5cblx0XHRcdGlmIChpc093biAmJiAhc2tpcEZ1cnRoZXJDYWNoaW5nKSB7XG5cdFx0XHRcdElOVFJJTlNJQ1NbaW50cmluc2ljUmVhbE5hbWVdID0gdmFsdWU7XG5cdFx0XHR9XG5cdFx0fVxuXHR9XG5cdHJldHVybiB2YWx1ZTtcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpfSAqL1xudmFyICRkZWZpbmVQcm9wZXJ0eSA9IEdldEludHJpbnNpYygnJU9iamVjdC5kZWZpbmVQcm9wZXJ0eSUnLCB0cnVlKSB8fCBmYWxzZTtcbmlmICgkZGVmaW5lUHJvcGVydHkpIHtcblx0dHJ5IHtcblx0XHQkZGVmaW5lUHJvcGVydHkoe30sICdhJywgeyB2YWx1ZTogMSB9KTtcblx0fSBjYXRjaCAoZSkge1xuXHRcdC8vIElFIDggaGFzIGEgYnJva2VuIGRlZmluZVByb3BlcnR5XG5cdFx0JGRlZmluZVByb3BlcnR5ID0gZmFsc2U7XG5cdH1cbn1cblxubW9kdWxlLmV4cG9ydHMgPSAkZGVmaW5lUHJvcGVydHk7XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgR2V0SW50cmluc2ljID0gcmVxdWlyZSgnZ2V0LWludHJpbnNpYycpO1xuXG52YXIgJGdPUEQgPSBHZXRJbnRyaW5zaWMoJyVPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yJScsIHRydWUpO1xuXG5pZiAoJGdPUEQpIHtcblx0dHJ5IHtcblx0XHQkZ09QRChbXSwgJ2xlbmd0aCcpO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Ly8gSUUgOCBoYXMgYSBicm9rZW4gZ09QRFxuXHRcdCRnT1BEID0gbnVsbDtcblx0fVxufVxuXG5tb2R1bGUuZXhwb3J0cyA9ICRnT1BEO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyICRkZWZpbmVQcm9wZXJ0eSA9IHJlcXVpcmUoJ2VzLWRlZmluZS1wcm9wZXJ0eScpO1xuXG52YXIgJFN5bnRheEVycm9yID0gcmVxdWlyZSgnZXMtZXJyb3JzL3N5bnRheCcpO1xudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xuXG52YXIgZ29wZCA9IHJlcXVpcmUoJ2dvcGQnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gZGVmaW5lRGF0YVByb3BlcnR5KFxuXHRvYmosXG5cdHByb3BlcnR5LFxuXHR2YWx1ZVxuKSB7XG5cdGlmICghb2JqIHx8ICh0eXBlb2Ygb2JqICE9PSAnb2JqZWN0JyAmJiB0eXBlb2Ygb2JqICE9PSAnZnVuY3Rpb24nKSkge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgb2JqYCBtdXN0IGJlIGFuIG9iamVjdCBvciBhIGZ1bmN0aW9uYCcpO1xuXHR9XG5cdGlmICh0eXBlb2YgcHJvcGVydHkgIT09ICdzdHJpbmcnICYmIHR5cGVvZiBwcm9wZXJ0eSAhPT0gJ3N5bWJvbCcpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYHByb3BlcnR5YCBtdXN0IGJlIGEgc3RyaW5nIG9yIGEgc3ltYm9sYCcpO1xuXHR9XG5cdGlmIChhcmd1bWVudHMubGVuZ3RoID4gMyAmJiB0eXBlb2YgYXJndW1lbnRzWzNdICE9PSAnYm9vbGVhbicgJiYgYXJndW1lbnRzWzNdICE9PSBudWxsKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2Bub25FbnVtZXJhYmxlYCwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYSBib29sZWFuIG9yIG51bGwnKTtcblx0fVxuXHRpZiAoYXJndW1lbnRzLmxlbmd0aCA+IDQgJiYgdHlwZW9mIGFyZ3VtZW50c1s0XSAhPT0gJ2Jvb2xlYW4nICYmIGFyZ3VtZW50c1s0XSAhPT0gbnVsbCkge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdgbm9uV3JpdGFibGVgLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIGJvb2xlYW4gb3IgbnVsbCcpO1xuXHR9XG5cdGlmIChhcmd1bWVudHMubGVuZ3RoID4gNSAmJiB0eXBlb2YgYXJndW1lbnRzWzVdICE9PSAnYm9vbGVhbicgJiYgYXJndW1lbnRzWzVdICE9PSBudWxsKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2Bub25Db25maWd1cmFibGVgLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBhIGJvb2xlYW4gb3IgbnVsbCcpO1xuXHR9XG5cdGlmIChhcmd1bWVudHMubGVuZ3RoID4gNiAmJiB0eXBlb2YgYXJndW1lbnRzWzZdICE9PSAnYm9vbGVhbicpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYGxvb3NlYCwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYSBib29sZWFuJyk7XG5cdH1cblxuXHR2YXIgbm9uRW51bWVyYWJsZSA9IGFyZ3VtZW50cy5sZW5ndGggPiAzID8gYXJndW1lbnRzWzNdIDogbnVsbDtcblx0dmFyIG5vbldyaXRhYmxlID0gYXJndW1lbnRzLmxlbmd0aCA+IDQgPyBhcmd1bWVudHNbNF0gOiBudWxsO1xuXHR2YXIgbm9uQ29uZmlndXJhYmxlID0gYXJndW1lbnRzLmxlbmd0aCA+IDUgPyBhcmd1bWVudHNbNV0gOiBudWxsO1xuXHR2YXIgbG9vc2UgPSBhcmd1bWVudHMubGVuZ3RoID4gNiA/IGFyZ3VtZW50c1s2XSA6IGZhbHNlO1xuXG5cdC8qIEB0eXBlIHtmYWxzZSB8IFR5cGVkUHJvcGVydHlEZXNjcmlwdG9yPHVua25vd24+fSAqL1xuXHR2YXIgZGVzYyA9ICEhZ29wZCAmJiBnb3BkKG9iaiwgcHJvcGVydHkpO1xuXG5cdGlmICgkZGVmaW5lUHJvcGVydHkpIHtcblx0XHQkZGVmaW5lUHJvcGVydHkob2JqLCBwcm9wZXJ0eSwge1xuXHRcdFx0Y29uZmlndXJhYmxlOiBub25Db25maWd1cmFibGUgPT09IG51bGwgJiYgZGVzYyA/IGRlc2MuY29uZmlndXJhYmxlIDogIW5vbkNvbmZpZ3VyYWJsZSxcblx0XHRcdGVudW1lcmFibGU6IG5vbkVudW1lcmFibGUgPT09IG51bGwgJiYgZGVzYyA/IGRlc2MuZW51bWVyYWJsZSA6ICFub25FbnVtZXJhYmxlLFxuXHRcdFx0dmFsdWU6IHZhbHVlLFxuXHRcdFx0d3JpdGFibGU6IG5vbldyaXRhYmxlID09PSBudWxsICYmIGRlc2MgPyBkZXNjLndyaXRhYmxlIDogIW5vbldyaXRhYmxlXG5cdFx0fSk7XG5cdH0gZWxzZSBpZiAobG9vc2UgfHwgKCFub25FbnVtZXJhYmxlICYmICFub25Xcml0YWJsZSAmJiAhbm9uQ29uZmlndXJhYmxlKSkge1xuXHRcdC8vIG11c3QgZmFsbCBiYWNrIHRvIFtbU2V0XV0sIGFuZCB3YXMgbm90IGV4cGxpY2l0bHkgYXNrZWQgdG8gbWFrZSBub24tZW51bWVyYWJsZSwgbm9uLXdyaXRhYmxlLCBvciBub24tY29uZmlndXJhYmxlXG5cdFx0b2JqW3Byb3BlcnR5XSA9IHZhbHVlOyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXBhcmFtLXJlYXNzaWduXG5cdH0gZWxzZSB7XG5cdFx0dGhyb3cgbmV3ICRTeW50YXhFcnJvcignVGhpcyBlbnZpcm9ubWVudCBkb2VzIG5vdCBzdXBwb3J0IGRlZmluaW5nIGEgcHJvcGVydHkgYXMgbm9uLWNvbmZpZ3VyYWJsZSwgbm9uLXdyaXRhYmxlLCBvciBub24tZW51bWVyYWJsZS4nKTtcblx0fVxufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciAkZGVmaW5lUHJvcGVydHkgPSByZXF1aXJlKCdlcy1kZWZpbmUtcHJvcGVydHknKTtcblxudmFyIGhhc1Byb3BlcnR5RGVzY3JpcHRvcnMgPSBmdW5jdGlvbiBoYXNQcm9wZXJ0eURlc2NyaXB0b3JzKCkge1xuXHRyZXR1cm4gISEkZGVmaW5lUHJvcGVydHk7XG59O1xuXG5oYXNQcm9wZXJ0eURlc2NyaXB0b3JzLmhhc0FycmF5TGVuZ3RoRGVmaW5lQnVnID0gZnVuY3Rpb24gaGFzQXJyYXlMZW5ndGhEZWZpbmVCdWcoKSB7XG5cdC8vIG5vZGUgdjAuNiBoYXMgYSBidWcgd2hlcmUgYXJyYXkgbGVuZ3RocyBjYW4gYmUgU2V0IGJ1dCBub3QgRGVmaW5lZFxuXHRpZiAoISRkZWZpbmVQcm9wZXJ0eSkge1xuXHRcdHJldHVybiBudWxsO1xuXHR9XG5cdHRyeSB7XG5cdFx0cmV0dXJuICRkZWZpbmVQcm9wZXJ0eShbXSwgJ2xlbmd0aCcsIHsgdmFsdWU6IDEgfSkubGVuZ3RoICE9PSAxO1xuXHR9IGNhdGNoIChlKSB7XG5cdFx0Ly8gSW4gRmlyZWZveCA0LTIyLCBkZWZpbmluZyBsZW5ndGggb24gYW4gYXJyYXkgdGhyb3dzIGFuIGV4Y2VwdGlvbi5cblx0XHRyZXR1cm4gdHJ1ZTtcblx0fVxufTtcblxubW9kdWxlLmV4cG9ydHMgPSBoYXNQcm9wZXJ0eURlc2NyaXB0b3JzO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIEdldEludHJpbnNpYyA9IHJlcXVpcmUoJ2dldC1pbnRyaW5zaWMnKTtcbnZhciBkZWZpbmUgPSByZXF1aXJlKCdkZWZpbmUtZGF0YS1wcm9wZXJ0eScpO1xudmFyIGhhc0Rlc2NyaXB0b3JzID0gcmVxdWlyZSgnaGFzLXByb3BlcnR5LWRlc2NyaXB0b3JzJykoKTtcbnZhciBnT1BEID0gcmVxdWlyZSgnZ29wZCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJGZsb29yID0gR2V0SW50cmluc2ljKCclTWF0aC5mbG9vciUnKTtcblxuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKX0gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gc2V0RnVuY3Rpb25MZW5ndGgoZm4sIGxlbmd0aCkge1xuXHRpZiAodHlwZW9mIGZuICE9PSAnZnVuY3Rpb24nKSB7XG5cdFx0dGhyb3cgbmV3ICRUeXBlRXJyb3IoJ2BmbmAgaXMgbm90IGEgZnVuY3Rpb24nKTtcblx0fVxuXHRpZiAodHlwZW9mIGxlbmd0aCAhPT0gJ251bWJlcicgfHwgbGVuZ3RoIDwgMCB8fCBsZW5ndGggPiAweEZGRkZGRkZGIHx8ICRmbG9vcihsZW5ndGgpICE9PSBsZW5ndGgpIHtcblx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignYGxlbmd0aGAgbXVzdCBiZSBhIHBvc2l0aXZlIDMyLWJpdCBpbnRlZ2VyJyk7XG5cdH1cblxuXHR2YXIgbG9vc2UgPSBhcmd1bWVudHMubGVuZ3RoID4gMiAmJiAhIWFyZ3VtZW50c1syXTtcblxuXHR2YXIgZnVuY3Rpb25MZW5ndGhJc0NvbmZpZ3VyYWJsZSA9IHRydWU7XG5cdHZhciBmdW5jdGlvbkxlbmd0aElzV3JpdGFibGUgPSB0cnVlO1xuXHRpZiAoJ2xlbmd0aCcgaW4gZm4gJiYgZ09QRCkge1xuXHRcdHZhciBkZXNjID0gZ09QRChmbiwgJ2xlbmd0aCcpO1xuXHRcdGlmIChkZXNjICYmICFkZXNjLmNvbmZpZ3VyYWJsZSkge1xuXHRcdFx0ZnVuY3Rpb25MZW5ndGhJc0NvbmZpZ3VyYWJsZSA9IGZhbHNlO1xuXHRcdH1cblx0XHRpZiAoZGVzYyAmJiAhZGVzYy53cml0YWJsZSkge1xuXHRcdFx0ZnVuY3Rpb25MZW5ndGhJc1dyaXRhYmxlID0gZmFsc2U7XG5cdFx0fVxuXHR9XG5cblx0aWYgKGZ1bmN0aW9uTGVuZ3RoSXNDb25maWd1cmFibGUgfHwgZnVuY3Rpb25MZW5ndGhJc1dyaXRhYmxlIHx8ICFsb29zZSkge1xuXHRcdGlmIChoYXNEZXNjcmlwdG9ycykge1xuXHRcdFx0ZGVmaW5lKC8qKiBAdHlwZSB7UGFyYW1ldGVyczxkZWZpbmU+WzBdfSAqLyAoZm4pLCAnbGVuZ3RoJywgbGVuZ3RoLCB0cnVlLCB0cnVlKTtcblx0XHR9IGVsc2Uge1xuXHRcdFx0ZGVmaW5lKC8qKiBAdHlwZSB7UGFyYW1ldGVyczxkZWZpbmU+WzBdfSAqLyAoZm4pLCAnbGVuZ3RoJywgbGVuZ3RoKTtcblx0XHR9XG5cdH1cblx0cmV0dXJuIGZuO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBiaW5kID0gcmVxdWlyZSgnZnVuY3Rpb24tYmluZCcpO1xudmFyIEdldEludHJpbnNpYyA9IHJlcXVpcmUoJ2dldC1pbnRyaW5zaWMnKTtcbnZhciBzZXRGdW5jdGlvbkxlbmd0aCA9IHJlcXVpcmUoJ3NldC1mdW5jdGlvbi1sZW5ndGgnKTtcblxudmFyICRUeXBlRXJyb3IgPSByZXF1aXJlKCdlcy1lcnJvcnMvdHlwZScpO1xudmFyICRhcHBseSA9IEdldEludHJpbnNpYygnJUZ1bmN0aW9uLnByb3RvdHlwZS5hcHBseSUnKTtcbnZhciAkY2FsbCA9IEdldEludHJpbnNpYygnJUZ1bmN0aW9uLnByb3RvdHlwZS5jYWxsJScpO1xudmFyICRyZWZsZWN0QXBwbHkgPSBHZXRJbnRyaW5zaWMoJyVSZWZsZWN0LmFwcGx5JScsIHRydWUpIHx8IGJpbmQuY2FsbCgkY2FsbCwgJGFwcGx5KTtcblxudmFyICRkZWZpbmVQcm9wZXJ0eSA9IHJlcXVpcmUoJ2VzLWRlZmluZS1wcm9wZXJ0eScpO1xudmFyICRtYXggPSBHZXRJbnRyaW5zaWMoJyVNYXRoLm1heCUnKTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiBjYWxsQmluZChvcmlnaW5hbEZ1bmN0aW9uKSB7XG5cdGlmICh0eXBlb2Ygb3JpZ2luYWxGdW5jdGlvbiAhPT0gJ2Z1bmN0aW9uJykge1xuXHRcdHRocm93IG5ldyAkVHlwZUVycm9yKCdhIGZ1bmN0aW9uIGlzIHJlcXVpcmVkJyk7XG5cdH1cblx0dmFyIGZ1bmMgPSAkcmVmbGVjdEFwcGx5KGJpbmQsICRjYWxsLCBhcmd1bWVudHMpO1xuXHRyZXR1cm4gc2V0RnVuY3Rpb25MZW5ndGgoXG5cdFx0ZnVuYyxcblx0XHQxICsgJG1heCgwLCBvcmlnaW5hbEZ1bmN0aW9uLmxlbmd0aCAtIChhcmd1bWVudHMubGVuZ3RoIC0gMSkpLFxuXHRcdHRydWVcblx0KTtcbn07XG5cbnZhciBhcHBseUJpbmQgPSBmdW5jdGlvbiBhcHBseUJpbmQoKSB7XG5cdHJldHVybiAkcmVmbGVjdEFwcGx5KGJpbmQsICRhcHBseSwgYXJndW1lbnRzKTtcbn07XG5cbmlmICgkZGVmaW5lUHJvcGVydHkpIHtcblx0JGRlZmluZVByb3BlcnR5KG1vZHVsZS5leHBvcnRzLCAnYXBwbHknLCB7IHZhbHVlOiBhcHBseUJpbmQgfSk7XG59IGVsc2Uge1xuXHRtb2R1bGUuZXhwb3J0cy5hcHBseSA9IGFwcGx5QmluZDtcbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG5cbnZhciBjYWxsQmluZCA9IHJlcXVpcmUoJy4vJyk7XG5cbnZhciAkaW5kZXhPZiA9IGNhbGxCaW5kKEdldEludHJpbnNpYygnU3RyaW5nLnByb3RvdHlwZS5pbmRleE9mJykpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGNhbGxCb3VuZEludHJpbnNpYyhuYW1lLCBhbGxvd01pc3NpbmcpIHtcblx0dmFyIGludHJpbnNpYyA9IEdldEludHJpbnNpYyhuYW1lLCAhIWFsbG93TWlzc2luZyk7XG5cdGlmICh0eXBlb2YgaW50cmluc2ljID09PSAnZnVuY3Rpb24nICYmICRpbmRleE9mKG5hbWUsICcucHJvdG90eXBlLicpID4gLTEpIHtcblx0XHRyZXR1cm4gY2FsbEJpbmQoaW50cmluc2ljKTtcblx0fVxuXHRyZXR1cm4gaW50cmluc2ljO1xufTtcbiIsICJtb2R1bGUuZXhwb3J0cyA9IHJlcXVpcmUoJ3V0aWwnKS5pbnNwZWN0O1xuIiwgInZhciBoYXNNYXAgPSB0eXBlb2YgTWFwID09PSAnZnVuY3Rpb24nICYmIE1hcC5wcm90b3R5cGU7XG52YXIgbWFwU2l6ZURlc2NyaXB0b3IgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yICYmIGhhc01hcCA/IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoTWFwLnByb3RvdHlwZSwgJ3NpemUnKSA6IG51bGw7XG52YXIgbWFwU2l6ZSA9IGhhc01hcCAmJiBtYXBTaXplRGVzY3JpcHRvciAmJiB0eXBlb2YgbWFwU2l6ZURlc2NyaXB0b3IuZ2V0ID09PSAnZnVuY3Rpb24nID8gbWFwU2l6ZURlc2NyaXB0b3IuZ2V0IDogbnVsbDtcbnZhciBtYXBGb3JFYWNoID0gaGFzTWFwICYmIE1hcC5wcm90b3R5cGUuZm9yRWFjaDtcbnZhciBoYXNTZXQgPSB0eXBlb2YgU2V0ID09PSAnZnVuY3Rpb24nICYmIFNldC5wcm90b3R5cGU7XG52YXIgc2V0U2l6ZURlc2NyaXB0b3IgPSBPYmplY3QuZ2V0T3duUHJvcGVydHlEZXNjcmlwdG9yICYmIGhhc1NldCA/IE9iamVjdC5nZXRPd25Qcm9wZXJ0eURlc2NyaXB0b3IoU2V0LnByb3RvdHlwZSwgJ3NpemUnKSA6IG51bGw7XG52YXIgc2V0U2l6ZSA9IGhhc1NldCAmJiBzZXRTaXplRGVzY3JpcHRvciAmJiB0eXBlb2Ygc2V0U2l6ZURlc2NyaXB0b3IuZ2V0ID09PSAnZnVuY3Rpb24nID8gc2V0U2l6ZURlc2NyaXB0b3IuZ2V0IDogbnVsbDtcbnZhciBzZXRGb3JFYWNoID0gaGFzU2V0ICYmIFNldC5wcm90b3R5cGUuZm9yRWFjaDtcbnZhciBoYXNXZWFrTWFwID0gdHlwZW9mIFdlYWtNYXAgPT09ICdmdW5jdGlvbicgJiYgV2Vha01hcC5wcm90b3R5cGU7XG52YXIgd2Vha01hcEhhcyA9IGhhc1dlYWtNYXAgPyBXZWFrTWFwLnByb3RvdHlwZS5oYXMgOiBudWxsO1xudmFyIGhhc1dlYWtTZXQgPSB0eXBlb2YgV2Vha1NldCA9PT0gJ2Z1bmN0aW9uJyAmJiBXZWFrU2V0LnByb3RvdHlwZTtcbnZhciB3ZWFrU2V0SGFzID0gaGFzV2Vha1NldCA/IFdlYWtTZXQucHJvdG90eXBlLmhhcyA6IG51bGw7XG52YXIgaGFzV2Vha1JlZiA9IHR5cGVvZiBXZWFrUmVmID09PSAnZnVuY3Rpb24nICYmIFdlYWtSZWYucHJvdG90eXBlO1xudmFyIHdlYWtSZWZEZXJlZiA9IGhhc1dlYWtSZWYgPyBXZWFrUmVmLnByb3RvdHlwZS5kZXJlZiA6IG51bGw7XG52YXIgYm9vbGVhblZhbHVlT2YgPSBCb29sZWFuLnByb3RvdHlwZS52YWx1ZU9mO1xudmFyIG9iamVjdFRvU3RyaW5nID0gT2JqZWN0LnByb3RvdHlwZS50b1N0cmluZztcbnZhciBmdW5jdGlvblRvU3RyaW5nID0gRnVuY3Rpb24ucHJvdG90eXBlLnRvU3RyaW5nO1xudmFyICRtYXRjaCA9IFN0cmluZy5wcm90b3R5cGUubWF0Y2g7XG52YXIgJHNsaWNlID0gU3RyaW5nLnByb3RvdHlwZS5zbGljZTtcbnZhciAkcmVwbGFjZSA9IFN0cmluZy5wcm90b3R5cGUucmVwbGFjZTtcbnZhciAkdG9VcHBlckNhc2UgPSBTdHJpbmcucHJvdG90eXBlLnRvVXBwZXJDYXNlO1xudmFyICR0b0xvd2VyQ2FzZSA9IFN0cmluZy5wcm90b3R5cGUudG9Mb3dlckNhc2U7XG52YXIgJHRlc3QgPSBSZWdFeHAucHJvdG90eXBlLnRlc3Q7XG52YXIgJGNvbmNhdCA9IEFycmF5LnByb3RvdHlwZS5jb25jYXQ7XG52YXIgJGpvaW4gPSBBcnJheS5wcm90b3R5cGUuam9pbjtcbnZhciAkYXJyU2xpY2UgPSBBcnJheS5wcm90b3R5cGUuc2xpY2U7XG52YXIgJGZsb29yID0gTWF0aC5mbG9vcjtcbnZhciBiaWdJbnRWYWx1ZU9mID0gdHlwZW9mIEJpZ0ludCA9PT0gJ2Z1bmN0aW9uJyA/IEJpZ0ludC5wcm90b3R5cGUudmFsdWVPZiA6IG51bGw7XG52YXIgZ09QUyA9IE9iamVjdC5nZXRPd25Qcm9wZXJ0eVN5bWJvbHM7XG52YXIgc3ltVG9TdHJpbmcgPSB0eXBlb2YgU3ltYm9sID09PSAnZnVuY3Rpb24nICYmIHR5cGVvZiBTeW1ib2wuaXRlcmF0b3IgPT09ICdzeW1ib2wnID8gU3ltYm9sLnByb3RvdHlwZS50b1N0cmluZyA6IG51bGw7XG52YXIgaGFzU2hhbW1lZFN5bWJvbHMgPSB0eXBlb2YgU3ltYm9sID09PSAnZnVuY3Rpb24nICYmIHR5cGVvZiBTeW1ib2wuaXRlcmF0b3IgPT09ICdvYmplY3QnO1xuLy8gaWUsIGBoYXMtdG9zdHJpbmd0YWcvc2hhbXNcbnZhciB0b1N0cmluZ1RhZyA9IHR5cGVvZiBTeW1ib2wgPT09ICdmdW5jdGlvbicgJiYgU3ltYm9sLnRvU3RyaW5nVGFnICYmICh0eXBlb2YgU3ltYm9sLnRvU3RyaW5nVGFnID09PSBoYXNTaGFtbWVkU3ltYm9scyA/ICdvYmplY3QnIDogJ3N5bWJvbCcpXG4gICAgPyBTeW1ib2wudG9TdHJpbmdUYWdcbiAgICA6IG51bGw7XG52YXIgaXNFbnVtZXJhYmxlID0gT2JqZWN0LnByb3RvdHlwZS5wcm9wZXJ0eUlzRW51bWVyYWJsZTtcblxudmFyIGdQTyA9ICh0eXBlb2YgUmVmbGVjdCA9PT0gJ2Z1bmN0aW9uJyA/IFJlZmxlY3QuZ2V0UHJvdG90eXBlT2YgOiBPYmplY3QuZ2V0UHJvdG90eXBlT2YpIHx8IChcbiAgICBbXS5fX3Byb3RvX18gPT09IEFycmF5LnByb3RvdHlwZSAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXByb3RvXG4gICAgICAgID8gZnVuY3Rpb24gKE8pIHtcbiAgICAgICAgICAgIHJldHVybiBPLl9fcHJvdG9fXzsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1wcm90b1xuICAgICAgICB9XG4gICAgICAgIDogbnVsbFxuKTtcblxuZnVuY3Rpb24gYWRkTnVtZXJpY1NlcGFyYXRvcihudW0sIHN0cikge1xuICAgIGlmIChcbiAgICAgICAgbnVtID09PSBJbmZpbml0eVxuICAgICAgICB8fCBudW0gPT09IC1JbmZpbml0eVxuICAgICAgICB8fCBudW0gIT09IG51bVxuICAgICAgICB8fCAobnVtICYmIG51bSA+IC0xMDAwICYmIG51bSA8IDEwMDApXG4gICAgICAgIHx8ICR0ZXN0LmNhbGwoL2UvLCBzdHIpXG4gICAgKSB7XG4gICAgICAgIHJldHVybiBzdHI7XG4gICAgfVxuICAgIHZhciBzZXBSZWdleCA9IC9bMC05XSg/PSg/OlswLTldezN9KSsoPyFbMC05XSkpL2c7XG4gICAgaWYgKHR5cGVvZiBudW0gPT09ICdudW1iZXInKSB7XG4gICAgICAgIHZhciBpbnQgPSBudW0gPCAwID8gLSRmbG9vcigtbnVtKSA6ICRmbG9vcihudW0pOyAvLyB0cnVuYyhudW0pXG4gICAgICAgIGlmIChpbnQgIT09IG51bSkge1xuICAgICAgICAgICAgdmFyIGludFN0ciA9IFN0cmluZyhpbnQpO1xuICAgICAgICAgICAgdmFyIGRlYyA9ICRzbGljZS5jYWxsKHN0ciwgaW50U3RyLmxlbmd0aCArIDEpO1xuICAgICAgICAgICAgcmV0dXJuICRyZXBsYWNlLmNhbGwoaW50U3RyLCBzZXBSZWdleCwgJyQmXycpICsgJy4nICsgJHJlcGxhY2UuY2FsbCgkcmVwbGFjZS5jYWxsKGRlYywgLyhbMC05XXszfSkvZywgJyQmXycpLCAvXyQvLCAnJyk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgcmV0dXJuICRyZXBsYWNlLmNhbGwoc3RyLCBzZXBSZWdleCwgJyQmXycpO1xufVxuXG52YXIgdXRpbEluc3BlY3QgPSByZXF1aXJlKCcuL3V0aWwuaW5zcGVjdCcpO1xudmFyIGluc3BlY3RDdXN0b20gPSB1dGlsSW5zcGVjdC5jdXN0b207XG52YXIgaW5zcGVjdFN5bWJvbCA9IGlzU3ltYm9sKGluc3BlY3RDdXN0b20pID8gaW5zcGVjdEN1c3RvbSA6IG51bGw7XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gaW5zcGVjdF8ob2JqLCBvcHRpb25zLCBkZXB0aCwgc2Vlbikge1xuICAgIHZhciBvcHRzID0gb3B0aW9ucyB8fCB7fTtcblxuICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSAmJiAob3B0cy5xdW90ZVN0eWxlICE9PSAnc2luZ2xlJyAmJiBvcHRzLnF1b3RlU3R5bGUgIT09ICdkb3VibGUnKSkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJxdW90ZVN0eWxlXCIgbXVzdCBiZSBcInNpbmdsZVwiIG9yIFwiZG91YmxlXCInKTtcbiAgICB9XG4gICAgaWYgKFxuICAgICAgICBoYXMob3B0cywgJ21heFN0cmluZ0xlbmd0aCcpICYmICh0eXBlb2Ygb3B0cy5tYXhTdHJpbmdMZW5ndGggPT09ICdudW1iZXInXG4gICAgICAgICAgICA/IG9wdHMubWF4U3RyaW5nTGVuZ3RoIDwgMCAmJiBvcHRzLm1heFN0cmluZ0xlbmd0aCAhPT0gSW5maW5pdHlcbiAgICAgICAgICAgIDogb3B0cy5tYXhTdHJpbmdMZW5ndGggIT09IG51bGxcbiAgICAgICAgKVxuICAgICkge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdvcHRpb24gXCJtYXhTdHJpbmdMZW5ndGhcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYSBwb3NpdGl2ZSBpbnRlZ2VyLCBJbmZpbml0eSwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIHZhciBjdXN0b21JbnNwZWN0ID0gaGFzKG9wdHMsICdjdXN0b21JbnNwZWN0JykgPyBvcHRzLmN1c3RvbUluc3BlY3QgOiB0cnVlO1xuICAgIGlmICh0eXBlb2YgY3VzdG9tSW5zcGVjdCAhPT0gJ2Jvb2xlYW4nICYmIGN1c3RvbUluc3BlY3QgIT09ICdzeW1ib2wnKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImN1c3RvbUluc3BlY3RcIiwgaWYgcHJvdmlkZWQsIG11c3QgYmUgYHRydWVgLCBgZmFsc2VgLCBvciBgXFwnc3ltYm9sXFwnYCcpO1xuICAgIH1cblxuICAgIGlmIChcbiAgICAgICAgaGFzKG9wdHMsICdpbmRlbnQnKVxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gbnVsbFxuICAgICAgICAmJiBvcHRzLmluZGVudCAhPT0gJ1xcdCdcbiAgICAgICAgJiYgIShwYXJzZUludChvcHRzLmluZGVudCwgMTApID09PSBvcHRzLmluZGVudCAmJiBvcHRzLmluZGVudCA+IDApXG4gICAgKSB7XG4gICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ29wdGlvbiBcImluZGVudFwiIG11c3QgYmUgXCJcXFxcdFwiLCBhbiBpbnRlZ2VyID4gMCwgb3IgYG51bGxgJyk7XG4gICAgfVxuICAgIGlmIChoYXMob3B0cywgJ251bWVyaWNTZXBhcmF0b3InKSAmJiB0eXBlb2Ygb3B0cy5udW1lcmljU2VwYXJhdG9yICE9PSAnYm9vbGVhbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignb3B0aW9uIFwibnVtZXJpY1NlcGFyYXRvclwiLCBpZiBwcm92aWRlZCwgbXVzdCBiZSBgdHJ1ZWAgb3IgYGZhbHNlYCcpO1xuICAgIH1cbiAgICB2YXIgbnVtZXJpY1NlcGFyYXRvciA9IG9wdHMubnVtZXJpY1NlcGFyYXRvcjtcblxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICByZXR1cm4gJ3VuZGVmaW5lZCc7XG4gICAgfVxuICAgIGlmIChvYmogPT09IG51bGwpIHtcbiAgICAgICAgcmV0dXJuICdudWxsJztcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdib29sZWFuJykge1xuICAgICAgICByZXR1cm4gb2JqID8gJ3RydWUnIDogJ2ZhbHNlJztcbiAgICB9XG5cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3N0cmluZycpIHtcbiAgICAgICAgcmV0dXJuIGluc3BlY3RTdHJpbmcob2JqLCBvcHRzKTtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdudW1iZXInKSB7XG4gICAgICAgIGlmIChvYmogPT09IDApIHtcbiAgICAgICAgICAgIHJldHVybiBJbmZpbml0eSAvIG9iaiA+IDAgPyAnMCcgOiAnLTAnO1xuICAgICAgICB9XG4gICAgICAgIHZhciBzdHIgPSBTdHJpbmcob2JqKTtcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgc3RyKSA6IHN0cjtcbiAgICB9XG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdiaWdpbnQnKSB7XG4gICAgICAgIHZhciBiaWdJbnRTdHIgPSBTdHJpbmcob2JqKSArICduJztcbiAgICAgICAgcmV0dXJuIG51bWVyaWNTZXBhcmF0b3IgPyBhZGROdW1lcmljU2VwYXJhdG9yKG9iaiwgYmlnSW50U3RyKSA6IGJpZ0ludFN0cjtcbiAgICB9XG5cbiAgICB2YXIgbWF4RGVwdGggPSB0eXBlb2Ygb3B0cy5kZXB0aCA9PT0gJ3VuZGVmaW5lZCcgPyA1IDogb3B0cy5kZXB0aDtcbiAgICBpZiAodHlwZW9mIGRlcHRoID09PSAndW5kZWZpbmVkJykgeyBkZXB0aCA9IDA7IH1cbiAgICBpZiAoZGVwdGggPj0gbWF4RGVwdGggJiYgbWF4RGVwdGggPiAwICYmIHR5cGVvZiBvYmogPT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBpc0FycmF5KG9iaikgPyAnW0FycmF5XScgOiAnW09iamVjdF0nO1xuICAgIH1cblxuICAgIHZhciBpbmRlbnQgPSBnZXRJbmRlbnQob3B0cywgZGVwdGgpO1xuXG4gICAgaWYgKHR5cGVvZiBzZWVuID09PSAndW5kZWZpbmVkJykge1xuICAgICAgICBzZWVuID0gW107XG4gICAgfSBlbHNlIGlmIChpbmRleE9mKHNlZW4sIG9iaikgPj0gMCkge1xuICAgICAgICByZXR1cm4gJ1tDaXJjdWxhcl0nO1xuICAgIH1cblxuICAgIGZ1bmN0aW9uIGluc3BlY3QodmFsdWUsIGZyb20sIG5vSW5kZW50KSB7XG4gICAgICAgIGlmIChmcm9tKSB7XG4gICAgICAgICAgICBzZWVuID0gJGFyclNsaWNlLmNhbGwoc2Vlbik7XG4gICAgICAgICAgICBzZWVuLnB1c2goZnJvbSk7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKG5vSW5kZW50KSB7XG4gICAgICAgICAgICB2YXIgbmV3T3B0cyA9IHtcbiAgICAgICAgICAgICAgICBkZXB0aDogb3B0cy5kZXB0aFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGlmIChoYXMob3B0cywgJ3F1b3RlU3R5bGUnKSkge1xuICAgICAgICAgICAgICAgIG5ld09wdHMucXVvdGVTdHlsZSA9IG9wdHMucXVvdGVTdHlsZTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiBpbnNwZWN0Xyh2YWx1ZSwgbmV3T3B0cywgZGVwdGggKyAxLCBzZWVuKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gaW5zcGVjdF8odmFsdWUsIG9wdHMsIGRlcHRoICsgMSwgc2Vlbik7XG4gICAgfVxuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICdmdW5jdGlvbicgJiYgIWlzUmVnRXhwKG9iaikpIHsgLy8gaW4gb2xkZXIgZW5naW5lcywgcmVnZXhlcyBhcmUgY2FsbGFibGVcbiAgICAgICAgdmFyIG5hbWUgPSBuYW1lT2Yob2JqKTtcbiAgICAgICAgdmFyIGtleXMgPSBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCk7XG4gICAgICAgIHJldHVybiAnW0Z1bmN0aW9uJyArIChuYW1lID8gJzogJyArIG5hbWUgOiAnIChhbm9ueW1vdXMpJykgKyAnXScgKyAoa2V5cy5sZW5ndGggPiAwID8gJyB7ICcgKyAkam9pbi5jYWxsKGtleXMsICcsICcpICsgJyB9JyA6ICcnKTtcbiAgICB9XG4gICAgaWYgKGlzU3ltYm9sKG9iaikpIHtcbiAgICAgICAgdmFyIHN5bVN0cmluZyA9IGhhc1NoYW1tZWRTeW1ib2xzID8gJHJlcGxhY2UuY2FsbChTdHJpbmcob2JqKSwgL14oU3ltYm9sXFwoLipcXCkpX1teKV0qJC8sICckMScpIDogc3ltVG9TdHJpbmcuY2FsbChvYmopO1xuICAgICAgICByZXR1cm4gdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgIWhhc1NoYW1tZWRTeW1ib2xzID8gbWFya0JveGVkKHN5bVN0cmluZykgOiBzeW1TdHJpbmc7XG4gICAgfVxuICAgIGlmIChpc0VsZW1lbnQob2JqKSkge1xuICAgICAgICB2YXIgcyA9ICc8JyArICR0b0xvd2VyQ2FzZS5jYWxsKFN0cmluZyhvYmoubm9kZU5hbWUpKTtcbiAgICAgICAgdmFyIGF0dHJzID0gb2JqLmF0dHJpYnV0ZXMgfHwgW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgYXR0cnMubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHMgKz0gJyAnICsgYXR0cnNbaV0ubmFtZSArICc9JyArIHdyYXBRdW90ZXMocXVvdGUoYXR0cnNbaV0udmFsdWUpLCAnZG91YmxlJywgb3B0cyk7XG4gICAgICAgIH1cbiAgICAgICAgcyArPSAnPic7XG4gICAgICAgIGlmIChvYmouY2hpbGROb2RlcyAmJiBvYmouY2hpbGROb2Rlcy5sZW5ndGgpIHsgcyArPSAnLi4uJzsgfVxuICAgICAgICBzICs9ICc8LycgKyAkdG9Mb3dlckNhc2UuY2FsbChTdHJpbmcob2JqLm5vZGVOYW1lKSkgKyAnPic7XG4gICAgICAgIHJldHVybiBzO1xuICAgIH1cbiAgICBpZiAoaXNBcnJheShvYmopKSB7XG4gICAgICAgIGlmIChvYmoubGVuZ3RoID09PSAwKSB7IHJldHVybiAnW10nOyB9XG4gICAgICAgIHZhciB4cyA9IGFyck9iaktleXMob2JqLCBpbnNwZWN0KTtcbiAgICAgICAgaWYgKGluZGVudCAmJiAhc2luZ2xlTGluZVZhbHVlcyh4cykpIHtcbiAgICAgICAgICAgIHJldHVybiAnWycgKyBpbmRlbnRlZEpvaW4oeHMsIGluZGVudCkgKyAnXSc7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuICdbICcgKyAkam9pbi5jYWxsKHhzLCAnLCAnKSArICcgXSc7XG4gICAgfVxuICAgIGlmIChpc0Vycm9yKG9iaikpIHtcbiAgICAgICAgdmFyIHBhcnRzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICBpZiAoISgnY2F1c2UnIGluIEVycm9yLnByb3RvdHlwZSkgJiYgJ2NhdXNlJyBpbiBvYmogJiYgIWlzRW51bWVyYWJsZS5jYWxsKG9iaiwgJ2NhdXNlJykpIHtcbiAgICAgICAgICAgIHJldHVybiAneyBbJyArIFN0cmluZyhvYmopICsgJ10gJyArICRqb2luLmNhbGwoJGNvbmNhdC5jYWxsKCdbY2F1c2VdOiAnICsgaW5zcGVjdChvYmouY2F1c2UpLCBwYXJ0cyksICcsICcpICsgJyB9JztcbiAgICAgICAgfVxuICAgICAgICBpZiAocGFydHMubGVuZ3RoID09PSAwKSB7IHJldHVybiAnWycgKyBTdHJpbmcob2JqKSArICddJzsgfVxuICAgICAgICByZXR1cm4gJ3sgWycgKyBTdHJpbmcob2JqKSArICddICcgKyAkam9pbi5jYWxsKHBhcnRzLCAnLCAnKSArICcgfSc7XG4gICAgfVxuICAgIGlmICh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiBjdXN0b21JbnNwZWN0KSB7XG4gICAgICAgIGlmIChpbnNwZWN0U3ltYm9sICYmIHR5cGVvZiBvYmpbaW5zcGVjdFN5bWJvbF0gPT09ICdmdW5jdGlvbicgJiYgdXRpbEluc3BlY3QpIHtcbiAgICAgICAgICAgIHJldHVybiB1dGlsSW5zcGVjdChvYmosIHsgZGVwdGg6IG1heERlcHRoIC0gZGVwdGggfSk7XG4gICAgICAgIH0gZWxzZSBpZiAoY3VzdG9tSW5zcGVjdCAhPT0gJ3N5bWJvbCcgJiYgdHlwZW9mIG9iai5pbnNwZWN0ID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgICAgICByZXR1cm4gb2JqLmluc3BlY3QoKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAoaXNNYXAob2JqKSkge1xuICAgICAgICB2YXIgbWFwUGFydHMgPSBbXTtcbiAgICAgICAgaWYgKG1hcEZvckVhY2gpIHtcbiAgICAgICAgICAgIG1hcEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSwga2V5KSB7XG4gICAgICAgICAgICAgICAgbWFwUGFydHMucHVzaChpbnNwZWN0KGtleSwgb2JqLCB0cnVlKSArICcgPT4gJyArIGluc3BlY3QodmFsdWUsIG9iaikpO1xuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIGNvbGxlY3Rpb25PZignTWFwJywgbWFwU2l6ZS5jYWxsKG9iaiksIG1hcFBhcnRzLCBpbmRlbnQpO1xuICAgIH1cbiAgICBpZiAoaXNTZXQob2JqKSkge1xuICAgICAgICB2YXIgc2V0UGFydHMgPSBbXTtcbiAgICAgICAgaWYgKHNldEZvckVhY2gpIHtcbiAgICAgICAgICAgIHNldEZvckVhY2guY2FsbChvYmosIGZ1bmN0aW9uICh2YWx1ZSkge1xuICAgICAgICAgICAgICAgIHNldFBhcnRzLnB1c2goaW5zcGVjdCh2YWx1ZSwgb2JqKSk7XG4gICAgICAgICAgICB9KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gY29sbGVjdGlvbk9mKCdTZXQnLCBzZXRTaXplLmNhbGwob2JqKSwgc2V0UGFydHMsIGluZGVudCk7XG4gICAgfVxuICAgIGlmIChpc1dlYWtNYXAob2JqKSkge1xuICAgICAgICByZXR1cm4gd2Vha0NvbGxlY3Rpb25PZignV2Vha01hcCcpO1xuICAgIH1cbiAgICBpZiAoaXNXZWFrU2V0KG9iaikpIHtcbiAgICAgICAgcmV0dXJuIHdlYWtDb2xsZWN0aW9uT2YoJ1dlYWtTZXQnKTtcbiAgICB9XG4gICAgaWYgKGlzV2Vha1JlZihvYmopKSB7XG4gICAgICAgIHJldHVybiB3ZWFrQ29sbGVjdGlvbk9mKCdXZWFrUmVmJyk7XG4gICAgfVxuICAgIGlmIChpc051bWJlcihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoaW5zcGVjdChOdW1iZXIob2JqKSkpO1xuICAgIH1cbiAgICBpZiAoaXNCaWdJbnQob2JqKSkge1xuICAgICAgICByZXR1cm4gbWFya0JveGVkKGluc3BlY3QoYmlnSW50VmFsdWVPZi5jYWxsKG9iaikpKTtcbiAgICB9XG4gICAgaWYgKGlzQm9vbGVhbihvYmopKSB7XG4gICAgICAgIHJldHVybiBtYXJrQm94ZWQoYm9vbGVhblZhbHVlT2YuY2FsbChvYmopKTtcbiAgICB9XG4gICAgaWYgKGlzU3RyaW5nKG9iaikpIHtcbiAgICAgICAgcmV0dXJuIG1hcmtCb3hlZChpbnNwZWN0KFN0cmluZyhvYmopKSk7XG4gICAgfVxuICAgIC8vIG5vdGU6IGluIElFIDgsIHNvbWV0aW1lcyBgZ2xvYmFsICE9PSB3aW5kb3dgIGJ1dCBib3RoIGFyZSB0aGUgcHJvdG90eXBlcyBvZiBlYWNoIG90aGVyXG4gICAgLyogZXNsaW50LWVudiBicm93c2VyICovXG4gICAgaWYgKHR5cGVvZiB3aW5kb3cgIT09ICd1bmRlZmluZWQnICYmIG9iaiA9PT0gd2luZG93KSB7XG4gICAgICAgIHJldHVybiAneyBbb2JqZWN0IFdpbmRvd10gfSc7XG4gICAgfVxuICAgIGlmIChcbiAgICAgICAgKHR5cGVvZiBnbG9iYWxUaGlzICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbFRoaXMpXG4gICAgICAgIHx8ICh0eXBlb2YgZ2xvYmFsICE9PSAndW5kZWZpbmVkJyAmJiBvYmogPT09IGdsb2JhbClcbiAgICApIHtcbiAgICAgICAgcmV0dXJuICd7IFtvYmplY3QgZ2xvYmFsVGhpc10gfSc7XG4gICAgfVxuICAgIGlmICghaXNEYXRlKG9iaikgJiYgIWlzUmVnRXhwKG9iaikpIHtcbiAgICAgICAgdmFyIHlzID0gYXJyT2JqS2V5cyhvYmosIGluc3BlY3QpO1xuICAgICAgICB2YXIgaXNQbGFpbk9iamVjdCA9IGdQTyA/IGdQTyhvYmopID09PSBPYmplY3QucHJvdG90eXBlIDogb2JqIGluc3RhbmNlb2YgT2JqZWN0IHx8IG9iai5jb25zdHJ1Y3RvciA9PT0gT2JqZWN0O1xuICAgICAgICB2YXIgcHJvdG9UYWcgPSBvYmogaW5zdGFuY2VvZiBPYmplY3QgPyAnJyA6ICdudWxsIHByb3RvdHlwZSc7XG4gICAgICAgIHZhciBzdHJpbmdUYWcgPSAhaXNQbGFpbk9iamVjdCAmJiB0b1N0cmluZ1RhZyAmJiBPYmplY3Qob2JqKSA9PT0gb2JqICYmIHRvU3RyaW5nVGFnIGluIG9iaiA/ICRzbGljZS5jYWxsKHRvU3RyKG9iaiksIDgsIC0xKSA6IHByb3RvVGFnID8gJ09iamVjdCcgOiAnJztcbiAgICAgICAgdmFyIGNvbnN0cnVjdG9yVGFnID0gaXNQbGFpbk9iamVjdCB8fCB0eXBlb2Ygb2JqLmNvbnN0cnVjdG9yICE9PSAnZnVuY3Rpb24nID8gJycgOiBvYmouY29uc3RydWN0b3IubmFtZSA/IG9iai5jb25zdHJ1Y3Rvci5uYW1lICsgJyAnIDogJyc7XG4gICAgICAgIHZhciB0YWcgPSBjb25zdHJ1Y3RvclRhZyArIChzdHJpbmdUYWcgfHwgcHJvdG9UYWcgPyAnWycgKyAkam9pbi5jYWxsKCRjb25jYXQuY2FsbChbXSwgc3RyaW5nVGFnIHx8IFtdLCBwcm90b1RhZyB8fCBbXSksICc6ICcpICsgJ10gJyA6ICcnKTtcbiAgICAgICAgaWYgKHlzLmxlbmd0aCA9PT0gMCkgeyByZXR1cm4gdGFnICsgJ3t9JzsgfVxuICAgICAgICBpZiAoaW5kZW50KSB7XG4gICAgICAgICAgICByZXR1cm4gdGFnICsgJ3snICsgaW5kZW50ZWRKb2luKHlzLCBpbmRlbnQpICsgJ30nO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB0YWcgKyAneyAnICsgJGpvaW4uY2FsbCh5cywgJywgJykgKyAnIH0nO1xuICAgIH1cbiAgICByZXR1cm4gU3RyaW5nKG9iaik7XG59O1xuXG5mdW5jdGlvbiB3cmFwUXVvdGVzKHMsIGRlZmF1bHRTdHlsZSwgb3B0cykge1xuICAgIHZhciBxdW90ZUNoYXIgPSAob3B0cy5xdW90ZVN0eWxlIHx8IGRlZmF1bHRTdHlsZSkgPT09ICdkb3VibGUnID8gJ1wiJyA6IFwiJ1wiO1xuICAgIHJldHVybiBxdW90ZUNoYXIgKyBzICsgcXVvdGVDaGFyO1xufVxuXG5mdW5jdGlvbiBxdW90ZShzKSB7XG4gICAgcmV0dXJuICRyZXBsYWNlLmNhbGwoU3RyaW5nKHMpLCAvXCIvZywgJyZxdW90OycpO1xufVxuXG5mdW5jdGlvbiBpc0FycmF5KG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgQXJyYXldJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzRGF0ZShvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IERhdGVdJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzUmVnRXhwKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgUmVnRXhwXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc0Vycm9yKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgRXJyb3JdJyAmJiAoIXRvU3RyaW5nVGFnIHx8ICEodHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgdG9TdHJpbmdUYWcgaW4gb2JqKSk7IH1cbmZ1bmN0aW9uIGlzU3RyaW5nKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgU3RyaW5nXScgJiYgKCF0b1N0cmluZ1RhZyB8fCAhKHR5cGVvZiBvYmogPT09ICdvYmplY3QnICYmIHRvU3RyaW5nVGFnIGluIG9iaikpOyB9XG5mdW5jdGlvbiBpc051bWJlcihvYmopIHsgcmV0dXJuIHRvU3RyKG9iaikgPT09ICdbb2JqZWN0IE51bWJlcl0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuZnVuY3Rpb24gaXNCb29sZWFuKG9iaikgeyByZXR1cm4gdG9TdHIob2JqKSA9PT0gJ1tvYmplY3QgQm9vbGVhbl0nICYmICghdG9TdHJpbmdUYWcgfHwgISh0eXBlb2Ygb2JqID09PSAnb2JqZWN0JyAmJiB0b1N0cmluZ1RhZyBpbiBvYmopKTsgfVxuXG4vLyBTeW1ib2wgYW5kIEJpZ0ludCBkbyBoYXZlIFN5bWJvbC50b1N0cmluZ1RhZyBieSBzcGVjLCBzbyB0aGF0IGNhbid0IGJlIHVzZWQgdG8gZWxpbWluYXRlIGZhbHNlIHBvc2l0aXZlc1xuZnVuY3Rpb24gaXNTeW1ib2wob2JqKSB7XG4gICAgaWYgKGhhc1NoYW1tZWRTeW1ib2xzKSB7XG4gICAgICAgIHJldHVybiBvYmogJiYgdHlwZW9mIG9iaiA9PT0gJ29iamVjdCcgJiYgb2JqIGluc3RhbmNlb2YgU3ltYm9sO1xuICAgIH1cbiAgICBpZiAodHlwZW9mIG9iaiA9PT0gJ3N5bWJvbCcpIHtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfVxuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09ICdvYmplY3QnIHx8ICFzeW1Ub1N0cmluZykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHN5bVRvU3RyaW5nLmNhbGwob2JqKTtcbiAgICAgICAgcmV0dXJuIHRydWU7XG4gICAgfSBjYXRjaCAoZSkge31cbiAgICByZXR1cm4gZmFsc2U7XG59XG5cbmZ1bmN0aW9uIGlzQmlnSW50KG9iaikge1xuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09ICdvYmplY3QnIHx8ICFiaWdJbnRWYWx1ZU9mKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgYmlnSW50VmFsdWVPZi5jYWxsKG9iaik7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG52YXIgaGFzT3duID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eSB8fCBmdW5jdGlvbiAoa2V5KSB7IHJldHVybiBrZXkgaW4gdGhpczsgfTtcbmZ1bmN0aW9uIGhhcyhvYmosIGtleSkge1xuICAgIHJldHVybiBoYXNPd24uY2FsbChvYmosIGtleSk7XG59XG5cbmZ1bmN0aW9uIHRvU3RyKG9iaikge1xuICAgIHJldHVybiBvYmplY3RUb1N0cmluZy5jYWxsKG9iaik7XG59XG5cbmZ1bmN0aW9uIG5hbWVPZihmKSB7XG4gICAgaWYgKGYubmFtZSkgeyByZXR1cm4gZi5uYW1lOyB9XG4gICAgdmFyIG0gPSAkbWF0Y2guY2FsbChmdW5jdGlvblRvU3RyaW5nLmNhbGwoZiksIC9eZnVuY3Rpb25cXHMqKFtcXHckXSspLyk7XG4gICAgaWYgKG0pIHsgcmV0dXJuIG1bMV07IH1cbiAgICByZXR1cm4gbnVsbDtcbn1cblxuZnVuY3Rpb24gaW5kZXhPZih4cywgeCkge1xuICAgIGlmICh4cy5pbmRleE9mKSB7IHJldHVybiB4cy5pbmRleE9mKHgpOyB9XG4gICAgZm9yICh2YXIgaSA9IDAsIGwgPSB4cy5sZW5ndGg7IGkgPCBsOyBpKyspIHtcbiAgICAgICAgaWYgKHhzW2ldID09PSB4KSB7IHJldHVybiBpOyB9XG4gICAgfVxuICAgIHJldHVybiAtMTtcbn1cblxuZnVuY3Rpb24gaXNNYXAoeCkge1xuICAgIGlmICghbWFwU2l6ZSB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBtYXBTaXplLmNhbGwoeCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBzZXRTaXplLmNhbGwoeCk7XG4gICAgICAgIH0gY2F0Y2ggKHMpIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgTWFwOyAvLyBjb3JlLWpzIHdvcmthcm91bmQsIHByZS12Mi41LjBcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNXZWFrTWFwKHgpIHtcbiAgICBpZiAoIXdlYWtNYXBIYXMgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgd2Vha01hcEhhcy5jYWxsKHgsIHdlYWtNYXBIYXMpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgd2Vha1NldEhhcy5jYWxsKHgsIHdlYWtTZXRIYXMpO1xuICAgICAgICB9IGNhdGNoIChzKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geCBpbnN0YW5jZW9mIFdlYWtNYXA7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc1dlYWtSZWYoeCkge1xuICAgIGlmICghd2Vha1JlZkRlcmVmIHx8ICF4IHx8IHR5cGVvZiB4ICE9PSAnb2JqZWN0Jykge1xuICAgICAgICByZXR1cm4gZmFsc2U7XG4gICAgfVxuICAgIHRyeSB7XG4gICAgICAgIHdlYWtSZWZEZXJlZi5jYWxsKHgpO1xuICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNTZXQoeCkge1xuICAgIGlmICghc2V0U2l6ZSB8fCAheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHtcbiAgICAgICAgcmV0dXJuIGZhbHNlO1xuICAgIH1cbiAgICB0cnkge1xuICAgICAgICBzZXRTaXplLmNhbGwoeCk7XG4gICAgICAgIHRyeSB7XG4gICAgICAgICAgICBtYXBTaXplLmNhbGwoeCk7XG4gICAgICAgIH0gY2F0Y2ggKG0pIHtcbiAgICAgICAgICAgIHJldHVybiB0cnVlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB4IGluc3RhbmNlb2YgU2V0OyAvLyBjb3JlLWpzIHdvcmthcm91bmQsIHByZS12Mi41LjBcbiAgICB9IGNhdGNoIChlKSB7fVxuICAgIHJldHVybiBmYWxzZTtcbn1cblxuZnVuY3Rpb24gaXNXZWFrU2V0KHgpIHtcbiAgICBpZiAoIXdlYWtTZXRIYXMgfHwgIXggfHwgdHlwZW9mIHggIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG4gICAgdHJ5IHtcbiAgICAgICAgd2Vha1NldEhhcy5jYWxsKHgsIHdlYWtTZXRIYXMpO1xuICAgICAgICB0cnkge1xuICAgICAgICAgICAgd2Vha01hcEhhcy5jYWxsKHgsIHdlYWtNYXBIYXMpO1xuICAgICAgICB9IGNhdGNoIChzKSB7XG4gICAgICAgICAgICByZXR1cm4gdHJ1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4geCBpbnN0YW5jZW9mIFdlYWtTZXQ7IC8vIGNvcmUtanMgd29ya2Fyb3VuZCwgcHJlLXYyLjUuMFxuICAgIH0gY2F0Y2ggKGUpIHt9XG4gICAgcmV0dXJuIGZhbHNlO1xufVxuXG5mdW5jdGlvbiBpc0VsZW1lbnQoeCkge1xuICAgIGlmICgheCB8fCB0eXBlb2YgeCAhPT0gJ29iamVjdCcpIHsgcmV0dXJuIGZhbHNlOyB9XG4gICAgaWYgKHR5cGVvZiBIVE1MRWxlbWVudCAhPT0gJ3VuZGVmaW5lZCcgJiYgeCBpbnN0YW5jZW9mIEhUTUxFbGVtZW50KSB7XG4gICAgICAgIHJldHVybiB0cnVlO1xuICAgIH1cbiAgICByZXR1cm4gdHlwZW9mIHgubm9kZU5hbWUgPT09ICdzdHJpbmcnICYmIHR5cGVvZiB4LmdldEF0dHJpYnV0ZSA9PT0gJ2Z1bmN0aW9uJztcbn1cblxuZnVuY3Rpb24gaW5zcGVjdFN0cmluZyhzdHIsIG9wdHMpIHtcbiAgICBpZiAoc3RyLmxlbmd0aCA+IG9wdHMubWF4U3RyaW5nTGVuZ3RoKSB7XG4gICAgICAgIHZhciByZW1haW5pbmcgPSBzdHIubGVuZ3RoIC0gb3B0cy5tYXhTdHJpbmdMZW5ndGg7XG4gICAgICAgIHZhciB0cmFpbGVyID0gJy4uLiAnICsgcmVtYWluaW5nICsgJyBtb3JlIGNoYXJhY3RlcicgKyAocmVtYWluaW5nID4gMSA/ICdzJyA6ICcnKTtcbiAgICAgICAgcmV0dXJuIGluc3BlY3RTdHJpbmcoJHNsaWNlLmNhbGwoc3RyLCAwLCBvcHRzLm1heFN0cmluZ0xlbmd0aCksIG9wdHMpICsgdHJhaWxlcjtcbiAgICB9XG4gICAgLy8gZXNsaW50LWRpc2FibGUtbmV4dC1saW5lIG5vLWNvbnRyb2wtcmVnZXhcbiAgICB2YXIgcyA9ICRyZXBsYWNlLmNhbGwoJHJlcGxhY2UuY2FsbChzdHIsIC8oWydcXFxcXSkvZywgJ1xcXFwkMScpLCAvW1xceDAwLVxceDFmXS9nLCBsb3dieXRlKTtcbiAgICByZXR1cm4gd3JhcFF1b3RlcyhzLCAnc2luZ2xlJywgb3B0cyk7XG59XG5cbmZ1bmN0aW9uIGxvd2J5dGUoYykge1xuICAgIHZhciBuID0gYy5jaGFyQ29kZUF0KDApO1xuICAgIHZhciB4ID0ge1xuICAgICAgICA4OiAnYicsXG4gICAgICAgIDk6ICd0JyxcbiAgICAgICAgMTA6ICduJyxcbiAgICAgICAgMTI6ICdmJyxcbiAgICAgICAgMTM6ICdyJ1xuICAgIH1bbl07XG4gICAgaWYgKHgpIHsgcmV0dXJuICdcXFxcJyArIHg7IH1cbiAgICByZXR1cm4gJ1xcXFx4JyArIChuIDwgMHgxMCA/ICcwJyA6ICcnKSArICR0b1VwcGVyQ2FzZS5jYWxsKG4udG9TdHJpbmcoMTYpKTtcbn1cblxuZnVuY3Rpb24gbWFya0JveGVkKHN0cikge1xuICAgIHJldHVybiAnT2JqZWN0KCcgKyBzdHIgKyAnKSc7XG59XG5cbmZ1bmN0aW9uIHdlYWtDb2xsZWN0aW9uT2YodHlwZSkge1xuICAgIHJldHVybiB0eXBlICsgJyB7ID8gfSc7XG59XG5cbmZ1bmN0aW9uIGNvbGxlY3Rpb25PZih0eXBlLCBzaXplLCBlbnRyaWVzLCBpbmRlbnQpIHtcbiAgICB2YXIgam9pbmVkRW50cmllcyA9IGluZGVudCA/IGluZGVudGVkSm9pbihlbnRyaWVzLCBpbmRlbnQpIDogJGpvaW4uY2FsbChlbnRyaWVzLCAnLCAnKTtcbiAgICByZXR1cm4gdHlwZSArICcgKCcgKyBzaXplICsgJykgeycgKyBqb2luZWRFbnRyaWVzICsgJ30nO1xufVxuXG5mdW5jdGlvbiBzaW5nbGVMaW5lVmFsdWVzKHhzKSB7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCB4cy5sZW5ndGg7IGkrKykge1xuICAgICAgICBpZiAoaW5kZXhPZih4c1tpXSwgJ1xcbicpID49IDApIHtcbiAgICAgICAgICAgIHJldHVybiBmYWxzZTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gdHJ1ZTtcbn1cblxuZnVuY3Rpb24gZ2V0SW5kZW50KG9wdHMsIGRlcHRoKSB7XG4gICAgdmFyIGJhc2VJbmRlbnQ7XG4gICAgaWYgKG9wdHMuaW5kZW50ID09PSAnXFx0Jykge1xuICAgICAgICBiYXNlSW5kZW50ID0gJ1xcdCc7XG4gICAgfSBlbHNlIGlmICh0eXBlb2Ygb3B0cy5pbmRlbnQgPT09ICdudW1iZXInICYmIG9wdHMuaW5kZW50ID4gMCkge1xuICAgICAgICBiYXNlSW5kZW50ID0gJGpvaW4uY2FsbChBcnJheShvcHRzLmluZGVudCArIDEpLCAnICcpO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHJldHVybiBudWxsO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICBiYXNlOiBiYXNlSW5kZW50LFxuICAgICAgICBwcmV2OiAkam9pbi5jYWxsKEFycmF5KGRlcHRoICsgMSksIGJhc2VJbmRlbnQpXG4gICAgfTtcbn1cblxuZnVuY3Rpb24gaW5kZW50ZWRKb2luKHhzLCBpbmRlbnQpIHtcbiAgICBpZiAoeHMubGVuZ3RoID09PSAwKSB7IHJldHVybiAnJzsgfVxuICAgIHZhciBsaW5lSm9pbmVyID0gJ1xcbicgKyBpbmRlbnQucHJldiArIGluZGVudC5iYXNlO1xuICAgIHJldHVybiBsaW5lSm9pbmVyICsgJGpvaW4uY2FsbCh4cywgJywnICsgbGluZUpvaW5lcikgKyAnXFxuJyArIGluZGVudC5wcmV2O1xufVxuXG5mdW5jdGlvbiBhcnJPYmpLZXlzKG9iaiwgaW5zcGVjdCkge1xuICAgIHZhciBpc0FyciA9IGlzQXJyYXkob2JqKTtcbiAgICB2YXIgeHMgPSBbXTtcbiAgICBpZiAoaXNBcnIpIHtcbiAgICAgICAgeHMubGVuZ3RoID0gb2JqLmxlbmd0aDtcbiAgICAgICAgZm9yICh2YXIgaSA9IDA7IGkgPCBvYmoubGVuZ3RoOyBpKyspIHtcbiAgICAgICAgICAgIHhzW2ldID0gaGFzKG9iaiwgaSkgPyBpbnNwZWN0KG9ialtpXSwgb2JqKSA6ICcnO1xuICAgICAgICB9XG4gICAgfVxuICAgIHZhciBzeW1zID0gdHlwZW9mIGdPUFMgPT09ICdmdW5jdGlvbicgPyBnT1BTKG9iaikgOiBbXTtcbiAgICB2YXIgc3ltTWFwO1xuICAgIGlmIChoYXNTaGFtbWVkU3ltYm9scykge1xuICAgICAgICBzeW1NYXAgPSB7fTtcbiAgICAgICAgZm9yICh2YXIgayA9IDA7IGsgPCBzeW1zLmxlbmd0aDsgaysrKSB7XG4gICAgICAgICAgICBzeW1NYXBbJyQnICsgc3ltc1trXV0gPSBzeW1zW2tdO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgZm9yICh2YXIga2V5IGluIG9iaikgeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4XG4gICAgICAgIGlmICghaGFzKG9iaiwga2V5KSkgeyBjb250aW51ZTsgfSAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXJlc3RyaWN0ZWQtc3ludGF4LCBuby1jb250aW51ZVxuICAgICAgICBpZiAoaXNBcnIgJiYgU3RyaW5nKE51bWJlcihrZXkpKSA9PT0ga2V5ICYmIGtleSA8IG9iai5sZW5ndGgpIHsgY29udGludWU7IH0gLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1yZXN0cmljdGVkLXN5bnRheCwgbm8tY29udGludWVcbiAgICAgICAgaWYgKGhhc1NoYW1tZWRTeW1ib2xzICYmIHN5bU1hcFsnJCcgKyBrZXldIGluc3RhbmNlb2YgU3ltYm9sKSB7XG4gICAgICAgICAgICAvLyB0aGlzIGlzIHRvIHByZXZlbnQgc2hhbW1lZCBTeW1ib2xzLCB3aGljaCBhcmUgc3RvcmVkIGFzIHN0cmluZ3MsIGZyb20gYmVpbmcgaW5jbHVkZWQgaW4gdGhlIHN0cmluZyBrZXkgc2VjdGlvblxuICAgICAgICAgICAgY29udGludWU7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tcmVzdHJpY3RlZC1zeW50YXgsIG5vLWNvbnRpbnVlXG4gICAgICAgIH0gZWxzZSBpZiAoJHRlc3QuY2FsbCgvW15cXHckXS8sIGtleSkpIHtcbiAgICAgICAgICAgIHhzLnB1c2goaW5zcGVjdChrZXksIG9iaikgKyAnOiAnICsgaW5zcGVjdChvYmpba2V5XSwgb2JqKSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICB4cy5wdXNoKGtleSArICc6ICcgKyBpbnNwZWN0KG9ialtrZXldLCBvYmopKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBpZiAodHlwZW9mIGdPUFMgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBzeW1zLmxlbmd0aDsgaisrKSB7XG4gICAgICAgICAgICBpZiAoaXNFbnVtZXJhYmxlLmNhbGwob2JqLCBzeW1zW2pdKSkge1xuICAgICAgICAgICAgICAgIHhzLnB1c2goJ1snICsgaW5zcGVjdChzeW1zW2pdKSArICddOiAnICsgaW5zcGVjdChvYmpbc3ltc1tqXV0sIG9iaikpO1xuICAgICAgICAgICAgfVxuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiB4cztcbn1cbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBHZXRJbnRyaW5zaWMgPSByZXF1aXJlKCdnZXQtaW50cmluc2ljJyk7XG52YXIgY2FsbEJvdW5kID0gcmVxdWlyZSgnY2FsbC1iaW5kL2NhbGxCb3VuZCcpO1xudmFyIGluc3BlY3QgPSByZXF1aXJlKCdvYmplY3QtaW5zcGVjdCcpO1xuXG52YXIgJFR5cGVFcnJvciA9IHJlcXVpcmUoJ2VzLWVycm9ycy90eXBlJyk7XG52YXIgJFdlYWtNYXAgPSBHZXRJbnRyaW5zaWMoJyVXZWFrTWFwJScsIHRydWUpO1xudmFyICRNYXAgPSBHZXRJbnRyaW5zaWMoJyVNYXAlJywgdHJ1ZSk7XG5cbnZhciAkd2Vha01hcEdldCA9IGNhbGxCb3VuZCgnV2Vha01hcC5wcm90b3R5cGUuZ2V0JywgdHJ1ZSk7XG52YXIgJHdlYWtNYXBTZXQgPSBjYWxsQm91bmQoJ1dlYWtNYXAucHJvdG90eXBlLnNldCcsIHRydWUpO1xudmFyICR3ZWFrTWFwSGFzID0gY2FsbEJvdW5kKCdXZWFrTWFwLnByb3RvdHlwZS5oYXMnLCB0cnVlKTtcbnZhciAkbWFwR2V0ID0gY2FsbEJvdW5kKCdNYXAucHJvdG90eXBlLmdldCcsIHRydWUpO1xudmFyICRtYXBTZXQgPSBjYWxsQm91bmQoJ01hcC5wcm90b3R5cGUuc2V0JywgdHJ1ZSk7XG52YXIgJG1hcEhhcyA9IGNhbGxCb3VuZCgnTWFwLnByb3RvdHlwZS5oYXMnLCB0cnVlKTtcblxuLypcbiogVGhpcyBmdW5jdGlvbiB0cmF2ZXJzZXMgdGhlIGxpc3QgcmV0dXJuaW5nIHRoZSBub2RlIGNvcnJlc3BvbmRpbmcgdG8gdGhlIGdpdmVuIGtleS5cbipcbiogVGhhdCBub2RlIGlzIGFsc28gbW92ZWQgdG8gdGhlIGhlYWQgb2YgdGhlIGxpc3QsIHNvIHRoYXQgaWYgaXQncyBhY2Nlc3NlZCBhZ2FpbiB3ZSBkb24ndCBuZWVkIHRvIHRyYXZlcnNlIHRoZSB3aG9sZSBsaXN0LiBCeSBkb2luZyBzbywgYWxsIHRoZSByZWNlbnRseSB1c2VkIG5vZGVzIGNhbiBiZSBhY2Nlc3NlZCByZWxhdGl2ZWx5IHF1aWNrbHkuXG4qL1xuLyoqIEB0eXBlIHtpbXBvcnQoJy4nKS5saXN0R2V0Tm9kZX0gKi9cbnZhciBsaXN0R2V0Tm9kZSA9IGZ1bmN0aW9uIChsaXN0LCBrZXkpIHsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBjb25zaXN0ZW50LXJldHVyblxuXHQvKiogQHR5cGUge3R5cGVvZiBsaXN0IHwgTm9uTnVsbGFibGU8KHR5cGVvZiBsaXN0KVsnbmV4dCddPn0gKi9cblx0dmFyIHByZXYgPSBsaXN0O1xuXHQvKiogQHR5cGUgeyh0eXBlb2YgbGlzdClbJ25leHQnXX0gKi9cblx0dmFyIGN1cnI7XG5cdGZvciAoOyAoY3VyciA9IHByZXYubmV4dCkgIT09IG51bGw7IHByZXYgPSBjdXJyKSB7XG5cdFx0aWYgKGN1cnIua2V5ID09PSBrZXkpIHtcblx0XHRcdHByZXYubmV4dCA9IGN1cnIubmV4dDtcblx0XHRcdC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1leHRyYS1wYXJlbnNcblx0XHRcdGN1cnIubmV4dCA9IC8qKiBAdHlwZSB7Tm9uTnVsbGFibGU8dHlwZW9mIGxpc3QubmV4dD59ICovIChsaXN0Lm5leHQpO1xuXHRcdFx0bGlzdC5uZXh0ID0gY3VycjsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBuby1wYXJhbS1yZWFzc2lnblxuXHRcdFx0cmV0dXJuIGN1cnI7XG5cdFx0fVxuXHR9XG59O1xuXG4vKiogQHR5cGUge2ltcG9ydCgnLicpLmxpc3RHZXR9ICovXG52YXIgbGlzdEdldCA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXkpIHtcblx0dmFyIG5vZGUgPSBsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXkpO1xuXHRyZXR1cm4gbm9kZSAmJiBub2RlLnZhbHVlO1xufTtcbi8qKiBAdHlwZSB7aW1wb3J0KCcuJykubGlzdFNldH0gKi9cbnZhciBsaXN0U2V0ID0gZnVuY3Rpb24gKG9iamVjdHMsIGtleSwgdmFsdWUpIHtcblx0dmFyIG5vZGUgPSBsaXN0R2V0Tm9kZShvYmplY3RzLCBrZXkpO1xuXHRpZiAobm9kZSkge1xuXHRcdG5vZGUudmFsdWUgPSB2YWx1ZTtcblx0fSBlbHNlIHtcblx0XHQvLyBQcmVwZW5kIHRoZSBuZXcgbm9kZSB0byB0aGUgYmVnaW5uaW5nIG9mIHRoZSBsaXN0XG5cdFx0b2JqZWN0cy5uZXh0ID0gLyoqIEB0eXBlIHtpbXBvcnQoJy4nKS5MaXN0Tm9kZTx0eXBlb2YgdmFsdWU+fSAqLyAoeyAvLyBlc2xpbnQtZGlzYWJsZS1saW5lIG5vLXBhcmFtLXJlYXNzaWduLCBuby1leHRyYS1wYXJlbnNcblx0XHRcdGtleToga2V5LFxuXHRcdFx0bmV4dDogb2JqZWN0cy5uZXh0LFxuXHRcdFx0dmFsdWU6IHZhbHVlXG5cdFx0fSk7XG5cdH1cbn07XG4vKiogQHR5cGUge2ltcG9ydCgnLicpLmxpc3RIYXN9ICovXG52YXIgbGlzdEhhcyA9IGZ1bmN0aW9uIChvYmplY3RzLCBrZXkpIHtcblx0cmV0dXJuICEhbGlzdEdldE5vZGUob2JqZWN0cywga2V5KTtcbn07XG5cbi8qKiBAdHlwZSB7aW1wb3J0KCcuJyl9ICovXG5tb2R1bGUuZXhwb3J0cyA9IGZ1bmN0aW9uIGdldFNpZGVDaGFubmVsKCkge1xuXHQvKiogQHR5cGUge1dlYWtNYXA8b2JqZWN0LCB1bmtub3duPn0gKi8gdmFyICR3bTtcblx0LyoqIEB0eXBlIHtNYXA8b2JqZWN0LCB1bmtub3duPn0gKi8gdmFyICRtO1xuXHQvKiogQHR5cGUge2ltcG9ydCgnLicpLlJvb3ROb2RlPHVua25vd24+fSAqLyB2YXIgJG87XG5cblx0LyoqIEB0eXBlIHtpbXBvcnQoJy4nKS5DaGFubmVsfSAqL1xuXHR2YXIgY2hhbm5lbCA9IHtcblx0XHRhc3NlcnQ6IGZ1bmN0aW9uIChrZXkpIHtcblx0XHRcdGlmICghY2hhbm5lbC5oYXMoa2V5KSkge1xuXHRcdFx0XHR0aHJvdyBuZXcgJFR5cGVFcnJvcignU2lkZSBjaGFubmVsIGRvZXMgbm90IGNvbnRhaW4gJyArIGluc3BlY3Qoa2V5KSk7XG5cdFx0XHR9XG5cdFx0fSxcblx0XHRnZXQ6IGZ1bmN0aW9uIChrZXkpIHsgLy8gZXNsaW50LWRpc2FibGUtbGluZSBjb25zaXN0ZW50LXJldHVyblxuXHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0aWYgKCR3bSkge1xuXHRcdFx0XHRcdHJldHVybiAkd2Vha01hcEdldCgkd20sIGtleSk7XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSBpZiAoJE1hcCkge1xuXHRcdFx0XHRpZiAoJG0pIHtcblx0XHRcdFx0XHRyZXR1cm4gJG1hcEdldCgkbSwga2V5KTtcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0aWYgKCRvKSB7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbG9uZWx5LWlmXG5cdFx0XHRcdFx0cmV0dXJuIGxpc3RHZXQoJG8sIGtleSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHR9LFxuXHRcdGhhczogZnVuY3Rpb24gKGtleSkge1xuXHRcdFx0aWYgKCRXZWFrTWFwICYmIGtleSAmJiAodHlwZW9mIGtleSA9PT0gJ29iamVjdCcgfHwgdHlwZW9mIGtleSA9PT0gJ2Z1bmN0aW9uJykpIHtcblx0XHRcdFx0aWYgKCR3bSkge1xuXHRcdFx0XHRcdHJldHVybiAkd2Vha01hcEhhcygkd20sIGtleSk7XG5cdFx0XHRcdH1cblx0XHRcdH0gZWxzZSBpZiAoJE1hcCkge1xuXHRcdFx0XHRpZiAoJG0pIHtcblx0XHRcdFx0XHRyZXR1cm4gJG1hcEhhcygkbSwga2V5KTtcblx0XHRcdFx0fVxuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0aWYgKCRvKSB7IC8vIGVzbGludC1kaXNhYmxlLWxpbmUgbm8tbG9uZWx5LWlmXG5cdFx0XHRcdFx0cmV0dXJuIGxpc3RIYXMoJG8sIGtleSk7XG5cdFx0XHRcdH1cblx0XHRcdH1cblx0XHRcdHJldHVybiBmYWxzZTtcblx0XHR9LFxuXHRcdHNldDogZnVuY3Rpb24gKGtleSwgdmFsdWUpIHtcblx0XHRcdGlmICgkV2Vha01hcCAmJiBrZXkgJiYgKHR5cGVvZiBrZXkgPT09ICdvYmplY3QnIHx8IHR5cGVvZiBrZXkgPT09ICdmdW5jdGlvbicpKSB7XG5cdFx0XHRcdGlmICghJHdtKSB7XG5cdFx0XHRcdFx0JHdtID0gbmV3ICRXZWFrTWFwKCk7XG5cdFx0XHRcdH1cblx0XHRcdFx0JHdlYWtNYXBTZXQoJHdtLCBrZXksIHZhbHVlKTtcblx0XHRcdH0gZWxzZSBpZiAoJE1hcCkge1xuXHRcdFx0XHRpZiAoISRtKSB7XG5cdFx0XHRcdFx0JG0gPSBuZXcgJE1hcCgpO1xuXHRcdFx0XHR9XG5cdFx0XHRcdCRtYXBTZXQoJG0sIGtleSwgdmFsdWUpO1xuXHRcdFx0fSBlbHNlIHtcblx0XHRcdFx0aWYgKCEkbykge1xuXHRcdFx0XHRcdC8vIEluaXRpYWxpemUgdGhlIGxpbmtlZCBsaXN0IGFzIGFuIGVtcHR5IG5vZGUsIHNvIHRoYXQgd2UgZG9uJ3QgaGF2ZSB0byBzcGVjaWFsLWNhc2UgaGFuZGxpbmcgb2YgdGhlIGZpcnN0IG5vZGU6IHdlIGNhbiBhbHdheXMgcmVmZXIgdG8gaXQgYXMgKHByZXZpb3VzIG5vZGUpLm5leHQsIGluc3RlYWQgb2Ygc29tZXRoaW5nIGxpa2UgKGxpc3QpLmhlYWRcblx0XHRcdFx0XHQkbyA9IHsga2V5OiB7fSwgbmV4dDogbnVsbCB9O1xuXHRcdFx0XHR9XG5cdFx0XHRcdGxpc3RTZXQoJG8sIGtleSwgdmFsdWUpO1xuXHRcdFx0fVxuXHRcdH1cblx0fTtcblx0cmV0dXJuIGNoYW5uZWw7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHJlcGxhY2UgPSBTdHJpbmcucHJvdG90eXBlLnJlcGxhY2U7XG52YXIgcGVyY2VudFR3ZW50aWVzID0gLyUyMC9nO1xuXG52YXIgRm9ybWF0ID0ge1xuICAgIFJGQzE3Mzg6ICdSRkMxNzM4JyxcbiAgICBSRkMzOTg2OiAnUkZDMzk4Nidcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICAgICdkZWZhdWx0JzogRm9ybWF0LlJGQzM5ODYsXG4gICAgZm9ybWF0dGVyczoge1xuICAgICAgICBSRkMxNzM4OiBmdW5jdGlvbiAodmFsdWUpIHtcbiAgICAgICAgICAgIHJldHVybiByZXBsYWNlLmNhbGwodmFsdWUsIHBlcmNlbnRUd2VudGllcywgJysnKTtcbiAgICAgICAgfSxcbiAgICAgICAgUkZDMzk4NjogZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICByZXR1cm4gU3RyaW5nKHZhbHVlKTtcbiAgICAgICAgfVxuICAgIH0sXG4gICAgUkZDMTczODogRm9ybWF0LlJGQzE3MzgsXG4gICAgUkZDMzk4NjogRm9ybWF0LlJGQzM5ODZcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgZm9ybWF0cyA9IHJlcXVpcmUoJy4vZm9ybWF0cycpO1xuXG52YXIgaGFzID0gT2JqZWN0LnByb3RvdHlwZS5oYXNPd25Qcm9wZXJ0eTtcbnZhciBpc0FycmF5ID0gQXJyYXkuaXNBcnJheTtcblxudmFyIGhleFRhYmxlID0gKGZ1bmN0aW9uICgpIHtcbiAgICB2YXIgYXJyYXkgPSBbXTtcbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IDI1NjsgKytpKSB7XG4gICAgICAgIGFycmF5LnB1c2goJyUnICsgKChpIDwgMTYgPyAnMCcgOiAnJykgKyBpLnRvU3RyaW5nKDE2KSkudG9VcHBlckNhc2UoKSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIGFycmF5O1xufSgpKTtcblxudmFyIGNvbXBhY3RRdWV1ZSA9IGZ1bmN0aW9uIGNvbXBhY3RRdWV1ZShxdWV1ZSkge1xuICAgIHdoaWxlIChxdWV1ZS5sZW5ndGggPiAxKSB7XG4gICAgICAgIHZhciBpdGVtID0gcXVldWUucG9wKCk7XG4gICAgICAgIHZhciBvYmogPSBpdGVtLm9ialtpdGVtLnByb3BdO1xuXG4gICAgICAgIGlmIChpc0FycmF5KG9iaikpIHtcbiAgICAgICAgICAgIHZhciBjb21wYWN0ZWQgPSBbXTtcblxuICAgICAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBvYmoubGVuZ3RoOyArK2opIHtcbiAgICAgICAgICAgICAgICBpZiAodHlwZW9mIG9ialtqXSAhPT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgICAgICAgICAgY29tcGFjdGVkLnB1c2gob2JqW2pdKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG5cbiAgICAgICAgICAgIGl0ZW0ub2JqW2l0ZW0ucHJvcF0gPSBjb21wYWN0ZWQ7XG4gICAgICAgIH1cbiAgICB9XG59O1xuXG52YXIgYXJyYXlUb09iamVjdCA9IGZ1bmN0aW9uIGFycmF5VG9PYmplY3Qoc291cmNlLCBvcHRpb25zKSB7XG4gICAgdmFyIG9iaiA9IG9wdGlvbnMgJiYgb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzb3VyY2UubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgaWYgKHR5cGVvZiBzb3VyY2VbaV0gIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBvYmpbaV0gPSBzb3VyY2VbaV07XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gb2JqO1xufTtcblxudmFyIG1lcmdlID0gZnVuY3Rpb24gbWVyZ2UodGFyZ2V0LCBzb3VyY2UsIG9wdGlvbnMpIHtcbiAgICAvKiBlc2xpbnQgbm8tcGFyYW0tcmVhc3NpZ246IDAgKi9cbiAgICBpZiAoIXNvdXJjZSkge1xuICAgICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygc291cmNlICE9PSAnb2JqZWN0Jykge1xuICAgICAgICBpZiAoaXNBcnJheSh0YXJnZXQpKSB7XG4gICAgICAgICAgICB0YXJnZXQucHVzaChzb3VyY2UpO1xuICAgICAgICB9IGVsc2UgaWYgKHRhcmdldCAmJiB0eXBlb2YgdGFyZ2V0ID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgaWYgKChvcHRpb25zICYmIChvcHRpb25zLnBsYWluT2JqZWN0cyB8fCBvcHRpb25zLmFsbG93UHJvdG90eXBlcykpIHx8ICFoYXMuY2FsbChPYmplY3QucHJvdG90eXBlLCBzb3VyY2UpKSB7XG4gICAgICAgICAgICAgICAgdGFyZ2V0W3NvdXJjZV0gPSB0cnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgcmV0dXJuIFt0YXJnZXQsIHNvdXJjZV07XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cblxuICAgIGlmICghdGFyZ2V0IHx8IHR5cGVvZiB0YXJnZXQgIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBbdGFyZ2V0XS5jb25jYXQoc291cmNlKTtcbiAgICB9XG5cbiAgICB2YXIgbWVyZ2VUYXJnZXQgPSB0YXJnZXQ7XG4gICAgaWYgKGlzQXJyYXkodGFyZ2V0KSAmJiAhaXNBcnJheShzb3VyY2UpKSB7XG4gICAgICAgIG1lcmdlVGFyZ2V0ID0gYXJyYXlUb09iamVjdCh0YXJnZXQsIG9wdGlvbnMpO1xuICAgIH1cblxuICAgIGlmIChpc0FycmF5KHRhcmdldCkgJiYgaXNBcnJheShzb3VyY2UpKSB7XG4gICAgICAgIHNvdXJjZS5mb3JFYWNoKGZ1bmN0aW9uIChpdGVtLCBpKSB7XG4gICAgICAgICAgICBpZiAoaGFzLmNhbGwodGFyZ2V0LCBpKSkge1xuICAgICAgICAgICAgICAgIHZhciB0YXJnZXRJdGVtID0gdGFyZ2V0W2ldO1xuICAgICAgICAgICAgICAgIGlmICh0YXJnZXRJdGVtICYmIHR5cGVvZiB0YXJnZXRJdGVtID09PSAnb2JqZWN0JyAmJiBpdGVtICYmIHR5cGVvZiBpdGVtID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXRbaV0gPSBtZXJnZSh0YXJnZXRJdGVtLCBpdGVtLCBvcHRpb25zKTtcbiAgICAgICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgICAgICB0YXJnZXQucHVzaChpdGVtKTtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIHRhcmdldFtpXSA9IGl0ZW07XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICByZXR1cm4gdGFyZ2V0O1xuICAgIH1cblxuICAgIHJldHVybiBPYmplY3Qua2V5cyhzb3VyY2UpLnJlZHVjZShmdW5jdGlvbiAoYWNjLCBrZXkpIHtcbiAgICAgICAgdmFyIHZhbHVlID0gc291cmNlW2tleV07XG5cbiAgICAgICAgaWYgKGhhcy5jYWxsKGFjYywga2V5KSkge1xuICAgICAgICAgICAgYWNjW2tleV0gPSBtZXJnZShhY2Nba2V5XSwgdmFsdWUsIG9wdGlvbnMpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgYWNjW2tleV0gPSB2YWx1ZTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gYWNjO1xuICAgIH0sIG1lcmdlVGFyZ2V0KTtcbn07XG5cbnZhciBhc3NpZ24gPSBmdW5jdGlvbiBhc3NpZ25TaW5nbGVTb3VyY2UodGFyZ2V0LCBzb3VyY2UpIHtcbiAgICByZXR1cm4gT2JqZWN0LmtleXMoc291cmNlKS5yZWR1Y2UoZnVuY3Rpb24gKGFjYywga2V5KSB7XG4gICAgICAgIGFjY1trZXldID0gc291cmNlW2tleV07XG4gICAgICAgIHJldHVybiBhY2M7XG4gICAgfSwgdGFyZ2V0KTtcbn07XG5cbnZhciBkZWNvZGUgPSBmdW5jdGlvbiAoc3RyLCBkZWNvZGVyLCBjaGFyc2V0KSB7XG4gICAgdmFyIHN0cldpdGhvdXRQbHVzID0gc3RyLnJlcGxhY2UoL1xcKy9nLCAnICcpO1xuICAgIGlmIChjaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgLy8gdW5lc2NhcGUgbmV2ZXIgdGhyb3dzLCBubyB0cnkuLi5jYXRjaCBuZWVkZWQ6XG4gICAgICAgIHJldHVybiBzdHJXaXRob3V0UGx1cy5yZXBsYWNlKC8lWzAtOWEtZl17Mn0vZ2ksIHVuZXNjYXBlKTtcbiAgICB9XG4gICAgLy8gdXRmLThcbiAgICB0cnkge1xuICAgICAgICByZXR1cm4gZGVjb2RlVVJJQ29tcG9uZW50KHN0cldpdGhvdXRQbHVzKTtcbiAgICB9IGNhdGNoIChlKSB7XG4gICAgICAgIHJldHVybiBzdHJXaXRob3V0UGx1cztcbiAgICB9XG59O1xuXG52YXIgZW5jb2RlID0gZnVuY3Rpb24gZW5jb2RlKHN0ciwgZGVmYXVsdEVuY29kZXIsIGNoYXJzZXQsIGtpbmQsIGZvcm1hdCkge1xuICAgIC8vIFRoaXMgY29kZSB3YXMgb3JpZ2luYWxseSB3cml0dGVuIGJ5IEJyaWFuIFdoaXRlIChtc2NkZXgpIGZvciB0aGUgaW8uanMgY29yZSBxdWVyeXN0cmluZyBsaWJyYXJ5LlxuICAgIC8vIEl0IGhhcyBiZWVuIGFkYXB0ZWQgaGVyZSBmb3Igc3RyaWN0ZXIgYWRoZXJlbmNlIHRvIFJGQyAzOTg2XG4gICAgaWYgKHN0ci5sZW5ndGggPT09IDApIHtcbiAgICAgICAgcmV0dXJuIHN0cjtcbiAgICB9XG5cbiAgICB2YXIgc3RyaW5nID0gc3RyO1xuICAgIGlmICh0eXBlb2Ygc3RyID09PSAnc3ltYm9sJykge1xuICAgICAgICBzdHJpbmcgPSBTeW1ib2wucHJvdG90eXBlLnRvU3RyaW5nLmNhbGwoc3RyKTtcbiAgICB9IGVsc2UgaWYgKHR5cGVvZiBzdHIgIT09ICdzdHJpbmcnKSB7XG4gICAgICAgIHN0cmluZyA9IFN0cmluZyhzdHIpO1xuICAgIH1cblxuICAgIGlmIChjaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgcmV0dXJuIGVzY2FwZShzdHJpbmcpLnJlcGxhY2UoLyV1WzAtOWEtZl17NH0vZ2ksIGZ1bmN0aW9uICgkMCkge1xuICAgICAgICAgICAgcmV0dXJuICclMjYlMjMnICsgcGFyc2VJbnQoJDAuc2xpY2UoMiksIDE2KSArICclM0InO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICB2YXIgb3V0ID0gJyc7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBzdHJpbmcubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgdmFyIGMgPSBzdHJpbmcuY2hhckNvZGVBdChpKTtcblxuICAgICAgICBpZiAoXG4gICAgICAgICAgICBjID09PSAweDJEIC8vIC1cbiAgICAgICAgICAgIHx8IGMgPT09IDB4MkUgLy8gLlxuICAgICAgICAgICAgfHwgYyA9PT0gMHg1RiAvLyBfXG4gICAgICAgICAgICB8fCBjID09PSAweDdFIC8vIH5cbiAgICAgICAgICAgIHx8IChjID49IDB4MzAgJiYgYyA8PSAweDM5KSAvLyAwLTlcbiAgICAgICAgICAgIHx8IChjID49IDB4NDEgJiYgYyA8PSAweDVBKSAvLyBhLXpcbiAgICAgICAgICAgIHx8IChjID49IDB4NjEgJiYgYyA8PSAweDdBKSAvLyBBLVpcbiAgICAgICAgICAgIHx8IChmb3JtYXQgPT09IGZvcm1hdHMuUkZDMTczOCAmJiAoYyA9PT0gMHgyOCB8fCBjID09PSAweDI5KSkgLy8gKCApXG4gICAgICAgICkge1xuICAgICAgICAgICAgb3V0ICs9IHN0cmluZy5jaGFyQXQoaSk7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjIDwgMHg4MCkge1xuICAgICAgICAgICAgb3V0ID0gb3V0ICsgaGV4VGFibGVbY107XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChjIDwgMHg4MDApIHtcbiAgICAgICAgICAgIG91dCA9IG91dCArIChoZXhUYWJsZVsweEMwIHwgKGMgPj4gNildICsgaGV4VGFibGVbMHg4MCB8IChjICYgMHgzRildKTtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG5cbiAgICAgICAgaWYgKGMgPCAweEQ4MDAgfHwgYyA+PSAweEUwMDApIHtcbiAgICAgICAgICAgIG91dCA9IG91dCArIChoZXhUYWJsZVsweEUwIHwgKGMgPj4gMTIpXSArIGhleFRhYmxlWzB4ODAgfCAoKGMgPj4gNikgJiAweDNGKV0gKyBoZXhUYWJsZVsweDgwIHwgKGMgJiAweDNGKV0pO1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cblxuICAgICAgICBpICs9IDE7XG4gICAgICAgIGMgPSAweDEwMDAwICsgKCgoYyAmIDB4M0ZGKSA8PCAxMCkgfCAoc3RyaW5nLmNoYXJDb2RlQXQoaSkgJiAweDNGRikpO1xuICAgICAgICAvKiBlc2xpbnQgb3BlcmF0b3ItbGluZWJyZWFrOiBbMiwgXCJiZWZvcmVcIl0gKi9cbiAgICAgICAgb3V0ICs9IGhleFRhYmxlWzB4RjAgfCAoYyA+PiAxOCldXG4gICAgICAgICAgICArIGhleFRhYmxlWzB4ODAgfCAoKGMgPj4gMTIpICYgMHgzRildXG4gICAgICAgICAgICArIGhleFRhYmxlWzB4ODAgfCAoKGMgPj4gNikgJiAweDNGKV1cbiAgICAgICAgICAgICsgaGV4VGFibGVbMHg4MCB8IChjICYgMHgzRildO1xuICAgIH1cblxuICAgIHJldHVybiBvdXQ7XG59O1xuXG52YXIgY29tcGFjdCA9IGZ1bmN0aW9uIGNvbXBhY3QodmFsdWUpIHtcbiAgICB2YXIgcXVldWUgPSBbeyBvYmo6IHsgbzogdmFsdWUgfSwgcHJvcDogJ28nIH1dO1xuICAgIHZhciByZWZzID0gW107XG5cbiAgICBmb3IgKHZhciBpID0gMDsgaSA8IHF1ZXVlLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBpdGVtID0gcXVldWVbaV07XG4gICAgICAgIHZhciBvYmogPSBpdGVtLm9ialtpdGVtLnByb3BdO1xuXG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMob2JqKTtcbiAgICAgICAgZm9yICh2YXIgaiA9IDA7IGogPCBrZXlzLmxlbmd0aDsgKytqKSB7XG4gICAgICAgICAgICB2YXIga2V5ID0ga2V5c1tqXTtcbiAgICAgICAgICAgIHZhciB2YWwgPSBvYmpba2V5XTtcbiAgICAgICAgICAgIGlmICh0eXBlb2YgdmFsID09PSAnb2JqZWN0JyAmJiB2YWwgIT09IG51bGwgJiYgcmVmcy5pbmRleE9mKHZhbCkgPT09IC0xKSB7XG4gICAgICAgICAgICAgICAgcXVldWUucHVzaCh7IG9iajogb2JqLCBwcm9wOiBrZXkgfSk7XG4gICAgICAgICAgICAgICAgcmVmcy5wdXNoKHZhbCk7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICBjb21wYWN0UXVldWUocXVldWUpO1xuXG4gICAgcmV0dXJuIHZhbHVlO1xufTtcblxudmFyIGlzUmVnRXhwID0gZnVuY3Rpb24gaXNSZWdFeHAob2JqKSB7XG4gICAgcmV0dXJuIE9iamVjdC5wcm90b3R5cGUudG9TdHJpbmcuY2FsbChvYmopID09PSAnW29iamVjdCBSZWdFeHBdJztcbn07XG5cbnZhciBpc0J1ZmZlciA9IGZ1bmN0aW9uIGlzQnVmZmVyKG9iaikge1xuICAgIGlmICghb2JqIHx8IHR5cGVvZiBvYmogIT09ICdvYmplY3QnKSB7XG4gICAgICAgIHJldHVybiBmYWxzZTtcbiAgICB9XG5cbiAgICByZXR1cm4gISEob2JqLmNvbnN0cnVjdG9yICYmIG9iai5jb25zdHJ1Y3Rvci5pc0J1ZmZlciAmJiBvYmouY29uc3RydWN0b3IuaXNCdWZmZXIob2JqKSk7XG59O1xuXG52YXIgY29tYmluZSA9IGZ1bmN0aW9uIGNvbWJpbmUoYSwgYikge1xuICAgIHJldHVybiBbXS5jb25jYXQoYSwgYik7XG59O1xuXG52YXIgbWF5YmVNYXAgPSBmdW5jdGlvbiBtYXliZU1hcCh2YWwsIGZuKSB7XG4gICAgaWYgKGlzQXJyYXkodmFsKSkge1xuICAgICAgICB2YXIgbWFwcGVkID0gW107XG4gICAgICAgIGZvciAodmFyIGkgPSAwOyBpIDwgdmFsLmxlbmd0aDsgaSArPSAxKSB7XG4gICAgICAgICAgICBtYXBwZWQucHVzaChmbih2YWxbaV0pKTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gbWFwcGVkO1xuICAgIH1cbiAgICByZXR1cm4gZm4odmFsKTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0ge1xuICAgIGFycmF5VG9PYmplY3Q6IGFycmF5VG9PYmplY3QsXG4gICAgYXNzaWduOiBhc3NpZ24sXG4gICAgY29tYmluZTogY29tYmluZSxcbiAgICBjb21wYWN0OiBjb21wYWN0LFxuICAgIGRlY29kZTogZGVjb2RlLFxuICAgIGVuY29kZTogZW5jb2RlLFxuICAgIGlzQnVmZmVyOiBpc0J1ZmZlcixcbiAgICBpc1JlZ0V4cDogaXNSZWdFeHAsXG4gICAgbWF5YmVNYXA6IG1heWJlTWFwLFxuICAgIG1lcmdlOiBtZXJnZVxufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBnZXRTaWRlQ2hhbm5lbCA9IHJlcXVpcmUoJ3NpZGUtY2hhbm5lbCcpO1xudmFyIHV0aWxzID0gcmVxdWlyZSgnLi91dGlscycpO1xudmFyIGZvcm1hdHMgPSByZXF1aXJlKCcuL2Zvcm1hdHMnKTtcbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xuXG52YXIgYXJyYXlQcmVmaXhHZW5lcmF0b3JzID0ge1xuICAgIGJyYWNrZXRzOiBmdW5jdGlvbiBicmFja2V0cyhwcmVmaXgpIHtcbiAgICAgICAgcmV0dXJuIHByZWZpeCArICdbXSc7XG4gICAgfSxcbiAgICBjb21tYTogJ2NvbW1hJyxcbiAgICBpbmRpY2VzOiBmdW5jdGlvbiBpbmRpY2VzKHByZWZpeCwga2V5KSB7XG4gICAgICAgIHJldHVybiBwcmVmaXggKyAnWycgKyBrZXkgKyAnXSc7XG4gICAgfSxcbiAgICByZXBlYXQ6IGZ1bmN0aW9uIHJlcGVhdChwcmVmaXgpIHtcbiAgICAgICAgcmV0dXJuIHByZWZpeDtcbiAgICB9XG59O1xuXG52YXIgaXNBcnJheSA9IEFycmF5LmlzQXJyYXk7XG52YXIgcHVzaCA9IEFycmF5LnByb3RvdHlwZS5wdXNoO1xudmFyIHB1c2hUb0FycmF5ID0gZnVuY3Rpb24gKGFyciwgdmFsdWVPckFycmF5KSB7XG4gICAgcHVzaC5hcHBseShhcnIsIGlzQXJyYXkodmFsdWVPckFycmF5KSA/IHZhbHVlT3JBcnJheSA6IFt2YWx1ZU9yQXJyYXldKTtcbn07XG5cbnZhciB0b0lTTyA9IERhdGUucHJvdG90eXBlLnRvSVNPU3RyaW5nO1xuXG52YXIgZGVmYXVsdEZvcm1hdCA9IGZvcm1hdHNbJ2RlZmF1bHQnXTtcbnZhciBkZWZhdWx0cyA9IHtcbiAgICBhZGRRdWVyeVByZWZpeDogZmFsc2UsXG4gICAgYWxsb3dEb3RzOiBmYWxzZSxcbiAgICBjaGFyc2V0OiAndXRmLTgnLFxuICAgIGNoYXJzZXRTZW50aW5lbDogZmFsc2UsXG4gICAgZGVsaW1pdGVyOiAnJicsXG4gICAgZW5jb2RlOiB0cnVlLFxuICAgIGVuY29kZXI6IHV0aWxzLmVuY29kZSxcbiAgICBlbmNvZGVWYWx1ZXNPbmx5OiBmYWxzZSxcbiAgICBmb3JtYXQ6IGRlZmF1bHRGb3JtYXQsXG4gICAgZm9ybWF0dGVyOiBmb3JtYXRzLmZvcm1hdHRlcnNbZGVmYXVsdEZvcm1hdF0sXG4gICAgLy8gZGVwcmVjYXRlZFxuICAgIGluZGljZXM6IGZhbHNlLFxuICAgIHNlcmlhbGl6ZURhdGU6IGZ1bmN0aW9uIHNlcmlhbGl6ZURhdGUoZGF0ZSkge1xuICAgICAgICByZXR1cm4gdG9JU08uY2FsbChkYXRlKTtcbiAgICB9LFxuICAgIHNraXBOdWxsczogZmFsc2UsXG4gICAgc3RyaWN0TnVsbEhhbmRsaW5nOiBmYWxzZVxufTtcblxudmFyIGlzTm9uTnVsbGlzaFByaW1pdGl2ZSA9IGZ1bmN0aW9uIGlzTm9uTnVsbGlzaFByaW1pdGl2ZSh2KSB7XG4gICAgcmV0dXJuIHR5cGVvZiB2ID09PSAnc3RyaW5nJ1xuICAgICAgICB8fCB0eXBlb2YgdiA9PT0gJ251bWJlcidcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdib29sZWFuJ1xuICAgICAgICB8fCB0eXBlb2YgdiA9PT0gJ3N5bWJvbCdcbiAgICAgICAgfHwgdHlwZW9mIHYgPT09ICdiaWdpbnQnO1xufTtcblxudmFyIHNlbnRpbmVsID0ge307XG5cbnZhciBzdHJpbmdpZnkgPSBmdW5jdGlvbiBzdHJpbmdpZnkoXG4gICAgb2JqZWN0LFxuICAgIHByZWZpeCxcbiAgICBnZW5lcmF0ZUFycmF5UHJlZml4LFxuICAgIGNvbW1hUm91bmRUcmlwLFxuICAgIHN0cmljdE51bGxIYW5kbGluZyxcbiAgICBza2lwTnVsbHMsXG4gICAgZW5jb2RlcixcbiAgICBmaWx0ZXIsXG4gICAgc29ydCxcbiAgICBhbGxvd0RvdHMsXG4gICAgc2VyaWFsaXplRGF0ZSxcbiAgICBmb3JtYXQsXG4gICAgZm9ybWF0dGVyLFxuICAgIGVuY29kZVZhbHVlc09ubHksXG4gICAgY2hhcnNldCxcbiAgICBzaWRlQ2hhbm5lbFxuKSB7XG4gICAgdmFyIG9iaiA9IG9iamVjdDtcblxuICAgIHZhciB0bXBTYyA9IHNpZGVDaGFubmVsO1xuICAgIHZhciBzdGVwID0gMDtcbiAgICB2YXIgZmluZEZsYWcgPSBmYWxzZTtcbiAgICB3aGlsZSAoKHRtcFNjID0gdG1wU2MuZ2V0KHNlbnRpbmVsKSkgIT09IHZvaWQgdW5kZWZpbmVkICYmICFmaW5kRmxhZykge1xuICAgICAgICAvLyBXaGVyZSBvYmplY3QgbGFzdCBhcHBlYXJlZCBpbiB0aGUgcmVmIHRyZWVcbiAgICAgICAgdmFyIHBvcyA9IHRtcFNjLmdldChvYmplY3QpO1xuICAgICAgICBzdGVwICs9IDE7XG4gICAgICAgIGlmICh0eXBlb2YgcG9zICE9PSAndW5kZWZpbmVkJykge1xuICAgICAgICAgICAgaWYgKHBvcyA9PT0gc3RlcCkge1xuICAgICAgICAgICAgICAgIHRocm93IG5ldyBSYW5nZUVycm9yKCdDeWNsaWMgb2JqZWN0IHZhbHVlJyk7XG4gICAgICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgICAgIGZpbmRGbGFnID0gdHJ1ZTsgLy8gQnJlYWsgd2hpbGVcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgICAgICBpZiAodHlwZW9mIHRtcFNjLmdldChzZW50aW5lbCkgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBzdGVwID0gMDtcbiAgICAgICAgfVxuICAgIH1cblxuICAgIGlmICh0eXBlb2YgZmlsdGVyID09PSAnZnVuY3Rpb24nKSB7XG4gICAgICAgIG9iaiA9IGZpbHRlcihwcmVmaXgsIG9iaik7XG4gICAgfSBlbHNlIGlmIChvYmogaW5zdGFuY2VvZiBEYXRlKSB7XG4gICAgICAgIG9iaiA9IHNlcmlhbGl6ZURhdGUob2JqKTtcbiAgICB9IGVsc2UgaWYgKGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgaXNBcnJheShvYmopKSB7XG4gICAgICAgIG9iaiA9IHV0aWxzLm1heWJlTWFwKG9iaiwgZnVuY3Rpb24gKHZhbHVlKSB7XG4gICAgICAgICAgICBpZiAodmFsdWUgaW5zdGFuY2VvZiBEYXRlKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHNlcmlhbGl6ZURhdGUodmFsdWUpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmV0dXJuIHZhbHVlO1xuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICBpZiAob2JqID09PSBudWxsKSB7XG4gICAgICAgIGlmIChzdHJpY3ROdWxsSGFuZGxpbmcpIHtcbiAgICAgICAgICAgIHJldHVybiBlbmNvZGVyICYmICFlbmNvZGVWYWx1ZXNPbmx5ID8gZW5jb2RlcihwcmVmaXgsIGRlZmF1bHRzLmVuY29kZXIsIGNoYXJzZXQsICdrZXknLCBmb3JtYXQpIDogcHJlZml4O1xuICAgICAgICB9XG5cbiAgICAgICAgb2JqID0gJyc7XG4gICAgfVxuXG4gICAgaWYgKGlzTm9uTnVsbGlzaFByaW1pdGl2ZShvYmopIHx8IHV0aWxzLmlzQnVmZmVyKG9iaikpIHtcbiAgICAgICAgaWYgKGVuY29kZXIpIHtcbiAgICAgICAgICAgIHZhciBrZXlWYWx1ZSA9IGVuY29kZVZhbHVlc09ubHkgPyBwcmVmaXggOiBlbmNvZGVyKHByZWZpeCwgZGVmYXVsdHMuZW5jb2RlciwgY2hhcnNldCwgJ2tleScsIGZvcm1hdCk7XG4gICAgICAgICAgICByZXR1cm4gW2Zvcm1hdHRlcihrZXlWYWx1ZSkgKyAnPScgKyBmb3JtYXR0ZXIoZW5jb2RlcihvYmosIGRlZmF1bHRzLmVuY29kZXIsIGNoYXJzZXQsICd2YWx1ZScsIGZvcm1hdCkpXTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gW2Zvcm1hdHRlcihwcmVmaXgpICsgJz0nICsgZm9ybWF0dGVyKFN0cmluZyhvYmopKV07XG4gICAgfVxuXG4gICAgdmFyIHZhbHVlcyA9IFtdO1xuXG4gICAgaWYgKHR5cGVvZiBvYmogPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIHJldHVybiB2YWx1ZXM7XG4gICAgfVxuXG4gICAgdmFyIG9iaktleXM7XG4gICAgaWYgKGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdjb21tYScgJiYgaXNBcnJheShvYmopKSB7XG4gICAgICAgIC8vIHdlIG5lZWQgdG8gam9pbiBlbGVtZW50cyBpblxuICAgICAgICBpZiAoZW5jb2RlVmFsdWVzT25seSAmJiBlbmNvZGVyKSB7XG4gICAgICAgICAgICBvYmogPSB1dGlscy5tYXliZU1hcChvYmosIGVuY29kZXIpO1xuICAgICAgICB9XG4gICAgICAgIG9iaktleXMgPSBbeyB2YWx1ZTogb2JqLmxlbmd0aCA+IDAgPyBvYmouam9pbignLCcpIHx8IG51bGwgOiB2b2lkIHVuZGVmaW5lZCB9XTtcbiAgICB9IGVsc2UgaWYgKGlzQXJyYXkoZmlsdGVyKSkge1xuICAgICAgICBvYmpLZXlzID0gZmlsdGVyO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXMob2JqKTtcbiAgICAgICAgb2JqS2V5cyA9IHNvcnQgPyBrZXlzLnNvcnQoc29ydCkgOiBrZXlzO1xuICAgIH1cblxuICAgIHZhciBhZGp1c3RlZFByZWZpeCA9IGNvbW1hUm91bmRUcmlwICYmIGlzQXJyYXkob2JqKSAmJiBvYmoubGVuZ3RoID09PSAxID8gcHJlZml4ICsgJ1tdJyA6IHByZWZpeDtcblxuICAgIGZvciAodmFyIGogPSAwOyBqIDwgb2JqS2V5cy5sZW5ndGg7ICsraikge1xuICAgICAgICB2YXIga2V5ID0gb2JqS2V5c1tqXTtcbiAgICAgICAgdmFyIHZhbHVlID0gdHlwZW9mIGtleSA9PT0gJ29iamVjdCcgJiYgdHlwZW9mIGtleS52YWx1ZSAhPT0gJ3VuZGVmaW5lZCcgPyBrZXkudmFsdWUgOiBvYmpba2V5XTtcblxuICAgICAgICBpZiAoc2tpcE51bGxzICYmIHZhbHVlID09PSBudWxsKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuXG4gICAgICAgIHZhciBrZXlQcmVmaXggPSBpc0FycmF5KG9iailcbiAgICAgICAgICAgID8gdHlwZW9mIGdlbmVyYXRlQXJyYXlQcmVmaXggPT09ICdmdW5jdGlvbicgPyBnZW5lcmF0ZUFycmF5UHJlZml4KGFkanVzdGVkUHJlZml4LCBrZXkpIDogYWRqdXN0ZWRQcmVmaXhcbiAgICAgICAgICAgIDogYWRqdXN0ZWRQcmVmaXggKyAoYWxsb3dEb3RzID8gJy4nICsga2V5IDogJ1snICsga2V5ICsgJ10nKTtcblxuICAgICAgICBzaWRlQ2hhbm5lbC5zZXQob2JqZWN0LCBzdGVwKTtcbiAgICAgICAgdmFyIHZhbHVlU2lkZUNoYW5uZWwgPSBnZXRTaWRlQ2hhbm5lbCgpO1xuICAgICAgICB2YWx1ZVNpZGVDaGFubmVsLnNldChzZW50aW5lbCwgc2lkZUNoYW5uZWwpO1xuICAgICAgICBwdXNoVG9BcnJheSh2YWx1ZXMsIHN0cmluZ2lmeShcbiAgICAgICAgICAgIHZhbHVlLFxuICAgICAgICAgICAga2V5UHJlZml4LFxuICAgICAgICAgICAgZ2VuZXJhdGVBcnJheVByZWZpeCxcbiAgICAgICAgICAgIGNvbW1hUm91bmRUcmlwLFxuICAgICAgICAgICAgc3RyaWN0TnVsbEhhbmRsaW5nLFxuICAgICAgICAgICAgc2tpcE51bGxzLFxuICAgICAgICAgICAgZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2NvbW1hJyAmJiBlbmNvZGVWYWx1ZXNPbmx5ICYmIGlzQXJyYXkob2JqKSA/IG51bGwgOiBlbmNvZGVyLFxuICAgICAgICAgICAgZmlsdGVyLFxuICAgICAgICAgICAgc29ydCxcbiAgICAgICAgICAgIGFsbG93RG90cyxcbiAgICAgICAgICAgIHNlcmlhbGl6ZURhdGUsXG4gICAgICAgICAgICBmb3JtYXQsXG4gICAgICAgICAgICBmb3JtYXR0ZXIsXG4gICAgICAgICAgICBlbmNvZGVWYWx1ZXNPbmx5LFxuICAgICAgICAgICAgY2hhcnNldCxcbiAgICAgICAgICAgIHZhbHVlU2lkZUNoYW5uZWxcbiAgICAgICAgKSk7XG4gICAgfVxuXG4gICAgcmV0dXJuIHZhbHVlcztcbn07XG5cbnZhciBub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zID0gZnVuY3Rpb24gbm9ybWFsaXplU3RyaW5naWZ5T3B0aW9ucyhvcHRzKSB7XG4gICAgaWYgKCFvcHRzKSB7XG4gICAgICAgIHJldHVybiBkZWZhdWx0cztcbiAgICB9XG5cbiAgICBpZiAob3B0cy5lbmNvZGVyICE9PSBudWxsICYmIHR5cGVvZiBvcHRzLmVuY29kZXIgIT09ICd1bmRlZmluZWQnICYmIHR5cGVvZiBvcHRzLmVuY29kZXIgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignRW5jb2RlciBoYXMgdG8gYmUgYSBmdW5jdGlvbi4nKTtcbiAgICB9XG5cbiAgICB2YXIgY2hhcnNldCA9IG9wdHMuY2hhcnNldCB8fCBkZWZhdWx0cy5jaGFyc2V0O1xuICAgIGlmICh0eXBlb2Ygb3B0cy5jaGFyc2V0ICE9PSAndW5kZWZpbmVkJyAmJiBvcHRzLmNoYXJzZXQgIT09ICd1dGYtOCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGNoYXJzZXQgb3B0aW9uIG11c3QgYmUgZWl0aGVyIHV0Zi04LCBpc28tODg1OS0xLCBvciB1bmRlZmluZWQnKTtcbiAgICB9XG5cbiAgICB2YXIgZm9ybWF0ID0gZm9ybWF0c1snZGVmYXVsdCddO1xuICAgIGlmICh0eXBlb2Ygb3B0cy5mb3JtYXQgIT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgIGlmICghaGFzLmNhbGwoZm9ybWF0cy5mb3JtYXR0ZXJzLCBvcHRzLmZvcm1hdCkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBUeXBlRXJyb3IoJ1Vua25vd24gZm9ybWF0IG9wdGlvbiBwcm92aWRlZC4nKTtcbiAgICAgICAgfVxuICAgICAgICBmb3JtYXQgPSBvcHRzLmZvcm1hdDtcbiAgICB9XG4gICAgdmFyIGZvcm1hdHRlciA9IGZvcm1hdHMuZm9ybWF0dGVyc1tmb3JtYXRdO1xuXG4gICAgdmFyIGZpbHRlciA9IGRlZmF1bHRzLmZpbHRlcjtcbiAgICBpZiAodHlwZW9mIG9wdHMuZmlsdGVyID09PSAnZnVuY3Rpb24nIHx8IGlzQXJyYXkob3B0cy5maWx0ZXIpKSB7XG4gICAgICAgIGZpbHRlciA9IG9wdHMuZmlsdGVyO1xuICAgIH1cblxuICAgIHJldHVybiB7XG4gICAgICAgIGFkZFF1ZXJ5UHJlZml4OiB0eXBlb2Ygb3B0cy5hZGRRdWVyeVByZWZpeCA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5hZGRRdWVyeVByZWZpeCA6IGRlZmF1bHRzLmFkZFF1ZXJ5UHJlZml4LFxuICAgICAgICBhbGxvd0RvdHM6IHR5cGVvZiBvcHRzLmFsbG93RG90cyA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5hbGxvd0RvdHMgOiAhIW9wdHMuYWxsb3dEb3RzLFxuICAgICAgICBjaGFyc2V0OiBjaGFyc2V0LFxuICAgICAgICBjaGFyc2V0U2VudGluZWw6IHR5cGVvZiBvcHRzLmNoYXJzZXRTZW50aW5lbCA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5jaGFyc2V0U2VudGluZWwgOiBkZWZhdWx0cy5jaGFyc2V0U2VudGluZWwsXG4gICAgICAgIGRlbGltaXRlcjogdHlwZW9mIG9wdHMuZGVsaW1pdGVyID09PSAndW5kZWZpbmVkJyA/IGRlZmF1bHRzLmRlbGltaXRlciA6IG9wdHMuZGVsaW1pdGVyLFxuICAgICAgICBlbmNvZGU6IHR5cGVvZiBvcHRzLmVuY29kZSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5lbmNvZGUgOiBkZWZhdWx0cy5lbmNvZGUsXG4gICAgICAgIGVuY29kZXI6IHR5cGVvZiBvcHRzLmVuY29kZXIgPT09ICdmdW5jdGlvbicgPyBvcHRzLmVuY29kZXIgOiBkZWZhdWx0cy5lbmNvZGVyLFxuICAgICAgICBlbmNvZGVWYWx1ZXNPbmx5OiB0eXBlb2Ygb3B0cy5lbmNvZGVWYWx1ZXNPbmx5ID09PSAnYm9vbGVhbicgPyBvcHRzLmVuY29kZVZhbHVlc09ubHkgOiBkZWZhdWx0cy5lbmNvZGVWYWx1ZXNPbmx5LFxuICAgICAgICBmaWx0ZXI6IGZpbHRlcixcbiAgICAgICAgZm9ybWF0OiBmb3JtYXQsXG4gICAgICAgIGZvcm1hdHRlcjogZm9ybWF0dGVyLFxuICAgICAgICBzZXJpYWxpemVEYXRlOiB0eXBlb2Ygb3B0cy5zZXJpYWxpemVEYXRlID09PSAnZnVuY3Rpb24nID8gb3B0cy5zZXJpYWxpemVEYXRlIDogZGVmYXVsdHMuc2VyaWFsaXplRGF0ZSxcbiAgICAgICAgc2tpcE51bGxzOiB0eXBlb2Ygb3B0cy5za2lwTnVsbHMgPT09ICdib29sZWFuJyA/IG9wdHMuc2tpcE51bGxzIDogZGVmYXVsdHMuc2tpcE51bGxzLFxuICAgICAgICBzb3J0OiB0eXBlb2Ygb3B0cy5zb3J0ID09PSAnZnVuY3Rpb24nID8gb3B0cy5zb3J0IDogbnVsbCxcbiAgICAgICAgc3RyaWN0TnVsbEhhbmRsaW5nOiB0eXBlb2Ygb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgPT09ICdib29sZWFuJyA/IG9wdHMuc3RyaWN0TnVsbEhhbmRsaW5nIDogZGVmYXVsdHMuc3RyaWN0TnVsbEhhbmRsaW5nXG4gICAgfTtcbn07XG5cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gKG9iamVjdCwgb3B0cykge1xuICAgIHZhciBvYmogPSBvYmplY3Q7XG4gICAgdmFyIG9wdGlvbnMgPSBub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zKG9wdHMpO1xuXG4gICAgdmFyIG9iaktleXM7XG4gICAgdmFyIGZpbHRlcjtcblxuICAgIGlmICh0eXBlb2Ygb3B0aW9ucy5maWx0ZXIgPT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgZmlsdGVyID0gb3B0aW9ucy5maWx0ZXI7XG4gICAgICAgIG9iaiA9IGZpbHRlcignJywgb2JqKTtcbiAgICB9IGVsc2UgaWYgKGlzQXJyYXkob3B0aW9ucy5maWx0ZXIpKSB7XG4gICAgICAgIGZpbHRlciA9IG9wdGlvbnMuZmlsdGVyO1xuICAgICAgICBvYmpLZXlzID0gZmlsdGVyO1xuICAgIH1cblxuICAgIHZhciBrZXlzID0gW107XG5cbiAgICBpZiAodHlwZW9mIG9iaiAhPT0gJ29iamVjdCcgfHwgb2JqID09PSBudWxsKSB7XG4gICAgICAgIHJldHVybiAnJztcbiAgICB9XG5cbiAgICB2YXIgYXJyYXlGb3JtYXQ7XG4gICAgaWYgKG9wdHMgJiYgb3B0cy5hcnJheUZvcm1hdCBpbiBhcnJheVByZWZpeEdlbmVyYXRvcnMpIHtcbiAgICAgICAgYXJyYXlGb3JtYXQgPSBvcHRzLmFycmF5Rm9ybWF0O1xuICAgIH0gZWxzZSBpZiAob3B0cyAmJiAnaW5kaWNlcycgaW4gb3B0cykge1xuICAgICAgICBhcnJheUZvcm1hdCA9IG9wdHMuaW5kaWNlcyA/ICdpbmRpY2VzJyA6ICdyZXBlYXQnO1xuICAgIH0gZWxzZSB7XG4gICAgICAgIGFycmF5Rm9ybWF0ID0gJ2luZGljZXMnO1xuICAgIH1cblxuICAgIHZhciBnZW5lcmF0ZUFycmF5UHJlZml4ID0gYXJyYXlQcmVmaXhHZW5lcmF0b3JzW2FycmF5Rm9ybWF0XTtcbiAgICBpZiAob3B0cyAmJiAnY29tbWFSb3VuZFRyaXAnIGluIG9wdHMgJiYgdHlwZW9mIG9wdHMuY29tbWFSb3VuZFRyaXAgIT09ICdib29sZWFuJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdgY29tbWFSb3VuZFRyaXBgIG11c3QgYmUgYSBib29sZWFuLCBvciBhYnNlbnQnKTtcbiAgICB9XG4gICAgdmFyIGNvbW1hUm91bmRUcmlwID0gZ2VuZXJhdGVBcnJheVByZWZpeCA9PT0gJ2NvbW1hJyAmJiBvcHRzICYmIG9wdHMuY29tbWFSb3VuZFRyaXA7XG5cbiAgICBpZiAoIW9iaktleXMpIHtcbiAgICAgICAgb2JqS2V5cyA9IE9iamVjdC5rZXlzKG9iaik7XG4gICAgfVxuXG4gICAgaWYgKG9wdGlvbnMuc29ydCkge1xuICAgICAgICBvYmpLZXlzLnNvcnQob3B0aW9ucy5zb3J0KTtcbiAgICB9XG5cbiAgICB2YXIgc2lkZUNoYW5uZWwgPSBnZXRTaWRlQ2hhbm5lbCgpO1xuICAgIGZvciAodmFyIGkgPSAwOyBpIDwgb2JqS2V5cy5sZW5ndGg7ICsraSkge1xuICAgICAgICB2YXIga2V5ID0gb2JqS2V5c1tpXTtcblxuICAgICAgICBpZiAob3B0aW9ucy5za2lwTnVsbHMgJiYgb2JqW2tleV0gPT09IG51bGwpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHB1c2hUb0FycmF5KGtleXMsIHN0cmluZ2lmeShcbiAgICAgICAgICAgIG9ialtrZXldLFxuICAgICAgICAgICAga2V5LFxuICAgICAgICAgICAgZ2VuZXJhdGVBcnJheVByZWZpeCxcbiAgICAgICAgICAgIGNvbW1hUm91bmRUcmlwLFxuICAgICAgICAgICAgb3B0aW9ucy5zdHJpY3ROdWxsSGFuZGxpbmcsXG4gICAgICAgICAgICBvcHRpb25zLnNraXBOdWxscyxcbiAgICAgICAgICAgIG9wdGlvbnMuZW5jb2RlID8gb3B0aW9ucy5lbmNvZGVyIDogbnVsbCxcbiAgICAgICAgICAgIG9wdGlvbnMuZmlsdGVyLFxuICAgICAgICAgICAgb3B0aW9ucy5zb3J0LFxuICAgICAgICAgICAgb3B0aW9ucy5hbGxvd0RvdHMsXG4gICAgICAgICAgICBvcHRpb25zLnNlcmlhbGl6ZURhdGUsXG4gICAgICAgICAgICBvcHRpb25zLmZvcm1hdCxcbiAgICAgICAgICAgIG9wdGlvbnMuZm9ybWF0dGVyLFxuICAgICAgICAgICAgb3B0aW9ucy5lbmNvZGVWYWx1ZXNPbmx5LFxuICAgICAgICAgICAgb3B0aW9ucy5jaGFyc2V0LFxuICAgICAgICAgICAgc2lkZUNoYW5uZWxcbiAgICAgICAgKSk7XG4gICAgfVxuXG4gICAgdmFyIGpvaW5lZCA9IGtleXMuam9pbihvcHRpb25zLmRlbGltaXRlcik7XG4gICAgdmFyIHByZWZpeCA9IG9wdGlvbnMuYWRkUXVlcnlQcmVmaXggPT09IHRydWUgPyAnPycgOiAnJztcblxuICAgIGlmIChvcHRpb25zLmNoYXJzZXRTZW50aW5lbCkge1xuICAgICAgICBpZiAob3B0aW9ucy5jaGFyc2V0ID09PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgICAgIC8vIGVuY29kZVVSSUNvbXBvbmVudCgnJiMxMDAwMzsnKSwgdGhlIFwibnVtZXJpYyBlbnRpdHlcIiByZXByZXNlbnRhdGlvbiBvZiBhIGNoZWNrbWFya1xuICAgICAgICAgICAgcHJlZml4ICs9ICd1dGY4PSUyNiUyMzEwMDAzJTNCJic7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgICAvLyBlbmNvZGVVUklDb21wb25lbnQoJ1x1MjcxMycpXG4gICAgICAgICAgICBwcmVmaXggKz0gJ3V0Zjg9JUUyJTlDJTkzJic7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4gam9pbmVkLmxlbmd0aCA+IDAgPyBwcmVmaXggKyBqb2luZWQgOiAnJztcbn07XG4iLCAiJ3VzZSBzdHJpY3QnO1xuXG52YXIgdXRpbHMgPSByZXF1aXJlKCcuL3V0aWxzJyk7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5O1xudmFyIGlzQXJyYXkgPSBBcnJheS5pc0FycmF5O1xuXG52YXIgZGVmYXVsdHMgPSB7XG4gICAgYWxsb3dEb3RzOiBmYWxzZSxcbiAgICBhbGxvd1Byb3RvdHlwZXM6IGZhbHNlLFxuICAgIGFsbG93U3BhcnNlOiBmYWxzZSxcbiAgICBhcnJheUxpbWl0OiAyMCxcbiAgICBjaGFyc2V0OiAndXRmLTgnLFxuICAgIGNoYXJzZXRTZW50aW5lbDogZmFsc2UsXG4gICAgY29tbWE6IGZhbHNlLFxuICAgIGRlY29kZXI6IHV0aWxzLmRlY29kZSxcbiAgICBkZWxpbWl0ZXI6ICcmJyxcbiAgICBkZXB0aDogNSxcbiAgICBpZ25vcmVRdWVyeVByZWZpeDogZmFsc2UsXG4gICAgaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzOiBmYWxzZSxcbiAgICBwYXJhbWV0ZXJMaW1pdDogMTAwMCxcbiAgICBwYXJzZUFycmF5czogdHJ1ZSxcbiAgICBwbGFpbk9iamVjdHM6IGZhbHNlLFxuICAgIHN0cmljdE51bGxIYW5kbGluZzogZmFsc2Vcbn07XG5cbnZhciBpbnRlcnByZXROdW1lcmljRW50aXRpZXMgPSBmdW5jdGlvbiAoc3RyKSB7XG4gICAgcmV0dXJuIHN0ci5yZXBsYWNlKC8mIyhcXGQrKTsvZywgZnVuY3Rpb24gKCQwLCBudW1iZXJTdHIpIHtcbiAgICAgICAgcmV0dXJuIFN0cmluZy5mcm9tQ2hhckNvZGUocGFyc2VJbnQobnVtYmVyU3RyLCAxMCkpO1xuICAgIH0pO1xufTtcblxudmFyIHBhcnNlQXJyYXlWYWx1ZSA9IGZ1bmN0aW9uICh2YWwsIG9wdGlvbnMpIHtcbiAgICBpZiAodmFsICYmIHR5cGVvZiB2YWwgPT09ICdzdHJpbmcnICYmIG9wdGlvbnMuY29tbWEgJiYgdmFsLmluZGV4T2YoJywnKSA+IC0xKSB7XG4gICAgICAgIHJldHVybiB2YWwuc3BsaXQoJywnKTtcbiAgICB9XG5cbiAgICByZXR1cm4gdmFsO1xufTtcblxuLy8gVGhpcyBpcyB3aGF0IGJyb3dzZXJzIHdpbGwgc3VibWl0IHdoZW4gdGhlIFx1MjcxMyBjaGFyYWN0ZXIgb2NjdXJzIGluIGFuXG4vLyBhcHBsaWNhdGlvbi94LXd3dy1mb3JtLXVybGVuY29kZWQgYm9keSBhbmQgdGhlIGVuY29kaW5nIG9mIHRoZSBwYWdlIGNvbnRhaW5pbmdcbi8vIHRoZSBmb3JtIGlzIGlzby04ODU5LTEsIG9yIHdoZW4gdGhlIHN1Ym1pdHRlZCBmb3JtIGhhcyBhbiBhY2NlcHQtY2hhcnNldFxuLy8gYXR0cmlidXRlIG9mIGlzby04ODU5LTEuIFByZXN1bWFibHkgYWxzbyB3aXRoIG90aGVyIGNoYXJzZXRzIHRoYXQgZG8gbm90IGNvbnRhaW5cbi8vIHRoZSBcdTI3MTMgY2hhcmFjdGVyLCBzdWNoIGFzIHVzLWFzY2lpLlxudmFyIGlzb1NlbnRpbmVsID0gJ3V0Zjg9JTI2JTIzMTAwMDMlM0InOyAvLyBlbmNvZGVVUklDb21wb25lbnQoJyYjMTAwMDM7JylcblxuLy8gVGhlc2UgYXJlIHRoZSBwZXJjZW50LWVuY29kZWQgdXRmLTggb2N0ZXRzIHJlcHJlc2VudGluZyBhIGNoZWNrbWFyaywgaW5kaWNhdGluZyB0aGF0IHRoZSByZXF1ZXN0IGFjdHVhbGx5IGlzIHV0Zi04IGVuY29kZWQuXG52YXIgY2hhcnNldFNlbnRpbmVsID0gJ3V0Zjg9JUUyJTlDJTkzJzsgLy8gZW5jb2RlVVJJQ29tcG9uZW50KCdcdTI3MTMnKVxuXG52YXIgcGFyc2VWYWx1ZXMgPSBmdW5jdGlvbiBwYXJzZVF1ZXJ5U3RyaW5nVmFsdWVzKHN0ciwgb3B0aW9ucykge1xuICAgIHZhciBvYmogPSB7IF9fcHJvdG9fXzogbnVsbCB9O1xuXG4gICAgdmFyIGNsZWFuU3RyID0gb3B0aW9ucy5pZ25vcmVRdWVyeVByZWZpeCA/IHN0ci5yZXBsYWNlKC9eXFw/LywgJycpIDogc3RyO1xuICAgIHZhciBsaW1pdCA9IG9wdGlvbnMucGFyYW1ldGVyTGltaXQgPT09IEluZmluaXR5ID8gdW5kZWZpbmVkIDogb3B0aW9ucy5wYXJhbWV0ZXJMaW1pdDtcbiAgICB2YXIgcGFydHMgPSBjbGVhblN0ci5zcGxpdChvcHRpb25zLmRlbGltaXRlciwgbGltaXQpO1xuICAgIHZhciBza2lwSW5kZXggPSAtMTsgLy8gS2VlcCB0cmFjayBvZiB3aGVyZSB0aGUgdXRmOCBzZW50aW5lbCB3YXMgZm91bmRcbiAgICB2YXIgaTtcblxuICAgIHZhciBjaGFyc2V0ID0gb3B0aW9ucy5jaGFyc2V0O1xuICAgIGlmIChvcHRpb25zLmNoYXJzZXRTZW50aW5lbCkge1xuICAgICAgICBmb3IgKGkgPSAwOyBpIDwgcGFydHMubGVuZ3RoOyArK2kpIHtcbiAgICAgICAgICAgIGlmIChwYXJ0c1tpXS5pbmRleE9mKCd1dGY4PScpID09PSAwKSB7XG4gICAgICAgICAgICAgICAgaWYgKHBhcnRzW2ldID09PSBjaGFyc2V0U2VudGluZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgY2hhcnNldCA9ICd1dGYtOCc7XG4gICAgICAgICAgICAgICAgfSBlbHNlIGlmIChwYXJ0c1tpXSA9PT0gaXNvU2VudGluZWwpIHtcbiAgICAgICAgICAgICAgICAgICAgY2hhcnNldCA9ICdpc28tODg1OS0xJztcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICAgICAgc2tpcEluZGV4ID0gaTtcbiAgICAgICAgICAgICAgICBpID0gcGFydHMubGVuZ3RoOyAvLyBUaGUgZXNsaW50IHNldHRpbmdzIGRvIG5vdCBhbGxvdyBicmVhaztcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cblxuICAgIGZvciAoaSA9IDA7IGkgPCBwYXJ0cy5sZW5ndGg7ICsraSkge1xuICAgICAgICBpZiAoaSA9PT0gc2tpcEluZGV4KSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICB2YXIgcGFydCA9IHBhcnRzW2ldO1xuXG4gICAgICAgIHZhciBicmFja2V0RXF1YWxzUG9zID0gcGFydC5pbmRleE9mKCddPScpO1xuICAgICAgICB2YXIgcG9zID0gYnJhY2tldEVxdWFsc1BvcyA9PT0gLTEgPyBwYXJ0LmluZGV4T2YoJz0nKSA6IGJyYWNrZXRFcXVhbHNQb3MgKyAxO1xuXG4gICAgICAgIHZhciBrZXksIHZhbDtcbiAgICAgICAgaWYgKHBvcyA9PT0gLTEpIHtcbiAgICAgICAgICAgIGtleSA9IG9wdGlvbnMuZGVjb2RlcihwYXJ0LCBkZWZhdWx0cy5kZWNvZGVyLCBjaGFyc2V0LCAna2V5Jyk7XG4gICAgICAgICAgICB2YWwgPSBvcHRpb25zLnN0cmljdE51bGxIYW5kbGluZyA/IG51bGwgOiAnJztcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIGtleSA9IG9wdGlvbnMuZGVjb2RlcihwYXJ0LnNsaWNlKDAsIHBvcyksIGRlZmF1bHRzLmRlY29kZXIsIGNoYXJzZXQsICdrZXknKTtcbiAgICAgICAgICAgIHZhbCA9IHV0aWxzLm1heWJlTWFwKFxuICAgICAgICAgICAgICAgIHBhcnNlQXJyYXlWYWx1ZShwYXJ0LnNsaWNlKHBvcyArIDEpLCBvcHRpb25zKSxcbiAgICAgICAgICAgICAgICBmdW5jdGlvbiAoZW5jb2RlZFZhbCkge1xuICAgICAgICAgICAgICAgICAgICByZXR1cm4gb3B0aW9ucy5kZWNvZGVyKGVuY29kZWRWYWwsIGRlZmF1bHRzLmRlY29kZXIsIGNoYXJzZXQsICd2YWx1ZScpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAodmFsICYmIG9wdGlvbnMuaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzICYmIGNoYXJzZXQgPT09ICdpc28tODg1OS0xJykge1xuICAgICAgICAgICAgdmFsID0gaW50ZXJwcmV0TnVtZXJpY0VudGl0aWVzKHZhbCk7XG4gICAgICAgIH1cblxuICAgICAgICBpZiAocGFydC5pbmRleE9mKCdbXT0nKSA+IC0xKSB7XG4gICAgICAgICAgICB2YWwgPSBpc0FycmF5KHZhbCkgPyBbdmFsXSA6IHZhbDtcbiAgICAgICAgfVxuXG4gICAgICAgIGlmIChoYXMuY2FsbChvYmosIGtleSkpIHtcbiAgICAgICAgICAgIG9ialtrZXldID0gdXRpbHMuY29tYmluZShvYmpba2V5XSwgdmFsKTtcbiAgICAgICAgfSBlbHNlIHtcbiAgICAgICAgICAgIG9ialtrZXldID0gdmFsO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIG9iajtcbn07XG5cbnZhciBwYXJzZU9iamVjdCA9IGZ1bmN0aW9uIChjaGFpbiwgdmFsLCBvcHRpb25zLCB2YWx1ZXNQYXJzZWQpIHtcbiAgICB2YXIgbGVhZiA9IHZhbHVlc1BhcnNlZCA/IHZhbCA6IHBhcnNlQXJyYXlWYWx1ZSh2YWwsIG9wdGlvbnMpO1xuXG4gICAgZm9yICh2YXIgaSA9IGNoYWluLmxlbmd0aCAtIDE7IGkgPj0gMDsgLS1pKSB7XG4gICAgICAgIHZhciBvYmo7XG4gICAgICAgIHZhciByb290ID0gY2hhaW5baV07XG5cbiAgICAgICAgaWYgKHJvb3QgPT09ICdbXScgJiYgb3B0aW9ucy5wYXJzZUFycmF5cykge1xuICAgICAgICAgICAgb2JqID0gW10uY29uY2F0KGxlYWYpO1xuICAgICAgICB9IGVsc2Uge1xuICAgICAgICAgICAgb2JqID0gb3B0aW9ucy5wbGFpbk9iamVjdHMgPyBPYmplY3QuY3JlYXRlKG51bGwpIDoge307XG4gICAgICAgICAgICB2YXIgY2xlYW5Sb290ID0gcm9vdC5jaGFyQXQoMCkgPT09ICdbJyAmJiByb290LmNoYXJBdChyb290Lmxlbmd0aCAtIDEpID09PSAnXScgPyByb290LnNsaWNlKDEsIC0xKSA6IHJvb3Q7XG4gICAgICAgICAgICB2YXIgaW5kZXggPSBwYXJzZUludChjbGVhblJvb3QsIDEwKTtcbiAgICAgICAgICAgIGlmICghb3B0aW9ucy5wYXJzZUFycmF5cyAmJiBjbGVhblJvb3QgPT09ICcnKSB7XG4gICAgICAgICAgICAgICAgb2JqID0geyAwOiBsZWFmIH07XG4gICAgICAgICAgICB9IGVsc2UgaWYgKFxuICAgICAgICAgICAgICAgICFpc05hTihpbmRleClcbiAgICAgICAgICAgICAgICAmJiByb290ICE9PSBjbGVhblJvb3RcbiAgICAgICAgICAgICAgICAmJiBTdHJpbmcoaW5kZXgpID09PSBjbGVhblJvb3RcbiAgICAgICAgICAgICAgICAmJiBpbmRleCA+PSAwXG4gICAgICAgICAgICAgICAgJiYgKG9wdGlvbnMucGFyc2VBcnJheXMgJiYgaW5kZXggPD0gb3B0aW9ucy5hcnJheUxpbWl0KVxuICAgICAgICAgICAgKSB7XG4gICAgICAgICAgICAgICAgb2JqID0gW107XG4gICAgICAgICAgICAgICAgb2JqW2luZGV4XSA9IGxlYWY7XG4gICAgICAgICAgICB9IGVsc2UgaWYgKGNsZWFuUm9vdCAhPT0gJ19fcHJvdG9fXycpIHtcbiAgICAgICAgICAgICAgICBvYmpbY2xlYW5Sb290XSA9IGxlYWY7XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBsZWFmID0gb2JqO1xuICAgIH1cblxuICAgIHJldHVybiBsZWFmO1xufTtcblxudmFyIHBhcnNlS2V5cyA9IGZ1bmN0aW9uIHBhcnNlUXVlcnlTdHJpbmdLZXlzKGdpdmVuS2V5LCB2YWwsIG9wdGlvbnMsIHZhbHVlc1BhcnNlZCkge1xuICAgIGlmICghZ2l2ZW5LZXkpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cblxuICAgIC8vIFRyYW5zZm9ybSBkb3Qgbm90YXRpb24gdG8gYnJhY2tldCBub3RhdGlvblxuICAgIHZhciBrZXkgPSBvcHRpb25zLmFsbG93RG90cyA/IGdpdmVuS2V5LnJlcGxhY2UoL1xcLihbXi5bXSspL2csICdbJDFdJykgOiBnaXZlbktleTtcblxuICAgIC8vIFRoZSByZWdleCBjaHVua3NcblxuICAgIHZhciBicmFja2V0cyA9IC8oXFxbW15bXFxdXSpdKS87XG4gICAgdmFyIGNoaWxkID0gLyhcXFtbXltcXF1dKl0pL2c7XG5cbiAgICAvLyBHZXQgdGhlIHBhcmVudFxuXG4gICAgdmFyIHNlZ21lbnQgPSBvcHRpb25zLmRlcHRoID4gMCAmJiBicmFja2V0cy5leGVjKGtleSk7XG4gICAgdmFyIHBhcmVudCA9IHNlZ21lbnQgPyBrZXkuc2xpY2UoMCwgc2VnbWVudC5pbmRleCkgOiBrZXk7XG5cbiAgICAvLyBTdGFzaCB0aGUgcGFyZW50IGlmIGl0IGV4aXN0c1xuXG4gICAgdmFyIGtleXMgPSBbXTtcbiAgICBpZiAocGFyZW50KSB7XG4gICAgICAgIC8vIElmIHdlIGFyZW4ndCB1c2luZyBwbGFpbiBvYmplY3RzLCBvcHRpb25hbGx5IHByZWZpeCBrZXlzIHRoYXQgd291bGQgb3ZlcndyaXRlIG9iamVjdCBwcm90b3R5cGUgcHJvcGVydGllc1xuICAgICAgICBpZiAoIW9wdGlvbnMucGxhaW5PYmplY3RzICYmIGhhcy5jYWxsKE9iamVjdC5wcm90b3R5cGUsIHBhcmVudCkpIHtcbiAgICAgICAgICAgIGlmICghb3B0aW9ucy5hbGxvd1Byb3RvdHlwZXMpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cblxuICAgICAgICBrZXlzLnB1c2gocGFyZW50KTtcbiAgICB9XG5cbiAgICAvLyBMb29wIHRocm91Z2ggY2hpbGRyZW4gYXBwZW5kaW5nIHRvIHRoZSBhcnJheSB1bnRpbCB3ZSBoaXQgZGVwdGhcblxuICAgIHZhciBpID0gMDtcbiAgICB3aGlsZSAob3B0aW9ucy5kZXB0aCA+IDAgJiYgKHNlZ21lbnQgPSBjaGlsZC5leGVjKGtleSkpICE9PSBudWxsICYmIGkgPCBvcHRpb25zLmRlcHRoKSB7XG4gICAgICAgIGkgKz0gMTtcbiAgICAgICAgaWYgKCFvcHRpb25zLnBsYWluT2JqZWN0cyAmJiBoYXMuY2FsbChPYmplY3QucHJvdG90eXBlLCBzZWdtZW50WzFdLnNsaWNlKDEsIC0xKSkpIHtcbiAgICAgICAgICAgIGlmICghb3B0aW9ucy5hbGxvd1Byb3RvdHlwZXMpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgIH1cbiAgICAgICAga2V5cy5wdXNoKHNlZ21lbnRbMV0pO1xuICAgIH1cblxuICAgIC8vIElmIHRoZXJlJ3MgYSByZW1haW5kZXIsIGp1c3QgYWRkIHdoYXRldmVyIGlzIGxlZnRcblxuICAgIGlmIChzZWdtZW50KSB7XG4gICAgICAgIGtleXMucHVzaCgnWycgKyBrZXkuc2xpY2Uoc2VnbWVudC5pbmRleCkgKyAnXScpO1xuICAgIH1cblxuICAgIHJldHVybiBwYXJzZU9iamVjdChrZXlzLCB2YWwsIG9wdGlvbnMsIHZhbHVlc1BhcnNlZCk7XG59O1xuXG52YXIgbm9ybWFsaXplUGFyc2VPcHRpb25zID0gZnVuY3Rpb24gbm9ybWFsaXplUGFyc2VPcHRpb25zKG9wdHMpIHtcbiAgICBpZiAoIW9wdHMpIHtcbiAgICAgICAgcmV0dXJuIGRlZmF1bHRzO1xuICAgIH1cblxuICAgIGlmIChvcHRzLmRlY29kZXIgIT09IG51bGwgJiYgb3B0cy5kZWNvZGVyICE9PSB1bmRlZmluZWQgJiYgdHlwZW9mIG9wdHMuZGVjb2RlciAhPT0gJ2Z1bmN0aW9uJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKCdEZWNvZGVyIGhhcyB0byBiZSBhIGZ1bmN0aW9uLicpO1xuICAgIH1cblxuICAgIGlmICh0eXBlb2Ygb3B0cy5jaGFyc2V0ICE9PSAndW5kZWZpbmVkJyAmJiBvcHRzLmNoYXJzZXQgIT09ICd1dGYtOCcgJiYgb3B0cy5jaGFyc2V0ICE9PSAnaXNvLTg4NTktMScpIHtcbiAgICAgICAgdGhyb3cgbmV3IFR5cGVFcnJvcignVGhlIGNoYXJzZXQgb3B0aW9uIG11c3QgYmUgZWl0aGVyIHV0Zi04LCBpc28tODg1OS0xLCBvciB1bmRlZmluZWQnKTtcbiAgICB9XG4gICAgdmFyIGNoYXJzZXQgPSB0eXBlb2Ygb3B0cy5jaGFyc2V0ID09PSAndW5kZWZpbmVkJyA/IGRlZmF1bHRzLmNoYXJzZXQgOiBvcHRzLmNoYXJzZXQ7XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBhbGxvd0RvdHM6IHR5cGVvZiBvcHRzLmFsbG93RG90cyA9PT0gJ3VuZGVmaW5lZCcgPyBkZWZhdWx0cy5hbGxvd0RvdHMgOiAhIW9wdHMuYWxsb3dEb3RzLFxuICAgICAgICBhbGxvd1Byb3RvdHlwZXM6IHR5cGVvZiBvcHRzLmFsbG93UHJvdG90eXBlcyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5hbGxvd1Byb3RvdHlwZXMgOiBkZWZhdWx0cy5hbGxvd1Byb3RvdHlwZXMsXG4gICAgICAgIGFsbG93U3BhcnNlOiB0eXBlb2Ygb3B0cy5hbGxvd1NwYXJzZSA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5hbGxvd1NwYXJzZSA6IGRlZmF1bHRzLmFsbG93U3BhcnNlLFxuICAgICAgICBhcnJheUxpbWl0OiB0eXBlb2Ygb3B0cy5hcnJheUxpbWl0ID09PSAnbnVtYmVyJyA/IG9wdHMuYXJyYXlMaW1pdCA6IGRlZmF1bHRzLmFycmF5TGltaXQsXG4gICAgICAgIGNoYXJzZXQ6IGNoYXJzZXQsXG4gICAgICAgIGNoYXJzZXRTZW50aW5lbDogdHlwZW9mIG9wdHMuY2hhcnNldFNlbnRpbmVsID09PSAnYm9vbGVhbicgPyBvcHRzLmNoYXJzZXRTZW50aW5lbCA6IGRlZmF1bHRzLmNoYXJzZXRTZW50aW5lbCxcbiAgICAgICAgY29tbWE6IHR5cGVvZiBvcHRzLmNvbW1hID09PSAnYm9vbGVhbicgPyBvcHRzLmNvbW1hIDogZGVmYXVsdHMuY29tbWEsXG4gICAgICAgIGRlY29kZXI6IHR5cGVvZiBvcHRzLmRlY29kZXIgPT09ICdmdW5jdGlvbicgPyBvcHRzLmRlY29kZXIgOiBkZWZhdWx0cy5kZWNvZGVyLFxuICAgICAgICBkZWxpbWl0ZXI6IHR5cGVvZiBvcHRzLmRlbGltaXRlciA9PT0gJ3N0cmluZycgfHwgdXRpbHMuaXNSZWdFeHAob3B0cy5kZWxpbWl0ZXIpID8gb3B0cy5kZWxpbWl0ZXIgOiBkZWZhdWx0cy5kZWxpbWl0ZXIsXG4gICAgICAgIC8vIGVzbGludC1kaXNhYmxlLW5leHQtbGluZSBuby1pbXBsaWNpdC1jb2VyY2lvbiwgbm8tZXh0cmEtcGFyZW5zXG4gICAgICAgIGRlcHRoOiAodHlwZW9mIG9wdHMuZGVwdGggPT09ICdudW1iZXInIHx8IG9wdHMuZGVwdGggPT09IGZhbHNlKSA/ICtvcHRzLmRlcHRoIDogZGVmYXVsdHMuZGVwdGgsXG4gICAgICAgIGlnbm9yZVF1ZXJ5UHJlZml4OiBvcHRzLmlnbm9yZVF1ZXJ5UHJlZml4ID09PSB0cnVlLFxuICAgICAgICBpbnRlcnByZXROdW1lcmljRW50aXRpZXM6IHR5cGVvZiBvcHRzLmludGVycHJldE51bWVyaWNFbnRpdGllcyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMgOiBkZWZhdWx0cy5pbnRlcnByZXROdW1lcmljRW50aXRpZXMsXG4gICAgICAgIHBhcmFtZXRlckxpbWl0OiB0eXBlb2Ygb3B0cy5wYXJhbWV0ZXJMaW1pdCA9PT0gJ251bWJlcicgPyBvcHRzLnBhcmFtZXRlckxpbWl0IDogZGVmYXVsdHMucGFyYW1ldGVyTGltaXQsXG4gICAgICAgIHBhcnNlQXJyYXlzOiBvcHRzLnBhcnNlQXJyYXlzICE9PSBmYWxzZSxcbiAgICAgICAgcGxhaW5PYmplY3RzOiB0eXBlb2Ygb3B0cy5wbGFpbk9iamVjdHMgPT09ICdib29sZWFuJyA/IG9wdHMucGxhaW5PYmplY3RzIDogZGVmYXVsdHMucGxhaW5PYmplY3RzLFxuICAgICAgICBzdHJpY3ROdWxsSGFuZGxpbmc6IHR5cGVvZiBvcHRzLnN0cmljdE51bGxIYW5kbGluZyA9PT0gJ2Jvb2xlYW4nID8gb3B0cy5zdHJpY3ROdWxsSGFuZGxpbmcgOiBkZWZhdWx0cy5zdHJpY3ROdWxsSGFuZGxpbmdcbiAgICB9O1xufTtcblxubW9kdWxlLmV4cG9ydHMgPSBmdW5jdGlvbiAoc3RyLCBvcHRzKSB7XG4gICAgdmFyIG9wdGlvbnMgPSBub3JtYWxpemVQYXJzZU9wdGlvbnMob3B0cyk7XG5cbiAgICBpZiAoc3RyID09PSAnJyB8fCBzdHIgPT09IG51bGwgfHwgdHlwZW9mIHN0ciA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgcmV0dXJuIG9wdGlvbnMucGxhaW5PYmplY3RzID8gT2JqZWN0LmNyZWF0ZShudWxsKSA6IHt9O1xuICAgIH1cblxuICAgIHZhciB0ZW1wT2JqID0gdHlwZW9mIHN0ciA9PT0gJ3N0cmluZycgPyBwYXJzZVZhbHVlcyhzdHIsIG9wdGlvbnMpIDogc3RyO1xuICAgIHZhciBvYmogPSBvcHRpb25zLnBsYWluT2JqZWN0cyA/IE9iamVjdC5jcmVhdGUobnVsbCkgOiB7fTtcblxuICAgIC8vIEl0ZXJhdGUgb3ZlciB0aGUga2V5cyBhbmQgc2V0dXAgdGhlIG5ldyBvYmplY3RcblxuICAgIHZhciBrZXlzID0gT2JqZWN0LmtleXModGVtcE9iaik7XG4gICAgZm9yICh2YXIgaSA9IDA7IGkgPCBrZXlzLmxlbmd0aDsgKytpKSB7XG4gICAgICAgIHZhciBrZXkgPSBrZXlzW2ldO1xuICAgICAgICB2YXIgbmV3T2JqID0gcGFyc2VLZXlzKGtleSwgdGVtcE9ialtrZXldLCBvcHRpb25zLCB0eXBlb2Ygc3RyID09PSAnc3RyaW5nJyk7XG4gICAgICAgIG9iaiA9IHV0aWxzLm1lcmdlKG9iaiwgbmV3T2JqLCBvcHRpb25zKTtcbiAgICB9XG5cbiAgICBpZiAob3B0aW9ucy5hbGxvd1NwYXJzZSA9PT0gdHJ1ZSkge1xuICAgICAgICByZXR1cm4gb2JqO1xuICAgIH1cblxuICAgIHJldHVybiB1dGlscy5jb21wYWN0KG9iaik7XG59O1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHN0cmluZ2lmeSA9IHJlcXVpcmUoJy4vc3RyaW5naWZ5Jyk7XG52YXIgcGFyc2UgPSByZXF1aXJlKCcuL3BhcnNlJyk7XG52YXIgZm9ybWF0cyA9IHJlcXVpcmUoJy4vZm9ybWF0cycpO1xuXG5tb2R1bGUuZXhwb3J0cyA9IHtcbiAgICBmb3JtYXRzOiBmb3JtYXRzLFxuICAgIHBhcnNlOiBwYXJzZSxcbiAgICBzdHJpbmdpZnk6IHN0cmluZ2lmeVxufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbi8qKlxuICogQ2hlY2sgaWYgd2UncmUgcmVxdWlyZWQgdG8gYWRkIGEgcG9ydCBudW1iZXIuXG4gKlxuICogQHNlZSBodHRwczovL3VybC5zcGVjLndoYXR3Zy5vcmcvI2RlZmF1bHQtcG9ydFxuICogQHBhcmFtIHtOdW1iZXJ8U3RyaW5nfSBwb3J0IFBvcnQgbnVtYmVyIHdlIG5lZWQgdG8gY2hlY2tcbiAqIEBwYXJhbSB7U3RyaW5nfSBwcm90b2NvbCBQcm90b2NvbCB3ZSBuZWVkIHRvIGNoZWNrIGFnYWluc3QuXG4gKiBAcmV0dXJucyB7Qm9vbGVhbn0gSXMgaXQgYSBkZWZhdWx0IHBvcnQgZm9yIHRoZSBnaXZlbiBwcm90b2NvbFxuICogQGFwaSBwcml2YXRlXG4gKi9cbm1vZHVsZS5leHBvcnRzID0gZnVuY3Rpb24gcmVxdWlyZWQocG9ydCwgcHJvdG9jb2wpIHtcbiAgcHJvdG9jb2wgPSBwcm90b2NvbC5zcGxpdCgnOicpWzBdO1xuICBwb3J0ID0gK3BvcnQ7XG5cbiAgaWYgKCFwb3J0KSByZXR1cm4gZmFsc2U7XG5cbiAgc3dpdGNoIChwcm90b2NvbCkge1xuICAgIGNhc2UgJ2h0dHAnOlxuICAgIGNhc2UgJ3dzJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gODA7XG5cbiAgICBjYXNlICdodHRwcyc6XG4gICAgY2FzZSAnd3NzJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gNDQzO1xuXG4gICAgY2FzZSAnZnRwJzpcbiAgICByZXR1cm4gcG9ydCAhPT0gMjE7XG5cbiAgICBjYXNlICdnb3BoZXInOlxuICAgIHJldHVybiBwb3J0ICE9PSA3MDtcblxuICAgIGNhc2UgJ2ZpbGUnOlxuICAgIHJldHVybiBmYWxzZTtcbiAgfVxuXG4gIHJldHVybiBwb3J0ICE9PSAwO1xufTtcbiIsICIndXNlIHN0cmljdCc7XG5cbnZhciBoYXMgPSBPYmplY3QucHJvdG90eXBlLmhhc093blByb3BlcnR5XG4gICwgdW5kZWY7XG5cbi8qKlxuICogRGVjb2RlIGEgVVJJIGVuY29kZWQgc3RyaW5nLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBpbnB1dCBUaGUgVVJJIGVuY29kZWQgc3RyaW5nLlxuICogQHJldHVybnMge1N0cmluZ3xOdWxsfSBUaGUgZGVjb2RlZCBzdHJpbmcuXG4gKiBAYXBpIHByaXZhdGVcbiAqL1xuZnVuY3Rpb24gZGVjb2RlKGlucHV0KSB7XG4gIHRyeSB7XG4gICAgcmV0dXJuIGRlY29kZVVSSUNvbXBvbmVudChpbnB1dC5yZXBsYWNlKC9cXCsvZywgJyAnKSk7XG4gIH0gY2F0Y2ggKGUpIHtcbiAgICByZXR1cm4gbnVsbDtcbiAgfVxufVxuXG4vKipcbiAqIEF0dGVtcHRzIHRvIGVuY29kZSBhIGdpdmVuIGlucHV0LlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBpbnB1dCBUaGUgc3RyaW5nIHRoYXQgbmVlZHMgdG8gYmUgZW5jb2RlZC5cbiAqIEByZXR1cm5zIHtTdHJpbmd8TnVsbH0gVGhlIGVuY29kZWQgc3RyaW5nLlxuICogQGFwaSBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGVuY29kZShpbnB1dCkge1xuICB0cnkge1xuICAgIHJldHVybiBlbmNvZGVVUklDb21wb25lbnQoaW5wdXQpO1xuICB9IGNhdGNoIChlKSB7XG4gICAgcmV0dXJuIG51bGw7XG4gIH1cbn1cblxuLyoqXG4gKiBTaW1wbGUgcXVlcnkgc3RyaW5nIHBhcnNlci5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gcXVlcnkgVGhlIHF1ZXJ5IHN0cmluZyB0aGF0IG5lZWRzIHRvIGJlIHBhcnNlZC5cbiAqIEByZXR1cm5zIHtPYmplY3R9XG4gKiBAYXBpIHB1YmxpY1xuICovXG5mdW5jdGlvbiBxdWVyeXN0cmluZyhxdWVyeSkge1xuICB2YXIgcGFyc2VyID0gLyhbXj0/IyZdKyk9PyhbXiZdKikvZ1xuICAgICwgcmVzdWx0ID0ge31cbiAgICAsIHBhcnQ7XG5cbiAgd2hpbGUgKHBhcnQgPSBwYXJzZXIuZXhlYyhxdWVyeSkpIHtcbiAgICB2YXIga2V5ID0gZGVjb2RlKHBhcnRbMV0pXG4gICAgICAsIHZhbHVlID0gZGVjb2RlKHBhcnRbMl0pO1xuXG4gICAgLy9cbiAgICAvLyBQcmV2ZW50IG92ZXJyaWRpbmcgb2YgZXhpc3RpbmcgcHJvcGVydGllcy4gVGhpcyBlbnN1cmVzIHRoYXQgYnVpbGQtaW5cbiAgICAvLyBtZXRob2RzIGxpa2UgYHRvU3RyaW5nYCBvciBfX3Byb3RvX18gYXJlIG5vdCBvdmVycmlkZW4gYnkgbWFsaWNpb3VzXG4gICAgLy8gcXVlcnlzdHJpbmdzLlxuICAgIC8vXG4gICAgLy8gSW4gdGhlIGNhc2UgaWYgZmFpbGVkIGRlY29kaW5nLCB3ZSB3YW50IHRvIG9taXQgdGhlIGtleS92YWx1ZSBwYWlyc1xuICAgIC8vIGZyb20gdGhlIHJlc3VsdC5cbiAgICAvL1xuICAgIGlmIChrZXkgPT09IG51bGwgfHwgdmFsdWUgPT09IG51bGwgfHwga2V5IGluIHJlc3VsdCkgY29udGludWU7XG4gICAgcmVzdWx0W2tleV0gPSB2YWx1ZTtcbiAgfVxuXG4gIHJldHVybiByZXN1bHQ7XG59XG5cbi8qKlxuICogVHJhbnNmb3JtIGEgcXVlcnkgc3RyaW5nIHRvIGFuIG9iamVjdC5cbiAqXG4gKiBAcGFyYW0ge09iamVjdH0gb2JqIE9iamVjdCB0aGF0IHNob3VsZCBiZSB0cmFuc2Zvcm1lZC5cbiAqIEBwYXJhbSB7U3RyaW5nfSBwcmVmaXggT3B0aW9uYWwgcHJlZml4LlxuICogQHJldHVybnMge1N0cmluZ31cbiAqIEBhcGkgcHVibGljXG4gKi9cbmZ1bmN0aW9uIHF1ZXJ5c3RyaW5naWZ5KG9iaiwgcHJlZml4KSB7XG4gIHByZWZpeCA9IHByZWZpeCB8fCAnJztcblxuICB2YXIgcGFpcnMgPSBbXVxuICAgICwgdmFsdWVcbiAgICAsIGtleTtcblxuICAvL1xuICAvLyBPcHRpb25hbGx5IHByZWZpeCB3aXRoIGEgJz8nIGlmIG5lZWRlZFxuICAvL1xuICBpZiAoJ3N0cmluZycgIT09IHR5cGVvZiBwcmVmaXgpIHByZWZpeCA9ICc/JztcblxuICBmb3IgKGtleSBpbiBvYmopIHtcbiAgICBpZiAoaGFzLmNhbGwob2JqLCBrZXkpKSB7XG4gICAgICB2YWx1ZSA9IG9ialtrZXldO1xuXG4gICAgICAvL1xuICAgICAgLy8gRWRnZSBjYXNlcyB3aGVyZSB3ZSBhY3R1YWxseSB3YW50IHRvIGVuY29kZSB0aGUgdmFsdWUgdG8gYW4gZW1wdHlcbiAgICAgIC8vIHN0cmluZyBpbnN0ZWFkIG9mIHRoZSBzdHJpbmdpZmllZCB2YWx1ZS5cbiAgICAgIC8vXG4gICAgICBpZiAoIXZhbHVlICYmICh2YWx1ZSA9PT0gbnVsbCB8fCB2YWx1ZSA9PT0gdW5kZWYgfHwgaXNOYU4odmFsdWUpKSkge1xuICAgICAgICB2YWx1ZSA9ICcnO1xuICAgICAgfVxuXG4gICAgICBrZXkgPSBlbmNvZGUoa2V5KTtcbiAgICAgIHZhbHVlID0gZW5jb2RlKHZhbHVlKTtcblxuICAgICAgLy9cbiAgICAgIC8vIElmIHdlIGZhaWxlZCB0byBlbmNvZGUgdGhlIHN0cmluZ3MsIHdlIHNob3VsZCBiYWlsIG91dCBhcyB3ZSBkb24ndFxuICAgICAgLy8gd2FudCB0byBhZGQgaW52YWxpZCBzdHJpbmdzIHRvIHRoZSBxdWVyeS5cbiAgICAgIC8vXG4gICAgICBpZiAoa2V5ID09PSBudWxsIHx8IHZhbHVlID09PSBudWxsKSBjb250aW51ZTtcbiAgICAgIHBhaXJzLnB1c2goa2V5ICsnPScrIHZhbHVlKTtcbiAgICB9XG4gIH1cblxuICByZXR1cm4gcGFpcnMubGVuZ3RoID8gcHJlZml4ICsgcGFpcnMuam9pbignJicpIDogJyc7XG59XG5cbi8vXG4vLyBFeHBvc2UgdGhlIG1vZHVsZS5cbi8vXG5leHBvcnRzLnN0cmluZ2lmeSA9IHF1ZXJ5c3RyaW5naWZ5O1xuZXhwb3J0cy5wYXJzZSA9IHF1ZXJ5c3RyaW5nO1xuIiwgIid1c2Ugc3RyaWN0JztcblxudmFyIHJlcXVpcmVkID0gcmVxdWlyZSgncmVxdWlyZXMtcG9ydCcpXG4gICwgcXMgPSByZXF1aXJlKCdxdWVyeXN0cmluZ2lmeScpXG4gICwgY29udHJvbE9yV2hpdGVzcGFjZSA9IC9eW1xceDAwLVxceDIwXFx1MDBhMFxcdTE2ODBcXHUyMDAwLVxcdTIwMGFcXHUyMDI4XFx1MjAyOVxcdTIwMmZcXHUyMDVmXFx1MzAwMFxcdWZlZmZdKy9cbiAgLCBDUkhUTEYgPSAvW1xcblxcclxcdF0vZ1xuICAsIHNsYXNoZXMgPSAvXltBLVphLXpdW0EtWmEtejAtOSstLl0qOlxcL1xcLy9cbiAgLCBwb3J0ID0gLzpcXGQrJC9cbiAgLCBwcm90b2NvbHJlID0gL14oW2Etel1bYS16MC05ListXSo6KT8oXFwvXFwvKT8oW1xcXFwvXSspPyhbXFxTXFxzXSopL2lcbiAgLCB3aW5kb3dzRHJpdmVMZXR0ZXIgPSAvXlthLXpBLVpdOi87XG5cbi8qKlxuICogUmVtb3ZlIGNvbnRyb2wgY2hhcmFjdGVycyBhbmQgd2hpdGVzcGFjZSBmcm9tIHRoZSBiZWdpbm5pbmcgb2YgYSBzdHJpbmcuXG4gKlxuICogQHBhcmFtIHtPYmplY3R8U3RyaW5nfSBzdHIgU3RyaW5nIHRvIHRyaW0uXG4gKiBAcmV0dXJucyB7U3RyaW5nfSBBIG5ldyBzdHJpbmcgcmVwcmVzZW50aW5nIGBzdHJgIHN0cmlwcGVkIG9mIGNvbnRyb2xcbiAqICAgICBjaGFyYWN0ZXJzIGFuZCB3aGl0ZXNwYWNlIGZyb20gaXRzIGJlZ2lubmluZy5cbiAqIEBwdWJsaWNcbiAqL1xuZnVuY3Rpb24gdHJpbUxlZnQoc3RyKSB7XG4gIHJldHVybiAoc3RyID8gc3RyIDogJycpLnRvU3RyaW5nKCkucmVwbGFjZShjb250cm9sT3JXaGl0ZXNwYWNlLCAnJyk7XG59XG5cbi8qKlxuICogVGhlc2UgYXJlIHRoZSBwYXJzZSBydWxlcyBmb3IgdGhlIFVSTCBwYXJzZXIsIGl0IGluZm9ybXMgdGhlIHBhcnNlclxuICogYWJvdXQ6XG4gKlxuICogMC4gVGhlIGNoYXIgaXQgTmVlZHMgdG8gcGFyc2UsIGlmIGl0J3MgYSBzdHJpbmcgaXQgc2hvdWxkIGJlIGRvbmUgdXNpbmdcbiAqICAgIGluZGV4T2YsIFJlZ0V4cCB1c2luZyBleGVjIGFuZCBOYU4gbWVhbnMgc2V0IGFzIGN1cnJlbnQgdmFsdWUuXG4gKiAxLiBUaGUgcHJvcGVydHkgd2Ugc2hvdWxkIHNldCB3aGVuIHBhcnNpbmcgdGhpcyB2YWx1ZS5cbiAqIDIuIEluZGljYXRpb24gaWYgaXQncyBiYWNrd2FyZHMgb3IgZm9yd2FyZCBwYXJzaW5nLCB3aGVuIHNldCBhcyBudW1iZXIgaXQnc1xuICogICAgdGhlIHZhbHVlIG9mIGV4dHJhIGNoYXJzIHRoYXQgc2hvdWxkIGJlIHNwbGl0IG9mZi5cbiAqIDMuIEluaGVyaXQgZnJvbSBsb2NhdGlvbiBpZiBub24gZXhpc3RpbmcgaW4gdGhlIHBhcnNlci5cbiAqIDQuIGB0b0xvd2VyQ2FzZWAgdGhlIHJlc3VsdGluZyB2YWx1ZS5cbiAqL1xudmFyIHJ1bGVzID0gW1xuICBbJyMnLCAnaGFzaCddLCAgICAgICAgICAgICAgICAgICAgICAgIC8vIEV4dHJhY3QgZnJvbSB0aGUgYmFjay5cbiAgWyc/JywgJ3F1ZXJ5J10sICAgICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGJhY2suXG4gIGZ1bmN0aW9uIHNhbml0aXplKGFkZHJlc3MsIHVybCkgeyAgICAgLy8gU2FuaXRpemUgd2hhdCBpcyBsZWZ0IG9mIHRoZSBhZGRyZXNzXG4gICAgcmV0dXJuIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpID8gYWRkcmVzcy5yZXBsYWNlKC9cXFxcL2csICcvJykgOiBhZGRyZXNzO1xuICB9LFxuICBbJy8nLCAncGF0aG5hbWUnXSwgICAgICAgICAgICAgICAgICAgIC8vIEV4dHJhY3QgZnJvbSB0aGUgYmFjay5cbiAgWydAJywgJ2F1dGgnLCAxXSwgICAgICAgICAgICAgICAgICAgICAvLyBFeHRyYWN0IGZyb20gdGhlIGZyb250LlxuICBbTmFOLCAnaG9zdCcsIHVuZGVmaW5lZCwgMSwgMV0sICAgICAgIC8vIFNldCBsZWZ0IG92ZXIgdmFsdWUuXG4gIFsvOihcXGQqKSQvLCAncG9ydCcsIHVuZGVmaW5lZCwgMV0sICAgIC8vIFJlZ0V4cCB0aGUgYmFjay5cbiAgW05hTiwgJ2hvc3RuYW1lJywgdW5kZWZpbmVkLCAxLCAxXSAgICAvLyBTZXQgbGVmdCBvdmVyLlxuXTtcblxuLyoqXG4gKiBUaGVzZSBwcm9wZXJ0aWVzIHNob3VsZCBub3QgYmUgY29waWVkIG9yIGluaGVyaXRlZCBmcm9tLiBUaGlzIGlzIG9ubHkgbmVlZGVkXG4gKiBmb3IgYWxsIG5vbiBibG9iIFVSTCdzIGFzIGEgYmxvYiBVUkwgZG9lcyBub3QgaW5jbHVkZSBhIGhhc2gsIG9ubHkgdGhlXG4gKiBvcmlnaW4uXG4gKlxuICogQHR5cGUge09iamVjdH1cbiAqIEBwcml2YXRlXG4gKi9cbnZhciBpZ25vcmUgPSB7IGhhc2g6IDEsIHF1ZXJ5OiAxIH07XG5cbi8qKlxuICogVGhlIGxvY2F0aW9uIG9iamVjdCBkaWZmZXJzIHdoZW4geW91ciBjb2RlIGlzIGxvYWRlZCB0aHJvdWdoIGEgbm9ybWFsIHBhZ2UsXG4gKiBXb3JrZXIgb3IgdGhyb3VnaCBhIHdvcmtlciB1c2luZyBhIGJsb2IuIEFuZCB3aXRoIHRoZSBibG9iYmxlIGJlZ2lucyB0aGVcbiAqIHRyb3VibGUgYXMgdGhlIGxvY2F0aW9uIG9iamVjdCB3aWxsIGNvbnRhaW4gdGhlIFVSTCBvZiB0aGUgYmxvYiwgbm90IHRoZVxuICogbG9jYXRpb24gb2YgdGhlIHBhZ2Ugd2hlcmUgb3VyIGNvZGUgaXMgbG9hZGVkIGluLiBUaGUgYWN0dWFsIG9yaWdpbiBpc1xuICogZW5jb2RlZCBpbiB0aGUgYHBhdGhuYW1lYCBzbyB3ZSBjYW4gdGhhbmtmdWxseSBnZW5lcmF0ZSBhIGdvb2QgXCJkZWZhdWx0XCJcbiAqIGxvY2F0aW9uIGZyb20gaXQgc28gd2UgY2FuIGdlbmVyYXRlIHByb3BlciByZWxhdGl2ZSBVUkwncyBhZ2Fpbi5cbiAqXG4gKiBAcGFyYW0ge09iamVjdHxTdHJpbmd9IGxvYyBPcHRpb25hbCBkZWZhdWx0IGxvY2F0aW9uIG9iamVjdC5cbiAqIEByZXR1cm5zIHtPYmplY3R9IGxvbGNhdGlvbiBvYmplY3QuXG4gKiBAcHVibGljXG4gKi9cbmZ1bmN0aW9uIGxvbGNhdGlvbihsb2MpIHtcbiAgdmFyIGdsb2JhbFZhcjtcblxuICBpZiAodHlwZW9mIHdpbmRvdyAhPT0gJ3VuZGVmaW5lZCcpIGdsb2JhbFZhciA9IHdpbmRvdztcbiAgZWxzZSBpZiAodHlwZW9mIGdsb2JhbCAhPT0gJ3VuZGVmaW5lZCcpIGdsb2JhbFZhciA9IGdsb2JhbDtcbiAgZWxzZSBpZiAodHlwZW9mIHNlbGYgIT09ICd1bmRlZmluZWQnKSBnbG9iYWxWYXIgPSBzZWxmO1xuICBlbHNlIGdsb2JhbFZhciA9IHt9O1xuXG4gIHZhciBsb2NhdGlvbiA9IGdsb2JhbFZhci5sb2NhdGlvbiB8fCB7fTtcbiAgbG9jID0gbG9jIHx8IGxvY2F0aW9uO1xuXG4gIHZhciBmaW5hbGRlc3RpbmF0aW9uID0ge31cbiAgICAsIHR5cGUgPSB0eXBlb2YgbG9jXG4gICAgLCBrZXk7XG5cbiAgaWYgKCdibG9iOicgPT09IGxvYy5wcm90b2NvbCkge1xuICAgIGZpbmFsZGVzdGluYXRpb24gPSBuZXcgVXJsKHVuZXNjYXBlKGxvYy5wYXRobmFtZSksIHt9KTtcbiAgfSBlbHNlIGlmICgnc3RyaW5nJyA9PT0gdHlwZSkge1xuICAgIGZpbmFsZGVzdGluYXRpb24gPSBuZXcgVXJsKGxvYywge30pO1xuICAgIGZvciAoa2V5IGluIGlnbm9yZSkgZGVsZXRlIGZpbmFsZGVzdGluYXRpb25ba2V5XTtcbiAgfSBlbHNlIGlmICgnb2JqZWN0JyA9PT0gdHlwZSkge1xuICAgIGZvciAoa2V5IGluIGxvYykge1xuICAgICAgaWYgKGtleSBpbiBpZ25vcmUpIGNvbnRpbnVlO1xuICAgICAgZmluYWxkZXN0aW5hdGlvbltrZXldID0gbG9jW2tleV07XG4gICAgfVxuXG4gICAgaWYgKGZpbmFsZGVzdGluYXRpb24uc2xhc2hlcyA9PT0gdW5kZWZpbmVkKSB7XG4gICAgICBmaW5hbGRlc3RpbmF0aW9uLnNsYXNoZXMgPSBzbGFzaGVzLnRlc3QobG9jLmhyZWYpO1xuICAgIH1cbiAgfVxuXG4gIHJldHVybiBmaW5hbGRlc3RpbmF0aW9uO1xufVxuXG4vKipcbiAqIENoZWNrIHdoZXRoZXIgYSBwcm90b2NvbCBzY2hlbWUgaXMgc3BlY2lhbC5cbiAqXG4gKiBAcGFyYW0ge1N0cmluZ30gVGhlIHByb3RvY29sIHNjaGVtZSBvZiB0aGUgVVJMXG4gKiBAcmV0dXJuIHtCb29sZWFufSBgdHJ1ZWAgaWYgdGhlIHByb3RvY29sIHNjaGVtZSBpcyBzcGVjaWFsLCBlbHNlIGBmYWxzZWBcbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIGlzU3BlY2lhbChzY2hlbWUpIHtcbiAgcmV0dXJuIChcbiAgICBzY2hlbWUgPT09ICdmaWxlOicgfHxcbiAgICBzY2hlbWUgPT09ICdmdHA6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ2h0dHA6JyB8fFxuICAgIHNjaGVtZSA9PT0gJ2h0dHBzOicgfHxcbiAgICBzY2hlbWUgPT09ICd3czonIHx8XG4gICAgc2NoZW1lID09PSAnd3NzOidcbiAgKTtcbn1cblxuLyoqXG4gKiBAdHlwZWRlZiBQcm90b2NvbEV4dHJhY3RcbiAqIEB0eXBlIE9iamVjdFxuICogQHByb3BlcnR5IHtTdHJpbmd9IHByb3RvY29sIFByb3RvY29sIG1hdGNoZWQgaW4gdGhlIFVSTCwgaW4gbG93ZXJjYXNlLlxuICogQHByb3BlcnR5IHtCb29sZWFufSBzbGFzaGVzIGB0cnVlYCBpZiBwcm90b2NvbCBpcyBmb2xsb3dlZCBieSBcIi8vXCIsIGVsc2UgYGZhbHNlYC5cbiAqIEBwcm9wZXJ0eSB7U3RyaW5nfSByZXN0IFJlc3Qgb2YgdGhlIFVSTCB0aGF0IGlzIG5vdCBwYXJ0IG9mIHRoZSBwcm90b2NvbC5cbiAqL1xuXG4vKipcbiAqIEV4dHJhY3QgcHJvdG9jb2wgaW5mb3JtYXRpb24gZnJvbSBhIFVSTCB3aXRoL3dpdGhvdXQgZG91YmxlIHNsYXNoIChcIi8vXCIpLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBhZGRyZXNzIFVSTCB3ZSB3YW50IHRvIGV4dHJhY3QgZnJvbS5cbiAqIEBwYXJhbSB7T2JqZWN0fSBsb2NhdGlvblxuICogQHJldHVybiB7UHJvdG9jb2xFeHRyYWN0fSBFeHRyYWN0ZWQgaW5mb3JtYXRpb24uXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBleHRyYWN0UHJvdG9jb2woYWRkcmVzcywgbG9jYXRpb24pIHtcbiAgYWRkcmVzcyA9IHRyaW1MZWZ0KGFkZHJlc3MpO1xuICBhZGRyZXNzID0gYWRkcmVzcy5yZXBsYWNlKENSSFRMRiwgJycpO1xuICBsb2NhdGlvbiA9IGxvY2F0aW9uIHx8IHt9O1xuXG4gIHZhciBtYXRjaCA9IHByb3RvY29scmUuZXhlYyhhZGRyZXNzKTtcbiAgdmFyIHByb3RvY29sID0gbWF0Y2hbMV0gPyBtYXRjaFsxXS50b0xvd2VyQ2FzZSgpIDogJyc7XG4gIHZhciBmb3J3YXJkU2xhc2hlcyA9ICEhbWF0Y2hbMl07XG4gIHZhciBvdGhlclNsYXNoZXMgPSAhIW1hdGNoWzNdO1xuICB2YXIgc2xhc2hlc0NvdW50ID0gMDtcbiAgdmFyIHJlc3Q7XG5cbiAgaWYgKGZvcndhcmRTbGFzaGVzKSB7XG4gICAgaWYgKG90aGVyU2xhc2hlcykge1xuICAgICAgcmVzdCA9IG1hdGNoWzJdICsgbWF0Y2hbM10gKyBtYXRjaFs0XTtcbiAgICAgIHNsYXNoZXNDb3VudCA9IG1hdGNoWzJdLmxlbmd0aCArIG1hdGNoWzNdLmxlbmd0aDtcbiAgICB9IGVsc2Uge1xuICAgICAgcmVzdCA9IG1hdGNoWzJdICsgbWF0Y2hbNF07XG4gICAgICBzbGFzaGVzQ291bnQgPSBtYXRjaFsyXS5sZW5ndGg7XG4gICAgfVxuICB9IGVsc2Uge1xuICAgIGlmIChvdGhlclNsYXNoZXMpIHtcbiAgICAgIHJlc3QgPSBtYXRjaFszXSArIG1hdGNoWzRdO1xuICAgICAgc2xhc2hlc0NvdW50ID0gbWF0Y2hbM10ubGVuZ3RoO1xuICAgIH0gZWxzZSB7XG4gICAgICByZXN0ID0gbWF0Y2hbNF1cbiAgICB9XG4gIH1cblxuICBpZiAocHJvdG9jb2wgPT09ICdmaWxlOicpIHtcbiAgICBpZiAoc2xhc2hlc0NvdW50ID49IDIpIHtcbiAgICAgIHJlc3QgPSByZXN0LnNsaWNlKDIpO1xuICAgIH1cbiAgfSBlbHNlIGlmIChpc1NwZWNpYWwocHJvdG9jb2wpKSB7XG4gICAgcmVzdCA9IG1hdGNoWzRdO1xuICB9IGVsc2UgaWYgKHByb3RvY29sKSB7XG4gICAgaWYgKGZvcndhcmRTbGFzaGVzKSB7XG4gICAgICByZXN0ID0gcmVzdC5zbGljZSgyKTtcbiAgICB9XG4gIH0gZWxzZSBpZiAoc2xhc2hlc0NvdW50ID49IDIgJiYgaXNTcGVjaWFsKGxvY2F0aW9uLnByb3RvY29sKSkge1xuICAgIHJlc3QgPSBtYXRjaFs0XTtcbiAgfVxuXG4gIHJldHVybiB7XG4gICAgcHJvdG9jb2w6IHByb3RvY29sLFxuICAgIHNsYXNoZXM6IGZvcndhcmRTbGFzaGVzIHx8IGlzU3BlY2lhbChwcm90b2NvbCksXG4gICAgc2xhc2hlc0NvdW50OiBzbGFzaGVzQ291bnQsXG4gICAgcmVzdDogcmVzdFxuICB9O1xufVxuXG4vKipcbiAqIFJlc29sdmUgYSByZWxhdGl2ZSBVUkwgcGF0aG5hbWUgYWdhaW5zdCBhIGJhc2UgVVJMIHBhdGhuYW1lLlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSByZWxhdGl2ZSBQYXRobmFtZSBvZiB0aGUgcmVsYXRpdmUgVVJMLlxuICogQHBhcmFtIHtTdHJpbmd9IGJhc2UgUGF0aG5hbWUgb2YgdGhlIGJhc2UgVVJMLlxuICogQHJldHVybiB7U3RyaW5nfSBSZXNvbHZlZCBwYXRobmFtZS5cbiAqIEBwcml2YXRlXG4gKi9cbmZ1bmN0aW9uIHJlc29sdmUocmVsYXRpdmUsIGJhc2UpIHtcbiAgaWYgKHJlbGF0aXZlID09PSAnJykgcmV0dXJuIGJhc2U7XG5cbiAgdmFyIHBhdGggPSAoYmFzZSB8fCAnLycpLnNwbGl0KCcvJykuc2xpY2UoMCwgLTEpLmNvbmNhdChyZWxhdGl2ZS5zcGxpdCgnLycpKVxuICAgICwgaSA9IHBhdGgubGVuZ3RoXG4gICAgLCBsYXN0ID0gcGF0aFtpIC0gMV1cbiAgICAsIHVuc2hpZnQgPSBmYWxzZVxuICAgICwgdXAgPSAwO1xuXG4gIHdoaWxlIChpLS0pIHtcbiAgICBpZiAocGF0aFtpXSA9PT0gJy4nKSB7XG4gICAgICBwYXRoLnNwbGljZShpLCAxKTtcbiAgICB9IGVsc2UgaWYgKHBhdGhbaV0gPT09ICcuLicpIHtcbiAgICAgIHBhdGguc3BsaWNlKGksIDEpO1xuICAgICAgdXArKztcbiAgICB9IGVsc2UgaWYgKHVwKSB7XG4gICAgICBpZiAoaSA9PT0gMCkgdW5zaGlmdCA9IHRydWU7XG4gICAgICBwYXRoLnNwbGljZShpLCAxKTtcbiAgICAgIHVwLS07XG4gICAgfVxuICB9XG5cbiAgaWYgKHVuc2hpZnQpIHBhdGgudW5zaGlmdCgnJyk7XG4gIGlmIChsYXN0ID09PSAnLicgfHwgbGFzdCA9PT0gJy4uJykgcGF0aC5wdXNoKCcnKTtcblxuICByZXR1cm4gcGF0aC5qb2luKCcvJyk7XG59XG5cbi8qKlxuICogVGhlIGFjdHVhbCBVUkwgaW5zdGFuY2UuIEluc3RlYWQgb2YgcmV0dXJuaW5nIGFuIG9iamVjdCB3ZSd2ZSBvcHRlZC1pbiB0b1xuICogY3JlYXRlIGFuIGFjdHVhbCBjb25zdHJ1Y3RvciBhcyBpdCdzIG11Y2ggbW9yZSBtZW1vcnkgZWZmaWNpZW50IGFuZFxuICogZmFzdGVyIGFuZCBpdCBwbGVhc2VzIG15IE9DRC5cbiAqXG4gKiBJdCBpcyB3b3J0aCBub3RpbmcgdGhhdCB3ZSBzaG91bGQgbm90IHVzZSBgVVJMYCBhcyBjbGFzcyBuYW1lIHRvIHByZXZlbnRcbiAqIGNsYXNoZXMgd2l0aCB0aGUgZ2xvYmFsIFVSTCBpbnN0YW5jZSB0aGF0IGdvdCBpbnRyb2R1Y2VkIGluIGJyb3dzZXJzLlxuICpcbiAqIEBjb25zdHJ1Y3RvclxuICogQHBhcmFtIHtTdHJpbmd9IGFkZHJlc3MgVVJMIHdlIHdhbnQgdG8gcGFyc2UuXG4gKiBAcGFyYW0ge09iamVjdHxTdHJpbmd9IFtsb2NhdGlvbl0gTG9jYXRpb24gZGVmYXVsdHMgZm9yIHJlbGF0aXZlIHBhdGhzLlxuICogQHBhcmFtIHtCb29sZWFufEZ1bmN0aW9ufSBbcGFyc2VyXSBQYXJzZXIgZm9yIHRoZSBxdWVyeSBzdHJpbmcuXG4gKiBAcHJpdmF0ZVxuICovXG5mdW5jdGlvbiBVcmwoYWRkcmVzcywgbG9jYXRpb24sIHBhcnNlcikge1xuICBhZGRyZXNzID0gdHJpbUxlZnQoYWRkcmVzcyk7XG4gIGFkZHJlc3MgPSBhZGRyZXNzLnJlcGxhY2UoQ1JIVExGLCAnJyk7XG5cbiAgaWYgKCEodGhpcyBpbnN0YW5jZW9mIFVybCkpIHtcbiAgICByZXR1cm4gbmV3IFVybChhZGRyZXNzLCBsb2NhdGlvbiwgcGFyc2VyKTtcbiAgfVxuXG4gIHZhciByZWxhdGl2ZSwgZXh0cmFjdGVkLCBwYXJzZSwgaW5zdHJ1Y3Rpb24sIGluZGV4LCBrZXlcbiAgICAsIGluc3RydWN0aW9ucyA9IHJ1bGVzLnNsaWNlKClcbiAgICAsIHR5cGUgPSB0eXBlb2YgbG9jYXRpb25cbiAgICAsIHVybCA9IHRoaXNcbiAgICAsIGkgPSAwO1xuXG4gIC8vXG4gIC8vIFRoZSBmb2xsb3dpbmcgaWYgc3RhdGVtZW50cyBhbGxvd3MgdGhpcyBtb2R1bGUgdHdvIGhhdmUgY29tcGF0aWJpbGl0eSB3aXRoXG4gIC8vIDIgZGlmZmVyZW50IEFQSTpcbiAgLy9cbiAgLy8gMS4gTm9kZS5qcydzIGB1cmwucGFyc2VgIGFwaSB3aGljaCBhY2NlcHRzIGEgVVJMLCBib29sZWFuIGFzIGFyZ3VtZW50c1xuICAvLyAgICB3aGVyZSB0aGUgYm9vbGVhbiBpbmRpY2F0ZXMgdGhhdCB0aGUgcXVlcnkgc3RyaW5nIHNob3VsZCBhbHNvIGJlIHBhcnNlZC5cbiAgLy9cbiAgLy8gMi4gVGhlIGBVUkxgIGludGVyZmFjZSBvZiB0aGUgYnJvd3NlciB3aGljaCBhY2NlcHRzIGEgVVJMLCBvYmplY3QgYXNcbiAgLy8gICAgYXJndW1lbnRzLiBUaGUgc3VwcGxpZWQgb2JqZWN0IHdpbGwgYmUgdXNlZCBhcyBkZWZhdWx0IHZhbHVlcyAvIGZhbGwtYmFja1xuICAvLyAgICBmb3IgcmVsYXRpdmUgcGF0aHMuXG4gIC8vXG4gIGlmICgnb2JqZWN0JyAhPT0gdHlwZSAmJiAnc3RyaW5nJyAhPT0gdHlwZSkge1xuICAgIHBhcnNlciA9IGxvY2F0aW9uO1xuICAgIGxvY2F0aW9uID0gbnVsbDtcbiAgfVxuXG4gIGlmIChwYXJzZXIgJiYgJ2Z1bmN0aW9uJyAhPT0gdHlwZW9mIHBhcnNlcikgcGFyc2VyID0gcXMucGFyc2U7XG5cbiAgbG9jYXRpb24gPSBsb2xjYXRpb24obG9jYXRpb24pO1xuXG4gIC8vXG4gIC8vIEV4dHJhY3QgcHJvdG9jb2wgaW5mb3JtYXRpb24gYmVmb3JlIHJ1bm5pbmcgdGhlIGluc3RydWN0aW9ucy5cbiAgLy9cbiAgZXh0cmFjdGVkID0gZXh0cmFjdFByb3RvY29sKGFkZHJlc3MgfHwgJycsIGxvY2F0aW9uKTtcbiAgcmVsYXRpdmUgPSAhZXh0cmFjdGVkLnByb3RvY29sICYmICFleHRyYWN0ZWQuc2xhc2hlcztcbiAgdXJsLnNsYXNoZXMgPSBleHRyYWN0ZWQuc2xhc2hlcyB8fCByZWxhdGl2ZSAmJiBsb2NhdGlvbi5zbGFzaGVzO1xuICB1cmwucHJvdG9jb2wgPSBleHRyYWN0ZWQucHJvdG9jb2wgfHwgbG9jYXRpb24ucHJvdG9jb2wgfHwgJyc7XG4gIGFkZHJlc3MgPSBleHRyYWN0ZWQucmVzdDtcblxuICAvL1xuICAvLyBXaGVuIHRoZSBhdXRob3JpdHkgY29tcG9uZW50IGlzIGFic2VudCB0aGUgVVJMIHN0YXJ0cyB3aXRoIGEgcGF0aFxuICAvLyBjb21wb25lbnQuXG4gIC8vXG4gIGlmIChcbiAgICBleHRyYWN0ZWQucHJvdG9jb2wgPT09ICdmaWxlOicgJiYgKFxuICAgICAgZXh0cmFjdGVkLnNsYXNoZXNDb3VudCAhPT0gMiB8fCB3aW5kb3dzRHJpdmVMZXR0ZXIudGVzdChhZGRyZXNzKSkgfHxcbiAgICAoIWV4dHJhY3RlZC5zbGFzaGVzICYmXG4gICAgICAoZXh0cmFjdGVkLnByb3RvY29sIHx8XG4gICAgICAgIGV4dHJhY3RlZC5zbGFzaGVzQ291bnQgPCAyIHx8XG4gICAgICAgICFpc1NwZWNpYWwodXJsLnByb3RvY29sKSkpXG4gICkge1xuICAgIGluc3RydWN0aW9uc1szXSA9IFsvKC4qKS8sICdwYXRobmFtZSddO1xuICB9XG5cbiAgZm9yICg7IGkgPCBpbnN0cnVjdGlvbnMubGVuZ3RoOyBpKyspIHtcbiAgICBpbnN0cnVjdGlvbiA9IGluc3RydWN0aW9uc1tpXTtcblxuICAgIGlmICh0eXBlb2YgaW5zdHJ1Y3Rpb24gPT09ICdmdW5jdGlvbicpIHtcbiAgICAgIGFkZHJlc3MgPSBpbnN0cnVjdGlvbihhZGRyZXNzLCB1cmwpO1xuICAgICAgY29udGludWU7XG4gICAgfVxuXG4gICAgcGFyc2UgPSBpbnN0cnVjdGlvblswXTtcbiAgICBrZXkgPSBpbnN0cnVjdGlvblsxXTtcblxuICAgIGlmIChwYXJzZSAhPT0gcGFyc2UpIHtcbiAgICAgIHVybFtrZXldID0gYWRkcmVzcztcbiAgICB9IGVsc2UgaWYgKCdzdHJpbmcnID09PSB0eXBlb2YgcGFyc2UpIHtcbiAgICAgIGluZGV4ID0gcGFyc2UgPT09ICdAJ1xuICAgICAgICA/IGFkZHJlc3MubGFzdEluZGV4T2YocGFyc2UpXG4gICAgICAgIDogYWRkcmVzcy5pbmRleE9mKHBhcnNlKTtcblxuICAgICAgaWYgKH5pbmRleCkge1xuICAgICAgICBpZiAoJ251bWJlcicgPT09IHR5cGVvZiBpbnN0cnVjdGlvblsyXSkge1xuICAgICAgICAgIHVybFtrZXldID0gYWRkcmVzcy5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgICAgYWRkcmVzcyA9IGFkZHJlc3Muc2xpY2UoaW5kZXggKyBpbnN0cnVjdGlvblsyXSk7XG4gICAgICAgIH0gZWxzZSB7XG4gICAgICAgICAgdXJsW2tleV0gPSBhZGRyZXNzLnNsaWNlKGluZGV4KTtcbiAgICAgICAgICBhZGRyZXNzID0gYWRkcmVzcy5zbGljZSgwLCBpbmRleCk7XG4gICAgICAgIH1cbiAgICAgIH1cbiAgICB9IGVsc2UgaWYgKChpbmRleCA9IHBhcnNlLmV4ZWMoYWRkcmVzcykpKSB7XG4gICAgICB1cmxba2V5XSA9IGluZGV4WzFdO1xuICAgICAgYWRkcmVzcyA9IGFkZHJlc3Muc2xpY2UoMCwgaW5kZXguaW5kZXgpO1xuICAgIH1cblxuICAgIHVybFtrZXldID0gdXJsW2tleV0gfHwgKFxuICAgICAgcmVsYXRpdmUgJiYgaW5zdHJ1Y3Rpb25bM10gPyBsb2NhdGlvbltrZXldIHx8ICcnIDogJydcbiAgICApO1xuXG4gICAgLy9cbiAgICAvLyBIb3N0bmFtZSwgaG9zdCBhbmQgcHJvdG9jb2wgc2hvdWxkIGJlIGxvd2VyY2FzZWQgc28gdGhleSBjYW4gYmUgdXNlZCB0b1xuICAgIC8vIGNyZWF0ZSBhIHByb3BlciBgb3JpZ2luYC5cbiAgICAvL1xuICAgIGlmIChpbnN0cnVjdGlvbls0XSkgdXJsW2tleV0gPSB1cmxba2V5XS50b0xvd2VyQ2FzZSgpO1xuICB9XG5cbiAgLy9cbiAgLy8gQWxzbyBwYXJzZSB0aGUgc3VwcGxpZWQgcXVlcnkgc3RyaW5nIGluIHRvIGFuIG9iamVjdC4gSWYgd2UncmUgc3VwcGxpZWRcbiAgLy8gd2l0aCBhIGN1c3RvbSBwYXJzZXIgYXMgZnVuY3Rpb24gdXNlIHRoYXQgaW5zdGVhZCBvZiB0aGUgZGVmYXVsdCBidWlsZC1pblxuICAvLyBwYXJzZXIuXG4gIC8vXG4gIGlmIChwYXJzZXIpIHVybC5xdWVyeSA9IHBhcnNlcih1cmwucXVlcnkpO1xuXG4gIC8vXG4gIC8vIElmIHRoZSBVUkwgaXMgcmVsYXRpdmUsIHJlc29sdmUgdGhlIHBhdGhuYW1lIGFnYWluc3QgdGhlIGJhc2UgVVJMLlxuICAvL1xuICBpZiAoXG4gICAgICByZWxhdGl2ZVxuICAgICYmIGxvY2F0aW9uLnNsYXNoZXNcbiAgICAmJiB1cmwucGF0aG5hbWUuY2hhckF0KDApICE9PSAnLydcbiAgICAmJiAodXJsLnBhdGhuYW1lICE9PSAnJyB8fCBsb2NhdGlvbi5wYXRobmFtZSAhPT0gJycpXG4gICkge1xuICAgIHVybC5wYXRobmFtZSA9IHJlc29sdmUodXJsLnBhdGhuYW1lLCBsb2NhdGlvbi5wYXRobmFtZSk7XG4gIH1cblxuICAvL1xuICAvLyBEZWZhdWx0IHRvIGEgLyBmb3IgcGF0aG5hbWUgaWYgbm9uZSBleGlzdHMuIFRoaXMgbm9ybWFsaXplcyB0aGUgVVJMXG4gIC8vIHRvIGFsd2F5cyBoYXZlIGEgL1xuICAvL1xuICBpZiAodXJsLnBhdGhuYW1lLmNoYXJBdCgwKSAhPT0gJy8nICYmIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpKSB7XG4gICAgdXJsLnBhdGhuYW1lID0gJy8nICsgdXJsLnBhdGhuYW1lO1xuICB9XG5cbiAgLy9cbiAgLy8gV2Ugc2hvdWxkIG5vdCBhZGQgcG9ydCBudW1iZXJzIGlmIHRoZXkgYXJlIGFscmVhZHkgdGhlIGRlZmF1bHQgcG9ydCBudW1iZXJcbiAgLy8gZm9yIGEgZ2l2ZW4gcHJvdG9jb2wuIEFzIHRoZSBob3N0IGFsc28gY29udGFpbnMgdGhlIHBvcnQgbnVtYmVyIHdlJ3JlIGdvaW5nXG4gIC8vIG92ZXJyaWRlIGl0IHdpdGggdGhlIGhvc3RuYW1lIHdoaWNoIGNvbnRhaW5zIG5vIHBvcnQgbnVtYmVyLlxuICAvL1xuICBpZiAoIXJlcXVpcmVkKHVybC5wb3J0LCB1cmwucHJvdG9jb2wpKSB7XG4gICAgdXJsLmhvc3QgPSB1cmwuaG9zdG5hbWU7XG4gICAgdXJsLnBvcnQgPSAnJztcbiAgfVxuXG4gIC8vXG4gIC8vIFBhcnNlIGRvd24gdGhlIGBhdXRoYCBmb3IgdGhlIHVzZXJuYW1lIGFuZCBwYXNzd29yZC5cbiAgLy9cbiAgdXJsLnVzZXJuYW1lID0gdXJsLnBhc3N3b3JkID0gJyc7XG5cbiAgaWYgKHVybC5hdXRoKSB7XG4gICAgaW5kZXggPSB1cmwuYXV0aC5pbmRleE9mKCc6Jyk7XG5cbiAgICBpZiAofmluZGV4KSB7XG4gICAgICB1cmwudXNlcm5hbWUgPSB1cmwuYXV0aC5zbGljZSgwLCBpbmRleCk7XG4gICAgICB1cmwudXNlcm5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC51c2VybmFtZSkpO1xuXG4gICAgICB1cmwucGFzc3dvcmQgPSB1cmwuYXV0aC5zbGljZShpbmRleCArIDEpO1xuICAgICAgdXJsLnBhc3N3b3JkID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwucGFzc3dvcmQpKVxuICAgIH0gZWxzZSB7XG4gICAgICB1cmwudXNlcm5hbWUgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC5hdXRoKSk7XG4gICAgfVxuXG4gICAgdXJsLmF1dGggPSB1cmwucGFzc3dvcmQgPyB1cmwudXNlcm5hbWUgKyc6JysgdXJsLnBhc3N3b3JkIDogdXJsLnVzZXJuYW1lO1xuICB9XG5cbiAgdXJsLm9yaWdpbiA9IHVybC5wcm90b2NvbCAhPT0gJ2ZpbGU6JyAmJiBpc1NwZWNpYWwodXJsLnByb3RvY29sKSAmJiB1cmwuaG9zdFxuICAgID8gdXJsLnByb3RvY29sICsnLy8nKyB1cmwuaG9zdFxuICAgIDogJ251bGwnO1xuXG4gIC8vXG4gIC8vIFRoZSBocmVmIGlzIGp1c3QgdGhlIGNvbXBpbGVkIHJlc3VsdC5cbiAgLy9cbiAgdXJsLmhyZWYgPSB1cmwudG9TdHJpbmcoKTtcbn1cblxuLyoqXG4gKiBUaGlzIGlzIGNvbnZlbmllbmNlIG1ldGhvZCBmb3IgY2hhbmdpbmcgcHJvcGVydGllcyBpbiB0aGUgVVJMIGluc3RhbmNlIHRvXG4gKiBpbnN1cmUgdGhhdCB0aGV5IGFsbCBwcm9wYWdhdGUgY29ycmVjdGx5LlxuICpcbiAqIEBwYXJhbSB7U3RyaW5nfSBwYXJ0ICAgICAgICAgIFByb3BlcnR5IHdlIG5lZWQgdG8gYWRqdXN0LlxuICogQHBhcmFtIHtNaXhlZH0gdmFsdWUgICAgICAgICAgVGhlIG5ld2x5IGFzc2lnbmVkIHZhbHVlLlxuICogQHBhcmFtIHtCb29sZWFufEZ1bmN0aW9ufSBmbiAgV2hlbiBzZXR0aW5nIHRoZSBxdWVyeSwgaXQgd2lsbCBiZSB0aGUgZnVuY3Rpb25cbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHVzZWQgdG8gcGFyc2UgdGhlIHF1ZXJ5LlxuICogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgV2hlbiBzZXR0aW5nIHRoZSBwcm90b2NvbCwgZG91YmxlIHNsYXNoIHdpbGwgYmVcbiAqICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIHJlbW92ZWQgZnJvbSB0aGUgZmluYWwgdXJsIGlmIGl0IGlzIHRydWUuXG4gKiBAcmV0dXJucyB7VVJMfSBVUkwgaW5zdGFuY2UgZm9yIGNoYWluaW5nLlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiBzZXQocGFydCwgdmFsdWUsIGZuKSB7XG4gIHZhciB1cmwgPSB0aGlzO1xuXG4gIHN3aXRjaCAocGFydCkge1xuICAgIGNhc2UgJ3F1ZXJ5JzpcbiAgICAgIGlmICgnc3RyaW5nJyA9PT0gdHlwZW9mIHZhbHVlICYmIHZhbHVlLmxlbmd0aCkge1xuICAgICAgICB2YWx1ZSA9IChmbiB8fCBxcy5wYXJzZSkodmFsdWUpO1xuICAgICAgfVxuXG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAncG9ydCc6XG4gICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcblxuICAgICAgaWYgKCFyZXF1aXJlZCh2YWx1ZSwgdXJsLnByb3RvY29sKSkge1xuICAgICAgICB1cmwuaG9zdCA9IHVybC5ob3N0bmFtZTtcbiAgICAgICAgdXJsW3BhcnRdID0gJyc7XG4gICAgICB9IGVsc2UgaWYgKHZhbHVlKSB7XG4gICAgICAgIHVybC5ob3N0ID0gdXJsLmhvc3RuYW1lICsnOicrIHZhbHVlO1xuICAgICAgfVxuXG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2hvc3RuYW1lJzpcbiAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuXG4gICAgICBpZiAodXJsLnBvcnQpIHZhbHVlICs9ICc6JysgdXJsLnBvcnQ7XG4gICAgICB1cmwuaG9zdCA9IHZhbHVlO1xuICAgICAgYnJlYWs7XG5cbiAgICBjYXNlICdob3N0JzpcbiAgICAgIHVybFtwYXJ0XSA9IHZhbHVlO1xuXG4gICAgICBpZiAocG9ydC50ZXN0KHZhbHVlKSkge1xuICAgICAgICB2YWx1ZSA9IHZhbHVlLnNwbGl0KCc6Jyk7XG4gICAgICAgIHVybC5wb3J0ID0gdmFsdWUucG9wKCk7XG4gICAgICAgIHVybC5ob3N0bmFtZSA9IHZhbHVlLmpvaW4oJzonKTtcbiAgICAgIH0gZWxzZSB7XG4gICAgICAgIHVybC5ob3N0bmFtZSA9IHZhbHVlO1xuICAgICAgICB1cmwucG9ydCA9ICcnO1xuICAgICAgfVxuXG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ3Byb3RvY29sJzpcbiAgICAgIHVybC5wcm90b2NvbCA9IHZhbHVlLnRvTG93ZXJDYXNlKCk7XG4gICAgICB1cmwuc2xhc2hlcyA9ICFmbjtcbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAncGF0aG5hbWUnOlxuICAgIGNhc2UgJ2hhc2gnOlxuICAgICAgaWYgKHZhbHVlKSB7XG4gICAgICAgIHZhciBjaGFyID0gcGFydCA9PT0gJ3BhdGhuYW1lJyA/ICcvJyA6ICcjJztcbiAgICAgICAgdXJsW3BhcnRdID0gdmFsdWUuY2hhckF0KDApICE9PSBjaGFyID8gY2hhciArIHZhbHVlIDogdmFsdWU7XG4gICAgICB9IGVsc2Uge1xuICAgICAgICB1cmxbcGFydF0gPSB2YWx1ZTtcbiAgICAgIH1cbiAgICAgIGJyZWFrO1xuXG4gICAgY2FzZSAndXNlcm5hbWUnOlxuICAgIGNhc2UgJ3Bhc3N3b3JkJzpcbiAgICAgIHVybFtwYXJ0XSA9IGVuY29kZVVSSUNvbXBvbmVudCh2YWx1ZSk7XG4gICAgICBicmVhaztcblxuICAgIGNhc2UgJ2F1dGgnOlxuICAgICAgdmFyIGluZGV4ID0gdmFsdWUuaW5kZXhPZignOicpO1xuXG4gICAgICBpZiAofmluZGV4KSB7XG4gICAgICAgIHVybC51c2VybmFtZSA9IHZhbHVlLnNsaWNlKDAsIGluZGV4KTtcbiAgICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh1cmwudXNlcm5hbWUpKTtcblxuICAgICAgICB1cmwucGFzc3dvcmQgPSB2YWx1ZS5zbGljZShpbmRleCArIDEpO1xuICAgICAgICB1cmwucGFzc3dvcmQgPSBlbmNvZGVVUklDb21wb25lbnQoZGVjb2RlVVJJQ29tcG9uZW50KHVybC5wYXNzd29yZCkpO1xuICAgICAgfSBlbHNlIHtcbiAgICAgICAgdXJsLnVzZXJuYW1lID0gZW5jb2RlVVJJQ29tcG9uZW50KGRlY29kZVVSSUNvbXBvbmVudCh2YWx1ZSkpO1xuICAgICAgfVxuICB9XG5cbiAgZm9yICh2YXIgaSA9IDA7IGkgPCBydWxlcy5sZW5ndGg7IGkrKykge1xuICAgIHZhciBpbnMgPSBydWxlc1tpXTtcblxuICAgIGlmIChpbnNbNF0pIHVybFtpbnNbMV1dID0gdXJsW2luc1sxXV0udG9Mb3dlckNhc2UoKTtcbiAgfVxuXG4gIHVybC5hdXRoID0gdXJsLnBhc3N3b3JkID8gdXJsLnVzZXJuYW1lICsnOicrIHVybC5wYXNzd29yZCA6IHVybC51c2VybmFtZTtcblxuICB1cmwub3JpZ2luID0gdXJsLnByb3RvY29sICE9PSAnZmlsZTonICYmIGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpICYmIHVybC5ob3N0XG4gICAgPyB1cmwucHJvdG9jb2wgKycvLycrIHVybC5ob3N0XG4gICAgOiAnbnVsbCc7XG5cbiAgdXJsLmhyZWYgPSB1cmwudG9TdHJpbmcoKTtcblxuICByZXR1cm4gdXJsO1xufVxuXG4vKipcbiAqIFRyYW5zZm9ybSB0aGUgcHJvcGVydGllcyBiYWNrIGluIHRvIGEgdmFsaWQgYW5kIGZ1bGwgVVJMIHN0cmluZy5cbiAqXG4gKiBAcGFyYW0ge0Z1bmN0aW9ufSBzdHJpbmdpZnkgT3B0aW9uYWwgcXVlcnkgc3RyaW5naWZ5IGZ1bmN0aW9uLlxuICogQHJldHVybnMge1N0cmluZ30gQ29tcGlsZWQgdmVyc2lvbiBvZiB0aGUgVVJMLlxuICogQHB1YmxpY1xuICovXG5mdW5jdGlvbiB0b1N0cmluZyhzdHJpbmdpZnkpIHtcbiAgaWYgKCFzdHJpbmdpZnkgfHwgJ2Z1bmN0aW9uJyAhPT0gdHlwZW9mIHN0cmluZ2lmeSkgc3RyaW5naWZ5ID0gcXMuc3RyaW5naWZ5O1xuXG4gIHZhciBxdWVyeVxuICAgICwgdXJsID0gdGhpc1xuICAgICwgaG9zdCA9IHVybC5ob3N0XG4gICAgLCBwcm90b2NvbCA9IHVybC5wcm90b2NvbDtcblxuICBpZiAocHJvdG9jb2wgJiYgcHJvdG9jb2wuY2hhckF0KHByb3RvY29sLmxlbmd0aCAtIDEpICE9PSAnOicpIHByb3RvY29sICs9ICc6JztcblxuICB2YXIgcmVzdWx0ID1cbiAgICBwcm90b2NvbCArXG4gICAgKCh1cmwucHJvdG9jb2wgJiYgdXJsLnNsYXNoZXMpIHx8IGlzU3BlY2lhbCh1cmwucHJvdG9jb2wpID8gJy8vJyA6ICcnKTtcblxuICBpZiAodXJsLnVzZXJuYW1lKSB7XG4gICAgcmVzdWx0ICs9IHVybC51c2VybmFtZTtcbiAgICBpZiAodXJsLnBhc3N3b3JkKSByZXN1bHQgKz0gJzonKyB1cmwucGFzc3dvcmQ7XG4gICAgcmVzdWx0ICs9ICdAJztcbiAgfSBlbHNlIGlmICh1cmwucGFzc3dvcmQpIHtcbiAgICByZXN1bHQgKz0gJzonKyB1cmwucGFzc3dvcmQ7XG4gICAgcmVzdWx0ICs9ICdAJztcbiAgfSBlbHNlIGlmIChcbiAgICB1cmwucHJvdG9jb2wgIT09ICdmaWxlOicgJiZcbiAgICBpc1NwZWNpYWwodXJsLnByb3RvY29sKSAmJlxuICAgICFob3N0ICYmXG4gICAgdXJsLnBhdGhuYW1lICE9PSAnLydcbiAgKSB7XG4gICAgLy9cbiAgICAvLyBBZGQgYmFjayB0aGUgZW1wdHkgdXNlcmluZm8sIG90aGVyd2lzZSB0aGUgb3JpZ2luYWwgaW52YWxpZCBVUkxcbiAgICAvLyBtaWdodCBiZSB0cmFuc2Zvcm1lZCBpbnRvIGEgdmFsaWQgb25lIHdpdGggYHVybC5wYXRobmFtZWAgYXMgaG9zdC5cbiAgICAvL1xuICAgIHJlc3VsdCArPSAnQCc7XG4gIH1cblxuICAvL1xuICAvLyBUcmFpbGluZyBjb2xvbiBpcyByZW1vdmVkIGZyb20gYHVybC5ob3N0YCB3aGVuIGl0IGlzIHBhcnNlZC4gSWYgaXQgc3RpbGxcbiAgLy8gZW5kcyB3aXRoIGEgY29sb24sIHRoZW4gYWRkIGJhY2sgdGhlIHRyYWlsaW5nIGNvbG9uIHRoYXQgd2FzIHJlbW92ZWQuIFRoaXNcbiAgLy8gcHJldmVudHMgYW4gaW52YWxpZCBVUkwgZnJvbSBiZWluZyB0cmFuc2Zvcm1lZCBpbnRvIGEgdmFsaWQgb25lLlxuICAvL1xuICBpZiAoaG9zdFtob3N0Lmxlbmd0aCAtIDFdID09PSAnOicgfHwgKHBvcnQudGVzdCh1cmwuaG9zdG5hbWUpICYmICF1cmwucG9ydCkpIHtcbiAgICBob3N0ICs9ICc6JztcbiAgfVxuXG4gIHJlc3VsdCArPSBob3N0ICsgdXJsLnBhdGhuYW1lO1xuXG4gIHF1ZXJ5ID0gJ29iamVjdCcgPT09IHR5cGVvZiB1cmwucXVlcnkgPyBzdHJpbmdpZnkodXJsLnF1ZXJ5KSA6IHVybC5xdWVyeTtcbiAgaWYgKHF1ZXJ5KSByZXN1bHQgKz0gJz8nICE9PSBxdWVyeS5jaGFyQXQoMCkgPyAnPycrIHF1ZXJ5IDogcXVlcnk7XG5cbiAgaWYgKHVybC5oYXNoKSByZXN1bHQgKz0gdXJsLmhhc2g7XG5cbiAgcmV0dXJuIHJlc3VsdDtcbn1cblxuVXJsLnByb3RvdHlwZSA9IHsgc2V0OiBzZXQsIHRvU3RyaW5nOiB0b1N0cmluZyB9O1xuXG4vL1xuLy8gRXhwb3NlIHRoZSBVUkwgcGFyc2VyIGFuZCBzb21lIGFkZGl0aW9uYWwgcHJvcGVydGllcyB0aGF0IG1pZ2h0IGJlIHVzZWZ1bCBmb3Jcbi8vIG90aGVycyBvciB0ZXN0aW5nLlxuLy9cblVybC5leHRyYWN0UHJvdG9jb2wgPSBleHRyYWN0UHJvdG9jb2w7XG5VcmwubG9jYXRpb24gPSBsb2xjYXRpb247XG5VcmwudHJpbUxlZnQgPSB0cmltTGVmdDtcblVybC5xcyA9IHFzO1xuXG5tb2R1bGUuZXhwb3J0cyA9IFVybDtcbiIsICJcInVzZSBzdHJpY3RcIjtcbnZhciBfX2ltcG9ydERlZmF1bHQgPSAodGhpcyAmJiB0aGlzLl9faW1wb3J0RGVmYXVsdCkgfHwgZnVuY3Rpb24gKG1vZCkge1xuICAgIHJldHVybiAobW9kICYmIG1vZC5fX2VzTW9kdWxlKSA/IG1vZCA6IHsgXCJkZWZhdWx0XCI6IG1vZCB9O1xufTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuam9pbiA9IGV4cG9ydHMuZ2V0UXVlcnlQYXJhbXMgPSBleHBvcnRzLndpdGhRdWVyeVBhcmFtcyA9IHZvaWQgMDtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vZW5zdXJlXCIpO1xuY29uc3QgcXNfMSA9IF9faW1wb3J0RGVmYXVsdChyZXF1aXJlKFwicXNcIikpO1xuY29uc3QgdXJsX3BhcnNlXzEgPSBfX2ltcG9ydERlZmF1bHQocmVxdWlyZShcInVybC1wYXJzZVwiKSk7XG4vKipcbiAqIEhlbHBlciB0byBjcmVhdGUgYSBuZXcgVVJMIGJ5IGFwcGVuZGluZyBwYXJhbWV0ZXJzIHRvIGEgYmFzZSBVUkwuXG4gKlxuICogVGhlIGlucHV0IFVSTCBtYXkgb3IgbWF5IG5vdCBoYXZpbmcgZXhpc3RpbmcgcGFyYW1ldGVycy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiAvLyBSZXR1cm5zIGBcIi9zb21lQXBpL3NvbWVFbmRwb2ludD90b2tlbj1hc2RmJmxpbWl0PTVcImBcbiAqIGxldCB1cmwgPSB3aXRoUXVlcnlQYXJhbXMoXCIvc29tZUFwaS9zb21lRW5kcG9pbnRcIiwge3Rva2VuOiBcImFzZGZcIiwgbGltaXQ6IDV9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiB3aXRoUXVlcnlQYXJhbXModXJsLCBwYXJhbXMpIHtcbiAgICBpZiAoIXBhcmFtcykge1xuICAgICAgICByZXR1cm4gdXJsO1xuICAgIH1cbiAgICBjb25zdCBwYXJzZWRVcmwgPSAoMCwgdXJsX3BhcnNlXzEuZGVmYXVsdCkodXJsKTtcbiAgICAvLyBNZXJnZSB0aGUgcGFyYW1zIHRvZ2V0aGVyXG4gICAgY29uc3QgdXBkYXRlZFBhcmFtcyA9IE9iamVjdC5hc3NpZ24oe30sIHFzXzEuZGVmYXVsdC5wYXJzZShwYXJzZWRVcmwucXVlcnksIHsgaWdub3JlUXVlcnlQcmVmaXg6IHRydWUgfSksIHBhcmFtcyk7XG4gICAgcGFyc2VkVXJsLnNldCgncXVlcnknLCBxc18xLmRlZmF1bHQuc3RyaW5naWZ5KEpTT04ucGFyc2UoSlNPTi5zdHJpbmdpZnkodXBkYXRlZFBhcmFtcykpLCB7IGFkZFF1ZXJ5UHJlZml4OiB0cnVlIH0pKTtcbiAgICByZXR1cm4gcGFyc2VkVXJsLnRvU3RyaW5nKCk7XG59XG5leHBvcnRzLndpdGhRdWVyeVBhcmFtcyA9IHdpdGhRdWVyeVBhcmFtcztcbi8qKlxuICogSGVscGVyIHRvIHRha2UgYSBVUkwgc3RyaW5nIGFuZCByZXR1cm4gdGhlIHBhcmFtZXRlcnMgKGlmIGFueSkgYXMgYSBKYXZhU2NyaXB0IG9iamVjdC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiAvLyBSZXR1cm5zIGB7dG9rZW46IFwiYXNkZlwiLCBsaW1pdDogXCI1XCJ9YFxuICogbGV0IHBhcmFtcyA9IGdldFF1ZXJ5UGFyYW1zKFwiL3NvbWVBcGkvc29tZUVuZHBvaW50P3Rva2VuPWFzZGYmbGltaXQ9NVwiKTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBnZXRRdWVyeVBhcmFtcyh1cmwpIHtcbiAgICBjb25zdCBwYXJzZWRVcmwgPSAoMCwgdXJsX3BhcnNlXzEuZGVmYXVsdCkodXJsKTtcbiAgICAvLyBNZXJnZSB0aGUgcGFyYW1zIHRvZ2V0aGVyXG4gICAgcmV0dXJuIHFzXzEuZGVmYXVsdC5wYXJzZShwYXJzZWRVcmwucXVlcnksIHsgaWdub3JlUXVlcnlQcmVmaXg6IHRydWUgfSk7XG59XG5leHBvcnRzLmdldFF1ZXJ5UGFyYW1zID0gZ2V0UXVlcnlQYXJhbXM7XG4vKipcbiAqIEpvaW5zIGFsbCB0aGUgdG9rZW5zIGludG8gYSBzaW5nbGUgVVJMIHN0cmluZyBzZXBhcmF0ZWQgYnkgJy8nLiBaZXJvIGxlbmd0aCB0b2tlbnMgY2F1c2UgZXJyb3JzLlxuICogQHBhcmFtIHRva2VucyBaZXJvIG9yIG1vcmUgdG9rZW5zIHRvIGJlIGNvbWJpbmVkLiBJZiB0b2tlbiBkb2Vzbid0IGVuZCB3aXRoICcvJywgb25lIHdpbGwgYmUgYWRkZWQgYXMgdGhlIHNlcGFyYXRvclxuICovXG5mdW5jdGlvbiBqb2luKC4uLnRva2Vucykge1xuICAgIGlmICghdG9rZW5zIHx8ICF0b2tlbnMubGVuZ3RoKSB7XG4gICAgICAgIHJldHVybiAnJztcbiAgICB9XG4gICAgY29uc3QgY29tYmluZWRUb2tlbnMgPSBbXTtcbiAgICBmb3IgKGNvbnN0IHRva2VuIG9mIHRva2Vucykge1xuICAgICAgICAoMCwgZW5zdXJlXzEuZW5zdXJlTm9uRW1wdHlTdHJpbmcpKHRva2VuKTtcbiAgICAgICAgaWYgKGNvbWJpbmVkVG9rZW5zLmxlbmd0aCA9PT0gMCkge1xuICAgICAgICAgICAgY29tYmluZWRUb2tlbnMucHVzaCh0b2tlbik7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAvLyBFbnN1cmUgdG9rZW5zIChvdGhlciB0aGFuIHRoZSBmaXJzdCkgZG9uJ3QgaGF2ZSBsZWFkaW5nIHNsYXNoZXNcbiAgICAgICAgICAgIGNvbWJpbmVkVG9rZW5zLnB1c2godG9rZW4ucmVwbGFjZSgvXlxcLysvLCAnJykpO1xuICAgICAgICB9XG4gICAgICAgIGlmICghdG9rZW4uZW5kc1dpdGgoJy8nKSkge1xuICAgICAgICAgICAgY29tYmluZWRUb2tlbnMucHVzaCgnLycpO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGNvbWJpbmVkID0gY29tYmluZWRUb2tlbnMuam9pbignJyk7XG4gICAgaWYgKCF0b2tlbnNbdG9rZW5zLmxlbmd0aCAtIDFdLmVuZHNXaXRoKCcvJykpIHtcbiAgICAgICAgLy8gVXNlciBkaWRuJ3QgcHJvdmlkZSB0b2tlbiB3aXRoIC8sIHN0cmlwIG91dCB0aGUgbGFzdCBvbmVcbiAgICAgICAgcmV0dXJuIGNvbWJpbmVkLnNsaWNlKDAsIGNvbWJpbmVkLmxlbmd0aCAtIDEpO1xuICAgIH1cbiAgICByZXR1cm4gY29tYmluZWQ7XG59XG5leHBvcnRzLmpvaW4gPSBqb2luO1xuIiwgIlwidXNlIHN0cmljdFwiO1xudmFyIF9faW1wb3J0RGVmYXVsdCA9ICh0aGlzICYmIHRoaXMuX19pbXBvcnREZWZhdWx0KSB8fCBmdW5jdGlvbiAobW9kKSB7XG4gICAgcmV0dXJuIChtb2QgJiYgbW9kLl9fZXNNb2R1bGUpID8gbW9kIDogeyBcImRlZmF1bHRcIjogbW9kIH07XG59O1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5nZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlciA9IGV4cG9ydHMudW50cmFuc2Zvcm1LZXlzID0gZXhwb3J0cy51bnRyYW5zZm9ybUJvZHkgPSBleHBvcnRzLnRyYW5zZm9ybUJvZHkgPSBleHBvcnRzLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIgPSB2b2lkIDA7XG5jb25zdCBjbG9uZV8xID0gX19pbXBvcnREZWZhdWx0KHJlcXVpcmUoXCJjbG9uZVwiKSk7XG5jb25zdCBvYmplY3RfdXRpbHNfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvb2JqZWN0X3V0aWxzXCIpO1xuY29uc3QgZW5zdXJlXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbmNvbnN0IHNjaGVtYV8xID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzIgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCB1cmxfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuZnVuY3Rpb24gZ2VuZXJhdGVQYXJhbU1hcChrZXlzLCBuYW1lVG9WYWx1ZU1hcCwgb3B0aW9uYWxOYW1lcykge1xuICAgIGNvbnN0IG1hcCA9IHt9O1xuICAgIGtleXMuZm9yRWFjaChrZXkgPT4ge1xuICAgICAgICBsZXQgdmFsID0gbmFtZVRvVmFsdWVNYXBba2V5XTtcbiAgICAgICAgaWYgKHR5cGVvZiB2YWwgPT09ICd1bmRlZmluZWQnKSB7XG4gICAgICAgICAgICBpZiAob3B0aW9uYWxOYW1lcyAmJiBvcHRpb25hbE5hbWVzLmhhcyhrZXkpKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgLy8gTmV2ZXIgcGFzcyB1bmRlZmluZWQ7XG4gICAgICAgICAgICB2YWwgPSAnJztcbiAgICAgICAgfVxuICAgICAgICBtYXBba2V5XSA9IHZhbDtcbiAgICB9KTtcbiAgICByZXR1cm4gbWFwO1xufVxuZnVuY3Rpb24gZ2VuZXJhdGVRdWVyeVBhcmFtTWFwKGtleXMsIG5hbWVUb1ZhbHVlTWFwLCBvcHRpb25hbE5hbWVzKSB7XG4gICAgY29uc3QgbWFwID0ge307XG4gICAga2V5cy5mb3JFYWNoKGtleSA9PiB7XG4gICAgICAgIGxldCB2YWwgPSBuYW1lVG9WYWx1ZU1hcFtrZXldO1xuICAgICAgICBpZiAodHlwZW9mIHZhbCA9PT0gJ3VuZGVmaW5lZCcpIHtcbiAgICAgICAgICAgIGlmIChvcHRpb25hbE5hbWVzICYmIG9wdGlvbmFsTmFtZXMuaGFzKGtleSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm47XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICAvLyBOZXZlciBwYXNzIHVuZGVmaW5lZDtcbiAgICAgICAgICAgIHZhbCA9ICcnO1xuICAgICAgICB9XG4gICAgICAgIG1hcFtrZXldID0gZW5jb2RlVVJJQ29tcG9uZW50KFN0cmluZyh2YWwpKTtcbiAgICB9KTtcbiAgICByZXR1cm4gbWFwO1xufVxuLy8gQSBxdWljayBpbXBsZW1lbmF0aW9uIG9mIHN0cmluZy10ZW1wbGF0ZS4gTmVlZCB0byByZW1vdmUgdGhlIHBhY2thZ2UgYmVjYXVzZSBpdCB1c2VzIHRoZVxuLy8gYG5ldyBGdW5jdGlvbig8Y29kZT4pYCBzeW50YXguXG5mdW5jdGlvbiBmb3JtYXRTdHJpbmcodGVtcGxhdGUsIHBhcmFtcykge1xuICAgIGxldCByZXN1bHQgPSB0ZW1wbGF0ZTtcbiAgICBmb3IgKGNvbnN0IFtrZXksIHZhbHVlXSBvZiBPYmplY3QuZW50cmllcyhwYXJhbXMpKSB7XG4gICAgICAgIHJlc3VsdCA9IHJlc3VsdC5yZXBsYWNlKGB7JHtrZXl9fWAsIHZhbHVlKTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbn1cbmZ1bmN0aW9uIGdlbmVyYXRlUmVxdWVzdEhhbmRsZXIocmVxdWVzdCwgcGFyYW1ldGVycykge1xuICAgIGNvbnN0IHsgdXJsLCBxdWVyeVBhcmFtcywgbmFtZU1hcHBpbmc6IHBhcmFtTmFtZU1hcHBpbmcsIGJvZHlUZW1wbGF0ZSwgYm9keVBhcmFtcywgbWV0aG9kLCBoZWFkZXJzLCB0cmFuc2Zvcm1zLCB9ID0gcmVxdWVzdDtcbiAgICAvLyBHZW5lcmF0ZSBhIG1hcCBmcm9tIGluZGV4IHRvIG5hbWUgdGhhdCB3ZSB3aWxsIHVzZSB0byBiaW5kIGFyZ3MgdG8gdGhlIGFwcHJvcHJpYXRlIHNwb3RzLlxuICAgIGNvbnN0IGluZGV4VG9OYW1lTWFwID0gbmV3IE1hcCgpO1xuICAgIGNvbnN0IG5hbWVzID0gbmV3IFNldCgpO1xuICAgIGNvbnN0IG9wdGlvbmFsTmFtZXMgPSBuZXcgU2V0KCk7XG4gICAgLy8gVE9ETzogUmVtb3ZlIHRoaXMgY2FzdCBvbmNlIFRTIHVuZGVyc3RhbmRzIGFuIGFycmF5IG9mIHNpemUgMCBpbiB0aGUgdHlwZWRlZi5cbiAgICBwYXJhbWV0ZXJzLmZvckVhY2goKGFyZywgaW5kZXgpID0+IHtcbiAgICAgICAgLy8gQ29udmVydCBwYXJhbWV0ZXIgbmFtZSB0byBpbnRlcm5hbCBuYW1lLCBpZiBuZWNlc3NhcnkuXG4gICAgICAgIGNvbnN0IG5hbWUgPSAocGFyYW1OYW1lTWFwcGluZyAmJiBwYXJhbU5hbWVNYXBwaW5nW2FyZy5uYW1lXSkgfHwgYXJnLm5hbWU7XG4gICAgICAgIGlmIChuYW1lcy5oYXMobmFtZSkpIHtcbiAgICAgICAgICAgIHRocm93IG5ldyBFcnJvcihgRHVwbGljYXRlIG5hbWUgJHtuYW1lfSBkZXRlY3RlZGApO1xuICAgICAgICB9XG4gICAgICAgIG5hbWVzLmFkZChuYW1lKTtcbiAgICAgICAgaWYgKGFyZy5vcHRpb25hbCkge1xuICAgICAgICAgICAgb3B0aW9uYWxOYW1lcy5hZGQobmFtZSk7XG4gICAgICAgIH1cbiAgICAgICAgaW5kZXhUb05hbWVNYXAuc2V0KGluZGV4LCBuYW1lKTtcbiAgICB9KTtcbiAgICBjb25zdCBoYXNRdWVyeVBhcmFtcyA9IEJvb2xlYW4ocXVlcnlQYXJhbXMgJiYgcXVlcnlQYXJhbXMubGVuZ3RoKTtcbiAgICBjb25zdCBoYXNCb2R5UGFyYW1zID0gQm9vbGVhbihib2R5UGFyYW1zICYmIGJvZHlQYXJhbXMubGVuZ3RoKTtcbiAgICByZXR1cm4gZnVuY3Rpb24gcmVxdWVzdEhhbmRsZXIocGFyYW1zKSB7XG4gICAgICAgIGNvbnN0IG5hbWVNYXBwaW5nID0ge307XG4gICAgICAgIHBhcmFtcy5mb3JFYWNoKChwYXJhbSwgaW5kZXgpID0+IHtcbiAgICAgICAgICAgIGNvbnN0IHBhcmFtTmFtZSA9ICgwLCBlbnN1cmVfMS5lbnN1cmVFeGlzdHMpKGluZGV4VG9OYW1lTWFwLmdldChpbmRleCkpO1xuICAgICAgICAgICAgY29uc3QgcGFyYW1UcmFuc2Zvcm0gPSB0cmFuc2Zvcm1zID8gdHJhbnNmb3Jtc1twYXJhbU5hbWVdIDogdW5kZWZpbmVkO1xuICAgICAgICAgICAgaWYgKHBhcmFtVHJhbnNmb3JtKSB7XG4gICAgICAgICAgICAgICAgY29uc3QgdHJhbnNmb3JtUmVzdWx0ID0gcGFyYW1UcmFuc2Zvcm0ocGFyYW0pO1xuICAgICAgICAgICAgICAgIGlmICh0cmFuc2Zvcm1SZXN1bHQgJiYgdHlwZW9mIHRyYW5zZm9ybVJlc3VsdCA9PT0gJ29iamVjdCcpIHtcbiAgICAgICAgICAgICAgICAgICAgLy8gTWVyZ2UgdGhlc2UgcmVzdWx0cyBpbnRvIHRoZSBuYW1lIG1hcHBpbmcgc2luY2Ugd2UgYXJlIHNwbGF5aW5nIG91dCByZXN1bHRzLlxuICAgICAgICAgICAgICAgICAgICBPYmplY3QuYXNzaWduKG5hbWVNYXBwaW5nLCB0cmFuc2Zvcm1SZXN1bHQpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgbmFtZU1hcHBpbmdbcGFyYW1OYW1lXSA9IHRyYW5zZm9ybVJlc3VsdDtcbiAgICAgICAgICAgICAgICB9XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICBuYW1lTWFwcGluZ1twYXJhbU5hbWVdID0gcGFyYW07XG4gICAgICAgICAgICB9XG4gICAgICAgIH0pO1xuICAgICAgICAvLyBXZSBkb24ndCBrbm93IGEgcHJpb3JpIHdoaWNoIHBhcmFtcyBhcmUgdXNlZCB3aXRoaW4gdGhlIFVSTCwgc28gZ2VuZXJhdGUgYSBtYXAgZm9yIGFsbCBvZiB0aGVtLlxuICAgICAgICBjb25zdCBiYXNlVXJsID0gZm9ybWF0U3RyaW5nKHVybCwgZ2VuZXJhdGVRdWVyeVBhcmFtTWFwKE9iamVjdC5rZXlzKG5hbWVNYXBwaW5nKSwgbmFtZU1hcHBpbmcpKTtcbiAgICAgICAgY29uc3QgZnVsbFVybCA9IGhhc1F1ZXJ5UGFyYW1zXG4gICAgICAgICAgICA/ICgwLCB1cmxfMS53aXRoUXVlcnlQYXJhbXMpKGJhc2VVcmwsIGdlbmVyYXRlUXVlcnlQYXJhbU1hcCgoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShxdWVyeVBhcmFtcyksIG5hbWVNYXBwaW5nLCBvcHRpb25hbE5hbWVzKSlcbiAgICAgICAgICAgIDogYmFzZVVybDtcbiAgICAgICAgbGV0IGJvZHk7XG4gICAgICAgIGlmIChib2R5VGVtcGxhdGUpIHtcbiAgICAgICAgICAgIGJvZHkgPSAoMCwgY2xvbmVfMS5kZWZhdWx0KShib2R5VGVtcGxhdGUpO1xuICAgICAgICB9XG4gICAgICAgIGlmIChoYXNCb2R5UGFyYW1zKSB7XG4gICAgICAgICAgICBjb25zdCBjdXJyZW50Qm9keVBhcmFtcyA9IGdlbmVyYXRlUGFyYW1NYXAoKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykoYm9keVBhcmFtcyksIG5hbWVNYXBwaW5nLCBvcHRpb25hbE5hbWVzKTtcbiAgICAgICAgICAgIC8vIE1lcmdlIHRoZSBwYXJhbSBpZiBuZWVkZWQuXG4gICAgICAgICAgICBib2R5ID0gYm9keSA/IHsgLi4uYm9keSwgLi4uY3VycmVudEJvZHlQYXJhbXMgfSA6IGN1cnJlbnRCb2R5UGFyYW1zO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICB1cmw6IGZ1bGxVcmwsXG4gICAgICAgICAgICBtZXRob2QsXG4gICAgICAgICAgICBoZWFkZXJzOiB7XG4gICAgICAgICAgICAgICAgQWNjZXB0OiAnYXBwbGljYXRpb24vanNvbicsXG4gICAgICAgICAgICAgICAgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyxcbiAgICAgICAgICAgICAgICAuLi5oZWFkZXJzLFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICAgIGJvZHk6IGJvZHkgPyBKU09OLnN0cmluZ2lmeShib2R5KSA6IHVuZGVmaW5lZCxcbiAgICAgICAgfTtcbiAgICB9O1xufVxuZXhwb3J0cy5nZW5lcmF0ZVJlcXVlc3RIYW5kbGVyID0gZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcjtcbmZ1bmN0aW9uIG1hcEtleXMob2JqLCBzY2hlbWEpIHtcbiAgICBpZiAoIShzY2hlbWEgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSkge1xuICAgICAgICByZXR1cm4gb2JqO1xuICAgIH1cbiAgICBjb25zdCB7IHByb3BlcnRpZXMgfSA9IHNjaGVtYTtcbiAgICAvLyBMb29rIGF0IHRoZSBwcm9wZXJ0aWVzIG9mIHRoZSBzY2hlbWEgYW5kIGludmVydCBhbnkga2V5cyBpZiBwcmVzZW50LlxuICAgIGNvbnN0IHJlbWFwcGVkS2V5cyA9IG5ldyBNYXAoKTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBwcm9wZXJ0aWVzKSB7XG4gICAgICAgIGlmIChwcm9wZXJ0aWVzLmhhc093blByb3BlcnR5KGtleSkgJiYgcHJvcGVydGllc1trZXldLmZyb21LZXkpIHtcbiAgICAgICAgICAgIGNvbnN0IGZyb21LZXkgPSAoMCwgZW5zdXJlXzEuZW5zdXJlRXhpc3RzKShwcm9wZXJ0aWVzW2tleV0uZnJvbUtleSk7XG4gICAgICAgICAgICByZW1hcHBlZEtleXMuc2V0KGZyb21LZXksIFsuLi4ocmVtYXBwZWRLZXlzLmdldChmcm9tS2V5KSB8fCBbXSksIGtleV0pO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNvbnN0IHJlbWFwcGVkT2JqZWN0ID0ge307XG4gICAgZm9yIChjb25zdCBrZXkgaW4gb2JqKSB7XG4gICAgICAgIGlmICghb2JqLmhhc093blByb3BlcnR5KGtleSkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IG1hcHBlZEtleXMgPSByZW1hcHBlZEtleXMuZ2V0KGtleSkgfHwgW2tleV07XG4gICAgICAgIGZvciAoY29uc3QgbmV3S2V5IG9mIG1hcHBlZEtleXMpIHtcbiAgICAgICAgICAgIGlmICghc2NoZW1hLnByb3BlcnRpZXNbbmV3S2V5XSAmJiAhc2NoZW1hLmluY2x1ZGVVbmtub3duUHJvcGVydGllcykge1xuICAgICAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IG1hcHBlZEtleXMubGVuZ3RoID4gMSA/ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkob2JqW2tleV0pIDogb2JqW2tleV07XG4gICAgICAgICAgICBjb25zdCBrZXlTY2hlbWEgPSBzY2hlbWEucHJvcGVydGllc1tuZXdLZXldO1xuICAgICAgICAgICAgY29uc3QgY3VycmVudFZhbHVlID0gcmVtYXBwZWRPYmplY3RbbmV3S2V5XTtcbiAgICAgICAgICAgIGlmIChBcnJheS5pc0FycmF5KGN1cnJlbnRWYWx1ZSkgJiYgKDAsIHNjaGVtYV8xLmlzQXJyYXkpKGtleVNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgICAgICAgICAgcmVtYXBwZWRPYmplY3RbbmV3S2V5XSA9IGN1cnJlbnRWYWx1ZS5tYXAodmFsID0+IG1hcEtleXModmFsLCBrZXlTY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIGVsc2UgaWYgKHR5cGVvZiBjdXJyZW50VmFsdWUgPT09ICdvYmplY3QnICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoa2V5U2NoZW1hKSkge1xuICAgICAgICAgICAgICAgIHJlbWFwcGVkT2JqZWN0W25ld0tleV0gPSBtYXBLZXlzKGN1cnJlbnRWYWx1ZSwga2V5U2NoZW1hKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVtYXBwZWRPYmplY3Q7XG59XG5mdW5jdGlvbiB0cmFuc2Zvcm1Cb2R5KGJvZHksIHNjaGVtYSkge1xuICAgIGlmICgoMCwgc2NoZW1hXzEuaXNBcnJheSkoc2NoZW1hKSAmJiAoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYS5pdGVtcykpIHtcbiAgICAgICAgY29uc3Qgb2JqZWN0cyA9IGJvZHk7XG4gICAgICAgIGNvbnN0IG1hcHBlZE9ianMgPSBvYmplY3RzLm1hcChvYmogPT4gbWFwS2V5cyhvYmosIHNjaGVtYS5pdGVtcykpO1xuICAgICAgICByZXR1cm4gbWFwcGVkT2JqcztcbiAgICB9XG4gICAgaWYgKCgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkge1xuICAgICAgICByZXR1cm4gbWFwS2V5cyhib2R5LCBzY2hlbWEpO1xuICAgIH1cbiAgICByZXR1cm4gYm9keTtcbn1cbmV4cG9ydHMudHJhbnNmb3JtQm9keSA9IHRyYW5zZm9ybUJvZHk7XG5mdW5jdGlvbiBnZXRVbm1hcEtleUxvb2t1cChzY2hlbWEpIHtcbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBuZXcgTWFwKCk7XG4gICAgaWYgKCEoc2NoZW1hICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hKSkpIHtcbiAgICAgICAgcmV0dXJuIHJlbWFwcGVkS2V5cztcbiAgICB9XG4gICAgY29uc3QgeyBwcm9wZXJ0aWVzIH0gPSBzY2hlbWE7XG4gICAgZm9yIChjb25zdCBrZXkgaW4gcHJvcGVydGllcykge1xuICAgICAgICBpZiAocHJvcGVydGllcy5oYXNPd25Qcm9wZXJ0eShrZXkpICYmIHByb3BlcnRpZXNba2V5XS5mcm9tS2V5KSB7XG4gICAgICAgICAgICBjb25zdCBmcm9tS2V5ID0gKDAsIGVuc3VyZV8xLmVuc3VyZUV4aXN0cykocHJvcGVydGllc1trZXldLmZyb21LZXkpO1xuICAgICAgICAgICAgcmVtYXBwZWRLZXlzLnNldChrZXksIGZyb21LZXkpO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiByZW1hcHBlZEtleXM7XG59XG5mdW5jdGlvbiB1bm1hcEtleXMob2JqLCBzY2hlbWEpIHtcbiAgICBpZiAoIShzY2hlbWEgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShzY2hlbWEpKSkge1xuICAgICAgICByZXR1cm4gb2JqO1xuICAgIH1cbiAgICAvLyBMb29rIGF0IHRoZSBwcm9wZXJ0aWVzIG9mIHRoZSBzY2hlbWEgYW5kIGludmVydCBhbnkga2V5cyBpZiBwcmVzZW50LlxuICAgIGNvbnN0IHJlbWFwcGVkS2V5cyA9IGdldFVubWFwS2V5TG9va3VwKHNjaGVtYSk7XG4gICAgY29uc3QgcmVtYXBwZWRPYmplY3QgPSB7fTtcbiAgICBmb3IgKGNvbnN0IGtleSBpbiBvYmopIHtcbiAgICAgICAgaWYgKCFvYmouaGFzT3duUHJvcGVydHkoa2V5KSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgbmV3S2V5ID0gcmVtYXBwZWRLZXlzLmdldChrZXkpIHx8IGtleTtcbiAgICAgICAgaWYgKCFzY2hlbWEucHJvcGVydGllc1trZXldICYmICFzY2hlbWEuaW5jbHVkZVVua25vd25Qcm9wZXJ0aWVzKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShvYmpba2V5XSk7XG4gICAgICAgIGNvbnN0IGtleVNjaGVtYSA9IHNjaGVtYS5wcm9wZXJ0aWVzW2tleV07XG4gICAgICAgIGNvbnN0IGN1cnJlbnRWYWx1ZSA9IHJlbWFwcGVkT2JqZWN0W25ld0tleV07XG4gICAgICAgIGlmIChBcnJheS5pc0FycmF5KGN1cnJlbnRWYWx1ZSkgJiYgKDAsIHNjaGVtYV8xLmlzQXJyYXkpKGtleVNjaGVtYSkgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEuaXRlbXMpKSB7XG4gICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gY3VycmVudFZhbHVlLm1hcCh2YWwgPT4gdW5tYXBLZXlzKHZhbCwga2V5U2NoZW1hLml0ZW1zKSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodHlwZW9mIGN1cnJlbnRWYWx1ZSA9PT0gJ29iamVjdCcgJiYgKDAsIHNjaGVtYV8yLmlzT2JqZWN0KShrZXlTY2hlbWEpKSB7XG4gICAgICAgICAgICByZW1hcHBlZE9iamVjdFtuZXdLZXldID0gdW5tYXBLZXlzKGN1cnJlbnRWYWx1ZSwga2V5U2NoZW1hKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICByZXR1cm4gcmVtYXBwZWRPYmplY3Q7XG59XG5mdW5jdGlvbiB1bnRyYW5zZm9ybUJvZHkoYm9keSwgc2NoZW1hKSB7XG4gICAgaWYgKCgwLCBzY2hlbWFfMS5pc0FycmF5KShzY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hLml0ZW1zKSkge1xuICAgICAgICBjb25zdCBvYmplY3RzID0gYm9keTtcbiAgICAgICAgY29uc3QgbWFwcGVkT2JqcyA9IG9iamVjdHMubWFwKG9iaiA9PiB1bm1hcEtleXMob2JqLCBzY2hlbWEuaXRlbXMpKTtcbiAgICAgICAgcmV0dXJuIG1hcHBlZE9ianM7XG4gICAgfVxuICAgIGlmICgoMCwgc2NoZW1hXzIuaXNPYmplY3QpKHNjaGVtYSkpIHtcbiAgICAgICAgcmV0dXJuIHVubWFwS2V5cyhib2R5LCBzY2hlbWEpO1xuICAgIH1cbiAgICByZXR1cm4gYm9keTtcbn1cbmV4cG9ydHMudW50cmFuc2Zvcm1Cb2R5ID0gdW50cmFuc2Zvcm1Cb2R5O1xuLyoqXG4gKiBSZXZlcnNlcyB0aGUgdHJhbnNmb3JtYXRpb24gb2Ygc2NoZW1hIG9iamVjdCBrZXlzIHRvIHRoZSB2YWx1ZXMgZXhwZWN0ZWQgYnkgdGhlIHBhY2suXG4gKiBVc2VmdWwgd2hlbiBwYXNzaW5nIGluIGEgbGlzdCBvZiBrZXlzIGZyb20gQ29kYSAtPiBQYWNrLCBzdWNoIGFzIHdoZW4gc2VuZGluZyB0aGUgYWdncmVnYXRlZFxuICogc3luYyB0YWJsZSB1cGRhdGUgcGF5bG9hZC5cbiAqL1xuZnVuY3Rpb24gdW50cmFuc2Zvcm1LZXlzKGtleXMsIHNjaGVtYSkge1xuICAgIGNvbnN0IHNjaGVtYU9iamVjdCA9ICgwLCBzY2hlbWFfMS5pc0FycmF5KShzY2hlbWEpICYmICgwLCBzY2hlbWFfMi5pc09iamVjdCkoc2NoZW1hLml0ZW1zKSA/IHNjaGVtYS5pdGVtcyA6IHNjaGVtYTtcbiAgICBjb25zdCByZW1hcHBlZEtleXMgPSBnZXRVbm1hcEtleUxvb2t1cChzY2hlbWFPYmplY3QpO1xuICAgIHJldHVybiBrZXlzLm1hcChrZXkgPT4gcmVtYXBwZWRLZXlzLmdldChrZXkpIHx8IGtleSk7XG59XG5leHBvcnRzLnVudHJhbnNmb3JtS2V5cyA9IHVudHJhbnNmb3JtS2V5cztcbmZ1bmN0aW9uIGdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKHJlc3BvbnNlKSB7XG4gICAgY29uc3QgeyBwcm9qZWN0S2V5IH0gPSByZXNwb25zZTtcbiAgICByZXR1cm4gZnVuY3Rpb24gb2JqZWN0UmVzcG9uc2VIYW5kbGVyKHJlc3ApIHtcbiAgICAgICAgY29uc3QgeyBib2R5IH0gPSByZXNwO1xuICAgICAgICBpZiAodHlwZW9mIGJvZHkgIT09ICdvYmplY3QnKSB7XG4gICAgICAgICAgICAvLyBUaGlzIGlzIGFuIGVycm9yLCB3ZSdsbCBmbGFnIGl0IGR1cmluZyB2YWxpZGF0aW9uLlxuICAgICAgICAgICAgcmV0dXJuIGJvZHk7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgcHJvamVjdGVkQm9keSA9IHByb2plY3RLZXkgPyBib2R5W3Byb2plY3RLZXldIDogYm9keTtcbiAgICAgICAgcmV0dXJuIHByb2plY3RlZEJvZHk7XG4gICAgfTtcbn1cbmV4cG9ydHMuZ2VuZXJhdGVPYmplY3RSZXNwb25zZUhhbmRsZXIgPSBnZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcjtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEgPSBleHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JOYW1lZFByb3BlcnR5T3B0aW9ucyA9IGV4cG9ydHMubWFrZUVtcHR5Rm9ybXVsYSA9IGV4cG9ydHMubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEgPSBleHBvcnRzLm1ha2VEeW5hbWljU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlU3luY1RhYmxlTGVnYWN5ID0gZXhwb3J0cy5tYWtlU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlT2JqZWN0Rm9ybXVsYSA9IGV4cG9ydHMubWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyA9IGV4cG9ydHMuc2ltcGxlQXV0b2NvbXBsZXRlID0gZXhwb3J0cy5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSA9IGV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMubm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cyA9IGV4cG9ydHMubWFrZUZvcm11bGEgPSBleHBvcnRzLm1ha2VTdHJpbmdGb3JtdWxhID0gZXhwb3J0cy5tYWtlTnVtZXJpY0Zvcm11bGEgPSBleHBvcnRzLlVwZGF0ZU91dGNvbWUgPSBleHBvcnRzLmlzU3luY1BhY2tGb3JtdWxhID0gZXhwb3J0cy5pc1N0cmluZ1BhY2tGb3JtdWxhID0gZXhwb3J0cy5pc09iamVjdFBhY2tGb3JtdWxhID0gZXhwb3J0cy5jaGVjayA9IGV4cG9ydHMubWFrZVVzZXJWaXNpYmxlRXJyb3IgPSBleHBvcnRzLm1ha2VGaWxlQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VGaWxlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSW1hZ2VBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZUltYWdlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSHRtbEFycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlSHRtbFBhcmFtZXRlciA9IGV4cG9ydHMubWFrZURhdGVBcnJheVBhcmFtZXRlciA9IGV4cG9ydHMubWFrZURhdGVQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VCb29sZWFuQXJyYXlQYXJhbWV0ZXIgPSBleHBvcnRzLm1ha2VCb29sZWFuUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlTnVtZXJpY0FycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlTnVtZXJpY1BhcmFtZXRlciA9IGV4cG9ydHMubWFrZVN0cmluZ0FycmF5UGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlU3RyaW5nUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlUGFyYW1ldGVyID0gZXhwb3J0cy53cmFwR2V0U2NoZW1hID0gZXhwb3J0cy53cmFwTWV0YWRhdGFGdW5jdGlvbiA9IGV4cG9ydHMuaXNEeW5hbWljU3luY1RhYmxlID0gZXhwb3J0cy5pc1VzZXJWaXNpYmxlRXJyb3IgPSBleHBvcnRzLlJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3IgPSBleHBvcnRzLk1pc3NpbmdTY29wZXNFcnJvciA9IGV4cG9ydHMuU3RhdHVzQ29kZUVycm9yID0gZXhwb3J0cy5Vc2VyVmlzaWJsZUVycm9yID0gdm9pZCAwO1xuY29uc3QgYXBpX3R5cGVzXzEgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18zID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3QgYXBpX3R5cGVzXzQgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfNSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc182ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgc2NoZW1hXzEgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfMiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBhcGlfdHlwZXNfNyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc184ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuY29uc3Qgb2JqZWN0X3V0aWxzXzEgPSByZXF1aXJlKFwiLi9oZWxwZXJzL29iamVjdF91dGlsc1wiKTtcbmNvbnN0IGVuc3VyZV8yID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5jb25zdCBhcGlfdHlwZXNfOSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGhhbmRsZXJfdGVtcGxhdGVzXzEgPSByZXF1aXJlKFwiLi9oYW5kbGVyX3RlbXBsYXRlc1wiKTtcbmNvbnN0IGhhbmRsZXJfdGVtcGxhdGVzXzIgPSByZXF1aXJlKFwiLi9oYW5kbGVyX3RlbXBsYXRlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18xMCA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV90eXBlc18xMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IG9iamVjdF91dGlsc18yID0gcmVxdWlyZShcIi4vaGVscGVycy9vYmplY3RfdXRpbHNcIik7XG5jb25zdCBzY2hlbWFfMyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IHNjaGVtYV80ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuY29uc3Qgc2NoZW1hXzUgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5jb25zdCBzY2hlbWFfNiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbmNvbnN0IGFwaV90eXBlc18xMiA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBhcGlfdHlwZXNfMTMgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5jb25zdCBzY2hlbWFfNyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbi8qKlxuICogQW4gZXJyb3Igd2hvc2UgbWVzc2FnZSB3aWxsIGJlIHNob3duIHRvIHRoZSBlbmQgdXNlciBpbiB0aGUgVUkgd2hlbiBpdCBvY2N1cnMuXG4gKiBJZiBhbiBlcnJvciBpcyBlbmNvdW50ZXJlZCBpbiBhIGZvcm11bGEgYW5kIHlvdSB3YW50IHRvIGRlc2NyaWJlIHRoZSBlcnJvclxuICogdG8gdGhlIGVuZCB1c2VyLCB0aHJvdyBhIFVzZXJWaXNpYmxlRXJyb3Igd2l0aCBhIHVzZXItZnJpZW5kbHkgbWVzc2FnZVxuICogYW5kIHRoZSBDb2RhIFVJIHdpbGwgZGlzcGxheSB0aGUgbWVzc2FnZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBpZiAoIXVybC5zdGFydHNXaXRoKFwiaHR0cHM6Ly9cIikpIHtcbiAqICAgdGhyb3cgbmV3IGNvZGEuVXNlclZpc2libGVFcnJvcihcIlBsZWFzZSBwcm92aWRlIGEgdmFsaWQgdXJsLlwiKTtcbiAqIH1cbiAqIGBgYFxuICpcbiAqIEBzZWVcbiAqIC0gW0hhbmRsaW5nIGVycm9ycyAtIFVzZXItdmlzaWJsZSBlcnJvcnNdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2FkdmFuY2VkL2Vycm9ycy8jdXNlci12aXNpYmxlLWVycm9ycylcbiAqL1xuY2xhc3MgVXNlclZpc2libGVFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKipcbiAgICAgKiBVc2UgdG8gY29uc3RydWN0IGEgdXNlci12aXNpYmxlIGVycm9yLlxuICAgICAqL1xuICAgIGNvbnN0cnVjdG9yKG1lc3NhZ2UsIGludGVybmFsRXJyb3IpIHtcbiAgICAgICAgc3VwZXIobWVzc2FnZSk7XG4gICAgICAgIC8qKiBAaGlkZGVuICovXG4gICAgICAgIHRoaXMuaXNVc2VyVmlzaWJsZSA9IHRydWU7XG4gICAgICAgIHRoaXMuaW50ZXJuYWxFcnJvciA9IGludGVybmFsRXJyb3I7XG4gICAgfVxufVxuZXhwb3J0cy5Vc2VyVmlzaWJsZUVycm9yID0gVXNlclZpc2libGVFcnJvcjtcbi8vIFN0YXR1c0NvZGVFcnJvciBpcyBhIHNpbXBsZSB2ZXJzaW9uIG9mIFN0YXR1c0NvZGVFcnJvciBpbiByZXF1ZXN0LXByb21pc2UgdG8ga2VlcCBiYWNrd2FyZHMgY29tcGF0aWJpbGl0eS5cbi8vIFRoaXMgdHJpZXMgdG8gcmVwbGljYXRlIGl0cyBleGFjdCBzdHJ1Y3R1cmUsIG1hc3NhZ2luZyBhcyBuZWNlc3NhcnkgdG8gaGFuZGxlIHRoZSB2YXJpb3VzIHRyYW5zZm9ybXNcbi8vIGluIG91ciBzdGFjay5cbi8vXG4vLyBodHRwczovL2dpdGh1Yi5jb20vcmVxdWVzdC9wcm9taXNlLWNvcmUvYmxvYi9tYXN0ZXIvbGliL2Vycm9ycy5qcyNMMjJcbi8qKlxuICogQW4gZXJyb3IgdGhhdCB3aWxsIGJlIHRocm93biBieSB7QGxpbmsgRmV0Y2hlci5mZXRjaH0gd2hlbiB0aGUgZmV0Y2hlciByZXNwb25zZSBoYXMgYW5cbiAqIEhUVFAgc3RhdHVzIGNvZGUgb2YgNDAwIG9yIGdyZWF0ZXIuXG4gKlxuICogVGhpcyBjbGFzcyBsYXJnZWx5IG1vZGVscyB0aGUgYFN0YXR1c0NvZGVFcnJvcmAgZnJvbSB0aGUgKG5vdyBkZXByZWNhdGVkKSBgcmVxdWVzdC1wcm9taXNlYCBsaWJyYXJ5LFxuICogd2hpY2ggaGFzIGEgcXVpcmt5IHN0cnVjdHVyZS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgdHNcbiAqIGxldCByZXNwb25zZTtcbiAqIHRyeSB7XG4gKiAgIHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAqICAgICBtZXRob2Q6IFwiR0VUXCIsXG4gKiAgICAgLy8gT3BlbiB0aGlzIFVSTCBpbiB5b3VyIGJyb3dzZXIgdG8gc2VlIHdoYXQgdGhlIGRhdGEgbG9va3MgbGlrZS5cbiAqICAgICB1cmw6IFwiaHR0cHM6Ly9hcGkuYXJ0aWMuZWR1L2FwaS92MS9hcnR3b3Jrcy8xMjNcIixcbiAqICAgfSk7XG4gKiB9IGNhdGNoIChlcnJvcikge1xuICogICAvLyBJZiB0aGUgcmVxdWVzdCBmYWlsZWQgYmVjYXVzZSB0aGUgc2VydmVyIHJldHVybmVkIGEgMzAwKyBzdGF0dXMgY29kZS5cbiAqICAgaWYgKGNvZGEuU3RhdHVzQ29kZUVycm9yLmlzU3RhdHVzQ29kZUVycm9yKGVycm9yKSkge1xuICogICAgIC8vIENhc3QgdGhlIGVycm9yIGFzIGEgU3RhdHVzQ29kZUVycm9yLCBmb3IgYmV0dGVyIGludGVsbGlzZW5zZS5cbiAqICAgICBsZXQgc3RhdHVzRXJyb3IgPSBlcnJvciBhcyBjb2RhLlN0YXR1c0NvZGVFcnJvcjtcbiAqICAgICAvLyBJZiB0aGUgQVBJIHJldHVybmVkIGFuIGVycm9yIG1lc3NhZ2UgaW4gdGhlIGJvZHksIHNob3cgaXQgdG8gdGhlIHVzZXIuXG4gKiAgICAgbGV0IG1lc3NhZ2UgPSBzdGF0dXNFcnJvci5ib2R5Py5kZXRhaWw7XG4gKiAgICAgaWYgKG1lc3NhZ2UpIHtcbiAqICAgICAgIHRocm93IG5ldyBjb2RhLlVzZXJWaXNpYmxlRXJyb3IobWVzc2FnZSk7XG4gKiAgICAgfVxuICogICB9XG4gKiAgIC8vIFRoZSByZXF1ZXN0IGZhaWxlZCBmb3Igc29tZSBvdGhlciByZWFzb24uIFJlLXRocm93IHRoZSBlcnJvciBzbyB0aGF0IGl0XG4gKiAgIC8vIGJ1YmJsZXMgdXAuXG4gKiAgIHRocm93IGVycm9yO1xuICogfVxuICogYGBgXG4gKlxuICogQHNlZSBbRmV0Y2hpbmcgcmVtb3RlIGRhdGEgLSBFcnJvcnNdKGh0dHBzOi8vY29kYS5pby9wYWNrcy9idWlsZC9sYXRlc3QvZ3VpZGVzL2Jhc2ljcy9mZXRjaGVyLyNlcnJvcnMpXG4gKi9cbmNsYXNzIFN0YXR1c0NvZGVFcnJvciBleHRlbmRzIEVycm9yIHtcbiAgICAvKiogQGhpZGRlbiAqL1xuICAgIGNvbnN0cnVjdG9yKHN0YXR1c0NvZGUsIGJvZHksIG9wdGlvbnMsIHJlc3BvbnNlKSB7XG4gICAgICAgIHN1cGVyKGAke3N0YXR1c0NvZGV9IC0gJHtKU09OLnN0cmluZ2lmeShib2R5KX1gKTtcbiAgICAgICAgLyoqXG4gICAgICAgICAqIFRoZSBuYW1lIG9mIHRoZSBlcnJvciwgZm9yIGlkZW50aWZpY2F0aW9uIHB1cnBvc2VzLlxuICAgICAgICAgKi9cbiAgICAgICAgdGhpcy5uYW1lID0gJ1N0YXR1c0NvZGVFcnJvcic7XG4gICAgICAgIHRoaXMuc3RhdHVzQ29kZSA9IHN0YXR1c0NvZGU7XG4gICAgICAgIHRoaXMuYm9keSA9IGJvZHk7XG4gICAgICAgIHRoaXMuZXJyb3IgPSBib2R5O1xuICAgICAgICB0aGlzLm9wdGlvbnMgPSBvcHRpb25zO1xuICAgICAgICBsZXQgcmVzcG9uc2VCb2R5ID0gcmVzcG9uc2UgPT09IG51bGwgfHwgcmVzcG9uc2UgPT09IHZvaWQgMCA/IHZvaWQgMCA6IHJlc3BvbnNlLmJvZHk7XG4gICAgICAgIGlmICh0eXBlb2YgcmVzcG9uc2VCb2R5ID09PSAnb2JqZWN0Jykge1xuICAgICAgICAgICAgLy8gXCJyZXF1ZXN0LXByb21pc2VcIidzIGVycm9yLnJlc3BvbnNlLmJvZHkgaXMgYWx3YXlzIHRoZSBvcmlnaW5hbCwgdW5wYXJzZWQgcmVzcG9uc2UgYm9keSxcbiAgICAgICAgICAgIC8vIHdoaWxlIG91ciBmZXRjaGVyIHNlcnZpY2UgbWF5IGF0dGVtcHQgYSBKU09OLnBhcnNlIGZvciBhbnkgcmVzcG9uc2UgYm9keSBhbmQgYWx0ZXIgdGhlIGJlaGF2aW9yLlxuICAgICAgICAgICAgLy8gSGVyZSB3ZSBhdHRlbXB0IHRvIHJlc3RvcmUgdGhlIG9yaWdpbmFsIHJlc3BvbnNlIGJvZHkgZm9yIGEgZmV3IHYxIHBhY2tzIGNvbXBhdGliaWxpdHkuXG4gICAgICAgICAgICByZXNwb25zZUJvZHkgPSBKU09OLnN0cmluZ2lmeShyZXNwb25zZUJvZHkpO1xuICAgICAgICB9XG4gICAgICAgIHRoaXMucmVzcG9uc2UgPSB7IC4uLnJlc3BvbnNlLCBib2R5OiByZXNwb25zZUJvZHkgfTtcbiAgICB9XG4gICAgLyoqIFJldHVybnMgaWYgdGhlIGVycm9yIGlzIGFuIGluc3RhbmNlIG9mIFN0YXR1c0NvZGVFcnJvci4gTm90ZSB0aGF0IGBpbnN0YW5jZW9mYCBtYXkgbm90IHdvcmsuICovXG4gICAgc3RhdGljIGlzU3RhdHVzQ29kZUVycm9yKGVycikge1xuICAgICAgICByZXR1cm4gJ25hbWUnIGluIGVyciAmJiBlcnIubmFtZSA9PT0gU3RhdHVzQ29kZUVycm9yLm5hbWU7XG4gICAgfVxufVxuZXhwb3J0cy5TdGF0dXNDb2RlRXJyb3IgPSBTdGF0dXNDb2RlRXJyb3I7XG4vKipcbiAqIFRocm93IHRoaXMgZXJyb3IgaWYgdGhlIHVzZXIgbmVlZHMgdG8gcmUtYXV0aGVudGljYXRlIHRvIGdhaW4gT0F1dGggc2NvcGVzIHRoYXQgaGF2ZSBiZWVuIGFkZGVkXG4gKiB0byB0aGUgcGFjayBzaW5jZSB0aGVpciBjb25uZWN0aW9uIHdhcyBjcmVhdGVkLCBvciBzY29wZXMgdGhhdCBhcmUgc3BlY2lmaWMgdG8gYSBjZXJ0YWluIGZvcm11bGEuXG4gKiBUaGlzIGlzIHVzZWZ1bCBiZWNhdXNlIENvZGEgd2lsbCBhbHdheXMgYXR0ZW1wdCB0byBleGVjdXRlIGEgZm9ybXVsYSBldmVuIGlmIGEgdXNlciBoYXMgbm90IHlldFxuICogcmUtYXV0aGVudGljYXRlZCB3aXRoIGFsbCByZWxldmFudCBzY29wZXMuXG4gKlxuICogWW91IGRvbid0ICphbHdheXMqIG5lZWQgdG8gdGhyb3cgdGhpcyBzcGVjaWZpYyBlcnJvciwgYXMgQ29kYSB3aWxsIGludGVycHJldCBhIDQwMyAoRm9yYmlkZGVuKVxuICogc3RhdHVzIGNvZGUgZXJyb3IgYXMgYSBNaXNzaW5nU2NvcGVzRXJyb3Igd2hlbiB0aGUgdXNlcidzIGNvbm5lY3Rpb24gd2FzIG1hZGUgd2l0aG91dCBhbGxcbiAqIGN1cnJlbnRseSByZWxldmFudCBzY29wZXMuIFRoaXMgZXJyb3IgZXhpc3RzIGJlY2F1c2UgdGhhdCBkZWZhdWx0IGJlaGF2aW9yIGlzIGluc3VmZmljaWVudCBpZlxuICogdGhlIE9BdXRoIHNlcnZpY2UgZG9lcyBub3Qgc2V0IGEgNDAzIHN0YXR1cyBjb2RlICh0aGUgT0F1dGggc3BlYyBkb2Vzbid0IHNwZWNpZmljYWxseSByZXF1aXJlXG4gKiB0aGVtIHRvLCBhZnRlciBhbGwpLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGB0c1xuICogdHJ5IHtcbiAqICAgbGV0IHJlc3BvbnNlID0gY29udGV4dC5mZXRjaGVyLmZldGNoKHtcbiAqICAgICAvLyAuLi5cbiAqICAgfSk7XG4gKiB9IGNhdGNoIChlcnJvcikge1xuICogICAvLyBEZXRlcm1pbmUgaWYgdGhlIGVycm9yIGlzIGR1ZSB0byBtaXNzaW5nIHNjb3Blcy5cbiAqICAgaWYgKGVycm9yLnN0YXR1c0NvZGUgPT0gNDAwICYmIGVycm9yLmJvZHk/Lm1lc3NhZ2UuaW5jbHVkZXMoXCJwZXJtaXNzaW9uXCIpKSB7XG4gKiAgICAgdGhyb3cgbmV3IGNvZGEuTWlzc2luZ1Njb3Blc0Vycm9yKCk7XG4gKiAgIH1cbiAqICAgLy8gRWxzZSBoYW5kbGUgb3IgdGhyb3cgdGhlIGVycm9yIGFzIG5vcm1hbC5cbiAqIH1cbiAqIGBgYFxuICpcbiAqIEBzZWVcbiAqIC0gW0d1aWRlOiBBdXRoZW50aWNhdGluZyB1c2luZyBPQXV0aF0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYmFzaWNzL2F1dGhlbnRpY2F0aW9uL29hdXRoMi8jdHJpZ2dlcmluZy1hLXByb21wdClcbiAqL1xuY2xhc3MgTWlzc2luZ1Njb3Blc0Vycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgY29uc3RydWN0b3IobWVzc2FnZSkge1xuICAgICAgICBzdXBlcihtZXNzYWdlIHx8ICdBZGRpdGlvbmFsIHBlcm1pc3Npb25zIGFyZSByZXF1aXJlZCcpO1xuICAgICAgICAvKipcbiAgICAgICAgICogVGhlIG5hbWUgb2YgdGhlIGVycm9yLCBmb3IgaWRlbnRpZmljYXRpb24gcHVycG9zZXMuXG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLm5hbWUgPSAnTWlzc2luZ1Njb3Blc0Vycm9yJztcbiAgICB9XG4gICAgLyoqIFJldHVybnMgaWYgdGhlIGVycm9yIGlzIGFuIGluc3RhbmNlIG9mIE1pc3NpbmdTY29wZXNFcnJvci4gTm90ZSB0aGF0IGBpbnN0YW5jZW9mYCBtYXkgbm90IHdvcmsuICovXG4gICAgc3RhdGljIGlzTWlzc2luZ1Njb3Blc0Vycm9yKGVycikge1xuICAgICAgICByZXR1cm4gJ25hbWUnIGluIGVyciAmJiBlcnIubmFtZSA9PT0gTWlzc2luZ1Njb3Blc0Vycm9yLm5hbWU7XG4gICAgfVxufVxuZXhwb3J0cy5NaXNzaW5nU2NvcGVzRXJyb3IgPSBNaXNzaW5nU2NvcGVzRXJyb3I7XG4vKipcbiAqIEFuIGVycm9yIHRoYXQgd2lsbCBiZSB0aHJvd24gYnkge0BsaW5rIEZldGNoZXIuZmV0Y2h9IHdoZW4gdGhlIHJlc3BvbnNlIGJvZHkgZnJvbSB0aGUgZXh0ZXJuYWwgc3lzdGVtXG4gKiBleGNlZWRzIHBhY2tzIHBsYXRmb3JtIGxpbWl0c1xuICpcbiAqIFRoaXMgZXJyb3IgY2FuIGJlIGNhdWdodCBhbmQgcmV0cmllZCBieSByZXF1ZXN0aW5nIGxlc3MgZGF0YSBmcm9tIHRoZSBleHRlcm5hbCBzeXN0ZW0gdGhyb3VnaFxuICogYSBzbWFsbGVyIHBhZ2Ugc2l6ZSBvciBvbWl0dGluZyBsYXJnZSBmaWVsZHMuXG4gKlxuICogQGhpZGRlblxuICovXG5jbGFzcyBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yIGV4dGVuZHMgRXJyb3Ige1xuICAgIC8qKiBAaGlkZGVuICovXG4gICAgY29uc3RydWN0b3IobWVzc2FnZSkge1xuICAgICAgICBzdXBlcihtZXNzYWdlIHx8ICdSZXNwb25zZSBzaXplIHRvbyBsYXJnZScpO1xuICAgICAgICAvKipcbiAgICAgICAgICogVGhlIG5hbWUgb2YgdGhlIGVycm9yLCBmb3IgaWRlbnRpZmljYXRpb24gcHVycG9zZXMuXG4gICAgICAgICAqL1xuICAgICAgICB0aGlzLm5hbWUgPSAnUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvcic7XG4gICAgfVxuICAgIC8qKiBSZXR1cm5zIGlmIHRoZSBlcnJvciBpcyBhbiBpbnN0YW5jZSBvZiBSZXNwb25zZVNpemVUb29MYXJnZUVycm9yLiBOb3RlIHRoYXQgYGluc3RhbmNlb2ZgIG1heSBub3Qgd29yay4gKi9cbiAgICBzdGF0aWMgaXNSZXNwb25zZVNpemVUb29MYXJnZUVycm9yKGVycikge1xuICAgICAgICByZXR1cm4gJ25hbWUnIGluIGVyciAmJiBlcnIubmFtZSA9PT0gUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvci5uYW1lO1xuICAgIH1cbn1cbmV4cG9ydHMuUmVzcG9uc2VTaXplVG9vTGFyZ2VFcnJvciA9IFJlc3BvbnNlU2l6ZVRvb0xhcmdlRXJyb3I7XG4vKipcbiAqIEhlbHBlciB0byBkZXRlcm1pbmUgaWYgYW4gZXJyb3IgaXMgY29uc2lkZXJlZCB1c2VyLXZpc2libGUgYW5kIGNhbiBiZSBzaG93biBpbiB0aGUgVUkuXG4gKiBTZWUge0BsaW5rIFVzZXJWaXNpYmxlRXJyb3J9LlxuICogQHBhcmFtIGVycm9yIEFueSBlcnJvciBvYmplY3QuXG4gKi9cbmZ1bmN0aW9uIGlzVXNlclZpc2libGVFcnJvcihlcnJvcikge1xuICAgIHJldHVybiAnaXNVc2VyVmlzaWJsZScgaW4gZXJyb3IgJiYgZXJyb3IuaXNVc2VyVmlzaWJsZTtcbn1cbmV4cG9ydHMuaXNVc2VyVmlzaWJsZUVycm9yID0gaXNVc2VyVmlzaWJsZUVycm9yO1xuZnVuY3Rpb24gaXNEeW5hbWljU3luY1RhYmxlKHN5bmNUYWJsZSkge1xuICAgIHJldHVybiAnaXNEeW5hbWljJyBpbiBzeW5jVGFibGU7XG59XG5leHBvcnRzLmlzRHluYW1pY1N5bmNUYWJsZSA9IGlzRHluYW1pY1N5bmNUYWJsZTtcbmZ1bmN0aW9uIHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGZuT3JGb3JtdWxhKSB7XG4gICAgcmV0dXJuIHR5cGVvZiBmbk9yRm9ybXVsYSA9PT0gJ2Z1bmN0aW9uJyA/IG1ha2VNZXRhZGF0YUZvcm11bGEoZm5PckZvcm11bGEpIDogZm5PckZvcm11bGE7XG59XG5leHBvcnRzLndyYXBNZXRhZGF0YUZ1bmN0aW9uID0gd3JhcE1ldGFkYXRhRnVuY3Rpb247XG5mdW5jdGlvbiB0cmFuc2Zvcm1Ub0FycmF5U2NoZW1hKHNjaGVtYSkge1xuICAgIGlmICgoc2NoZW1hID09PSBudWxsIHx8IHNjaGVtYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogc2NoZW1hLnR5cGUpID09PSBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXkpIHtcbiAgICAgICAgcmV0dXJuIHNjaGVtYTtcbiAgICB9XG4gICAgZWxzZSB7XG4gICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgICAgICBpdGVtczogc2NoZW1hLFxuICAgICAgICB9O1xuICAgIH1cbn1cbmZ1bmN0aW9uIHdyYXBHZXRTY2hlbWEoZ2V0U2NoZW1hKSB7XG4gICAgaWYgKCFnZXRTY2hlbWEpIHtcbiAgICAgICAgcmV0dXJuO1xuICAgIH1cbiAgICByZXR1cm4ge1xuICAgICAgICAuLi5nZXRTY2hlbWEsXG4gICAgICAgIGV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBjb25zdCBzY2hlbWEgPSBnZXRTY2hlbWEuZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpO1xuICAgICAgICAgICAgaWYgKCgwLCBvYmplY3RfdXRpbHNfMi5pc1Byb21pc2UpKHNjaGVtYSkpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc2NoZW1hLnRoZW4odmFsdWUgPT4gdHJhbnNmb3JtVG9BcnJheVNjaGVtYSh2YWx1ZSkpO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHRyYW5zZm9ybVRvQXJyYXlTY2hlbWEoc2NoZW1hKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSxcbiAgICB9O1xufVxuZXhwb3J0cy53cmFwR2V0U2NoZW1hID0gd3JhcEdldFNjaGVtYTtcbi8qKlxuICogQ3JlYXRlIGEgZGVmaW5pdGlvbiBmb3IgYSBwYXJhbWV0ZXIgZm9yIGEgZm9ybXVsYSBvciBzeW5jLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VQYXJhbWV0ZXIoe3R5cGU6IFBhcmFtZXRlclR5cGUuU3RyaW5nLCBuYW1lOiAnbXlQYXJhbScsIGRlc2NyaXB0aW9uOiAnTXkgZGVzY3JpcHRpb24nfSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlUGFyYW1ldGVyKHt0eXBlOiBQYXJhbWV0ZXJUeXBlLlN0cmluZ0FycmF5LCBuYW1lOiAnbXlBcnJheVBhcmFtJywgZGVzY3JpcHRpb246ICdNeSBkZXNjcmlwdGlvbid9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlUGFyYW1ldGVyKHBhcmFtRGVmaW5pdGlvbikge1xuICAgIGNvbnN0IHsgdHlwZSwgYXV0b2NvbXBsZXRlOiBhdXRvY29tcGxldGVEZWZPckl0ZW1zLCBjcmF3bFN0cmF0ZWd5OiBjcmF3bFN0cmF0ZWd5RGVmLCAuLi5yZXN0IH0gPSBwYXJhbURlZmluaXRpb247XG4gICAgY29uc3QgYWN0dWFsVHlwZSA9IGFwaV90eXBlc180LlBhcmFtZXRlclR5cGVJbnB1dE1hcFt0eXBlXTtcbiAgICBsZXQgYXV0b2NvbXBsZXRlO1xuICAgIGlmIChBcnJheS5pc0FycmF5KGF1dG9jb21wbGV0ZURlZk9ySXRlbXMpKSB7XG4gICAgICAgIGNvbnN0IGF1dG9jb21wbGV0ZURlZiA9IG1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEoYXV0b2NvbXBsZXRlRGVmT3JJdGVtcyk7XG4gICAgICAgIGF1dG9jb21wbGV0ZSA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKGF1dG9jb21wbGV0ZURlZik7XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICBhdXRvY29tcGxldGUgPSB3cmFwTWV0YWRhdGFGdW5jdGlvbihhdXRvY29tcGxldGVEZWZPckl0ZW1zKTtcbiAgICB9XG4gICAgbGV0IGNyYXdsU3RyYXRlZ3k7XG4gICAgaWYgKGNyYXdsU3RyYXRlZ3lEZWYpIHtcbiAgICAgICAgaWYgKGNyYXdsU3RyYXRlZ3lEZWYucGFyZW50VGFibGUpIHtcbiAgICAgICAgICAgIGNvbnN0IHsgdGFibGVOYW1lLCBwcm9wZXJ0eUtleSwgaW5oZXJpdFBlcm1pc3Npb25zIH0gPSBjcmF3bFN0cmF0ZWd5RGVmLnBhcmVudFRhYmxlO1xuICAgICAgICAgICAgY3Jhd2xTdHJhdGVneSA9IHtcbiAgICAgICAgICAgICAgICBwYXJlbnRUYWJsZToge1xuICAgICAgICAgICAgICAgICAgICB0YWJsZU5hbWUsXG4gICAgICAgICAgICAgICAgICAgIHByb3BlcnR5S2V5OiAoMCwgc2NoZW1hXzYubm9ybWFsaXplU2NoZW1hS2V5KShwcm9wZXJ0eUtleSksXG4gICAgICAgICAgICAgICAgICAgIGluaGVyaXRQZXJtaXNzaW9ucyxcbiAgICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfTtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIGNyYXdsU3RyYXRlZ3kgPSBjcmF3bFN0cmF0ZWd5RGVmO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4ucmVzdCwgYXV0b2NvbXBsZXRlLCB0eXBlOiBhY3R1YWxUeXBlLCBjcmF3bFN0cmF0ZWd5IH0pO1xufVxuZXhwb3J0cy5tYWtlUGFyYW1ldGVyID0gbWFrZVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZVN0cmluZ1BhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmcgfSk7XG59XG5leHBvcnRzLm1ha2VTdHJpbmdQYXJhbWV0ZXIgPSBtYWtlU3RyaW5nUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlU3RyaW5nQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc18xMy5zdHJpbmdBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZVN0cmluZ0FycmF5UGFyYW1ldGVyID0gbWFrZVN0cmluZ0FycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlTnVtZXJpY1BhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5udW1iZXIgfSk7XG59XG5leHBvcnRzLm1ha2VOdW1lcmljUGFyYW1ldGVyID0gbWFrZU51bWVyaWNQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VOdW1lcmljQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc18xMi5udW1iZXJBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZU51bWVyaWNBcnJheVBhcmFtZXRlciA9IG1ha2VOdW1lcmljQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VCb29sZWFuUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmJvb2xlYW4gfSk7XG59XG5leHBvcnRzLm1ha2VCb29sZWFuUGFyYW1ldGVyID0gbWFrZUJvb2xlYW5QYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VCb29sZWFuQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc183LmJvb2xlYW5BcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZUJvb2xlYW5BcnJheVBhcmFtZXRlciA9IG1ha2VCb29sZWFuQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VEYXRlUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmRhdGUgfSk7XG59XG5leHBvcnRzLm1ha2VEYXRlUGFyYW1ldGVyID0gbWFrZURhdGVQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VEYXRlQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc184LmRhdGVBcnJheSB9KTtcbn1cbmV4cG9ydHMubWFrZURhdGVBcnJheVBhcmFtZXRlciA9IG1ha2VEYXRlQXJyYXlQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VIdG1sUGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfNi5UeXBlLmh0bWwgfSk7XG59XG5leHBvcnRzLm1ha2VIdG1sUGFyYW1ldGVyID0gbWFrZUh0bWxQYXJhbWV0ZXI7XG4vKiogQGRlcHJlY2F0ZWQgKi9cbmZ1bmN0aW9uIG1ha2VIdG1sQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc18xMC5odG1sQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VIdG1sQXJyYXlQYXJhbWV0ZXIgPSBtYWtlSHRtbEFycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlSW1hZ2VQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc182LlR5cGUuaW1hZ2UgfSk7XG59XG5leHBvcnRzLm1ha2VJbWFnZVBhcmFtZXRlciA9IG1ha2VJbWFnZVBhcmFtZXRlcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gbWFrZUltYWdlQXJyYXlQYXJhbWV0ZXIobmFtZSwgZGVzY3JpcHRpb24sIGFyZ3MgPSB7fSkge1xuICAgIHJldHVybiBPYmplY3QuZnJlZXplKHsgLi4uYXJncywgbmFtZSwgZGVzY3JpcHRpb24sIHR5cGU6IGFwaV90eXBlc18xMS5pbWFnZUFycmF5IH0pO1xufVxuZXhwb3J0cy5tYWtlSW1hZ2VBcnJheVBhcmFtZXRlciA9IG1ha2VJbWFnZUFycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlRmlsZVBhcmFtZXRlcihuYW1lLCBkZXNjcmlwdGlvbiwgYXJncyA9IHt9KSB7XG4gICAgcmV0dXJuIE9iamVjdC5mcmVlemUoeyAuLi5hcmdzLCBuYW1lLCBkZXNjcmlwdGlvbiwgdHlwZTogYXBpX3R5cGVzXzYuVHlwZS5maWxlIH0pO1xufVxuZXhwb3J0cy5tYWtlRmlsZVBhcmFtZXRlciA9IG1ha2VGaWxlUGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlRmlsZUFycmF5UGFyYW1ldGVyKG5hbWUsIGRlc2NyaXB0aW9uLCBhcmdzID0ge30pIHtcbiAgICByZXR1cm4gT2JqZWN0LmZyZWV6ZSh7IC4uLmFyZ3MsIG5hbWUsIGRlc2NyaXB0aW9uLCB0eXBlOiBhcGlfdHlwZXNfOS5maWxlQXJyYXkgfSk7XG59XG5leHBvcnRzLm1ha2VGaWxlQXJyYXlQYXJhbWV0ZXIgPSBtYWtlRmlsZUFycmF5UGFyYW1ldGVyO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlVXNlclZpc2libGVFcnJvcihtc2cpIHtcbiAgICByZXR1cm4gbmV3IFVzZXJWaXNpYmxlRXJyb3IobXNnKTtcbn1cbmV4cG9ydHMubWFrZVVzZXJWaXNpYmxlRXJyb3IgPSBtYWtlVXNlclZpc2libGVFcnJvcjtcbi8qKiBAZGVwcmVjYXRlZCAqL1xuZnVuY3Rpb24gY2hlY2soY29uZGl0aW9uLCBtc2cpIHtcbiAgICBpZiAoIWNvbmRpdGlvbikge1xuICAgICAgICB0aHJvdyBtYWtlVXNlclZpc2libGVFcnJvcihtc2cpO1xuICAgIH1cbn1cbmV4cG9ydHMuY2hlY2sgPSBjaGVjaztcbmZ1bmN0aW9uIGlzT2JqZWN0UGFja0Zvcm11bGEoZm4pIHtcbiAgICByZXR1cm4gZm4ucmVzdWx0VHlwZSA9PT0gYXBpX3R5cGVzXzYuVHlwZS5vYmplY3Q7XG59XG5leHBvcnRzLmlzT2JqZWN0UGFja0Zvcm11bGEgPSBpc09iamVjdFBhY2tGb3JtdWxhO1xuZnVuY3Rpb24gaXNTdHJpbmdQYWNrRm9ybXVsYShmbikge1xuICAgIHJldHVybiBmbi5yZXN1bHRUeXBlID09PSBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZztcbn1cbmV4cG9ydHMuaXNTdHJpbmdQYWNrRm9ybXVsYSA9IGlzU3RyaW5nUGFja0Zvcm11bGE7XG5mdW5jdGlvbiBpc1N5bmNQYWNrRm9ybXVsYShmbikge1xuICAgIHJldHVybiBCb29sZWFuKGZuLmlzU3luY0Zvcm11bGEpO1xufVxuZXhwb3J0cy5pc1N5bmNQYWNrRm9ybXVsYSA9IGlzU3luY1BhY2tGb3JtdWxhO1xuLyoqXG4gKiBQb3NzaWJsZSBvdXRjb21lcyBmb3IgYSBzaW5nbGUgc3luYyB1cGRhdGUuXG4gKiBAaGlkZGVuXG4gKi9cbnZhciBVcGRhdGVPdXRjb21lO1xuKGZ1bmN0aW9uIChVcGRhdGVPdXRjb21lKSB7XG4gICAgVXBkYXRlT3V0Y29tZVtcIlN1Y2Nlc3NcIl0gPSBcInN1Y2Nlc3NcIjtcbiAgICBVcGRhdGVPdXRjb21lW1wiRXJyb3JcIl0gPSBcImVycm9yXCI7XG59KShVcGRhdGVPdXRjb21lIHx8IChleHBvcnRzLlVwZGF0ZU91dGNvbWUgPSBVcGRhdGVPdXRjb21lID0ge30pKTtcbi8qKlxuICogQGRlcHJlY2F0ZWRcbiAqXG4gKiBIZWxwZXIgZm9yIHJldHVybmluZyB0aGUgZGVmaW5pdGlvbiBvZiBhIGZvcm11bGEgdGhhdCByZXR1cm5zIGEgbnVtYmVyLiBBZGRzIHJlc3VsdCB0eXBlIGluZm9ybWF0aW9uXG4gKiB0byBhIGdlbmVyaWMgZm9ybXVsYSBkZWZpbml0aW9uLlxuICpcbiAqIEBwYXJhbSBkZWZpbml0aW9uIFRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBudW1iZXIuXG4gKi9cbmZ1bmN0aW9uIG1ha2VOdW1lcmljRm9ybXVsYShkZWZpbml0aW9uKSB7XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIGRlZmluaXRpb24sIHsgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5udW1iZXIgfSk7XG59XG5leHBvcnRzLm1ha2VOdW1lcmljRm9ybXVsYSA9IG1ha2VOdW1lcmljRm9ybXVsYTtcbi8qKlxuICogQGRlcHJlY2F0ZWRcbiAqXG4gKiBIZWxwZXIgZm9yIHJldHVybmluZyB0aGUgZGVmaW5pdGlvbiBvZiBhIGZvcm11bGEgdGhhdCByZXR1cm5zIGEgc3RyaW5nLiBBZGRzIHJlc3VsdCB0eXBlIGluZm9ybWF0aW9uXG4gKiB0byBhIGdlbmVyaWMgZm9ybXVsYSBkZWZpbml0aW9uLlxuICpcbiAqIEBwYXJhbSBkZWZpbml0aW9uIFRoZSBkZWZpbml0aW9uIG9mIGEgZm9ybXVsYSB0aGF0IHJldHVybnMgYSBzdHJpbmcuXG4gKi9cbmZ1bmN0aW9uIG1ha2VTdHJpbmdGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICBjb25zdCB7IHJlc3BvbnNlIH0gPSBkZWZpbml0aW9uO1xuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCBkZWZpbml0aW9uLCB7XG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUuc3RyaW5nLFxuICAgICAgICAuLi4ocmVzcG9uc2UgJiYgeyBzY2hlbWE6IHJlc3BvbnNlLnNjaGVtYSB9KSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZVN0cmluZ0Zvcm11bGEgPSBtYWtlU3RyaW5nRm9ybXVsYTtcbi8qKlxuICogQ3JlYXRlcyBhIGZvcm11bGEgZGVmaW5pdGlvbi5cbiAqXG4gKiBZb3UgbXVzdCBpbmRpY2F0ZSB0aGUga2luZCBvZiB2YWx1ZSB0aGF0IHRoaXMgZm9ybXVsYSByZXR1cm5zIChzdHJpbmcsIG51bWJlciwgYm9vbGVhbiwgYXJyYXksIG9yIG9iamVjdClcbiAqIHVzaW5nIHRoZSBgcmVzdWx0VHlwZWAgZmllbGQuXG4gKlxuICogRm9ybXVsYXMgYWx3YXlzIHJldHVybiBiYXNpYyB0eXBlcywgYnV0IHlvdSBtYXkgb3B0aW9uYWxseSBnaXZlIGEgdHlwZSBoaW50IHVzaW5nXG4gKiBgY29kYVR5cGVgIHRvIHRlbGwgQ29kYSBob3cgdG8gaW50ZXJwcmV0IGEgZ2l2ZW4gdmFsdWUuIEZvciBleGFtcGxlLCB5b3UgY2FuIHJldHVyblxuICogYSBzdHJpbmcgdGhhdCByZXByZXNlbnRzIGEgZGF0ZSwgYnV0IHVzZSBgY29kYVR5cGU6IFZhbHVlVHlwZS5EYXRlYCB0byB0ZWxsIENvZGFcbiAqIHRvIGludGVycHJldCBhcyBhIGRhdGUgaW4gYSBkb2N1bWVudC5cbiAqXG4gKiBJZiB5b3VyIGZvcm11bGEgcmV0dXJucyBhbiBvYmplY3QsIHlvdSBtdXN0IHByb3ZpZGUgYSBgc2NoZW1hYCBwcm9wZXJ0eSB0aGF0IGRlc2NyaWJlc1xuICogdGhlIHN0cnVjdHVyZSBvZiB0aGUgb2JqZWN0LiBTZWUge0BsaW5rIG1ha2VPYmplY3RTY2hlbWF9IGZvciBob3cgdG8gY29uc3RydWN0IGFuIG9iamVjdCBzY2hlbWEuXG4gKlxuICogSWYgeW91ciBmb3JtdWxhIHJldHVybnMgYSBsaXN0IChhcnJheSksIHlvdSBtdXN0IHByb3ZpZGUgYW4gYGl0ZW1zYCBwcm9wZXJ0eSB0aGF0IGRlc2NyaWJlc1xuICogd2hhdCB0aGUgZWxlbWVudHMgb2YgdGhlIGFycmF5IGFyZS4gVGhpcyBjb3VsZCBiZSBhIHNpbXBsZSBzY2hlbWEgbGlrZSBge3R5cGU6IFZhbHVlVHlwZS5TdHJpbmd9YFxuICogaW5kaWNhdGluZyB0aGF0IHRoZSBhcnJheSBlbGVtZW50cyBhcmUgYWxsIGp1c3Qgc3RyaW5ncywgb3IgaXQgY291bGQgYmUgYW4gb2JqZWN0IHNjaGVtYVxuICogY3JlYXRlZCB1c2luZyB7QGxpbmsgbWFrZU9iamVjdFNjaGVtYX0gaWYgdGhlIGVsZW1lbnRzIGFyZSBvYmplY3RzLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VGb3JtdWxhKHtyZXN1bHRUeXBlOiBWYWx1ZVR5cGUuU3RyaW5nLCBuYW1lOiAnSGVsbG8nLCAuLi59KTtcbiAqIGBgYFxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VGb3JtdWxhKHtyZXN1bHRUeXBlOiBWYWx1ZVR5cGUuU3RyaW5nLCBjb2RhVHlwZTogVmFsdWVUeXBlLkh0bWwsIG5hbWU6ICdIZWxsb0h0bWwnLCAuLi59KTtcbiAqIGBgYFxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VGb3JtdWxhKHtyZXN1bHRUeXBlOiBWYWx1ZVR5cGUuQXJyYXksIGl0ZW1zOiB7dHlwZTogVmFsdWVUeXBlLlN0cmluZ30sIG5hbWU6ICdIZWxsb1N0cmluZ0FycmF5JywgLi4ufSk7XG4gKiBgYGBcbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlRm9ybXVsYSh7XG4gKiAgIHJlc3VsdFR5cGU6IFZhbHVlVHlwZS5PYmplY3QsXG4gKiAgIHNjaGVtYTogbWFrZU9iamVjdFNjaGVtYSh7dHlwZTogVmFsdWVUeXBlLk9iamVjdCwgcHJvcGVydGllczogey4uLn19KSxcbiAqICAgbmFtZTogJ0hlbGxvT2JqZWN0JyxcbiAqICAgLi4uXG4gKiB9KTtcbiAqIGBgYFxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIG1ha2VGb3JtdWxhKHtcbiAqICAgcmVzdWx0VHlwZTogVmFsdWVUeXBlLkFycmF5LFxuICogICBpdGVtczogbWFrZU9iamVjdFNjaGVtYSh7dHlwZTogVmFsdWVUeXBlLk9iamVjdCwgcHJvcGVydGllczogey4uLn19KSxcbiAqICAgbmFtZTogJ0hlbGxvT2JqZWN0QXJyYXknLFxuICogICAuLi5cbiAqIH0pO1xuICogYGBgXG4gKi9cbmZ1bmN0aW9uIG1ha2VGb3JtdWxhKGZ1bGxEZWZpbml0aW9uKSB7XG4gICAgbGV0IGZvcm11bGE7XG4gICAgc3dpdGNoIChmdWxsRGVmaW5pdGlvbi5yZXN1bHRUeXBlKSB7XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLlN0cmluZzoge1xuICAgICAgICAgICAgLy8gdmVyeSBzdHJhbmdlIHRzIGtub3dzIHRoYXQgZnVsbERlZmluaXRpb24uY29kYVR5cGUgaXMgU3RyaW5nSGludFR5cGVzIGJ1dCBkb2Vzbid0IGtub3cgaWZcbiAgICAgICAgICAgIC8vIGZ1bGxEZWZpbml0aW9uIGlzIFN0cmluZ0Zvcm11bGFEZWZWMi5cbiAgICAgICAgICAgIGNvbnN0IGRlZiA9IHtcbiAgICAgICAgICAgICAgICAuLi5mdWxsRGVmaW5pdGlvbixcbiAgICAgICAgICAgICAgICBjb2RhVHlwZTogJ2NvZGFUeXBlJyBpbiBmdWxsRGVmaW5pdGlvbiA/IGZ1bGxEZWZpbml0aW9uLmNvZGFUeXBlIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIGZvcm11bGFTY2hlbWE6ICdzY2hlbWEnIGluIGZ1bGxEZWZpbml0aW9uID8gZnVsbERlZmluaXRpb24uc2NoZW1hIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCBjb2RhVHlwZSwgZm9ybXVsYVNjaGVtYSwgLi4ucmVzdCB9ID0gZGVmO1xuICAgICAgICAgICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikoY29kYVR5cGUgIT09IHNjaGVtYV8xLlZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCwgJ1ZhbHVlSGludFR5cGUuU2VsZWN0TGlzdCBpcyBub3Qgc3VwcG9ydGVkIGZvciBmb3JtdWxhIHJlc3VsdCB0eXBlcy4nKTtcbiAgICAgICAgICAgIGNvbnN0IHN0cmluZ0Zvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLnN0cmluZyxcbiAgICAgICAgICAgICAgICBzY2hlbWE6IGZvcm11bGFTY2hlbWEgfHwgKGNvZGFUeXBlID8geyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuU3RyaW5nLCBjb2RhVHlwZSB9IDogdW5kZWZpbmVkKSxcbiAgICAgICAgICAgIH07XG4gICAgICAgICAgICBmb3JtdWxhID0gc3RyaW5nRm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLk51bWJlcjoge1xuICAgICAgICAgICAgY29uc3QgZGVmID0ge1xuICAgICAgICAgICAgICAgIC4uLmZ1bGxEZWZpbml0aW9uLFxuICAgICAgICAgICAgICAgIGNvZGFUeXBlOiAnY29kYVR5cGUnIGluIGZ1bGxEZWZpbml0aW9uID8gZnVsbERlZmluaXRpb24uY29kYVR5cGUgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgZm9ybXVsYVNjaGVtYTogJ3NjaGVtYScgaW4gZnVsbERlZmluaXRpb24gPyBmdWxsRGVmaW5pdGlvbi5zY2hlbWEgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICB9O1xuICAgICAgICAgICAgY29uc3QgeyBvbkVycm9yOiBfLCByZXN1bHRUeXBlOiB1bnVzZWQsIGNvZGFUeXBlLCBmb3JtdWxhU2NoZW1hLCAuLi5yZXN0IH0gPSBkZWY7XG4gICAgICAgICAgICBjb25zdCBudW1lcmljRm9ybXVsYSA9IHtcbiAgICAgICAgICAgICAgICAuLi5yZXN0LFxuICAgICAgICAgICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUubnVtYmVyLFxuICAgICAgICAgICAgICAgIHNjaGVtYTogZm9ybXVsYVNjaGVtYSB8fCAoY29kYVR5cGUgPyB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5OdW1iZXIsIGNvZGFUeXBlIH0gOiB1bmRlZmluZWQpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBudW1lcmljRm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLkJvb2xlYW46IHtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCAuLi5yZXN0IH0gPSBmdWxsRGVmaW5pdGlvbjtcbiAgICAgICAgICAgIGNvbnN0IGJvb2xlYW5Gb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5ib29sZWFuLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBib29sZWFuRm9ybXVsYTtcbiAgICAgICAgICAgIGJyZWFrO1xuICAgICAgICB9XG4gICAgICAgIGNhc2Ugc2NoZW1hXzIuVmFsdWVUeXBlLkFycmF5OiB7XG4gICAgICAgICAgICBjb25zdCB7IG9uRXJyb3I6IF8sIHJlc3VsdFR5cGU6IHVudXNlZCwgaXRlbXMsIC4uLnJlc3QgfSA9IGZ1bGxEZWZpbml0aW9uO1xuICAgICAgICAgICAgY29uc3QgYXJyYXlGb3JtdWxhID0ge1xuICAgICAgICAgICAgICAgIC4uLnJlc3QsXG4gICAgICAgICAgICAgICAgLy8gVHlwZU9mPFNjaGVtYVR5cGU8QXJyYXlTY2hlbWE8U2NoZW1hVD4+PiBpcyBhbHdheXMgVHlwZS5vYmplY3QgYnV0IFRTIGNhbid0IGluZmVyIHRoaXMuXG4gICAgICAgICAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5vYmplY3QsXG4gICAgICAgICAgICAgICAgLy8gVGhlIGRlZXBDb3B5KCkgaXMgaGVyZSB0byBkcm9wIHByb3BlcnR5IG9wdGlvbiBmdW5jdGlvbnMsIHdoaWNoIGhhdmUgbm8gZWZmZWN0IG9uIG5vbi1zeW5jIGZvcm11bGFzLlxuICAgICAgICAgICAgICAgIHNjaGVtYTogKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KSgoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKSh7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSwgaXRlbXMgfSkpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBhcnJheUZvcm11bGE7XG4gICAgICAgICAgICBicmVhaztcbiAgICAgICAgfVxuICAgICAgICBjYXNlIHNjaGVtYV8yLlZhbHVlVHlwZS5PYmplY3Q6IHtcbiAgICAgICAgICAgIGNvbnN0IHsgb25FcnJvcjogXywgcmVzdWx0VHlwZTogdW51c2VkLCBzY2hlbWEsIC4uLnJlc3QgfSA9IGZ1bGxEZWZpbml0aW9uO1xuICAgICAgICAgICAgLy8gbmVlZCBhIGZvcmNlIGNhc3Qgc2luY2UgZXhlY3V0ZSBoYXMgYSBkaWZmZXJlbnQgcmV0dXJuIHZhbHVlIGR1ZSB0byBrZXkgbm9ybWFsaXphdGlvbi5cbiAgICAgICAgICAgIGNvbnN0IG9iamVjdEZvcm11bGEgPSB7XG4gICAgICAgICAgICAgICAgLi4ucmVzdCxcbiAgICAgICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgICAgICAgICAvLyBUaGUgZGVlcENvcHkoKSBpcyBoZXJlIHRvIGRyb3AgcHJvcGVydHkgb3B0aW9uIGZ1bmN0aW9ucywgd2hpY2ggaGF2ZSBubyBlZmZlY3Qgb24gbm9uLXN5bmMgZm9ybXVsYXMuXG4gICAgICAgICAgICAgICAgc2NoZW1hOiAoMCwgb2JqZWN0X3V0aWxzXzEuZGVlcENvcHkpKCgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHNjaGVtYSkpLFxuICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIGZvcm11bGEgPSBvYmplY3RGb3JtdWxhO1xuICAgICAgICAgICAgYnJlYWs7XG4gICAgICAgIH1cbiAgICAgICAgZGVmYXVsdDpcbiAgICAgICAgICAgIHJldHVybiAoMCwgZW5zdXJlXzIuZW5zdXJlVW5yZWFjaGFibGUpKGZ1bGxEZWZpbml0aW9uKTtcbiAgICB9XG4gICAgY29uc3Qgb25FcnJvciA9IGZ1bGxEZWZpbml0aW9uLm9uRXJyb3I7XG4gICAgaWYgKG9uRXJyb3IpIHtcbiAgICAgICAgY29uc3Qgd3JhcHBlZEV4ZWN1dGUgPSBmb3JtdWxhLmV4ZWN1dGU7XG4gICAgICAgIGZvcm11bGEuZXhlY3V0ZSA9IGFzeW5jIGZ1bmN0aW9uIChwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIGF3YWl0IHdyYXBwZWRFeGVjdXRlKHBhcmFtcywgY29udGV4dCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGZvcm11bGEsIGZ1bGxEZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG59XG5leHBvcnRzLm1ha2VGb3JtdWxhID0gbWFrZUZvcm11bGE7XG5mdW5jdGlvbiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzQXJyYXkocmVzdWx0cykge1xuICAgIHJldHVybiByZXN1bHRzLm1hcChyID0+IHtcbiAgICAgICAgaWYgKHR5cGVvZiByID09PSAnb2JqZWN0JyAmJiBPYmplY3Qua2V5cyhyKS5sZW5ndGggPT09IDIgJiYgJ2Rpc3BsYXknIGluIHIgJiYgJ3ZhbHVlJyBpbiByKSB7XG4gICAgICAgICAgICByZXR1cm4geyBkaXNwbGF5OiByLmRpc3BsYXksIHZhbHVlOiByLnZhbHVlIH07XG4gICAgICAgIH1cbiAgICAgICAgcmV0dXJuIHsgZGlzcGxheTogdW5kZWZpbmVkLCB2YWx1ZTogciB9O1xuICAgIH0pO1xufVxuZnVuY3Rpb24gbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cyhyZXN1bHRzKSB7XG4gICAgaWYgKEFycmF5LmlzQXJyYXkocmVzdWx0cykpIHtcbiAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgIHJlc3VsdHM6IG5vcm1hbGl6ZVByb3BlcnR5T3B0aW9uc1Jlc3VsdHNBcnJheShyZXN1bHRzKSxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgY29uc3QgeyByZXN1bHQ6IHJlc3VsdHNBcnJheSwgLi4ub3RoZXJQcm9wcyB9ID0gcmVzdWx0cztcbiAgICByZXR1cm4ge1xuICAgICAgICByZXN1bHRzOiBub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzQXJyYXkocmVzdWx0c0FycmF5KSxcbiAgICAgICAgLi4ub3RoZXJQcm9wcyxcbiAgICB9O1xufVxuZXhwb3J0cy5ub3JtYWxpemVQcm9wZXJ0eU9wdGlvbnNSZXN1bHRzID0gbm9ybWFsaXplUHJvcGVydHlPcHRpb25zUmVzdWx0cztcbi8qKlxuICogQSB3cmFwcGVyIHRoYXQgZ2VuZXJhdGVzIGEgZm9ybXVsYSBkZWZpbml0aW9uIGZyb20gdGhlIGZ1bmN0aW9uIHRoYXQgaW1wbGVtZW50cyBhIG1ldGFkYXRhIGZvcm11bGEuXG4gKiBJdCBpcyB1bmNvbW1vbiB0byBldmVyIG5lZWQgdG8gY2FsbCB0aGlzIGRpcmVjdGx5LCBub3JtYWxseSB5b3Ugd291bGQganVzdCBkZWZpbmUgdGhlIEphdmFTY3JpcHRcbiAqIGZ1bmN0aW9uIGltcGxlbWVudGF0aW9uLCBhbmQgQ29kYSB3aWxsIHdyYXAgaXQgd2l0aCB0aGlzIHRvIGdlbmVyYXRlIGEgZnVsbCBtZXRhZGF0YSBmb3JtdWxhXG4gKiBkZWZpbml0aW9uLlxuICpcbiAqIEFsbCBmdW5jdGlvbi1saWtlIGJlaGF2aW9yIGluIGEgcGFjayBpcyB1bHRpbWF0ZWx5IGltcGxlbWVudGVkIHVzaW5nIGZvcm11bGFzLCBsaWtlIHlvdSB3b3VsZFxuICogZGVmaW5lIHVzaW5nIHtAbGluayBtYWtlRm9ybXVsYX0uIFRoYXQgaXMsIGEgZm9ybXVsYSB3aXRoIGEgbmFtZSwgZGVzY3JpcHRpb24sIHBhcmFtZXRlciBsaXN0LFxuICogYW5kIGFuIGBleGVjdXRlYCBmdW5jdGlvbiBib2R5LiBUaGlzIGluY2x1ZGVzIHN1cHBvcnRpbmcgdXRpbGl0aWVzIGxpa2UgcGFyYW1ldGVyIGF1dG9jb21wbGV0ZSBmdW5jdGlvbnMuXG4gKiBUaGlzIHdyYXBwZXIgc2ltcGx5IGFkZHMgdGhlIHN1cnJvdW5kaW5nIGJvaWxlcnBsYXRlIGZvciBhIGdpdmVuIEphdmFTY3JpcHQgZnVuY3Rpb24gc28gdGhhdFxuICogaXQgaXMgc2hhcGVkIGxpa2UgYSBDb2RhIGZvcm11bGEgdG8gYmUgdXNlZCBhdCBydW50aW1lLlxuICovXG5mdW5jdGlvbiBtYWtlTWV0YWRhdGFGb3JtdWxhKGV4ZWN1dGUsIG9wdGlvbnMpIHtcbiAgICByZXR1cm4gbWFrZU9iamVjdEZvcm11bGEoe1xuICAgICAgICBuYW1lOiAnZ2V0TWV0YWRhdGEnLFxuICAgICAgICBkZXNjcmlwdGlvbjogJ0dldHMgbWV0YWRhdGEnLFxuICAgICAgICAvLyBGb3JtdWxhIGNvbnRleHQgaXMgc2VyaWFsaXplZCBoZXJlIGJlY2F1c2Ugd2UgZG8gbm90IHdhbnQgdG8gcGFzcyBvYmplY3RzIGludG9cbiAgICAgICAgLy8gcmVndWxhciBwYWNrIGZ1bmN0aW9ucyAod2hpY2ggdGhpcyBpcylcbiAgICAgICAgZXhlY3V0ZShbc2VhcmNoLCBzZXJpYWxpemVkRm9ybXVsYUNvbnRleHRdLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBsZXQgZm9ybXVsYUNvbnRleHQgPSB7fTtcbiAgICAgICAgICAgIHRyeSB7XG4gICAgICAgICAgICAgICAgZm9ybXVsYUNvbnRleHQgPSBKU09OLnBhcnNlKHNlcmlhbGl6ZWRGb3JtdWxhQ29udGV4dCB8fCAnJyk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgLy8gIElnbm9yZS5cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIC8vIFRPRE8ob2xlZyk6IG9uY2UgTWV0YWRhdGFGdW5jdGlvbiB0eXBlcyBhcmUgZml4ZWQsIHJlbW92ZSBub24tbnVsbCBhc3NlcnRpb24uXG4gICAgICAgICAgICByZXR1cm4gZXhlY3V0ZShjb250ZXh0LCBzZWFyY2gsIGZvcm11bGFDb250ZXh0KTtcbiAgICAgICAgfSxcbiAgICAgICAgcGFyYW1ldGVyczogW1xuICAgICAgICAgICAgbWFrZVBhcmFtZXRlcih7XG4gICAgICAgICAgICAgICAgdHlwZTogYXBpX3R5cGVzXzMuUGFyYW1ldGVyVHlwZS5TdHJpbmcsXG4gICAgICAgICAgICAgICAgbmFtZTogJ3NlYXJjaCcsXG4gICAgICAgICAgICAgICAgZGVzY3JpcHRpb246ICdNZXRhZGF0YSB0byBzZWFyY2ggZm9yLicsXG4gICAgICAgICAgICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIG1ha2VQYXJhbWV0ZXIoe1xuICAgICAgICAgICAgICAgIHR5cGU6IGFwaV90eXBlc18zLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgICAgICAgICAgIG5hbWU6ICdmb3JtdWxhQ29udGV4dCcsXG4gICAgICAgICAgICAgICAgZGVzY3JpcHRpb246ICdTZXJpYWxpemVkIEpTT04gZm9yIG1ldGFkYXRhLicsXG4gICAgICAgICAgICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgICAgICAgICB9KSxcbiAgICAgICAgXSxcbiAgICAgICAgZXhhbXBsZXM6IFtdLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IChvcHRpb25zID09PSBudWxsIHx8IG9wdGlvbnMgPT09IHZvaWQgMCA/IHZvaWQgMCA6IG9wdGlvbnMuY29ubmVjdGlvblJlcXVpcmVtZW50KSB8fCBhcGlfdHlwZXNfMS5Db25uZWN0aW9uUmVxdWlyZW1lbnQuT3B0aW9uYWwsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VNZXRhZGF0YUZvcm11bGEgPSBtYWtlTWV0YWRhdGFGb3JtdWxhO1xuLyoqXG4gKiBCdWlsZHMgYSBmb3JtdWxhIHRvIHN0b3JlIGluIHtAbGluayBTeW5jVGFibGVQcm9wZXJ0eU9wdGlvbnN9LlxuICogQGhpZGRlblxuICovXG5mdW5jdGlvbiBtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSh7IGV4ZWN1dGUsIHNjaGVtYSwgbmFtZSwgfSkge1xuICAgIGlmICghKGV4ZWN1dGUgaW5zdGFuY2VvZiBGdW5jdGlvbikpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBWYWx1ZSBmb3IgZXhlY3V0ZSBtdXN0IGJlIGEgZnVuY3Rpb25gKTtcbiAgICB9XG4gICAgLy8gVGhpcyBjYXN0IGlzIG5lY2Vzc2FyeSBmb3IgdHdvIHJlYXNvbnM6XG4gICAgLy8gMSkgVGhlIHR5cGUgU2NoZW1hVHlwZTxBcnJheVNjaGVtYTxUPj4gaXMgZXF1aXZhbGVudCB0byBBcnJheTxTY2hlbWFUeXBlPFQ+PiwgYnV0IHR5cGVzY3JpcHQgZG9lc24ndCBrbm93IHRoYXQuXG4gICAgLy8gMikgVGhpcyBtZXRhZGF0YSBmdW5jdGlvbiBpdHNlbGYgaGFzIGEgZmxleGlibGUgcmV0dXJuIHR5cGUgb2YgZWl0aGVyIEFycmF5PFJlc3VsdFR5cGU+IG9yXG4gICAgLy8gICAge3Jlc3VsdHM6IEFycmF5PFJlc3VsdFR5cGU+LCBjYWNoZVR0bFNlY3M6IG51bWJlcn0sIHdoaWNoIGlzIG5vdCBzb21ldGhpbmcgYSBwYWNrIHNjaGVtYSBjYW4gbmF0aXZlbHkgcmVwcmVzZW50LlxuICAgIGNvbnN0IGV4ZWN1dGVSZXR5cGVkID0gZXhlY3V0ZTtcbiAgICAvLyBCZW5kIHRoZSB0eXBlIHRvIHNhdGlzZnkgUGFja0Zvcm11bGFEZWYncyBkZWNsYXJhdGlvbi5cbiAgICBjb25zdCBpbm5lckV4ZWN1dGUgPSBhc3luYyAoW10sIGNvbnRleHQpID0+IGV4ZWN1dGVSZXR5cGVkKGNvbnRleHQpO1xuICAgIGNvbnN0IGZvcm11bGFEZWZuID0ge1xuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGFwaV90eXBlc18xLkNvbm5lY3Rpb25SZXF1aXJlbWVudC5PcHRpb25hbCxcbiAgICAgICAgZXhlY3V0ZTogaW5uZXJFeGVjdXRlLFxuICAgICAgICBuYW1lLFxuICAgICAgICBkZXNjcmlwdGlvbjogYEEgcHJvcGVydHkgb3B0aW9ucyBmdW5jdGlvbiBmb3IgJHtuYW1lfWAsXG4gICAgICAgIHBhcmFtZXRlcnM6IFtdLFxuICAgICAgICByZXN1bHRUeXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuQXJyYXksXG4gICAgICAgIGl0ZW1zOiBzY2hlbWEsXG4gICAgfTtcbiAgICBjb25zdCBmb3JtdWxhID0gbWFrZUZvcm11bGEoZm9ybXVsYURlZm4pO1xuICAgIHJldHVybiBmb3JtdWxhO1xufVxuZXhwb3J0cy5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSA9IG1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhO1xuLyoqXG4gKiBVdGlsaXR5IHRvIHNlYXJjaCBvdmVyIGFuIGFycmF5IG9mIGF1dG9jb21wbGV0ZSByZXN1bHRzIGFuZCByZXR1cm4gb25seSB0aG9zZSB0aGF0XG4gKiBtYXRjaCB0aGUgZ2l2ZW4gc2VhcmNoIHN0cmluZy5cbiAqXG4gKiBZb3UgY2FuIGRvIHRoaXMgeW91cnNlbGYgYnV0IHRoaXMgZnVuY3Rpb24gaGVscHMgc2ltcGxpZnkgbWFueSBjb21tb24gc2NlbmFyaW9zLlxuICogTm90ZSB0aGF0IGlmIHlvdSBoYXZlIGEgaGFyZGNvZGVkIGxpc3Qgb2YgYXV0b2NvbXBsZXRlIG9wdGlvbnMsIHlvdSBjYW4gc2ltcGx5IHNwZWNpZnlcbiAqIHRoZW0gZGlyZWN0bHkgYXMgYSBsaXN0LCB5b3UgbmVlZCBub3QgYWN0dWFsbHkgaW1wbGVtZW50IGFuIGF1dG9jb21wbGV0ZSBmdW5jdGlvbi5cbiAqXG4gKiBUaGUgcHJpbWFyeSB1c2UgY2FzZSBoZXJlIGlzIGZldGNoaW5nIGEgbGlzdCBvZiBhbGwgcG9zc2libGUgcmVzdWx0cyBmcm9tIGFuIEFQSVxuICogYW5kIHRoZW4gcmVmaW5pbmcgdGhlbSB1c2luZyB0aGUgdXNlcidzIGN1cnJlbnQgc2VhcmNoIHN0cmluZy5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBhdXRvY29tcGxldGU6IGFzeW5jIGZ1bmN0aW9uKGNvbnRleHQsIHNlYXJjaCkge1xuICogICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IFwiL2FwaS9lbnRpdGllc1wifSk7XG4gKiAgIGNvbnN0IGFsbE9wdGlvbnMgPSByZXNwb25zZS5ib2R5LmVudGl0aWVzLm1hcChlbnRpdHkgPT4gZW50aXR5Lm5hbWUpO1xuICogICByZXR1cm4gY29kYS5zaW1wbGVBdXRvY29tcGxldGUoc2VhcmNoLCBhbGxPcHRpb25zKTtcbiAqIH1cbiAqIGBgYFxuICovXG5mdW5jdGlvbiBzaW1wbGVBdXRvY29tcGxldGUoc2VhcmNoLCBvcHRpb25zKSB7XG4gICAgY29uc3Qgbm9ybWFsaXplZFNlYXJjaCA9IChzZWFyY2ggfHwgJycpLnRvTG93ZXJDYXNlKCk7XG4gICAgY29uc3QgZmlsdGVyZWQgPSBvcHRpb25zLmZpbHRlcihvcHRpb24gPT4ge1xuICAgICAgICBjb25zdCBkaXNwbGF5ID0gdHlwZW9mIG9wdGlvbiA9PT0gJ3N0cmluZycgfHwgdHlwZW9mIG9wdGlvbiA9PT0gJ251bWJlcicgPyBvcHRpb24gOiBvcHRpb24uZGlzcGxheTtcbiAgICAgICAgcmV0dXJuIGRpc3BsYXkudG9TdHJpbmcoKS50b0xvd2VyQ2FzZSgpLmluY2x1ZGVzKG5vcm1hbGl6ZWRTZWFyY2gpO1xuICAgIH0pO1xuICAgIGNvbnN0IG1ldGFkYXRhUmVzdWx0cyA9IFtdO1xuICAgIGZvciAoY29uc3Qgb3B0aW9uIG9mIGZpbHRlcmVkKSB7XG4gICAgICAgIGlmICh0eXBlb2Ygb3B0aW9uID09PSAnc3RyaW5nJykge1xuICAgICAgICAgICAgbWV0YWRhdGFSZXN1bHRzLnB1c2goe1xuICAgICAgICAgICAgICAgIHZhbHVlOiBvcHRpb24sXG4gICAgICAgICAgICAgICAgZGlzcGxheTogb3B0aW9uLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSBpZiAodHlwZW9mIG9wdGlvbiA9PT0gJ251bWJlcicpIHtcbiAgICAgICAgICAgIG1ldGFkYXRhUmVzdWx0cy5wdXNoKHtcbiAgICAgICAgICAgICAgICB2YWx1ZTogb3B0aW9uLFxuICAgICAgICAgICAgICAgIGRpc3BsYXk6IG9wdGlvbi50b1N0cmluZygpLFxuICAgICAgICAgICAgfSk7XG4gICAgICAgIH1cbiAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICBtZXRhZGF0YVJlc3VsdHMucHVzaChvcHRpb24pO1xuICAgICAgICB9XG4gICAgfVxuICAgIHJldHVybiBQcm9taXNlLnJlc29sdmUobWV0YWRhdGFSZXN1bHRzKTtcbn1cbmV4cG9ydHMuc2ltcGxlQXV0b2NvbXBsZXRlID0gc2ltcGxlQXV0b2NvbXBsZXRlO1xuLyoqXG4gKiBBIGhlbHBlciB0byBzZWFyY2ggb3ZlciBhIGxpc3Qgb2Ygb2JqZWN0cyByZXByZXNlbnRpbmcgY2FuZGlkYXRlIHNlYXJjaCByZXN1bHRzLFxuICogZmlsdGVyaW5nIHRvIG9ubHkgdGhvc2UgdGhhdCBtYXRjaCBhIHNlYXJjaCBzdHJpbmcsIGFuZCBjb252ZXJ0aW5nIHRoZSBtYXRjaGluZ1xuICogb2JqZWN0cyBpbnRvIHRoZSBmb3JtYXQgbmVlZGVkIGZvciBhdXRvY29tcGxldGUgcmVzdWx0cy5cbiAqXG4gKiBBIGNhc2UtaW5zZW5zaXRpdmUgc2VhcmNoIGlzIHBlcmZvcm1lZCBvdmVyIGVhY2ggb2JqZWN0J3MgYGRpc3BsYXlLZXlgIHByb3BlcnR5LlxuICpcbiAqIEEgY29tbW9uIHBhdHRlcm4gZm9yIGltcGxlbWVudGluZyBhdXRvY29tcGxldGUgZm9yIGEgZm9ybXVsYSBwYXR0ZXJuIGlzIHRvXG4gKiBtYWtlIGEgcmVxdWVzdCB0byBhbiBBUEkgZW5kcG9pbnQgdGhhdCByZXR1cm5zIGEgbGlzdCBvZiBhbGwgZW50aXRpZXMsXG4gKiBhbmQgdGhlbiB0byB0YWtlIHRoZSB1c2VyJ3MgcGFydGlhbCBpbnB1dCBhbmQgc2VhcmNoIG92ZXIgdGhvc2UgZW50aXRpZXNcbiAqIGZvciBtYXRjaGVzLiBUaGUgaGVscGVyIGdlbmVyYWxpemVzIHRoaXMgdXNlIGNhc2UuXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAqICAgdHlwZTogUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gKiAgIG5hbWU6IFwidXNlcklkXCIsXG4gKiAgIGRlc2NyaXB0aW9uOiBcIlRoZSBJRCBvZiBhIHVzZXIuXCIsXG4gKiAgIGF1dG9jb21wbGV0ZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCwgc2VhcmNoKSB7XG4gKiAgICAgLy8gU3VwcG9zZSB0aGlzIGVuZHBvaW50IHJldHVybnMgYSBsaXN0IG9mIHVzZXJzIHRoYXQgaGF2ZSB0aGUgZm9ybVxuICogICAgIC8vIGB7bmFtZTogXCJKYW5lIERvZVwiLCB1c2VySWQ6IDEyMywgZW1haWw6IFwiamFuZUBkb2UuY29tXCJ9YFxuICogICAgIGNvbnN0IHVzZXJzUmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goXCIvYXBpL3VzZXJzXCIpO1xuICogICAgIC8vIFRoaXMgd2lsbCBzZWFyY2ggb3ZlciB0aGUgbmFtZSBwcm9wZXJ0eSBvZiBlYWNoIG9iamVjdCBhbmQgZmlsdGVyIHRvIG9ubHlcbiAqICAgICAvLyB0aG9zZSB0aGF0IG1hdGNoLiBUaGVuIGl0IHdpbGwgdHJhbnNmb3JtIHRoZSBtYXRjaGluZyBvYmplY3RzIGludG8gdGhlIGZvcm1cbiAqICAgICAvLyBge2Rpc3BsYXk6IFwiSmFuZSBEb2VcIiwgdmFsdWU6IDEyM31gIHdoaWNoIGlzIHdoYXQgaXMgcmVxdWlyZWQgdG8gcmVuZGVyXG4gKiAgICAgLy8gYXV0b2NvbXBsZXRlIHJlc3BvbnNlcy5cbiAqICAgICByZXR1cm4gY29kYS5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzKHNlYXJjaCwgdXNlcnNSZXNwb25zZS5ib2R5LCBcIm5hbWVcIiwgXCJ1c2VySWRcIik7XG4gKiAgIH1cbiAqIH0pO1xuICogYGBgXG4gKi9cbmFzeW5jIGZ1bmN0aW9uIGF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHMoc2VhcmNoLCBvYmpzLCBkaXNwbGF5S2V5LCB2YWx1ZUtleSkge1xuICAgIGlmICh0eXBlb2Ygc2VhcmNoICE9PSAnc3RyaW5nJykge1xuICAgICAgICB0aHJvdyBuZXcgVHlwZUVycm9yKGBFeHBlY3RpbmcgYSBzdHJpbmcgZm9yIFwic2VhcmNoXCIgcGFyYW1ldGVyIGJ1dCByZWNlaXZlZCAke3NlYXJjaH1gKTtcbiAgICB9XG4gICAgY29uc3Qgbm9ybWFsaXplZFNlYXJjaCA9IHNlYXJjaC50b0xvd2VyQ2FzZSgpO1xuICAgIGNvbnN0IG1ldGFkYXRhUmVzdWx0cyA9IFtdO1xuICAgIGZvciAoY29uc3Qgb2JqIG9mIG9ianMpIHtcbiAgICAgICAgY29uc3QgZGlzcGxheSA9IG9ialtkaXNwbGF5S2V5XTtcbiAgICAgICAgaWYgKCFkaXNwbGF5LnRvTG93ZXJDYXNlKCkuaW5jbHVkZXMobm9ybWFsaXplZFNlYXJjaCkpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIGNvbnN0IHZhbHVlID0gb2JqW3ZhbHVlS2V5XTtcbiAgICAgICAgbWV0YWRhdGFSZXN1bHRzLnB1c2goeyBkaXNwbGF5LCB2YWx1ZSB9KTtcbiAgICB9XG4gICAgcmV0dXJuIG1ldGFkYXRhUmVzdWx0cztcbn1cbmV4cG9ydHMuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0cyA9IGF1dG9jb21wbGV0ZVNlYXJjaE9iamVjdHM7XG4vKipcbiAqIEBkZXByZWNhdGVkIElmIHlvdSBoYXZlIGEgaGFyZGNvZGVkIGFycmF5IG9mIGF1dG9jb21wbGV0ZSBvcHRpb25zLCBzaW1wbHkgaW5jbHVkZSB0aGF0IGFycmF5XG4gKiBhcyB0aGUgdmFsdWUgb2YgdGhlIGBhdXRvY29tcGxldGVgIHByb3BlcnR5IGluIHlvdXIgcGFyYW1ldGVyIGRlZmluaXRpb24uIFRoZXJlIGlzIG5vIGxvbmdlclxuICogYW55IG5lZWRlZCB0byB3cmFwIGEgdmFsdWUgd2l0aCB0aGlzIGZvcm11bGEuXG4gKi9cbmZ1bmN0aW9uIG1ha2VTaW1wbGVBdXRvY29tcGxldGVNZXRhZGF0YUZvcm11bGEob3B0aW9ucykge1xuICAgIHJldHVybiBtYWtlTWV0YWRhdGFGb3JtdWxhKChfY29udGV4dCwgc2VhcmNoKSA9PiBzaW1wbGVBdXRvY29tcGxldGUoc2VhcmNoLCBvcHRpb25zKSwge1xuICAgICAgICAvLyBBIGNvbm5lY3Rpb24gd29uJ3QgYmUgdXNlZCBoZXJlLCBidXQgaWYgdGhlIHBhcmVudCBmb3JtdWxhIHVzZXMgYSBjb25uZWN0aW9uXG4gICAgICAgIC8vIHRoZSBleGVjdXRpb24gY29kZSBpcyBnb2luZyB0byB0cnkgdG8gcGFzcyBpdCBoZXJlLiBXZSBzaG91bGQgZml4IHRoYXQuXG4gICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50Lk9wdGlvbmFsLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhID0gbWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYTtcbmZ1bmN0aW9uIGlzUmVzcG9uc2VIYW5kbGVyVGVtcGxhdGUob2JqKSB7XG4gICAgcmV0dXJuIG9iaiAmJiBvYmouc2NoZW1hO1xufVxuZnVuY3Rpb24gaXNSZXNwb25zZUV4YW1wbGVUZW1wbGF0ZShvYmopIHtcbiAgICByZXR1cm4gb2JqICYmIG9iai5leGFtcGxlO1xufVxuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlT2JqZWN0Rm9ybXVsYSh7IHJlc3BvbnNlLCAuLi5kZWZpbml0aW9uIH0pIHtcbiAgICBsZXQgc2NoZW1hO1xuICAgIGlmIChyZXNwb25zZSkge1xuICAgICAgICBpZiAoaXNSZXNwb25zZUhhbmRsZXJUZW1wbGF0ZShyZXNwb25zZSkgJiYgcmVzcG9uc2Uuc2NoZW1hKSB7XG4gICAgICAgICAgICAvLyBTaW5jZSB0aGUgc2NoZW1hIG1heSBiZSByZS11c2VkLCBtYWtlIGEgY29weS5cbiAgICAgICAgICAgIGNvbnN0IGlucHV0U2NoZW1hID0gKDAsIG9iamVjdF91dGlsc18xLmRlZXBDb3B5KShyZXNwb25zZS5zY2hlbWEpO1xuICAgICAgICAgICAgcmVzcG9uc2Uuc2NoZW1hID0gKDAsIHNjaGVtYV81Lm5vcm1hbGl6ZVNjaGVtYSkoaW5wdXRTY2hlbWEpO1xuICAgICAgICAgICAgc2NoZW1hID0gcmVzcG9uc2Uuc2NoZW1hO1xuICAgICAgICB9XG4gICAgICAgIGVsc2UgaWYgKGlzUmVzcG9uc2VFeGFtcGxlVGVtcGxhdGUocmVzcG9uc2UpKSB7XG4gICAgICAgICAgICAvLyBUT0RPKGFsZXhkKTogRmlndXJlIG91dCB3aGF0IHRvIGRvIHdpdGggZXhhbXBsZXMuXG4gICAgICAgICAgICAvLyBzY2hlbWEgPSBnZW5lcmF0ZVNjaGVtYShyZXNwb25zZS5leGFtcGxlKTtcbiAgICAgICAgfVxuICAgIH1cbiAgICBsZXQgZXhlY3V0ZSA9IGRlZmluaXRpb24uZXhlY3V0ZTtcbiAgICBpZiAoaXNSZXNwb25zZUhhbmRsZXJUZW1wbGF0ZShyZXNwb25zZSkpIHtcbiAgICAgICAgY29uc3QgeyBvbkVycm9yIH0gPSByZXNwb25zZTtcbiAgICAgICAgY29uc3Qgd3JhcHBlZEV4ZWN1dGUgPSBleGVjdXRlO1xuICAgICAgICBjb25zdCByZXNwb25zZUhhbmRsZXIgPSAoMCwgaGFuZGxlcl90ZW1wbGF0ZXNfMS5nZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcikocmVzcG9uc2UpO1xuICAgICAgICBleGVjdXRlID0gYXN5bmMgZnVuY3Rpb24gZXhlYyhwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgICAgIGxldCByZXN1bHQ7XG4gICAgICAgICAgICB0cnkge1xuICAgICAgICAgICAgICAgIHJlc3VsdCA9IGF3YWl0IHdyYXBwZWRFeGVjdXRlKHBhcmFtcywgY29udGV4dCk7XG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBjYXRjaCAoZXJyKSB7XG4gICAgICAgICAgICAgICAgaWYgKG9uRXJyb3IpIHtcbiAgICAgICAgICAgICAgICAgICAgcmVzdWx0ID0gb25FcnJvcihlcnIpO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgICAgICAgICAgdGhyb3cgZXJyO1xuICAgICAgICAgICAgICAgIH1cbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHJldHVybiByZXNwb25zZUhhbmRsZXIoeyBib2R5OiByZXN1bHQgfHwge30sIHN0YXR1czogMjAwLCBoZWFkZXJzOiB7fSB9KTtcbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIGRlZmluaXRpb24sIHtcbiAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5vYmplY3QsXG4gICAgICAgIGV4ZWN1dGUsXG4gICAgICAgIHNjaGVtYSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZU9iamVjdEZvcm11bGEgPSBtYWtlT2JqZWN0Rm9ybXVsYTtcbi8qKlxuICogV3JhcHBlciB0byBwcm9kdWNlIGEgc3luYyB0YWJsZSBkZWZpbml0aW9uLiBBbGwgKG5vbi1keW5hbWljKSBzeW5jIHRhYmxlcyBzaG91bGQgYmUgY3JlYXRlZFxuICogdXNpbmcgdGhpcyB3cmFwcGVyIHJhdGhlciB0aGFuIGRlY2xhcmluZyBhIHN5bmMgdGFibGUgZGVmaW5pdGlvbiBvYmplY3QgZGlyZWN0bHkuXG4gKlxuICogVGhpcyB3cmFwcGVyIGRvZXMgYSB2YXJpZXR5IG9mIGhlbHBmdWwgdGhpbmdzLCBpbmNsdWRpbmdcbiAqICogRG9pbmcgYmFzaWMgdmFsaWRhdGlvbiBvZiB0aGUgcHJvdmlkZWQgZGVmaW5pdGlvbi5cbiAqICogTm9ybWFsaXppbmcgdGhlIHNjaGVtYSBkZWZpbml0aW9uIHRvIGNvbmZvcm0gdG8gQ29kYS1yZWNvbW1lbmRlZCBzeW50YXguXG4gKiAqIFdyYXBwaW5nIHRoZSBleGVjdXRlIGZvcm11bGEgdG8gbm9ybWFsaXplIHJldHVybiB2YWx1ZXMgdG8gbWF0Y2ggdGhlIG5vcm1hbGl6ZWQgc2NoZW1hLlxuICpcbiAqIFNlZSBbTm9ybWFsaXphdGlvbl0oaHR0cHM6Ly9jb2RhLmlvL3BhY2tzL2J1aWxkL2xhdGVzdC9ndWlkZXMvYWR2YW5jZWQvc2NoZW1hcy8jbm9ybWFsaXphdGlvbikgZm9yIG1vcmUgaW5mb3JtYXRpb24gYWJvdXQgc2NoZW1hIG5vcm1hbGl6YXRpb24uXG4gKi9cbmZ1bmN0aW9uIG1ha2VTeW5jVGFibGUoeyBuYW1lLCBkZXNjcmlwdGlvbiwgaWRlbnRpdHlOYW1lLCBzY2hlbWE6IGlucHV0U2NoZW1hLCBmb3JtdWxhLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQsIGR5bmFtaWNPcHRpb25zID0ge30sIHJvbGUsIH0pIHtcbiAgICBjb25zdCB7IGdldFNjaGVtYTogZ2V0U2NoZW1hRGVmLCBlbnRpdHlOYW1lLCBkZWZhdWx0QWRkRHluYW1pY0NvbHVtbnMgfSA9IGR5bmFtaWNPcHRpb25zO1xuICAgIGNvbnN0IHsgZXhlY3V0ZTogd3JhcHBlZEV4ZWN1dGUsIGV4ZWN1dGVVcGRhdGU6IHdyYXBwZWRFeGVjdXRlVXBkYXRlLCBleGVjdXRlR2V0UGVybWlzc2lvbnMsIC4uLmRlZmluaXRpb24gfSA9IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG4gICAgLy8gU2luY2Ugd2UgbXV0YXRlIHNjaGVtYURlZiwgd2UgbmVlZCB0byBtYWtlIGEgY29weSBzbyB0aGUgaW5wdXQgc2NoZW1hIGNhbiBiZSByZXVzZWQgYWNyb3NzIHN5bmMgdGFibGVzLlxuICAgIGNvbnN0IHNjaGVtYURlZiA9ICgwLCBvYmplY3RfdXRpbHNfMS5kZWVwQ29weSkoaW5wdXRTY2hlbWEpO1xuICAgIC8vIEh5ZHJhdGUgdGhlIHNjaGVtYSdzIGlkZW50aXR5LlxuICAgIGlmICghaWRlbnRpdHlOYW1lKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgU3luYyB0YWJsZSBzY2hlbWFzIG11c3Qgc2V0IGFuIGlkZW50aXR5TmFtZWApO1xuICAgIH1cbiAgICBpZiAoc2NoZW1hRGVmLmlkZW50aXR5KSB7XG4gICAgICAgIGlmIChzY2hlbWFEZWYuaWRlbnRpdHkubmFtZSAmJiBzY2hlbWFEZWYuaWRlbnRpdHkubmFtZSAhPT0gaWRlbnRpdHlOYW1lKSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYElkZW50aXR5IG5hbWUgbWlzbWF0Y2ggZm9yIHN5bmMgdGFibGUgJHtuYW1lfS4gRWl0aGVyIHJlbW92ZSB0aGUgc2NoZW1hJ3MgaWRlbnRpdHkubmFtZSAoJHtzY2hlbWFEZWYuaWRlbnRpdHkubmFtZX0pIG9yIGVuc3VyZSBpdCBtYXRjaGVzIHRoZSB0YWJsZSdzIGlkZW50aXR5TmFtZSAoJHtpZGVudGl0eU5hbWV9KS5gKTtcbiAgICAgICAgfVxuICAgICAgICBzY2hlbWFEZWYuaWRlbnRpdHkgPSB7IC4uLnNjaGVtYURlZi5pZGVudGl0eSwgbmFtZTogaWRlbnRpdHlOYW1lIH07XG4gICAgfVxuICAgIGVsc2Uge1xuICAgICAgICBzY2hlbWFEZWYuaWRlbnRpdHkgPSB7IG5hbWU6IGlkZW50aXR5TmFtZSB9O1xuICAgIH1cbiAgICBpZiAocm9sZSA9PT0gYXBpX3R5cGVzXzUuVGFibGVSb2xlLlVzZXJzKSB7XG4gICAgICAgIGlmICghc2NoZW1hRGVmLnVzZXJFbWFpbFByb3BlcnR5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyB3aXRoIHJvbGUgJHthcGlfdHlwZXNfNS5UYWJsZVJvbGUuVXNlcnN9IG11c3Qgc2V0IGEgdXNlckVtYWlsUHJvcGVydHlgKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoIXNjaGVtYURlZi51c2VySWRQcm9wZXJ0eSkge1xuICAgICAgICAgICAgdGhyb3cgbmV3IEVycm9yKGBTeW5jIHRhYmxlIHNjaGVtYXMgd2l0aCByb2xlICR7YXBpX3R5cGVzXzUuVGFibGVSb2xlLlVzZXJzfSBtdXN0IHNldCBhIHVzZXJJZFByb3BlcnR5YCk7XG4gICAgICAgIH1cbiAgICB9XG4gICAgaWYgKHJvbGUgPT09IGFwaV90eXBlc181LlRhYmxlUm9sZS5Hcm91cE1lbWJlcnMpIHtcbiAgICAgICAgaWYgKCFzY2hlbWFEZWYuZ3JvdXBJZFByb3BlcnR5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyB3aXRoIHJvbGUgJHthcGlfdHlwZXNfNS5UYWJsZVJvbGUuR3JvdXBNZW1iZXJzfSBtdXN0IHNldCBhIGdyb3VwSWRQcm9wZXJ0eWApO1xuICAgICAgICB9XG4gICAgICAgIGlmICghc2NoZW1hRGVmLnVzZXJJZFByb3BlcnR5ICYmICFzY2hlbWFEZWYubWVtYmVyR3JvdXBJZFByb3BlcnR5KSB7XG4gICAgICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyB3aXRoIHJvbGUgJHthcGlfdHlwZXNfNS5UYWJsZVJvbGUuR3JvdXBNZW1iZXJzfSBtdXN0IHNldCBhIHVzZXJJZFByb3BlcnR5IG9yIG1lbWJlckdyb3VwSWRQcm9wZXJ0eWApO1xuICAgICAgICB9XG4gICAgfVxuICAgIGNvbnN0IGdldFNjaGVtYSA9IHdyYXBHZXRTY2hlbWEod3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0U2NoZW1hRGVmKSk7XG4gICAgY29uc3Qgc2NoZW1hID0gKDAsIHNjaGVtYV8zLm1ha2VPYmplY3RTY2hlbWEpKHNjaGVtYURlZik7XG4gICAgbGV0IG5hbWVkUHJvcGVydHlPcHRpb25zID0gbW92ZUpzUHJvcGVydHlPcHRpb25zRnVuY3Rpb25zVG9Gb3JtdWxhcyh7XG4gICAgICAgIGlucHV0U2NoZW1hLFxuICAgICAgICBzY2hlbWEsXG4gICAgICAgIGlkZW50aXR5TmFtZSxcbiAgICB9KTtcbiAgICBpZiAoZHluYW1pY09wdGlvbnMucHJvcGVydHlPcHRpb25zKSB7XG4gICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zICE9PSBudWxsICYmIG5hbWVkUHJvcGVydHlPcHRpb25zICE9PSB2b2lkIDAgPyBuYW1lZFByb3BlcnR5T3B0aW9ucyA6IChuYW1lZFByb3BlcnR5T3B0aW9ucyA9IHt9KTtcbiAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnNbYXBpX3R5cGVzXzIuT3B0aW9uc1R5cGUuRHluYW1pY10gPSBtYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSh7XG4gICAgICAgICAgICBleGVjdXRlOiBkeW5hbWljT3B0aW9ucy5wcm9wZXJ0eU9wdGlvbnMsXG4gICAgICAgICAgICBzY2hlbWE6ICgwLCBzY2hlbWFfMy5tYWtlT2JqZWN0U2NoZW1hKSh7XG4gICAgICAgICAgICAgICAgLy8gQSBkeW5hbWljIGF1dG9jb21wbGV0ZSBmb3JtdWxhIGNhbiByZXR1cm4gZGlmZmVyZW50IHJlc3VsdCB0eXBlcyBkZXBlbmRpbmdcbiAgICAgICAgICAgICAgICAvLyBvbiB3aGljaCBwcm9wZXJ0eSBpcyBiZWluZyBhdXRvY29tcGxldGVkLCBzbyB0aGVyZSdzIG5vIGFjY3VyYXRlIHNjaGVtYVxuICAgICAgICAgICAgICAgIC8vIHR5cGUgdG8gc2V0IG9uIHRoZSBmb3JtdWxhLiBXZSBqdXN0IHVzZSBhbiBlbXB0eSBvYmplY3Qgc2NoZW1hLCBidXQgaXQgY291bGRcbiAgICAgICAgICAgICAgICAvLyBiZSBhbnl0aGluZy5cbiAgICAgICAgICAgICAgICBwcm9wZXJ0aWVzOiB7fSxcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgbmFtZTogYCR7aWRlbnRpdHlOYW1lfS5EeW5hbWljUHJvcGVydHlPcHRpb25zYCxcbiAgICAgICAgfSk7XG4gICAgfVxuICAgIGNvbnN0IG5vcm1hbGl6ZWRTY2hlbWEgPSAoMCwgc2NoZW1hXzUubm9ybWFsaXplU2NoZW1hKShzY2hlbWEpO1xuICAgIGNvbnN0IGZvcm11bGFTY2hlbWEgPSBnZXRTY2hlbWFcbiAgICAgICAgPyB1bmRlZmluZWRcbiAgICAgICAgOiB7IHR5cGU6IHNjaGVtYV8yLlZhbHVlVHlwZS5BcnJheSwgaXRlbXM6IG5vcm1hbGl6ZWRTY2hlbWEgfTtcbiAgICBjb25zdCB7IGlkZW50aXR5LCBpZCwgcHJpbWFyeSB9ID0gKDAsIG1pZ3JhdGlvbl8xLm9iamVjdFNjaGVtYUhlbHBlcikoc2NoZW1hKTtcbiAgICBpZiAoIShwcmltYXJ5ICYmIGlkKSkge1xuICAgICAgICB0aHJvdyBuZXcgRXJyb3IoYFN5bmMgdGFibGUgc2NoZW1hcyBzaG91bGQgaGF2ZSBkZWZpbmVkIHByb3BlcnRpZXMgZm9yIGlkUHJvcGVydHkgYW5kIGRpc3BsYXlQcm9wZXJ0eWApO1xuICAgIH1cbiAgICBpZiAoIWlkZW50aXR5KSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihgVW5rbm93biBlcnJvciBjcmVhdGluZyBzeW5jIHRhYmxlIGlkZW50aXR5YCk7XG4gICAgfVxuICAgIGlmIChuYW1lLmluY2x1ZGVzKCcgJykpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdTeW5jIHRhYmxlIG5hbWUgc2hvdWxkIG5vdCBpbmNsdWRlIHNwYWNlcycpO1xuICAgIH1cbiAgICBjb25zdCByZXNwb25zZUhhbmRsZXIgPSAoMCwgaGFuZGxlcl90ZW1wbGF0ZXNfMS5nZW5lcmF0ZU9iamVjdFJlc3BvbnNlSGFuZGxlcikoeyBzY2hlbWE6IGZvcm11bGFTY2hlbWEgfSk7XG4gICAgY29uc3QgZXhlY3V0ZSA9IGFzeW5jIGZ1bmN0aW9uIGV4ZWMocGFyYW1zLCBjb250ZXh0KSB7XG4gICAgICAgIGNvbnN0IHN5bmNSZXN1bHQgPSAoYXdhaXQgd3JhcHBlZEV4ZWN1dGUocGFyYW1zLCBjb250ZXh0KSkgfHwge307XG4gICAgICAgIGNvbnN0IGFwcGxpZWRTY2hlbWEgPSBjb250ZXh0LnN5bmMuc2NoZW1hO1xuICAgICAgICBjb25zdCByZXN1bHQgPSByZXNwb25zZUhhbmRsZXIoeyBib2R5OiBzeW5jUmVzdWx0LnJlc3VsdCB8fCBbXSwgc3RhdHVzOiAyMDAsIGhlYWRlcnM6IHt9IH0sIGFwcGxpZWRTY2hlbWEpO1xuICAgICAgICBjb25zdCB7IGNvbnRpbnVhdGlvbiwgY29tcGxldGlvbiwgZGVsZXRlZEl0ZW1JZHMsIGRlbGV0aW9uUHJlZGljYXRlIH0gPSBzeW5jUmVzdWx0O1xuICAgICAgICBjb25zdCByZXR1cm5WYWx1ZSA9IHtcbiAgICAgICAgICAgIHJlc3VsdCxcbiAgICAgICAgfTtcbiAgICAgICAgaWYgKGNvbnRpbnVhdGlvbikge1xuICAgICAgICAgICAgcmV0dXJuVmFsdWUuY29udGludWF0aW9uID0gY29udGludWF0aW9uO1xuICAgICAgICB9XG4gICAgICAgIGlmIChjb21wbGV0aW9uKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5jb21wbGV0aW9uID0gY29tcGxldGlvbjtcbiAgICAgICAgfVxuICAgICAgICBpZiAoZGVsZXRlZEl0ZW1JZHMpIHtcbiAgICAgICAgICAgIHJldHVyblZhbHVlLmRlbGV0ZWRJdGVtSWRzID0gZGVsZXRlZEl0ZW1JZHM7XG4gICAgICAgIH1cbiAgICAgICAgaWYgKGRlbGV0aW9uUHJlZGljYXRlKSB7XG4gICAgICAgICAgICByZXR1cm5WYWx1ZS5kZWxldGlvblByZWRpY2F0ZSA9IGRlbGV0aW9uUHJlZGljYXRlO1xuICAgICAgICB9XG4gICAgICAgIHJldHVybiByZXR1cm5WYWx1ZTtcbiAgICB9O1xuICAgIGNvbnN0IGV4ZWN1dGVVcGRhdGUgPSB3cmFwcGVkRXhlY3V0ZVVwZGF0ZVxuICAgICAgICA/IGFzeW5jIGZ1bmN0aW9uIGV4ZWNVcGRhdGUocGFyYW1zLCB1cGRhdGVzLCBjb250ZXh0KSB7XG4gICAgICAgICAgICBjb25zdCB7IHJlc3VsdCB9ID0gKGF3YWl0IHdyYXBwZWRFeGVjdXRlVXBkYXRlKHBhcmFtcywgdXBkYXRlcywgY29udGV4dCkpIHx8IHt9O1xuICAgICAgICAgICAgY29uc3QgYXBwbGllZFNjaGVtYSA9IGNvbnRleHQuc3luYy5zY2hlbWE7XG4gICAgICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgICAgIHJlc3VsdDogcmVzcG9uc2VIYW5kbGVyKHsgYm9keTogcmVzdWx0IHx8IFtdLCBzdGF0dXM6IDIwMCwgaGVhZGVyczoge30gfSwgYXBwbGllZFNjaGVtYSksXG4gICAgICAgICAgICB9O1xuICAgICAgICB9XG4gICAgICAgIDogdW5kZWZpbmVkO1xuICAgIHJldHVybiB7XG4gICAgICAgIG5hbWUsXG4gICAgICAgIGRlc2NyaXB0aW9uLFxuICAgICAgICBzY2hlbWE6IG5vcm1hbGl6ZWRTY2hlbWEsXG4gICAgICAgIGlkZW50aXR5TmFtZSxcbiAgICAgICAgZ2V0dGVyOiB7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY2FjaGVUdGxTZWNzOiAwLFxuICAgICAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgICAgIGV4ZWN1dGVVcGRhdGU6IGV4ZWN1dGVVcGRhdGUsXG4gICAgICAgICAgICBzY2hlbWE6IGZvcm11bGFTY2hlbWEsXG4gICAgICAgICAgICBpc1N5bmNGb3JtdWxhOiB0cnVlLFxuICAgICAgICAgICAgc3VwcG9ydHNVcGRhdGVzOiBCb29sZWFuKGV4ZWN1dGVVcGRhdGUpLFxuICAgICAgICAgICAgc3VwcG9ydHNHZXRQZXJtaXNzaW9uczogQm9vbGVhbihleGVjdXRlR2V0UGVybWlzc2lvbnMpLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBkZWZpbml0aW9uLmNvbm5lY3Rpb25SZXF1aXJlbWVudCB8fCBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgICAgICByZXN1bHRUeXBlOiBhcGlfdHlwZXNfNi5UeXBlLm9iamVjdCxcbiAgICAgICAgICAgIGV4ZWN1dGVHZXRQZXJtaXNzaW9uczogZXhlY3V0ZUdldFBlcm1pc3Npb25zLFxuICAgICAgICB9LFxuICAgICAgICBnZXRTY2hlbWE6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGdldFNjaGVtYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgZW50aXR5TmFtZSxcbiAgICAgICAgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zLFxuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uczogbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKG5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICByb2xlLFxuICAgIH07XG59XG5leHBvcnRzLm1ha2VTeW5jVGFibGUgPSBtYWtlU3luY1RhYmxlO1xuLyoqIEBkZXByZWNhdGVkICovXG5mdW5jdGlvbiBtYWtlU3luY1RhYmxlTGVnYWN5KG5hbWUsIHNjaGVtYSwgZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50LCBkeW5hbWljT3B0aW9ucyA9IHt9KSB7XG4gICAgdmFyIF9hO1xuICAgIGlmICghKChfYSA9IHNjaGVtYS5pZGVudGl0eSkgPT09IG51bGwgfHwgX2EgPT09IHZvaWQgMCA/IHZvaWQgMCA6IF9hLm5hbWUpKSB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcignTGVnYWN5IHN5bmMgdGFibGVzIG11c3Qgc3BlY2lmeSBpZGVudGl0eS5uYW1lJyk7XG4gICAgfVxuICAgIGlmIChzY2hlbWEuX19wYWNrSWQpIHtcbiAgICAgICAgdGhyb3cgbmV3IEVycm9yKCdEbyBub3QgdXNlIHRoZSBfX3BhY2tJZCBmaWVsZCwgaXQgaXMgb25seSBmb3IgaW50ZXJuYWwgQ29kYSB1c2UuJyk7XG4gICAgfVxuICAgIHJldHVybiBtYWtlU3luY1RhYmxlKHtcbiAgICAgICAgbmFtZSxcbiAgICAgICAgaWRlbnRpdHlOYW1lOiBzY2hlbWEuaWRlbnRpdHkubmFtZSxcbiAgICAgICAgc2NoZW1hLFxuICAgICAgICBmb3JtdWxhLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIGR5bmFtaWNPcHRpb25zLFxuICAgIH0pO1xufVxuZXhwb3J0cy5tYWtlU3luY1RhYmxlTGVnYWN5ID0gbWFrZVN5bmNUYWJsZUxlZ2FjeTtcbi8qKlxuICogQ3JlYXRlcyBhIGR5bmFtaWMgc3luYyB0YWJsZSBkZWZpbml0aW9uLlxuICpcbiAqIEBleGFtcGxlXG4gKiBgYGBcbiAqIGNvZGEubWFrZUR5bmFtaWNTeW5jVGFibGUoe1xuICogICBuYW1lOiBcIk15U3luY1RhYmxlXCIsXG4gKiAgIGdldE5hbWU6IGFzeW5jIGZ1bmN0aW9uKGNvbnRleHQpID0+IHtcbiAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gKiAgICAgcmV0dXJuIHJlc3BvbnNlLmJvZHkubmFtZTtcbiAqICAgfSxcbiAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY3Rpb24oY29udGV4dCkgPT4ge1xuICogICAgIGNvbnN0IHJlc3BvbnNlID0gYXdhaXQgY29udGV4dC5mZXRjaGVyLmZldGNoKHttZXRob2Q6IFwiR0VUXCIsIHVybDogY29udGV4dC5zeW5jLmR5bmFtaWNVcmx9KTtcbiAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5icm93c2VyTGluaztcbiAqICAgfSxcbiAqICAgLi4uXG4gKiB9KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRHluYW1pY1N5bmNUYWJsZSh7IG5hbWUsIGRlc2NyaXB0aW9uLCBnZXROYW1lOiBnZXROYW1lRGVmLCBnZXRTY2hlbWE6IGdldFNjaGVtYURlZiwgaWRlbnRpdHlOYW1lLCBnZXREaXNwbGF5VXJsOiBnZXREaXNwbGF5VXJsRGVmLCBmb3JtdWxhLCBsaXN0RHluYW1pY1VybHM6IGxpc3REeW5hbWljVXJsc0RlZiwgc2VhcmNoRHluYW1pY1VybHM6IHNlYXJjaER5bmFtaWNVcmxzRGVmLCBlbnRpdHlOYW1lLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQsIGRlZmF1bHRBZGREeW5hbWljQ29sdW1ucywgcGxhY2Vob2xkZXJTY2hlbWE6IHBsYWNlaG9sZGVyU2NoZW1hSW5wdXQsIHByb3BlcnR5T3B0aW9ucywgfSkge1xuICAgIGNvbnN0IHBsYWNlaG9sZGVyU2NoZW1hID0gcGxhY2Vob2xkZXJTY2hlbWFJbnB1dCB8fFxuICAgICAgICAvLyBkZWZhdWx0IHBsYWNlaG9sZGVyIG9ubHkgc2hvd3MgYSBjb2x1bW4gb2YgaWQsIHdoaWNoIHdpbGwgYmUgcmVwbGFjZWQgbGF0ZXIgYnkgdGhlIGR5bmFtaWMgc2NoZW1hLlxuICAgICAgICAoMCwgc2NoZW1hXzMubWFrZU9iamVjdFNjaGVtYSkoe1xuICAgICAgICAgICAgdHlwZTogc2NoZW1hXzIuVmFsdWVUeXBlLk9iamVjdCxcbiAgICAgICAgICAgIGlkUHJvcGVydHk6ICdpZCcsXG4gICAgICAgICAgICBkaXNwbGF5UHJvcGVydHk6ICdpZCcsXG4gICAgICAgICAgICBpZGVudGl0eTogeyBuYW1lOiBpZGVudGl0eU5hbWUgfSxcbiAgICAgICAgICAgIHByb3BlcnRpZXM6IHtcbiAgICAgICAgICAgICAgICBpZDogeyB0eXBlOiBzY2hlbWFfMi5WYWx1ZVR5cGUuU3RyaW5nIH0sXG4gICAgICAgICAgICB9LFxuICAgICAgICB9KTtcbiAgICBjb25zdCBnZXROYW1lID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0TmFtZURlZik7XG4gICAgY29uc3QgZ2V0U2NoZW1hID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0U2NoZW1hRGVmKTtcbiAgICBjb25zdCBnZXREaXNwbGF5VXJsID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24oZ2V0RGlzcGxheVVybERlZik7XG4gICAgY29uc3QgbGlzdER5bmFtaWNVcmxzID0gd3JhcE1ldGFkYXRhRnVuY3Rpb24obGlzdER5bmFtaWNVcmxzRGVmKTtcbiAgICBjb25zdCBzZWFyY2hEeW5hbWljVXJscyA9IHdyYXBNZXRhZGF0YUZ1bmN0aW9uKHNlYXJjaER5bmFtaWNVcmxzRGVmKTtcbiAgICBjb25zdCB0YWJsZSA9IG1ha2VTeW5jVGFibGUoe1xuICAgICAgICBuYW1lLFxuICAgICAgICBkZXNjcmlwdGlvbixcbiAgICAgICAgaWRlbnRpdHlOYW1lLFxuICAgICAgICBzY2hlbWE6IHBsYWNlaG9sZGVyU2NoZW1hLFxuICAgICAgICBmb3JtdWxhLFxuICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIGR5bmFtaWNPcHRpb25zOiB7IGdldFNjaGVtYSwgZW50aXR5TmFtZSwgZGVmYXVsdEFkZER5bmFtaWNDb2x1bW5zLCBwcm9wZXJ0eU9wdGlvbnMgfSxcbiAgICB9KTtcbiAgICByZXR1cm4ge1xuICAgICAgICAuLi50YWJsZSxcbiAgICAgICAgaXNEeW5hbWljOiB0cnVlLFxuICAgICAgICBnZXREaXNwbGF5VXJsOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShnZXREaXNwbGF5VXJsLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBsaXN0RHluYW1pY1VybHM6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKGxpc3REeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgc2VhcmNoRHluYW1pY1VybHM6IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKHNlYXJjaER5bmFtaWNVcmxzLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICBnZXROYW1lOiBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShnZXROYW1lLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgIH07XG59XG5leHBvcnRzLm1ha2VEeW5hbWljU3luY1RhYmxlID0gbWFrZUR5bmFtaWNTeW5jVGFibGU7XG4vKipcbiAqIEhlbHBlciB0byBnZW5lcmF0ZSBhIGZvcm11bGEgdGhhdCBmZXRjaGVzIGEgbGlzdCBvZiBlbnRpdGllcyBmcm9tIGEgZ2l2ZW4gVVJMIGFuZCByZXR1cm5zIHRoZW0uXG4gKlxuICogT25lIG9mIHRoZSBzaW1wbGVzdCBidXQgbW9zdCBjb21tb24gdXNlIGNhc2VzIGZvciBhIHBhY2sgZm9ybXVsYSBpcyB0byBtYWtlIGEgcmVxdWVzdCB0byBhbiBBUElcbiAqIGVuZHBvaW50IHRoYXQgcmV0dXJucyBhIGxpc3Qgb2Ygb2JqZWN0cywgYW5kIHRoZW4gcmV0dXJuIHRob3NlIG9iamVjdHMgZWl0aGVyIGFzLWlzXG4gKiBvciB3aXRoIHNsaWdodCB0cmFuc2Zvcm1hdGlvbnMuIFRoZSBjYW4gYmUgYWNjb21wbGlzaGVkIHdpdGggYW4gYGV4ZWN1dGVgIGZ1bmN0aW9uIHRoYXQgZG9lc1xuICogZXhhY3RseSB0aGF0LCBidXQgYWx0ZXJuYXRpdmVseSB5b3UgY291bGQgdXNlIGBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYWAgYW5kIGFuXG4gKiBgZXhlY3V0ZWAgaW1wbGVtZW50YXRpb24gd2lsbCBiZSBnZW5lcmF0ZWQgZm9yIHlvdS5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSh7XG4gKiAgIG5hbWU6IFwiVXNlcnNcIixcbiAqICAgZGVzY3JpcHRpb246IFwiUmV0dXJucyBhIGxpc3Qgb2YgdXNlcnMuXCJcbiAqICAgLy8gVGhpcyB3aWxsIGdlbmVyYXRlIGFuIGBleGVjdXRlYCBmdW5jdGlvbiB0aGF0IG1ha2VzIGEgR0VUIHJlcXVlc3QgdG8gdGhlIGdpdmVuIFVSTC5cbiAqICAgcmVxdWVzdDoge1xuICogICAgIG1ldGhvZDogJ0dFVCcsXG4gKiAgICAgdXJsOiAnaHR0cHM6Ly9hcGkuZXhhbXBsZS5jb20vdXNlcnMnLFxuICogICB9LFxuICogICByZXNwb25zZToge1xuICogICAgIC8vIFN1cHBvc2UgdGhlIHJlc3BvbnNlIGJvZHkgaGFzIHRoZSBmb3JtIGB7dXNlcnM6IFt7IC4uLnVzZXIxIH0sIHsgLi4udXNlcjIgfV19YC5cbiAqICAgICAvLyBUaGlzIFwicHJvamVjdGlvblwiIGtleSB0ZWxscyB0aGUgYGV4ZWN1dGVgIGZ1bmN0aW9uIHRoYXQgdGhlIGxpc3Qgb2YgcmVzdWx0cyB0byByZXR1cm5cbiAqICAgICAvLyBjYW4gYmUgZm91bmQgaW4gdGhlIG9iamVjdCBwcm9wZXJ0eSBgdXNlcnNgLiBJZiBvbWl0dGVkLCB0aGUgcmVzcG9uc2UgYm9keSBpdHNlbGZcbiAqICAgICAvLyBzaG91bGQgYmUgdGhlIGxpc3Qgb2YgcmVzdWx0cy5cbiAqICAgICBwcm9qZWN0S2V5OiAndXNlcnMnLFxuICogICAgIHNjaGVtYTogVXNlclNjaGVtYSxcbiAqICAgfSxcbiAqIH0pO1xuICovXG5mdW5jdGlvbiBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSh7IHJlc3BvbnNlLCAuLi5kZWZpbml0aW9uIH0pIHtcbiAgICBjb25zdCB7IHJlcXVlc3QsIC4uLnJlc3QgfSA9IGRlZmluaXRpb247XG4gICAgY29uc3QgeyBwYXJhbWV0ZXJzIH0gPSByZXN0O1xuICAgIHJlc3BvbnNlLnNjaGVtYSA9IHJlc3BvbnNlLnNjaGVtYSA/ICgwLCBzY2hlbWFfNS5ub3JtYWxpemVTY2hlbWEpKHJlc3BvbnNlLnNjaGVtYSkgOiB1bmRlZmluZWQ7XG4gICAgY29uc3QgeyBvbkVycm9yIH0gPSByZXNwb25zZTtcbiAgICBjb25zdCByZXF1ZXN0SGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18yLmdlbmVyYXRlUmVxdWVzdEhhbmRsZXIpKHJlcXVlc3QsIHBhcmFtZXRlcnMpO1xuICAgIGNvbnN0IHJlc3BvbnNlSGFuZGxlciA9ICgwLCBoYW5kbGVyX3RlbXBsYXRlc18xLmdlbmVyYXRlT2JqZWN0UmVzcG9uc2VIYW5kbGVyKShyZXNwb25zZSk7XG4gICAgZnVuY3Rpb24gZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgcmV0dXJuIGNvbnRleHQuZmV0Y2hlclxuICAgICAgICAgICAgLmZldGNoKHJlcXVlc3RIYW5kbGVyKHBhcmFtcykpXG4gICAgICAgICAgICAuY2F0Y2goZXJyID0+IHtcbiAgICAgICAgICAgIGlmIChvbkVycm9yKSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIG9uRXJyb3IoZXJyKTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgICAgIHRocm93IGVycjtcbiAgICAgICAgfSlcbiAgICAgICAgICAgIC50aGVuKHJlc3BvbnNlSGFuZGxlcik7XG4gICAgfVxuICAgIHJldHVybiBPYmplY3QuYXNzaWduKHt9LCByZXN0LCB7XG4gICAgICAgIGV4ZWN1dGUsXG4gICAgICAgIHJlc3VsdFR5cGU6IGFwaV90eXBlc182LlR5cGUub2JqZWN0LFxuICAgICAgICBzY2hlbWE6IHJlc3BvbnNlLnNjaGVtYSxcbiAgICB9KTtcbn1cbmV4cG9ydHMubWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGEgPSBtYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYTtcbi8vIFRPRE8oam9uYXRoYW4vZWtvbGVkYSk6IEZsZXNoIG91dCBhIGd1aWRlIGZvciBlbXB0eSBmb3JtdWxhcyBpZiB0aGlzIGlzIHNvbWV0aGluZyB3ZSBjYXJlIHRvIHN1cHBvcnQuXG4vLyBXZSBwcm9iYWJseSBhbHNvIG5lZWQgdGhlIGJ1aWxkZXIncyBhZGRGb3JtdWxhKCkgbWV0aG9kIHRvIHN1cHBvcnQgZW1wdHkgZm9ybXVsYSBkZWZzIGlmIGl0IGRvZXNuJ3QgYWxyZWFkeS5cbi8qKlxuICogQ3JlYXRlcyB0aGUgZGVmaW5pdGlvbiBvZiBhbiBcImVtcHR5XCIgZm9ybXVsYSwgdGhhdCBpcywgYSBmb3JtdWxhIHRoYXQgdXNlcyBhIHtAbGluayBSZXF1ZXN0SGFuZGxlclRlbXBsYXRlfVxuICogdG8gZGVmaW5lIGFuIGltcGxlbWVudGF0aW9uIGZvciB0aGUgZm9ybXVsYSByYXRoZXIgdGhhbiBpbXBsZW1lbnRpbmcgYW4gYWN0dWFsIGBleGVjdXRlYCBmdW5jdGlvblxuICogaW4gSmF2YVNjcmlwdC5cbiAqXG4gKiBAZXhhbXBsZVxuICogYGBgXG4gKiBjb2RhLm1ha2VFbXB0eUZvcm11bGEoe1xuICAgIG5hbWU6IFwiR2V0V2lkZ2V0XCIsXG4gICAgZGVzY3JpcHRpb246IFwiR2V0cyBhIHdpZGdldC5cIixcbiAgICByZXF1ZXN0OiB7XG4gICAgICB1cmw6IFwiaHR0cHM6Ly9leGFtcGxlLmNvbS93aWRnZXRzL3tpZH1cIixcbiAgICAgIG1ldGhvZDogXCJHRVRcIixcbiAgICB9LFxuICAgIHBhcmFtZXRlcnM6IFtcbiAgICAgIGNvZGEubWFrZVBhcmFtZXRlcih7dHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlciwgbmFtZTogXCJpZFwiLCBkZXNjcmlwdGlvbjogXCJUaGUgSUQgb2YgdGhlIHdpZGdldCB0byBnZXQuXCJ9KSxcbiAgICBdLFxuICB9KSxcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBtYWtlRW1wdHlGb3JtdWxhKGRlZmluaXRpb24pIHtcbiAgICBjb25zdCB7IHJlcXVlc3QsIC4uLnJlc3QgfSA9IGRlZmluaXRpb247XG4gICAgY29uc3QgeyBwYXJhbWV0ZXJzIH0gPSByZXN0O1xuICAgIGNvbnN0IHJlcXVlc3RIYW5kbGVyID0gKDAsIGhhbmRsZXJfdGVtcGxhdGVzXzIuZ2VuZXJhdGVSZXF1ZXN0SGFuZGxlcikocmVxdWVzdCwgcGFyYW1ldGVycyk7XG4gICAgZnVuY3Rpb24gZXhlY3V0ZShwYXJhbXMsIGNvbnRleHQpIHtcbiAgICAgICAgcmV0dXJuIGNvbnRleHQuZmV0Y2hlci5mZXRjaChyZXF1ZXN0SGFuZGxlcihwYXJhbXMpKS50aGVuKCgpID0+ICcnKTtcbiAgICB9XG4gICAgcmV0dXJuIE9iamVjdC5hc3NpZ24oe30sIHJlc3QsIHtcbiAgICAgICAgZXhlY3V0ZSxcbiAgICAgICAgcmVzdWx0VHlwZTogYXBpX3R5cGVzXzYuVHlwZS5zdHJpbmcsXG4gICAgfSk7XG59XG5leHBvcnRzLm1ha2VFbXB0eUZvcm11bGEgPSBtYWtlRW1wdHlGb3JtdWxhO1xuZnVuY3Rpb24gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKG5hbWVkUHJvcGVydHlPcHRpb25zLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICBpZiAoIW5hbWVkUHJvcGVydHlPcHRpb25zKSB7XG4gICAgICAgIHJldHVybiBuYW1lZFByb3BlcnR5T3B0aW9ucztcbiAgICB9XG4gICAgY29uc3QgcmVzdWx0ID0ge307XG4gICAgZm9yIChjb25zdCBuYW1lIG9mIE9iamVjdC5rZXlzKG5hbWVkUHJvcGVydHlPcHRpb25zKSkge1xuICAgICAgICByZXN1bHRbbmFtZV0gPSBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShuYW1lZFByb3BlcnR5T3B0aW9uc1tuYW1lXSwgY29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICB9XG4gICAgcmV0dXJuIHJlc3VsdDtcbn1cbmV4cG9ydHMubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zO1xuZnVuY3Rpb24gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEoZm9ybXVsYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgdmFyIF9hO1xuICAgIGlmIChmb3JtdWxhICYmIGNvbm5lY3Rpb25SZXF1aXJlbWVudCkge1xuICAgICAgICByZXR1cm4ge1xuICAgICAgICAgICAgLi4uZm9ybXVsYSxcbiAgICAgICAgICAgIHBhcmFtZXRlcnM6IGZvcm11bGEucGFyYW1ldGVycy5tYXAoKHBhcmFtKSA9PiB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4ucGFyYW0sXG4gICAgICAgICAgICAgICAgICAgIGF1dG9jb21wbGV0ZTogcGFyYW0uYXV0b2NvbXBsZXRlXG4gICAgICAgICAgICAgICAgICAgICAgICA/IG1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhKHBhcmFtLmF1dG9jb21wbGV0ZSwgY29ubmVjdGlvblJlcXVpcmVtZW50KVxuICAgICAgICAgICAgICAgICAgICAgICAgOiB1bmRlZmluZWQsXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH0pLFxuICAgICAgICAgICAgdmFyYXJnUGFyYW1ldGVyczogKF9hID0gZm9ybXVsYS52YXJhcmdQYXJhbWV0ZXJzKSA9PT0gbnVsbCB8fCBfYSA9PT0gdm9pZCAwID8gdm9pZCAwIDogX2EubWFwKChwYXJhbSkgPT4ge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnBhcmFtLFxuICAgICAgICAgICAgICAgICAgICBhdXRvY29tcGxldGU6IHBhcmFtLmF1dG9jb21wbGV0ZVxuICAgICAgICAgICAgICAgICAgICAgICAgPyBtYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYShwYXJhbS5hdXRvY29tcGxldGUsIGNvbm5lY3Rpb25SZXF1aXJlbWVudClcbiAgICAgICAgICAgICAgICAgICAgICAgIDogdW5kZWZpbmVkLFxuICAgICAgICAgICAgICAgIH07XG4gICAgICAgICAgICB9KSxcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgfTtcbiAgICB9XG4gICAgcmV0dXJuIGZvcm11bGE7XG59XG5leHBvcnRzLm1heWJlUmV3cml0ZUNvbm5lY3Rpb25Gb3JGb3JtdWxhID0gbWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGE7XG4vLyBUaGlzIGhlbHBlciBtZXRob2QgZmluZHMgYW55IGlubGluZSBvcHRpb25zIGZ1bmN0aW9ucyBpbiBhIHN0YXRpYyBzeW5jIHRhYmxlIHNjaGVtYS5cbi8vIFRoZXNlIGZ1bmN0aW9ucyB3aWxsIG5lZWQgdG8gYmUgZXh0cmFjdGVkIGludG8gdGhlIFwibmFtZWRQcm9wZXJ0eU9wdGlvbnNcIiBwcm9wZXJ0eSBvbiB0aGUgc3luY1xuLy8gdGFibGUgYW5kIHJlcGxhY2VkIHdpdGggc3RyaW5ncy5cbi8vXG4vLyBOb3QgdGhhdCB3ZSB3b24ndCBkZXRlY3Qgb3B0aW9ucyBmdW5jdGlvbnMgd2l0aGluIG5lc3RlZCBvYmplY3Qgc2NoZW1hcywgYnV0IHRoYXQncyBub3QgbmVjZXNzYXJ5XG4vLyBoZXJlOiB0aGUgb25seSB0eXBlcyB5b3UgY2FuIG9wdGlvbnMgaW4gYSAyLXdheSBzY2hlbWEgYXJlIHRoZSB0b3AtbGV2ZWwgb25lcy5cbmZ1bmN0aW9uIGxpc3RQcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMoc2NoZW1hKSB7XG4gICAgY29uc3QgcmVzdWx0ID0gW107XG4gICAgZm9yIChjb25zdCBwcm9wZXJ0eU5hbWUgb2YgT2JqZWN0LmtleXMoc2NoZW1hLnByb3BlcnRpZXMpKSB7XG4gICAgICAgIGNvbnN0IHByb3BlcnR5U2NoZW1hID0gKDAsIHNjaGVtYV80Lm1heWJlVW53cmFwQXJyYXlTY2hlbWEpKHNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0pO1xuICAgICAgICBpZiAoIXByb3BlcnR5U2NoZW1hIHx8ICEoJ29wdGlvbnMnIGluIHByb3BlcnR5U2NoZW1hKSkge1xuICAgICAgICAgICAgY29udGludWU7XG4gICAgICAgIH1cbiAgICAgICAgY29uc3QgeyBvcHRpb25zIH0gPSBwcm9wZXJ0eVNjaGVtYTtcbiAgICAgICAgaWYgKCFvcHRpb25zKSB7XG4gICAgICAgICAgICBjb250aW51ZTtcbiAgICAgICAgfVxuICAgICAgICBpZiAodHlwZW9mIG9wdGlvbnMgIT09ICdmdW5jdGlvbicpIHtcbiAgICAgICAgICAgIGNvbnRpbnVlO1xuICAgICAgICB9XG4gICAgICAgIHJlc3VsdC5wdXNoKHByb3BlcnR5TmFtZSk7XG4gICAgfVxuICAgIHJldHVybiByZXN1bHQ7XG59XG4vLyBUT0RPKGR3ZWl0em1hbik6IFVzZSBmaXhlZElkIGZvciB0aGUgYXV0b2NvbXBsZXRlIG5hbWUgd2hlbiBhdmFpbGFibGUgdG8gc3VwcG9ydCBwcm9wZXJ0eSByZW5hbWVzLlxuLy8gRmluZHMgYW55IGlubGluZSBvcHRpb25zIGZ1bmN0aW9ucyB3aXRoaW4gdGhlIGlucHV0U2NoZW1hIGFuZCByZXBsYWNlcyB0aGVtXG4vLyB3aXRoIHN0cmluZ3MgcmVmZXJlbmNlcyBpbnRvIHRoZSByZXR1cm5lZCBuYW1lZFByb3BlcnR5T3B0aW9ucy5cbmZ1bmN0aW9uIG1vdmVKc1Byb3BlcnR5T3B0aW9uc0Z1bmN0aW9uc1RvRm9ybXVsYXMoeyBpbnB1dFNjaGVtYSwgLy8gRE8gTk9UIE1VVEFURSBpbnB1dFNjaGVtYSFcbnNjaGVtYSwgaWRlbnRpdHlOYW1lLCB9KSB7XG4gICAgLy8gQ29udmVydGluZyBKUyBmdW5jdGlvbnMgdG8gc3RyaW5ncyBoYXBwZW5zIG9uIGlucHV0U2NoZW1hIGluc3RlYWQgb2YgdGhlIGRlZXAgY29waWVkIHZlcnNpb24gYmVjYXVzZSB0aGVcbiAgICAvLyBkZWVwIGNvcHkgd2lsbCBoYXZlIGFscmVhZHkgdGhyb3duIGF3YXkgYW55IEpTIGZ1bmN0aW9ucy5cbiAgICBjb25zdCBuYW1lZFByb3BlcnR5T3B0aW9ucyA9IHt9O1xuICAgIGNvbnN0IHByb3BlcnRpZXNXaXRoT3B0aW9uc0Z1bmN0aW9ucyA9IGxpc3RQcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMoaW5wdXRTY2hlbWEpO1xuICAgIGlmICghcHJvcGVydGllc1dpdGhPcHRpb25zRnVuY3Rpb25zLmxlbmd0aCkge1xuICAgICAgICByZXR1cm4gdW5kZWZpbmVkO1xuICAgIH1cbiAgICBmb3IgKGNvbnN0IHByb3BlcnR5TmFtZSBvZiBwcm9wZXJ0aWVzV2l0aE9wdGlvbnNGdW5jdGlvbnMpIHtcbiAgICAgICAgY29uc3QgaW5wdXRTY2hlbWFXaXRob3V0QXJyYXkgPSAoMCwgc2NoZW1hXzQubWF5YmVVbndyYXBBcnJheVNjaGVtYSkoaW5wdXRTY2hlbWEucHJvcGVydGllc1twcm9wZXJ0eU5hbWVdKTtcbiAgICAgICAgY29uc3Qgb3V0cHV0U2NoZW1hID0gKDAsIHNjaGVtYV80Lm1heWJlVW53cmFwQXJyYXlTY2hlbWEpKHNjaGVtYS5wcm9wZXJ0aWVzW3Byb3BlcnR5TmFtZV0pO1xuICAgICAgICAoMCwgZW5zdXJlXzEuYXNzZXJ0Q29uZGl0aW9uKSgoMCwgc2NoZW1hXzcudW53cmFwcGVkU2NoZW1hU3VwcG9ydHNPcHRpb25zKShpbnB1dFNjaGVtYVdpdGhvdXRBcnJheSksIGBQcm9wZXJ0eSBcIiR7cHJvcGVydHlOYW1lfVwiIG11c3QgaGF2ZSBjb2RhVHlwZSBvZiBWYWx1ZUhpbnRUeXBlLlNlbGVjdExpc3Qgb3IgVmFsdWVIaW50VHlwZS5SZWZlcmVuY2UgdG8gY29uZmlndXJlIHByb3BlcnR5IG9wdGlvbnNgKTtcbiAgICAgICAgKDAsIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbikoKDAsIHNjaGVtYV83LnVud3JhcHBlZFNjaGVtYVN1cHBvcnRzT3B0aW9ucykob3V0cHV0U2NoZW1hKSwgYFByb3BlcnR5IFwiJHtwcm9wZXJ0eU5hbWV9XCIgbG9zdCBjb2RhVHlwZSBvbiBkZWVwIGNvcHk/Li4uYCk7XG4gICAgICAgIG91dHB1dFNjaGVtYS5vcHRpb25zID0gcHJvcGVydHlOYW1lO1xuICAgICAgICBuYW1lZFByb3BlcnR5T3B0aW9uc1twcm9wZXJ0eU5hbWVdID0gbWFrZVByb3BlcnR5T3B0aW9uc0Zvcm11bGEoe1xuICAgICAgICAgICAgZXhlY3V0ZTogaW5wdXRTY2hlbWFXaXRob3V0QXJyYXkub3B0aW9ucyxcbiAgICAgICAgICAgIHNjaGVtYTogc2NoZW1hLnByb3BlcnRpZXNbcHJvcGVydHlOYW1lXSxcbiAgICAgICAgICAgIG5hbWU6IGAke2lkZW50aXR5TmFtZX0uJHtwcm9wZXJ0eU5hbWV9Lk9wdGlvbnNgLFxuICAgICAgICB9KTtcbiAgICB9XG4gICAgcmV0dXJuIG5hbWVkUHJvcGVydHlPcHRpb25zO1xufVxuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5QYWNrRGVmaW5pdGlvbkJ1aWxkZXIgPSBleHBvcnRzLm5ld1BhY2sgPSB2b2lkIDA7XG5jb25zdCB0eXBlc18xID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5jb25zdCBhcGlfdHlwZXNfMSA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbmNvbnN0IGFwaV8xID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzIgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfMyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IGFwaV80ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuY29uc3QgYXBpXzUgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5jb25zdCBhcGlfNiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbmNvbnN0IG1pZ3JhdGlvbl8xID0gcmVxdWlyZShcIi4vaGVscGVycy9taWdyYXRpb25cIik7XG5jb25zdCBhcGlfNyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbi8qKlxuICogQ3JlYXRlcyBhIG5ldyBza2VsZXRvbiBwYWNrIGRlZmluaXRpb24gdGhhdCBjYW4gYmUgYWRkZWQgdG8uXG4gKlxuICogQGV4YW1wbGVcbiAqIGBgYFxuICogZXhwb3J0IGNvbnN0IHBhY2sgPSBuZXdQYWNrKCk7XG4gKiBwYWNrLmFkZEZvcm11bGEoe3Jlc3VsdFR5cGU6IFZhbHVlVHlwZS5TdHJpbmcsIG5hbWU6ICdNeUZvcm11bGEnLCAuLi59KTtcbiAqIHBhY2suYWRkU3luY1RhYmxlKCdNeVRhYmxlJywgLi4uKTtcbiAqIHBhY2suc2V0VXNlckF1dGhlbnRpY2F0aW9uKHt0eXBlOiBBdXRoZW50aWNhdGlvblR5cGUuSGVhZGVyQmVhcmVyVG9rZW59KTtcbiAqIGBgYFxuICovXG5mdW5jdGlvbiBuZXdQYWNrKGRlZmluaXRpb24pIHtcbiAgICByZXR1cm4gbmV3IFBhY2tEZWZpbml0aW9uQnVpbGRlcihkZWZpbml0aW9uKTtcbn1cbmV4cG9ydHMubmV3UGFjayA9IG5ld1BhY2s7XG4vKipcbiAqIEEgY2xhc3MgdGhhdCBhc3Npc3RzIGluIGNvbnN0cnVjdGluZyBhIHBhY2sgZGVmaW5pdGlvbi4gVXNlIHtAbGluayBuZXdQYWNrfSB0byBjcmVhdGUgb25lLlxuICovXG5jbGFzcyBQYWNrRGVmaW5pdGlvbkJ1aWxkZXIge1xuICAgIC8qKlxuICAgICAqIENvbnN0cnVjdHMgYSB7QGxpbmsgUGFja0RlZmluaXRpb25CdWlsZGVyfS4gSG93ZXZlciwgYGNvZGEubmV3UGFjaygpYCBzaG91bGQgYmUgdXNlZCBpbnN0ZWFkXG4gICAgICogcmF0aGVyIHRoYW4gY29uc3RydWN0aW5nIGEgYnVpbGRlciBkaXJlY3RseS5cbiAgICAgKi9cbiAgICBjb25zdHJ1Y3RvcihkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IHsgZm9ybXVsYXMsIGZvcm1hdHMsIHN5bmNUYWJsZXMsIG5ldHdvcmtEb21haW5zLCBkZWZhdWx0QXV0aGVudGljYXRpb24sIHN5c3RlbUNvbm5lY3Rpb25BdXRoZW50aWNhdGlvbiwgdmVyc2lvbiwgZm9ybXVsYU5hbWVzcGFjZSwgfSA9IGRlZmluaXRpb24gfHwge307XG4gICAgICAgIHRoaXMuZm9ybXVsYXMgPSBmb3JtdWxhcyB8fCBbXTtcbiAgICAgICAgdGhpcy5mb3JtYXRzID0gZm9ybWF0cyB8fCBbXTtcbiAgICAgICAgdGhpcy5zeW5jVGFibGVzID0gc3luY1RhYmxlcyB8fCBbXTtcbiAgICAgICAgdGhpcy5uZXR3b3JrRG9tYWlucyA9IG5ldHdvcmtEb21haW5zIHx8IFtdO1xuICAgICAgICB0aGlzLmRlZmF1bHRBdXRoZW50aWNhdGlvbiA9IGRlZmF1bHRBdXRoZW50aWNhdGlvbjtcbiAgICAgICAgdGhpcy5zeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb24gPSBzeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb247XG4gICAgICAgIHRoaXMudmVyc2lvbiA9IHZlcnNpb247XG4gICAgICAgIHRoaXMuZm9ybXVsYU5hbWVzcGFjZSA9IGZvcm11bGFOYW1lc3BhY2UgfHwgJ0RlcHJlY2F0ZWQnO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgZm9ybXVsYSBkZWZpbml0aW9uIHRvIHRoaXMgcGFjay5cbiAgICAgKlxuICAgICAqIEluIHRoZSB3ZWIgZWRpdG9yLCB0aGUgYC9Gb3JtdWxhYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBmb3JtdWxhLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZEZvcm11bGEoe1xuICAgICAqICAgcmVzdWx0VHlwZTogVmFsdWVUeXBlLlN0cmluZyxcbiAgICAgKiAgICBuYW1lOiAnTXlGb3JtdWxhJyxcbiAgICAgKiAgICBkZXNjcmlwdGlvbjogJ015IGRlc2NyaXB0aW9uLicsXG4gICAgICogICAgcGFyYW1ldGVyczogW1xuICAgICAqICAgICAgbWFrZVBhcmFtZXRlcih7XG4gICAgICogICAgICAgIHR5cGU6IFBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAqICAgICAgICBuYW1lOiAnbXlQYXJhbScsXG4gICAgICogICAgICAgIGRlc2NyaXB0aW9uOiAnTXkgcGFyYW0gZGVzY3JpcHRpb24uJyxcbiAgICAgKiAgICAgIH0pLFxuICAgICAqICAgIF0sXG4gICAgICogICAgZXhlY3V0ZTogYXN5bmMgKFtwYXJhbV0pID0+IHtcbiAgICAgKiAgICAgIHJldHVybiBgSGVsbG8gJHtwYXJhbX1gO1xuICAgICAqICAgIH0sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkRm9ybXVsYShkZWZpbml0aW9uKSB7XG4gICAgICAgIGNvbnN0IGZvcm11bGEgPSAoMCwgYXBpXzMubWFrZUZvcm11bGEpKHtcbiAgICAgICAgICAgIC4uLmRlZmluaXRpb24sXG4gICAgICAgICAgICBjb25uZWN0aW9uUmVxdWlyZW1lbnQ6IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQsXG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLmZvcm11bGFzLnB1c2goZm9ybXVsYSk7IC8vIFdURlxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyBhIHN5bmMgdGFibGUgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvU3luY1RhYmxlYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBzeW5jIHRhYmxlLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLmFkZFN5bmNUYWJsZSh7XG4gICAgICogICBuYW1lOiAnTXlTeW5jVGFibGUnLFxuICAgICAqICAgaWRlbnRpdHlOYW1lOiAnRW50aXR5TmFtZScsXG4gICAgICogICBzY2hlbWE6IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gICAgICogICAgIC4uLlxuICAgICAqICAgfSksXG4gICAgICogICBmb3JtdWxhOiB7XG4gICAgICogICAgIC4uLlxuICAgICAqICAgfSxcbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGRTeW5jVGFibGUoZGVmaW5pdGlvbikge1xuICAgICAgICBjb25zdCBjb25uZWN0aW9uUmVxdWlyZW1lbnRUb1VzZSA9IGRlZmluaXRpb24uY29ubmVjdGlvblJlcXVpcmVtZW50IHx8IHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQ7XG4gICAgICAgIGNvbnN0IHN5bmNUYWJsZSA9ICgwLCBhcGlfNC5tYWtlU3luY1RhYmxlKSh7XG4gICAgICAgICAgICAuLi5kZWZpbml0aW9uLFxuICAgICAgICAgICAgY29ubmVjdGlvblJlcXVpcmVtZW50OiBjb25uZWN0aW9uUmVxdWlyZW1lbnRUb1VzZSxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcy5wdXNoKHN5bmNUYWJsZSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIGEgZHluYW1pYyBzeW5jIHRhYmxlIGRlZmluaXRpb24gdG8gdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL0R5bmFtaWNTeW5jVGFibGVgIHNob3J0Y3V0IHdpbGwgaW5zZXJ0IGEgc25pcHBldCBvZiBhIHNrZWxldG9uIHN5bmMgdGFibGUuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkRHluYW1pY1N5bmNUYWJsZSh7XG4gICAgICogICBuYW1lOiBcIk15U3luY1RhYmxlXCIsXG4gICAgICogICBnZXROYW1lOiBhc3luYyBmdW5jaXRvbiAoY29udGV4dCkgPT4ge1xuICAgICAqICAgICBjb25zdCByZXNwb25zZSA9IGF3YWl0IGNvbnRleHQuZmV0Y2hlci5mZXRjaCh7bWV0aG9kOiBcIkdFVFwiLCB1cmw6IGNvbnRleHQuc3luYy5keW5hbWljVXJsfSk7XG4gICAgICogICAgIHJldHVybiByZXNwb25zZS5ib2R5Lm5hbWU7XG4gICAgICogICB9LFxuICAgICAqICAgZ2V0TmFtZTogYXN5bmMgZnVuY3Rpb24gKGNvbnRleHQpID0+IHtcbiAgICAgKiAgICAgY29uc3QgcmVzcG9uc2UgPSBhd2FpdCBjb250ZXh0LmZldGNoZXIuZmV0Y2goe21ldGhvZDogXCJHRVRcIiwgdXJsOiBjb250ZXh0LnN5bmMuZHluYW1pY1VybH0pO1xuICAgICAqICAgICByZXR1cm4gcmVzcG9uc2UuYm9keS5icm93c2VyTGluaztcbiAgICAgKiAgIH0sXG4gICAgICogICAuLi5cbiAgICAgKiB9KTtcbiAgICAgKiBgYGBcbiAgICAgKi9cbiAgICBhZGREeW5hbWljU3luY1RhYmxlKGRlZmluaXRpb24pIHtcbiAgICAgICAgY29uc3QgZHluYW1pY1N5bmNUYWJsZSA9ICgwLCBhcGlfMi5tYWtlRHluYW1pY1N5bmNUYWJsZSkoe1xuICAgICAgICAgICAgLi4uZGVmaW5pdGlvbixcbiAgICAgICAgICAgIGNvbm5lY3Rpb25SZXF1aXJlbWVudDogZGVmaW5pdGlvbi5jb25uZWN0aW9uUmVxdWlyZW1lbnQgfHwgdGhpcy5fZGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudCxcbiAgICAgICAgfSk7XG4gICAgICAgIHRoaXMuc3luY1RhYmxlcy5wdXNoKGR5bmFtaWNTeW5jVGFibGUpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogQWRkcyBhIGNvbHVtbiBmb3JtYXQgZGVmaW5pdGlvbiB0byB0aGlzIHBhY2suXG4gICAgICpcbiAgICAgKiBJbiB0aGUgd2ViIGVkaXRvciwgdGhlIGAvQ29sdW1uRm9ybWF0YCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvbiBmb3JtYXQuXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suYWRkQ29sdW1uRm9ybWF0KHtcbiAgICAgKiAgIG5hbWU6ICdNeUNvbHVtbicsXG4gICAgICogICBmb3JtdWxhTmFtZTogJ015Rm9ybXVsYScsXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgYWRkQ29sdW1uRm9ybWF0KGZvcm1hdCkge1xuICAgICAgICB0aGlzLmZvcm1hdHMucHVzaChmb3JtYXQpO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgX3dyYXBBdXRoZW50aWNhdGlvbkZ1bmN0aW9ucyhhdXRoZW50aWNhdGlvbikge1xuICAgICAgICBjb25zdCB7IGdldENvbm5lY3Rpb25OYW1lOiBnZXRDb25uZWN0aW9uTmFtZURlZiwgZ2V0Q29ubmVjdGlvblVzZXJJZDogZ2V0Q29ubmVjdGlvblVzZXJJZERlZiwgcG9zdFNldHVwOiBwb3N0U2V0dXBEZWYsIC4uLnJlc3QgfSA9IGF1dGhlbnRpY2F0aW9uO1xuICAgICAgICBjb25zdCBnZXRDb25uZWN0aW9uTmFtZSA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoZ2V0Q29ubmVjdGlvbk5hbWVEZWYpO1xuICAgICAgICBjb25zdCBnZXRDb25uZWN0aW9uVXNlcklkID0gKDAsIGFwaV83LndyYXBNZXRhZGF0YUZ1bmN0aW9uKShnZXRDb25uZWN0aW9uVXNlcklkRGVmKTtcbiAgICAgICAgY29uc3QgcG9zdFNldHVwID0gcG9zdFNldHVwRGVmID09PSBudWxsIHx8IHBvc3RTZXR1cERlZiA9PT0gdm9pZCAwID8gdm9pZCAwIDogcG9zdFNldHVwRGVmLm1hcChzdGVwID0+IHtcbiAgICAgICAgICAgIGNvbnN0IGdldE9wdGlvbnMgPSAoMCwgYXBpXzcud3JhcE1ldGFkYXRhRnVuY3Rpb24pKCgwLCBtaWdyYXRpb25fMS5zZXRFbmRwb2ludERlZkhlbHBlcikoc3RlcCkuZ2V0T3B0aW9ucyk7XG4gICAgICAgICAgICBjb25zdCBnZXRPcHRpb25zRm9ybXVsYSA9ICgwLCBhcGlfNy53cmFwTWV0YWRhdGFGdW5jdGlvbikoc3RlcC5nZXRPcHRpb25zRm9ybXVsYSk7XG4gICAgICAgICAgICByZXR1cm4geyAuLi5zdGVwLCBnZXRPcHRpb25zLCBnZXRPcHRpb25zRm9ybXVsYSB9O1xuICAgICAgICB9KTtcbiAgICAgICAgcmV0dXJuIHsgLi4ucmVzdCwgZ2V0Q29ubmVjdGlvbk5hbWUsIGdldENvbm5lY3Rpb25Vc2VySWQsIHBvc3RTZXR1cCB9O1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBTZXRzIHRoaXMgcGFjayB0byB1c2UgYXV0aGVudGljYXRpb24gZm9yIGluZGl2aWR1YWwgdXNlcnMsIHVzaW5nIHRoZVxuICAgICAqIGF1dGhlbnRpY2F0aW9uIG1ldGhvZCBpcyB0aGUgZ2l2ZW4gZGVmaW5pdGlvbi5cbiAgICAgKlxuICAgICAqIEVhY2ggdXNlciB3aWxsIG5lZWQgdG8gcmVnaXN0ZXIgYW4gYWNjb3VudCBpbiBvcmRlciB0byB1c2UgdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL1VzZXJBdXRoZW50aWNhdGlvbmAgc2hvcnRjdXQgd2lsbCBpbnNlcnQgYSBzbmlwcGV0IG9mIGEgc2tlbGV0b25cbiAgICAgKiBhdXRoZW50aWNhdGlvbiBkZWZpbml0aW9uLlxuICAgICAqXG4gICAgICogQnkgZGVmYXVsdCwgdGhpcyB3aWxsIHNldCBhIGRlZmF1bHQgY29ubmVjdGlvbiAoYWNjb3VudCkgcmVxdWlyZW1lbnQsIG1ha2luZyBhIHVzZXIgYWNjb3VudFxuICAgICAqIHJlcXVpcmVkIHRvIGludm9rZSBhbGwgZm9ybXVsYXMgaW4gdGhpcyBwYWNrIHVubGVzcyB5b3Ugc3BlY2lmeSBkaWZmZXJlbnRseSBvbiBhIHBhcnRpY3VsYXJcbiAgICAgKiBmb3JtdWxhLiBUbyBjaGFuZ2UgdGhlIGRlZmF1bHQsIHlvdSBjYW4gcGFzcyBhIGBkZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50YCBvcHRpb24gaW50b1xuICAgICAqIHRoaXMgbWV0aG9kLlxuICAgICAqXG4gICAgICogQGV4YW1wbGVcbiAgICAgKiBgYGBcbiAgICAgKiBwYWNrLnNldFVzZXJBdXRoZW50aWNhdGlvbih7XG4gICAgICogICB0eXBlOiBBdXRoZW50aWNhdGlvblR5cGUuSGVhZGVyQmVhcmVyVG9rZW4sXG4gICAgICogfSk7XG4gICAgICogYGBgXG4gICAgICovXG4gICAgc2V0VXNlckF1dGhlbnRpY2F0aW9uKGF1dGhEZWYpIHtcbiAgICAgICAgY29uc3QgeyBkZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50ID0gYXBpX3R5cGVzXzEuQ29ubmVjdGlvblJlcXVpcmVtZW50LlJlcXVpcmVkLCAuLi5hdXRoZW50aWNhdGlvbiB9ID0gYXV0aERlZjtcbiAgICAgICAgaWYgKGF1dGhlbnRpY2F0aW9uLnR5cGUgPT09IHR5cGVzXzEuQXV0aGVudGljYXRpb25UeXBlLk5vbmUgfHwgYXV0aGVudGljYXRpb24udHlwZSA9PT0gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGUuVmFyaW91cykge1xuICAgICAgICAgICAgdGhpcy5kZWZhdWx0QXV0aGVudGljYXRpb24gPSBhdXRoZW50aWNhdGlvbjtcbiAgICAgICAgfVxuICAgICAgICBlbHNlIHtcbiAgICAgICAgICAgIHRoaXMuZGVmYXVsdEF1dGhlbnRpY2F0aW9uID0gdGhpcy5fd3JhcEF1dGhlbnRpY2F0aW9uRnVuY3Rpb25zKGF1dGhlbnRpY2F0aW9uKTtcbiAgICAgICAgfVxuICAgICAgICBpZiAoYXV0aGVudGljYXRpb24udHlwZSAhPT0gdHlwZXNfMS5BdXRoZW50aWNhdGlvblR5cGUuTm9uZSkge1xuICAgICAgICAgICAgdGhpcy5fc2V0RGVmYXVsdENvbm5lY3Rpb25SZXF1aXJlbWVudChkZWZhdWx0Q29ubmVjdGlvblJlcXVpcmVtZW50KTtcbiAgICAgICAgfVxuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogU2V0cyB0aGlzIHBhY2sgdG8gdXNlIGF1dGhlbnRpY2F0aW9uIHByb3ZpZGVkIGJ5IHlvdSBhcyB0aGUgbWFrZXIgb2YgdGhpcyBwYWNrLlxuICAgICAqXG4gICAgICogWW91IHdpbGwgbmVlZCB0byByZWdpc3RlciBjcmVkZW50aWFscyB0byB1c2Ugd2l0aCB0aGlzIHBhY2suIFdoZW4gdXNlcnMgdXNlIHRoZVxuICAgICAqIHBhY2ssIHRoZWlyIHJlcXVlc3RzIHdpbGwgYmUgYXV0aGVudGljYXRlZCB3aXRoIHRob3NlIHN5c3RlbSBjcmVkZW50aWFscywgdGhleSBuZWVkXG4gICAgICogbm90IHJlZ2lzdGVyIHRoZWlyIG93biBhY2NvdW50LlxuICAgICAqXG4gICAgICogSW4gdGhlIHdlYiBlZGl0b3IsIHRoZSBgL1N5c3RlbUF1dGhlbnRpY2F0aW9uYCBzaG9ydGN1dCB3aWxsIGluc2VydCBhIHNuaXBwZXQgb2YgYSBza2VsZXRvblxuICAgICAqIGF1dGhlbnRpY2F0aW9uIGRlZmluaXRpb24uXG4gICAgICpcbiAgICAgKiBAZXhhbXBsZVxuICAgICAqIGBgYFxuICAgICAqIHBhY2suc2V0U3lzdGVtQXV0aGVudGljYXRpb24oe1xuICAgICAqICAgdHlwZTogQXV0aGVudGljYXRpb25UeXBlLkhlYWRlckJlYXJlclRva2VuLFxuICAgICAqIH0pO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIHNldFN5c3RlbUF1dGhlbnRpY2F0aW9uKHN5c3RlbUF1dGhlbnRpY2F0aW9uKSB7XG4gICAgICAgIC8vIFRPRE8ocGF0cmljayk6IFJlbW92ZSB0aGlzIGNhc3RcbiAgICAgICAgdGhpcy5zeXN0ZW1Db25uZWN0aW9uQXV0aGVudGljYXRpb24gPSB0aGlzLl93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoc3lzdGVtQXV0aGVudGljYXRpb24pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogVE9ETyhwYXRyaWNrKTogVW5oaWRlIHRoaXNcbiAgICAgKiBAaGlkZGVuXG4gICAgICovXG4gICAgYWRkQWRtaW5BdXRoZW50aWNhdGlvbihhZG1pbkF1dGgpIHtcbiAgICAgICAgaWYgKCF0aGlzLmFkbWluQXV0aGVudGljYXRpb25zKSB7XG4gICAgICAgICAgICB0aGlzLmFkbWluQXV0aGVudGljYXRpb25zID0gW107XG4gICAgICAgIH1cbiAgICAgICAgdGhpcy5hZG1pbkF1dGhlbnRpY2F0aW9ucy5wdXNoKHtcbiAgICAgICAgICAgIC4uLmFkbWluQXV0aCxcbiAgICAgICAgICAgIGF1dGhlbnRpY2F0aW9uOiB0aGlzLl93cmFwQXV0aGVudGljYXRpb25GdW5jdGlvbnMoYWRtaW5BdXRoLmF1dGhlbnRpY2F0aW9uKSxcbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbiAgICAvKipcbiAgICAgKiBBZGRzIHRoZSBkb21haW4gdGhhdCB0aGlzIHBhY2sgbWFrZXMgSFRUUCByZXF1ZXN0cyB0by5cbiAgICAgKiBGb3IgZXhhbXBsZSwgaWYgeW91ciBwYWNrIG1ha2VzIEhUVFAgcmVxdWVzdHMgdG8gXCJhcGkuZXhhbXBsZS5jb21cIixcbiAgICAgKiB1c2UgXCJleGFtcGxlLmNvbVwiIGFzIHlvdXIgbmV0d29yayBkb21haW4uXG4gICAgICpcbiAgICAgKiBJZiB5b3VyIHBhY2sgbWFrZSBIVFRQIHJlcXVlc3RzLCBpdCBtdXN0IGRlY2xhcmUgYSBuZXR3b3JrIGRvbWFpbixcbiAgICAgKiBmb3Igc2VjdXJpdHkgcHVycG9zZXMuIENvZGEgZW5mb3JjZXMgdGhhdCB5b3VyIHBhY2sgY2Fubm90IG1ha2UgcmVxdWVzdHMgdG9cbiAgICAgKiBhbnkgdW5kZWNsYXJlZCBkb21haW5zLlxuICAgICAqXG4gICAgICogWW91IGFyZSBhbGxvd2VkIG9uZSBuZXR3b3JrIGRvbWFpbiBwZXIgcGFjayBieSBkZWZhdWx0LiBJZiB5b3VyIHBhY2sgbmVlZHNcbiAgICAgKiB0byBjb25uZWN0IHRvIG11bHRpcGxlIGRvbWFpbnMsIGNvbnRhY3QgQ29kYSBTdXBwb3J0IGZvciBhcHByb3ZhbC5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5hZGROZXR3b3JrRG9tYWluKCdleGFtcGxlLmNvbScpO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIGFkZE5ldHdvcmtEb21haW4oLi4uZG9tYWluKSB7XG4gICAgICAgIHRoaXMubmV0d29ya0RvbWFpbnMucHVzaCguLi5kb21haW4pO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgLyoqXG4gICAgICogU2V0cyB0aGUgc2VtYW50aWMgdmVyc2lvbiBvZiB0aGlzIHBhY2sgdmVyc2lvbiwgZS5nLiBgJzEuMi4zJ2AuXG4gICAgICpcbiAgICAgKiBUaGlzIGlzIG9wdGlvbmFsLCBhbmQgeW91IG9ubHkgbmVlZCB0byBwcm92aWRlIGEgdmVyc2lvbiBpZiB5b3UgYXJlIG1hbnVhbGx5IGRvaW5nXG4gICAgICogc2VtYW50aWMgdmVyc2lvbmluZywgb3IgdXNpbmcgdGhlIENMSS4gSWYgdXNpbmcgdGhlIHdlYiBlZGl0b3IsIHlvdSBjYW4gb21pdCB0aGlzXG4gICAgICogYW5kIHRoZSB3ZWIgZWRpdG9yIHdpbGwgYXV0b21hdGljYWxseSBwcm92aWRlIGFuIGFwcHJvcHJpYXRlIHNlbWFudGljIHZlcnNpb25cbiAgICAgKiBlYWNoIHRpbWUgeW91IGJ1aWxkIGEgdmVyc2lvbi5cbiAgICAgKlxuICAgICAqIEBleGFtcGxlXG4gICAgICogYGBgXG4gICAgICogcGFjay5zZXRWZXJzaW9uKCcxLjIuMycpO1xuICAgICAqIGBgYFxuICAgICAqL1xuICAgIHNldFZlcnNpb24odmVyc2lvbikge1xuICAgICAgICB0aGlzLnZlcnNpb24gPSB2ZXJzaW9uO1xuICAgICAgICByZXR1cm4gdGhpcztcbiAgICB9XG4gICAgX3NldERlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQoY29ubmVjdGlvblJlcXVpcmVtZW50KSB7XG4gICAgICAgIHRoaXMuX2RlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQgPSBjb25uZWN0aW9uUmVxdWlyZW1lbnQ7XG4gICAgICAgIC8vIFJld3JpdGUgYW55IGZvcm11bGFzIG9yIHN5bmMgdGFibGVzIHRoYXQgd2VyZSBhbHJlYWR5IGRlZmluZWQsIGluIGNhc2UgdGhlIG1ha2VyIHNldHMgdGhlIGRlZmF1bHRcbiAgICAgICAgLy8gYWZ0ZXIgdGhlIGZhY3QuXG4gICAgICAgIHRoaXMuZm9ybXVsYXMgPSB0aGlzLmZvcm11bGFzLm1hcChmb3JtdWxhID0+IHtcbiAgICAgICAgICAgIHJldHVybiBmb3JtdWxhLmNvbm5lY3Rpb25SZXF1aXJlbWVudCA/IGZvcm11bGEgOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKGZvcm11bGEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCk7XG4gICAgICAgIH0pO1xuICAgICAgICB0aGlzLnN5bmNUYWJsZXMgPSB0aGlzLnN5bmNUYWJsZXMubWFwKHN5bmNUYWJsZSA9PiB7XG4gICAgICAgICAgICBpZiAoc3luY1RhYmxlLmdldHRlci5jb25uZWN0aW9uUmVxdWlyZW1lbnQpIHtcbiAgICAgICAgICAgICAgICByZXR1cm4gc3luY1RhYmxlO1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSBpZiAoKDAsIGFwaV8xLmlzRHluYW1pY1N5bmNUYWJsZSkoc3luY1RhYmxlKSkge1xuICAgICAgICAgICAgICAgIHJldHVybiB7XG4gICAgICAgICAgICAgICAgICAgIC4uLnN5bmNUYWJsZSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0dGVyOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXR0ZXIsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIC8vIFRoZXNlIDQgYXJlIG1ldGFkYXRhIGZvcm11bGFzLCBzbyB0aGV5IHVzZSBDb25uZWN0aW9uUmVxdWlyZW1lbnQuUmVxdWlyZWRcbiAgICAgICAgICAgICAgICAgICAgLy8gYnkgZGVmYXVsdCBpZiB5b3UgZG9uJ3Qgc3BlY2lmeSBhIGNvbm5lY3Rpb24gcmVxdWlyZW1lbnQgKGEgbGVnYWN5IGJlaGF2aW9yXG4gICAgICAgICAgICAgICAgICAgIC8vIHRoYXQgaXMgY29uZnVzaW5nIGFuZCBwZXJoYXBzIHVuZGVzaXJhYmxlIG5vdyB0aGF0IHdlIGhhdmUgYmV0dGVyIGJ1aWxkZXJzKS5cbiAgICAgICAgICAgICAgICAgICAgLy8gV2UgZG9uJ3Qga25vdyBpZiB0aGUgbWFrZXIgc2V0IFJlcXVpcmVkIGV4cGxpY2l0bHkgb3IgaWYgd2FzIGp1c3QgdGhlIGRlZmF1bHQsXG4gICAgICAgICAgICAgICAgICAgIC8vIHNvIHdlIGRvbid0IGtub3cgaWYgd2Ugc2hvdWxkIG92ZXJ3cml0ZSB0aGUgY29ubmVjdGlvbiByZXF1aXJlbWVudC4gRm9yIGxhY2tcbiAgICAgICAgICAgICAgICAgICAgLy8gb2YgYSBiZXR0ZXIgb3B0aW9uLCB3ZSdsbCBvdmVycmlkZSBpdCBoZXJlIHJlZ2FyZGxlc3MuIFRoaXMgZW5zdXJlIHRoYXQgdGhlc2VcbiAgICAgICAgICAgICAgICAgICAgLy8gZHluYW1pYyBzeW5jIHRhYmxlIG1ldGFkYXRhIGZvcm11bGFzIGhhdmUgdGhlIHNhbWUgY29ubmV0aW9uIHJlcXVpcmVtZW50IGFzIHRoZVxuICAgICAgICAgICAgICAgICAgICAvLyBzeW5jIHRhYmxlIGl0c2VsZiwgd2hpY2ggc2VlbXMgZGVzaXJhYmxlIGJhc2ljYWxseSAxMDAlIG9mIHRoZSB0aW1lIGFuZCBzaG91bGRcbiAgICAgICAgICAgICAgICAgICAgLy8gYWx3YXlzIHdvcmssIGJ1dCBpdCBkb2VzIGdpdmUgcmlzZSB0byBjb25mdXNpbmcgYmVoYXZpb3IgdGhhdCBjYWxsaW5nXG4gICAgICAgICAgICAgICAgICAgIC8vIHNldERlZmF1bHRDb25uZWN0aW9uUmVxdWlyZW1lbnQoKSBjYW4gd2lwZSBhd2F5IGFuIGV4cGxpY2l0IGNvbm5lY3Rpb25cbiAgICAgICAgICAgICAgICAgICAgLy8gcmVxdWlyZW1lbnQgb3ZlcnJpZGUgc2V0IG9uIG9uZSBvZiB0aGVzZSA0IG1ldGFkYXRhIGZvcm11bGFzLlxuICAgICAgICAgICAgICAgICAgICBnZXROYW1lOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXROYW1lLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBnZXREaXNwbGF5VXJsOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXREaXNwbGF5VXJsLCBjb25uZWN0aW9uUmVxdWlyZW1lbnQpLFxuICAgICAgICAgICAgICAgICAgICBnZXRTY2hlbWE6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldFNjaGVtYSwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgbGlzdER5bmFtaWNVcmxzOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5saXN0RHluYW1pY1VybHMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIHNlYXJjaER5bmFtaWNVcmxzOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5zZWFyY2hEeW5hbWljVXJscywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgbmFtZWRQcm9wZXJ0eU9wdGlvbnM6ICgwLCBhcGlfNi5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yTmFtZWRQcm9wZXJ0eU9wdGlvbnMpKHN5bmNUYWJsZS5uYW1lZFByb3BlcnR5T3B0aW9ucywgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICB9O1xuICAgICAgICAgICAgfVxuICAgICAgICAgICAgZWxzZSB7XG4gICAgICAgICAgICAgICAgcmV0dXJuIHtcbiAgICAgICAgICAgICAgICAgICAgLi4uc3luY1RhYmxlLFxuICAgICAgICAgICAgICAgICAgICBnZXR0ZXI6ICgwLCBhcGlfNS5tYXliZVJld3JpdGVDb25uZWN0aW9uRm9yRm9ybXVsYSkoc3luY1RhYmxlLmdldHRlciwgY29ubmVjdGlvblJlcXVpcmVtZW50KSxcbiAgICAgICAgICAgICAgICAgICAgZ2V0U2NoZW1hOiAoMCwgYXBpXzUubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvckZvcm11bGEpKHN5bmNUYWJsZS5nZXRTY2hlbWEsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgICAgIG5hbWVkUHJvcGVydHlPcHRpb25zOiAoMCwgYXBpXzYubWF5YmVSZXdyaXRlQ29ubmVjdGlvbkZvck5hbWVkUHJvcGVydHlPcHRpb25zKShzeW5jVGFibGUubmFtZWRQcm9wZXJ0eU9wdGlvbnMsIGNvbm5lY3Rpb25SZXF1aXJlbWVudCksXG4gICAgICAgICAgICAgICAgfTtcbiAgICAgICAgICAgIH1cbiAgICAgICAgfSk7XG4gICAgICAgIHJldHVybiB0aGlzO1xuICAgIH1cbn1cbmV4cG9ydHMuUGFja0RlZmluaXRpb25CdWlsZGVyID0gUGFja0RlZmluaXRpb25CdWlsZGVyO1xuIiwgIlwidXNlIHN0cmljdFwiO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiX19lc01vZHVsZVwiLCB7IHZhbHVlOiB0cnVlIH0pO1xuZXhwb3J0cy5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hID0gdm9pZCAwO1xuY29uc3Qgc2NoZW1hXzEgPSByZXF1aXJlKFwiLi4vc2NoZW1hXCIpO1xuLyoqXG4gKiBBIGhlbHBlciB0byBleHRyYWN0IHByb3BlcnRpZXMgZnJvbUtleXMgZnJvbSBhIHNjaGVtYSBvYmplY3QuIFRoaXMgaXMgbW9zdGx5IHVzZWZ1bFxuICogaW4gcHJvY2Vzc2luZyB0aGUgY29udGV4dC5zeW5jLnNjaGVtYSBpbiBhIHN5bmMgZm9ybXVsYSwgd2hlcmUgdGhlIHNjaGVtYSB3b3VsZCBvbmx5XG4gKiBpbmNsdWRlIGEgc3Vic2V0IG9mIHByb3BlcnRpZXMgd2hpY2ggd2VyZSBtYW51YWxseSBzZWxlY3RlZCBieSB0aGUgUGFjayB1c2VyLlxuICovXG5mdW5jdGlvbiBnZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hKHNjaGVtYSkge1xuICAgIC8vIG1ha2UgaXQgZWFzaWVyIGlmIHRoZSBjYWxsZXIgc2ltcGx5IHBhc3NlZCBpbiB0aGUgZnVsbCBzeW5jIHNjaGVtYS5cbiAgICBpZiAoc2NoZW1hLnR5cGUgPT09IHNjaGVtYV8xLlZhbHVlVHlwZS5BcnJheSkge1xuICAgICAgICBzY2hlbWEgPSBzY2hlbWEuaXRlbXM7XG4gICAgfVxuICAgIGlmIChzY2hlbWEudHlwZSAhPT0gc2NoZW1hXzEuVmFsdWVUeXBlLk9iamVjdCkge1xuICAgICAgICByZXR1cm47XG4gICAgfVxuICAgIHJldHVybiBbLi4ubmV3IFNldChPYmplY3QuZW50cmllcyhzY2hlbWEucHJvcGVydGllcykubWFwKChba2V5LCBwcm9wZXJ0eV0pID0+IHByb3BlcnR5LmZyb21LZXkgfHwga2V5KSldO1xufVxuZXhwb3J0cy5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hID0gZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYTtcbiIsICJcInVzZSBzdHJpY3RcIjtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIl9fZXNNb2R1bGVcIiwgeyB2YWx1ZTogdHJ1ZSB9KTtcbmV4cG9ydHMuU3ZnQ29uc3RhbnRzID0gdm9pZCAwO1xuLyoqIENvbnN0YW50cyBmb3Igd29ya2luZyB3aXRoIFNWRyBpbWFnZXMuICovXG4vLyBlc2xpbnQtZGlzYWJsZS1uZXh0LWxpbmUgQHR5cGVzY3JpcHQtZXNsaW50L25vLW5hbWVzcGFjZVxudmFyIFN2Z0NvbnN0YW50cztcbihmdW5jdGlvbiAoU3ZnQ29uc3RhbnRzKSB7XG4gICAgLyoqIElEIG9mIHRoZSBub2RlIGluIGEgcmV0dXJuZWQgU1ZHIGZpbGUgdGhhdCBpcyB0YXJnZXRlZCB3aGVuIERhcmsgTW9kZSBpcyBlbmFibGVkIGluIENvZGEuICovXG4gICAgU3ZnQ29uc3RhbnRzLkRhcmtNb2RlRnJhZ21lbnRJZCA9ICdEYXJrTW9kZSc7XG4gICAgLyoqIFByZWZpeCB0byB1c2UgZm9yIGJhc2UtNjQgZW5jb2RlZCBTVkdzIHJldHVybmVkIGJ5IGZvcm11bGFzLiAqL1xuICAgIFN2Z0NvbnN0YW50cy5EYXRhVXJsUHJlZml4ID0gJ2RhdGE6aW1hZ2Uvc3ZnK3htbDtiYXNlNjQsJztcbiAgICAvKiogUHJlZml4IHRvIHVzZSBmb3IgYmFzZS02NCBlbmNvZGVkIFNWR3MgKHRoYXQgc3VwcG9ydCBEYXJrIE1vZGUpIHJldHVybmVkIGJ5IGZvcm11bGFzLiAqL1xuICAgIFN2Z0NvbnN0YW50cy5EYXRhVXJsUHJlZml4V2l0aERhcmtNb2RlU3VwcG9ydCA9ICdkYXRhOmltYWdlL3N2Zyt4bWw7c3VwcG9ydHNEYXJrTW9kZT0xO2Jhc2U2NCwnO1xufSkoU3ZnQ29uc3RhbnRzIHx8IChleHBvcnRzLlN2Z0NvbnN0YW50cyA9IFN2Z0NvbnN0YW50cyA9IHt9KSk7XG4iLCAiXCJ1c2Ugc3RyaWN0XCI7XG4vKipcbiAqIFRoZSBjb3JlIGNvbXBvbmVudHMgb2YgdGhlIFBhY2sgU0RLLiBUaGVzZSBmdW5jdGlvbnMgYW5kIHR5cGVzIGFyZSB1c2VkIHRvXG4gKiBkZWZpbmUgeW91ciBQYWNrLCBpdCdzIGJ1aWxkaW5nIGJsb2NrcywgYW5kIHRoZWlyIGxvZ2ljLlxuICpcbiAqIFRoaXMgbW9kdWxlIGlzIGltcG9ydGVkIHVzaW5nIHRoZSBmb2xsb3dpbmcgY29kZTpcbiAqXG4gKiBgYGB0c1xuICogaW1wb3J0ICogYXMgY29kYSBmcm9tIFwiQGNvZGFocS9wYWNrcy1zZGtcIjtcbiAqIGBgYFxuICpcbiAqIEBtb2R1bGUgY29yZVxuICovXG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJfX2VzTW9kdWxlXCIsIHsgdmFsdWU6IHRydWUgfSk7XG5leHBvcnRzLm1ha2VPYmplY3RTY2hlbWEgPSBleHBvcnRzLm1ha2VBdHRyaWJ1dGlvbk5vZGUgPSBleHBvcnRzLmdlbmVyYXRlU2NoZW1hID0gZXhwb3J0cy5WYWx1ZVR5cGUgPSBleHBvcnRzLlZhbHVlSGludFR5cGUgPSBleHBvcnRzLlNjYWxlSWNvblNldCA9IGV4cG9ydHMuUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGUgPSBleHBvcnRzLkxpbmtEaXNwbGF5VHlwZSA9IGV4cG9ydHMuSW5kZXhpbmdTdHJhdGVneSA9IGV4cG9ydHMuSW1hZ2VPdXRsaW5lID0gZXhwb3J0cy5JbWFnZVNoYXBlU3R5bGUgPSBleHBvcnRzLkltYWdlQ29ybmVyU3R5bGUgPSBleHBvcnRzLkVtYWlsRGlzcGxheVR5cGUgPSBleHBvcnRzLkR1cmF0aW9uVW5pdCA9IGV4cG9ydHMuQ3VycmVuY3lGb3JtYXQgPSBleHBvcnRzLkF0dHJpYnV0aW9uTm9kZVR5cGUgPSBleHBvcnRzLmVuc3VyZVVucmVhY2hhYmxlID0gZXhwb3J0cy5lbnN1cmVOb25FbXB0eVN0cmluZyA9IGV4cG9ydHMuZW5zdXJlRXhpc3RzID0gZXhwb3J0cy5hc3NlcnRDb25kaXRpb24gPSBleHBvcnRzLlN2Z0NvbnN0YW50cyA9IGV4cG9ydHMuZ2V0RWZmZWN0aXZlUHJvcGVydHlLZXlzRnJvbVNjaGVtYSA9IGV4cG9ydHMud2l0aFF1ZXJ5UGFyYW1zID0gZXhwb3J0cy5qb2luVXJsID0gZXhwb3J0cy5nZXRRdWVyeVBhcmFtcyA9IGV4cG9ydHMuc2ltcGxlQXV0b2NvbXBsZXRlID0gZXhwb3J0cy5tYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhID0gZXhwb3J0cy5hdXRvY29tcGxldGVTZWFyY2hPYmplY3RzID0gZXhwb3J0cy5tYWtlUGFyYW1ldGVyID0gZXhwb3J0cy5tYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYSA9IGV4cG9ydHMubWFrZVN5bmNUYWJsZSA9IGV4cG9ydHMubWFrZUZvcm11bGEgPSBleHBvcnRzLm1ha2VFbXB0eUZvcm11bGEgPSBleHBvcnRzLm1ha2VEeW5hbWljU3luY1RhYmxlID0gZXhwb3J0cy5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYSA9IGV4cG9ydHMubWFrZU1ldGFkYXRhRm9ybXVsYSA9IGV4cG9ydHMuVXNlclZpc2libGVFcnJvciA9IGV4cG9ydHMuVHlwZSA9IGV4cG9ydHMuTWlzc2luZ1Njb3Blc0Vycm9yID0gZXhwb3J0cy5TdGF0dXNDb2RlRXJyb3IgPSBleHBvcnRzLlByZWNhbm5lZERhdGVSYW5nZSA9IGV4cG9ydHMuUGFyYW1ldGVyVHlwZSA9IGV4cG9ydHMuTmV0d29ya0Nvbm5lY3Rpb24gPSBleHBvcnRzLlVwZGF0ZU91dGNvbWUgPSBleHBvcnRzLkNvbm5lY3Rpb25SZXF1aXJlbWVudCA9IGV4cG9ydHMuT3B0aW9uc1R5cGUgPSBleHBvcnRzLlBhY2tEZWZpbml0aW9uQnVpbGRlciA9IGV4cG9ydHMubmV3UGFjayA9IGV4cG9ydHMuUG9zdFNldHVwVHlwZSA9IGV4cG9ydHMuQXV0aGVudGljYXRpb25UeXBlID0gdm9pZCAwO1xuZXhwb3J0cy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbiA9IGV4cG9ydHMuVmFsaWRGZXRjaE1ldGhvZHMgPSBleHBvcnRzLndpdGhJZGVudGl0eSA9IGV4cG9ydHMubWFrZVNjaGVtYSA9IGV4cG9ydHMubWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWEgPSB2b2lkIDA7XG52YXIgdHlwZXNfMSA9IHJlcXVpcmUoXCIuL3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQXV0aGVudGljYXRpb25UeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB0eXBlc18xLkF1dGhlbnRpY2F0aW9uVHlwZTsgfSB9KTtcbnZhciB0eXBlc18yID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQb3N0U2V0dXBUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB0eXBlc18yLlBvc3RTZXR1cFR5cGU7IH0gfSk7XG52YXIgYnVpbGRlcl8xID0gcmVxdWlyZShcIi4vYnVpbGRlclwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm5ld1BhY2tcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGJ1aWxkZXJfMS5uZXdQYWNrOyB9IH0pO1xudmFyIGJ1aWxkZXJfMiA9IHJlcXVpcmUoXCIuL2J1aWxkZXJcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQYWNrRGVmaW5pdGlvbkJ1aWxkZXJcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGJ1aWxkZXJfMi5QYWNrRGVmaW5pdGlvbkJ1aWxkZXI7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzEgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJPcHRpb25zVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzEuT3B0aW9uc1R5cGU7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzIgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJDb25uZWN0aW9uUmVxdWlyZW1lbnRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV90eXBlc18yLkNvbm5lY3Rpb25SZXF1aXJlbWVudDsgfSB9KTtcbnZhciBhcGlfMSA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlVwZGF0ZU91dGNvbWVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xLlVwZGF0ZU91dGNvbWU7IH0gfSk7XG52YXIgYXBpX3R5cGVzXzMgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJOZXR3b3JrQ29ubmVjdGlvblwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzMuTmV0d29ya0Nvbm5lY3Rpb247IH0gfSk7XG52YXIgYXBpX3R5cGVzXzQgPSByZXF1aXJlKFwiLi9hcGlfdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJQYXJhbWV0ZXJUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNC5QYXJhbWV0ZXJUeXBlOyB9IH0pO1xudmFyIGFwaV90eXBlc181ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUHJlY2FubmVkRGF0ZVJhbmdlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNS5QcmVjYW5uZWREYXRlUmFuZ2U7IH0gfSk7XG52YXIgYXBpXzIgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJTdGF0dXNDb2RlRXJyb3JcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8yLlN0YXR1c0NvZGVFcnJvcjsgfSB9KTtcbnZhciBhcGlfMyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIk1pc3NpbmdTY29wZXNFcnJvclwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzMuTWlzc2luZ1Njb3Blc0Vycm9yOyB9IH0pO1xudmFyIGFwaV90eXBlc182ID0gcmVxdWlyZShcIi4vYXBpX3R5cGVzXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpX3R5cGVzXzYuVHlwZTsgfSB9KTtcbnZhciBhcGlfNCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlVzZXJWaXNpYmxlRXJyb3JcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV80LlVzZXJWaXNpYmxlRXJyb3I7IH0gfSk7XG4vLyBGb3JtdWxhIGRlZmluaXRpb24gaGVscGVyc1xudmFyIGFwaV81ID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZU1ldGFkYXRhRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzUubWFrZU1ldGFkYXRhRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfNiA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VQcm9wZXJ0eU9wdGlvbnNGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNi5tYWtlUHJvcGVydHlPcHRpb25zRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfNyA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VEeW5hbWljU3luY1RhYmxlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfNy5tYWtlRHluYW1pY1N5bmNUYWJsZTsgfSB9KTtcbnZhciBhcGlfOCA9IHJlcXVpcmUoXCIuL2FwaVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIm1ha2VFbXB0eUZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV84Lm1ha2VFbXB0eUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzkgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlRm9ybXVsYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzkubWFrZUZvcm11bGE7IH0gfSk7XG52YXIgYXBpXzEwID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVN5bmNUYWJsZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gYXBpXzEwLm1ha2VTeW5jVGFibGU7IH0gfSk7XG52YXIgYXBpXzExID0gcmVxdWlyZShcIi4vYXBpXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVRyYW5zbGF0ZU9iamVjdEZvcm11bGFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xMS5tYWtlVHJhbnNsYXRlT2JqZWN0Rm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfMTIgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlUGFyYW1ldGVyXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTIubWFrZVBhcmFtZXRlcjsgfSB9KTtcbnZhciBhcGlfMTMgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJhdXRvY29tcGxldGVTZWFyY2hPYmplY3RzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTMuYXV0b2NvbXBsZXRlU2VhcmNoT2JqZWN0czsgfSB9KTtcbnZhciBhcGlfMTQgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlU2ltcGxlQXV0b2NvbXBsZXRlTWV0YWRhdGFGb3JtdWxhXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfMTQubWFrZVNpbXBsZUF1dG9jb21wbGV0ZU1ldGFkYXRhRm9ybXVsYTsgfSB9KTtcbnZhciBhcGlfMTUgPSByZXF1aXJlKFwiLi9hcGlcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJzaW1wbGVBdXRvY29tcGxldGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGFwaV8xNS5zaW1wbGVBdXRvY29tcGxldGU7IH0gfSk7XG4vLyBVUkwgaGVscGVycy5cbnZhciB1cmxfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvdXJsXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZ2V0UXVlcnlQYXJhbXNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHVybF8xLmdldFF1ZXJ5UGFyYW1zOyB9IH0pO1xudmFyIHVybF8yID0gcmVxdWlyZShcIi4vaGVscGVycy91cmxcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJqb2luVXJsXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiB1cmxfMi5qb2luOyB9IH0pO1xudmFyIHVybF8zID0gcmVxdWlyZShcIi4vaGVscGVycy91cmxcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJ3aXRoUXVlcnlQYXJhbXNcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHVybF8zLndpdGhRdWVyeVBhcmFtczsgfSB9KTtcbi8vIFNjaGVtYSBoZWxwZXJzLlxudmFyIHNjaGVtYV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJnZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMS5nZXRFZmZlY3RpdmVQcm9wZXJ0eUtleXNGcm9tU2NoZW1hOyB9IH0pO1xuLy8gU1ZHIGNvbnN0YW50cy5cbnZhciBzdmdfMSA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvc3ZnXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiU3ZnQ29uc3RhbnRzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzdmdfMS5TdmdDb25zdGFudHM7IH0gfSk7XG4vLyBHZW5lcmFsIFV0aWxpdGllc1xudmFyIGVuc3VyZV8xID0gcmVxdWlyZShcIi4vaGVscGVycy9lbnN1cmVcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJhc3NlcnRDb25kaXRpb25cIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGVuc3VyZV8xLmFzc2VydENvbmRpdGlvbjsgfSB9KTtcbnZhciBlbnN1cmVfMiA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZW5zdXJlRXhpc3RzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfMi5lbnN1cmVFeGlzdHM7IH0gfSk7XG52YXIgZW5zdXJlXzMgPSByZXF1aXJlKFwiLi9oZWxwZXJzL2Vuc3VyZVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImVuc3VyZU5vbkVtcHR5U3RyaW5nXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBlbnN1cmVfMy5lbnN1cmVOb25FbXB0eVN0cmluZzsgfSB9KTtcbnZhciBlbnN1cmVfNCA9IHJlcXVpcmUoXCIuL2hlbHBlcnMvZW5zdXJlXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiZW5zdXJlVW5yZWFjaGFibGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIGVuc3VyZV80LmVuc3VyZVVucmVhY2hhYmxlOyB9IH0pO1xudmFyIHNjaGVtYV8yID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiQXR0cmlidXRpb25Ob2RlVHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzIuQXR0cmlidXRpb25Ob2RlVHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfMyA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkN1cnJlbmN5Rm9ybWF0XCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMy5DdXJyZW5jeUZvcm1hdDsgfSB9KTtcbnZhciBzY2hlbWFfNCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkR1cmF0aW9uVW5pdFwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzQuRHVyYXRpb25Vbml0OyB9IH0pO1xudmFyIHNjaGVtYV81ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiRW1haWxEaXNwbGF5VHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzUuRW1haWxEaXNwbGF5VHlwZTsgfSB9KTtcbnZhciBzY2hlbWFfNiA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkltYWdlQ29ybmVyU3R5bGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV82LkltYWdlQ29ybmVyU3R5bGU7IH0gfSk7XG52YXIgc2NoZW1hXzcgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJJbWFnZVNoYXBlU3R5bGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV83LkltYWdlU2hhcGVTdHlsZTsgfSB9KTtcbnZhciBzY2hlbWFfOCA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIkltYWdlT3V0bGluZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzguSW1hZ2VPdXRsaW5lOyB9IH0pO1xudmFyIHNjaGVtYV85ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiSW5kZXhpbmdTdHJhdGVneVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzkuSW5kZXhpbmdTdHJhdGVneTsgfSB9KTtcbnZhciBzY2hlbWFfMTAgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJMaW5rRGlzcGxheVR5cGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMC5MaW5rRGlzcGxheVR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzExID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiUHJvcGVydHlMYWJlbFZhbHVlVGVtcGxhdGVcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMS5Qcm9wZXJ0eUxhYmVsVmFsdWVUZW1wbGF0ZTsgfSB9KTtcbnZhciBzY2hlbWFfMTIgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJTY2FsZUljb25TZXRcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xMi5TY2FsZUljb25TZXQ7IH0gfSk7XG52YXIgc2NoZW1hXzEzID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVmFsdWVIaW50VHlwZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzEzLlZhbHVlSGludFR5cGU7IH0gfSk7XG52YXIgc2NoZW1hXzE0ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwiVmFsdWVUeXBlXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTQuVmFsdWVUeXBlOyB9IH0pO1xudmFyIHNjaGVtYV8xNSA9IHJlcXVpcmUoXCIuL3NjaGVtYVwiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcImdlbmVyYXRlU2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTUuZ2VuZXJhdGVTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzE2ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZUF0dHJpYnV0aW9uTm9kZVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE2Lm1ha2VBdHRyaWJ1dGlvbk5vZGU7IH0gfSk7XG52YXIgc2NoZW1hXzE3ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZU9iamVjdFNjaGVtYVwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gc2NoZW1hXzE3Lm1ha2VPYmplY3RTY2hlbWE7IH0gfSk7XG52YXIgc2NoZW1hXzE4ID0gcmVxdWlyZShcIi4vc2NoZW1hXCIpO1xuT2JqZWN0LmRlZmluZVByb3BlcnR5KGV4cG9ydHMsIFwibWFrZVJlZmVyZW5jZVNjaGVtYUZyb21PYmplY3RTY2hlbWFcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8xOC5tYWtlUmVmZXJlbmNlU2NoZW1hRnJvbU9iamVjdFNjaGVtYTsgfSB9KTtcbnZhciBzY2hlbWFfMTkgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJtYWtlU2NoZW1hXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBzY2hlbWFfMTkubWFrZVNjaGVtYTsgfSB9KTtcbnZhciBzY2hlbWFfMjAgPSByZXF1aXJlKFwiLi9zY2hlbWFcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJ3aXRoSWRlbnRpdHlcIiwgeyBlbnVtZXJhYmxlOiB0cnVlLCBnZXQ6IGZ1bmN0aW9uICgpIHsgcmV0dXJuIHNjaGVtYV8yMC53aXRoSWRlbnRpdHk7IH0gfSk7XG4vLyBFeHBvcnRzIGZvciBpbnRlcm1lZGlhdGUgZW50aXRpZXMgd2Ugd2FudCBpbmNsdWRlZCBpbiB0aGUgVHlwZURvYyBkb2N1bWVudGF0aW9uXG4vLyBidXQgb3RoZXJ3aXNlIHdvdWxkbid0IGNhcmUgYWJvdXQgaW5jbHVkaW5nIGFzIHRvcC1sZXZlbCBleHBvcnRzIG9mIHRoZSBTREtcbnZhciBhcGlfdHlwZXNfNyA9IHJlcXVpcmUoXCIuL2FwaV90eXBlc1wiKTtcbk9iamVjdC5kZWZpbmVQcm9wZXJ0eShleHBvcnRzLCBcIlZhbGlkRmV0Y2hNZXRob2RzXCIsIHsgZW51bWVyYWJsZTogdHJ1ZSwgZ2V0OiBmdW5jdGlvbiAoKSB7IHJldHVybiBhcGlfdHlwZXNfNy5WYWxpZEZldGNoTWV0aG9kczsgfSB9KTtcbnZhciB0eXBlc18zID0gcmVxdWlyZShcIi4vdHlwZXNcIik7XG5PYmplY3QuZGVmaW5lUHJvcGVydHkoZXhwb3J0cywgXCJUb2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvblwiLCB7IGVudW1lcmFibGU6IHRydWUsIGdldDogZnVuY3Rpb24gKCkgeyByZXR1cm4gdHlwZXNfMy5Ub2tlbkV4Y2hhbmdlQ3JlZGVudGlhbHNMb2NhdGlvbjsgfSB9KTtcbiIsICJpbXBvcnQgKiBhcyBjb2RhIGZyb20gXCJAY29kYWhxL3BhY2tzLXNka1wiO1xuXG5pbXBvcnQgeyBjcmVhdGVNb3J0Z2FnZSwgTW9ydGdhZ2VQcm9ncmFtIH0gZnJvbSBcIkBsaWIvbW9ydGdhZ2VzXCI7XG5pbXBvcnQgeyBjcmVhdGVQcm9wZXJ0eSB9IGZyb20gXCJAbGliL3Byb3BlcnRpZXNcIjtcbmltcG9ydCB7IGNyZWF0ZURlYWwgfSBmcm9tIFwiQGxpYi9kZWFsc1wiO1xuXG5pbXBvcnQgeyBQcm9wZXJ0eVNjaGVtYSwgRGVhbFNjaGVtYSB9IGZyb20gXCIuL3NjaGVtYXNcIjtcbmltcG9ydCB7IGN1cnJlbmN5Rm9ybWF0dGVyLCBwZXJjZW50YWdlRm9ybWF0dGVyLCBOdW1iZXJGb3JtYXRDb250ZXh0IH0gZnJvbSBcIi4vaGVscGVyc1wiO1xuXG5leHBvcnQgY29uc3QgcGFjayA9IGNvZGEubmV3UGFjaygpO1xuXG4vLyBNb3J0Z2FnZSBDYWxjdWxhdGlvbiBGb3JtdWxhc1xucGFjay5hZGRGb3JtdWxhKHtcbiAgbmFtZTogXCJDYWxjdWxhdGVNb250aGx5UGF5bWVudFwiLFxuICBkZXNjcmlwdGlvbjogXCJDYWxjdWxhdGUgdGhlIG1vbnRobHkgcGF5bWVudCBmb3IgYSBtb3J0Z2FnZVwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImxvYW5BbW91bnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB0b3RhbCBsb2FuIGFtb3VudFwiLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJpbnRlcmVzdFJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkFubnVhbCBpbnRlcmVzdCByYXRlIChhcyBkZWNpbWFsKVwiLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJtb3J0Z2FnZVByb2dyYW1cIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlR5cGUgb2YgbW9ydGdhZ2UgcHJvZ3JhbVwiLFxuICAgICAgYXV0b2NvbXBsZXRlOiBbXCIzMF9ZZWFyX0ZpeGVkXCIsIFwiMTVfWWVhcl9GaXhlZFwiLCBcIjNfMV9BUk1cIiwgXCI1XzFfQVJNXCIsIFwiN18xX0FSTVwiLCBcIjEwXzFfQVJNXCJdLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbbG9hbkFtb3VudCwgaW50ZXJlc3RSYXRlLCBtb3J0Z2FnZVByb2dyYW1dLCBjb250ZXh0KSB7XG4gICAgY29uc3QgbW9ydGdhZ2UgPSBjcmVhdGVNb3J0Z2FnZSh7XG4gICAgICBsb2FuQW1vdW50LFxuICAgICAgaW50ZXJlc3RSYXRlLFxuICAgICAgbW9ydGdhZ2VQcm9ncmFtOiBtb3J0Z2FnZVByb2dyYW0gYXMgTW9ydGdhZ2VQcm9ncmFtLFxuICAgIH0pO1xuICAgIHJldHVybiBtb3J0Z2FnZS5pbml0aWFsUGVyaW9kaWNQYXltZW50O1xuICB9LFxufSk7XG5cbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiR2VuZXJhdGVBbW9ydGl6YXRpb25TY2hlZHVsZVwiLFxuICBkZXNjcmlwdGlvbjogXCJHZW5lcmF0ZSBhIGNvbXBsZXRlIGFtb3J0aXphdGlvbiBzY2hlZHVsZVwiLFxuICBwYXJhbWV0ZXJzOiBbXG4gICAgY29kYS5tYWtlUGFyYW1ldGVyKHtcbiAgICAgIHR5cGU6IGNvZGEuUGFyYW1ldGVyVHlwZS5OdW1iZXIsXG4gICAgICBuYW1lOiBcImxvYW5BbW91bnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlRoZSB0b3RhbCBsb2FuIGFtb3VudFwiLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJpbnRlcmVzdFJhdGVcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkFubnVhbCBpbnRlcmVzdCByYXRlIChhcyBkZWNpbWFsKVwiLFxuICAgIH0pLFxuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuU3RyaW5nLFxuICAgICAgbmFtZTogXCJtb3J0Z2FnZVByb2dyYW1cIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlR5cGUgb2YgbW9ydGdhZ2UgcHJvZ3JhbVwiLFxuICAgIH0pLFxuICBdLFxuICByZXN1bHRUeXBlOiBjb2RhLlZhbHVlVHlwZS5BcnJheSxcbiAgaXRlbXM6IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gICAgcHJvcGVydGllczoge1xuICAgICAgcGVyaW9kOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgcGF5bWVudDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgIHByaW5jaXBhbDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgIGludGVyZXN0OiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgYmFsYW5jZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICB9LFxuICB9KSxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFtsb2FuQW1vdW50LCBpbnRlcmVzdFJhdGUsIG1vcnRnYWdlUHJvZ3JhbV0sIGNvbnRleHQpIHtcbiAgICBjb25zdCBtb3J0Z2FnZSA9IGNyZWF0ZU1vcnRnYWdlKHtcbiAgICAgIGxvYW5BbW91bnQsXG4gICAgICBpbnRlcmVzdFJhdGUsXG4gICAgICBtb3J0Z2FnZVByb2dyYW06IG1vcnRnYWdlUHJvZ3JhbSBhcyBNb3J0Z2FnZVByb2dyYW0sXG4gICAgfSk7XG4gICAgcmV0dXJuIG1vcnRnYWdlLmFtb3J0aXphdGlvblRhYmxlO1xuICB9LFxufSk7XG5cbi8vIFByb3BlcnR5IEFuYWx5c2lzIEZvcm11bGFzXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkFuYWx5emVQcm9wZXJ0eVwiLFxuICBkZXNjcmlwdGlvbjogXCJBbmFseXplIGEgcHJvcGVydHkncyBtZXRyaWNzXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwicHJvcGVydHlcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIlByb3BlcnR5IGRldGFpbHMgYXMgSlNPTiBzdHJpbmdcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICBzY2hlbWE6IFByb3BlcnR5U2NoZW1hLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3Byb3BlcnR5SnNvbl0sIGNvbnRleHQpIHtcbiAgICBjb25zdCBwcm9wZXJ0eUlucHV0ID0gSlNPTi5wYXJzZShwcm9wZXJ0eUpzb24pO1xuICAgIHJldHVybiBjcmVhdGVQcm9wZXJ0eShwcm9wZXJ0eUlucHV0KTtcbiAgfSxcbn0pO1xuXG4vLyBEZWFsIEFuYWx5c2lzIEZvcm11bGFzXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkFuYWx5emVEZWFsXCIsXG4gIGRlc2NyaXB0aW9uOiBcIkFuYWx5emUgYSByZWFsIGVzdGF0ZSBkZWFsXCIsXG4gIHBhcmFtZXRlcnM6IFtcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLlN0cmluZyxcbiAgICAgIG5hbWU6IFwiZGVhbElucHV0XCIsXG4gICAgICBkZXNjcmlwdGlvbjogXCJEZWFsIGRldGFpbHMgYXMgSlNPTiBzdHJpbmdcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuT2JqZWN0LFxuICBzY2hlbWE6IERlYWxTY2hlbWEsXG4gIGV4ZWN1dGU6IGFzeW5jIGZ1bmN0aW9uIChbZGVhbEpzb25dLCBjb250ZXh0KSB7XG4gICAgY29uc3QgZGVhbElucHV0ID0gSlNPTi5wYXJzZShkZWFsSnNvbik7XG4gICAgcmV0dXJuIGNyZWF0ZURlYWwoZGVhbElucHV0KTtcbiAgfSxcbn0pO1xuXG4vLyBTeW5jIFRhYmxlc1xuXG5wYWNrLmFkZFN5bmNUYWJsZSh7XG4gIG5hbWU6IFwiUHJvcGVydGllc1wiLFxuICBzY2hlbWE6IFByb3BlcnR5U2NoZW1hLFxuICBpZGVudGl0eU5hbWU6IFwiUHJvcGVydHlcIixcbiAgZm9ybXVsYToge1xuICAgIG5hbWU6IFwiU3luY1Byb3BlcnRpZXNcIixcbiAgICBkZXNjcmlwdGlvbjogXCJTeW5jIHByb3BlcnR5IGRhdGFcIixcbiAgICBwYXJhbWV0ZXJzOiBbXSxcbiAgICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW10sIGNvbnRleHQpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJlc3VsdDogW10sIC8vIFlvdXIgcHJvcGVydHkgZGF0YSB3b3VsZCBnbyBoZXJlXG4gICAgICB9O1xuICAgIH0sXG4gIH0sXG59KTtcblxucGFjay5hZGRTeW5jVGFibGUoe1xuICBuYW1lOiBcIkRlYWxzXCIsXG4gIHNjaGVtYTogRGVhbFNjaGVtYSxcbiAgaWRlbnRpdHlOYW1lOiBcIkRlYWxcIixcbiAgZm9ybXVsYToge1xuICAgIG5hbWU6IFwiU3luY0RlYWxzXCIsXG4gICAgZGVzY3JpcHRpb246IFwiU3luYyBkZWFsIGRhdGFcIixcbiAgICBwYXJhbWV0ZXJzOiBbXSxcbiAgICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW10sIGNvbnRleHQpIHtcbiAgICAgIHJldHVybiB7XG4gICAgICAgIHJlc3VsdDogW10sIC8vIFlvdXIgZGVhbCBkYXRhIHdvdWxkIGdvIGhlcmVcbiAgICAgIH07XG4gICAgfSxcbiAgfSxcbn0pO1xuXG4vLyBDb2x1bW4gRm9ybWF0c1xuXG5wYWNrLmFkZENvbHVtbkZvcm1hdCh7XG4gIG5hbWU6IFwiQ3VycmVuY3lcIixcbiAgaW5zdHJ1Y3Rpb25zOiBcIkZvcm1hdCBhcyBjdXJyZW5jeSB3aXRoIG9wdGlvbmFsIGRlY2ltYWxzXCIsXG4gIGZvcm11bGFOYW1lOiBcIkZvcm1hdEN1cnJlbmN5XCIsXG59KTtcblxucGFjay5hZGRDb2x1bW5Gb3JtYXQoe1xuICBuYW1lOiBcIlBlcmNlbnRhZ2VcIixcbiAgZm9ybXVsYU5hbWU6IFwiRm9ybWF0UGVyY2VudGFnZVwiLFxuICBpbnN0cnVjdGlvbnM6IFwiRm9ybWF0IGFzIHBlcmNlbnRhZ2VcIixcbn0pO1xuXG4vLyBGb3JtdWxhcyBmb3IgQ29sdW1uIEZvcm1hdHNcbnBhY2suYWRkRm9ybXVsYSh7XG4gIG5hbWU6IFwiRm9ybWF0Q3VycmVuY3lcIixcbiAgZGVzY3JpcHRpb246IFwiRm9ybWF0IGFzIGN1cnJlbmN5IHdpdGggb3B0aW9uYWwgZGVjaW1hbHNcIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJhbW91bnRcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIkFtb3VudCB0byBmb3JtYXRcIixcbiAgICB9KSxcbiAgICBjb2RhLm1ha2VQYXJhbWV0ZXIoe1xuICAgICAgdHlwZTogY29kYS5QYXJhbWV0ZXJUeXBlLk51bWJlcixcbiAgICAgIG5hbWU6IFwiZGVjaW1hbHNcIixcbiAgICAgIGRlc2NyaXB0aW9uOiBcIk51bWJlciBvZiBkZWNpbWFsIHBsYWNlc1wiLFxuICAgICAgb3B0aW9uYWw6IHRydWUsXG4gICAgfSksXG4gIF0sXG4gIHJlc3VsdFR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyxcbiAgZXhlY3V0ZTogYXN5bmMgZnVuY3Rpb24gKFthbW91bnQsIGRlY2ltYWxzID0gMl0sIGNvbnRleHQpIHtcbiAgICBjb25zdCBjb250ZXh0Rm9ybWF0dGVyID0gbmV3IE51bWJlckZvcm1hdENvbnRleHQoY3VycmVuY3lGb3JtYXR0ZXIpO1xuICAgIHJldHVybiBjb250ZXh0Rm9ybWF0dGVyLmV4ZWN1dGVTdHJhdGVneShhbW91bnQsIGRlY2ltYWxzKTtcbiAgfSxcbn0pO1xuXG5wYWNrLmFkZEZvcm11bGEoe1xuICBuYW1lOiBcIkZvcm1hdFBlcmNlbnRhZ2VcIixcbiAgZGVzY3JpcHRpb246IFwiRm9ybWF0IGFzIHBlcmNlbnRhZ2VcIixcbiAgcGFyYW1ldGVyczogW1xuICAgIGNvZGEubWFrZVBhcmFtZXRlcih7XG4gICAgICB0eXBlOiBjb2RhLlBhcmFtZXRlclR5cGUuTnVtYmVyLFxuICAgICAgbmFtZTogXCJ2YWx1ZVwiLFxuICAgICAgZGVzY3JpcHRpb246IFwiVmFsdWUgdG8gZm9ybWF0IGFzIHBlcmNlbnRhZ2VcIixcbiAgICB9KSxcbiAgXSxcbiAgcmVzdWx0VHlwZTogY29kYS5WYWx1ZVR5cGUuU3RyaW5nLFxuICBleGVjdXRlOiBhc3luYyBmdW5jdGlvbiAoW3ZhbHVlXSwgY29udGV4dCkge1xuICAgIGNvbnN0IGNvbnRleHRGb3JtYXR0ZXIgPSBuZXcgTnVtYmVyRm9ybWF0Q29udGV4dChwZXJjZW50YWdlRm9ybWF0dGVyKTtcbiAgICByZXR1cm4gY29udGV4dEZvcm1hdHRlci5leGVjdXRlU3RyYXRlZ3kodmFsdWUpO1xuICB9LFxufSk7XG4iLCAiZXhwb3J0ICogZnJvbSAnLi9jcmVhdGVNb3J0Z2FnZSc7XG5leHBvcnQgKiBmcm9tICcuL3R5cGVzJztcbmV4cG9ydCAqIGZyb20gJy4vY29uZmlnL21vcnRnYWdlUHJvZ3JhbUNvbmZpZyc7XG5leHBvcnQgKiBmcm9tICcuL2NhbGN1bGF0aW9ucyc7IiwgImltcG9ydCB7IGNhbGN1bGF0ZU1vcnRnYWdlUGF5bWVudCB9IGZyb20gJy4vY2FsY3VsYXRpb25zL21vcnRnYWdlUGF5bWVudCc7XG5pbXBvcnQgeyBNb3J0Z2FnZSwgTW9ydGdhZ2VJbnB1dCB9IGZyb20gJy4vdHlwZXMnO1xuXG4vKipcbiAqIENyZWF0ZXMgYSBNb3J0Z2FnZSBvYmplY3QgYmFzZWQgb24gdGhlIHByb3ZpZGVkIE1vcnRnYWdlSW5wdXQuXG4gKiBAcGFyYW0gbW9ydGdhZ2VJbnB1dCAtIElucHV0IGRhdGEgZm9yIGNyZWF0aW5nIGEgbW9ydGdhZ2VcbiAqIEByZXR1cm5zIEEgbmV3IE1vcnRnYWdlIG9iamVjdFxuICovXG5leHBvcnQgY29uc3QgY3JlYXRlTW9ydGdhZ2UgPSAobW9ydGdhZ2VJbnB1dDogTW9ydGdhZ2VJbnB1dCk6IE1vcnRnYWdlID0+IHtcbiAgICBjb25zdCBtb3J0Z2FnZVBheW1lbnRzID0gY2FsY3VsYXRlTW9ydGdhZ2VQYXltZW50KG1vcnRnYWdlSW5wdXQpO1xuICAgIHJldHVybiB7XG4gICAgICAgIC4uLm1vcnRnYWdlSW5wdXQsXG4gICAgICAgIC4uLm1vcnRnYWdlUGF5bWVudHMsXG4gICAgfTtcbn07ICIsICJpbXBvcnQgeyBhbW9ydGl6ZUxpZmVQYXltZW50cyB9IGZyb20gJy4vYW1vcnRpemVMaWZlUGF5bWVudHMnO1xuaW1wb3J0IHsgbW9ydGdhZ2VQcm9ncmFtQ29uZmlnIH0gZnJvbSAnLi4vY29uZmlnL21vcnRnYWdlUHJvZ3JhbUNvbmZpZyc7XG5pbXBvcnQgeyBNb3J0Z2FnZUlucHV0LCBNb3J0Z2FnZVBheW1lbnRzIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG4vKipcbiAqIENhbGN1bGF0ZXMgdGhlIG1vcnRnYWdlIHBheW1lbnQgZGV0YWlscy5cbiAqIEBwYXJhbSBtb3J0Z2FnZUlucHV0IC0gSW5wdXQgZGF0YSBmb3IgdGhlIG1vcnRnYWdlXG4gKiBAcmV0dXJucyBNb3J0Z2FnZSBwYXltZW50IGRldGFpbHNcbiAqL1xuZXhwb3J0IGNvbnN0IGNhbGN1bGF0ZU1vcnRnYWdlUGF5bWVudCA9IChtb3J0Z2FnZUlucHV0OiBNb3J0Z2FnZUlucHV0KTogTW9ydGdhZ2VQYXltZW50cyA9PiB7XG4gICAgY29uc3QgYW1vcnRpemF0aW9uVGFibGUgPSBhbW9ydGl6ZUxpZmVQYXltZW50cyhtb3J0Z2FnZUlucHV0KTtcbiAgICBjb25zdCBtb3J0Z2FnZVByb2dyYW0gPSBtb3J0Z2FnZUlucHV0Lm1vcnRnYWdlUHJvZ3JhbTtcbiAgICBjb25zdCBpbml0aWFsUmF0ZU1vbnRocyA9IG1vcnRnYWdlUHJvZ3JhbUNvbmZpZ1ttb3J0Z2FnZVByb2dyYW1dLmluaXRpYWxSYXRlTW9udGhzO1xuXG4gICAgY29uc3QgcmF0ZVByb2dyZXNzaW9uID0gYW1vcnRpemF0aW9uVGFibGUubWFwKChwZXJpb2QpID0+IHBlcmlvZC5yYXRlKTtcbiAgICBjb25zdCBwZXJpb2RpY1BheW1lbnRQcm9ncmVzc2lvbiA9IGFtb3J0aXphdGlvblRhYmxlLm1hcCgocGVyaW9kKSA9PiBwZXJpb2QucGF5bWVudCk7XG4gICAgY29uc3QgcGVyaW9kaWNJbnRlcmVzdFByb2dyZXNzaW9uID0gYW1vcnRpemF0aW9uVGFibGUubWFwKChwZXJpb2QpID0+IHBlcmlvZC5pbnRlcmVzdCk7XG4gICAgY29uc3QgdG90YWxJbnRlcmVzdCA9IHBlcmlvZGljSW50ZXJlc3RQcm9ncmVzc2lvbi5yZWR1Y2UoKGFjYywgY3VycikgPT4gYWNjICsgY3VyciwgMCk7XG4gICAgY29uc3QgbG9hbkFtb3VudCA9IG1vcnRnYWdlSW5wdXQubG9hbkFtb3VudDtcblxuICAgIHJldHVybiB7XG4gICAgICAgIGluaXRpYWxQZXJpb2RpY1BheW1lbnQ6IGFtb3J0aXphdGlvblRhYmxlWzBdLnBheW1lbnQsXG4gICAgICAgIGluaXRpYWxBZGp1c3RlZFBlcmlvZGljUGF5bWVudDogaW5pdGlhbFJhdGVNb250aHNcbiAgICAgICAgICAgID8gYW1vcnRpemF0aW9uVGFibGVbaW5pdGlhbFJhdGVNb250aHNdLnBheW1lbnRcbiAgICAgICAgICAgIDogYW1vcnRpemF0aW9uVGFibGVbMF0ucGF5bWVudCxcbiAgICAgICAgbGlmZUNhcHBlZEFkanVzdGVkUGVyaW9kaWNQYXltZW50OiBpbml0aWFsUmF0ZU1vbnRoc1xuICAgICAgICAgICAgPyBNYXRoLm1heCguLi5wZXJpb2RpY1BheW1lbnRQcm9ncmVzc2lvbilcbiAgICAgICAgICAgIDogYW1vcnRpemF0aW9uVGFibGVbMF0ucGF5bWVudCxcbiAgICAgICAgcmF0ZVByb2dyZXNzaW9uLFxuICAgICAgICBwZXJpb2RpY1BheW1lbnRQcm9ncmVzc2lvbixcbiAgICAgICAgdG90YWxJbnRlcmVzdCxcbiAgICAgICAgaW50ZXJlc3RUb1ByaW5jaXBhbFJhdGlvOiB0b3RhbEludGVyZXN0IC8gbG9hbkFtb3VudCxcbiAgICAgICAgYW1vcnRpemF0aW9uVGFibGUsXG4gICAgfTtcbn07ICIsICJpbXBvcnQgeyBtb3J0Z2FnZVByb2dyYW1Db25maWcgfSBmcm9tICcuLi9jb25maWcvbW9ydGdhZ2VQcm9ncmFtQ29uZmlnJztcbmltcG9ydCB7IGFtb3J0aXplUGVyaW9kaWNQYXltZW50cywgQW1vcnRpemF0aW9uQ29udGV4dCB9IGZyb20gJy4vYW1vcnRpemVQZXJpb2RpY1BheW1lbnRzJztcbmltcG9ydCB7IE1vcnRnYWdlSW5wdXQsIEFtb3J0aXplZFBlcmlvZGljRmxvdyB9IGZyb20gJy4uL3R5cGVzJztcblxuaW50ZXJmYWNlIFJhdGVBZGp1c3RtZW50IHtcbiAgICByYXRlOiBudW1iZXI7XG4gICAgcGVyaW9kc0NvdW50OiBudW1iZXI7XG59XG5cbmV4cG9ydCBjb25zdCBhbW9ydGl6ZUxpZmVQYXltZW50cyA9IChtb3J0Z2FnZUlucHV0OiBNb3J0Z2FnZUlucHV0KTogQW1vcnRpemVkUGVyaW9kaWNGbG93W10gPT4ge1xuICAgIGNvbnN0IHsgbG9hbkFtb3VudCwgaW50ZXJlc3RSYXRlLCBtb3J0Z2FnZVByb2dyYW0gfSA9IG1vcnRnYWdlSW5wdXQ7XG4gICAgY29uc3Qge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzLFxuICAgICAgICBhZGp1c3RGcmVxLFxuICAgICAgICBwYXltZW50RnJlcVBlclllYXIsXG4gICAgICAgIGNhcFN0cnVjdHVyZSxcbiAgICAgICAgaW5pdGlhbFJhdGVNb250aHMsXG4gICAgICAgIGludGVyZXN0T25seSxcbiAgICB9ID0gbW9ydGdhZ2VQcm9ncmFtQ29uZmlnW21vcnRnYWdlUHJvZ3JhbV07XG5cbiAgICBpZiAoaW5pdGlhbFJhdGVNb250aHMpIHtcbiAgICAgICAgY29uc3QgcmF0ZVByb2dyZXNzaW9uOiBSYXRlQWRqdXN0bWVudFtdID0gY29tcHV0ZVJhdGVQcm9ncmVzc2lvbih7XG4gICAgICAgICAgICBpbnRlcmVzdFJhdGUsXG4gICAgICAgICAgICBsb2FuTGlmZUluTW9udGhzLFxuICAgICAgICAgICAgaW5pdGlhbFJhdGVNb250aHMsXG4gICAgICAgICAgICBhZGp1c3RGcmVxLFxuICAgICAgICAgICAgY2FwU3RydWN0dXJlLFxuICAgICAgICB9KTtcblxuICAgICAgICBjb25zdCBsaWZlQW1vcnRpemF0aW9uVGFibGU6IEFtb3J0aXplZFBlcmlvZGljRmxvd1tdID0gW107XG4gICAgICAgIGZvciAoY29uc3QgYWRqIG9mIHJhdGVQcm9ncmVzc2lvbikge1xuICAgICAgICAgICAgY29uc3QgcGVyaW9kc1Bhc3Q6IG51bWJlciA9XG4gICAgICAgICAgICAgICAgbGlmZUFtb3J0aXphdGlvblRhYmxlLmxlbmd0aCA9PT0gMFxuICAgICAgICAgICAgICAgICAgICA/IDBcbiAgICAgICAgICAgICAgICAgICAgOiBNYXRoLm1heCguLi5saWZlQW1vcnRpemF0aW9uVGFibGUubWFwKChwZXJpb2QpID0+IHBlcmlvZC5wZXJpb2QpKTtcblxuICAgICAgICAgICAgY29uc3QgYW1vcnRpemF0aW9uQ29udGV4dDogQW1vcnRpemF0aW9uQ29udGV4dCA9IHtcbiAgICAgICAgICAgICAgICBzdGFydGluZ1BlcmlvZDogbGlmZUFtb3J0aXphdGlvblRhYmxlLmxlbmd0aCA9PT0gMCA/IDEgOiBwZXJpb2RzUGFzdCArIDEsXG4gICAgICAgICAgICAgICAgaW50ZXJlc3RSYXRlOiBhZGoucmF0ZSxcbiAgICAgICAgICAgICAgICBsb2FuTGlmZUluTW9udGhzOiBsaWZlQW1vcnRpemF0aW9uVGFibGUubGVuZ3RoID09PSAwID8gbG9hbkxpZmVJbk1vbnRocyA6IGxvYW5MaWZlSW5Nb250aHMgLSBwZXJpb2RzUGFzdCxcbiAgICAgICAgICAgICAgICBwZXJpb2RzQ291bnQ6IGFkai5wZXJpb2RzQ291bnQsXG4gICAgICAgICAgICAgICAgcGF5bWVudEZyZXFQZXJZZWFyLFxuICAgICAgICAgICAgICAgIHBlcmlvZEJlZ2lubmluZ0JhbGFuY2U6XG4gICAgICAgICAgICAgICAgICAgIGxpZmVBbW9ydGl6YXRpb25UYWJsZS5sZW5ndGggPT09IDBcbiAgICAgICAgICAgICAgICAgICAgICAgID8gbG9hbkFtb3VudFxuICAgICAgICAgICAgICAgICAgICAgICAgOiBsaWZlQW1vcnRpemF0aW9uVGFibGVbbGlmZUFtb3J0aXphdGlvblRhYmxlLmxlbmd0aCAtIDFdLnBlcmlvZEVuZGluZ0JhbGFuY2UsXG4gICAgICAgICAgICAgICAgaW50ZXJlc3RPbmx5OiBwZXJpb2RzUGFzdCA8IGluaXRpYWxSYXRlTW9udGhzID8gaW50ZXJlc3RPbmx5IDogZmFsc2UsXG4gICAgICAgICAgICB9O1xuXG4gICAgICAgICAgICBjb25zdCBwZXJpb2RpY0Ftb3J0aXphdGlvblRhYmxlID0gYW1vcnRpemVQZXJpb2RpY1BheW1lbnRzKGFtb3J0aXphdGlvbkNvbnRleHQpO1xuICAgICAgICAgICAgbGlmZUFtb3J0aXphdGlvblRhYmxlLnB1c2goLi4ucGVyaW9kaWNBbW9ydGl6YXRpb25UYWJsZSk7XG4gICAgICAgIH1cblxuICAgICAgICByZXR1cm4gbGlmZUFtb3J0aXphdGlvblRhYmxlO1xuICAgIH1cblxuICAgIGNvbnN0IGFtb3J0aXphdGlvbkNvbnRleHQ6IEFtb3J0aXphdGlvbkNvbnRleHQgPSB7XG4gICAgICAgIHBlcmlvZEJlZ2lubmluZ0JhbGFuY2U6IGxvYW5BbW91bnQsXG4gICAgICAgIGludGVyZXN0UmF0ZSxcbiAgICAgICAgbG9hbkxpZmVJbk1vbnRocyxcbiAgICAgICAgcGVyaW9kc0NvdW50OiBsb2FuTGlmZUluTW9udGhzLFxuICAgICAgICBzdGFydGluZ1BlcmlvZDogMSxcbiAgICAgICAgcGF5bWVudEZyZXFQZXJZZWFyLFxuICAgICAgICBpbnRlcmVzdE9ubHksXG4gICAgfTtcbiAgICByZXR1cm4gYW1vcnRpemVQZXJpb2RpY1BheW1lbnRzKGFtb3J0aXphdGlvbkNvbnRleHQpO1xufTtcblxuY29uc3QgY29tcHV0ZVJhdGVQcm9ncmVzc2lvbiA9IChyYXRlQWRqdXN0bWVudENvbnRleHQ6IHtcbiAgICBpbnRlcmVzdFJhdGU6IG51bWJlcjtcbiAgICBpbml0aWFsUmF0ZU1vbnRoczogbnVtYmVyO1xuICAgIGFkanVzdEZyZXE6IG51bWJlciB8IG51bGw7XG4gICAgbG9hbkxpZmVJbk1vbnRoczogbnVtYmVyO1xuICAgIGNhcFN0cnVjdHVyZTogbnVtYmVyW10gfCBudWxsO1xufSk6IFJhdGVBZGp1c3RtZW50W10gPT4ge1xuICAgIGNvbnN0IHsgaW50ZXJlc3RSYXRlLCBpbml0aWFsUmF0ZU1vbnRocywgYWRqdXN0RnJlcSwgbG9hbkxpZmVJbk1vbnRocywgY2FwU3RydWN0dXJlIH0gPSByYXRlQWRqdXN0bWVudENvbnRleHQ7XG4gICAgY29uc3QgaW5pdGlhbEFkanVzdG1lbnRDYXA6IG51bWJlciA9IGNhcFN0cnVjdHVyZSA/IGNhcFN0cnVjdHVyZVswXSAvIDEwMCA6IDA7XG4gICAgY29uc3QgaW5jcmVtZW50YWxBZGp1c3RtZW50Q2FwOiBudW1iZXIgPSBjYXBTdHJ1Y3R1cmUgPyBjYXBTdHJ1Y3R1cmVbMV0gLyAxMDAgOiAwO1xuICAgIGNvbnN0IGxpZmVBZGp1c3RtZW50Q2FwOiBudW1iZXIgPSBjYXBTdHJ1Y3R1cmUgPyBjYXBTdHJ1Y3R1cmVbMl0gLyAxMDAgOiAwO1xuXG4gICAgY29uc3QgcmF0ZUFkanVzdG1lbnRWZWN0b3I6IHsgcmF0ZUFkanVzdG1lbnQ6IG51bWJlcjsgcGVyaW9kc0NvdW50OiBudW1iZXIgfVtdID0gW1xuICAgICAgICB7XG4gICAgICAgICAgICByYXRlQWRqdXN0bWVudDogMCxcbiAgICAgICAgICAgIHBlcmlvZHNDb3VudDogaW5pdGlhbFJhdGVNb250aHMsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICAgIHJhdGVBZGp1c3RtZW50OiBpbml0aWFsQWRqdXN0bWVudENhcCxcbiAgICAgICAgICAgIHBlcmlvZHNDb3VudDpcbiAgICAgICAgICAgICAgICBpbml0aWFsQWRqdXN0bWVudENhcCA9PT0gbGlmZUFkanVzdG1lbnRDYXAgPyBsb2FuTGlmZUluTW9udGhzIC0gaW5pdGlhbFJhdGVNb250aHMgOiAoYWRqdXN0RnJlcSBhcyBudW1iZXIpLFxuICAgICAgICB9LFxuICAgIF07XG5cbiAgICB3aGlsZSAoTWF0aC5tYXgoLi4ucmF0ZUFkanVzdG1lbnRWZWN0b3IubWFwKChhZGopID0+IGFkai5yYXRlQWRqdXN0bWVudCkpIDwgbGlmZUFkanVzdG1lbnRDYXApIHtcbiAgICAgICAgY29uc3QgbmV3UmF0ZTogbnVtYmVyID0gTWF0aC5taW4oXG4gICAgICAgICAgICBNYXRoLm1heCguLi5yYXRlQWRqdXN0bWVudFZlY3Rvci5tYXAoKGFkaikgPT4gYWRqLnJhdGVBZGp1c3RtZW50KSkgKyBpbmNyZW1lbnRhbEFkanVzdG1lbnRDYXAsXG4gICAgICAgICAgICBsaWZlQWRqdXN0bWVudENhcFxuICAgICAgICApO1xuXG4gICAgICAgIGNvbnN0IHBlcmlvZHNQYXN0OiBudW1iZXIgPSByYXRlQWRqdXN0bWVudFZlY3RvclxuICAgICAgICAgICAgLm1hcCgoYWRqKSA9PiBhZGoucGVyaW9kc0NvdW50KVxuICAgICAgICAgICAgLnJlZHVjZSgoYWNjLCBjdXJyZW50KSA9PiBhY2MgKyBjdXJyZW50LCAwKTtcblxuICAgICAgICByYXRlQWRqdXN0bWVudFZlY3Rvci5wdXNoKHtcbiAgICAgICAgICAgIHJhdGVBZGp1c3RtZW50OiBuZXdSYXRlLFxuICAgICAgICAgICAgcGVyaW9kc0NvdW50OiBuZXdSYXRlID09PSBsaWZlQWRqdXN0bWVudENhcCA/IGxvYW5MaWZlSW5Nb250aHMgLSBwZXJpb2RzUGFzdCA6IChhZGp1c3RGcmVxIGFzIG51bWJlciksXG4gICAgICAgIH0pO1xuICAgIH1cblxuICAgIHJldHVybiByYXRlQWRqdXN0bWVudFZlY3Rvci5tYXAoKGFkaikgPT4gKHtcbiAgICAgICAgcmF0ZTogYWRqLnJhdGVBZGp1c3RtZW50ICsgaW50ZXJlc3RSYXRlLFxuICAgICAgICBwZXJpb2RzQ291bnQ6IGFkai5wZXJpb2RzQ291bnQsXG4gICAgfSkpO1xufTsgIiwgImltcG9ydCB7IE1vcnRnYWdlUHJvZ3JhbVByb3BzIH0gZnJvbSAnLi4vdHlwZXMnO1xuXG4vKipcbiAqIENvbmZpZ3VyYXRpb24gZm9yIHZhcmlvdXMgbW9ydGdhZ2UgcHJvZ3JhbXMuXG4gKi9cbmV4cG9ydCBjb25zdCBtb3J0Z2FnZVByb2dyYW1Db25maWc6IHsgW2tleTogc3RyaW5nXTogTW9ydGdhZ2VQcm9ncmFtUHJvcHMgfSA9IHtcbiAgICBcIjMwX1llYXJfRml4ZWRcIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAzNjAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiBudWxsLFxuICAgICAgICBwYXltZW50RnJlcVBlclllYXI6IDEyLFxuICAgICAgICBhZGp1c3RGcmVxOiBudWxsLFxuICAgICAgICBpbnRlcmVzdE9ubHk6IGZhbHNlLFxuICAgICAgICBiZW5jaE1hcms6IG51bGwsXG4gICAgICAgIGNhcFN0cnVjdHVyZTogbnVsbCxcbiAgICAgICAgZmxvb3I6IG51bGwsXG4gICAgfSxcbiAgICBcIjE1X1llYXJfRml4ZWRcIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAxODAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiBudWxsLFxuICAgICAgICBwYXltZW50RnJlcVBlclllYXI6IDEyLFxuICAgICAgICBhZGp1c3RGcmVxOiBudWxsLFxuICAgICAgICBpbnRlcmVzdE9ubHk6IGZhbHNlLFxuICAgICAgICBiZW5jaE1hcms6IG51bGwsXG4gICAgICAgIGNhcFN0cnVjdHVyZTogbnVsbCxcbiAgICAgICAgZmxvb3I6IG51bGwsXG4gICAgfSxcbiAgICBcIjNfMV9BUk1cIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAzNjAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiAzNixcbiAgICAgICAgcGF5bWVudEZyZXFQZXJZZWFyOiAxMixcbiAgICAgICAgYWRqdXN0RnJlcTogMTIsXG4gICAgICAgIGludGVyZXN0T25seTogZmFsc2UsXG4gICAgICAgIGJlbmNoTWFyazogXCJMSUJPUlwiLFxuICAgICAgICBjYXBTdHJ1Y3R1cmU6IFs1LCAyLCA1XSxcbiAgICAgICAgZmxvb3I6IDIsXG4gICAgfSxcbiAgICBcIjVfMV9BUk1cIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAzNjAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiA2MCxcbiAgICAgICAgcGF5bWVudEZyZXFQZXJZZWFyOiAxMixcbiAgICAgICAgYWRqdXN0RnJlcTogMTIsXG4gICAgICAgIGludGVyZXN0T25seTogZmFsc2UsXG4gICAgICAgIGJlbmNoTWFyazogXCJMSUJPUlwiLFxuICAgICAgICBjYXBTdHJ1Y3R1cmU6IFsyLCAyLCA1XSxcbiAgICAgICAgZmxvb3I6IDIsXG4gICAgfSxcbiAgICBcIjdfMV9BUk1cIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAzNjAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiA4NCxcbiAgICAgICAgcGF5bWVudEZyZXFQZXJZZWFyOiAxMixcbiAgICAgICAgYWRqdXN0RnJlcTogMTIsXG4gICAgICAgIGludGVyZXN0T25seTogZmFsc2UsXG4gICAgICAgIGJlbmNoTWFyazogXCJMSUJPUlwiLFxuICAgICAgICBjYXBTdHJ1Y3R1cmU6IFs1LCAyLCA1XSxcbiAgICAgICAgZmxvb3I6IDIsXG4gICAgfSxcbiAgICBcIjEwXzFfQVJNXCI6IHtcbiAgICAgICAgbG9hbkxpZmVJbk1vbnRoczogMzYwLFxuICAgICAgICBpbml0aWFsUmF0ZU1vbnRoczogMTIwLFxuICAgICAgICBwYXltZW50RnJlcVBlclllYXI6IDEyLFxuICAgICAgICBhZGp1c3RGcmVxOiAxMixcbiAgICAgICAgaW50ZXJlc3RPbmx5OiBmYWxzZSxcbiAgICAgICAgYmVuY2hNYXJrOiBcIkxJQk9SXCIsXG4gICAgICAgIGNhcFN0cnVjdHVyZTogWzUsIDIsIDVdLFxuICAgICAgICBmbG9vcjogMixcbiAgICB9LFxuICAgIFwiM18xX0ludGVyZXN0T25seVwiOiB7XG4gICAgICAgIGxvYW5MaWZlSW5Nb250aHM6IDM2MCxcbiAgICAgICAgaW5pdGlhbFJhdGVNb250aHM6IDM2LFxuICAgICAgICBwYXltZW50RnJlcVBlclllYXI6IDEyLFxuICAgICAgICBhZGp1c3RGcmVxOiAxMixcbiAgICAgICAgaW50ZXJlc3RPbmx5OiB0cnVlLFxuICAgICAgICBiZW5jaE1hcms6IFwiTElCT1JcIixcbiAgICAgICAgY2FwU3RydWN0dXJlOiBbNSwgMiwgNV0sXG4gICAgICAgIGZsb29yOiAyLFxuICAgIH0sXG4gICAgXCI1XzFfSW50ZXJlc3RPbmx5XCI6IHtcbiAgICAgICAgbG9hbkxpZmVJbk1vbnRoczogMzYwLFxuICAgICAgICBpbml0aWFsUmF0ZU1vbnRoczogNjAsXG4gICAgICAgIHBheW1lbnRGcmVxUGVyWWVhcjogMTIsXG4gICAgICAgIGFkanVzdEZyZXE6IDEyLFxuICAgICAgICBpbnRlcmVzdE9ubHk6IHRydWUsXG4gICAgICAgIGJlbmNoTWFyazogXCJMSUJPUlwiLFxuICAgICAgICBjYXBTdHJ1Y3R1cmU6IFs1LCAyLCA1XSxcbiAgICAgICAgZmxvb3I6IDIsXG4gICAgfSxcbiAgICBcIjdfMV9JbnRlcmVzdE9ubHlcIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAzNjAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiA4NCxcbiAgICAgICAgcGF5bWVudEZyZXFQZXJZZWFyOiAxMixcbiAgICAgICAgYWRqdXN0RnJlcTogMTIsXG4gICAgICAgIGludGVyZXN0T25seTogdHJ1ZSxcbiAgICAgICAgYmVuY2hNYXJrOiBcIkxJQk9SXCIsXG4gICAgICAgIGNhcFN0cnVjdHVyZTogWzUsIDIsIDVdLFxuICAgICAgICBmbG9vcjogMixcbiAgICB9LFxuICAgIFwiMTBfMV9JbnRlcmVzdE9ubHlcIjoge1xuICAgICAgICBsb2FuTGlmZUluTW9udGhzOiAzNjAsXG4gICAgICAgIGluaXRpYWxSYXRlTW9udGhzOiAxMjAsXG4gICAgICAgIHBheW1lbnRGcmVxUGVyWWVhcjogMTIsXG4gICAgICAgIGFkanVzdEZyZXE6IDEyLFxuICAgICAgICBpbnRlcmVzdE9ubHk6IHRydWUsXG4gICAgICAgIGJlbmNoTWFyazogXCJMSUJPUlwiLFxuICAgICAgICBjYXBTdHJ1Y3R1cmU6IFs1LCAyLCA1XSxcbiAgICAgICAgZmxvb3I6IDIsXG4gICAgfVxufTsgIiwgImltcG9ydCB7IGNhbGN1bGF0ZVBlcmlvZGljUGF5bWVudHMgfSBmcm9tICcuL2NhbGN1bGF0ZVBlcmlvZGljUGF5bWVudCc7XG5pbXBvcnQgeyBBbW9ydGl6ZWRQZXJpb2RpY0Zsb3cgfSBmcm9tICcuLi90eXBlcyc7XG5cbi8qKlxuICogSW50ZXJmYWNlIHJlcHJlc2VudGluZyB0aGUgY29udGV4dCBmb3IgYW1vcnRpemF0aW9uLlxuICovXG5leHBvcnQgaW50ZXJmYWNlIEFtb3J0aXphdGlvbkNvbnRleHQge1xuICAgIHN0YXJ0aW5nUGVyaW9kOiBudW1iZXI7XG4gICAgcGVyaW9kQmVnaW5uaW5nQmFsYW5jZTogbnVtYmVyO1xuICAgIGludGVyZXN0UmF0ZTogbnVtYmVyO1xuICAgIGxvYW5MaWZlSW5Nb250aHM6IG51bWJlcjtcbiAgICBwZXJpb2RzQ291bnQ6IG51bWJlcjtcbiAgICBwYXltZW50RnJlcVBlclllYXI6IG51bWJlcjtcbiAgICBpbnRlcmVzdE9ubHk6IGJvb2xlYW47XG59XG5cbi8qKlxuICogR2VuZXJhdGVzIGFuIGFtb3J0aXphdGlvbiB0YWJsZSBiYXNlZCBvbiB0aGUgcHJvdmlkZWQgY29udGV4dC5cbiAqIEBwYXJhbSBhbW9ydGl6YXRpb25Db250ZXh0IC0gQ29udGV4dCBmb3IgYW1vcnRpemF0aW9uIGNhbGN1bGF0aW9uc1xuICogQHJldHVybnMgQW4gYXJyYXkgb2YgQW1vcnRpemVkUGVyaW9kaWNGbG93IG9iamVjdHNcbiAqL1xuZXhwb3J0IGNvbnN0IGFtb3J0aXplUGVyaW9kaWNQYXltZW50cyA9IChcbiAgICBhbW9ydGl6YXRpb25Db250ZXh0OiBBbW9ydGl6YXRpb25Db250ZXh0XG4pOiBBbW9ydGl6ZWRQZXJpb2RpY0Zsb3dbXSA9PiB7XG4gICAgY29uc3Qge1xuICAgICAgICBzdGFydGluZ1BlcmlvZCxcbiAgICAgICAgcGVyaW9kQmVnaW5uaW5nQmFsYW5jZSxcbiAgICAgICAgaW50ZXJlc3RSYXRlLFxuICAgICAgICBsb2FuTGlmZUluTW9udGhzLFxuICAgICAgICBwZXJpb2RzQ291bnQsXG4gICAgICAgIHBheW1lbnRGcmVxUGVyWWVhcixcbiAgICAgICAgaW50ZXJlc3RPbmx5LFxuICAgIH0gPSBhbW9ydGl6YXRpb25Db250ZXh0O1xuXG4gICAgY29uc3QgcGVyaW9kaWNQYXltZW50OiBudW1iZXIgPSBjYWxjdWxhdGVQZXJpb2RpY1BheW1lbnRzKHtcbiAgICAgICAgbG9hbkFtb3VudDogcGVyaW9kQmVnaW5uaW5nQmFsYW5jZSxcbiAgICAgICAgaW50ZXJlc3RSYXRlLFxuICAgICAgICBsb2FuTGlmZUluTW9udGhzLFxuICAgICAgICBwYXltZW50RnJlcVBlclllYXIsXG4gICAgICAgIGludGVyZXN0T25seSxcbiAgICB9KTtcblxuICAgIGNvbnN0IGFtb3J0aXphdGlvblRhYmxlOiBBbW9ydGl6ZWRQZXJpb2RpY0Zsb3dbXSA9IFtcbiAgICAgICAge1xuICAgICAgICAgICAgcGVyaW9kOiBzdGFydGluZ1BlcmlvZCxcbiAgICAgICAgICAgIHBheW1lbnQ6IHBlcmlvZGljUGF5bWVudCxcbiAgICAgICAgICAgIHJhdGU6IGludGVyZXN0UmF0ZSxcbiAgICAgICAgICAgIGludGVyZXN0OiAoaW50ZXJlc3RSYXRlIC8gcGF5bWVudEZyZXFQZXJZZWFyKSAqIHBlcmlvZEJlZ2lubmluZ0JhbGFuY2UsXG4gICAgICAgICAgICBwcmluY2lwYWw6IHBlcmlvZGljUGF5bWVudCAtIChpbnRlcmVzdFJhdGUgLyBwYXltZW50RnJlcVBlclllYXIpICogcGVyaW9kQmVnaW5uaW5nQmFsYW5jZSxcbiAgICAgICAgICAgIHBlcmlvZEVuZGluZ0JhbGFuY2U6XG4gICAgICAgICAgICAgICAgcGVyaW9kQmVnaW5uaW5nQmFsYW5jZSAtIChwZXJpb2RpY1BheW1lbnQgLSAoaW50ZXJlc3RSYXRlIC8gcGF5bWVudEZyZXFQZXJZZWFyKSAqIHBlcmlvZEJlZ2lubmluZ0JhbGFuY2UpLFxuICAgICAgICB9LFxuICAgIF07XG5cbiAgICBmb3IgKGxldCBpID0gMTsgaSA8IHBlcmlvZHNDb3VudDsgaSsrKSB7XG4gICAgICAgIGNvbnN0IGxhc3RGbG93ID0gYW1vcnRpemF0aW9uVGFibGVbYW1vcnRpemF0aW9uVGFibGUubGVuZ3RoIC0gMV07XG4gICAgICAgIGNvbnN0IGJlZ2lubmluZ0JhbGFuY2UgPSBsYXN0Rmxvdy5wZXJpb2RFbmRpbmdCYWxhbmNlO1xuICAgICAgICBjb25zdCBjdXJyZW50SW50ZXJlc3QgPSAoaW50ZXJlc3RSYXRlIC8gcGF5bWVudEZyZXFQZXJZZWFyKSAqIGJlZ2lubmluZ0JhbGFuY2U7XG4gICAgICAgIGNvbnN0IGN1cnJlbnRQcmluY2lwYWwgPSBwZXJpb2RpY1BheW1lbnQgLSBjdXJyZW50SW50ZXJlc3Q7XG4gICAgICAgIGNvbnN0IGVuZGluZ0JhbGFuY2UgPSBiZWdpbm5pbmdCYWxhbmNlIC0gY3VycmVudFByaW5jaXBhbDtcblxuICAgICAgICBhbW9ydGl6YXRpb25UYWJsZS5wdXNoKHtcbiAgICAgICAgICAgIHBlcmlvZDogbGFzdEZsb3cucGVyaW9kICsgMSxcbiAgICAgICAgICAgIHBheW1lbnQ6IHBlcmlvZGljUGF5bWVudCxcbiAgICAgICAgICAgIHJhdGU6IGludGVyZXN0UmF0ZSxcbiAgICAgICAgICAgIGludGVyZXN0OiBjdXJyZW50SW50ZXJlc3QsXG4gICAgICAgICAgICBwcmluY2lwYWw6IGN1cnJlbnRQcmluY2lwYWwsXG4gICAgICAgICAgICBwZXJpb2RFbmRpbmdCYWxhbmNlOiBlbmRpbmdCYWxhbmNlLFxuICAgICAgICB9KTtcbiAgICB9XG5cbiAgICByZXR1cm4gYW1vcnRpemF0aW9uVGFibGU7XG59OyAiLCAiLyoqXG4gKiBJbnRlcmZhY2UgcmVwcmVzZW50aW5nIHRoZSBjb250ZXh0IGZvciBjYWxjdWxhdGluZyBwYXltZW50cy5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBQYXltZW50c0NvbnRleHQge1xuICAgIGxvYW5BbW91bnQ6IG51bWJlcjtcbiAgICBpbnRlcmVzdFJhdGU6IG51bWJlcjtcbiAgICBwYXltZW50RnJlcVBlclllYXI6IG51bWJlcjtcbiAgICBsb2FuTGlmZUluTW9udGhzOiBudW1iZXI7XG4gICAgaW50ZXJlc3RPbmx5OiBib29sZWFuO1xufVxuXG4vKipcbiAqIENhbGN1bGF0ZXMgdGhlIHBlcmlvZGljIHBheW1lbnQgYmFzZWQgb24gdGhlIHByb3ZpZGVkIGNvbnRleHQuXG4gKiBAcGFyYW0gcGF5bWVudHNDb250ZXh0IC0gQ29udGV4dCBmb3IgcGF5bWVudCBjYWxjdWxhdGlvbnNcbiAqIEByZXR1cm5zIFRoZSBjYWxjdWxhdGVkIHBlcmlvZGljIHBheW1lbnRcbiAqL1xuZXhwb3J0IGNvbnN0IGNhbGN1bGF0ZVBlcmlvZGljUGF5bWVudHMgPSAocGF5bWVudHNDb250ZXh0OiBQYXltZW50c0NvbnRleHQpOiBudW1iZXIgPT4ge1xuICAgIGNvbnN0IHsgbG9hbkFtb3VudCwgaW50ZXJlc3RSYXRlLCBwYXltZW50RnJlcVBlclllYXIsIGxvYW5MaWZlSW5Nb250aHMsIGludGVyZXN0T25seSB9ID0gcGF5bWVudHNDb250ZXh0O1xuICAgIGNvbnN0IHBlcmlvZGljUmF0ZTogbnVtYmVyID0gaW50ZXJlc3RSYXRlIC8gcGF5bWVudEZyZXFQZXJZZWFyO1xuICAgIGNvbnN0IHRvdGFsUGF5bWVudHMgPSAobG9hbkxpZmVJbk1vbnRocyAvIDEyKSAqIHBheW1lbnRGcmVxUGVyWWVhcjtcblxuICAgIHJldHVybiBpbnRlcmVzdE9ubHlcbiAgICAgICAgPyBsb2FuQW1vdW50ICogcGVyaW9kaWNSYXRlXG4gICAgICAgIDogbG9hbkFtb3VudCAqXG4gICAgICAgICAgICAgIChwZXJpb2RpY1JhdGUgKiBNYXRoLnBvdygxICsgcGVyaW9kaWNSYXRlLCB0b3RhbFBheW1lbnRzKSkgL1xuICAgICAgICAgICAgICAoTWF0aC5wb3coMSArIHBlcmlvZGljUmF0ZSwgdG90YWxQYXltZW50cykgLSAxKTtcbn07ICIsICJpbXBvcnQgeyBJbmRpY2VzIH0gZnJvbSAnLi4vY29tbW9uL3R5cGVzJztcblxuLyoqXG4gKiBJbnRlcmZhY2UgcmVwcmVzZW50aW5nIGEgTW9ydGdhZ2UuXG4gKi9cbmV4cG9ydCBpbnRlcmZhY2UgTW9ydGdhZ2UgZXh0ZW5kcyBNb3J0Z2FnZUlucHV0LCBNb3J0Z2FnZVBheW1lbnRzIHsgfVxuXG4vKipcbiAqIEludGVyZmFjZSByZXByZXNlbnRpbmcgaW5wdXQgZGF0YSBmb3IgYSBNb3J0Z2FnZS5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBNb3J0Z2FnZUlucHV0IHtcbiAgICBsb2FuQW1vdW50OiBudW1iZXI7XG4gICAgaW50ZXJlc3RSYXRlOiBudW1iZXI7XG4gICAgbW9ydGdhZ2VQcm9ncmFtOiBNb3J0Z2FnZVByb2dyYW07XG59XG5cbi8qKlxuICogSW50ZXJmYWNlIHJlcHJlc2VudGluZyBwcm9wZXJ0aWVzIG9mIGEgTW9ydGdhZ2UgUHJvZ3JhbS5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBNb3J0Z2FnZVByb2dyYW1Qcm9wcyB7XG4gICAgbG9hbkxpZmVJbk1vbnRoczogbnVtYmVyO1xuICAgIHBheW1lbnRGcmVxUGVyWWVhcjogbnVtYmVyO1xuICAgIGluaXRpYWxSYXRlTW9udGhzOiBudW1iZXIgfCBudWxsO1xuICAgIGFkanVzdEZyZXE6IG51bWJlciB8IG51bGw7XG4gICAgaW50ZXJlc3RPbmx5OiBib29sZWFuO1xuICAgIGJlbmNoTWFyazogSW5kaWNlcyB8IG51bGw7XG4gICAgY2FwU3RydWN0dXJlOiBudW1iZXJbXSB8IG51bGw7XG4gICAgZmxvb3I6IG51bWJlciB8IG51bGw7XG59XG5cbi8qKlxuICogSW50ZXJmYWNlIHJlcHJlc2VudGluZyBhbiBlbnRyeSBpbiB0aGUgQW1vcnRpemF0aW9uIFRhYmxlLlxuICovXG5leHBvcnQgaW50ZXJmYWNlIEFtb3J0aXplZFBlcmlvZGljRmxvdyB7XG4gICAgcGVyaW9kOiBudW1iZXI7XG4gICAgcGF5bWVudDogbnVtYmVyO1xuICAgIHJhdGU6IG51bWJlcjtcbiAgICBpbnRlcmVzdDogbnVtYmVyO1xuICAgIHByaW5jaXBhbDogbnVtYmVyO1xuICAgIHBlcmlvZEVuZGluZ0JhbGFuY2U6IG51bWJlcjtcbn1cblxuLyoqXG4gKiBJbnRlcmZhY2UgcmVwcmVzZW50aW5nIE1vcnRnYWdlIFBheW1lbnQgZGV0YWlscy5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBNb3J0Z2FnZVBheW1lbnRzIHtcbiAgICBpbml0aWFsUGVyaW9kaWNQYXltZW50OiBudW1iZXI7XG4gICAgaW5pdGlhbEFkanVzdGVkUGVyaW9kaWNQYXltZW50OiBudW1iZXI7XG4gICAgbGlmZUNhcHBlZEFkanVzdGVkUGVyaW9kaWNQYXltZW50OiBudW1iZXI7XG4gICAgcmF0ZVByb2dyZXNzaW9uOiBudW1iZXJbXTtcbiAgICBwZXJpb2RpY1BheW1lbnRQcm9ncmVzc2lvbjogbnVtYmVyW107XG4gICAgdG90YWxJbnRlcmVzdDogbnVtYmVyO1xuICAgIGludGVyZXN0VG9QcmluY2lwYWxSYXRpbzogbnVtYmVyO1xuICAgIGFtb3J0aXphdGlvblRhYmxlOiBBbW9ydGl6ZWRQZXJpb2RpY0Zsb3dbXTtcbn1cblxuLyoqXG4gKiBUeXBlIHJlcHJlc2VudGluZyB2YXJpb3VzIE1vcnRnYWdlIFByb2dyYW1zLlxuICovXG5leHBvcnQgdHlwZSBNb3J0Z2FnZVByb2dyYW0gPVxuICAgIHwgXCIzMF9ZZWFyX0ZpeGVkXCJcbiAgICB8IFwiMTVfWWVhcl9GaXhlZFwiXG4gICAgfCBcIjNfMV9BUk1cIlxuICAgIHwgXCI1XzFfQVJNXCJcbiAgICB8IFwiN18xX0FSTVwiXG4gICAgfCBcIjEwXzFfQVJNXCJcbiAgICB8IFwiM18xX0ludGVyZXN0T25seVwiXG4gICAgfCBcIjVfMV9JbnRlcmVzdE9ubHlcIlxuICAgIHwgXCI3XzFfSW50ZXJlc3RPbmx5XCJcbiAgICB8IFwiMTBfMV9JbnRlcmVzdE9ubHlcIjsiLCAiZXhwb3J0ICogZnJvbSAnLi9hbW9ydGl6ZUxpZmVQYXltZW50cyc7XG5leHBvcnQgKiBmcm9tICcuL2Ftb3J0aXplUGVyaW9kaWNQYXltZW50cyc7XG5leHBvcnQgKiBmcm9tICcuL2NhbGN1bGF0ZVBlcmlvZGljUGF5bWVudCc7XG5leHBvcnQgKiBmcm9tICcuL21vcnRnYWdlUGF5bWVudCc7XG4iLCAiaW1wb3J0IHsgUHJvcGVydHkgfSBmcm9tICcuL3R5cGVzJztcbmltcG9ydCB7IGNyZWF0ZVByb3BlcnR5IH0gZnJvbSAnLi9jcmVhdGVQcm9wZXJ0eSc7XG5cbmV4cG9ydCB7IFByb3BlcnR5LCBjcmVhdGVQcm9wZXJ0eSB9OyIsICJpbXBvcnQgeyBQcm9wZXJ0eVR5cGUgfSBmcm9tICcuLi9jb21tb24vdHlwZXMnO1xuXG4vKipcbiAqIEludGVyZmFjZSByZXByZXNlbnRpbmcgYSBQcm9wZXJ0eS5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBQcm9wZXJ0eSBleHRlbmRzIFByb3BlcnR5SW5wdXQge1xuICAgIGFkZHJlc3M6IHN0cmluZztcbiAgICBtb250aGx5VGF4OiBudW1iZXI7XG4gICAgbW9udGhseUluc3VyYW5jZTogbnVtYmVyO1xuICAgIHByaWNlUGVyU3FmdDogbnVtYmVyO1xufVxuXG4vKipcbiAqIEludGVyZmFjZSByZXByZXNlbnRpbmcgaW5wdXQgZGF0YSBmb3IgY3JlYXRpbmcgYSBQcm9wZXJ0eS5cbiAqL1xuZXhwb3J0IGludGVyZmFjZSBQcm9wZXJ0eUlucHV0IHtcbiAgICBpZDogc3RyaW5nO1xuICAgIHN0cmVldDogc3RyaW5nO1xuICAgIGFwdD86IHN0cmluZztcbiAgICBjaXR5OiBzdHJpbmc7XG4gICAgc3RhdGU6IHN0cmluZztcbiAgICB6aXBDb2RlOiBzdHJpbmc7XG4gICAgdHlwZTogUHJvcGVydHlUeXBlO1xuICAgIGZhaXJWYWx1ZTogbnVtYmVyO1xuICAgIGFza2luZ1ByaWNlOiBudW1iZXI7XG4gICAgc3FmdDogbnVtYmVyO1xuICAgIGJlZHJvb21zOiBudW1iZXIgfCBudWxsO1xuICAgIGJhdGhyb29tczogbnVtYmVyIHwgbnVsbDtcbiAgICBtb250aGx5SE9BOiBudW1iZXIgfCBudWxsO1xuICAgIGFubnVhbFRheDogbnVtYmVyO1xuICAgIG1vbnRobHlSZW50OiBudW1iZXI7XG4gICAgYW5udWFsQXBwcmVjaWF0aW9uOiBudW1iZXI7XG4gICAgYW5udWFsSW5zdXJhbmNlOiBudW1iZXI7XG59ICIsICJpbXBvcnQgeyBQcm9wZXJ0eSwgUHJvcGVydHlJbnB1dCB9IGZyb20gJy4vdHlwZXMnO1xuaW1wb3J0IHsgZm9ybWF0QWRkcmVzcyB9IGZyb20gJy4uL2NvbW1vbi91dGlscyc7XG5cbmV4cG9ydCBjb25zdCBjcmVhdGVQcm9wZXJ0eSA9IChwcm9wZXJ0eUlucHV0OiBQcm9wZXJ0eUlucHV0KTogUHJvcGVydHkgPT4ge1xuICAgIGNvbnN0IHtcbiAgICAgICAgc3RyZWV0LFxuICAgICAgICBhcHQsXG4gICAgICAgIGNpdHksXG4gICAgICAgIHN0YXRlLFxuICAgICAgICB6aXBDb2RlLFxuICAgICAgICBhbm51YWxUYXgsXG4gICAgICAgIGFza2luZ1ByaWNlLFxuICAgICAgICBzcWZ0LFxuICAgICAgICBmYWlyVmFsdWUsXG4gICAgICAgIGFubnVhbEluc3VyYW5jZSxcbiAgICB9ID0gcHJvcGVydHlJbnB1dDtcblxuICAgIGNvbnN0IGFkZHJlc3MgPSBmb3JtYXRBZGRyZXNzKHN0cmVldCwgYXB0LCBjaXR5LCBzdGF0ZSwgemlwQ29kZSk7XG4gICAgY29uc3QgbW9udGhseVRheCA9IGFubnVhbFRheCAvIDEyO1xuICAgIGNvbnN0IHByaWNlUGVyU3FmdCA9IGFza2luZ1ByaWNlIC8gc3FmdDtcbiAgICBjb25zdCBtb250aGx5SW5zdXJhbmNlID0gYW5udWFsSW5zdXJhbmNlIC8gMTI7XG5cbiAgICByZXR1cm4ge1xuICAgICAgICBhZGRyZXNzLFxuICAgICAgICBtb250aGx5VGF4LFxuICAgICAgICBwcmljZVBlclNxZnQsXG4gICAgICAgIG1vbnRobHlJbnN1cmFuY2UsXG4gICAgICAgIC4uLnByb3BlcnR5SW5wdXQsXG4gICAgICAgIGZhaXJWYWx1ZTogZmFpclZhbHVlID8/IGFza2luZ1ByaWNlLFxuICAgIH07XG59OyAiLCAiLy8gUGF0aDogc3JjL2xpYi9jb21tb24vdXRpbHMudHNcbi8vIERlc2NyaXB0aW9uOiBDb21tb24gdXRpbGl0eSBmdW5jdGlvbnNcblxuLyoqXG4gKiBGb3JtYXRzIGFuIGFkZHJlc3Mgc3RyaW5nLlxuICogQHBhcmFtIHN0cmVldCAtIFN0cmVldCBhZGRyZXNzXG4gKiBAcGFyYW0gYXB0IC0gQXBhcnRtZW50IG51bWJlciAob3B0aW9uYWwpXG4gKiBAcGFyYW0gY2l0eSAtIENpdHkgbmFtZVxuICogQHBhcmFtIHN0YXRlIC0gU3RhdGUgYWJicmV2aWF0aW9uXG4gKiBAcGFyYW0gemlwQ29kZSAtIFpJUCBjb2RlXG4gKiBAcmV0dXJucyBGb3JtYXR0ZWQgYWRkcmVzcyBzdHJpbmdcbiAqL1xuZXhwb3J0IGNvbnN0IGZvcm1hdEFkZHJlc3MgPSAoXG4gICAgc3RyZWV0OiBzdHJpbmcsXG4gICAgYXB0OiBzdHJpbmcgfCB1bmRlZmluZWQsXG4gICAgY2l0eTogc3RyaW5nLFxuICAgIHN0YXRlOiBzdHJpbmcsXG4gICAgemlwQ29kZTogc3RyaW5nXG4pOiBzdHJpbmcgPT4ge1xuICAgIHJldHVybiBgJHtzdHJlZXR9JHthcHQgPyBgICR7YXB0fWAgOiAnJ30sICR7Y2l0eX0sICR7c3RhdGV9ICR7emlwQ29kZX1gO1xufTsiLCAiZXhwb3J0ICogZnJvbSAnLi9jcmVhdGVEZWFsJztcbmV4cG9ydCAqIGZyb20gJy4vdHlwZXMnO1xuIiwgImltcG9ydCB7IGNyZWF0ZU1vcnRnYWdlIH0gZnJvbSAnLi4vbW9ydGdhZ2VzL2NyZWF0ZU1vcnRnYWdlJztcbi8vIGltcG9ydCB7IEludmVzdG9yIH0gZnJvbSAnLi4vaW52ZXN0b3JzJztcbi8vIGltcG9ydCB7IE9jY3VwYW5jeVR5cGUgfSBmcm9tICcuLi9jb21tb24vdHlwZXMnO1xuaW1wb3J0IHsgTW9ydGdhZ2UgfSBmcm9tICcuLi9tb3J0Z2FnZXMnO1xuLy8gaW1wb3J0IHsgUHJvcGVydHkgfSBmcm9tICcuLi9wcm9wZXJ0aWVzJztcbmltcG9ydCB7IERlYWwsIERlYWxJbnB1dCB9IGZyb20gJy4vdHlwZXMnO1xuXG5cblxuZXhwb3J0IGNvbnN0IGNyZWF0ZURlYWwgPSAoZGVhbElucHV0OiBEZWFsSW5wdXQpOiBEZWFsID0+IHtcbiAgICBjb25zdCB7XG4gICAgICAgIGludmVzdG9yLFxuICAgICAgICBwdXJjaGFzZVByb3BlcnR5LFxuICAgICAgICBjb2xsYXRlcmFsUHJvcGVydHksXG4gICAgICAgIGxvYW5Ub1ZhbHVlLFxuICAgICAgICBkZWZhdWx0SW50ZXJlc3RSYXRlLFxuICAgICAgICBtb3J0Z2FnZVByb2dyYW0sXG4gICAgICAgIG1hbmFnZW1lbnRQY3RGZWUsXG4gICAgICAgIGNsb3NpbmdDb3N0LFxuICAgICAgICBvY2N1cGFuY3ksXG4gICAgfSA9IGRlYWxJbnB1dDtcblxuICAgIGNvbnN0IGxvYW5BbW91bnQgPSBjb2xsYXRlcmFsUHJvcGVydHkuYXNraW5nUHJpY2UgKiBsb2FuVG9WYWx1ZTtcbiAgICBjb25zdCBkb3duUGF5bWVudCA9IHB1cmNoYXNlUHJvcGVydHkuYXNraW5nUHJpY2UgLSBsb2FuQW1vdW50O1xuXG4gICAgY29uc3QgaW52ZXN0b3JJbnRlcmVzdFJhdGU6IG51bWJlciB8IHVuZGVmaW5lZCA9XG4gICAgICAgIGludmVzdG9yLnF1YWxpZmllZE1vcnRnYWdlUmF0ZT8uW29jY3VwYW5jeV0/Llttb3J0Z2FnZVByb2dyYW1dPy5pbnRlcmVzdFJhdGU7XG5cbiAgICBjb25zdCBpbnRlcmVzdFJhdGU6IG51bWJlciA9IGludmVzdG9ySW50ZXJlc3RSYXRlID8gaW52ZXN0b3JJbnRlcmVzdFJhdGUgOiBkZWZhdWx0SW50ZXJlc3RSYXRlO1xuXG4gICAgY29uc3QgbW9ydGdhZ2U6IE1vcnRnYWdlID0gY3JlYXRlTW9ydGdhZ2Uoe1xuICAgICAgICBsb2FuQW1vdW50LFxuICAgICAgICBpbnRlcmVzdFJhdGUsXG4gICAgICAgIG1vcnRnYWdlUHJvZ3JhbSxcbiAgICB9KTtcblxuICAgIGNvbnN0IG1vbnRobHlIT0E6IG51bWJlciA9IHB1cmNoYXNlUHJvcGVydHkubW9udGhseUhPQSA/IHB1cmNoYXNlUHJvcGVydHkubW9udGhseUhPQSA6IDA7XG4gICAgY29uc3QgbW9udGhseVRheDogbnVtYmVyID0gcHVyY2hhc2VQcm9wZXJ0eS5tb250aGx5VGF4O1xuICAgIGNvbnN0IG1vbnRobHlJbnN1cmFuY2U6IG51bWJlciA9IHB1cmNoYXNlUHJvcGVydHkubW9udGhseUluc3VyYW5jZTtcbiAgICBjb25zdCBtb250aGx5RXNjcm93OiBudW1iZXIgPSBtb3J0Z2FnZS5pbml0aWFsUGVyaW9kaWNQYXltZW50ICsgbW9udGhseVRheCArIG1vbnRobHlJbnN1cmFuY2U7XG4gICAgY29uc3QgbW9udGhseVByb3BlcnR5RXhwZW5zZTogbnVtYmVyID0gbW9udGhseUVzY3JvdyArIG1vbnRobHlIT0E7XG4gICAgY29uc3QgbW9udGhseVByb3BlcnR5SW5jb21lOiBudW1iZXIgPSBwdXJjaGFzZVByb3BlcnR5Lm1vbnRobHlSZW50ICogKDEgLSBtYW5hZ2VtZW50UGN0RmVlKTtcbiAgICBjb25zdCBkaXNjb3VudGVkUHJvcGVydHlJbmNvbWU6IG51bWJlciA9IChtb250aGx5UHJvcGVydHlJbmNvbWUgKiAxMCkgLyAxMjtcbiAgICBjb25zdCBwb3N0RGVhbE92ZXJhbGxGaXhlZEV4cGVuc2U6IG51bWJlciA9IGludmVzdG9yLm1vbnRobHlGaXhlZEV4cGVuc2UgKyBtb250aGx5UHJvcGVydHlFeHBlbnNlO1xuICAgIGNvbnN0IHBvc3REZWFsT3ZlcmFsbE1vbnRobHlJbmNvbWU6IG51bWJlciA9IGludmVzdG9yLm1vbnRobHlQb3N0VGF4SW5jb21lICsgZGlzY291bnRlZFByb3BlcnR5SW5jb21lO1xuICAgIGNvbnN0IHBvc3REZWFsT3ZlcmFsbE1vbnRobHlTYXZpbmdzOiBudW1iZXIgPVxuICAgICAgICBwb3N0RGVhbE92ZXJhbGxNb250aGx5SW5jb21lIC0gcG9zdERlYWxPdmVyYWxsRml4ZWRFeHBlbnNlIC0gaW52ZXN0b3IubW9udGhseVZhcmlhYmxlRXhwZW5zZTtcbiAgICBjb25zdCBwb3N0RGVhbENhc2g6IG51bWJlciA9IGludmVzdG9yLmNhc2ggLSBkb3duUGF5bWVudCAtIGNsb3NpbmdDb3N0O1xuICAgIGNvbnN0IHBvc3REZWFsQ2FzaFBlckVzY3Jvd0luTW9udGhzOiBudW1iZXIgPSBwb3N0RGVhbENhc2ggLyBtb250aGx5RXNjcm93O1xuICAgIGNvbnN0IGFubnVhbFBlcmNlbnRSYXRlOiBudW1iZXIgPVxuICAgICAgICAoKGNsb3NpbmdDb3N0ICsgbW9ydGdhZ2UudG90YWxJbnRlcmVzdCkgLyBsb2FuQW1vdW50KSAvIG1vcnRnYWdlLmFtb3J0aXphdGlvblRhYmxlLmxlbmd0aCAqIDEwMDtcbiAgICBjb25zdCBub0luY29tZVBheW1lbnRTdXJ2aXZpbmdNb250aHM6IG51bWJlciA9IHBvc3REZWFsQ2FzaCAvIHBvc3REZWFsT3ZlcmFsbEZpeGVkRXhwZW5zZTtcbiAgICBjb25zdCBub0luY29tZUxpZmVTdXJ2aXZpbmdNb250aHM6IG51bWJlciA9XG4gICAgICAgIHBvc3REZWFsQ2FzaCAvIChwb3N0RGVhbE92ZXJhbGxGaXhlZEV4cGVuc2UgKyBpbnZlc3Rvci5tb250aGx5VmFyaWFibGVFeHBlbnNlKTtcblxuICAgIHJldHVybiB7XG4gICAgICAgIG1vcnRnYWdlLFxuICAgICAgICBkb3duUGF5bWVudCxcbiAgICAgICAgYW5udWFsUGVyY2VudFJhdGUsXG4gICAgICAgIG1vbnRobHlQcm9wZXJ0eUluY29tZSxcbiAgICAgICAgZGlzY291bnRlZFByb3BlcnR5SW5jb21lLFxuICAgICAgICBtb250aGx5UHJvcGVydHlFeHBlbnNlLFxuICAgICAgICBwb3N0RGVhbE92ZXJhbGxGaXhlZEV4cGVuc2UsXG4gICAgICAgIHBvc3REZWFsT3ZlcmFsbE1vbnRobHlJbmNvbWUsXG4gICAgICAgIHBvc3REZWFsT3ZlcmFsbE1vbnRobHlTYXZpbmdzLFxuICAgICAgICBwb3N0RGVhbENhc2gsXG4gICAgICAgIHBvc3REZWFsQ2FzaFBlckVzY3Jvd0luTW9udGhzLFxuICAgICAgICBub0luY29tZVBheW1lbnRTdXJ2aXZpbmdNb250aHMsXG4gICAgICAgIG5vSW5jb21lTGlmZVN1cnZpdmluZ01vbnRocyxcbiAgICAgICAgLi4uZGVhbElucHV0LFxuICAgIH07XG59OyAiLCAiaW1wb3J0IHsgSW52ZXN0b3IgfSBmcm9tICcuLi9pbnZlc3RvcnMnO1xuaW1wb3J0IHsgUHJvcGVydHkgfSBmcm9tICcuLi9wcm9wZXJ0aWVzJztcbmltcG9ydCB7IE1vcnRnYWdlLCBNb3J0Z2FnZVByb2dyYW0gfSBmcm9tICcuLi9tb3J0Z2FnZXMnO1xuaW1wb3J0IHsgT2NjdXBhbmN5VHlwZSB9IGZyb20gJy4uL2NvbW1vbi90eXBlcyc7XG5cbmV4cG9ydCBpbnRlcmZhY2UgRGVhbCBleHRlbmRzIERlYWxJbnB1dCB7XG4gICAgbW9ydGdhZ2U6IE1vcnRnYWdlO1xuICAgIGRvd25QYXltZW50OiBudW1iZXI7XG4gICAgbW9udGhseVByb3BlcnR5RXhwZW5zZTogbnVtYmVyO1xuICAgIG1vbnRobHlQcm9wZXJ0eUluY29tZTogbnVtYmVyO1xuICAgIGRpc2NvdW50ZWRQcm9wZXJ0eUluY29tZTogbnVtYmVyO1xuICAgIHBvc3REZWFsT3ZlcmFsbEZpeGVkRXhwZW5zZTogbnVtYmVyO1xuICAgIHBvc3REZWFsT3ZlcmFsbE1vbnRobHlJbmNvbWU6IG51bWJlcjtcbiAgICBwb3N0RGVhbE92ZXJhbGxNb250aGx5U2F2aW5nczogbnVtYmVyO1xuICAgIHBvc3REZWFsQ2FzaDogbnVtYmVyO1xuICAgIHBvc3REZWFsQ2FzaFBlckVzY3Jvd0luTW9udGhzOiBudW1iZXI7XG4gICAgYW5udWFsUGVyY2VudFJhdGU6IG51bWJlcjtcbiAgICBub0luY29tZVBheW1lbnRTdXJ2aXZpbmdNb250aHM6IG51bWJlcjtcbiAgICBub0luY29tZUxpZmVTdXJ2aXZpbmdNb250aHM6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBEZWFsSW5wdXQge1xuICAgIGludmVzdG9yOiBJbnZlc3RvcjtcbiAgICBjb2xsYXRlcmFsUHJvcGVydHk6IFByb3BlcnR5O1xuICAgIGxvYW5Ub1ZhbHVlOiBudW1iZXI7XG4gICAgcHVyY2hhc2VQcm9wZXJ0eTogUHJvcGVydHk7XG4gICAgY2xvc2luZ0Nvc3Q6IG51bWJlcjtcbiAgICBtYW5hZ2VtZW50UGN0RmVlOiBudW1iZXI7XG4gICAgZGVmYXVsdEludGVyZXN0UmF0ZTogbnVtYmVyO1xuICAgIG1vcnRnYWdlUHJvZ3JhbTogTW9ydGdhZ2VQcm9ncmFtO1xuICAgIG9jY3VwYW5jeTogT2NjdXBhbmN5VHlwZTtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBDbG9zaW5nQ29zdCB7XG4gICAgbGVuZGVyRmVlczogTGVuZGVyRmVlcztcbiAgICB0aXRsZUZlZXM6IFRpdGxlRmVlcztcbiAgICBnb3Zlcm5tZW50RmVlczogR292ZXJubWVudEZlZXM7XG4gICAgcHJlcGFpZEZlZXM6IFByZXBhaWRGZWVzO1xuICAgIGJ1eWVyRmVlczogQnV5ZXJGZWVzO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIExlbmRlckZlZXMge1xuICAgIGFwcGxpY2F0aW9uRmVlOiBudW1iZXI7XG4gICAgYXBwcmFpc2Fsc0ZlZTogbnVtYmVyO1xuICAgIGNyZWRpdFJlcG9ydEZlZTogbnVtYmVyO1xuICAgIHRheFNlcnZpY2VGZWU6IG51bWJlcjtcbiAgICBmbG9vZENlcnRGZWU6IG51bWJlcjtcbiAgICBidWlsZGluZ1F1ZXN0aW9uYWlyZUZlZTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFRpdGxlRmVlcyB7XG4gICAgY2xvc2luZ1NlcnZpY2VMZXR0ZXI6IG51bWJlcjtcbiAgICBlRG9jQW5kV2lyZUZlZTogbnVtYmVyO1xuICAgIGVuZG9yc2VtZW50RmVlOiBudW1iZXI7XG4gICAgbWlsZWFnZU5vdGFyeUFuZE92ZXJuaWdodEZlZTogbnVtYmVyO1xuICAgIG1vcnRnYWdlUGF5b2ZmU2VydmljZUZlZTogbnVtYmVyO1xuICAgIG5vdGljZU9mU2V0dGxlbWVudEZpbGluZ0ZlZTogbnVtYmVyO1xuICAgIHNldHRsZW1lbnRGZWU6IG51bWJlcjtcbiAgICBsZW5kZXJzVGl0bGVJbnN1cmFuY2VGZWU6IG51bWJlcjtcbiAgICBzZWFyY2hlc0FuZEV4YW1zRmVlOiBudW1iZXI7XG4gICAgdHJhbnNhY3Rpb25NYW5hZ2VtZW50RmVlOiBudW1iZXI7XG59XG5cbmV4cG9ydCBpbnRlcmZhY2UgR292ZXJubWVudEZlZXMge1xuICAgIHJlY29yZGluZ0ZlZTogbnVtYmVyO1xufVxuXG5leHBvcnQgaW50ZXJmYWNlIFByZXBhaWRGZWVzIHtcbiAgICBob21lb3duZXJJbnN1cmFuY2VQcmVtaXVtOiBudW1iZXI7XG4gICAgcHJlcGFpZEludGVyZXN0OiBudW1iZXI7XG4gICAgcHJvcGVydHlUYXg6IG51bWJlcjtcbn1cblxuZXhwb3J0IGludGVyZmFjZSBCdXllckZlZXMge1xuICAgIHJlYWxFc3RhdGVDb21taXNzaW9uRmVlOiBudW1iZXI7XG4gICAgYXR0b3JuZXlGZWU6IG51bWJlcjtcbiAgICBvd25lclRpdGxlSW5zdXJhbmNlRmVlOiBudW1iZXI7XG59IiwgImltcG9ydCAqIGFzIGNvZGEgZnJvbSBcIkBjb2RhaHEvcGFja3Mtc2RrXCI7XG5cbi8vIEJvcnJvd2VyIFNjaGVtYVxuZXhwb3J0IGNvbnN0IEJvcnJvd2VyU2NoZW1hID0gY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGlkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgICBuYW1lOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICBlbWFpbDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICB9LFxuICAgIGRpc3BsYXlQcm9wZXJ0eTogXCJuYW1lXCIsXG4gICAgaWRQcm9wZXJ0eTogXCJpZFwiLFxufSk7XG5cblxuLy8gTG9hbiBTY2hlbWFcbmV4cG9ydCBjb25zdCBMb2FuU2NoZW1hID0gY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIGlkOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgIH0sXG4gICAgZGlzcGxheVByb3BlcnR5OiBcImlkXCIsXG59KTtcblxuXG4vLyBQcm9wZXJ0eSBTY2hlbWFcbmV4cG9ydCBjb25zdCBQcm9wZXJ0eVNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gICAgcHJvcGVydGllczoge1xuICAgICAgICBhZGRyZXNzOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICBhc2tpbmdQcmljZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgc3FmdDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgbW9udGhseVJlbnQ6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIG1vbnRobHlUYXg6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIG1vbnRobHlJbnN1cmFuY2U6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIHByaWNlUGVyU3FmdDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICB9LFxuICAgIGRpc3BsYXlQcm9wZXJ0eTogXCJhZGRyZXNzXCIsXG59KTtcblxuXG4vLyBNb3J0Z2FnZSBTY2hlbWFcbmV4cG9ydCBjb25zdCBNb3J0Z2FnZVNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gICAgcHJvcGVydGllczoge1xuICAgICAgICBsb2FuQW1vdW50OiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgICBpbnRlcmVzdFJhdGU6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIG1vcnRnYWdlUHJvZ3JhbTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5TdHJpbmcgfSxcbiAgICAgICAgaW5pdGlhbFBlcmlvZGljUGF5bWVudDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgdG90YWxJbnRlcmVzdDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICB9LFxuICAgIGRpc3BsYXlQcm9wZXJ0eTogXCJsb2FuQW1vdW50XCIsXG59KTtcblxuXG4vLyBJbnZlc3RvciBTY2hlbWFcbmV4cG9ydCBjb25zdCBJbnZlc3RvclNjaGVtYSA9IGNvZGEubWFrZU9iamVjdFNjaGVtYSh7XG4gICAgcHJvcGVydGllczoge1xuICAgICAgICBuYW1lOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLlN0cmluZyB9LFxuICAgICAgICBjYXNoOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgICBtb250aGx5SW5jb21lOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgICBtb250aGx5RXhwZW5zZXM6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgfSxcbiAgICBkaXNwbGF5UHJvcGVydHk6IFwibmFtZVwiLFxufSk7XG5cblxuLy8gRGVhbCBTY2hlbWFcbmV4cG9ydCBjb25zdCBEZWFsU2NoZW1hID0gY29kYS5tYWtlT2JqZWN0U2NoZW1hKHtcbiAgICBwcm9wZXJ0aWVzOiB7XG4gICAgICAgIG1vcnRnYWdlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk9iamVjdCwgcHJvcGVydGllczogTW9ydGdhZ2VTY2hlbWEucHJvcGVydGllcyB9LFxuICAgICAgICBkb3duUGF5bWVudDogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgbW9udGhseVByb3BlcnR5RXhwZW5zZTogeyB0eXBlOiBjb2RhLlZhbHVlVHlwZS5OdW1iZXIgfSxcbiAgICAgICAgbW9udGhseVByb3BlcnR5SW5jb21lOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgICAgICBwb3N0RGVhbENhc2g6IHsgdHlwZTogY29kYS5WYWx1ZVR5cGUuTnVtYmVyIH0sXG4gICAgICAgIGFubnVhbFBlcmNlbnRSYXRlOiB7IHR5cGU6IGNvZGEuVmFsdWVUeXBlLk51bWJlciB9LFxuICAgIH0sXG4gICAgZGlzcGxheVByb3BlcnR5OiBcInBvc3REZWFsQ2FzaFwiLFxufSk7XG5cbiIsICIvLyBTdHJhdGVneSBQYXR0ZXJuIGZvciBOdW1iZXIgRm9ybWF0dGluZ1xuZXhwb3J0IGNsYXNzIE51bWJlckZvcm1hdHRlclN0cmF0ZWd5IHtcbiAgICBmb3JtYXQoX3ZhbHVlOiBudW1iZXIsIF9kZWNpbWFscz86IG51bWJlcik6IHN0cmluZyB7XG4gICAgICAgIHRocm93IG5ldyBFcnJvcihcIlRoaXMgbWV0aG9kIHNob3VsZCBiZSBvdmVycmlkZGVuXCIpO1xuICAgIH1cbn1cblxuZXhwb3J0IGNsYXNzIEN1cnJlbmN5Rm9ybWF0dGVyIGV4dGVuZHMgTnVtYmVyRm9ybWF0dGVyU3RyYXRlZ3kge1xuICAgIGZvcm1hdCh2YWx1ZTogbnVtYmVyLCBkZWNpbWFsczogbnVtYmVyID0gMik6IHN0cmluZyB7XG4gICAgICAgIHJldHVybiBuZXcgSW50bC5OdW1iZXJGb3JtYXQoJ2VuLVVTJywge1xuICAgICAgICAgICAgc3R5bGU6ICdjdXJyZW5jeScsXG4gICAgICAgICAgICBjdXJyZW5jeTogJ1VTRCcsXG4gICAgICAgICAgICBtaW5pbXVtRnJhY3Rpb25EaWdpdHM6IGRlY2ltYWxzLFxuICAgICAgICAgICAgbWF4aW11bUZyYWN0aW9uRGlnaXRzOiBkZWNpbWFscyxcbiAgICAgICAgfSkuZm9ybWF0KHZhbHVlKTtcbiAgICB9XG59XG5cbmV4cG9ydCBjbGFzcyBQZXJjZW50YWdlRm9ybWF0dGVyIGV4dGVuZHMgTnVtYmVyRm9ybWF0dGVyU3RyYXRlZ3kge1xuICAgIGZvcm1hdCh2YWx1ZTogbnVtYmVyKTogc3RyaW5nIHtcbiAgICAgICAgcmV0dXJuIG5ldyBJbnRsLk51bWJlckZvcm1hdCgnZW4tVVMnLCB7XG4gICAgICAgICAgICBzdHlsZTogJ3BlcmNlbnQnLFxuICAgICAgICAgICAgbWluaW11bUZyYWN0aW9uRGlnaXRzOiAyLFxuICAgICAgICAgICAgbWF4aW11bUZyYWN0aW9uRGlnaXRzOiAyLFxuICAgICAgICB9KS5mb3JtYXQodmFsdWUpO1xuICAgIH1cbn1cblxuZXhwb3J0IGNsYXNzIFN0YW5kYXJkTnVtYmVyRm9ybWF0dGVyIGV4dGVuZHMgTnVtYmVyRm9ybWF0dGVyU3RyYXRlZ3kge1xuICAgIGZvcm1hdCh2YWx1ZTogbnVtYmVyLCBkZWNpbWFsczogbnVtYmVyID0gMik6IHN0cmluZyB7XG4gICAgICAgIHJldHVybiBuZXcgSW50bC5OdW1iZXJGb3JtYXQoJ2VuLVVTJywge1xuICAgICAgICAgICAgbWluaW11bUZyYWN0aW9uRGlnaXRzOiBkZWNpbWFscyxcbiAgICAgICAgICAgIG1heGltdW1GcmFjdGlvbkRpZ2l0czogZGVjaW1hbHMsXG4gICAgICAgIH0pLmZvcm1hdCh2YWx1ZSk7XG4gICAgfVxufVxuXG4vLyBGb3JtYXR0ZXIgSW5zdGFuY2VzXG5leHBvcnQgY29uc3QgY3VycmVuY3lGb3JtYXR0ZXIgPSBuZXcgQ3VycmVuY3lGb3JtYXR0ZXIoKTtcbmV4cG9ydCBjb25zdCBwZXJjZW50YWdlRm9ybWF0dGVyID0gbmV3IFBlcmNlbnRhZ2VGb3JtYXR0ZXIoKTtcbmV4cG9ydCBjb25zdCBzdGFuZGFyZE51bWJlckZvcm1hdHRlciA9IG5ldyBTdGFuZGFyZE51bWJlckZvcm1hdHRlcigpO1xuXG4vLyBDb250ZXh0IGNsYXNzXG5leHBvcnQgY2xhc3MgTnVtYmVyRm9ybWF0Q29udGV4dCB7XG4gICAgcHJpdmF0ZSBzdHJhdGVneTogTnVtYmVyRm9ybWF0dGVyU3RyYXRlZ3k7XG5cbiAgICBjb25zdHJ1Y3RvcihzdHJhdGVneTogTnVtYmVyRm9ybWF0dGVyU3RyYXRlZ3kpIHtcbiAgICAgICAgdGhpcy5zdHJhdGVneSA9IHN0cmF0ZWd5O1xuICAgIH1cblxuICAgIHNldFN0cmF0ZWd5KHN0cmF0ZWd5OiBOdW1iZXJGb3JtYXR0ZXJTdHJhdGVneSkge1xuICAgICAgICB0aGlzLnN0cmF0ZWd5ID0gc3RyYXRlZ3k7XG4gICAgfVxuXG4gICAgZXhlY3V0ZVN0cmF0ZWd5KHZhbHVlOiBudW1iZXIsIGRlY2ltYWxzPzogbnVtYmVyKTogc3RyaW5nIHtcbiAgICAgICAgcmV0dXJuIHRoaXMuc3RyYXRlZ3kuZm9ybWF0KHZhbHVlLCBkZWNpbWFscyk7XG4gICAgfVxufSJdLAogICJtYXBwaW5ncyI6ICI7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7Ozs7O0FBQUE7QUFBQSwwREFBQUEsVUFBQUMsU0FBQTtBQUFBO0FBa0VBLFFBQUlDLG1CQUFrQixnQ0FBUyxNQUFNO0FBQ3BDLFVBQUksUUFBUSxRQUFXO0FBQ3RCLGdCQUFPLG9CQUFJLEtBQUssR0FBRSxRQUFRO0FBQUEsTUFDM0I7QUFHQSxXQUFLLElBQUk7QUFDVCxXQUFLLElBQUk7QUFDVCxXQUFLLFdBQVc7QUFDaEIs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aUIsZ0JBQVU7QUFBQSxFQUMzQixTQUFTLGVBQWdCLENBQUMsUUFBUSxXQUFXLENBQUMsR0FBRyxTQUFTO0FBQ3hELFVBQU0sbUJBQW1CLElBQUksb0JBQW9CLGlCQUFpQjtBQUNsRSxXQUFPLGlCQUFpQixnQkFBZ0IsUUFBUSxRQUFRO0FBQUEsRUFDMUQ7QUFDRixDQUFDO0FBRUQsS0FBSyxXQUFXO0FBQUEsRUFDZCxNQUFNO0FBQUEsRUFDTixhQUFhO0FBQUEsRUFDYixZQUFZO0FBQUEsSUFDTCxvQkFBYztBQUFBLE1BQ2pCLE1BQVcsb0JBQWM7QUFBQSxNQUN6QixNQUFNO0FBQUEsTUFDTixhQUFhO0FBQUEsSUFDZixDQUFDO0FBQUEsRUFDSDtBQUFBLEVBQ0EsWUFBaUIsZ0JBQVU7QUFBQSxFQUMzQixTQUFTLGVBQWdCLENBQUMsS0FBSyxHQUFHLFNBQVM7QUFDekMsVUFBTSxtQkFBbUIsSUFBSSxvQkFBb0IsbUJBQW1CO0FBQ3BFLFdBQU8saUJBQWlCLGdCQUFnQixLQUFLO0FBQUEsRUFDL0M7QUFDRixDQUFDOyIsCiAgIm5hbWVzIjogWyJleHBvcnRzIiwgIm1vZHVsZSIsICJNZXJzZW5uZVR3aXN0ZXIiLCAiZXhwb3J0cyIsICJQYWNrQ2F0ZWdvcnkiLCAiQXV0aGVudGljYXRpb25UeXBlIiwgIlBvc3RTZXR1cFR5cGUiLCAiVG9rZW5FeGNoYW5nZUNyZWRlbnRpYWxzTG9jYXRpb24iLCAiUmVzZXJ2ZWRBdXRoZW50aWNhdGlvbk5hbWVzIiwgIkZlYXR1cmVTZXQiLCAiUXVvdGFMaW1pdFR5cGUiLCAiU3luY0ludGVydmFsIiwgIkh0dHBTdGF0dXNDb2RlIiwgImV4cG9ydHMiLCAiVHlwZSIsICJQYXJhbWV0ZXJUeXBlIiwgIkNvbm5lY3Rpb25SZXF1aXJlbWVudCIsICJOZXR3b3JrQ29ubmVjdGlvbiIsICJQZXJtaXNzaW9uU3luY01vZGUiLCAiSW52b2NhdGlvbkVycm9yVHlwZSIsICJJbnZvY2F0aW9uU291cmNlIiwgIlByZWNhbm5lZERhdGVSYW5nZSIsICJPcHRpb25zVHlwZSIsICJUYWJsZVJvbGUiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJWYWx1ZVR5cGUiLCAiVmFsdWVIaW50VHlwZSIsICJDdXJyZW5jeUZvcm1hdCIsICJTY2FsZUljb25TZXQiLCAiRW1haWxEaXNwbGF5VHlwZSIsICJMaW5rRGlzcGxheVR5cGUiLCAiSW1hZ2VPdXRsaW5lIiwgIkltYWdlQ29ybmVyU3R5bGUiLCAiSW1hZ2VTaGFwZVN0eWxlIiwgIkR1cmF0aW9uVW5pdCIsICJJbmRleGluZ1N0cmF0ZWd5IiwgIlByaW5jaXBhbFR5cGUiLCAiUGVybWlzc2lvblR5cGUiLCAiQXR0cmlidXRpb25Ob2RlVHlwZSIsICJtYWtlT2JqZWN0U2NoZW1hIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNsb25lIiwgInBhcmVudCIsICJkZXB0aCIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJjb25jYXR0eSIsICJzbGljeSIsICJFbXB0eSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJ1bmRlZmluZWQiLCAiZG9FdmFsIiwgInN0cmluZ1RvUGF0aCIsICJnZXRCYXNlSW50cmluc2ljIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImhhc1Byb3BlcnR5RGVzY3JpcHRvcnMiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiYXBwbHlCaW5kIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImNvbXBhY3RRdWV1ZSIsICJhcnJheVRvT2JqZWN0IiwgIm1lcmdlIiwgImVuY29kZSIsICJjb21wYWN0IiwgImlzUmVnRXhwIiwgImlzQnVmZmVyIiwgImNvbWJpbmUiLCAibWF5YmVNYXAiLCAiZXhwb3J0cyIsICJtb2R1bGUiLCAiaXNOb25OdWxsaXNoUHJpbWl0aXZlIiwgInN0cmluZ2lmeSIsICJ2YWx1ZSIsICJub3JtYWxpemVTdHJpbmdpZnlPcHRpb25zIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgIm5vcm1hbGl6ZVBhcnNlT3B0aW9ucyIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgIm1vZHVsZSIsICJleHBvcnRzIiwgImV4cG9ydHMiLCAibW9kdWxlIiwgImV4cG9ydHMiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIm1ha2VQYXJhbWV0ZXIiLCAiVXBkYXRlT3V0Y29tZSIsICJleHBvcnRzIiwgIm5ld1BhY2siLCAicmVxdWlyZV9zY2hlbWEiLCAiZXhwb3J0cyIsICJleHBvcnRzIiwgIlN2Z0NvbnN0YW50cyIsICJleHBvcnRzIiwgImNvZGEiLCAiYW1vcnRpemF0aW9uQ29udGV4dCJdCn0K
