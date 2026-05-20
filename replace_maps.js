const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const replacements = [
    {
        find: 'Hotel Crown Hills Ueno Premier',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Hotel+Crown+Hills+Ueno+Premier" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Hotel Crown Hills Ueno Premier <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: '<td class="py-4 px-6 font-medium text-slate-800">Waunn (Asakusa)</td>',
        replace: '<td class="py-4 px-6 font-medium text-slate-800"><a href="https://www.google.com/maps/search/?api=1&query=Waunn+Asakusa" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Waunn (Asakusa) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a></td>'
    },
    {
        find: '<td class="py-4 px-6 font-medium text-slate-800">Tokyo DisneySea</td>',
        replace: '<td class="py-4 px-6 font-medium text-slate-800"><a href="https://www.google.com/maps/search/?api=1&query=Tokyo+DisneySea" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Tokyo DisneySea <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a></td>'
    },
    {
        find: '<td class="py-4 px-6 font-medium text-slate-800">Izumo Shinjuku</td>',
        replace: '<td class="py-4 px-6 font-medium text-slate-800"><a href="https://www.google.com/maps/search/?api=1&query=Izumo+Shinjuku" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Izumo Shinjuku <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a></td>'
    },
    {
        find: '<td class="py-4 px-6 font-medium text-slate-800">Rokusan Angel (Roppongi)</td>',
        replace: '<td class="py-4 px-6 font-medium text-slate-800"><a href="https://www.google.com/maps/search/?api=1&query=Rokusan+Angel+Roppongi" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Rokusan Angel (Roppongi) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a></td>'
    },
    {
        find: '<td class="py-4 px-6 font-medium text-slate-800">Yoridokoro (Kamakura)</td>',
        replace: '<td class="py-4 px-6 font-medium text-slate-800"><a href="https://www.google.com/maps/search/?api=1&query=Yoridokoro+Kamakura" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Yoridokoro (Kamakura) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a></td>'
    },
    {
        find: 'สนามบินสุวรรณภูมิ (BKK)',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Suvarnabhumi+Airport" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">สนามบินสุวรรณภูมิ (BKK) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'สนามบินนาริตะ (NRT Terminal 1)',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Narita+Airport+Terminal+1" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">สนามบินนาริตะ (NRT Terminal 1) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'สถานี Keisei Ueno',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Keisei+Ueno+Station" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">สถานี Keisei Ueno <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ร้าน <strong>Waunn</strong>',
        replace: 'ร้าน <a href="https://www.google.com/maps/search/?api=1&query=Waunn+Asakusa" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Waunn</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'วัด Senso-ji',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Senso-ji" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">วัด Senso-ji <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'แม่น้ำ Sumida',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Sumida+River+Park" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">แม่น้ำ Sumida <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ศาลเจ้าเมจิ (Meiji Shrine)',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Meiji+Shrine" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">ศาลเจ้าเมจิ (Meiji Shrine) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'Omotesando Hills',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Omotesando+Hills" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Omotesando Hills <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ถนน Takeshita',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Takeshita+Street" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">ถนน Takeshita <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ห้าแยกชิบูย่า (Shibuya Crossing)',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Shibuya+Crossing" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">ห้าแยกชิบูย่า (Shibuya Crossing) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ดาดฟ้า Miyashita Park',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Miyashita+Park" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">ดาดฟ้า Miyashita Park <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'Tokyo Tower',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Tokyo+Tower" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Tokyo Tower <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'Le Pain Quotidien (Shiba Koen)',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Le+Pain+Quotidien+Shiba+Koen" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Le Pain Quotidien (Shiba Koen) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: '<strong>Tempura Abe</strong>',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Tempura+Abe+Ginza" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Tempura Abe</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: '<strong>Shinjuku Tsunahachi</strong>',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Shinjuku+Tsunahachi" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Shinjuku Tsunahachi</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: '<h4 class="font-bold text-lg text-slate-800 mb-1">Akihabara</h4>',
        replace: '<h4 class="font-bold text-lg text-slate-800 mb-1"><a href="https://www.google.com/maps/search/?api=1&query=Akihabara" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Akihabara <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a></h4>'
    },
    {
        find: 'ตรอกโคมแดง Omoide Yokocho',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Omoide+Yokocho" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">ตรอกโคมแดง Omoide Yokocho <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'แสงไฟ Kabukicho',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Kabukicho" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">แสงไฟ Kabukicho <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ร้าน <strong>Izumo Shinjuku</strong>',
        replace: 'ร้าน <a href="https://www.google.com/maps/search/?api=1&query=Izumo+Shinjuku" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Izumo Shinjuku</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'Rokusan Angel (Burlesque Tokyo)',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Rokusan+Angel" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Rokusan Angel (Burlesque Tokyo) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'วัดไฮเดรนเยีย Meigetsu-in',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Meigetsu-in" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">วัดไฮเดรนเยีย Meigetsu-in <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ถนน Komachi-dori',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Komachi-dori" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">ถนน Komachi-dori <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'หน้าร้านตัดผมสุดวินเทจ Tanaka Barber Shop',
        replace: 'หน้าร้านตัดผมสุดวินเทจ <a href="https://www.google.com/maps/search/?api=1&query=Tanaka+Barber+Shop+Kamakura" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">Tanaka Barber Shop <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'ร้าน <strong>Yoridokoro</strong> (สถานี Inamuragasaki)',
        replace: 'ร้าน <a href="https://www.google.com/maps/search/?api=1&query=Yoridokoro+Kamakura" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Yoridokoro</strong> (สถานี Inamuragasaki) <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'จุดตัดรถไฟ <strong>Slam Dunk</strong>',
        replace: 'จุดตัดรถไฟ <a href="https://www.google.com/maps/search/?api=1&query=Kamakurakoko-mae+Station" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Slam Dunk</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'แหลม Inamuragasaki',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Inamuragasaki" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">แหลม Inamuragasaki <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'เกาะ Enoshima',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Enoshima" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">เกาะ Enoshima <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: '<strong>Chigogafuchi Abyss</strong>',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Chigogafuchi+Abyss" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>Chigogafuchi Abyss</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: '<strong>West Promenade ก่อน 18:30 น.</strong>',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Enoshima+West+Promenade" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1"><strong>West Promenade ก่อน 18:30 น.</strong> <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'สระ Shinobazu',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Shinobazu+Pond" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">สระ Shinobazu <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    },
    {
        find: 'สวน Ueno Park',
        replace: '<a href="https://www.google.com/maps/search/?api=1&query=Ueno+Park" target="_blank" class="hover:text-brand-500 hover:underline inline-flex items-center gap-1">สวน Ueno Park <i class="fa-solid fa-map-location-dot text-xs text-brand-500"></i></a>'
    }
];

let modifiedHtml = html;
let missing = [];
replacements.forEach(r => {
    if(modifiedHtml.includes(r.find)) {
        modifiedHtml = modifiedHtml.replace(new RegExp(r.find.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), r.replace);
    } else {
        missing.push(r.find);
    }
});

fs.writeFileSync('index.html', modifiedHtml);
if (missing.length > 0) {
    console.log('Missing replacements:', missing);
} else {
    console.log('All replacements successful');
}
