<div align="center">

<img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-tool-card-2026-12-13.png" width="100%" alt="dsh-statcheck का वास्तविक टूल-परिणाम कार्ड: DeepSeek Harness Web UI में stat_check कॉल खुला हुआ, उसके इनपुट आर्ग्युमेंट और वास्तविक पुनर्गणना (4 सांख्यिकी: 2 consistent, 2 inconsistent, प्रत्येक के साथ रिपोर्ट किया मान, पुनर्गणना p=0.0500 / 0.0406, सटीक अक्षर-सीमा और एविडेंस id) तथा उसी टर्न की Markdown/SARIF रिपोर्ट">

<sub>वास्तविक स्क्रीनशॉट (2026-12-13, DSH <code>dsh-v0.3.0-rc.1</code>): <code>stat_check</code> टूल-परिणाम का Web UI रेंडर — इनपुट README की प्रलेखित APA रिपोर्ट रूपों से बना परिणाम पैराग्राफ (t / F / r / χ² में से एक-एक; दो रिपोर्ट किए गए p जान-बूझकर उनके सांख्यिकी से मेल नहीं खाते) है और आउटपुट वास्तविक पुनर्गणना (4 सांख्यिकी: 2 consistent, 2 inconsistent, प्रत्येक के साथ रिपोर्ट किया मान, पुनर्गणना p=0.0500 / 0.0406, सटीक अक्षर-सीमा और एविडेंस id) तथा उसी टर्न की Markdown/SARIF रिपोर्ट। सत्र वास्तविक टूल-आउटपुट से बनाए fixture से लोड हुआ, कोई mockup नहीं।</sub>

# dsh-statcheck

वर्तमान संस्करण `0.1.14`।

**एक पांडुलिपि में बताई गई सांख्यिकी को दोबारा गिनें — और जो मेल नहीं खातीं उन्हें चिह्नित करें।**

*यह अंकगणित है, आरोप नहीं: हर निष्कर्ष बताई गई सांख्यिकी, उससे वास्तव में निकलने वाला p मान और वह सटीक अक्षर-स्थान दिखाता है जहाँ से वह आया।*

[English](README.md) · [简体中文](README-zh.md) · [Español](README-es.md) · [Português](README-pt.md) · [हिन्दी](README-hi.md)

