import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Burun Ameliyatında 3D ve Yapay Zekâ Simülasyonu Ne Kadar Güvenilir?",
  description: "Rinoplasti simülasyonu gerçek sonucu gösterir mi, telefon uygulamaları ve yapay zekâ görüntüleri işe yarar mı? Araştırmalar ve bir KBB uzmanının görüşü.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Simülasyon bir söz değil, bir sohbet aracıdır. Doğru kullanıldığında ne istediğinizi anlatmanızı kolaylaştırır. Yanlış kullanıldığında ulaşılamayacak bir burnu hedef yapar." },
    { type: 'h2', text: "Üç ayrı şey, tek isim" },
    {
      type: 'ul',
      items: [
        "Muayenede yapılan simülasyon: cerrah sizin yüzünüzün üzerinde, yapılabilir sınırlar içinde değişiklik gösterir.",
        "3D tarama sistemleri: yüzün üç boyutlu görüntüsünde ölçerek çalışır.",
        "Telefon uygulamaları ve yapay zekâ filtreleri: güzel bir yüz üretir, sizin kıkırdağınızı ve cildinizi bilmez.",
      ],
    },
    { type: 'p', text: "İlk ikisi cerrahi planla ilgilidir, üçüncüsü eğlencedir." },
    { type: 'h2', text: "Araştırmalar ne diyor?" },
    { type: 'p', text: "2025’te yayımlanan 38 hastalık bir çalışmada 3D simülasyon ile gerçek sonuç arasındaki uyum arttıkça memnuniyet de artıyordu. Çalışma küçük ve geriye dönük; ilişki gösterir, neden-sonuç kanıtlamaz." },
    { type: 'p', text: "Daha eski bir çalışmada üç KBB uzmanı, simülasyonla gerçek sonucu karşılaştırdı ve genel doğruluğu %86 olarak puanladı. Aynı çalışmada simülasyon yapılan ve yapılmayan hastalar arasında memnuniyet farkı bulunmadı." },
    { type: 'p', text: "Yani simülasyon oldukça yakın olabilir, ama tek başına daha mutlu hasta anlamına gelmez." },
    { type: 'h2', text: "Simülasyon neyi gösteremez?" },
    {
      type: 'ul',
      items: [
        "Cildinizin yeni iskelete nasıl oturacağını",
        "Ödemin ne kadar süreceğini",
        "Nedbe dokusunun nasıl gelişeceğini",
        "Burnunuzdan nasıl nefes alacağınızı",
      ],
    },
    { type: 'callout', text: "Ekranda burun durağandır. Gerçek burun nefes alır, güler ve bir yıl boyunca değişir." },
    { type: 'h2', text: "Nasıl kullanmalı?" },
    {
      type: 'steps',
      items: [
        { title: "Hedefi değil yönü konuşun", text: "“Tam bu” yerine “kemer bu kadar azalsın”." },
        { title: "Cerrahınıza sorun", text: "“Bu görüntünün hangi kısmı benim burnumda mümkün değil?” En yararlı cevap budur." },
        { title: "Uygulama görüntüsünü getirin ama açıklayın", text: "Neyi beğendiğinizi söyleyin; görüntünün kendisi plan olmaz." },
      ],
    },
    { type: 'h2', text: "Siteye neden “yeni burnunu gör” aracı koymadım?" },
    { type: 'p', text: "Çünkü sizi muayene etmeden üretilen bir görüntünün tıbbi karşılığı yok ve fotoğrafınız kişisel veridir. Bunun yerine [ön değerlendirme formunu](/araclar/on-degerlendirme) doldurabilirsiniz. Yapay zekâ yüzleri hakkında ne düşündüğümü [bu yazıda](/blog/ai-face-rhinoplasty-consultation) anlattım." },
    { type: 'h2', text: "Kaynaklar" },
    {
      type: 'ul',
      items: [
        "3D simülasyon doğruluğu ve rinoplasti memnuniyeti (38 hasta), 2025. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC12493035/",
        "Ameliyat öncesi bilgisayar simülasyonunun doğruluğu. https://pubmed.ncbi.nlm.nih.gov/25158684",
      ],
    },
  ],
};

export default t;
