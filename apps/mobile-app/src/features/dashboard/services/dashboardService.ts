
export const getDashboardData = async () => {
    return {
        servers: [
            { region: 'NA', status: 'online' },
            { region: 'EUW', status: 'online' },
            { region: 'LAN', status: 'degraded', message: 'High latency reported' },
            { region: 'LAS', status: 'online' },
            { region: 'KR', status: 'online' }
        ],
        patch: '14.3',
        topChampion: { name: 'Maokai', winRate: 54.2 },
        meta: 'Tank support meta remains dominant after patch 14.3 adjustments.',
        news: [
            {
                id: '1',
                title: 'Patch 14.4 Notes',
                summary: "Big changes to K'Sante and more adjustments to Smolder.",
                imageUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ksante_0.jpg',
                date: '2026-02-15',
                url: '#'
            },
            {
                id: '2',
                title: 'New Porcelain Skins',
                summary: 'Kindred, Lissandra and more join the Porcelain universe.',
                imageUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Kindred_0.jpg',
                date: '2026-02-14',
                url: '#'
            }
        ],
        videos: [
            {
                id: 'v1',
                title: 'Season 2026 Cinematic',
                thumbnailUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Aatrox_0.jpg',
                duration: '3:45',
                youtubeId: 'v=ZHhqwBwmTkI' // Still Chill
            },
            {
                id: 'v2',
                title: 'Ambition - LoL Worlds',
                thumbnailUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/JarvanIV_0.jpg',
                duration: '4:15',
                youtubeId: 'fB8TyLVTzAU'
            }
        ],
        music: [
            {
                id: 'm1',
                title: 'WARRIORS',
                artist: 'Imagine Dragons',
                coverUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Yasuo_0.jpg',
                youtubeId: 'fmI_Ndrxy14',
                sourceType: 'youtube'
            },
            {
                id: 'm2',
                title: 'AWAKEN',
                artist: 'Valerie Broussard',
                coverUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Jhin_0.jpg',
                youtubeId: 'zF5Ddo9JdpY',
                sourceType: 'youtube'
            },
            {
                id: 'm3',
                title: 'GODS',
                artist: 'NewJeans',
                coverUrl: 'https://ddragon.leagueoflegends.com/cdn/img/champion/splash/Ezreal_0.jpg',
                youtubeId: 'C3GouGa0noM',
                sourceType: 'youtube'
            }
        ]
    };
};
