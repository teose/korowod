// Treści strony w jednym miejscu: łatwo je zmienić bez grzebania w komponentach.

import pochodnie from '../assets/zdjecia/pochodnie.jpg';
import przewodniczka from '../assets/zdjecia/noc-kupaly-przewodniczka.jpg';
import warsztatPisanek from '../assets/zdjecia/warsztat-pisanek.jpg';

export const navLinks = [
    { href: '#o-nas', label: 'O nas' },
    { href: '#jak-dzialamy', label: 'Jak działamy' },
    { href: '#projekty', label: 'Projekty' },
    { href: '#partnerzy', label: 'Partnerzy' },
    { href: '#kontakt', label: 'Kontakt' },
    // osobna, statyczna podstrona z public/niebo-nad-stolem (ścieżka względna działa też przy hostingu w podfolderze)
    { href: 'niebo-nad-stolem/', label: 'Niebo nad stołem', highlight: true },
];

export const pillars = [
    {
        title: 'Przekazujemy umiejętności',
        text: 'śpiew tradycyjny, taniec, rękodzieło i wiedzę o obrzędach, od praktyków i ze źródeł.',
    },
    {
        title: 'Budujemy wspólnotę',
        text: 'spotkania, przy których ludzie z różnych miejsc i pokoleń robią coś razem.',
    },
    {
        title: 'Łączymy tradycję ze współczesnością',
        text: 'z muzeami, festiwalami, szkołami i artystami szukamy form, które przemawiają dziś.',
    },
];

export const ways = [
    {
        title: 'Warsztaty pieśni',
        text: 'Śpiew tradycyjny i praca z głosem. Pieśni z przekazu i archiwów, śpiewane w kręgu.',
    },
    {
        title: 'Taniec i potańcówki',
        text: 'Tańce wiejskie i korowodowe dla każdego, bez przygotowania. Ruch, który łączy grupę.',
    },
    {
        title: 'Rękodzieło',
        text: 'Pisanki, pająki ze słomy, wianki i lalki obrzędowe. Praca rąk razem z opowieścią o znaczeniu.',
        link: { href: 'niebo-nad-stolem/', label: 'Zrób pająka w domu: przewodnik „Niebo nad stołem”' },
    },
    {
        title: 'Obrzędy',
        text: 'Współczesne odczytania dawnych obrzędów, otwarte dla uczestników. Przeżycie, które porządkuje doświadczenie.',
    },
];

// tone: kolor etykiety wg systemu wizualnego (czerwien = Noc Kupały, ziolo, turkus = rękodzieło)
export const projects = [
    {
        image: pochodnie,
        alt: 'Uczestnicy z płonącymi pochodniami nocą',
        tag: 'Wydarzenie',
        tone: 'czerwien',
        title: 'Noc Świętojańska w Muzeum Wsi Lubelskiej',
        meta: 'Lublin · 20 czerwca 2026 · druga edycja',
        text: 'Współorganizowana dla Urzędu Marszałkowskiego Województwa Lubelskiego, razem z Muzeum Wsi Lubelskiej i Fundacją Tworzywo Niesztuczne. Dzień śpiewu, tańca i wspólnego obrzędu.',
    },
    {
        image: przewodniczka,
        imagePosition: 'center 20%',
        alt: 'Prowadząca w wianku przemawia przez megafon do uczestników',
        tag: 'Warsztaty',
        tone: 'ziolo',
        title: 'Warsztaty pieśni i tańca słowiańskiego',
        meta: 'Lublin · cykl warsztatów',
        text: 'Pieśni sezonowe i tańce korowodowe razem z ich znaczeniem, np. warsztaty pieśni majowych w FaraRaRa przed Świętem Majowej Królowej.',
    },
    {
        image: warsztatPisanek,
        alt: 'Uczestnicy warsztatu malują pisanki woskiem przy świecach',
        tag: 'Wydarzenie z warsztatami',
        tone: 'turkus',
        title: 'Powitanie wiosny nad Bystrzycą',
        meta: 'Lublin · marzec 2024 · kolejna edycja',
        text: 'Wykonanie słomianej Marzanny, wspólne tworzenie pisanek, korowody tańca i śpiewy, wróżby oraz gra terenowa dla dzieci i dorosłych.',
    },
];

export const timeline = [
    {
        date: '01–11.07.2026',
        title: 'Land Art Festiwal',
        text: 'animowaliśmy pracę artystów, opowiadając o obrzędowości związanej z ziemią i ją prezentując. Ziemia była osią tegorocznego festiwalu.',
    },
    {
        date: '20.06.2026',
        title: 'Noc Świętojańska w Muzeum Wsi Lubelskiej',
        text: 'druga edycja, współorganizowana dla Urzędu Marszałkowskiego Województwa Lubelskiego razem z Muzeum Wsi Lubelskiej i Fundacją Tworzywo Niesztuczne.',
    },
    {
        date: 'Czerwiec 2025',
        title: 'Noc Świętojańska w Muzeum Wsi Lubelskiej',
        text: 'pierwsza edycja, w tej samej współpracy z Urzędem Marszałkowskim, Muzeum Wsi Lubelskiej i Fundacją Tworzywo Niesztuczne.',
    },
    {
        date: 'Luty 2024',
        title: 'Kongres w Indiach',
        text: 'razem z zespołem Dunajowi reprezentowaliśmy kulturę, obrzędowość i muzykę Słowian na 8. Międzynarodowej Konferencji i Zgromadzeniu Starszyzny Świata (ICCS) w Dibrugarh w Assamie.',
    },
    {
        date: 'Maj 2023',
        title: 'Święto Majowej Królowej, Browar Perła',
        text: 'warsztaty pieśni majowych, wybór Króla i Królowej, korowaj i potańcówka z Wilczymi Kłakami.',
    },
];

export const partners = [
    'Urząd Marszałkowski Województwa Lubelskiego',
    'Muzeum Wsi Lubelskiej',
    'Fundacja Tworzywo Niesztuczne',
    'Dunajowi — śladami najstarszych pieśni Słowian',
    'International Center for Cultural Studies (ICCS)',
];

export const contact = {
    email: 'fundacjakorowod@gmail.com',
    phone: '513 151 432',
    phoneHref: 'tel:+48513151432',
    facebook: 'https://www.facebook.com/korowodstowarzyszenie',
    instagram: 'korowód.fundacja',
    address: ['ul. Lubartowska 39/14', '20-116 Lublin'],
    registry: ['KRS: 0001062711', 'NIP: 7123462894', 'REGON: 526608993'],
    board: ['Prezes Zarządu: Marlena Królik', 'Wiceprezes Zarządu: Mikołaj Maciej Maciejewski'],
};
