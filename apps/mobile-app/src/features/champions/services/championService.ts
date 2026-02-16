import axios from 'axios';

const DDRAGON_BASE = 'https://ddragon.leagueoflegends.com/cdn/14.3.1/data/en_US';

export const getChampions = async () => {
    const { data } = await axios.get(`${DDRAGON_BASE}/champion.json`);
    return Object.values(data.data);
};

export const getChampionDetail = async (id: string) => {
    const { data } = await axios.get(`${DDRAGON_BASE}/champion/${id}.json`);
    return data.data[id];
};
