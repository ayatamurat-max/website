import type { CrystalStrings } from './types';

const t: CrystalStrings = {
  dizzy: 'Baş dönmesi', level: 'Bölüm', stage: 'Oyun alanı. Başı çevirmek için sol ve sağ ok tuşlarını kullanın.', gravity: 'Yer çekimi', nest: 'Yuva', sensor: 'Algılayıcı', left: 'Sola çevir', right: 'Sağa çevir',
  postures: ['Oturuyor', 'Sırtüstü yatıyor', 'Öbür yana dönüyor', 'Doğruluyor'],
  startTitle: 'Kristaller yanlış yere kaçtı', startText: 'Başı ok yönünde geriye çevirin. Kristaller kanaldan kayıp yuvasına dönsün. Acele ederseniz baş dönmesi artar.',
  playSensor: 'Telefonu eğerek oyna', playFinger: 'Parmakla oyna', play: 'Başla', noSensor: 'Hareket sensörü kullanılamıyor. Parmağınızla ya da düğmelerle çevirin.',
  msgLean: 'Telefonu hafifçe yana eğin. Çok eğdikçe hızlanır.', msgTurn: 'Başı parmağınızla ya da düğmelerle çevirin.',
  msgFast: 'Kristaller hızlı akıyor. Durun, yerleşsinler.', msgWrong: 'Ters yön. Kristaller algılayıcıya doğru kayıyor.', msgCupula: 'Kristaller algılayıcıya çarptı!', msgJolt: 'Dikkat, hasta başını oynatacak!', msgHome: 'Bir kristal yuvasında.',
  lostTitle: 'Başı çok döndü', lostText: 'Biraz çevirin, kristaller durana kadar bekleyin, sonra devam edin.', retry: 'Yeniden dene',
  wonTitle: 'Kristaller yuvasında!', next: 'Sonraki bölüm', again: 'Bu bölümü tekrarla',
  facts: ['Bu kristaller gerçek: iç kulağınızda dengeyi sağlayan minik kalsiyum karbonat taneleridir.', 'Kristaller durunca dönme de durur. Bu yüzden atak genellikle bir dakikadan kısa sürer.', 'Muayenede hekim, başınızı ve gövdenizi adım adım çevirip her adımda bekler. Adı Epley manevrası.'],
  endTitle: 'Üç bölüm de tamam!', total: 'Toplam yıldız', share: 'Sonucu paylaş', shareText: 'Kulak kristallerini yerine oturttum. Yıldızım:', copied: 'Kopyalandı.', restart: 'Baştan oyna',
  story: [
    { title: 'Gerçekte ne oluyor?', text: 'İç kulakta yer çekimini algılayan minik kristaller vardır. Yerinden kopan kristaller yarım daire kanallarından birine kaçarsa, başınızı oynattığınızda kanaldaki sıvıyı sürükler. Beyin bunu “dönüyorum” diye okur ve gözler titrer. Yatakta dönünce ya da yukarı bakınca gelen, kısa süren bu baş dönmesinin adı iyi huylu pozisyonel vertigodur (BPPV).' },
    { title: 'Oyun gerçeğe ne kadar benziyor?', text: 'Kristallerin yer çekimiyle kayması, hızlı harekette dönmenin artması ve beklemenin işe yaraması gerçektir. Hekim ise başı böyle bir çark gibi döndürmez; aynı yolu başınızı ve gövdenizi yana çevirerek, birkaç adımda izler. Çoğu hasta bir ya da birkaç uygulamada rahatlar.' },
  ],
  article: 'Vertigo yazısını okuyun →',
  note: { title: 'Bu oyun tedavi değildir', text: 'Hangi kulağın ve hangi kanalın etkilendiği muayeneyle anlaşılır. Yanlış kulağa ya da yanlış kanala yapılan manevra işe yaramaz, şikâyeti artırabilir. Oynadıklarınızı kendi başınıza uygulamayın.' },
  urgent: { title: 'Bunlar varsa hemen acile gidin ya da 112’yi arayın', text: 'Baş dönmesiyle birlikte çift görme ya da görme kaybı, işitme kaybı, konuşma bozukluğu, kol ya da bacakta güçsüzlük veya uyuşma, daha önce yaşamadığınız şiddette baş ağrısı.' },
};

export default t;
