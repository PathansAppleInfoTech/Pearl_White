// Demo images from Unsplash – replace with real client photos (URLs or /assets paths).
const u = (id, w = 1400) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const img = {
    salon1: u("photo-1560066984-138dadb4c035", 2000),
    salon2: u("photo-1521590832167-7bcbfaa6381f"),
    salon3: u("photo-1562322140-8baeececf3df"),
    hair1: u("photo-1522337360788-8b13dee7a37e"),
    hair2: '/assets/images/hero.png',
    hair3: u("photo-1595476108010-b4d1f102b1b1"),
    hair4: u("photo-1492106087820-71f1a00d2b11"),
    hair5: u("photo-1605497788044-5a32c7078486"),
    skin1: u("photo-1570172619644-dfd03ed5d881"),
    skin2: u("photo-1616394584738-fc6e612e71b9"),
    skin3: u("photo-1596178065887-1198b6148b2b"),
    skin4: u("photo-1519823551278-64ac92734fb1"),
    nails: u("photo-1604654894610-df63bc536371"),
    makeup1: u("photo-1487412947147-5cebf100ffc2"),
    makeup2: u("photo-1522335789203-aabd1fc54bc9"),
    makeup3: u("photo-1596462502278-27bfdc403348"),
    makeup4: u("photo-1516975080664-ed2fc6a32937"),
    bride: u("photo-1583391733956-3750e0ff4e8b"),
    spa: u("photo-1544161515-4ab6ce6db874"),
};
