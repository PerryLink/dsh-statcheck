# dsh-statcheck

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE) [![Node](https://img.shields.io/badge/node-%5E22.19.0%20%7C%7C%20%3E%3D24.9.0-brightgreen.svg)]() [![DSH plugin](https://img.shields.io/badge/dsh--plugin-✅-green)](https://github.com/topics/dsh-plugin)

[简体中文](README.md) · [繁體中文](README-zh-TW.md) · [English](README-en.md) · [日本語](README-ja.md) · [한국어](README-ko.md) · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

**APA-शैली में रिपोर्ट किए गए t, F, χ², r, और z सांख्यिकी से p-मानों की पुनः गणना करें, राउंडिंग या निर्णय विसंगतियों को फ़्लैग करें, और REP साक्ष्य के साथ SARIF 2.1.0 रिपोर्ट उत्सर्जित करें।**

![dsh-statcheck tool-result card in DeepSeek Harness Web UI](docs/assets/dsh-statcheck-tool-card-2026-12-13.png)

<!-- automd:compat -->
DSH `>=0.4.0-rc.1 <0.5.0-0` · Node `^22.19.0 || >=24.9.0` · Apache-2.0 · शून्य रनटाइम निर्भरताएँ
<!-- /automd:compat -->

<!-- automd:npm-downloads -->
> npm कुल डाउनलोड: **3,887** (2026-11-08 से 2026-12-21, [आधिकारिक API](https://api.npmjs.org/downloads/point/2026-11-08:2026-12-21/dsh-statcheck); npm आधिकारिक गणना, CI/मिरर/बॉट सहित)
<!-- /automd:npm-downloads -->

## अवलोकन

`dsh-statcheck` पांडुलिपियों में APA-शैली की सांख्यिकीय रिपोर्टों (`t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, और `z`) को स्कैन करता है, बिना किसी बाहरी निर्भरता के स्थानीय रूप से सटीक p-मानों की पुनः गणना करता है, रिपोर्ट की गई सार्थकता के विरुद्ध वैकल्पिक 95% विश्वास अंतरालों की जाँच करता है, और सटीक वर्ण सीमाओं व REP v1 साक्ष्य के साथ विसंगतियों को उजागर करता है। `dsh-research-bench` stats v0.1.0 बेंचमार्क (`pnpm run bench:stats` के माध्यम से 30 मामले) पर, यह 1.00 प्रिसीजन, 1.00 रिकॉल, 1.00 F1 और 0.00 क्लीन फ़ॉल्स-पॉज़िटिव दर प्राप्त करता है।

## त्वरित शुरुआत

`dsh-research-core` के साथ प्लगइन इंस्टॉल करें:

```bash
dsh plugin --profile <name> add dsh-research-core dsh-statcheck
```

अपने DeepSeek Harness कॉन्फ़िगरेशन में इसे सक्षम करें:

```yaml
plugins:
  "dsh-statcheck":
    enabled: true
    root: ".statcheck"
    maxFindings: 500
    persist: true
```

पांडुलिपि टेक्स्ट या वर्कस्पेस फ़ाइल पर `stat_check`, एकल परीक्षण सांख्यिकी पर `stat_recompute`, और Markdown या SARIF 2.1.0 आउटपुट एक्सपोर्ट करने के लिए `stat_report` चलाएँ।

## मुख्य क्षमताएँ

- **APA सांख्यिकीय ऑडिट (`stat_check`)**: `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, और `z` अभिव्यक्तियों को पार्स करता है, p-मानों की पुनः गणना करता है, सार्थकता के विरुद्ध वैकल्पिक 95% CI की जाँच करता है, और REP v1 साक्ष्य के साथ सटीक वर्ण सीमाएँ लौटाता है।
- **सीधा p-मान कैलकुलेटर (`stat_recompute`)**: स्वतंत्रता की कोटि और परीक्षण मानों से सीधे `t`, `r`, और `z` के लिए दो-पूँछ (two-tailed) p-मान तथा `F` और `χ²` के लिए ऊपरी-पूँछ (upper-tail) p-मान की गणना करता है।
- **राउंडिंग-जागरूक संगति नियम**: मानक APA दशमलव राउंडिंग के कारण होने वाले झूठे अलार्म से बचने के लिए `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` लागू करता है।
- **Markdown और SARIF 2.1.0 एक्सपोर्ट (`stat_report`)**: निष्कर्षों को पठनीय Markdown तालिका या CI प्रीफ़्लाइट गेट के लिए तैयार SARIF 2.1.0 रिपोर्ट के रूप में फ़ॉर्मेट करता है।

## यह कैसे काम करता है

![dsh-statcheck statistical parsing and p-value verification workflow](docs/assets/dsh-statcheck-flow-v5-light.svg)

`stat_check` स्थानीय टेक्स्ट से APA-फ़ॉर्मेटेड सांख्यिकीय टुपल और वर्ण स्पैन निकालता है, सटीक टेल-संभावना गणना को उन्हीं संख्यात्मक रूटीन को सौंपता है जिनका उपयोग `stat_recompute` करता है (`t`/`r`/`z` के लिए दो-पूँछ, `F`/`χ²` के लिए ऊपरी-पूँछ), राउंडिंग टॉलरेंस फ़ॉर्मूले का उपयोग करके पुनः गणना किए गए मानों की तुलना रिपोर्ट किए गए p-मानों से करता है, वैकल्पिक 95% CI संरेखण की जाँच करता है, और वैकल्पिक रूप से `.statcheck` के अंतर्गत REP v1 साक्ष्य सहेजता है।

## कमांड, टूल और UI

| टूल | उद्देश्य | मुख्य आउटपुट |
|---|---|---|
| `stat_check` | APA `t`, `F`, `χ²`, `r`, `z` रिपोर्ट के लिए टेक्स्ट स्कैन करें और p-मान / 95% CI सत्यापित करें | सटीक वर्ण सीमाओं, विसंगति फ़्लैग, REP v1 साक्ष्य के साथ निष्कर्ष |
| `stat_recompute` | एकल परीक्षण सांख्यिकी के लिए सटीक p-मान की पुनः गणना करें | दो-पूँछ (`t`/`r`/`z`) या ऊपरी-पूँछ (`F`/`χ²`) p-मान |
| `stat_report` | समीक्षा या CI के लिए सांख्यिकीय ऑडिट निष्कर्ष फ़ॉर्मेट करें | Markdown सारांश तालिका + SARIF 2.1.0 रिपोर्ट |

## कॉन्फ़िगरेशन

कॉन्फ़िगर करने योग्य विकल्पों में `enabled` (`true`), `root` (`.statcheck`), `workspaceRoot` (`process.cwd()`), `maxChars` (`2000000`), `maxFindings` (`500`), और `persist` (`true`) शामिल हैं। पूर्ण विवरण के लिए [docs/configuration.md](docs/configuration.md) देखें।

## सुरक्षा सीमाएँ, अनुमतियाँ और ज्ञात सीमाएँ

- **शून्य नेटवर्क एक्सेस**: सभी पार्सिंग, संख्यात्मक गणना और रिपोर्टिंग शून्य रनटाइम निर्भरताओं के साथ स्थानीय रूप से इन-प्रोसेस चलती है।
- **इनपुट और निष्कर्ष सीमाएँ**: `maxChars` (`2,000,000`) से बड़े इनपुट को अस्वीकार करता है और निष्कर्षों को `maxFindings` (`500`) तक सीमित रखता है।
- **वर्कस्पेस-सीमित स्टोरेज**: `persist` सक्षम होने पर केवल `workspaceRoot` के भीतर `root` के अंतर्गत आर्टिफ़ैक्ट लिखता है।
- **सांख्यिकीय परीक्षणों का दायरा**: APA-फ़ॉर्मेटेड `t`, `F`, `χ²`, `r`, और `z` अभिव्यक्तियों का मूल्यांकन करता है; एक-पूँछ परीक्षण, समायोजित/सुधारे गए p-मान (जैसे Bonferroni/FDR), या गैर-APA तालिकाओं की समीक्षा संदर्भ में की जानी चाहिए।

## संगतता

- **DeepSeek Harness**: `>=0.4.0-rc.1 <0.5.0-0`
- **Node.js**: `^22.19.0 || >=24.9.0`
- **Peer निर्भरताएँ**: `dsh-research-core ^0.1.0`, `@deepseek-ai/cordis`, `@deepseek-ai/schemastery`
- **रनटाइम निर्भरताएँ**: कोई नहीं (शून्य निर्भरताएँ)

## एक्सटेंशन और उन्नत उपयोग

- **बेंचमार्क पुनः चलाएँ**: `dsh-research-bench` stats v0.1.0 के विरुद्ध `pnpm run bench:stats` चलाएँ (30 मामले: प्रिसीजन 1.00, रिकॉल 1.00, F1 1.00, क्लीन FPR 0.00)।
- **`dsh-research-skills` के साथ जोड़ें**: जर्नल सबमिशन से पहले रिपोर्टिंग त्रुटियों को पकड़ने के लिए `manuscript-preflight` SOP में `stat_check` शामिल करें।

## अक्सर पूछे जाने वाले प्रश्न

**`dsh-statcheck` APA पांडुलिपियों में राउंड किए गए p-मानों को कैसे संभालता है?**
यह टॉलरेंस नियम `|recomputed - x| <= 0.5 * 10^-decimals + 0.001` लागू करता है ताकि सही ढंग से राउंड किए गए मान त्रुटि के रूप में फ़्लैग न हों।

**`stat_recompute` किन टेल नियमों का उपयोग करता है?**
`t`, `r`, और `z` के लिए दो-पूँछ (two-tailed); `F` और `χ²` के लिए ऊपरी-पूँछ (upper-tail)।

**क्या `dsh-statcheck` के लिए R या Python आवश्यक है?**
नहीं। सभी सांख्यिकीय वितरण गणनाएँ शून्य रनटाइम निर्भरताओं के साथ TypeScript में कार्यान्वित हैं।

## इकोसिस्टम और इंटरऑपरेबिलिटी

`dsh-statcheck` REP v1 साक्ष्य उत्सर्जित करता है जो `dsh-research-core`, `dsh-research-skills` (`manuscript-preflight`), और `dsh-research-report` के साथ अंतर-संचालनीय है। पूर्ण कैटलॉग के लिए [docs/family.md](docs/family.md) देखें।

## विकास और लाइसेंस

```bash
pnpm install
pnpm test
pnpm run bench:stats
pnpm run build
```

[Apache-2.0](LICENSE) लाइसेंस के तहत लाइसेंस प्राप्त।

<!-- automd:footer -->
<!-- /automd:footer -->
