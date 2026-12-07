// Языки путеводителя: ?lang= → сохранённый выбор → язык браузера → английский.
// Тексты интерфейса — здесь; истории мест — в самих страницах (data-i18n блоки по языкам).
const LANGS = [
  ['en', 'English'], ['ru', 'Русский'], ['es', 'Español'], ['pt', 'Português'], ['fr', 'Français'],
  ['de', 'Deutsch'], ['it', 'Italiano'], ['tr', 'Türkçe'], ['ar', 'العربية'], ['hi', 'हिन्दी'],
  ['zh', '中文'], ['ja', '日本語'], ['ko', '한국어'], ['uk', 'Українська'],
];
const RTL = ['ar'];

const T = {
  en: {
    nav_map: 'Map', nav_routes: 'Routes', nav_sights: 'Sights', nav_food: 'Local favourites', nav_reviews: 'Reviews', nav_support: 'Say thanks',
    hero_kicker: 'A living guide', hero_title: 'Jamaica, <em>place by place</em>', hero_sub: 'History, waterfalls, forts and great houses — and the local kitchens, guest houses and shops around them. Pick a route, open a place, read its story.',
    st_places: 'places', st_sights: 'sights with stories', st_routes: 'routes',
    map_title: 'The island on one map', map_sub: 'Tap a pin to open the place. Switch layers to see sights, food or places to stay.',
    l_see: 'Sights', l_eat: 'Eat & drink', l_stay: 'Stay', l_other: 'Everything else',
    routes_title: 'Ready-made routes', routes_sub: 'Day trips built around what is worth seeing — with food stops along the way.', days: 'day', days_n: 'days', stops: 'stops', show_route: 'Show on map', km: 'km',
    sights_title: 'Places with a story', sights_sub: 'Forts, ruins, falls and monuments — each with its history, photos and the way there.', read: 'Read the story →',
    fav_title: 'Local favourites', fav_sub: 'Restaurants, guest houses, salons and shops across the island.', website: 'Website →', map: 'Map', call: 'Call', search: 'Search a name, town or kind of place…', all_towns: 'All towns', all: 'All', more: 'Show more', n_places: 'places', new_site: 'New website',
    g_eat: 'Eat & drink', g_stay: 'Stay', g_beauty: 'Beauty & care', g_auto: 'Cars & repair', g_health: 'Health', g_active: 'Tours & fitness', g_shop: 'Shops',
    rev_title: 'Travellers’ notes', rev_sub: 'Been here? Share an impression, a tip, a wish or an idea for the guide.', rev_place_sub: 'Been here? Leave a note for the next traveller.', name: 'Your name', text: 'Your impression, tip or suggestion', send: 'Post', sent_ok: 'Thank you! Your note is posted.', sent_pending: 'Thank you! Notes with links appear after a quick check.', sent_err: 'Could not send — please try again later.', no_reviews: 'No notes yet — be the first.', guest: 'Guest',
    sup_title: 'Like the guide?', sup_text: 'We write the stories, map the places and keep everything free to read. If it helped your trip, say thanks — it keeps the guide growing.', sup_btn: 'Say thanks ♥', share: 'Share', copied: 'Link copied',
    history: 'History', photos: 'Photos', location: 'How to get there', directions: 'Directions', nearby: 'Nearby', sources: 'Sources', back: '← Back to the guide', story_lang: 'This story is not yet translated into your language — here it is in English.', open_maps: 'Open in Google Maps', from_town: 'near',
    language: 'Language',
  },
  ru: {
    nav_map: 'Карта', nav_routes: 'Маршруты', nav_sights: 'Места', nav_food: 'Местные любимцы', nav_reviews: 'Отзывы', nav_support: 'Сказать спасибо',
    hero_kicker: 'Живой путеводитель', hero_title: 'Ямайка, <em>место за местом</em>', hero_sub: 'История, водопады, форты и старые усадьбы — и рядом местные кухни, гостевые дома и лавки. Выберите маршрут, откройте место, прочитайте его историю.',
    st_places: 'мест', st_sights: 'мест с историей', st_routes: 'маршрутов',
    map_title: 'Весь остров на одной карте', map_sub: 'Нажмите на метку, чтобы открыть место. Переключайте слои: места, еда, жильё.',
    l_see: 'Достопримечательности', l_eat: 'Еда и напитки', l_stay: 'Жильё', l_other: 'Всё остальное',
    routes_title: 'Готовые маршруты', routes_sub: 'Поездки на день вокруг того, что стоит увидеть, — с остановками поесть.', days: 'день', days_n: 'дня', stops: 'остановок', show_route: 'Показать на карте', km: 'км',
    sights_title: 'Места с историей', sights_sub: 'Форты, руины, водопады и памятники — у каждого история, фото и как добраться.', read: 'Читать историю →',
    fav_title: 'Местные любимцы', fav_sub: 'Рестораны, гостевые дома, салоны и лавки по всему острову.', website: 'Сайт →', map: 'Карта', call: 'Позвонить', search: 'Название, город или вид места…', all_towns: 'Все города', all: 'Все', more: 'Показать ещё', n_places: 'мест', new_site: 'Новый сайт',
    g_eat: 'Еда и напитки', g_stay: 'Жильё', g_beauty: 'Красота', g_auto: 'Авто и ремонт', g_health: 'Здоровье', g_active: 'Туры и спорт', g_shop: 'Магазины',
    rev_title: 'Заметки путешественников', rev_sub: 'Были здесь? Поделитесь впечатлением, советом, пожеланием или идеей для путеводителя.', rev_place_sub: 'Были здесь? Оставьте заметку следующему путешественнику.', name: 'Ваше имя', text: 'Впечатление, совет или предложение', send: 'Отправить', sent_ok: 'Спасибо! Заметка опубликована.', sent_pending: 'Спасибо! Заметки со ссылками появляются после быстрой проверки.', sent_err: 'Не получилось отправить — попробуйте позже.', no_reviews: 'Заметок пока нет — будьте первым.', guest: 'Гость',
    sup_title: 'Нравится путеводитель?', sup_text: 'Мы пишем истории, отмечаем места на карте и держим всё бесплатным. Если путеводитель помог в поездке — скажите спасибо, так он будет расти.', sup_btn: 'Сказать спасибо ♥', share: 'Поделиться', copied: 'Ссылка скопирована',
    history: 'История', photos: 'Фото', location: 'Как добраться', directions: 'Маршрут', nearby: 'Рядом', sources: 'Источники', back: '← К путеводителю', story_lang: 'Эта история ещё не переведена на ваш язык — вот она по-английски.', open_maps: 'Открыть в Google Картах', from_town: 'возле',
    language: 'Язык',
  },
  es: {
    nav_map: 'Mapa', nav_routes: 'Rutas', nav_sights: 'Lugares', nav_food: 'Favoritos locales', nav_reviews: 'Opiniones', nav_support: 'Dar las gracias',
    hero_kicker: 'Una guía viva', hero_title: 'Jamaica, <em>lugar a lugar</em>', hero_sub: 'Historia, cascadas, fuertes y casas coloniales, y a su alrededor cocinas locales, casas de huéspedes y tiendas. Elige una ruta, abre un lugar, lee su historia.',
    st_places: 'lugares', st_sights: 'lugares con historia', st_routes: 'rutas',
    map_title: 'La isla en un mapa', map_sub: 'Toca un marcador para abrir el lugar. Cambia de capa para ver lugares, comida o alojamiento.',
    l_see: 'Lugares de interés', l_eat: 'Comer y beber', l_stay: 'Alojamiento', l_other: 'Todo lo demás',
    routes_title: 'Rutas listas', routes_sub: 'Excursiones de un día en torno a lo que vale la pena ver, con paradas para comer.', days: 'día', days_n: 'días', stops: 'paradas', show_route: 'Ver en el mapa', km: 'km',
    sights_title: 'Lugares con historia', sights_sub: 'Fuertes, ruinas, cascadas y monumentos, cada uno con su historia, fotos y cómo llegar.', read: 'Leer la historia →',
    fav_title: 'Favoritos locales', fav_sub: 'Restaurantes, casas de huéspedes, salones y tiendas de toda la isla.', website: 'Web →', map: 'Mapa', call: 'Llamar', search: 'Busca un nombre, ciudad o tipo de lugar…', all_towns: 'Todas las ciudades', all: 'Todo', more: 'Ver más', n_places: 'lugares', new_site: 'Web nueva',
    g_eat: 'Comer y beber', g_stay: 'Alojamiento', g_beauty: 'Belleza', g_auto: 'Coches y talleres', g_health: 'Salud', g_active: 'Tours y deporte', g_shop: 'Tiendas',
    rev_title: 'Notas de viajeros', rev_sub: '¿Has estado aquí? Comparte una impresión, un consejo, un deseo o una idea para la guía.', rev_place_sub: '¿Has estado aquí? Deja una nota para el próximo viajero.', name: 'Tu nombre', text: 'Tu impresión, consejo o sugerencia', send: 'Publicar', sent_ok: '¡Gracias! Tu nota está publicada.', sent_pending: '¡Gracias! Las notas con enlaces aparecen tras una revisión.', sent_err: 'No se pudo enviar. Inténtalo más tarde.', no_reviews: 'Aún no hay notas: sé el primero.', guest: 'Invitado',
    sup_title: '¿Te gusta la guía?', sup_text: 'Escribimos las historias, marcamos los lugares y todo es gratis. Si te ayudó en tu viaje, da las gracias: así la guía sigue creciendo.', sup_btn: 'Dar las gracias ♥', share: 'Compartir', copied: 'Enlace copiado',
    history: 'Historia', photos: 'Fotos', location: 'Cómo llegar', directions: 'Indicaciones', nearby: 'Cerca', sources: 'Fuentes', back: '← Volver a la guía', story_lang: 'Esta historia aún no está traducida a tu idioma; aquí está en inglés.', open_maps: 'Abrir en Google Maps', from_town: 'cerca de',
    language: 'Idioma',
  },
  pt: {
    nav_map: 'Mapa', nav_routes: 'Roteiros', nav_sights: 'Lugares', nav_food: 'Favoritos locais', nav_reviews: 'Opiniões', nav_support: 'Agradecer',
    hero_kicker: 'Um guia vivo', hero_title: 'Jamaica, <em>lugar por lugar</em>', hero_sub: 'História, cachoeiras, fortes e casarões — e ao redor cozinhas locais, pousadas e lojas. Escolha um roteiro, abra um lugar, leia a sua história.',
    st_places: 'lugares', st_sights: 'lugares com história', st_routes: 'roteiros',
    map_title: 'A ilha num só mapa', map_sub: 'Toque num marcador para abrir o lugar. Troque as camadas para ver atrações, comida ou hospedagem.',
    l_see: 'Atrações', l_eat: 'Comer e beber', l_stay: 'Hospedagem', l_other: 'Todo o resto',
    routes_title: 'Roteiros prontos', routes_sub: 'Passeios de um dia em torno do que vale a pena ver, com paradas para comer.', days: 'dia', days_n: 'dias', stops: 'paradas', show_route: 'Ver no mapa', km: 'km',
    sights_title: 'Lugares com história', sights_sub: 'Fortes, ruínas, cachoeiras e monumentos — cada um com história, fotos e como chegar.', read: 'Ler a história →',
    fav_title: 'Favoritos locais', fav_sub: 'Restaurantes, pousadas, salões e lojas por toda a ilha.', website: 'Site →', map: 'Mapa', call: 'Ligar', search: 'Procure um nome, cidade ou tipo de lugar…', all_towns: 'Todas as cidades', all: 'Tudo', more: 'Ver mais', n_places: 'lugares', new_site: 'Site novo',
    g_eat: 'Comer e beber', g_stay: 'Hospedagem', g_beauty: 'Beleza', g_auto: 'Carros e oficinas', g_health: 'Saúde', g_active: 'Passeios e esporte', g_shop: 'Lojas',
    rev_title: 'Notas de viajantes', rev_sub: 'Esteve aqui? Partilhe uma impressão, uma dica, um desejo ou uma ideia para o guia.', rev_place_sub: 'Esteve aqui? Deixe uma nota para o próximo viajante.', name: 'Seu nome', text: 'Sua impressão, dica ou sugestão', send: 'Publicar', sent_ok: 'Obrigado! Sua nota foi publicada.', sent_pending: 'Obrigado! Notas com links aparecem após uma verificação.', sent_err: 'Não foi possível enviar — tente mais tarde.', no_reviews: 'Ainda não há notas — seja o primeiro.', guest: 'Visitante',
    sup_title: 'Gostou do guia?', sup_text: 'Escrevemos as histórias, marcamos os lugares e tudo é gratuito. Se ajudou na sua viagem, agradeça — assim o guia continua a crescer.', sup_btn: 'Agradecer ♥', share: 'Compartilhar', copied: 'Link copiado',
    history: 'História', photos: 'Fotos', location: 'Como chegar', directions: 'Direções', nearby: 'Por perto', sources: 'Fontes', back: '← Voltar ao guia', story_lang: 'Esta história ainda não foi traduzida para o seu idioma — aqui está em inglês.', open_maps: 'Abrir no Google Maps', from_town: 'perto de',
    language: 'Idioma',
  },
  fr: {
    nav_map: 'Carte', nav_routes: 'Itinéraires', nav_sights: 'Lieux', nav_food: 'Adresses locales', nav_reviews: 'Avis', nav_support: 'Dire merci',
    hero_kicker: 'Un guide vivant', hero_title: 'La Jamaïque, <em>lieu par lieu</em>', hero_sub: 'Histoire, cascades, forts et grandes demeures — et autour, cuisines locales, maisons d’hôtes et boutiques. Choisissez un itinéraire, ouvrez un lieu, lisez son histoire.',
    st_places: 'lieux', st_sights: 'lieux racontés', st_routes: 'itinéraires',
    map_title: 'Toute l’île sur une carte', map_sub: 'Touchez un repère pour ouvrir le lieu. Changez de calque : sites, restaurants ou hébergements.',
    l_see: 'À voir', l_eat: 'Manger et boire', l_stay: 'Dormir', l_other: 'Tout le reste',
    routes_title: 'Itinéraires tout prêts', routes_sub: 'Des journées autour de ce qui vaut le détour, avec des pauses gourmandes en chemin.', days: 'jour', days_n: 'jours', stops: 'étapes', show_route: 'Voir sur la carte', km: 'km',
    sights_title: 'Des lieux qui racontent', sights_sub: 'Forts, ruines, cascades et monuments — chacun avec son histoire, ses photos et l’accès.', read: 'Lire l’histoire →',
    fav_title: 'Adresses locales', fav_sub: 'Restaurants, maisons d’hôtes, salons et boutiques de toute l’île.', website: 'Site →', map: 'Carte', call: 'Appeler', search: 'Un nom, une ville ou un type de lieu…', all_towns: 'Toutes les villes', all: 'Tout', more: 'Voir plus', n_places: 'lieux', new_site: 'Nouveau site',
    g_eat: 'Manger et boire', g_stay: 'Dormir', g_beauty: 'Beauté', g_auto: 'Auto et garages', g_health: 'Santé', g_active: 'Excursions et sport', g_shop: 'Boutiques',
    rev_title: 'Carnet de voyageurs', rev_sub: 'Vous êtes passé par là ? Partagez une impression, un conseil, un souhait ou une idée pour le guide.', rev_place_sub: 'Vous êtes passé par là ? Laissez un mot au prochain voyageur.', name: 'Votre nom', text: 'Votre impression, conseil ou suggestion', send: 'Publier', sent_ok: 'Merci ! Votre note est publiée.', sent_pending: 'Merci ! Les notes avec des liens paraissent après vérification.', sent_err: 'Envoi impossible — réessayez plus tard.', no_reviews: 'Pas encore de notes — soyez le premier.', guest: 'Invité',
    sup_title: 'Le guide vous plaît ?', sup_text: 'Nous écrivons les histoires, cartographions les lieux et tout reste gratuit. S’il vous a aidé en voyage, dites merci — c’est ce qui le fait grandir.', sup_btn: 'Dire merci ♥', share: 'Partager', copied: 'Lien copié',
    history: 'Histoire', photos: 'Photos', location: 'Comment y aller', directions: 'Itinéraire', nearby: 'À proximité', sources: 'Sources', back: '← Retour au guide', story_lang: 'Cette histoire n’est pas encore traduite dans votre langue — la voici en anglais.', open_maps: 'Ouvrir dans Google Maps', from_town: 'près de',
    language: 'Langue',
  },
  de: {
    nav_map: 'Karte', nav_routes: 'Routen', nav_sights: 'Orte', nav_food: 'Lokale Lieblinge', nav_reviews: 'Erfahrungen', nav_support: 'Danke sagen',
    hero_kicker: 'Ein lebendiger Reiseführer', hero_title: 'Jamaika, <em>Ort für Ort</em>', hero_sub: 'Geschichte, Wasserfälle, Forts und Herrenhäuser — und rundherum lokale Küchen, Gästehäuser und Läden. Route wählen, Ort öffnen, Geschichte lesen.',
    st_places: 'Orte', st_sights: 'Orte mit Geschichte', st_routes: 'Routen',
    map_title: 'Die ganze Insel auf einer Karte', map_sub: 'Tippen Sie auf eine Markierung, um den Ort zu öffnen. Ebenen wechseln: Sehenswertes, Essen, Unterkunft.',
    l_see: 'Sehenswertes', l_eat: 'Essen & Trinken', l_stay: 'Unterkunft', l_other: 'Alles andere',
    routes_title: 'Fertige Routen', routes_sub: 'Tagesausflüge zu dem, was sich lohnt — mit Essenspausen unterwegs.', days: 'Tag', days_n: 'Tage', stops: 'Stopps', show_route: 'Auf der Karte zeigen', km: 'km',
    sights_title: 'Orte mit Geschichte', sights_sub: 'Forts, Ruinen, Wasserfälle und Denkmäler — jeweils mit Geschichte, Fotos und Anfahrt.', read: 'Geschichte lesen →',
    fav_title: 'Lokale Lieblinge', fav_sub: 'Restaurants, Gästehäuser, Salons und Läden auf der ganzen Insel.', website: 'Website →', map: 'Karte', call: 'Anrufen', search: 'Name, Ort oder Art suchen…', all_towns: 'Alle Orte', all: 'Alle', more: 'Mehr zeigen', n_places: 'Orte', new_site: 'Neue Website',
    g_eat: 'Essen & Trinken', g_stay: 'Unterkunft', g_beauty: 'Schönheit', g_auto: 'Auto & Werkstatt', g_health: 'Gesundheit', g_active: 'Touren & Sport', g_shop: 'Läden',
    rev_title: 'Notizen von Reisenden', rev_sub: 'Schon hier gewesen? Teilen Sie einen Eindruck, einen Tipp, einen Wunsch oder eine Idee für den Reiseführer.', rev_place_sub: 'Schon hier gewesen? Hinterlassen Sie eine Notiz für die Nächsten.', name: 'Ihr Name', text: 'Eindruck, Tipp oder Vorschlag', send: 'Senden', sent_ok: 'Danke! Ihre Notiz ist veröffentlicht.', sent_pending: 'Danke! Notizen mit Links erscheinen nach kurzer Prüfung.', sent_err: 'Senden fehlgeschlagen — bitte später erneut.', no_reviews: 'Noch keine Notizen — seien Sie die erste Person.', guest: 'Gast',
    sup_title: 'Gefällt Ihnen der Reiseführer?', sup_text: 'Wir schreiben die Geschichten, kartieren die Orte und halten alles kostenlos. Wenn er Ihrer Reise geholfen hat, sagen Sie Danke — so wächst er weiter.', sup_btn: 'Danke sagen ♥', share: 'Teilen', copied: 'Link kopiert',
    history: 'Geschichte', photos: 'Fotos', location: 'Anfahrt', directions: 'Route', nearby: 'In der Nähe', sources: 'Quellen', back: '← Zurück zum Reiseführer', story_lang: 'Diese Geschichte ist noch nicht in Ihrer Sprache — hier auf Englisch.', open_maps: 'In Google Maps öffnen', from_town: 'bei',
    language: 'Sprache',
  },
  it: {
    nav_map: 'Mappa', nav_routes: 'Itinerari', nav_sights: 'Luoghi', nav_food: 'Preferiti locali', nav_reviews: 'Opinioni', nav_support: 'Dire grazie',
    hero_kicker: 'Una guida viva', hero_title: 'Giamaica, <em>luogo per luogo</em>', hero_sub: 'Storia, cascate, forti e grandi dimore — e intorno cucine locali, guest house e negozi. Scegli un itinerario, apri un luogo, leggi la sua storia.',
    st_places: 'luoghi', st_sights: 'luoghi con una storia', st_routes: 'itinerari',
    map_title: 'L’isola su una mappa', map_sub: 'Tocca un segnaposto per aprire il luogo. Cambia livello per vedere attrazioni, cibo o alloggi.',
    l_see: 'Da vedere', l_eat: 'Mangiare e bere', l_stay: 'Dormire', l_other: 'Tutto il resto',
    routes_title: 'Itinerari pronti', routes_sub: 'Gite di un giorno attorno a ciò che merita, con soste per mangiare.', days: 'giorno', days_n: 'giorni', stops: 'tappe', show_route: 'Mostra sulla mappa', km: 'km',
    sights_title: 'Luoghi con una storia', sights_sub: 'Forti, rovine, cascate e monumenti — ognuno con storia, foto e come arrivare.', read: 'Leggi la storia →',
    fav_title: 'Preferiti locali', fav_sub: 'Ristoranti, guest house, saloni e negozi in tutta l’isola.', website: 'Sito →', map: 'Mappa', call: 'Chiama', search: 'Cerca un nome, una città o un tipo di luogo…', all_towns: 'Tutte le città', all: 'Tutto', more: 'Mostra altro', n_places: 'luoghi', new_site: 'Nuovo sito',
    g_eat: 'Mangiare e bere', g_stay: 'Dormire', g_beauty: 'Bellezza', g_auto: 'Auto e officine', g_health: 'Salute', g_active: 'Escursioni e sport', g_shop: 'Negozi',
    rev_title: 'Note di viaggio', rev_sub: 'Sei stato qui? Condividi un’impressione, un consiglio, un desiderio o un’idea per la guida.', rev_place_sub: 'Sei stato qui? Lascia una nota al prossimo viaggiatore.', name: 'Il tuo nome', text: 'Impressione, consiglio o proposta', send: 'Pubblica', sent_ok: 'Grazie! La tua nota è pubblicata.', sent_pending: 'Grazie! Le note con link appaiono dopo un controllo.', sent_err: 'Invio non riuscito — riprova più tardi.', no_reviews: 'Ancora nessuna nota — sii il primo.', guest: 'Ospite',
    sup_title: 'Ti piace la guida?', sup_text: 'Scriviamo le storie, mappiamo i luoghi e tutto resta gratuito. Se ti ha aiutato nel viaggio, di’ grazie: così la guida continua a crescere.', sup_btn: 'Dire grazie ♥', share: 'Condividi', copied: 'Link copiato',
    history: 'Storia', photos: 'Foto', location: 'Come arrivare', directions: 'Indicazioni', nearby: 'Nei dintorni', sources: 'Fonti', back: '← Torna alla guida', story_lang: 'Questa storia non è ancora tradotta nella tua lingua — eccola in inglese.', open_maps: 'Apri in Google Maps', from_town: 'vicino a',
    language: 'Lingua',
  },
  tr: {
    nav_map: 'Harita', nav_routes: 'Rotalar', nav_sights: 'Yerler', nav_food: 'Yerel favoriler', nav_reviews: 'Yorumlar', nav_support: 'Teşekkür et',
    hero_kicker: 'Yaşayan bir rehber', hero_title: 'Jamaika, <em>yer yer</em>', hero_sub: 'Tarih, şelaleler, kaleler ve eski konaklar — çevresinde yerel mutfaklar, pansiyonlar ve dükkânlar. Bir rota seçin, bir yeri açın, hikâyesini okuyun.',
    st_places: 'yer', st_sights: 'hikâyeli yer', st_routes: 'rota',
    map_title: 'Ada tek haritada', map_sub: 'Yeri açmak için bir işarete dokunun. Katmanları değiştirin: görülecek yerler, yemek, konaklama.',
    l_see: 'Görülecek yerler', l_eat: 'Yeme içme', l_stay: 'Konaklama', l_other: 'Diğer her şey',
    routes_title: 'Hazır rotalar', routes_sub: 'Görülmeye değer yerler etrafında günübirlik geziler, yol üstünde yemek molalarıyla.', days: 'gün', days_n: 'gün', stops: 'durak', show_route: 'Haritada göster', km: 'km',
    sights_title: 'Hikâyesi olan yerler', sights_sub: 'Kaleler, harabeler, şelaleler ve anıtlar — her birinin tarihi, fotoğrafları ve yol tarifi.', read: 'Hikâyeyi oku →',
    fav_title: 'Yerel favoriler', fav_sub: 'Adanın dört bir yanından restoranlar, pansiyonlar, salonlar ve dükkânlar.', website: 'Web sitesi →', map: 'Harita', call: 'Ara', search: 'Ad, kasaba veya yer türü arayın…', all_towns: 'Tüm kasabalar', all: 'Tümü', more: 'Daha fazla', n_places: 'yer', new_site: 'Yeni site',
    g_eat: 'Yeme içme', g_stay: 'Konaklama', g_beauty: 'Güzellik', g_auto: 'Araç ve tamir', g_health: 'Sağlık', g_active: 'Turlar ve spor', g_shop: 'Dükkânlar',
    rev_title: 'Gezgin notları', rev_sub: 'Burada bulundunuz mu? Bir izlenim, ipucu, dilek ya da rehber için bir fikir paylaşın.', rev_place_sub: 'Burada bulundunuz mu? Sonraki gezgine bir not bırakın.', name: 'Adınız', text: 'İzleniminiz, ipucunuz veya öneriniz', send: 'Gönder', sent_ok: 'Teşekkürler! Notunuz yayında.', sent_pending: 'Teşekkürler! Bağlantı içeren notlar kontrolden sonra görünür.', sent_err: 'Gönderilemedi — lütfen sonra tekrar deneyin.', no_reviews: 'Henüz not yok — ilk siz olun.', guest: 'Misafir',
    sup_title: 'Rehberi beğendiniz mi?', sup_text: 'Hikâyeleri yazıyor, yerleri haritaya ekliyor ve her şeyi ücretsiz tutuyoruz. Gezinize yardımı olduysa teşekkür edin — rehber böyle büyüyor.', sup_btn: 'Teşekkür et ♥', share: 'Paylaş', copied: 'Bağlantı kopyalandı',
    history: 'Tarihçe', photos: 'Fotoğraflar', location: 'Nasıl gidilir', directions: 'Yol tarifi', nearby: 'Yakında', sources: 'Kaynaklar', back: '← Rehbere dön', story_lang: 'Bu hikâye henüz dilinize çevrilmedi — İngilizcesi burada.', open_maps: 'Google Haritalar’da aç', from_town: 'yakını',
    language: 'Dil',
  },
  ar: {
    nav_map: 'الخريطة', nav_routes: 'المسارات', nav_sights: 'الأماكن', nav_food: 'المفضلة المحلية', nav_reviews: 'الآراء', nav_support: 'قل شكرًا',
    hero_kicker: 'دليل حيّ', hero_title: 'جامايكا، <em>مكانًا بعد مكان</em>', hero_sub: 'تاريخ وشلالات وقلاع وبيوت عريقة — ومن حولها مطابخ محلية وبيوت ضيافة ومتاجر. اختر مسارًا، افتح مكانًا، واقرأ قصته.',
    st_places: 'مكان', st_sights: 'مكان له قصة', st_routes: 'مسارات',
    map_title: 'الجزيرة على خريطة واحدة', map_sub: 'المس علامة لفتح المكان. بدّل الطبقات لرؤية المعالم أو الطعام أو الإقامة.',
    l_see: 'معالم', l_eat: 'طعام وشراب', l_stay: 'إقامة', l_other: 'كل ما عدا ذلك',
    routes_title: 'مسارات جاهزة', routes_sub: 'رحلات ليوم واحد حول ما يستحق الرؤية، مع محطات للطعام على الطريق.', days: 'يوم', days_n: 'أيام', stops: 'محطات', show_route: 'اعرض على الخريطة', km: 'كم',
    sights_title: 'أماكن لها قصة', sights_sub: 'قلاع وأطلال وشلالات ونُصب — لكل منها تاريخها وصورها وطريق الوصول إليها.', read: 'اقرأ القصة ←',
    fav_title: 'المفضلة المحلية', fav_sub: 'مطاعم وبيوت ضيافة وصالونات ومتاجر في أنحاء الجزيرة.', website: 'الموقع ←', map: 'الخريطة', call: 'اتصال', search: 'ابحث عن اسم أو بلدة أو نوع مكان…', all_towns: 'كل البلدات', all: 'الكل', more: 'المزيد', n_places: 'مكان', new_site: 'موقع جديد',
    g_eat: 'طعام وشراب', g_stay: 'إقامة', g_beauty: 'تجميل', g_auto: 'سيارات وتصليح', g_health: 'صحة', g_active: 'جولات ورياضة', g_shop: 'متاجر',
    rev_title: 'ملاحظات المسافرين', rev_sub: 'هل زرت المكان؟ شارك انطباعًا أو نصيحة أو أمنية أو فكرة للدليل.', rev_place_sub: 'هل زرت المكان؟ اترك ملاحظة للمسافر التالي.', name: 'اسمك', text: 'انطباعك أو نصيحتك أو اقتراحك', send: 'نشر', sent_ok: 'شكرًا! نُشرت ملاحظتك.', sent_pending: 'شكرًا! الملاحظات التي فيها روابط تظهر بعد مراجعة سريعة.', sent_err: 'تعذّر الإرسال — حاول لاحقًا.', no_reviews: 'لا ملاحظات بعد — كن الأول.', guest: 'ضيف',
    sup_title: 'هل أعجبك الدليل؟', sup_text: 'نكتب القصص ونرسم الأماكن على الخريطة ونبقي كل شيء مجانيًا. إن ساعدك في رحلتك فقل شكرًا — هكذا يكبر الدليل.', sup_btn: 'قل شكرًا ♥', share: 'مشاركة', copied: 'تم نسخ الرابط',
    history: 'التاريخ', photos: 'الصور', location: 'كيف تصل', directions: 'الاتجاهات', nearby: 'بالقرب', sources: 'المصادر', back: 'العودة إلى الدليل →', story_lang: 'لم تُترجم هذه القصة إلى لغتك بعد — ها هي بالإنجليزية.', open_maps: 'افتح في خرائط Google', from_town: 'قرب',
    language: 'اللغة',
  },
  hi: {
    nav_map: 'नक्शा', nav_routes: 'रास्ते', nav_sights: 'जगहें', nav_food: 'स्थानीय पसंद', nav_reviews: 'राय', nav_support: 'धन्यवाद कहें',
    hero_kicker: 'एक जीवंत गाइड', hero_title: 'जमैका, <em>जगह दर जगह</em>', hero_sub: 'इतिहास, झरने, किले और पुरानी हवेलियाँ — और उनके आसपास स्थानीय रसोई, गेस्ट हाउस और दुकानें। रास्ता चुनें, जगह खोलें, उसकी कहानी पढ़ें।',
    st_places: 'जगहें', st_sights: 'कहानी वाली जगहें', st_routes: 'रास्ते',
    map_title: 'पूरा द्वीप एक नक्शे पर', map_sub: 'जगह खोलने के लिए निशान पर टैप करें। परतें बदलें: दर्शनीय स्थल, खाना या ठहरना।',
    l_see: 'दर्शनीय स्थल', l_eat: 'खाना-पीना', l_stay: 'ठहरना', l_other: 'बाकी सब',
    routes_title: 'तैयार रास्ते', routes_sub: 'देखने लायक जगहों के आसपास एक दिन की सैर, रास्ते में खाने के पड़ाव के साथ।', days: 'दिन', days_n: 'दिन', stops: 'पड़ाव', show_route: 'नक्शे पर दिखाएँ', km: 'किमी',
    sights_title: 'कहानी वाली जगहें', sights_sub: 'किले, खंडहर, झरने और स्मारक — हर एक का इतिहास, तस्वीरें और पहुँचने का रास्ता।', read: 'कहानी पढ़ें →',
    fav_title: 'स्थानीय पसंद', fav_sub: 'पूरे द्वीप के रेस्तराँ, गेस्ट हाउस, सैलून और दुकानें।', website: 'वेबसाइट →', map: 'नक्शा', call: 'कॉल करें', search: 'नाम, कस्बा या जगह का प्रकार खोजें…', all_towns: 'सभी कस्बे', all: 'सभी', more: 'और दिखाएँ', n_places: 'जगहें', new_site: 'नई वेबसाइट',
    g_eat: 'खाना-पीना', g_stay: 'ठहरना', g_beauty: 'सौंदर्य', g_auto: 'गाड़ी और मरम्मत', g_health: 'स्वास्थ्य', g_active: 'टूर और फिटनेस', g_shop: 'दुकानें',
    rev_title: 'यात्रियों के नोट्स', rev_sub: 'यहाँ गए हैं? कोई अनुभव, सलाह, इच्छा या गाइड के लिए विचार साझा करें।', rev_place_sub: 'यहाँ गए हैं? अगले यात्री के लिए एक नोट छोड़ें।', name: 'आपका नाम', text: 'आपका अनुभव, सलाह या सुझाव', send: 'भेजें', sent_ok: 'धन्यवाद! आपका नोट प्रकाशित हो गया।', sent_pending: 'धन्यवाद! लिंक वाले नोट जाँच के बाद दिखते हैं।', sent_err: 'भेजा नहीं जा सका — बाद में कोशिश करें।', no_reviews: 'अभी कोई नोट नहीं — पहले आप लिखें।', guest: 'अतिथि',
    sup_title: 'गाइड पसंद आई?', sup_text: 'हम कहानियाँ लिखते हैं, जगहें नक्शे पर जोड़ते हैं और सब कुछ मुफ़्त रखते हैं। अगर यात्रा में मदद मिली तो धन्यवाद कहें — इसी से गाइड बढ़ती है।', sup_btn: 'धन्यवाद कहें ♥', share: 'साझा करें', copied: 'लिंक कॉपी हुआ',
    history: 'इतिहास', photos: 'तस्वीरें', location: 'कैसे पहुँचें', directions: 'रास्ता', nearby: 'आसपास', sources: 'स्रोत', back: '← गाइड पर लौटें', story_lang: 'यह कहानी अभी आपकी भाषा में नहीं है — यहाँ अंग्रेज़ी में है।', open_maps: 'Google Maps में खोलें', from_town: 'के पास',
    language: 'भाषा',
  },
  zh: {
    nav_map: '地图', nav_routes: '路线', nav_sights: '景点', nav_food: '本地人气', nav_reviews: '评论', nav_support: '说声谢谢',
    hero_kicker: '一本活的指南', hero_title: '牙买加，<em>一处接一处</em>', hero_sub: '历史、瀑布、要塞与庄园——以及周边的本地小馆、民宿和小店。选一条路线，打开一个地方，读它的故事。',
    st_places: '个地点', st_sights: '个有故事的地方', st_routes: '条路线',
    map_title: '整座岛在一张地图上', map_sub: '点击标记打开地点。切换图层查看景点、美食或住宿。',
    l_see: '景点', l_eat: '餐饮', l_stay: '住宿', l_other: '其他',
    routes_title: '现成路线', routes_sub: '围绕值得一看的地方安排的一日游，沿途有吃饭的去处。', days: '天', days_n: '天', stops: '站', show_route: '在地图上显示', km: '公里',
    sights_title: '有故事的地方', sights_sub: '要塞、遗迹、瀑布和纪念碑——每处都有历史、照片和交通方式。', read: '阅读故事 →',
    fav_title: '本地人气', fav_sub: '全岛的餐馆、民宿、美发店和小店。', website: '网站 →', map: '地图', call: '致电', search: '搜索名称、城镇或类型…', all_towns: '所有城镇', all: '全部', more: '显示更多', n_places: '个地点', new_site: '新网站',
    g_eat: '餐饮', g_stay: '住宿', g_beauty: '美容', g_auto: '汽车与维修', g_health: '健康', g_active: '旅游与健身', g_shop: '商店',
    rev_title: '旅行者笔记', rev_sub: '来过这里吗？分享印象、建议、愿望或对指南的想法。', rev_place_sub: '来过这里吗？给下一位旅行者留句话。', name: '你的名字', text: '你的印象、建议或想法', send: '发布', sent_ok: '谢谢！你的笔记已发布。', sent_pending: '谢谢！含链接的笔记经检查后显示。', sent_err: '发送失败——请稍后再试。', no_reviews: '还没有笔记——来写第一条吧。', guest: '访客',
    sup_title: '喜欢这本指南吗？', sup_text: '我们撰写故事、标注地点，并让一切免费阅读。如果它帮到了你的旅行，说声谢谢——指南就会继续成长。', sup_btn: '说声谢谢 ♥', share: '分享', copied: '链接已复制',
    history: '历史', photos: '照片', location: '如何到达', directions: '导航', nearby: '附近', sources: '来源', back: '← 返回指南', story_lang: '这篇故事还没有你的语言版本——这里是英文版。', open_maps: '在 Google 地图中打开', from_town: '靠近',
    language: '语言',
  },
  ja: {
    nav_map: '地図', nav_routes: 'ルート', nav_sights: '名所', nav_food: '地元の人気店', nav_reviews: '口コミ', nav_support: 'ありがとうを送る',
    hero_kicker: '生きているガイド', hero_title: 'ジャマイカを<em>一か所ずつ</em>', hero_sub: '歴史、滝、要塞、古い屋敷——そしてその周りの地元の食堂、ゲストハウス、お店。ルートを選び、場所を開き、その物語を読んでください。',
    st_places: 'か所', st_sights: '物語のある場所', st_routes: 'ルート',
    map_title: '島全体をひとつの地図に', map_sub: 'ピンをタップすると場所が開きます。レイヤーを切り替えて名所・食事・宿を表示。',
    l_see: '名所', l_eat: '食事・飲み物', l_stay: '宿泊', l_other: 'その他',
    routes_title: 'おすすめルート', routes_sub: '見る価値のある場所をめぐる日帰りの旅。途中で食事もできます。', days: '日', days_n: '日', stops: 'か所', show_route: '地図で見る', km: 'km',
    sights_title: '物語のある場所', sights_sub: '要塞、遺跡、滝、記念碑——それぞれの歴史、写真、行き方。', read: '物語を読む →',
    fav_title: '地元の人気店', fav_sub: '島じゅうのレストラン、ゲストハウス、サロン、お店。', website: 'サイト →', map: '地図', call: '電話', search: '名前、町、種類で検索…', all_towns: 'すべての町', all: 'すべて', more: 'もっと見る', n_places: 'か所', new_site: '新しいサイト',
    g_eat: '食事・飲み物', g_stay: '宿泊', g_beauty: '美容', g_auto: '車・修理', g_health: '健康', g_active: 'ツアー・運動', g_shop: 'お店',
    rev_title: '旅人のメモ', rev_sub: '行ったことがありますか？感想、ヒント、希望、ガイドへのアイデアを共有してください。', rev_place_sub: '行ったことがありますか？次の旅人へひと言どうぞ。', name: 'お名前', text: '感想、ヒント、提案', send: '投稿', sent_ok: 'ありがとうございます！投稿されました。', sent_pending: 'ありがとうございます！リンクを含むメモは確認後に表示されます。', sent_err: '送信できませんでした。後でもう一度お試しください。', no_reviews: 'まだメモはありません。最初の一人になってください。', guest: 'ゲスト',
    sup_title: 'このガイドは気に入りましたか？', sup_text: '物語を書き、場所を地図に載せ、すべて無料で読めるようにしています。旅に役立ったら、ありがとうを送ってください。それがガイドを育てます。', sup_btn: 'ありがとうを送る ♥', share: '共有', copied: 'リンクをコピーしました',
    history: '歴史', photos: '写真', location: '行き方', directions: '経路', nearby: '近くの場所', sources: '出典', back: '← ガイドに戻る', story_lang: 'この物語はまだあなたの言語に翻訳されていません。英語でどうぞ。', open_maps: 'Google マップで開く', from_town: '近く',
    language: '言語',
  },
  ko: {
    nav_map: '지도', nav_routes: '코스', nav_sights: '명소', nav_food: '현지 인기 장소', nav_reviews: '후기', nav_support: '고마움 전하기',
    hero_kicker: '살아 있는 가이드', hero_title: '자메이카, <em>한 곳씩</em>', hero_sub: '역사, 폭포, 요새와 옛 저택 — 그리고 그 주변의 현지 식당, 게스트하우스, 가게. 코스를 고르고, 장소를 열고, 이야기를 읽어 보세요.',
    st_places: '곳', st_sights: '이야기가 있는 곳', st_routes: '코스',
    map_title: '섬 전체를 한 지도에', map_sub: '핀을 눌러 장소를 여세요. 레이어를 바꿔 명소, 음식, 숙소를 보세요.',
    l_see: '명소', l_eat: '먹고 마시기', l_stay: '숙소', l_other: '그 밖의 모든 곳',
    routes_title: '준비된 코스', routes_sub: '볼 만한 곳을 중심으로 한 당일 여행, 중간에 식사할 곳까지.', days: '일', days_n: '일', stops: '곳', show_route: '지도에서 보기', km: 'km',
    sights_title: '이야기가 있는 곳', sights_sub: '요새, 유적, 폭포, 기념비 — 각각의 역사와 사진, 가는 길.', read: '이야기 읽기 →',
    fav_title: '현지 인기 장소', fav_sub: '섬 곳곳의 식당, 게스트하우스, 미용실, 가게.', website: '웹사이트 →', map: '지도', call: '전화', search: '이름, 마을, 장소 종류 검색…', all_towns: '모든 마을', all: '전체', more: '더 보기', n_places: '곳', new_site: '새 웹사이트',
    g_eat: '먹고 마시기', g_stay: '숙소', g_beauty: '미용', g_auto: '자동차·수리', g_health: '건강', g_active: '투어·운동', g_shop: '가게',
    rev_title: '여행자 노트', rev_sub: '다녀오셨나요? 인상, 팁, 바람, 가이드에 대한 아이디어를 나눠 주세요.', rev_place_sub: '다녀오셨나요? 다음 여행자를 위해 한마디 남겨 주세요.', name: '이름', text: '인상, 팁 또는 제안', send: '올리기', sent_ok: '감사합니다! 노트가 게시되었습니다.', sent_pending: '감사합니다! 링크가 있는 노트는 확인 후 표시됩니다.', sent_err: '보내지 못했습니다. 나중에 다시 시도해 주세요.', no_reviews: '아직 노트가 없습니다. 첫 번째가 되어 주세요.', guest: '손님',
    sup_title: '가이드가 마음에 드시나요?', sup_text: '이야기를 쓰고, 장소를 지도에 올리고, 모든 것을 무료로 유지합니다. 여행에 도움이 되었다면 고마움을 전해 주세요. 그렇게 가이드가 자랍니다.', sup_btn: '고마움 전하기 ♥', share: '공유', copied: '링크가 복사되었습니다',
    history: '역사', photos: '사진', location: '가는 방법', directions: '길찾기', nearby: '근처', sources: '출처', back: '← 가이드로 돌아가기', story_lang: '이 이야기는 아직 번역되지 않았습니다. 영어로 읽어 주세요.', open_maps: 'Google 지도에서 열기', from_town: '근처',
    language: '언어',
  },
  uk: {
    nav_map: 'Мапа', nav_routes: 'Маршрути', nav_sights: 'Місця', nav_food: 'Місцеві улюбленці', nav_reviews: 'Відгуки', nav_support: 'Сказати дякую',
    hero_kicker: 'Живий путівник', hero_title: 'Ямайка, <em>місце за місцем</em>', hero_sub: 'Історія, водоспади, форти й старі садиби — а поруч місцеві кухні, гостьові будинки й крамниці. Оберіть маршрут, відкрийте місце, прочитайте його історію.',
    st_places: 'місць', st_sights: 'місць з історією', st_routes: 'маршрутів',
    map_title: 'Увесь острів на одній мапі', map_sub: 'Натисніть на мітку, щоб відкрити місце. Перемикайте шари: пам’ятки, їжа, житло.',
    l_see: 'Пам’ятки', l_eat: 'Їжа й напої', l_stay: 'Житло', l_other: 'Усе інше',
    routes_title: 'Готові маршрути', routes_sub: 'Поїздки на день навколо того, що варто побачити, — із зупинками поїсти.', days: 'день', days_n: 'дні', stops: 'зупинок', show_route: 'Показати на мапі', km: 'км',
    sights_title: 'Місця з історією', sights_sub: 'Форти, руїни, водоспади й пам’ятники — у кожного історія, фото й дорога.', read: 'Читати історію →',
    fav_title: 'Місцеві улюбленці', fav_sub: 'Ресторани, гостьові будинки, салони й крамниці по всьому острову.', website: 'Сайт →', map: 'Мапа', call: 'Подзвонити', search: 'Назва, місто чи вид місця…', all_towns: 'Усі міста', all: 'Усі', more: 'Показати ще', n_places: 'місць', new_site: 'Новий сайт',
    g_eat: 'Їжа й напої', g_stay: 'Житло', g_beauty: 'Краса', g_auto: 'Авто й ремонт', g_health: 'Здоров’я', g_active: 'Тури й спорт', g_shop: 'Крамниці',
    rev_title: 'Нотатки мандрівників', rev_sub: 'Були тут? Поділіться враженням, порадою, побажанням чи ідеєю для путівника.', rev_place_sub: 'Були тут? Залиште нотатку наступному мандрівникові.', name: 'Ваше ім’я', text: 'Враження, порада чи пропозиція', send: 'Надіслати', sent_ok: 'Дякуємо! Нотатку опубліковано.', sent_pending: 'Дякуємо! Нотатки з посиланнями з’являються після перевірки.', sent_err: 'Не вдалося надіслати — спробуйте пізніше.', no_reviews: 'Нотаток ще немає — будьте першим.', guest: 'Гість',
    sup_title: 'Подобається путівник?', sup_text: 'Ми пишемо історії, наносимо місця на мапу й тримаємо все безкоштовним. Якщо путівник допоміг у подорожі — скажіть дякую, так він ростиме.', sup_btn: 'Сказати дякую ♥', share: 'Поділитися', copied: 'Посилання скопійовано',
    history: 'Історія', photos: 'Фото', location: 'Як дістатися', directions: 'Маршрут', nearby: 'Поруч', sources: 'Джерела', back: '← До путівника', story_lang: 'Ця історія ще не перекладена вашою мовою — ось вона англійською.', open_maps: 'Відкрити в Google Картах', from_town: 'біля',
    language: 'Мова',
  },
};

