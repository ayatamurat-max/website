import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Parotis Ameliyatı: Kulak Önündeki Şişlik, Yüz Siniri ve İyileşme",
  description: "Kulak önündeki şişlik kanser midir, parotis ameliyatı nasıl yapılır, yüz felci riski nedir, iz kalır mı, kaç günde iyileşilir? KBB uzmanı anlatıyor.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Kulağınızın önünde ya da hemen altında ağrısız bir şişlik fark ettiyseniz büyük olasılıkla parotis bezinden söz ediyoruz. Bu bölgedeki kitlelerin yaklaşık %80’i iyi huyludur. Yine de her biri değerlendirilmelidir, çünkü iyi huylu olduğunu dışarıdan bakarak söyleyemeyiz." },
    { type: 'h2', text: "Parotis bezi nedir?" },
    { type: 'p', text: "En büyük tükürük bezidir; iki kulağın önünde birer tane bulunur. Yüzü hareket ettiren sinir bu bezin içinden geçer ve orada dallara ayrılır. Ameliyatı özel kılan da budur: asıl iş şişliği almak değil, siniri koruyarak almaktır." },
    { type: 'h2', text: "Ameliyattan önce hangi tetkikler yapılır?" },
    { type: 'p', text: "Genellikle ultrason, gerekirse MR ve ince iğne biyopsisi. Biyopsi güçlü bir ipucu verir ama kesin tanı, çıkarılan dokunun patolojisiyle konur." },
    { type: 'h2', text: "İyi huyluysa neden ameliyat?" },
    { type: 'p', text: "İyi huylu kitleler yavaş büyür. En sık görüleni olan pleomorfik adenom yıllar içinde kötü huyluya dönüşebilir. Küçükken yapılan ameliyat, büyüdüğünde yapılandan kolaydır. Öte yandan bazı kitlelerde, örneğin ileri yaştaki hastalarda görülen Warthin tümöründe, düzenli takip de konuşulabilir." },
    { type: 'h2', text: "Ameliyat nasıl yapılır?" },
    { type: 'p', text: "Kesi kulağın önündeki doğal kıvrımdan başlar, kulak memesinin altından boyun çizgisine uzanır. Yüz siniri bulunur, dalları izlenir ve kitle çevresindeki sağlam dokuyla birlikte çıkarılır. Genel anesteziyle 2 – 4 saat sürer, 1 – 2 gece hastanede kalınır." },
    { type: 'h2', text: "Yüzüm felç olur mu?" },
    { type: 'p', text: "En çok korkulan soru bu. Geçici zayıflık 100 hastanın yaklaşık 10 – 40’ında görülür; çıkarılan dokunun miktarına bağlıdır ve çoğunlukla 6 – 12 ayda düzelir. İyi huylu kitlelerin ilk ameliyatında kalıcı zayıflık yaklaşık 100’de 1 – 3’tür." },
    { type: 'callout', text: "Cerrahınıza sinir monitörü kullanıp kullanmadığını ve kitlenin sinire göre nerede olduğunu sorun." },
    { type: 'h2', text: "İyileşme" },
    {
      type: 'steps',
      items: [
        { title: "İlk 1 – 2 gün", text: "Gerginlik ve hafif-orta ağrı. İnce bir dren, sıvı azalınca çıkarılır." },
        { title: "1. hafta", text: "Dikişler 5 – 7. günlerde alınır. Kulak memesinde uyuşukluk belirgindir. Patoloji sonucu genellikle bu dönemde çıkar." },
        { title: "1 – 2. hafta", text: "Çoğu kişi masa başı işe döner." },
        { title: "2 – 3. hafta", text: "Ağır kaldırma ve yoğun spor bu süreye kadar ertelenir." },
        { title: "3 – 12. ay", text: "İz solar, kulak memesindeki uyuşukluk azalır." },
      ],
    },
    { type: 'h2', text: "Sık karşılaşılan iki durum" },
    {
      type: 'ul',
      items: [
        "Kulak memesinde uyuşukluk: o bölgenin duyu siniri çoğu ameliyatta etkilenir. Azalır ama bir kısmı kalıcı olabilir.",
        "Yemek yerken yanakta terleme (Frey sendromu): aylar sonra ortaya çıkabilir, tedavisi vardır.",
      ],
    },
    { type: 'h2', text: "Ne zaman beklemeden başvurmalı?" },
    { type: 'p', text: "Şişlik hızla büyüyorsa, ağrı varsa, yüzünüzün o tarafında zayıflık başladıysa ya da boyunda ikinci bir şişlik fark ettiyseniz birkaç gün içinde bir KBB hekimine görünün." },
    { type: 'p', text: "Risklerin tamamı [parotidektomi onam formunda](/belgeler/onam-formlari/parotidektomi)." },
  ],
};

export default t;