[![License](https://img.shields.io/badge/license-Apache%202.0-blue.svg)](LICENSE)
[![Node](https://img.shields.io/badge/node-%5E22.19%20%7C%7C%20%3E%3D24.9-brightgreen.svg)]()

</div>

---

## यह क्या करता है

- APA शैली के रिपोर्ट पढ़ता है: `t(df)`, `F(df1, df2)`, `χ²(df)`, `r(df)`, `z` — हर एक के पास `p = …`, `p < …` या `p > …` और वैकल्पिक `95% CI [lo, hi]`।
- बताई गई सांख्यिकी से शून्य-निर्भरता वाले वितरणों के साथ p मान दोबारा निकालता है (t/r/z दो-पुच्छीय, F/χ² ऊपरी-पुच्छ) ।
- बताए गए मान, दोबारा निकाले गए मान, अक्षर-सीमा और एक स्थिर issue कोड के साथ आत्म-विरोध चिह्नित करता है।
- CI की सार्थकता से तुलना करता है (सार्थक p के साथ ऐसा CI जिसमें 0 शामिल है, एक विरोध है)।
- Markdown और **SARIF 2.1.0** देता है, और विश्लेषित पाठ को REP v1 साक्ष्य आइटम के रूप में दर्ज करता है जिसकी जाँचें वही निष्कर्ष होती हैं।

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-dark.svg">
  <img src="https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-flow-v5-light.svg" width="100%" alt="dsh-statcheck संरचना: APA शैली की रिपोर्ट को सांख्यिकियों और बताए गए p मानों में पढ़ा जाता है, सांख्यिकी से p दोबारा निकाला जाता है, हर रिपोर्ट को सटीक अक्षर-सीमा के साथ consistent या inconsistent आँका जाता है, और निष्कर्ष एक सारांश, एक REP v1 साक्ष्य आइटम तथा Markdown/SARIF आउटपुट बनते हैं; आरेख के लेबल असली टूल, जाँच और issue नाम हैं">
</picture>

*संरचना: पढ़ना → दोबारा गिनना → आँकना; `findings[]` और `summary` दो आउटपुट हैं, और `stat_report` उन्हें Markdown तथा SARIF 2.1.0 में प्रस्तुत करता है। आरेख के टोकन लेबल असली टूल, जाँच और issue नाम हैं, इसलिए वही चित्र पाँचों भाषाओं के लिए काम करता है।*

README का hero अब **वास्तविक टूल-परिणाम स्क्रीनशॉट** है, `docs/assets/dsh-statcheck-tool-card-2026-12-13.png`: `stat_check` README की प्रलेखित APA रिपोर्ट रूपों से बना परिणाम पैराग्राफ (t / F / r / χ² में से एक-एक; दो रिपोर्ट किए गए p जान-बूझकर उनके सांख्यिकी से मेल नहीं खाते) पर वास्तव में चलाया गया (स्थानीय रूप से `tool.execute()` + `tool.output.render()`; इनपुट और provider उत्तर रिपॉज़िटरी के टेस्ट fixtures या बंडल संसाधनों से हैं, और इनपुट निर्माण पास के `capture.json` में दर्ज है); इसका आउटपुट `make-session.mjs` से होस्ट द्वारा सत्यापित v4 सत्र fixture बनाया गया, अलग `DSH_HOME` में DSH dsh-v0.3.0-rc.1 Web UI ने उसे रेंडर किया और Playwright से स्क्रीनशॉट लिया गया (2026-12-13; कैप्चर पाइपलाइन: [`00-live/fleet-2026-12-13/assets/toolview-capture/README.md`](https://github.com/PerryLink/deepseek-community-hub/blob/main/00-live/fleet-2026-12-13/assets/toolview-capture/README.md))। पुराने प्रोग्रामेटिक hero, फ़्लो डायग्राम और डेमो चित्र बाहरी लिंक के लिए `docs/assets/` में बने रहते हैं और इलस्ट्रेटिव mockups ही हैं।

## यह क्या नहीं करता

- **डेटा का पुनर्विश्लेषण नहीं।** यह नहीं जान सकता कि बताई गई सांख्यिकी अध्ययन-रचना के लिए उपयुक्त है या नहीं।
- **दुराचरण का आरोप नहीं।** एक निष्कर्ष का अर्थ है “बताया गया p बताई गई सांख्यिकी से नहीं निकलता”। यह मानवीय समीक्षा का उम्मीदवार है, लेखकों पर कभी फैसला नहीं।
- **PDF/OCR नहीं।** पहले पाठ निकालें (`dsh-doc-anchor`) और `text` या `.txt/.md/.tex/.html` पथ दें।
- **मॉडल/मान्यता जाँच नहीं**, बहु-तुलना सुधार नहीं, नमूना-आकार अनुमान नहीं।
- **चुपचाप सहनशीलता बढ़ाना नहीं।** राउंडिंग नियम स्थिर और प्रलेखित है; चिह्नित मान चिह्नित ही रहता है।

## संगतता

| | |
|---|---|
| DeepSeek Harness | **`dsh-v0.3.0-rc.4`** (2026-12-18 को सत्यापित); peer पंक्ति `>=0.1.2-rc.1 <0.2.0 \|\| >=0.1.5-alpha.1 <0.2.0 \|\| >=0.1.6-0 <0.2.0 \|\| >=0.1.7-0 <0.2.0 \|\| >=0.2.0-0 <0.4.0-0 \|\| >=0.2.1-0 <0.4.0-0 \|\| >=0.2.2-0 <0.4.0-0 \|\| >=0.2.3-0 <0.4.0-0 \|\| >=0.3.0-0 <0.4.0-0` |
| Node | `^22.19.0 \|\| >=24.9.0` (`24.22.1` पर परखा गया), केवल ESM |
| Peers | `@perrylink/dsh-research-core ^0.1.0`, `@deepseek-ai/cordis ^4.0.5-alpha.1 \|\| ~4.2.0-alpha.3`, `@deepseek-ai/dsh-tools`, `@deepseek-ai/schemastery ^3.18.5-alpha.1 \|\| ~3.20.0-alpha.3` |
| रनटाइम निर्भरताएँ | **शून्य** |

```sh
dsh plugin --profile <name> add @perrylink/dsh-research-core dsh-statcheck
dsh --profile <name> --dump-config | grep dsh-statcheck
dsh plugin --profile <name> remove dsh-statcheck
```

## टूल

### `stat_check`

`{ text?, path?, persist?, maxFindings? }` → `{ ok, summary, findings[], source, evidenceId?, recordPath? }`.

हर निष्कर्ष: `statistic`, `df`, `text`, `charStart`, `charEnd`, `reported { statistic, p, pKind, pValue, ci? }`, `recomputed { p }`, `status` (`consistent`/`inconsistent`/`unparsed`), `issue?` (`p-value`/`p-threshold`/`ci`/`format`/`df`), `severity`, `detail`.

### `stat_recompute`

`{ statistic: 't'|'F'|'chi2'|'r'|'z', value, df[], p? }` → `{ ok, p, judgment? }`.
t/r/z दो-पुच्छीय हैं; F/χ² ऊपरी-पुच्छ। `p` वही राउंडिंग नियम उपयोग करता है जो `stat_check` करता है।

### `stat_report`

`{ findings, text? }` → `{ ok, markdown, sarif, summary }`. SARIF में हर inconsistent निष्कर्ष के लिए एक error परिणाम होता है। मूल पांडुलिपि पाठ दें ताकि हर निष्कर्ष के `charStart` को असली SARIF `startLine`/`startColumn` पर मैप किया जा सके; `text` के बिना क्षेत्र पंक्ति 1 और अक्षर-स्तंभ पर चला जाता है (`properties.charStart`/`charEnd` हमेशा सटीक रहते हैं)।

### त्रुटि कोड

`INVALID_INPUT` · `NOT_FOUND` · `PATH_ESCAPE` · `NOT_A_FILE` · `TOO_LARGE` · `OUT_OF_DOMAIN` · `STORE_ERROR`

## राउंडिंग नियम (प्रलेखित, ट्यून नहीं किया गया)

बताया गया `p = x` तब consistent है जब `|दोबारा निकाला − x| ≤ 0.5 × 10^-दशमलव + 0.001`.
अतिरिक्त `0.001` इस तथ्य को सोखता है कि सांख्यिकी भी अक्सर गोल करके बताई जाती है (जैसे `t = 2.50` का अर्थ p ≈ .01855 है, जिसे सामान्यतः `.019` लिखा जाता है)। `p < X` तब consistent है जब दोबारा निकाला मान `X` से नीचे हो; `p > X` तब जब ऊपर हो।

## कॉन्फ़िगरेशन

| कुंजी | डिफ़ॉल्ट | अर्थ |
|---|---|---|
| `enabled` | `true` | `false` होने पर कुछ भी माउंट नहीं होता |
| `root` | `.statcheck` | भंडार और रिकॉर्ड की जड़ |
| `workspaceRoot` | `process.cwd()` | पांडुलिपि पथ इसी के भीतर हल होने चाहिए |
| `maxChars` | `2000000` | विश्लेषित अक्षरों की सीमा (सीमा पार होने पर विफल, कभी काटता नहीं) |
| `maxFindings` | `500` | प्रति कॉल निष्कर्ष |
| `persist` | `true` | स्नैपशॉट और REP रिकॉर्ड सहेजता है |

## मूल्यांकन

![dsh-statcheck बेंचमार्क: 30 जमे हुए सांख्यिकी मामलों पर इलस्ट्रेटिव मॉकअप — inconsistency precision, recall और F1 तीनों 1 हैं, स्वच्छ नमूनों में झूठी-सकारात्मक दर 0 है और समग्र सटीकता 1 है](https://raw.githubusercontent.com/PerryLink/dsh-statcheck/main/docs/assets/dsh-statcheck-demo.gif)

*एनिमेटेड: 30 जमे हुए सांख्यिकी मामलों पर बेंचमार्क एडाप्टर का असली stdout (`node bench/run-stats.mjs`, `BENCH_DIR` जमे हुए `dsh-research-bench` चेकआउट की ओर इंगित; कोई नेटवर्क नहीं; 2026-11-21 को दोबारा चलाया गया)। ये पूर्ण अंक केवल इन कृत्रिम क्रिटिकल-वैल्यू मामलों का वर्णन करते हैं — नीचे दी गई दायरा-चेतावनी अभी भी लागू है।*

### बेंचमार्क — `dsh-research-bench` stats v0.1.0 (30 मामले)

```sh
pnpm run bench:stats
```

| मीट्रिक | मान |
|---|---:|
| inconsistency precision | **1.00** |
| inconsistency recall | **1.00** |
| inconsistency F1 | **1.00** |
| स्वच्छ नमूनों में झूठी-सकारात्मक दर | **0.00** |
| चिह्नित होने पर issue की सटीकता | **1.00** |
| समग्र सटीकता | **1.00** |

प्रति-मामला कच्चा अनुमान: [`bench/results-stats.json`](bench/results-stats.json).

**दायरा चेतावनी**: डेटासेट छोटा, कृत्रिम और स्वच्छ है (प्रकाशित क्रिटिकल मानों के आसपास बने 10 consistent + 20 inconsistent वाक्य)। पूर्ण अंक बताते हैं कि पार्सर और पुनर्गणना इन रचनाओं पर क्रिटिकल-वैल्यू लेबल से सहमत हैं; यह असली पांडुलिपियों की सटीकता का **अनुमान नहीं** है। राउंडिंग नियम और issue कोड प्रलेखित हैं ताकि पाठक किसी विशेष निष्कर्ष से असहमत हो सके।

### परीक्षण

- **6 फ़ाइलों में 43 परीक्षण**: प्रकाशित क्रिटिकल मानों के विरुद्ध वितरण-पुच्छ (t/F/χ²/r/z), पार्सिंग (सभी परिवार, ऑफ़सेट, थ्रेशोल्ड, CI, कई सांख्यिकियाँ, अपार्स्ड), निर्णय (p-value, थ्रेशोल्ड, फ़ॉर्मैट, CI, df, ऋणात्मक F/χ² डोमेन), रनटाइम (साक्ष्य + वैध REP रिकॉर्ड, साक्ष्य-विरोध के बिना दोबारा जाँच, findings सीमा, फ़ाइल/मीडिया प्रकार, persist=false, पथ-पलायन, आकार सीमा), टूल (स्कीमा, सफलता/विफलता, SARIF — जिसमें null पुनर्गणित p और वैकल्पिक text से पंक्ति/स्तंभ मैपिंग शामिल है), पैकेज अनुबंध।

## ज्ञात सीमाएँ (v0.1)

- एक-पुच्छीय परीक्षण, भिन्नात्मक Welch df, बहु-मॉडल तालिकाएँ और “तालिका 2 देखें” जैसे पाठ-आंतरिक संदर्भ मॉडल नहीं किए जाते।
- केवल APA-शैली की इनलाइन रिपोर्टें पढ़ी जाती हैं; तालिकाओं में `p` मान दायरे से बाहर हैं।
- CI-बनाम-p जाँच α = .05 पर उसी प्रभाव के दो-पुच्छीय परीक्षण की मान्यता रखती है।
- बहु-तुलना के लिए कोई सुधार नहीं।
- SARIF पंक्ति/स्तंभ मैपिंग के लिए `stat_report` का वैकल्पिक `text` चाहिए; इसके बिना क्षेत्र पंक्ति 1 + अक्षर-स्तंभ है (सटीक `charStart`/`charEnd` गुण हमेशा मौजूद रहते हैं)।

## लाइसेंस

Apache-2.0. रनटाइम में कोई तृतीय-पक्ष कोड नहीं।

## परिवार और आभार

<details>
<summary>सभी प्लगइन खोलें</summary>

| प्लगइन | स्थिति |
|---|---|
| **[dsh-aqua-input-check](https://github.com/PerryLink/dsh-aqua-input-check)** |  |
| **[dsh-archive-check](https://github.com/PerryLink/dsh-archive-check)** |  |
| **[dsh-auto-review](https://github.com/PerryLink/dsh-auto-review)** |  |
| **[dsh-autotier](https://github.com/PerryLink/dsh-autotier)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-background-agents](https://github.com/PerryLink/dsh-background-agents)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-bid-ca-precheck](https://github.com/PerryLink/dsh-bid-ca-precheck)** |  |
| **[dsh-bid-qual-check](https://github.com/PerryLink/dsh-bid-qual-check)** |  |
| **[dsh-budget](https://github.com/PerryLink/dsh-budget)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-cert-mcp](https://github.com/PerryLink/dsh-cert-mcp)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-check-pack](https://github.com/PerryLink/dsh-check-pack)** |  |
| **[dsh-checkpoint-rewind](https://github.com/PerryLink/dsh-checkpoint-rewind)** |  |
| **[dsh-claude-move](https://github.com/PerryLink/dsh-claude-move)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-click](https://github.com/PerryLink/dsh-click)** |  |
| **[dsh-clinic](https://github.com/PerryLink/dsh-clinic)** |  |
| **[dsh-codemod](https://github.com/PerryLink/dsh-codemod)** |  |
| **[dsh-community-bench](https://github.com/PerryLink/dsh-community-bench)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-composer-history](https://github.com/PerryLink/dsh-composer-history)** |  |
| **[dsh-contract-stance](https://github.com/PerryLink/dsh-contract-stance)** |  |
| **[dsh-customs-doc-check](https://github.com/PerryLink/dsh-customs-doc-check)** |  |
| **[dsh-data-quality](https://github.com/PerryLink/dsh-data-quality)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-defend](https://github.com/PerryLink/dsh-defend)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-demurrage-ledger](https://github.com/PerryLink/dsh-demurrage-ledger)** |  |
| **[dsh-dida](https://github.com/PerryLink/dsh-dida)** |  |
| **[dsh-doublecheck](https://github.com/PerryLink/dsh-doublecheck)** |  |
| **[dsh-draw](https://github.com/PerryLink/dsh-draw)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-drill-script-check](https://github.com/PerryLink/dsh-drill-script-check)** |  |
| **[dsh-eia-guide-check](https://github.com/PerryLink/dsh-eia-guide-check)** |  |
| **[dsh-emergency-plan](https://github.com/PerryLink/dsh-emergency-plan)** |  |
| **[dsh-essay-rubric-check](https://github.com/PerryLink/dsh-essay-rubric-check)** |  |
| **[dsh-evidence-check](https://github.com/PerryLink/dsh-evidence-check)** |  |
| **[dsh-export-ctl-check](https://github.com/PerryLink/dsh-export-ctl-check)** |  |
| **[dsh-fast](https://github.com/PerryLink/dsh-fast)** |  |
| **[dsh-fmea-table-check](https://github.com/PerryLink/dsh-fmea-table-check)** |  |
| **[dsh-forecast-penalty](https://github.com/PerryLink/dsh-forecast-penalty)** |  |
| **[dsh-fund-research](https://github.com/PerryLink/dsh-fund-research)** |  |
| **[dsh-github-bot](https://github.com/PerryLink/dsh-github-bot)** |  |
| **[dsh-gongwen-flow-check](https://github.com/PerryLink/dsh-gongwen-flow-check)** |  |
| **[dsh-gongwen-word-check](https://github.com/PerryLink/dsh-gongwen-word-check)** |  |
| **[dsh-guard-plan-qc](https://github.com/PerryLink/dsh-guard-plan-qc)** |  |
| **[dsh-hazchem-check](https://github.com/PerryLink/dsh-hazchem-check)** |  |
| **[dsh-hazplan-check](https://github.com/PerryLink/dsh-hazplan-check)** |  |
| **[dsh-hidden-risk-map](https://github.com/PerryLink/dsh-hidden-risk-map)** |  |
| **[dsh-hs-classify](https://github.com/PerryLink/dsh-hs-classify)** |  |
| **[dsh-icd-rule-check](https://github.com/PerryLink/dsh-icd-rule-check)** |  |
| **[dsh-industry-research](https://github.com/PerryLink/dsh-industry-research)** |  |
| **[dsh-lawcite-adapter](https://github.com/PerryLink/dsh-lawcite-adapter)** |  |
| **[dsh-laya](https://github.com/PerryLink/dsh-laya)** |  |
| **[dsh-lc-doc-check](https://github.com/PerryLink/dsh-lc-doc-check)** |  |
| **[dsh-learning-gap-check](https://github.com/PerryLink/dsh-learning-gap-check)** |  |
| **[dsh-library](https://github.com/PerryLink/dsh-library)** |  |
| **[dsh-local-ai](https://github.com/PerryLink/dsh-local-ai)** |  |
| **[dsh-lsp-actions](https://github.com/PerryLink/dsh-lsp-actions)** |  |
| **[dsh-mask](https://github.com/PerryLink/dsh-mask)** |  |
| **[dsh-mcp-panel](https://github.com/PerryLink/dsh-mcp-panel)** |  |
| **[dsh-medrec-qc](https://github.com/PerryLink/dsh-medrec-qc)** |  |
| **[dsh-memento](https://github.com/PerryLink/dsh-memento)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-nsfc-form-check](https://github.com/PerryLink/dsh-nsfc-form-check)** |  |
| **[dsh-nurse-record-check](https://github.com/PerryLink/dsh-nurse-record-check)** |  |
| **[dsh-observe](https://github.com/PerryLink/dsh-observe)** |  |
| **[dsh-origin-rvc-check](https://github.com/PerryLink/dsh-origin-rvc-check)** |  |
| **[dsh-ota-review-check](https://github.com/PerryLink/dsh-ota-review-check)** |  |
| **[dsh-output-styles](https://github.com/PerryLink/dsh-output-styles)** |  |
| **[dsh-paper-doc-adapter](https://github.com/PerryLink/dsh-paper-doc-adapter)** |  |
| **[dsh-param-repair](https://github.com/PerryLink/dsh-param-repair)** |  |
| **[dsh-permission-rules](https://github.com/PerryLink/dsh-permission-rules)** |  |
| **[dsh-permit-report-check](https://github.com/PerryLink/dsh-permit-report-check)** |  |
| **[dsh-phocinae](https://github.com/PerryLink/dsh-phocinae)** |  |
| **[dsh-phone-inbox](https://github.com/PerryLink/dsh-phone-inbox)** |  |
| **[dsh-pipeline-check](https://github.com/PerryLink/dsh-pipeline-check)** |  |
| **[dsh-pleading-draft](https://github.com/PerryLink/dsh-pleading-draft)** |  |
| **[dsh-policy-brief-draft](https://github.com/PerryLink/dsh-policy-brief-draft)** |  |
| **[dsh-power-loss-split](https://github.com/PerryLink/dsh-power-loss-split)** |  |
| **[dsh-power-ticket-check](https://github.com/PerryLink/dsh-power-ticket-check)** |  |
| **[dsh-ppap-check](https://github.com/PerryLink/dsh-ppap-check)** |  |
| **[dsh-primer](https://github.com/PerryLink/dsh-primer)** |  |
| **[dsh-protest-deadline](https://github.com/PerryLink/dsh-protest-deadline)** |  |
| **[dsh-railway-window](https://github.com/PerryLink/dsh-railway-window)** |  |
| **[dsh-reach](https://github.com/PerryLink/dsh-reach)** | 🧊 फ़्रोज़न — रिपॉज़िटरी README देखें |
| **[dsh-repair-order-qc](https://github.com/PerryLink/dsh-repair-order-qc)** |  |
| **[dsh-research-report](https://github.com/PerryLink/dsh-research-report)** |  |
| **[dsh-review-reply-check](https://github.com/PerryLink/dsh-review-reply-check)** |  |
| **[dsh-rulefile-check](https://github.com/PerryLink/dsh-rulefile-check)** |  |
| **[dsh-safety-brief-check](https://github.com/PerryLink/dsh-safety-brief-check)** |  |
| **[dsh-scaffold](https://github.com/PerryLink/dsh-scaffold)** |  |
| **[dsh-score](https://github.com/PerryLink/dsh-score)** | 🧊 फ़्रोज़न — रेपो README देखें |
| **[dsh-security-pack](https://github.com/PerryLink/dsh-security-pack)** |  |
| **[dsh-session-pin](https://github.com/PerryLink/dsh-session-pin)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-session-sync](https://github.com/PerryLink/dsh-session-sync)** |  |
| **[dsh-site-log-check](https://github.com/PerryLink/dsh-site-log-check)** |  |
| **[dsh-soe-decision-check](https://github.com/PerryLink/dsh-soe-decision-check)** |  |
| **[dsh-soilwater-check](https://github.com/PerryLink/dsh-soilwater-check)** |  |
| **[dsh-sop-sync-check](https://github.com/PerryLink/dsh-sop-sync-check)** |  |
| **[dsh-spc-gbt-adapter](https://github.com/PerryLink/dsh-spc-gbt-adapter)** |  |
| **[dsh-talk](https://github.com/PerryLink/dsh-talk)** |  |
| **[dsh-team-rooms](https://github.com/PerryLink/dsh-team-rooms)** | 🚫 सेवानिवृत्त — रिपॉज़िटरी README देखें |
| **[dsh-tender-extract](https://github.com/PerryLink/dsh-tender-extract)** |  |
| **[dsh-tender-matrix](https://github.com/PerryLink/dsh-tender-matrix)** |  |
| **[dsh-test-drive](https://github.com/PerryLink/dsh-test-drive)** |  |
| **[dsh-warranty-calc](https://github.com/PerryLink/dsh-warranty-calc)** |  |

</details>
