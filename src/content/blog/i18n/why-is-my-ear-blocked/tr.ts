import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Kulağım Neden Tıkalı? Kir, Sıvı ya da Ani İşitme Kaybı",
  description: "Kulak tıkanıklığı neden olur, evde ne yapılır, ne yapılmaz? Kulak kiri, sıvı, uçuş sonrası basınç ve acil olan ani işitme kaybını ayırmanıza yardımcı bir rehber.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Kulak tıkanıklığının çoğu nedeni basittir: kir, soğuk algınlığı, uçuş. Ama aynı his bazen bir acilin belirtisidir. O yüzden önce şu soru: işitmeniz birden mi azaldı?" },
    { type: 'callout', text: "Bir kulakta işitme aniden ya da birkaç gün içinde azaldıysa beklemeyin. Kir sanıp damla damlatmayın, aynı gün bir KBB hekimine ya da acile başvurun." },
    { type: 'p', text: "Nedenini [ani işitme kaybı yazısında](/blog/sudden-hearing-loss) anlattım; erken tedavi bu yüzden önemli." },
    { type: 'h2', text: "Belirtiye göre olası nedenler" },
    {
      type: 'ul',
      items: [
        "Yavaş yavaş gelişen dolgunluk, kaşıntı, duştan sonra artış: kulak kiri olabilir.",
        "Nezleyle birlikte ya da sonrasında, yutkununca çıtırtı: orta kulakta basınç ya da sıvı.",
        "Uçuş veya dalıştan sonra: basınç eşitlenmemiş olabilir.",
        "Ağrı, akıntı, kulağa dokununca hassasiyet: dış ya da orta kulak iltihabı.",
        "Çınlama ve baş dönmesiyle birlikte: iç kulak değerlendirilmelidir.",
        "Çene hareketiyle değişen dolgunluk: çene eklemi kaynaklı olabilir.",
      ],
    },
    { type: 'h2', text: "Kulak kiriyse" },
    { type: 'p', text: "Kir normalde kendiliğinden dışarı atılır. Pamuklu çubuk onu içeri iter ve sıkıştırır. Yumuşatıcı damla çoğu kişide işe yarar. Kulak mumunun ya da kulak vakumunun işe yaradığına dair kanıt yok. Kulak zarında delik, kulakta tüp, ağrı ya da akıntı varsa damla kullanmadan önce sorun. Daha fazlası [kulak kiri yazısında](/blog/earwax-cotton-swabs)." },
    { type: 'h2', text: "Sıvı ya da basınçsa" },
    { type: 'p', text: "Nezle sonrası dolgunluk çoğunlukla haftalar içinde geçer. Yutkunmak, sakız çiğnemek ve esnemek yardımcı olur. Burnu kapatıp hafifçe üflemek denenebilir ama zorlanmamalıdır." },
    { type: 'p', text: "Yetişkinde haftalarca süren, tek taraflı sıvı mutlaka muayene ister. Çok nadiren burnun arkasındaki bir kitleye bağlı olabilir ve orası ancak endoskopla görülür." },
    { type: 'h2', text: "Çocuklarda" },
    { type: 'p', text: "Çocuk “kulağım tıkalı” demeyebilir. Televizyonun sesini açar, seslenince dönmez, derste dalgın görünür. Orta kulakta sıvı genellikle 3 ay içinde kendiliğinden geçer; daha uzun sürerse işitme testi ve takip gerekir." },
    { type: 'h2', text: "Ne zaman muayene?" },
    {
      type: 'steps',
      items: [
        { title: "Bugün", text: "Ani işitme kaybı, şiddetli baş dönmesi, yüzde kayma, kulak arkasında şişlik ve ateş." },
        { title: "Birkaç gün içinde", text: "Ağrı, akıntı, giderek azalan işitme." },
        { title: "Bu ay", text: "Üç haftayı geçen dolgunluk, tekrarlayan kir, yeni başlayan çınlama." },
      ],
    },
    { type: 'h2', text: "Kaynaklar" },
    {
      type: 'ul',
      items: [
        "NHS. Earwax build-up. https://www.nhs.uk/conditions/earwax/",
        "NHS. Glue ear. https://www.nhs.uk/conditions/glue-ear/",
        "RNID. Sudden hearing loss. https://rnid.org.uk/information-and-support/hearing-loss/types-and-causes/sudden-hearing-loss/",
      ],
    },
  ],
};

export default t;
