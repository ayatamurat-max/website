import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Ağzı Açık Uyumak: Nedeni Burun mu?",
  description: "Neden ağzım açık uyuyorum, sabah ağzım neden kuru? Burun tıkanıklığı, septum eğriliği, alerji, geniz eti ve uyku apnesi: KBB uzmanı nedenleri ve ne yapılacağını anlatıyor.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Sabah kuru bir ağızla uyanıyor, yastıkta ıslaklık görüyor ya da eşinizden “ağzın açık uyuyorsun” sözünü duyuyorsanız, akla ilk gelecek yer burundur. Uykuda doğal yol burundan nefes almaktır; ağız çoğu zaman burun yetmediğinde açılır." },
    { type: 'h2', text: "Burun tıkanıklığı neden gece artar?" },
    { type: 'p', text: "Yatınca burun içindeki damarlar dolar ve doku şişer. Bir tarafı zaten dar olan burunda, alttaki taraf kapandığında açık yol kalmayabilir. Gündüz “idare eden” burun bu yüzden gece yetmez." },
    { type: 'h2', text: "En sık nedenler" },
    {
      type: 'ul',
      items: [
        "Septum eğriliği: çoğu zaman hep aynı taraf tıkalıdır.",
        "Alerji: hapşırık, kaşıntı, mevsimle ya da tozla artış.",
        "Burun açıcı spreyin uzun kullanımı: [sprey bağımlılığı yazısı](/blog/nasal-spray-addiction).",
        "Konkaların sürekli şiş olması.",
        "Çocuklarda büyük geniz eti ve bademcik.",
        "Zayıf burun valvi: nefes alırken burun kanadı içe çöker.",
      ],
    },
    { type: 'p', text: "Burnunuz açık olduğu hâlde ağzınız açılıyorsa sırtüstü yatmak, çene yapısı ya da alışkanlık da rol oynayabilir." },
    { type: 'h2', text: "Horlama da varsa" },
    { type: 'p', text: "Yalnızca horlama ile uyku apnesi aynı şey değildir. Uykuda nefesinizin durduğunu gören varsa, boğulur gibi uyanıyorsanız, sabah baş ağrınız ya da gündüz aşırı uykunuz oluyorsa uyku değerlendirmesi gerekir. Burun tıkanıklığı ağızdan solunuma ve horlamaya katkıda bulunur, ama yalnızca burnu açmak her uyku apnesini tedavi etmez." },
    { type: 'callout', text: "Ağzı bantlamadan önce burnun neden tıkalı olduğunu bulun. Burnu tıkalı ya da apnesi olan birinde ağız bandı risklidir." },
    { type: 'p', text: "Bunun ayrıntısı [ağız bantlama yazısında](/blog/mouth-taping-sleep)." },
    { type: 'h2', text: "Evde ne deneyebilirsiniz?" },
    {
      type: 'steps',
      items: [
        { title: "Bir hafta not tutun", text: "Hangi taraf tıkalı, hangi pozisyonda, sabah ağız kuru mu?" },
        { title: "Burnu tuzlu suyla yıkayın", text: "Yatmadan önce, doğru suyla." },
        { title: "Yatağın başını yükseltin, yan yatın", text: "Bazı kişilerde fark yaratır." },
        { title: "Alkolü ve ağır akşam yemeğini azaltın", text: "Horlamayı artırabilirler." },
      ],
    },
    { type: 'h2', text: "Ne zaman muayene?" },
    { type: 'p', text: "Şikâyet birkaç haftadan uzun sürüyorsa, hep aynı taraf tıkalıysa ya da yukarıdaki apne belirtilerinden biri varsa bekleme. Muayenede burnun içine bakılır, gerekirse endoskopi yapılır. Septum eğriliği belirginse [septoplasti](/septoplasti) konuşulur; alerjiyse ilaç tedavisi öncedir. Hangi düzene uyduğunuzu [kısa testle](/araclar/nefes-testi) görebilirsiniz." },
    { type: 'p', text: "Çocuklarda sürekli ağızdan nefes alma diş ve yüz gelişimini etkileyebilir; “büyüyünce geçer” demeden bir KBB muayenesi yaptırın." },
    { type: 'h2', text: "Kaynaklar" },
    {
      type: 'ul',
      items: [
        "Nasal obstruction in snoring and obstructive sleep apnea: review. https://pubmed.ncbi.nlm.nih.gov/9809490/",
        "MSD Manual. Snoring. https://www.msdmanuals.com/en-jp/professional/neurologic-disorders/sleep-and-wakefulness-disorders/snoring",
      ],
    },
  ],
};

export default t;
