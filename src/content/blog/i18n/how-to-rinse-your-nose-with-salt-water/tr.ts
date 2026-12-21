import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Tuzlu Suyla Burun Nasıl Yıkanır? Ölçü ve Adımlar",
  description: "Evde burun yıkama suyu ölçüsü nedir, ne kadar tuz konur, karbonat gerekir mi, burun günde kaç kez yıkanır? KBB uzmanından adım adım anlatım ve dikkat edilecekler.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Kısa cevap: bir su bardağı (yaklaşık 240 ml) kaynatılıp ılıtılmış suya, iyotsuz tuz ve karbonattan hazırlanmış karışımdan bir çay kaşığı. Ayrıntılar önemli, çünkü burnu yakan şey genellikle yıkamanın kendisi değil, yanlış ölçüdür." },
    { type: 'h2', text: "Ölçü" },
    {
      type: 'ul',
      items: [
        "3 çay kaşığı iyotsuz, katkısız tuz ile 1 çay kaşığı karbonatı karıştırın. Kapalı, kuru bir kapta saklayın.",
        "Her yıkama için 240 ml suya bu karışımdan 1 çay kaşığı ekleyin.",
        "Yanma olursa karışımı azaltın.",
      ],
    },
    { type: 'p', text: "Buradaki çay kaşığı yaklaşık 5 ml’lik ölçü kaşığıdır (Türkiye’deki küçük çay kaşığı değil, tatlı kaşığına yakın). Emin değilseniz eczaneden hazır poşet alın; ölçü derdi kalmaz." },
    { type: 'h2', text: "Su nasıl olmalı?" },
    { type: 'p', text: "Musluk suyu doğrudan kullanılmaz. Distile, steril ya da kaynatılıp ılıtılmış su kullanın. Nadir de olsa musluk suyundaki mikroorganizmalar burundan girdiğinde ciddi enfeksiyon yapabilir. Şişe ve maden suyu dahil bütün seçenekleri [hangi su yazısında](/blog/which-water-for-nasal-rinse) karşılaştırdım." },
    { type: 'h2', text: "Adım adım" },
    {
      type: 'steps',
      items: [
        { title: "Ellerinizi yıkayın, şişeyi hazırlayın", text: "Burun yıkama şişesi, neti kabı ya da iğnesiz büyük enjektör olabilir." },
        { title: "Lavabonun üzerine eğilin", text: "Başınızı hafif yana çevirin, ağzınızı açık tutun ve ağızdan nefes alın." },
        { title: "Üstteki delikten yavaşça verin", text: "Su öbür delikten ya da ağızdan çıkar. Sertçe sıkmayın." },
        { title: "Diğer tarafı yıkayın", text: "Suyun yarısını her tarafa kullanın." },
        { title: "Nazikçe sümkürün", text: "Tek tek, bastırmadan. Sert sümkürmek suyu kulağa itebilir." },
        { title: "Şişeyi temizleyin", text: "Kaynatılmış ya da distile suyla durulayın, açıkta kurutun." },
      ],
    },
    { type: 'h2', text: "Günde kaç kez?" },
    { type: 'p', text: "Belirti varken günde 1 – 2 kez çoğu kişiye yeter. Sprey ilaç kullanıyorsanız önce yıkayın, sonra ilacı sıkın." },
    { type: 'callout', text: "Yıkama hafif olmalı. Kulağınız doluyorsa basınç fazladır." },
    { type: 'h2', text: "Ne zaman yapmayın, ne zaman sorun?" },
    {
      type: 'ul',
      items: [
        "Burnunuz tamamen tıkalıysa ve su geçmiyorsa zorlamayın.",
        "Kulak ağrısı ya da kulak iltihabı varsa ara verin.",
        "Yeni burun ameliyatı olduysanız cerrahınızın söylediği zamanı bekleyin.",
        "Küçük çocuklarda ölçüyü ve yöntemi hekiminize sorun.",
      ],
    },
    { type: 'p', text: "Belirtiler 10 günden uzun sürüyorsa, yüksek ateş, şiddetli yüz ağrısı ya da göz çevresinde şişlik varsa yıkamayla vakit kaybetmeyin, muayene olun." },
    { type: 'h2', text: "Kaynaklar" },
    {
      type: 'ul',
      items: [
        "American Academy of Allergy, Asthma & Immunology. Saline Sinus Rinse Recipe. https://www.aaaai.org/tools-for-the-public/conditions-library/allergies/saline-sinus-rinse-recipe",
        "MedlinePlus. Saline nasal washes. https://medlineplus.gov/ency/patientinstructions/000801.htm",
      ],
    },
  ],
};

export default t;