function pickLang() {
  const ok = c => T[c] ? c : null;
  const q = new URLSearchParams(location.search).get('lang');
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) {}
  const nav = (navigator.languages || [navigator.language || 'en']).map(x => x.slice(0, 2));
  return ok(q) || ok(saved) || nav.map(ok).find(Boolean) || 'en';
}

let LANG = pickLang();
const t = k => (T[LANG] && T[LANG][k]) || T.en[k] || k;

function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = RTL.includes(LANG) ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-t]').forEach(el => { el.innerHTML = t(el.dataset.t); });
  document.querySelectorAll('[data-tr]').forEach(el => { try { const o = JSON.parse(el.dataset.tr); el.textContent = o[LANG] || o.en; } catch (e) {} });
  document.querySelectorAll('[data-tp]').forEach(el => { el.placeholder = t(el.dataset.tp); });
  // блоки историй: показываем свой язык, иначе английский с пометкой
  document.querySelectorAll('[data-story]').forEach(box => {
    const own = box.querySelector(`[data-lang="${LANG}"]`);
    box.querySelectorAll('[data-lang]').forEach(el => { el.hidden = el !== (own || box.querySelector('[data-lang="en"]')); });
    const note = box.querySelector('.story-note');
    if (note) note.hidden = !!own || LANG === 'en';
  });
  const btn = document.querySelector('.lang-btn');
  if (btn) btn.textContent = LANG.toUpperCase();
  document.dispatchEvent(new Event('langchange'));
}

function setLang(code) {
  LANG = code;
  try { localStorage.setItem('lang', code); } catch (e) {}
  const u = new URL(location.href); u.searchParams.set('lang', code); history.replaceState(null, '', u);
  applyLang();
}

function langMenu() {
  const box = document.querySelector('.lang');
  if (!box) return;
  box.innerHTML = '<button class="lang-btn" aria-haspopup="true" aria-label="Language"></button><ul class="lang-menu" hidden></ul>';
  const menu = box.querySelector('.lang-menu');
  LANGS.forEach(([c, n]) => {
    const li = document.createElement('li');
    const b = document.createElement('button'); b.textContent = n; b.lang = c;
    b.onclick = () => { setLang(c); menu.hidden = true; };
    li.append(b); menu.append(li);
  });
  box.querySelector('.lang-btn').onclick = e => { e.stopPropagation(); menu.hidden = !menu.hidden; };
  document.addEventListener('click', () => { menu.hidden = true; });
}

document.addEventListener('DOMContentLoaded', () => { langMenu(); applyLang(); });
