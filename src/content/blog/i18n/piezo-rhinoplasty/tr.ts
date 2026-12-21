import type { PostTranslation } from '../../types';

const t: PostTranslation = {
  title: "Piezo Rinoplasti Neyi Değiştirir, Neyi Değiştirmez?",
  description: "Piezo (ultrasonik) rinoplasti nedir, morarmayı ve şişliği azaltır mı, sonucu daha mı iyi yapar? KBB uzmanı araştırmaların gösterdiğini ve göstermediğini anlatıyor.",
  readMinutes: 2,
  body: [
    { type: 'p', text: "Piezo, burun kemiğini ultrasonik titreşimle kesip şekillendiren bir cihazdır. Ameliyatın adı değil, kemik aşamasında kullanılan bir araçtır. Ben çoğu rinoplastide açık teknikle birlikte kullanıyorum; ama ondan beklenebilecek şeyin bir sınırı var." },
    { type: 'h2', text: "Piezo ne yapar?" },
    { type: 'p', text: "Klasik yöntemde kemik, osteotom denen ince keskilerle kesilir ve törpüyle düzeltilir. Piezo ucu ise kemiği çok küçük titreşimlerle keser. Bu titreşim sert dokuda etkilidir; çevredeki yumuşak dokuya zarar verme olasılığı daha düşüktür." },
    { type: 'p', text: "Cerrah için asıl fark kontroldür: kesinin yeri ve yönü görülerek ilerlenir." },
    { type: 'h2', text: "Araştırmalar ne diyor?" },
    { type: 'p', text: "2024’te yayımlanan ve 12 randomize çalışmayı birleştiren bir analizde piezo ile ameliyat edilen 292 olgu, klasik yöntemle ameliyat edilen 338 olguyla karşılaştırıldı. Piezo grubunda ameliyat sonrası şişlik 2. ve 7. günlerde daha azdı. Daha önceki derlemeler de morarma ve ağrı için benzer yönde sonuç bildiriyor." },
    { type: 'p', text: "Dikkat edin: bu sonuçlar ilk haftayla ilgilidir. Burnun bir yıl sonraki görünümünü tek başına belirleyen şey kemiği hangi aletle kestiğiniz değildir." },
    { type: 'h2', text: "Piezo neyi değiştirmez?" },
    {
      type: 'ul',
      items: [
        "Burun ucunu şekillendirmez. Uç kıkırdaktır; orada dikiş ve destek konuşur.",
        "Kalın cildi inceltmez.",
        "Septum eğriliğini ya da nefes sorununu tek başına düzeltmez.",
        "Kötü bir planı iyi yapmaz.",
        "İyileşmenin tamamını kısaltmaz. Burun ucundaki ödem yine aylar içinde iner.",
      ],
    },
    { type: 'callout', text: "Aletin adı değil, planın doğruluğu önemlidir." },
    { type: 'h2', text: "Her burunda gerekir mi?" },
    { type: 'p', text: "Hayır. Kemikte iş yoksa, örneğin yalnızca burun ucu düzeltilecekse, piezonun katkısı da azdır. Kemerli, geniş ya da eğri kemik yapısında ise kontrollü kesi işe yarar." },
    { type: 'h2', text: "Morarma olur mu?" },
    { type: 'p', text: "Olabilir, ama şart değildir. Kendi hastalarımın çoğunda belirgin morarma görmüyorum. Kan sulandırıcı ilaçlar, bazı takviyeler ve sigara bunu değiştirebilir; ameliyattan önce kullandığınız her şeyi söyleyin." },
    { type: 'h2', text: "Cerrahınıza ne sorabilirsiniz?" },
    { type: 'p', text: "“Piezo kullanıyor musunuz?” yerine “Benim burnumda kemiğe ne yapmayı planlıyorsunuz ve neden?” diye sorun. İkinci sorunun cevabı size çok daha fazlasını anlatır. İyileşmenin genel akışını [hafta hafta iyileşme yazısında](/blog/rhinoplasty-recovery-timeline) bulabilirsiniz." },
    { type: 'h2', text: "Kaynaklar" },
    {
      type: 'ul',
      items: [
        "Piezo ve klasik osteotomi: randomize çalışmaların meta-analizi, Journal of Clinical Medicine, 2024. https://www.ncbi.nlm.nih.gov/pmc/articles/PMC11242129/",
        "Tsikopoulos A. ve ark. Piezoelectric or Conventional Osteotomy in Rhinoplasty? ORL, 2020. https://doi.org/10.1159/000506707",
      ],
    },
  ],
};

export default t;
