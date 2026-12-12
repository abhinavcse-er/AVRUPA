// History PYQ Batch 11
// Source: BSEB Intermediate Annual Examination 2015, History (321).
// Full paper: https://www.bsebstudy.com/papers/bihar-board-class-12-history-2015.pdf
// Prompts are adapted into concise Hindi. Repeated items were omitted.
// The ambiguous OCR wording on Q7 and disputed items elsewhere were not imported.

const sourceUrl = "https://www.bsebstudy.com/papers/bihar-board-class-12-history-2015.pdf";

const rows = [
  ["प्रारंभिक राज्य","'जनपद' शब्द का ऐतिहासिक अर्थ क्या है?",["जहाँ कोई जन या समुदाय अपना ठिकाना बनाकर बसता है","जहाँ केवल पशुओं को रखा जाता है","राजा का निजी महल","केवल धार्मिक सभा का स्थान"],0,"NCERT के अनुसार जनपद वह भूभाग था जहाँ कोई जन (लोगों, कुल या कबीले का समूह) अपना पाँव रखता या बसता था।",8],
  ["प्रारंभिक अर्थव्यवस्था","प्राचीन भारत के पंच-चिह्नित सिक्के सामान्यतः किन धातुओं से बनाए जाते थे?",["केवल सोना","केवल लोहा","चाँदी और कुछ ताँबा","केवल कांसा"],2,"भारतीय रिज़र्व बैंक के अनुसार पंच-चिह्नित सिक्के अधिकतर चाँदी के होते थे; कुछ ताँबे के भी मिलते हैं। इसलिए चाँदी और ताँबा—दोनों का विकल्प उपयुक्त है।",9],
  ["औपनिवेशिक प्रशासन","लॉर्ड कॉर्नवालिस द्वारा बंगाल के नियमों को संहिताबद्ध कर 'कॉर्नवालिस कोड' किस वर्ष जारी किया गया?",["1773","1784","1793","1805"],2,"कॉर्नवालिस ने 1793 में बंगाल के प्रशासनिक और न्यायिक नियमों का व्यापक संहिताकरण कराया। इसे कॉर्नवालिस कोड कहा जाता है; यह स्थायी बंदोबस्त से संबंधित 1793 के विनियमों के व्यापक प्रशासनिक संदर्भ में आया।",30],
  ["औपनिवेशिक शहर","भारत की राजधानी कलकत्ता से दिल्ली स्थानांतरित करने की घोषणा किस वर्ष हुई?",["1905","1909","1911","1919"],2,"12 दिसंबर 1911 के दिल्ली दरबार में किंग जॉर्ज पंचम ने भारत सरकार की राजधानी कलकत्ता से दिल्ली स्थानांतरित करने की घोषणा की। प्रशासनिक बदलाव 1912 से शुरू हुआ।",32]
];

export const historyPyq2015Questions = rows.map(([topic,q,o,a,e,questionNo],i) => {
  const shift = (i * 3 + 1) % 4;
  const options = o.map((_,j) => o[(j + shift) % 4]);
  return {
    id: "HIS-PYQ-2015-" + String(questionNo).padStart(3,"0"),
    subject: "HIS",
    topic,
    q,
    o: options,
    a: (a - shift + 4) % 4,
    e,
    kind: "verified-pyq-adaptation",
    year: 2015,
    paperSet: "Annual",
    questionNo,
    sourceName: "BSEB Intermediate Annual Examination 2015 · History (321)",
    sourceUrl
  };
});
