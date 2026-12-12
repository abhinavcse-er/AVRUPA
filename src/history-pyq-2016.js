// History PYQ Batch 10
// Source: BSEB Intermediate Annual Examination 2016, History (321).
// Scanned paper: https://www.bsebstudy.com/papers/bihar-board-class-12-history-2016.pdf
// Four unique facts are adapted into concise Hindi. Repeated or disputed facts from this paper were skipped.

const sourceUrl = "https://www.bsebstudy.com/papers/bihar-board-class-12-history-2016.pdf";

const rows = [
  ["दिल्ली सल्तनत","कुतुब मीनार का निर्माण किस शासक ने शुरू कराया था?",["इल्तुतमिश","कुतुबुद्दीन ऐबक","अलाउद्दीन खिलजी","फिरोज शाह तुगलक"],1,"भारतीय पुरातत्व सर्वेक्षण के अनुसार कुतुबुद्दीन ऐबक ने 1199 ई. में मीनार की नींव रखी और पहली मंज़िल बनवाई। उसके उत्तराधिकारी इल्तुतमिश ने तीन और मंज़िलें जोड़ीं।",14],
  ["मुगल दरबार","अकबर के अल्पवयस्क होने पर उसके संरक्षक और रीजेंट कौन बने थे?",["बैरम खाँ","टोडरमल","मान सिंह","अबुल फ़ज़ल"],0,"हुमायूँ की मृत्यु के बाद 1556 में अकबर के सिंहासन पर बैठने पर बैरम खाँ ने रीजेंट के रूप में शासन चलाया और शुरुआती मुगल सत्ता को स्थिर किया।",21],
  ["यूरोपीय कंपनियाँ","अंग्रेज़ी ईस्ट इंडिया कंपनी को महारानी एलिज़ाबेथ प्रथम से शाही चार्टर किस वर्ष मिला?",["1592","1600","1608","1615"],1,"31 दिसंबर 1600 को महारानी एलिज़ाबेथ प्रथम ने कंपनी को पूर्वी देशों के साथ व्यापार करने का शाही चार्टर दिया। इसे कंपनी के गठन का प्रमुख वैधानिक आधार माना जाता है।",27],
  ["स्वतंत्र भारत","स्वतंत्र भारत के अंतिम गवर्नर-जनरल कौन थे?",["लॉर्ड माउंटबेटन","डॉ. राजेंद्र प्रसाद","सी. राजगोपालाचारी","जवाहरलाल नेहरू"],2,"सी. राजगोपालाचारी 21 जून 1948 से 26 जनवरी 1950 तक भारत के गवर्नर-जनरल रहे। वे स्वतंत्र भारत के अंतिम गवर्नर-जनरल थे; माउंटबेटन ब्रिटिश भारत के अंतिम वायसराय और स्वतंत्र भारत के पहले गवर्नर-जनरल थे।",34]
];

export const historyPyq2016Questions = rows.map(([topic,q,o,a,e,questionNo],i) => {
  const shift = (i * 3 + 1) % 4;
  const options = o.map((_,j) => o[(j + shift) % 4]);
  return {
    id: "HIS-PYQ-2016-" + String(questionNo).padStart(3,"0"),
    subject: "HIS",
    topic,
    q,
    o: options,
    a: (a - shift + 4) % 4,
    e,
    kind: "verified-pyq-adaptation",
    year: 2016,
    paperSet: "Annual",
    questionNo,
    sourceName: "BSEB Intermediate Annual Examination 2016 · History (321)",
    sourceUrl
  };
});
